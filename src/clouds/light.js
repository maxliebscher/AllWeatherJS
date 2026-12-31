import {airSize} from '../weather/solar-air.js';
import {earth} from '../weather/atmosphere.js';
import {airFunctions} from './atmosphere.js';
import {upperLayers} from './layers.js';

// Linear scene radiance. Only the main renderer applies exposure, the
// filmic curve and colour space conversion, including on the HDR AO path.
export const solarRadius=.0061;

// Directly illuminated aerosols couple the nearby forest to the long
// columns over the foothills. Low sunlight has already crossed a much
// thicker layer of air before it reaches this part of the valley.
export function sunlightInAir(target,warm,energy){
  const t=warm*warm*(3-2*warm);
  return target.setRGB(1,.907-.51*t,.765-.711*t).multiplyScalar((.35+.16*warm)*energy);
}
const airHelpers=/*glsl*/`float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
vec3 beamColour(){
  vec3 amber=airSun*vec3(1.,.649,.385);
  return mix(vec3(1.,.95,.86),mix(airSun,amber,sunset),.969);
}
float glint(float angleCos,float radius,float blur){
  return smoothstep(cos(radius+blur),cos(max(.0004,radius-blur)),angleCos);
}
// High ice fibres stretch across whole weather systems. Two slightly
// different shears prevent a rigid stripe from sliding over the cumulus.
float iceVeil(vec3 ray,float h,float t){
  if(t<=0.)return 0.;
  vec3 w=origin+ray*t+flow*2.16;
  vec3 p=w*.00024;
  vec2 bend=cloudGrain(p*.48,0.);
  vec3 u=vec3(.69*p.x+.58*p.z,p.z-.37*p.x,.38*p.y);
  u.y+=bend.g*.047+.018*bend.r;
  u.z+=bend.g*.04;
  vec2 threads=cloudGrain(u*vec3(.87,4.7,2.8),.05);
  vec2 ripples=cloudGrain(u*vec3(2.31,13.4,6.41),.37);
  float folds=.42*bend.g+.32*threads.g+.26*ripples.r;
  return smoothstep(.504,.751,folds)*smoothstep(.338,.624,bend.g)*smoothstep(.02,.43,h);
}
`;
// Moon and ice veil, shared by both models of the clear sky.
const moon=/*glsl*/`  if(h>0.&&night>.01){
    float lunar=dot(ray,moonDir);
    float haloMoon=.22*pow(max(lunar,0.),148.)+.082*pow(max(lunar,0.),21.);
    float disc=glint(lunar,.021,pixelAngle);
    float albedo=0.;
    if(disc>0.){
      vec3 tangent=(ray-moonDir*lunar)/.021;
      float nz=sqrt(max(0.,1.-dot(tangent,tangent)));
      vec3 surface=tangent-nz*moonDir;
      vec2 mare=cloudGrain(surface*.285,1.3);
      albedo=(.68+.46*nz)*(.42+.64*smoothstep(.21,.62,mare.g)+.22*mare.r);
    }
    col+=lightMix.y*night*smoothstep(.015,.18,h)*(
      vec3(.54,.69,.97)*haloMoon+vec3(1.,.964,.86)*disc*albedo*1.84);
  }
`;
const highSky=/*glsl*/`
vec4 highIce(vec3 ray,float h,float t){
  if(h>.02){
    float wisps=iceVeil(ray,h,t);
    vec3 shine=mix(vec3(1.41,1.30,1.27),vec3(2.12,.85,.53),sunset);
    shine=mix(shine,vec3(.024,.039,.079),night);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    return vec4(shine,wisps*strength*(1.-.88*smoothstep(.5,.96,cloud)));
  }
  return vec4(0.);
}
`;
const clearVault=/*glsl*/`vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float facing=max(0.,mu);
  float rain=smoothstep(.5,.96,cloud);
  float altitude=dot(solarDir,skyAxis);
  float evening=1.-smoothstep(-.123,-.008,altitude);
  vec3 vault=clearAir(h,mu,altitude);
  // Attenuate the broad aerosol halo inside a clear gap. The compact
  // solar aureole below stays independent of the vault.
  float warmth=smoothstep(.04,.67,sunset);
  vault=mix(vault,vec3(.028,.078,.199),warmth*.962*smoothstep(.079,.372,h));
  // Cloud cover desaturates the sky most strongly close to the horizon.
  vault=mix(vault,vec3(.164,.204,.295),rain*.85);
  vault=mix(vault,vec3(.003,.0075,.026),evening);
  // Backlit lower air carries the colour of the beam filtered by the
  // same column above the land. Preserve the opposite sky's Earth shadow.
  float lowSun=1.-smoothstep(.0,.42,altitude);
  float airborne=smoothstep(-.082,.045,altitude);
  float veil=pow(facing,37.)*lowSun*airborne*(1.-rain*.97);
  vec3 umber=mix(vec3(1.,.54,.21),airSun,.44);
  float nearSun=veil*exp(-2.87*max(h,0.));
  vault*=mix(vec3(1.),vec3(1.,.74,.22),clamp(nearSun*1.73,0.,1.));
  vault+=nearSun*vec3(.63,.308,.061)*umber;
  float zen=smoothstep(-.062,mix(.156,.095,facing*lowSun),h);
  vec3 col=mix(horizonColor,vault,zen);
  col+=smoothstep(-.016,.098,h)*pow(facing,36.)*lowSun*airborne*(1.-rain*.98)*airSun*vec3(.216,.128,.054);
  float halo=pow(facing,41.)*.027+pow(facing,286.)*.144+pow(facing,1484.)*1.04;
  col+=beamColour()*halo*(.72+sunset*.54)*sunPower();
`;
const airLight=/*glsl*/`
uniform vec3 airSun;
uniform highp sampler3D daylightAir;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${airSize.view}.,${airSize.sun}.,${airSize.back}.);
  float v=max(0.,h),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  float day=${airSize.below}.+${airSize.sun-airSize.below-1}.*sign(s)*sqrt(abs(s));
  vec3 coord=vec3((size.x-1.)*sqrt(v),day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  vec3 single=l*l*l*${airSize.range};
  // Scale the neutral solar spectrum to match the exposure of the scenes.
  // A low-frequency fill stands in for diffuse sky and ground bounce.
  float twilight=1.-smoothstep(.0,.32,s);
  vec3 solar=mix(vec3(11.9,16.9,20.5),vec3(19.2,18.3,17.1),twilight);
  float low=exp(-v*5.);
  vec3 fill=mix(vec3(.016,.052,.109),vec3(.039,.069,.096),low);
  vec3 afterglow=mix(vec3(.014,.032,.089),vec3(.105,.078,.099),low);
  vec3 soft=mix(fill,afterglow,twilight)*smoothstep(-.139,.021,s);
  // Preserve the chromatic change across the forward lobe without
  // applying a second tone mapper to the scene.
  vec3 air=single*solar;
  float flare=dot(air,vec3(.23,.66,.11));
  return (air/(1.+.85*flare)+soft)*vec3(.29,.475,.813);
}
`+airHelpers+clearVault;

