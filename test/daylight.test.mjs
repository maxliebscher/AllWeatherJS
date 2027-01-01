import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Scene} from 'three';
import {createWeather,createWeatherSky,prepareAtmosphere,prepareSky,presets} from '../src/index.js';
import {earth,optics,solarBeam,aerosolPhase} from '../src/weather/optics.js';
import {bakeDaylight,daylightAt} from '../src/weather/solar-air.js';
import {skyLighting,sheetSpan,nightHorizon,nightZenith,bankShadow} from '../src/clouds/illumination.js';
import {airRadiance,bakeAtmosphere,airExposure} from '../src/weather/atmosphere.js';
import {restoreSky} from '../src/prepare.js';
import {airRadius} from '../src/clouds/density.js';
import {makeCloudTrace} from '../src/clouds/march.js';
import {device,fields} from './sky-renderer.mjs';

const near=(x,y,tol)=>assert.ok(Number.isFinite(x)&&Math.abs(x-y)<=tol,`${x} vs ${y} ±${tol}`);
const options=native=>({scene:new Scene(),camera:new PerspectiveCamera(),renderer:device(native)});

test('the aerosol column follows turbidity and attenuates shorter wavelengths first',()=>{
  const clear=optics({turbidity:2}),hazy=optics({turbidity:6});
  const beam=p=>solarBeam(0,1,160,[0,0,0],0,p);
  const a=beam(clear),b=beam(hazy);
  for(let k=0;k<3;k++){
    const delta=.04608*4*[.63,.55,.44][k]**-1.3;
    near(-Math.log(b[k]/a[k]),delta,.001);
    assert.ok(b[k]>0&&b[k]<a[k]);
  }
  assert.ok(b[2]/a[2]<b[1]/a[1]&&b[1]/a[1]<b[0]/a[0]);
});

test('sky inputs reject invalid optics before touching the scene',async()=>{
  const host=options(true);
  for(const settings of [{turbidity:0},{turbidity:10.1},{turbidity:NaN},{turbidity:'3'},{turbidity:null},
    {groundAlbedo:-.1},
    {groundAlbedo:1.01},{groundAlbedo:Infinity},{groundAlbedo:null}]){
    await assert.rejects(createWeatherSky({...host,...settings,fields}),RangeError);
    await assert.rejects(async()=>prepareSky(settings),RangeError);
    await assert.rejects(async()=>prepareAtmosphere(settings),RangeError);
  }
  assert.ok(host.scene.children.length===0);
});

test('higher ground reflectance lifts the diffuse component without brightening direct light',async()=>{
  const get=groundAlbedo=>prepareAtmosphere({worker:false,turbidity:3.25,groundAlbedo});
  const dark=await get(0),white=await get(1);
  for(const [h,mu] of [[1,.7],[.04,.028],[.4,-.37]]){
    const value=(t,higher)=>airRadiance(t,0,h,.7,mu,{higher});
    const a=value(dark,false),b=value(white,false),c=value(dark,true),d=value(white,true);
    for(let k=0;k<3;k++){
      near(a[k],b[k],1e-10);
      assert.ok(d[k]>c[k]&&c[k]>a[k]);
    }
  }
  await assert.rejects(createWeatherSky({...options(false),fields,atmosphere:white,groundAlbedo:.1}),/must match/);
});

test('prepared profiles keep separate daylight, reuse grain and reach both backends',async()=>{
  const get=turbidity=>prepareSky({worker:false,turbidity,groundAlbedo:.19});
  const a=await get(2),b=await get(6);
  assert.ok(a.noise===b.noise&&a.daylight!==b.daylight);
  assert.ok(a.turbidity===2&&b.turbidity===6&&b.groundAlbedo===.19);
  assert.ok(b.daylight===(await get(6)).daylight);
  const state=createWeather({preset:'clear',hour:12}).state;
  for(const native of [true,false]){
    const host=options(native);
    const sky=await createWeatherSky({...host,fields:b});
    sky.update(state);
    assert.ok(host.renderer.passes.length===3);
    if(!native)assert.ok(host.renderer.passes[1].material.uniforms.daylightAir.value.image.data===b.daylight);
    sky.update(state);
    assert.ok(host.renderer.passes.length===3);
    sky.dispose();
    assert.ok(host.scene.children.length===0);
  }
});

