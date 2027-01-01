import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Scene,Vector3} from 'three';
import {createStormFront,createWeather,createWeatherSky,prepareSky,prepareAtmosphere,presets} from '../src/index.js';
import {daylightAt} from '../src/weather/solar-air.js';
import {airRadiance,earth} from '../src/weather/atmosphere.js';
import {moments} from '../demo/start.js';
import {skies} from '../demo/skies.js';
import {device} from './sky-renderer.mjs';

// Match the poses and initial conditions of tools/sky-compare without
// a canvas. Keep the same sky alive while switching between presets.
function* frames(name,camera){
  const front=name.startsWith('front-')?Number(name.slice(6)):0;
  const p=front?moments.autumn:moments[name]??skies[name];
  const weather=createWeather({
    preset:{...presets[p.preset],...p.weather},seed:p.seed,hour:p.hour,north:p.north,day:p.day,
    ambientCover:p.ambientCover,season:p.season,timeScale:6,transition:1.55,flashes:false,cloudscape:p.cloudscape??null,
    stormFront:front?createStormFront({seed:p.seed}):null,rainbow:name==='after'?1:p.rainbow??0
  });
  camera.fov=p.fov??52;
  camera.position.set(0,p.eye??52,0);
  camera.rotation.set(p.pitch,p.yaw,0,'YXZ');
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  if(front)weather.update(front);
  yield [weather.update(0,camera.position),cut];
  for(let i=0;i<105;i++){
    if(i>=45&&i<60){
      camera.rotation.y+=.012;
      camera.rotation.x+=.003;
    }
    weather.update(1/60,camera.position);
  }
  camera.updateMatrixWorld();
  yield [weather.state,rest];
}

const Y=([r,g,b])=>.212639*r+.715169*g+.072192*b;
const cut={summer:[160,82],spring:[129,102],after:[333,73],drift:[264,150]};
const rest={summer:[126,36],spring:[261,81],after:[558,186],drift:[400,86]};

// Reconstruct a gap from the coefficients sent to the shader. Comparisons
// are linear before the display curve, at identical sun and view angles.
function gapLight(u,fields,h,mu,atmosphere){
  const s=u.solarDir.value.y;
  const az=(mu-h*s)/Math.sqrt(Math.max(1e-7,(1-h*h)*(1-s*s)));
  const base=atmosphere?airRadiance(atmosphere,u.heightASL.value*.001,h,s,mu,{steps:32})
    :daylightAt(fields.daylight,h,s,az);
  const clear=base.map(c=>c*u.airGain.value);
  const col=u.airColumn.value.elements,q=u.bankScreen.value;
  const d=1/Math.sqrt(h*h+.0025);
  const shadow=q.z*(1-Math.exp(q.x*Math.min(10,q.y+d)))*(1-Math.exp(-23*h));
  const overlap=(1+u.aureole.value*Math.max(0,1-mu))**-1.5;
  const depth=u.returnDepth.value.toArray(),aerosol=u.aerosolReturn.value.toArray();
  const g=earth.g/(1+earth.g),phase=3*g*mu+2.5*g*g*(3*mu*mu-1);
  const gap=clear.map((c,k)=>{
    const direct=col[k]*(1+mu*mu)*d*Math.exp(-col[k+3]*d);
    const diffuse=(col[k+6]+aerosol[k]*phase)*(1-Math.exp(-depth[k]*d));
    const gap=direct+diffuse;
    const opening=c+u.fairDay.value*Math.max(0,gap-c);
    return c+shadow*(gap-c+overlap*(opening-gap));
  });
  return {gap,clear};
}

// Three's ACES fit at the comparison camera exposure. Keep display
// checks separate from the linear radiance and daylight-table checks.
function display([r,g,b]){
  const curve=x=>{
    const v=x*.846/.6;
    return (v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);
  };
  const x=curve(.59719*r+.35458*g+.04823*b);
  const y=curve(.076*r+.90834*g+.01566*b);
  const z=curve(.0284*r+.13383*g+.83777*b);
  return [1.60475*x-.53108*y-.07367*z,-.10208*x+1.10813*y-.00605*z,-.00327*x-.07276*y+1.07602*z]
    .map(v=>Math.round(255*(v<.0031308?12.92*v:1.055*v**(1/2.4)-.055)));
}