// The optional atmosphere replaces the vault, the dusk colours and the
// horizon band with one integral. Overcast and night keep the host's light.
const atmosphereLight=/*glsl*/`
uniform vec3 airSun;
${airFunctions}`+airHelpers+/*glsl*/`
vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float facing=max(0.,mu);
  float rain=smoothstep(.5,.96,cloud);
  float z=max(.0005,heightASL*.001);
  float above=smoothstep(.5,1.2,z);
  float s=dot(solarDir,skyAxis);
  vec2 finish=airEnd(z,h);
  vec3 col=airGlow(z,h,s,mu,0.,finish.x,32);
  if(finish.y>.5){
    // Bare ground of the planet, for views past the host's terrain.
    float rise=(${earth.radius}.*s+finish.x*mu)/${earth.radius}.;
    col+=airPass(z,h,finish.x)*airGain*vec3(.052,.06,.048)*
      (airSunAt(0.,rise)*max(0.,rise)+3.14*airSoftAt(0.,rise));
  }
  col=airUnderDeck(col,rain*.85,above);
  col=mix(col,horizonColor,rain*(1.-above)*(1.-smoothstep(-.062,.156,h)));
  col+=vec3(.003,.0075,.026)*night;
  float halo=pow(facing,286.)*.1+pow(facing,1484.)*1.04;
  col+=beamColour()*halo*(1.-rain*.9)*(.72+sunset*.54)*sunPower()*smoothstep(-.02,.01,h);
`;