const radians=Math.PI/180;
const sine=degrees=>Math.sin(degrees*radians);
const cosine=degrees=>Math.cos(degrees*radians);
const Y=([r,g,b])=>.212639*r+.7151687*g+.0721923*b;
function colour(rgb){
  const [r,g,b]=rgb;
  const X=.4123908*r+.3575843*g+.1804808*b,Z=.0193308*r+.1191948*g+.9505322*b,y=Y(rgb);
  const sum=X+y+Z,uv=X+15*y+3*Z;
  return {x:X/sum,y:y/sum,u:4*X/uv,v:9*y/uv,luminance:133.334*y};
}
const sample=(data,sun,view,az=90)=>daylightAt(data,sine(view),sine(sun),cosine(az));
let summer;
const daylight=()=>summer??=bakeDaylight();

test('the aerosol phase conserves energy and its mean cosine is the measured asymmetry',()=>{
  let integral=0,mean=0;
  const n=4096;
  for(let i=0;i<n;i++){
    const mu=2*(i+.5)/n-1,w=4*Math.PI*aerosolPhase(mu)/n;
    integral+=w;mean+=mu*w;
  }
  near(integral,1,.00001);
  near(mean,earth.g,.00001);
});

test('off-grid three-channel radiance agrees with the altitude solver across the photo matrix',()=>{
  for(const turbidity of [2,3,6]){
    const tables=bakeAtmosphere({turbidity}),bytes=turbidity===3?daylight():bakeDaylight({turbidity});
    let error=0,n=0;
    for(const sun of [5,15,30,60])for(const view of [0,5,10,15,30,45,60,75,90]){
      for(const az of [0,10,30,60,90,135,180]){
        const mu=sine(sun)*sine(view)+cosine(sun)*cosine(view)*cosine(az);
        const exact=airRadiance(tables,.0005,sine(view),sine(sun),mu,{steps:96});
        const found=sample(bytes,sun,view,az);
        for(let k=0;k<3;k++){
          const delta=Math.abs(found[k]-exact[k])/(exact[k]+.0001);
          assert.ok(delta<.10,`T${turbidity} sun ${sun} view ${view} az ${az} channel ${k} error ${delta}`);
          error+=delta;n++;
        }
      }
    }
    assert.ok(error/n<.015);
    for(let i=0;i<bytes.length;i+=4)assert.ok(Math.max(bytes[i],bytes[i+1],bytes[i+2])<255);
  }
});

test('clear eye-level luminance and chromaticities stay out of the former cobalt range',()=>{
  const data=daylight();
  // kcd/m² at 0°, 15° and zenith. Compare the decoded table before scene exposure.
  for(const [sun,horizon,middle,zenith] of [[5,.70,1.37,.64],[15,2.86,3.38,1.55],
    [30,5.19,5.10,2.65],[60,7.78,6.99,7.23]]){
    for(const [view,reference] of [[0,horizon],[15,middle],[90,zenith]]){
      const rgb=sample(data,sun,view),c=colour(rgb);
      near(c.luminance,reference,.04*reference);
      assert.ok(c.x>.25&&c.x<.37&&c.y>.255&&c.y<.38);
      if(view===0)assert.ok(c.x>.30&&c.y>.31);
      if(view===15)assert.ok(rgb[2]/rgb[0]<2.2);
    }
    const opposite=sample(data,sun,15,180);
    assert.ok(opposite[2]<2.3*opposite[0]);
  }
});