function checkGap(name,[x,y],u,camera,fields){
  const ray=(px,py)=>new Vector3((px+.5)/560-1,1-(py+.5)/320,.5).unproject(camera).sub(camera.position).normalize();
  const v=ray(x,y),mu=v.dot(u.solarDir.value);
  const {gap,clear}=gapLight(u,fields,v.y,mu);
  const ratio=gap[2]/gap[0];
  // Backlit gaps lose the broad glare. Across the sky, cloud return
  // can lift the diffuse component slightly in very clean air.
  const limit=mu>0?.75:1.15;
  assert.ok(Y(gap)>.12&&Y(gap)<.38&&Y(gap)<limit*Y(clear),name+' Y '+Y(gap));
  // The target upper blue corresponds to about 6.55 in linear B/R.
  assert.ok(ratio>2.8&&ratio<7&&ratio>clear[2]/clear[0],name+' B/R '+ratio);
  if(name==='drift'&&x===rest.drift[0]){
    // These two pixels read (80,107,157) and (112,139,180) before the correction.
    const [r,g,b]=display(gap);
    assert.ok(Math.abs(r-70)<9&&Math.abs(g-120)<9&&Math.abs(b-185)<10,'high drift '+[r,g,b]);
    assert.ok((g-r)/(b-r)>.39&&(g-r)/(b-r)<.55,'clear daylight hue');
    const mid=ray(480,292),low=ray(550,480);
    const middle=display(gapLight(u,fields,mid.y,mid.dot(u.solarDir.value)).gap);
    const horizon=display(gapLight(u,fields,low.y,low.dot(u.solarDir.value)).gap);
    assert.ok(middle[0]>r+25&&middle[1]>g+20&&middle[2]>b+10);
    assert.ok(horizon[0]>middle[0]+35&&horizon[2]-horizon[0]<50);
  }
  const shade=u.skyDiffuse.value;
  assert.ok(shade.b>2*shade.r&&shade.g>shade.r&&shade.b>shade.g,name+' shade');
  assert.ok(u.crestBeam.value.r>shade.r*3,name+' exposed edge');
}

test('the 22 ready views transfer finite layer colours and blue daylight gaps',async()=>{
  const fields=await prepareSky({worker:false});
  const all=[...Object.keys(moments),...Object.keys(skies),'front-6','front-13','front-20','front-26'];
  const air=['summer','autumn','veil','embers','blue','front-13'];
  let views=0;
  for(const list of [all,air]){
    const renderer=device(false),camera=new PerspectiveCamera(52,1120/640,.08,40000);
    const atmosphere=list===air?await prepareAtmosphere({worker:false}):null;
    const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields,atmosphere});
    for(const name of list)for(const [state,gaps] of frames(name,camera)){
      sky.invalidateHistory();
      sky.update(state,'high');
      const u=renderer.passes.at(-2).material.uniforms;
      for(const key of ['baseBeam','crestBeam','broadBeam','cloudBeam','skyDiffuse','iceBeam','middleBeam',
        'airColumn','returnDepth','midPaths','icePaths','airSun','horizonColor']){
        assert.ok(u[key].value.toArray().every(v=>Number.isFinite(v)&&v>=0),name+' '+key);
      }
      assert.ok(u.aerosolReturn.value.lengthSq()===0,name+' regional sky');
      const daylight=name==='after'?.5:gaps[name]?1:0;
      assert.ok(Math.abs(u.fairDay.value-daylight)<1e-6,name+' daylight blend');
      if(gaps[name])checkGap(name,gaps[name],u,camera,fields);
      if(['autumn','winter','shelf','veil'].includes(name)||name.startsWith('front-')){
        const base=u.baseBeam.value,crest=u.crestBeam.value,shade=u.skyDiffuse.value;
        assert.ok(state.sun.y>0&&state.sun.y<.10);
        assert.ok(crest.r>base.r&&base.r>2*base.g&&base.g>base.b,name+' direct');
        assert.ok(shade.b>shade.r&&shade.b>shade.g,name+' diffuse');
        assert.ok(u.broadBeam.value.r>u.cloudBeam.value.r,name+' forward');
      }
      if(name==='blue'){
        assert.ok(u.airNight.value>.95&&u.lightMix.value.y>.9);
        assert.ok(Y(u.iceBeam.value.toArray())===0&&u.bankScreen.value.w===0);
      }
      if(name==='embers'){
        assert.ok(state.sun.y<0&&Y(u.crestBeam.value.toArray())===0);
        const paths=u.midPaths.value.elements;
        assert.ok(paths[3]>1&&paths[3]>3*paths[4]&&paths[4]>paths[5]&&paths[0]===0);
        assert.ok(u.sheetDepth.value>.1&&u.skyDiffuse.value.b>u.skyDiffuse.value.r);
        const mid=u.middleBeam.value,ice=u.iceBeam.value;
        assert.ok(ice.r>mid.r&&mid.r>7*mid.g&&mid.g>mid.b&&mid.r>.04);
      }
      if(gaps===rest)views++;
    }
    sky.dispose();
  }
  assert.ok(views===22);
});