export function skyLight(atmosphere,layered){
  const vault=atmosphere?atmosphereLight:airLight;
  return (layered?upperLayers:'')+vault+moon+'  return col;\n}\n'+(layered?'':highSky);
}

const ordinaryLight=twoLobes=>/*glsl*/`
// Three orders of scattering. Transport through thick cloud cools to the
// light from the sky. A much stronger forward lobe is confined to thin
// sunward edges, allowing small bright gaps even under a dark front.
vec3 lightCloud(float depth,float localDensity,float h,float mu,float front,float sunGain,float ceiling){
  float facing=max(mu,0.);
  vec3 direct=beamColour();
  vec3 penetration=exp(-depth*vec3(1.06,.376,.098));
  float rim=pow(facing,11.)*.455+pow(facing,132.)*1.52+pow(facing,690.)*1.67;
  float lobe=.74+.135*mu*mu+rim;${twoLobes?`
  // A second, backward lobe gives relief to clouds opposite the sun.
  float behind=1.-smoothstep(-.8,.2,mu);
  lobe+=.5*max(0.,.91/pow(1.09+.6*mu,1.5)-1.);`:''}
  float scatter=dot(penetration,vec3(2.1*lobe,.59+.224*rim,.095));
  float softened=.78+.22*smoothstep(.0,.48,localDensity);
  float veil=(1.-ceiling)*(.24+.76*localDensity);
  vec3 ambient=mix(vec3(.061,.08,.157),vec3(.276,.305,.525),smoothstep(.026,.68,h));
  ambient+=vec3(.081,.096,.142)*veil;
  ambient+=.467*direct*exp(-.302*depth)*sunGain*localDensity;
  ambient=mix(ambient,ambient*vec3(.846,.965,1.061),sunset);
  float shadow=1.-.392*smoothstep(.15,.83,ceiling);
  vec3 glow=direct*mix(vec3(1.),vec3(1.13,.683,.31),sunset);
  vec3 light=ambient*shadow*(1.-front*.24)+glow*scatter*sunGain*softened;${twoLobes?`
  light*=1.-.28*behind;`:''}
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`;
// Keep the low shelf in skylight while small, sun-facing turrets retain
// their bright rims. Both lobes use the marched optical depth.
const ordinaryLayers=/*glsl*/`
vec3 lightCloud(float depth,float density,float h,float mu,float front,float sunGain,float ceiling){
  float facing=max(0.,mu);
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float elevated=dot(solarDir,skyAxis);
  float dusk=1.-smoothstep(.0,.25,elevated);
  float soft=exp(-.31*depth);
  float through=exp(-1.04*depth);
  float rim=pow(facing,14.)*.61+pow(facing,134.)*2.7+pow(facing,612.)*3.1;
  float scatter=through*(1.71+rim*(3.2-2.03*strata.z))+soft*(.47+.31*rim)+.107*exp(-.14*depth);
  float body=1.-.81*bank*(.43+.57*lid);
  vec3 ambient=mix(vec3(.092,.123,.179),vec3(.39,.451,.56),floorLight);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid)*(1.-.48*dusk);
  ambient+=vec3(.029,.049,.067)*(.31+.69*floorLight)*(1.-.76*bank);
  vec3 sun=mix(vec3(1.,.959,.911),airSun,.53+.4*dusk);
  sun=mix(sun,vec3(1.,.452,.192),.51*dusk);
  sun=mix(sun,vec3(1.,.735,.234),.89*bank*(1.-dusk));
  float gain=sunGain*(1.23-.43*bank)*(.89+.11*density);
  vec3 beam=sun*scatter*gain*mix(.53,1.,body);
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=vec3(.162,.191,.261)*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`;

// Tall banks and those around placed forms share their light with the
// forms. The ordinary sky above keeps its own balance.
// One angular evaluation per ray, shared by procedural layers and
// placements. The wider lobe controls penetration after the first event.
const layerPhase=/*glsl*/`
vec3 cloudPhase(float mu){
  float forward=max(0.,mu),squared=forward*forward;
  return vec3(firstPhase(mu),squared*squared*squared,squared);
}
`;