test('luminance follows the ten measured sky directions of Duntley et al. (1964)',()=>{
  // Tables 6.1, 6.2, 6.4 and 6.6. Match surface attenuation length
  // at 550 nm. The actual elevated haze layer is absent from the model.
  const depth=(1/8.52-earth.rayleigh[1])*1.2;
  const data=bakeDaylight({turbidity:(depth*.55**1.3+.04586)/.04608});
  const observations=[[90,90,950],[90,15,1580],[90,5,2090],[90,0,1450],
    [180,15,1600],[180,5,2500],[180,0,1500],[0,15,3500],[0,5,4600],[0,0,4600]];
  let error=0;
  for(const [az,view,footLamberts] of observations){
    const measured=footLamberts*3.42626/1000;
    const relative=Math.abs(colour(sample(data,48.5,view,az)).luminance/measured-1);
    assert.ok(relative<(view===0?.52:.2),az+'° azimuth, '+view+'° view, error '+relative);
    error+=relative;
  }
  assert.ok(error/observations.length<.17);
});

test('mean chromaticities track the measured meridians in Lee (2015), table 1',()=>{
  for(const [aod,sun,lo,hi,u,v] of [[.07341,32.6,.7,45,.17883,.42170],[.3568,33.4,1.5,46,.18586,.44252]]){
    const turbidity=(aod*.38**1.3+.04586)/.04608,data=bakeDaylight({turbidity});
    let a=0,b=0;
    for(let i=0;i<=100;i++){
      const c=colour(sample(data,sun,lo+(hi-lo)*i/100,270));
      a+=c.u/101;b+=c.v/101;
    }
    assert.ok(Math.hypot(a-u,b-v)<.008,`AOD ${aod} u' ${a} v' ${b}`);
  }
});

test('twilight wraps continuously and the rosy antisolar band sits above the Earth shadow',()=>{
  const data=daylight();
  for(const sun of [-5,-3,-2,-1,0,2,5])for(const view of [0,5,10,20,90]){
    const first=sample(data,sun,view,0);
    let last=first;
    for(let i=1;i<=1440;i++){
      const c=sample(data,sun,view,i/4);
      for(let k=0;k<3;k++){
        assert.ok(c[k]>=0&&Number.isFinite(c[k]));
        assert.ok(Math.abs(c[k]-last[k])<.035*(last[k]+.0001));
        if(view===90||i===1440)near(c[k],first[k],1e-10);
      }
      last=c;
    }
  }
  for(const sun of [-1,-2]){
    const dark=sample(data,sun,2,180),belt=sample(data,sun,12,180),top=sample(data,sun,90);
    assert.ok(Y(belt)>1.8*Y(dark)&&dark[2]>dark[1]);
    assert.ok(belt[0]>1.15*belt[1]&&belt[0]>belt[2]);
    assert.ok(top[2]>top[1]&&top[1]>=top[0]*.97);
  }
  assert.ok(Math.max(...sample(data,-18,0,0))<1e-6);
});

// Optically thin, exposed bank limit of lightCloud. In this limit
// the higher orders in the water vanish and the ceiling is clear.
function edgeLight({beam,base,crest,broad,diffuse},mu){
  const phase=g=>(1-g*g)/(1+g*g-2*g*mu)**1.5;
  const first=g=>.87*phase(.765*g)+.13*phase(-.295*g);
  return beam.map((b,k)=>diffuse[k]+.5*(base[k]+crest[k])*first(1)+(broad[k]-b)*first(earth.g));
}