test('cleaner air preserves both daylight poses without flat white gaps',async()=>{
  const renderer=device(false),camera=new PerspectiveCamera(52,1120/640,.08,40000);
  const fields=await prepareSky({worker:false,turbidity:2});
  const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields});
  for(const name of Object.keys(cut))for(const [state,gaps] of frames(name,camera)){
    sky.update(state,'high');
    checkGap(name,gaps[name],renderer.passes.at(-2).material.uniforms,camera,fields);
  }
  sky.dispose();
});

test('the solar opening falls steeply off the disc and broadens with slant aerosol depth',async()=>{
  const angles=[.4,.6,1,1.5,2,3,4,6,8];
  let previous=0;
  for(const turbidity of [1,2,3,6,10]){
    const renderer=device(false),camera=new PerspectiveCamera(52,1120/640,.08,40000);
    const fields=await prepareSky({worker:false,turbidity});
    const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields});
    let summer;
    for(const name of ['summer','spring']){
      const [state]=frames(name,camera).next().value;
      sky.update(state,'high');
      const u=renderer.passes.at(-2).material.uniforms;
      const profile=angles.map(a=>Y(gapLight(u,fields,u.solarDir.value.y,Math.cos(a*Math.PI/180)).gap));
      assert.ok(profile.every((y,i)=>y>0&&(!i||y<profile[i-1])),name+' monotonically falling aureole');
      const width=Math.sqrt(2/u.aureole.value);
      if(name==='summer'){
        assert.ok(width>previous);
        previous=summer=width;
      }else assert.ok(width>summer);
      if(turbidity===1)assert.ok(profile[0]<1.1*profile[4],name+' nearly aerosol-free');
      if(turbidity===3){
        assert.ok(profile[2]<.7*profile[0]&&profile[4]<.38*profile[0],name+' inner slope');
        assert.ok(profile[6]<.24*profile[0]&&profile[8]<.45,name+' outer slope');
      }
    }
    sky.dispose();
  }
});

const radians=Math.PI/180;
const pageWeather=(preset,ambientCover)=>createWeather({
  preset,ambientCover,day:81,latitude:0,seed:2885,timeScale:0,flashes:false
});
function direction(s,elevation,azimuth){
  const h=Math.sin(elevation*radians);
  return [h,h*s+Math.sqrt((1-h*h)*(1-s*s))*Math.cos(azimuth*radians)];
}

// CIE 1976 u',v' from the zenith polynomials in Preetham et al.
// (1999), A Practical Analytic Model for Daylight, appendix A.2.
// Each row holds the two reference pairs for T=2 and T=3.
const zenithUV={
  5: [[.18263,.43659],[.18337,.44003]],
  15:[[.17792,.41586],[.17928,.42331]],
  30:[[.17540,.40125],[.17681,.41024]],
  60:[[.18061,.41365],[.18068,.41673]]
};
function chromaticityError([r,g,b],[u,v]){
  const x=.41239*r+.35758*g+.18048*b,y=Y([r,g,b]),z=.01933*r+.11919*g+.95053*b;
  const scale=x+15*y+3*z;
  return Math.hypot(4*x/scale-u,9*y/scale-v);
}