const formBankLight=layerPhase+/*glsl*/`
vec3 lightCloud(float depth,float localDensity,float h,vec3 phase,float front,float sunGain,float ceiling){
  vec3 direct=beamColour();
  // Reuse the density ramp as a profile and the existing upward probe
  // as a cover estimate. No new fields, probes or layer passes.
  float body=smoothstep(.0,.56,localDensity);
  float decay=(.493-.095*body)*(1.-.216*phase.z);
  vec3 penetration=exp(-depth*vec3(1.,decay,.098));
  float rim=phase.y*(1.55-.76*localDensity);
  float scatter=dot(penetration,vec3(.74+.54*phase.x,(.87+.56*rim)*(.57+.5*body),.088));
  float veil=(1.-ceiling)*sqrt(max(0.,1.-localDensity));
  vec3 ambient=mix(vec3(.061,.08,.157),vec3(.276,.305,.525),smoothstep(.026,.68,h));
  ambient+=vec3(.081,.096,.142)*veil;
  // Reuse two orders of scattering to lift deep, skylit bases.
  ambient+=.39*direct*mix(penetration.y,penetration.z,.15)*sunGain*localDensity;
  ambient=mix(ambient,ambient*vec3(.846,.965,1.061),sunset);
  float shadow=1.-.42*smoothstep(.15,.83,ceiling);
  vec3 glow=direct*mix(vec3(1.),vec3(1.13,.683,.31),sunset);
  vec3 light=(ambient*shadow*(1.-front*.24)+glow*scatter*sunGain);
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`;
const raisedLayers=atmosphere=>layerPhase+/*glsl*/`
vec3 lightCloud(float depth,float density,float h,vec3 phase,float front,float sunGain,float ceiling){
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float elevated=dot(solarDir,skyAxis);
  float dusk=1.-smoothstep(.0,.25,elevated);
  float profile=smoothstep(.0,.56,density);
  // Keep the sign on a scalar. Three r185 misparses the negation of
  // a parenthesised difference when translating GLSL into WGSL.
  float decay=(.443-.122*profile)*(1.-.27*phase.z);
  float stretch=1.-1./layerScale;
  depth*=1.+.67*stretch;
  float soft=exp(-depth*decay);
  float through=exp(-depth);
  float rim=phase.y*(1.48-.88*density);
  float scatter=through*(.37+phase.x*(.62-.29*strata.z))+
    soft*(1.24+rim*(.87-.43*strata.z))*(.45+.56*profile)+.107*exp(-.14*depth);
  float body=1.-.81*bank*(.43+.57*lid);
  vec3 ambient=mix(vec3(.092,.123,.179),vec3(.39,.451,.56),floorLight);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid)*(1.-.48*dusk);${atmosphere?`
  if(dusk>0.){
    // Share the fading light of the dome with the placed forms, so that
    // low cumulus and the towers above them darken and redden together.
    float z=(baseHeight+h*layerDepth)*.001;
    vec3 dome=airSoftAt(z,elevated)*airGain+horizonColor*.435;
    ambient=mix(ambient,dome*(.2+.4*floorLight)*body*(1.-.42*lid),dusk);
  }`:''}
  ambient+=vec3(.029,.049,.067)*sqrt(max(0.,1.-density))*(1.-.76*bank)*(1.-.7*lid);
  vec3 sun=mix(vec3(1.,.959,.911),airSun,.53+.4*dusk);
  sun=mix(sun,vec3(1.,.452,.192),.51*dusk);
  sun=mix(sun,vec3(1.,.735,.234),.89*bank*(1.-dusk));
  float gain=sunGain*(1.23-.43*bank-.33*stretch)*(.89+.11*density-.23*stretch*(1.-profile));
  vec3 beam=sun*scatter*gain*mix(.53,1.,body);
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=vec3(.162,.191,.261)*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);
  if(greenCast>0.){
    // The bright strip along the horizon reaches the lowest folds only.
    // This is what models the underside of a dark shelf.
    float low=1.-smoothstep(.02,.27,h);
    lit*=1.-.45*greenCast*bank*(1.-low)*(1.-floorLight);
    lit+=greenCast*bank*horizonColor*low*low*(.3+1.05*(1.-profile))*(1.-.5*lid);
    lit*=mix(vec3(1.),vec3(.84,1.09,.8),greenCast);
  }
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`;

export const cloudLight=(layered,atmosphere,raised)=>raised?layered?raisedLayers(atmosphere):formBankLight:
  layered?ordinaryLayers:ordinaryLight(atmosphere);