test('weak cloud edges blend with all three sky channels across and away from the sun',()=>{
  for(const turbidity of [2,3,6]){
    const data=turbidity===3?daylight():bakeDaylight({turbidity});
    const light=skyLighting({daylight:data,turbidity});
    for(const sun of [5,15,30,60]){
      const l=light(sine(sun),1,1.7),{gain,eyeLoss}=l;
      for(const view of [5,15])for(const bearing of [90,120,150,180]){
        const sky=sample(data,sun,view,bearing).map(v=>gain*v);
        const mu=sine(sun)*sine(view)+cosine(sun)*cosine(view)*cosine(bearing);
        const edge=edgeLight(l,mu);
        const distance=(550-1.7)/sine(view);
        const blended=sky.map((v,k)=>v+.05*Math.exp(-eyeLoss[k]*distance)*(edge[k]-v));
        for(let k=0;k<3;k++)near(blended[k]/sky[k],1,.05);
        near(Y(blended)/Y(sky),1,.03);
      }
    }
  }
});

test('cloud edges share the sky exposure and higher ice receives the last direct light',()=>{
  const data=daylight(),light=skyLighting({daylight:data});
  for(const sun of [60,30,15,5]){
    const s=sine(sun),l=light(s,1,1.7,true),{gain,beam,middle,diffuse,ice,eyeLoss}=l;
    near(gain,airExposure(null,s),1e-9);
    const exact=solarBeam(.55,s,128),sheet=solarBeam(1.05,s,128),sky=sample(data,sun,15);
    const edge=edgeLight(l,s*sine(15));
    for(let k=0;k<3;k++){
      near(beam[k],exact[k]*gain/(4*Math.PI),.003);
      near(middle[k],sheet[k]*gain/(4*Math.PI),.003);
      assert.ok(ice[k]>middle[k]&&middle[k]>beam[k]&&diffuse[k]>0&&edge[k]>0);
    }
    assert.ok(Y(edge)<2*gain*Y(sky));
    assert.ok(eyeLoss[2]>eyeLoss[1]&&eyeLoss[1]>eyeLoss[0]&&eyeLoss[0]>0);
  }
  near(Y(light(.5,1,1.7).middle),0,0);
  assert.ok(Y(light(.5,1,1.7,true).middle)>0);
  const last=light(0,1,1.7);
  assert.ok(last.ice[0]>10*last.beam[0]&&last.ice[0]>last.ice[1]);
  const night=light(-.3,1,1.7);
  assert.ok(Y(night.beam)===0&&Y(night.ice)===0&&Y(night.diffuse)<.0001);
});

test('legacy and overridden fields only refresh the optical part of the cache',async()=>{
  const profile=optics({turbidity:2.5,groundAlbedo:.15});
  const restored=await restoreSky(fields,profile);
  assert.ok(restored.noise===fields.noise&&restored.daylight!==fields.daylight);
  assert.ok(fields.daylight.every(v=>v===0)&&fields.turbidity===undefined);
  assert.ok(await restoreSky(restored,profile)===restored);
  const updated=await restoreSky(restored,optics({turbidity:4.25,groundAlbedo:.73}));
  assert.ok(updated.noise===fields.noise&&updated.daylight!==restored.daylight);
  near(restored.turbidity,2.5,0);
  near(updated.groundAlbedo,.73,0);
  const tables=await prepareAtmosphere({...updated,worker:false});
  for(const native of [true,false]){
    const host=options(native);
    const sky=await createWeatherSky({...host,fields:restored,atmosphere:tables});
    sky.update(createWeather({preset:'fair',hour:12}).state);
    assert.ok(host.renderer.passes.length===4&&sky.airUniforms.airVolume.value.isTexture);
    if(!native){
      const u=host.renderer.passes.at(-2).material.uniforms;
      near(u.groundAlbedo.value,.73,0);
      near(u.aerosolLoss.value.y,optics(updated).extinction[1],1e-8);
      assert.ok(u.daylightAir.value.image.data===updated.daylight);
    }
    sky.dispose();
  }
});