// The page uses a single sky per turbidity and reuses it at four hours.
// Sample the background before any droplets, ice, ground edge or sun disc.
// Take copies because the uniforms are updated in place.
function samplePage(sky,renderer,fields,atmosphere,weather,elevation){
  sky.invalidateHistory();
  sky.update(weather.setHour(6+elevation/15));
  const u=renderer.passes.at(-2).material.uniforms,s=u.solarDir.value.y;
  assert.ok(Math.abs(s-Math.sin(elevation*radians))<1e-12);
  assert.ok(u.cloud.value===weather.state.clouds&&u.heightASL.value===1.7);
  assert.ok(sky.reflection.waterHorizon===u.horizonColor);
  assert.ok(sky.reflection.skyTexture.value===renderer.passes.at(-1).target.texture);
  const rays=[];
  for(const view of [0,5,15,30,60])for(const az of [0,45,90,180])rays.push(direction(s,view,az));
  rays.push([1,s]);
  for(const angle of [.6,2,8])rays.push([s,Math.cos(angle*radians)]);
  return {
    colours:rays.map(([h,mu])=>gapLight(u,fields,h,mu,atmosphere).gap),
    light:[u.airGain.value,...u.airSun.value.toArray(),u.lightMix.value.x,
      ...u.horizonColor.value.toArray(),...u.skyDiffuse.value.toArray()],
    shadow:u.bankScreen.value.w
  };
}

test('clear and partly cloudy have the same RGB sky at 24 directions in each daylight cell',async()=>{
  const camera=new PerspectiveCamera(90,960/400,.1,2000),heights=[60,30,15,5];
  camera.position.y=1.7;
  for(const turbidity of [2,3,6]){
    const fields=await prepareSky({worker:false,turbidity});
    for(const atmosphere of [null,await prepareAtmosphere({worker:false,turbidity})]){
      // Switching the page selector creates a new sky. Share only the
      // immutable bakes so a stale lighting cache cannot fake agreement.
      async function column(preset){
        const renderer=device(false),weather=pageWeather(preset);
        const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields,atmosphere});
        try{return heights.map(e=>samplePage(sky,renderer,fields,atmosphere,weather,e))}
        finally{sky.dispose()}
      }
      const clear=await column({clouds:0,speed:0}),fair=await column('fair'),thin=await column('clear');
      for(const [row,elevation] of heights.entries()){
        const label='T '+turbidity+', sun '+elevation+(atmosphere?' altitude':' table');
        const a=clear[row];
        assert.ok(a.shadow===0&&a.colours.length===24,label);
        assert.ok(fair[row].shadow>0&&thin[row].shadow===0,label+' local cloud shade');
        for(const b of [fair[row],thin[row]]){
          for(let i=0;i<24;i++)for(let k=0;k<3;k++){
            const x=a.colours[i][k],y=b.colours[i][k];
            assert.ok(x>=0&&Math.abs(x-y)<1e-7,label+' ray '+i+' channel '+k+' '+x+' vs '+y);
          }
          assert.ok(a.light.every((v,i)=>Math.abs(v-b.light[i])<1e-7),label+' sky, disc and horizon');
        }
        if(turbidity<=3){
          const error=chromaticityError(a.colours[20],zenithUV[elevation][turbidity-2]);
          assert.ok(error<(elevation>=30?.022:.03),label+' zenith Δuv '+error);
        }
        // Equality alone would also pass if both paths reverted to raw haze.
        if(elevation>=30&&turbidity<=3){
          const [red,green,blue]=a.colours[14]; // 30° up, 90° across
          assert.ok(blue>4*red&&blue>green&&green>red,label+' daylight blue');
          const [inner,mid,outer]=a.colours.slice(-3).map(Y);
          assert.ok(inner>1.5*mid&&mid>outer&&outer<.55,label+' solar falloff '+[inner,mid,outer]);
        }
      }
    }
  }
});