test('all presets keep finite lights through dusk, wet horizons and the lunar handoff',async()=>{
  const host=options(false),prepared=await prepareSky({worker:false});
  const sky=await createWeatherSky({...host,fields:prepared});
  const midday={};
  for(const preset of [...Object.keys(presets),'shelf']){
    const setup=preset==='shelf'?{preset:'cloudy',cloudscape:{shelf:1,green:.8,verticalScale:2,stratus:.6}}:{preset};
    const weather=createWeather({...setup,day:81,latitude:0,hour:10});
    for(const hour of [10,5.9,0]){
      weather.setHour(hour);
      const s=weather.state,original={...s.horizon};
      sky.update(s);
      const u=host.renderer.passes.at(-2).material.uniforms;
      for(const name of ['cloudBeam','middleBeam','iceBeam','skyDiffuse','airSun','horizonColor']){
        assert.ok(u[name].value.toArray().every(v=>Number.isFinite(v)&&v>=0),preset+' '+hour+' '+name);
      }
      for(const k of ['r','g','b']){
        near(s.horizon[k],original[k],0);
        if(s.clouds>=.9||hour===0)near(u.horizonColor.value[k],original[k],1e-8);
        if(hour===0){
          near(u.cloudBeam.value[k],0,0);
          near(u.iceBeam.value[k],0,0);
          near(u.skyDiffuse.value[k],0,.0001);
        }
      }
      if(s.clouds<.5){
        const edge=daylightAt(prepared.daylight,0,s.sun.y,0);
        u.horizonColor.value.toArray().forEach((value,k)=>{
          near(value,edge[k]*u.airGain.value+nightHorizon[k]*u.airNight.value,1e-8);
        });
      }
      near(u.solarDir.value.y,s.sun.y,0);
      near(u.sunDir.value.y,hour===0?s.moon.y:s.sun.y,0);
      if(hour===0)assert.ok(u.lightMix.value.y>.9);
      if(preset==='shelf')near(u.greenCast.value,.8,1e-8);
      if(hour===10)midday[preset]=Y(u.horizonColor.value.toArray());
    }
  }
  assert.ok(midday.storm<midday.rain&&midday.rain<midday.clear);
  assert.ok(midday.snow>midday.clear&&midday.fog>midday.clear);
  sky.dispose();
});

test('twilight remains pink above the shadow after adding the exposed night background',()=>{
  const data=daylight(),sky=skyLighting({daylight:data});
  const weather=createWeather({preset:'clear',latitude:0,day:81});
  for(const sun of [-1,-1.5,-2]){
    const s=weather.setHour(6+sun/15),{gain,nightGain}=sky(s.sun.y,1,1.7);
    const belt=sample(data,sun,12,180).map((v,k)=>gain*v+nightZenith[k]*s.night*nightGain);
    assert.ok(belt[0]>belt[1]&&belt[0]>belt[2],belt.join(' '));
  }
  near(sky(-.19,1,1.7).nightGain,1,1e-8);
  near(sky(-1,1,1.7).nightGain,1,1e-8);
});

test('the solar disc sets below the tangent and fades earlier through haze',()=>{
  const clear=skyLighting({daylight:daylight(),turbidity:1});
  const summerSky=skyLighting({daylight:daylight()});
  const haze=skyLighting({daylight:daylight(),turbidity:6});
  let previous=0;
  for(let i=-50;i<=50;i++){
    const {disc}=clear(sine(i*.01),1,0);
    assert.ok(disc>=previous&&disc<=1);
    previous=disc;
  }
  near(clear(0,1,0).disc,.5,.001);
  near(clear(sine(-1),1,0).disc,0,0);
  assert.ok(clear(sine(-1),1,3000).disc>.99);
  assert.ok(haze(sine(2),1,1.7).disc<summerSky(sine(2),1,1.7).disc*.2);
  near(haze(sine(15),1,1.7).disc,1,0);
});

test('cloud heights put each illuminated face on its own spectral solar path',()=>{
  const lighting=skyLighting({daylight:daylight()});
  const sheets={x:6800,y:9800};
  for(const angle of [6,3,0,-2,-4]){
    const s=sine(angle),light=lighting(s,1,112,true,sheets);
    const check=(rgb,h,sun)=>{
      const reference=solarBeam(h,sun,192);
      for(let k=0;k<3;k++){
        const expected=reference[k]*light.gain/(4*Math.PI);
        near(rgb[k],expected,.004*expected+.0006);
      }
    };
    check(light.base,.307,s);
    check(light.crest,.785,s);
    for(const [z,beam,paths] of [[6.8,light.middle,light.midPaths],[9.8,light.ice,light.icePaths]]){
      check(beam,z,s);
      check(paths.subarray(0,3),z,s-sheetSpan);
      check(paths.subarray(3,6),z,s+sheetSpan);
      assert.ok(paths[8]>paths[7]&&paths[7]>paths[6]&&paths[6]>0);
    }
    if(angle===-2){
      assert.ok(Y(light.crest)===0&&light.middle[0]>7*light.middle[1]);
      assert.ok(light.ice[0]>light.middle[0]&&light.midPaths[0]===0&&light.midPaths[3]>light.middle[0]);
    }
    if(angle===-4)assert.ok(Y(light.middle)===0&&Y(light.ice)===0);
  }
  const dark=lighting(sine(-2),1,112,true);
  assert.ok(Y(dark.middle)===0);
  const z=lighting(sine(-2),1,112,true,sheets).midPaths[6];
  assert.ok(z>lighting(sine(-2),1,2400,true,sheets).midPaths[6]);
  near(lighting(sine(-2),1,6800,true,sheets).midPaths[6],0,1e-8);
  assert.ok(lighting(sine(-2),1,112,true,sheets).middle[0]>.04);
  for(const cloudscape of [{middleHeight:785},{middleHeight:900,verticalScale:2},
    {middleHeight:NaN},{middleHeight:null},{cirrusHeight:Infinity},{middleHeight:8000,cirrusHeight:8000},{cirrusHeight:20001}]){
    assert.throws(()=>createWeather({cloudscape}),RangeError);
  }
});

test('changing eye height updates only the view segment of each ray',()=>{
  const lighting=skyLighting({daylight:daylight()});
  const sheets={x:6800,y:18000};
  const get=(eye,cloud=.42)=>lighting(sine(3),1,eye,true,sheets,cloud);
  const atSea=get(0);
  const beams=[...atSea.base,...atSea.crest,...atSea.middle,...atSea.ice];
  const initial=atSea.icePaths.slice(6);
  const atBank=get(550),profile=optics();
  for(let k=0;k<3;k++){
    const r=earth.rayleigh[k],m=profile.extinction[k],w=earth.ozone[k];
    const expected=8*r*(1-Math.exp(-18/8))+w*64/30+
      1.2*m*(1-Math.exp(-18/1.2))*(1-earth.scatteringAlbedo*earth.g**2);
    near(initial[k],expected,1e-7);
    near(atBank.eyeLoss[k],.001*(r*Math.exp(-.55/8)+m*Math.exp(-.55/1.2)),1e-10);
    assert.ok(atBank.icePaths[6+k]<initial[k]);
  }
  const above=get(18000);
  near(above.icePaths[8],0,1e-8);
  [...above.base,...above.crest,...above.middle,...above.ice].forEach((v,k)=>near(v,beams[k],1e-10));
  const shadow=above.diffuse.slice();
  assert.ok(get(0,.06).screen[3]===0);
  assert.ok(get(0,.42).screen[3]>.95);
  get(0).diffuse.forEach((v,k)=>near(v,shadow[k],1e-8));
});