test('unobstructed sky luminance follows the five measured meridians of Duntley et al. (1964)',async()=>{
  // Visibility, doi:10.1364/AO.3.000549, tables 6.1–6.6. Convert the
  // 8.52 km surface attenuation length to an equivalent T at 550 nm.
  // This uniform profile cannot reproduce the site's elevated haze.
  const depth=(1/8.52-earth.rayleigh[1])*1.2;
  const turbidity=(depth*.55**1.3+.04586)/.04608;
  assert.ok(turbidity>2&&turbidity<3);
  const fields=await prepareSky({worker:false,turbidity});
  const renderer=device(false),camera=new PerspectiveCamera();
  camera.position.y=1.7;
  const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields});
  sky.update(pageWeather({clouds:0,speed:0}).setHour(6+48.5/15));
  const u=renderer.passes.at(-2).material.uniforms;
  // Zero-altitude rows in foot-lamberts. The solar meridian has a
  // zenith reading instead of the missing sample at 45° elevation.
  const meridians=[
    [0,950,1300,3000,3850,3500,4350,4600,4600],
    [45,1180,1410,1760,1740,2600,3190,3220,2400],
    [90,925,910,990,1110,1580,1850,2090,1450],
    [135,690,640,690,880,1450,1720,1980,1470],
    [180,700,640,660,950,1600,1900,2500,1500]
  ];
  let error=0;
  for(const [az,...measured] of meridians){
    const heights=az===0?[90,75,60,30,15,10,5,0]:[75,60,45,30,15,10,5,0];
    for(const [i,view] of heights.entries()){
      const [h,mu]=direction(u.solarDir.value.y,view,az);
      const {gap}=gapLight(u,fields,h,mu);
      // Compare kcd/m² at the sky, removing only the camera gain.
      const estimate=Y(gap)*133.334/u.airGain.value;
      const relative=Math.abs(estimate/(measured[i]*.00342626)-1);
      const limit=view===0?.52:az===0?.57:.30;
      assert.ok(relative<limit,az+'° azimuth, '+view+'° view, error '+relative);
      error+=relative;
    }
  }
  assert.ok(error/40<.18,'mean relative error '+error/40);
  sky.dispose();
});

test('a regional deck changes illumination on a paused frame independently of local water',async()=>{
  for(const amount of [-.01,1.01,NaN,null])assert.throws(()=>pageWeather('fair',amount),RangeError);
  const fields=await prepareSky({worker:false}),renderer=device(false),camera=new PerspectiveCamera();
  const sky=await createWeatherSky({renderer,camera,scene:new Scene(),fields});
  const sample=(clouds,ambient)=>{
    const state=pageWeather({clouds},ambient).setHour(10);
    sky.update(state);
    const u=renderer.passes.at(-2).material.uniforms;
    assert.ok(u.cloud.value===clouds);
    return gapLight(u,fields,.5,0).gap;
  };
  const open=sample(.36);
  const regional=sample(.36,.36);
  assert.ok(Math.abs(Y(open)-Y(regional))>.01);
  const same=sample(.36,.36);
  assert.ok(sky.stats().history.stationary===1);
  const gap=sample(0,.36);
  const restored=sample(0);
  for(let k=0;k<3;k++){
    assert.ok(regional[k]===same[k]&&regional[k]===gap[k]);
    assert.ok(open[k]===restored[k]);
  }
  for(const clouds of [.01,.06,.12,.27,.42,.5]){
    const c=sample(clouds,0);
    assert.ok(open.every((v,k)=>v===c[k]));
  }
  // A thin regional deck must not bring back the wide white aureole
  // as forward scattering moves between the aerosol and the bank.
  for(const cover of [.06,.10,.14,.16,.20,.24,.26,.30,.42]){
    sample(.42,cover);
    const u=renderer.passes.at(-2).material.uniforms;
    const c=gapLight(u,fields,u.solarDir.value.y,Math.cos(8*radians)).gap;
    assert.ok(Y(c)<.55,'8° from sun at regional cover '+cover);
  }
  sky.dispose();
});