test('changing wetness, cover or height with a fixed sun refreshes the gap spectrum',()=>{
  const lighting=skyLighting({daylight:daylight()});
  const get=(wet,cloud=.36,scale=1,s=.6)=>lighting(s,scale,52,false,undefined,cloud,wet,.36);
  const fair=get(0),gap=fair.column.slice(),shade=fair.diffuse.slice();
  near(fair.returnDepth[0],8*earth.rayleigh[0]*(630/680)**4,1e-10);
  assert.ok(fair.fairDay===1&&fair.aureole>3000);
  const wet=get(1),cloudy=wet.column.slice();
  assert.ok(wet.fairDay===0&&wet.aureole===310);
  assert.ok(gap[0]<cloudy[0]&&gap[1]>cloudy[1]&&gap[2]>cloudy[2]);
  for(let k=0;k<3;k++){
    near(wet.returnDepth[k],8*earth.rayleigh[k],1e-10);
    near(wet.diffuse[k],shade[k],1e-10);
  }
  const half=get(.075);
  near(half.fairDay,.5,1e-8);
  for(let k=0;k<9;k++)near(half.column[k],.5*(gap[k]+cloudy[k]),1e-6);
  assert.ok(get(0,.8).fairDay===0);
  const open=get(0,0);
  assert.ok(open.screen[3]===0);
  for(let k=0;k<9;k++)near(open.column[k],gap[k],1e-8);
  const high=get(0,.36,3);
  assert.ok(high.column[8]<gap[8]);
  const restored=get(0);
  for(let k=0;k<9;k++)near(restored.column[k],gap[k],1e-8);
  assert.ok(get(0,.36,1,sine(6)).fairDay===0);
});

test('the last broad order converges before a shadow ray can skip a whole probe',()=>{
  const {stop,extinction,broad}=bankShadow;
  const source=makeCloudTrace();
  assert.ok(source.includes(`if(tau>${stop}.)break;`));
  assert.ok(source.includes(`smoothstep(${stop/2}.,${stop}.,tau)`));
  assert.ok(source.includes(`mix(${extinction}*tau,1./${broad},opaque)`));
  const depth=tau=>{
    const f=Math.min(1,Math.max(0,2*tau/stop-1));
    return extinction*tau+(1/broad-extinction*tau)*f*f*(3-2*f);
  };
  near(depth(stop/2),extinction*stop/2,1e-8);
  assert.ok(Math.exp(-extinction*stop)<.001&&Math.exp(-broad*extinction*stop)>.45);
  for(const order of [1,.376,broad]){
    const pass=tau=>Math.exp(-order*depth(tau));
    for(let i=1;i<=200;i++)assert.ok(pass(i)<=pass(i-1)+1e-10);
    near(pass(stop-.001),pass(stop+200),1e-8);
  }
});

test('only the air path to a distant cloud stretches to the terrestrial horizon',()=>{
  const eye=52,light=skyLighting({daylight:daylight()})(.6,1,eye,false,undefined,.36);
  for(const atmosphere of [false,true]){
    const source=makeCloudTrace({atmosphere});
    assert.ok(source.includes('cloudLevel(shortPath,slopeAir,heightASL)'));
    assert.ok(source.includes('sheetDistance(slopeAir,baseHeight'));
    assert.ok(source.includes('airShadow*=distance/max(.001,distance+extra)'));
  }
  // Recover the height from the short chord, then intersect that height
  // over the Earth. Linear contrast is lost fastest near the tangent.
  let previous=0;
  for(const [angle,distance] of [[.45,4537],[1.42,4325],[3.12,3782],[10.41,1605],[90,480]]){
    const h=sine(angle),r=airRadius+eye,R=earth.radius*1000+eye;
    const rise=Math.sqrt(r*r+distance*(distance+2*r*h))-r;
    const chord=Math.sqrt((R*h)**2+rise*(2*R+rise))-R*h;
    const local=distance/chord;
    assert.ok(local>=previous&&local<=1.00001);
    previous=local;
    for(const loss of light.eyeLoss){
      const transmission=Math.exp(-loss*chord);
      if(angle<1.5)assert.ok(transmission<.3&&local<.36);
      if(angle>10)near(transmission,Math.exp(-loss*distance),.04);
    }
    if(angle===90)near(chord,distance,.00001);
  }
});
