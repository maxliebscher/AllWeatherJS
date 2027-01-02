import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Data3DTexture,DataUtils,LinearFilter,MathUtils,PerspectiveCamera,RedFormat,Scene,Vector3} from 'three';
import {cloudFormKinds,createWeather,createWeatherSky,prepareCloudForm} from 'allweatherjs';
import {generateCloudForm} from '../tools/generate-cloud-forms.mjs';
import {makeCloudTrace,terrainProfile} from '../src/clouds/march.js';
import {placements} from '../src/clouds/forms.js';
import {broadRadius,formLights} from '../src/clouds/form-light-grid.js';
import {skyDisplay} from '../src/clouds/lens.js';
import {formNetwork} from '../src/clouds/form-network.js';
import {shadowFragment} from '../src/clouds/shadows.js';
import {assembleSkyShader} from '../src/gpu/assemble.js';
import {device,fields} from './sky-renderer.mjs';

test('every shipping form matches its generator and fades on all six faces',async()=>{
  assert.deepEqual(cloudFormKinds,['congestus','supercell','lenticular','kelvin-helmholtz','mammatus']);
  let size=0;
  for(const kind of cloudFormKinds){
    const files=[];
    const form=await prepareCloudForm(kind,{load:async url=>{
      files.push(url.pathname.split('/').pop());
      const file=await readFile(url);
      size+=file.length;
      return file;
    }});
    assert.deepEqual(files,[kind+'.bin']);
    const {width:w,height:h,depth:d,data}=form;
    const generated=generateCloudForm(kind);
    const n=data.length;
    assert.deepEqual(data,generated.subarray(8,8+n));
    assert.deepEqual(form.distance,generated.subarray(8+n,8+n+n/8));
    assert.deepEqual(form.material,generated.subarray(8+n+n/8));
    assert.deepEqual([w,h,d],Array.from(generated.subarray(5,8)));
    const columns=new Uint8Array(w*h);
    let solids=0,border=0;
    for(let z=0;z<d;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const n=data[x+w*(y+h*z)];
      if(!x||!y||!z||x===w-1||y===h-1||z===d-1)border+=n;
      if(n>64){solids++;columns[x+w*y]=1}
    }
    assert.equal(border,0,kind);
    assert.ok(solids>.02*data.length&&solids<.5*data.length,kind+' fill');
    const runs=line=>line.reduce((count,n,k)=>count+(n&&!line[k-1]?1:0),0);
    if(kind==='congestus'){
      // The dry channel between the towers must not sever their common
      // base. Test the actual water, before filtering it on the GPU.
      const todo=new Int32Array(solids);
      const wet=data.slice();
      let end=0;
      function visit(i){
        if(wet[i]<=64)return;
        wet[i]=0;todo[end++]=i;
      }
      visit(wet.findIndex(value=>value>64));
      for(let j=0;j<end;j++){
        const i=todo[j];
        visit(i-1);visit(i+1);visit(i-w);visit(i+w);visit(i-w*h);visit(i+w*h);
      }
      assert.equal(end,solids,'every resolved head connects to the same updraft');
      const outline=y=>columns.subarray(w*y,w*(y+1));
      const crown=outline(Math.floor(.79*h));
      assert.ok(crown.indexOf(1)>0&&crown.lastIndexOf(1)<.6*w,'off-centre crown');
      assert.ok(runs(outline(Math.floor(.53*h)))>=2,'separate towers');
      assert.ok(columns.subarray(0,w*Math.floor(.093*h)).includes(1),'shreds below the base');
    }
    if(kind==='lenticular'){
      const vertical=Array.from({length:h},(_,j)=>data[w/2+w*(j+h*d/2)]>64);
      assert.equal(runs(vertical),2,'two separated lenses');
      assert.ok(vertical.filter(Boolean).length<h*.24,'thin condensation layers');
    }
    if(kind==='kelvin-helmholtz'){
      const crests=Array.from({length:w},(_,i)=>columns[i+w*Math.floor(h*.65)]);
      assert.ok(runs(crests)>=5,'breaking crests');
    }
    if(kind==='supercell'){
      const extent=y=>columns.slice(w*y,w*(y+1)).lastIndexOf(1);
      assert.ok(extent(Math.floor(.76*h))>extent(Math.floor(.41*h))+.25*w,'projecting anvil');
    }
  }
  assert.ok(size<1024*1024,'all five compressed volumes together fit in 1 MiB');
});

test('the loader rejects missing, truncated and swapped forms',async()=>{
  let reads=0;
  await assert.rejects(prepareCloudForm('constructor',{load(){reads++}}),RangeError);
  assert.equal(reads,0);
  for(const load of [()=>new Uint8Array(0),()=>new Uint8Array([65,87,70,1,1,8,8,8]),
    url=>readFile(new URL('lenticular.bin',url))]){
    await assert.rejects(prepareCloudForm('supercell',{load}),/Invalid supercell/);
  }
  const bytes=new Uint8Array([65,87,70,1,0,2,2,2,0,0,0,0,0,0,0,0]);
  assert.equal((await prepareCloudForm('congestus',{load:()=>bytes.buffer})).data.length,8);
});

const form={
  volume:{kind:'congestus',data:new Uint8Array(64).fill(209),width:4,height:4,depth:4},
  position:{x:12,y:1400,z:-700},size:{x:620,y:930,z:520},bearing:90
};
const setup=(native=false)=>({camera:new PerspectiveCamera(),scene:new Scene(),renderer:device(native),fields});

test('raised layers share heights with shadows, and a return to the ordinary sky resets the depth scale',async()=>{
  const options=setup(),sky=await createWeatherSky(options);
  const layer=createWeather({preset:'fair',cloudscape:{verticalScale:3.45}}).state;
  sky.update(layer);
  const [shadow,trace]=options.renderer.passes;
  const u=trace.material.uniforms;
  for(const name of ['baseHeight','layerDepth','topHeight','airRadius','layerScale']){
    assert.equal(u[name],shadow.material.uniforms[name]);
  }
  assert.equal(u.baseHeight.value,307*3.45);
  assert.equal(u.topHeight.value,785*3.45);
  assert.equal(u.layerDepth.value,478*3.45);
  assert.equal(u.layerScale.value,3.45);
  assert.equal(sky.sky.material.uniforms.layerScale,u.layerScale);
  sky.update(createWeather().state);
  assert.equal(u.layerScale.value,1);
  sky.dispose();
});

test('staged placements snapshot the edit, yield, and cannot replace a newer scene',async()=>{
  for(const native of [false,true]){
    const options=setup(native),sky=await createWeatherSky(options);
    const state=createWeather({hour:12}).state;
    const sun=new Vector3().copy(state.sun);
    const position={...form.position};
    let runs=0;
    const job=sky.prepareCloudForms([{...form,position}],sun,ms=>{
      assert.ok(ms>=0);runs++;
    });
    position.x=900;
    sun.negate();
    assert.equal(runs,0);
    sky.update(state);
    assert.equal(sky.stats().cloudForms,0);
    assert.equal(await job,true);
    assert.ok(runs>=2);
    sky.update(state);
    assert.equal(sky.stats().cloudForms,1);
    assert.equal(sky.stats().formLighting.writes,1);
    assert.equal(sky.stats().formLighting.pending,0);
    if(!native)assert.equal(options.renderer.passes.at(-2).material.uniforms.formCentre0.value.x,12);
    await assert.rejects(sky.prepareCloudForms([form],new Vector3()),RangeError);
    await assert.rejects(sky.prepareCloudForms([form],null),TypeError);
    const lost=sky.prepareCloudForms([form,form],state.sun);
    const won=sky.prepareCloudForms([form],state.sun);
    assert.equal(await lost,false);
    assert.equal(await won,true);
    const stale=sky.prepareCloudForms([form],state.sun);
    sky.setCloudForms([]);
    assert.equal(await stale,false);
    sky.update(state);
    assert.equal(sky.stats().cloudForms,0);
    const last=sky.prepareCloudForms([form],state.sun);
    sky.dispose();
    assert.equal(await last,false);
    await assert.rejects(sky.prepareCloudForms([form],state.sun),/disposed/);
  }
});

test('only the final canvas of a raised sky receives spatial dither',async()=>{
  for(const native of [false,true]){
    const options=setup(native);
    const {renderer}=options;
    const sky=await createWeatherSky(options);
    const display=sky.sky;
    const mode=()=>{
      display.onBeforeRender(renderer);
      if(!native)return display.material.uniforms.skyDither.value;
      const call=display.material.fragmentNode;
      const {controls}=assembleSkyShader(skyDisplay,'display');
      const index=controls.findIndex(input=>input.name==='skyDither');
      return call.parameters[1+index].value; // first argument is UV
    };
    renderer.setRenderTarget(null);
    assert.equal(mode(),0,'an ordinary sky stays as it is');
    sky.update(createWeather({preset:'fair',cloudscape:{verticalScale:2}}).state);
    renderer.setRenderTarget({});
    assert.equal(mode(),0);
    renderer.setRenderTarget(null);
    assert.equal(mode(),native?2:1);
    renderer.setRenderTarget({isPostProcessingRenderTarget:true});
    renderer.getOutputRenderTarget=()=>null;
    assert.equal(mode(),native?2:0);
    renderer.getOutputRenderTarget=()=>({});
    assert.equal(mode(),0);
    renderer.setRenderTarget(null);
    assert.equal(mode(),native?0:1);
    sky.dispose();
  }
});

test('the landscape flight rises through the gap and ends facing the storm',async t=>{
  const {createCloudStudy}=await import('../examples/cloud-scene.js');
  const loaded=[];
  t.mock.method(globalThis,'fetch',async url=>{
    loaded.push(url.pathname.split('/').pop());
    return new Response(await readFile(url));
  });
  const renderer=device();
  const study=await createCloudStudy(renderer);
  t.after(()=>study.dispose());
  const {view,sky,camera}=study;
  camera.aspect=16/9;
  camera.updateProjectionMatrix();
  assert.equal(await study.select('landscape'),true);
  assert.deepEqual(loaded.sort(),['congestus.bin','supercell.bin']);
  assert.equal(study.duration,20);
  assert.equal(view.bank,true);
  const previous=new Vector3(),forward=new Vector3(),direction=new Vector3();
  const frames=study.duration*60;
  let fadeStart,fadeEnd,lastWeight=1;
  for(let i=0;i<frames;i++){
    view.flight=i/(frames-1);
    renderer.passes.length=0;
    study.draw(1/60);
    camera.getWorldDirection(direction);
    const position=camera.position;
    if(i===0){
      assert.ok(position.y>0&&position.y<300);
      assert.equal(sky.stats().cloudForms,3);
      assert.equal(sky.stats().layers,3);
      // Check the emitted height ramp against the actual flight, including
      // the handoff while the camera is inside the layer.
      const {material}=renderer.passes.find(p=>p.material.fragmentShader?.includes('vec4 trace('));
      const limits=/smoothstep\(([.\d]+),([.\d]+),\(heightASL-baseHeight\)\/layerDepth\)/.exec(material.fragmentShader);
      assert.ok(limits);
      const u=material.uniforms;
      fadeStart=u.baseHeight.value+Number(limits[1])*u.layerDepth.value;
      fadeEnd=u.baseHeight.value+Number(limits[2])*u.layerDepth.value;
    }else{
      assert.ok(position.y>=previous.y&&position.z<previous.z,'forward climb');
      assert.ok(position.distanceTo(previous)<18&&direction.dot(forward)>.9999,'smooth movement');
    }
    if(i===frames/2)assert.ok(position.y>2200&&position.y<2400&&position.x>0&&position.x<900);
    const weight=1-MathUtils.smoothstep(position.y,fadeStart,fadeEnd);
    if(i<=540)assert.ok(weight===1,'keep the distant foot lit through the approach');
    if(i===560)assert.ok(weight>.85,'keep the lower hemisphere until the upper bank');
    if(i>=frames/2)assert.ok(weight===0,'unchanged second half');
    assert.ok(weight<=lastWeight&&lastWeight-weight<.04,'gradual exit from the haze');
    lastWeight=weight;
    previous.copy(position);
    forward.copy(direction);
  }
  const storm=new Vector3(-4720,5410,-18420).sub(previous).normalize();
  assert.ok(previous.y>3000&&forward.dot(storm)>.99);
  assert.equal(sky.stats().formLighting.writes,1,'fixed sunlight reuses the initial grid');
  assert.equal(sky.stats().history.reused,frames-1,'continuous flight reprojects after the opening');
  assert.equal(sky.stats().primarySteps,72,'retain full bank sampling while crossing the elevated field');
  study.reset();
  study.draw(1/60);
  assert.equal(sky.stats().history.first,2,'a reset is a cut');
  assert.equal(view.flight,0);
  camera.aspect=390/844;
  camera.updateProjectionMatrix();
  study.draw();
  const tower=new Vector3(3250,2710,-550).project(camera);
  assert.ok(Math.abs(tower.x)<.4&&Math.abs(tower.y)<.2,'portrait opens on the tower');
  view.flight=1;
  study.draw();
  assert.ok(camera.getWorldDirection(direction).dot(storm)>.99,'portrait ends on the storm');
  assert.equal(await study.select('congestus'),true);
  assert.equal(view.bank,false);
  assert.equal(loaded.length,2,'individual studies reuse the same volume');
});

test('the landscape film grows only the near placement and can seek back to the original cut',async t=>{
  const {createCloudStudy}=await import('../examples/cloud-scene.js');
  t.mock.method(globalThis,'fetch',async url=>new Response(await readFile(url)));
  const renderer=device(),study=await createCloudStudy(renderer,'high');
  t.after(()=>study.dispose());
  await study.select('landscape');
  function frame(i,x=0){
    study.camera.setViewOffset(3840,2160,x-9,-9,210,138);
    study.view.flight=i/1199;
    renderer.passes.length=0;
    study.draw(0);
    const {material}=renderer.passes.find(({material:m})=>m.fragmentShader?.includes('vec4 trace('));
    const u=material.uniforms;
    return {uniforms:u,tower:u.formData0.value,storm:u.formData1.value,small:u.formData2.value,
      loss:u.formSunLoss.value.clone(),shader:material.fragmentShader,grid:u.formLightGrid.value};
  }
  const before=frame(499);
  assert.ok(before.tower===before.small&&before.loss.lengthSq()===0);
  assert.ok(frame(500).grid===before.grid);
  const half=frame(545),full=frame(590);
  assert.ok(half.tower!==before.tower&&half.tower!==full.tower);
  assert.ok(full.storm===before.storm&&full.small===before.small);
  assert.ok(full.loss.x>half.loss.x&&half.loss.x>0);
  assert.equal(full.loss.y+full.loss.z+full.loss.w,0);
  const {wgsl}=assembleSkyShader(full.shader,'filmTrace');
  assert.ok(/dot\(\s*centreWater,\s*formSunLoss\s*\)/.test(wgsl));
  assert.ok(frame(590,192).grid===full.grid);
  // Project the wet cores, not the bounding box. Check the broad lean in
  // the full film frame independently of erosion and subpixel dithering.
  function outline(i){
    const {grid,uniforms:u}=frame(i);
    assert.ok(grid===full.grid);
    const camera=study.camera.clone();
    camera.clearViewOffset();
    const centre=u.formCentre0.value,scale=u.formScale0.value,turn=u.formTurn0.value;
    const {data,width,height,depth}=full.tower.image;
    const edge=[Infinity,Infinity,Infinity],p=new Vector3();
    for(let k=0;k<data.length;k++){
      if(data[k]<=64)continue;
      const x=((k%width+.5)/width-.5)/scale.x;
      const y=((Math.floor(k/width)%height+.5)/height-.5)/scale.y;
      const z=((Math.floor(k/(width*height))+.5)/depth-.5)/scale.z;
      p.set(x*turn.x-z*turn.y,y,z*turn.x+x*turn.y).add(centre).project(camera);
      if(p.z>1||Math.abs(p.y)>=1)continue;
      const band=Math.floor((1-p.y)*1.5);
      edge[band]=Math.min(edge[band],p.x);
    }
    return edge;
  }
  const [top,middle,base]=outline(660);
  assert.ok(base<middle&&middle<top,'the lower shelves step out into the valley');
  assert.ok(Math.min(...outline(749))>1,'the tower clears the frame before restoration');
  const tail=frame(750);
  assert.ok(tail.tower===before.tower&&tail.loss.lengthSq()===0);
  assert.ok(tail.shader===before.shader&&frame(499).grid===tail.grid);
});

test('the terrain trace filters transmission with cloud light using the existing sky samples',()=>{
  const options={forms:3,layered:true,atmosphere:true,attenuated:true,calm:true};
  const full=makeCloudTrace(options),matte=makeCloudTrace({...options,terrain:true});
  const normal=assembleSkyShader(full,'skyOnly'),valley=assembleSkyShader(matte,'valley');
  const taps=shader=>shader.match(/textureSampleLevel\(/g).length;
  // The land distance is the only extra picture, read in one place.
  assert.ok(valley.images.length===normal.images.length+1&&taps(valley.wgsl)===taps(normal.wgsl)+1);
  assert.ok(!full.includes('valleyCover'));
  assert.ok(makeCloudTrace({...options,panorama:true})===makeCloudTrace({...options,panorama:true,terrain:true}));
  const encoded=/plane\b[^;]*\b(\d+)\.\s*\*\s*layerScale\s*,\s*coverGround[^;]*;[^;]*plane,\s*(\d+)\.\s*\*\s*layerScale\s*,\s*trans/.exec(valley.wgsl);
  assert.ok(encoded&&/sky\s*\*\s*\(\s*trans\s*\*\s*background\s*\)/.test(valley.wgsl));
  // From inside a cloud both sides of the horizon store the same distance.
  assert.ok(/mix\([^;]*min\(\s*depth\b[^;]*enclosed\s*\)/.test(valley.wgsl)&&!full.includes('enclosed'));
  // A filtered clear/opaque pair must interpolate the two visible surfaces,
  // without a contribution from the planet used outside the terrain.
  const half=x=>DataUtils.fromHalfFloat(DataUtils.toHalfFloat(x));
  const {near,clear}=terrainProfile;
  for(const scale of [1,3.45])for(let i=0;i<=256;i++){
    const t=i/256,shade=.057,land=.11;
    const depth=half((1-t)*half(encoded[1]*scale)+t*half(encoded[2]*scale));
    const composed=half(shade*(1-t))+land*((depth/scale-near)/(clear-near));
    assert.ok(Math.abs(composed-(shade+(land-shade)*t))<.0003,'half-float footprint');
  }
});

test('shaded clouds share one indirect light at every distance and distant air converges to the existing sky without changing cloud transmission',()=>{
  const options={forms:3,layered:true,atmosphere:true,calm:true};
  for(const terrain of [false,true]){
    const glsl=makeCloudTrace({...options,terrain,attenuated:terrain});
    const {wgsl}=assembleSkyShader(glsl,'lowBank');
    for(const shader of [glsl,wgsl]){
      // One view weight for near and far, placed and ordinary clouds.
      assert.ok(shader.includes('lowerView')&&!/(bank|form)Reach|bankShare/.test(shader));
      assert.ok(/diffuse\s*=\s*mix\(\s*diffuse,\s*fill/.test(shader));
      assert.ok(/bankSky\s*\*=/.test(shader));
      const compact=shader.replace(/\s+/g,'');
      const air=compact.slice(compact.search(/mix\(skyDiffuse,(vec3f?\()?horizonColor/),compact.indexOf('front+=nightAir'));
      assert.ok(air.includes('horizonColor')&&air.includes('skyDiffuse'));
      assert.ok(air.includes('topHeight-heightASL')&&air.includes('airShadow*(1.-available)'));
      assert.ok(/front=mix\(front,(mix\()?sky,/.test(air));
      assert.ok(air.includes('passAir*=1.-veilWeight'));
      assert.ok(!/texture|\btrans[*+\-/]?=/.test(air));
    }
  }
  for(const other of [{forms:0},{layered:false},{atmosphere:false}]){
    assert.ok(!makeCloudTrace({...options,...other}).includes('veilWeight'));
  }
});

test('the cells of a long grazing ray stay shorter than a distant cloud without adding any',()=>{
  const glsl=makeCloudTrace({forms:4,layered:true,atmosphere:true,attenuated:true,calm:true,terrain:true});
  const block=/float anchor=[\s\S]*?float unit=[^;]*;/.exec(glsl)[0].replace(/\bfloat /g,'let ');
  const stride=/float projectedStride\(float depth,float unit\)\{([^}]*)\}/.exec(glsl)[1].replace(/\bfloat /g,'let ');
  const {min,max}=Math,clamp=(x,a,b)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,smoothstep=(a,b,x)=>{const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)};
  const plan=new Function('float','min','max','clamp','mix','smoothstep','bounds','span','steps',block+'return [anchor,unit]');
  const next=new Function('max','depth','unit',stride);
  function cells(start,span,steps=76){
    const [anchor,unit]=plan(Number,min,max,clamp,mix,smoothstep,{x:start},span,steps),list=[];
    for(let at=0;at<span&&list.length<200;at+=list.at(-1))list.push(next(max,anchor+at,unit));
    return list;
  }
  const far=cells(0,40000),near=cells(0,8000);
  assert.ok(far.length<=78&&far.at(-1)<2500&&far[0]<160,far.length+' '+far[0].toFixed(0)+' '+far.at(-1).toFixed(0));
  assert.ok(near[0]<100,'short rays keep their fine start');
});

test('a cloud covers the land behind it and a hill the cloud behind it at every height of the eye',async t=>{
  // Run the emitted depth code itself. Distances in metres.
  const glsl=makeCloudTrace({forms:3,layered:true,atmosphere:true,attenuated:true,calm:true,terrain:true});
  const js=code=>code.replace(/\/\/.*/g,'').replace(/\b(?:float|vec3) (\w+)=/g,'let $1=').replace(/\bdot\(ray,ray\)/g,'1');
  const limit=/float groundLimit\(float h\)\{([^}]*)\}/.exec(glsl)[1];
  const store=glsl.slice(glsl.indexOf('float depth=distanceSum'),glsl.indexOf('colour+=sky*(trans*background);'));
  assert.ok(limit.includes('landDistance')&&store.includes('landDistance'));
  const {min,max}=Math,mix=(a,b,k)=>a+(b-a)*k,smoothstep=(a,b,x)=>{const k=min(1,max(0,(x-a)/(b-a)));return k*k*(3-2*k)};
  const run=(code,result,names)=>new Function('min','max','mix','smoothstep',...Object.keys(names),js(code)+result)(min,max,mix,smoothstep,...Object.values(names));
  const {fadeStart,fadeEnd}=terrainProfile,layerScale=3.45;
  const end=(h,heightASL,land)=>run(limit.replace(/,land=/,';float land='),'',{h,heightASL,landDistance:()=>land});
  for(const eye of [210,330,718,870,1029,2500])for(const h of [-.05,-.01,0,.02]){
    assert.ok(end(h,eye,2000)<=2000,'the hill ends the cloud behind it');
    assert.equal(end(h,eye,0),h<0?eye/-h:1e7);
    for(const distance of [600,3000,6900,11500])for(const coverGround of [0,.4,1]){
      const stored=trans=>run(store,';return depth',{distanceSum:distance*(1-trans),trans,layerScale,coverGround,radius:20000,
        terrain:{z:1},ray:{y:h},landDistance:()=>30000})/layerScale;
      const land=value=>smoothstep(fadeStart,fadeEnd,value);
      assert.ok(land(stored(0))<1e-6,'closed cloud at '+distance+' m from '+eye+' m');
      assert.ok(land(stored(1))>.999999,'clear air');
    }
  }
  // Neither the film nor the page may go back to a switch by height.
  const {createCloudStudy}=await import('../examples/cloud-scene.js');
  t.mock.method(globalThis,'fetch',async url=>new Response(await readFile(url)));
  const renderer=device(),study=await createCloudStudy(renderer,'high');
  try{
    await study.select('landscape');
    for(const [flight,low] of [[0,true],[.3,false],[1,false]]){
      study.view.flight=flight;
      renderer.passes.length=0;
      study.draw(0);
      if(low)assert.ok(study.camera.position.y<300);
      const order=renderer.passes.map(({material})=>material);
      const trace=order.findIndex(m=>m.fragmentShader?.includes('vec4 trace(')),ruler=order.findIndex(m=>m.fragmentShader?.includes('length(leg)'));
      const {terrain,landGrid,landRange}=order[trace].uniforms;
      assert.ok(terrain.value.z===1&&landGrid.value.z===0&&ruler>=0&&ruler<trace);
      assert.ok(renderer.passes[ruler].target.texture===landRange.value);
    }
    await study.select('world');
    study.flight.direct={slots:true,eye:{x:-1000,y:340,z:8900,yaw:0,pitch:0,roll:0,boost:0,speed:500},light:{hour:5,north:-50,storm:0},strike:{index:0,lap:0,age:2.4}};
    study.draw(1/60);
    const mesh=renderer.passes.at(-1).mesh.parent.children.find(o=>o.isMesh&&o.material.transparent);
    const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
    mesh.material.onBeforeCompile(shader);
    assert.ok(shader.uniforms.above.value===1&&shader.uniforms.terrain.value.z===1);
  }finally{study.dispose()}
});

test('the film gap lands inside the terrain footprint, with one sky lookup in both receivers',async t=>{
  const {createCloudStudy}=await import('../examples/cloud-scene.js');
  t.mock.method(globalThis,'fetch',async url=>new Response(await readFile(url)));
  for(const native of [false,true]){
    const renderer=device(native),study=await createCloudStudy(renderer,'high');
    try{
      await study.select('landscape');
      const {view,camera,sky}=study;
      view.flight=575/1199;
      camera.setViewOffset(3840,2160,1271,1431,1298,738);
      sky.invalidateHistory();
      study.draw(0);
      assert.ok(renderer.passes.length===6&&sky.stats().history.reused===0);
      const scene=renderer.passes.at(-1).mesh.parent;
      const mesh=scene.children.find(o=>o.isMesh&&o.material.transparent);
      if(native){
        // Generate the node material on CPU. No adapter or context.
        const {WGSLNodeBuilder,WebGPUCoordinateSystem}=await import('three/webgpu');
        const {context}=await import('three/tsl');
        Object.assign(renderer,{contextNode:context(),library:{fromMaterial:m=>m},lighting:{enabled:false},
          coordinateSystem:WebGPUCoordinateSystem,getMRT:()=>null,hasFeature:()=>false});
        renderer.backend.utils={getTextureSampleData:()=>({primarySamples:1})};
        renderer.setRenderTarget(null);
        const builder=new WGSLNodeBuilder(mesh,renderer);
        builder.camera=camera;builder.scene=scene;builder.build();
        const source=builder.fragmentShader;
        const reads=source.split('\n').filter(line=>line.includes('textureSampleLevel')&&line.includes('fragCoord.xy'));
        assert.ok(reads.length===3,'two air samples and one sky sample');
        assert.ok(source.includes('11250.0')&&source.includes('11984.0'));
      }else{
        const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
        mesh.material.onBeforeCompile(shader);
        assert.ok(shader.uniforms.skyLayer===sky.reflection.skyTexture);
        assert.ok(shader.fragmentShader.split('texture2D(skyLayer,screen)').length===2);
        assert.ok(shader.fragmentShader.includes('layer.rgb+diffuseColor.rgb*through'));
        const plane=shader.uniforms.terrain.value;
        function covered(x,y){
          const full=camera.clone();full.clearViewOffset();
          const ray=new Vector3(x/960-1,1-y/540,0).unproject(full).sub(full.position);
          const distance=-plane.w/ray.y;
          const radius=Math.hypot(plane.x+ray.x*distance,plane.y+ray.z*distance);
          assert.ok(plane.z===1&&distance>0&&radius<terrainProfile.inner);
        }
        covered(1039,1020);
        view.flight=558/1199;
        sky.invalidateHistory();
        study.draw(0);
        covered(1040,918);
      }
    }finally{study.dispose()}
  }
});

test('invalid edits are atomic, and placement follows seed-relative horizontal airflow',async()=>{
  const options=setup(),{renderer}=options;
  await assert.rejects(createWeatherSky({...options,cloudForms:[null]}),TypeError);
  assert.equal(options.scene.children.length,0);
  const position=new Vector3().copy(form.position);
  const sky=await createWeatherSky({...options,cloudForms:[{...form,position},{...form,drift:0}]});
  const weather=createWeather({preset:{speed:10},seed:92,direction:90});
  position.x=900;
  sky.update(weather.state);
  const [shadow,trace]=renderer.passes;
  const u=trace.material.uniforms;
  assert.deepEqual(u.formCentre0.value.toArray(),[12,1400,-700,1]);
  assert.equal(u.formTurn0.value.y,1);
  assert.deepEqual(u.formScale0.value.toArray(),[1/620,1/930,1/520,1]);
  const texture=u.formData0.value;
  assert.ok(texture instanceof Data3DTexture);
  assert.equal(texture.format,RedFormat);
  assert.equal(texture.minFilter,LinearFilter);
  assert.equal(texture.image.data,form.volume.data);
  assert.equal(texture,u.formData1.value);
  assert.equal(u.formLightGrid.value,shadow.material.uniforms.formLightGrid.value);
  assert.equal(sky.stats().cloudForms,2);
  for(const bad of [{position:{x:0,y:0,z:Infinity}},{size:{x:2,y:-5,z:1}},
    {size:{x:2,y:1e-40,z:1}},{bearing:NaN},{density:-1},{density:5},{drift:1.1},
    {volume:{...form.volume,width:5}},{volume:{...form.volume,kind:'constructor'}}]){
    assert.throws(()=>sky.setCloudForms([{...form,...bad}]));
  }
  assert.throws(()=>sky.setCloudForms(Array(5).fill(form)),RangeError);
  assert.throws(()=>sky.setCloudForms(null),TypeError);
  sky.update(weather.state);
  assert.equal(renderer.passes.length,3,'invalid edits must not clear the live maps');
  sky.update(weather.update(2));
  assert.ok(Math.abs(u.formCentre0.value.x-(12+1.531*20))<1e-8);
  assert.equal(u.formCentre0.value.y,1400);
  assert.equal(u.formCentre1.value.x,12);
  assert.equal(sky.stats().shadow.writes,2);
  let releases=0;
  texture.addEventListener('dispose',()=>releases++);
  sky.setCloudForms([form]);
  sky.update(weather.state);
  assert.equal(releases,0);
  sky.setCloudForms([{...form,density:0}]);
  sky.update(weather.state);
  assert.equal(sky.stats().cloudForms,0);
  assert.equal(releases,1);
  sky.dispose();sky.dispose();
  assert.equal(releases,1);
  assert.throws(()=>sky.setCloudForms([]),/disposed/);
});

test('both renderers invalidate, reuse and release the trace and shadow variants',async()=>{
  for(const native of [false,true]){
    const options=setup(native),{renderer,camera}=options;
    const sky=await createWeatherSky(options);
    const weather=createWeather({preset:'clear',cloudscape:{development:.3,cirrus:.5}});
    sky.update(weather.state);
    const baseline=renderer.passes.map(p=>p.mesh);
    sky.setCloudForms([form]);
    camera.position.copy(form.position);
    sky.update(weather.state);
    const placed=renderer.passes.slice(-3).map(p=>p.mesh);
    assert.notEqual(placed[0],baseline[0]);
    assert.notEqual(placed[1],baseline[1]);
    assert.equal(placed[2],baseline[2]);
    if(native)assert.ok(placed[1].material.isNodeMaterial);
    else{
      assert.match(placed[0].material.fragmentShader,/formColumn\(origin\+plane\)/);
      assert.match(placed[1].material.fragmentShader,/formLighting\(p,distance\*halfPixel,nearby,centreWater\)/);
    }
    assert.equal(sky.stats().history.first,2);
    sky.update(weather.state);
    assert.equal(renderer.passes.length,6);
    sky.update(weather.update(.02,camera.position));
    assert.equal(sky.stats().history.reused,1);
    sky.setCloudForms([]);
    sky.update(weather.state);
    assert.deepEqual(renderer.passes.slice(-3).map(p=>p.mesh),baseline);
    sky.setCloudForms([form]);
    sky.update(weather.state);
    assert.equal(renderer.passes.at(-2).mesh,placed[1]);
    const checkTile=tile=>{
      assert.equal(tile.generateMipmaps,false);
      assert.deepEqual(tile.mipmaps.map(level=>level.width),[128,64,32,16,8,4,2,1]);
    };
    if(native){
      let found=false;
      placed[1].material.fragmentNode.traverse(node=>{
        if(node.isTextureNode&&node.value?.isData3DTexture&&node.value.image.width===128){
          checkTile(node.value);found=true;
        }
      });
      assert.ok(found);
    }else checkTile(placed[1].material.uniforms.formNoise.value);
    const live=new Set([...baseline,...placed]);
    for(const mesh of live)mesh.material.addEventListener('dispose',()=>live.delete(mesh));
    sky.dispose();
    assert.equal(live.size,0);
  }
});

test('a remote cloud casts a broad penumbra without a light leak at the atlas face',()=>{
  // Half a brick is under an opaque roof. Read the plane where the
  // sun ray from an external bank enters the box, at 100 m per cell.
  const width=64,height=32,depth=32,data=new Uint8Array(width*height*depth);
  for(let z=0;z<depth;z++)for(let y=height/2;y<height;y++){
    const start=width*(y+height*z);
    data.fill(255,start,start+width/2);
  }
  const volume={kind:'supercell',width,height,depth,data};
  const grid=formLights(placements([{volume,position:new Vector3(),size:new Vector3(3200,1600,1600)}]));
  try{
    grid.advance(new Vector3(0,1,0),true);
    const {w,h,d,output}=grid.bricks[0];
    const r=Math.round(broadRadius/100),support=(r+1)/(2*r+1);
    const row=4*w*h*(d>>1);
    let previous=0,partial=0;
    for(let x=r;x<w-r;x++){
      const wide=output[row+4*x+2]/255;
      const t=Math.max(0,1-(1-wide)/support);
      const visibility=t*t*(3-2*t);
      assert.ok(visibility>=previous&&visibility-previous<.2);
      if(x===r)assert.ok(wide>.35&&visibility<.001,'fully shaded entry');
      if(visibility>.1&&visibility<.9)partial++;
      previous=visibility;
    }
    assert.ok(previous>.999&&partial*100>=400&&partial*100<=800);
  }finally{grid.texture.dispose()}
});

test('bank shadow and refinement keep the local column and the placement march separate',()=>{
  const options={forms:3,layered:true,atmosphere:true,calm:true,terrain:true};
  const glsl=makeCloudTrace(options);
  const {wgsl}=assembleSkyShader(glsl,'bankShadow');
  for(const shader of [glsl,wgsl]){
    assert.ok(shader.includes('bankVisibility(')&&shader.includes('skyView'));
    assert.ok(/bankSun\s*=\s*mix\(\s*1\.,\s*smoothstep\(\s*0\.,\s*1\.,\s*formSun\.b/.test(shader));
    assert.ok(/sunGain\s*\*\s*bankSun/.test(shader));
    assert.ok(/groundView\s*\*\s*smoothstep\(\s*2\.,\s*7\.,\s*bankDepth/.test(shader));
    assert.ok(/inBank\s*&&\s*!inForm/.test(shader));
    assert.ok(/overBank\s*\*\s*smoothstep\(\s*\.05,\s*\.15,\s*-h/.test(shader));
    assert.ok(/stepSize\s*\*\s*bankDetail/.test(shader));
    assert.ok(/stepSize\s*\+\s*dryWidth/.test(shader));
  }
  const local=glsl.indexOf('bankDepth=lightDepth');
  assert.ok(local>=0&&local<glsl.indexOf('formSun.r+=lightDepth;'));
  assert.ok(glsl.includes('if(fineStride>0.)stepSize=min(stepSize,fineStride)'));
  for(const other of [{forms:0},{layered:false}]){
    const plain=makeCloudTrace({...options,...other});
    assert.ok(!plain.includes('bankVisibility(')&&!plain.includes('fineStride'));
  }
});

test('only the wet foot of a nearby supercell can use the extra erosion lookup',()=>{
  const glsl=makeCloudTrace({forms:3,layered:true,atmosphere:true});
  const {wgsl}=assembleSkyShader(glsl,'supercellBase');
  for(const shader of [glsl,wgsl]){
    const body=shader.slice(shader.indexOf('formSkirt('),shader.indexOf('formLighting('));
    const limit=body.search(/range\s*>=\s*1\.08/);
    assert.ok(limit>=0&&limit<body.search(/texture(Lod|SampleLevel)\(/));
    assert.ok(/formGrain1\.w\s*>\s*0\./.test(shader)&&/q\.y\s*<\s*\.165/.test(shader));
    assert.ok(/water\s*\*=\s*formSkirt\(/.test(shader));
  }
  assert.ok(!shadowFragment(true,3).includes('formSkirt'));
  assert.ok(!makeCloudTrace({layered:true}).includes('formSkirt'));
});

test('a light grid publication redraws a paused sky and preserves coherent motion',async()=>{
  for(const native of [false,true]){
    const options=setup(native);
    const sky=await createWeatherSky({...options,cloudForms:[form]});
    const weather=createWeather({preset:{speed:0,clouds:0},hour:12,timeScale:0});
    sky.update(weather.state);
    weather.setHour(12.04);
    for(let i=0;i<8;i++){
      sky.update(weather.update(1/60));
      assert.equal(sky.stats().formLighting.pending,7-i);
    }
    assert.equal(sky.stats().formLighting.writes,2);
    assert.equal(sky.stats().history.first,1);
    assert.equal(sky.stats().history.reused,8);
    weather.setHour(12.08);
    for(let i=0;i<7;i++)sky.update(weather.state);
    const before=sky.stats().shadow.writes;
    assert.equal(sky.stats().formLighting.pending,1);
    assert.equal(sky.stats().history.stationary,6);
    sky.update(weather.state);
    assert.equal(sky.stats().shadow.writes,before+1);
    assert.equal(sky.stats().formLighting.pending,0);
    assert.equal(sky.stats().history.first,3);
    sky.dispose();
  }
});

test('WebGPU can split initially shared form bindings without rebuilding the pass',async()=>{
  const options=setup(true),{renderer}=options;
  const sky=await createWeatherSky({...options,cloudForms:[form,form]});
  const {state}=createWeather();
  sky.update(state);
  const images=renderer.passes.slice(1,2).map(({material})=>{
    const nodes=new Set();
    material.fragmentNode.traverse(node=>{
      if(node.isTextureNode&&node.value.image.data===form.volume.data)nodes.add(node);
    });
    const [a,b]=nodes;
    assert.equal(nodes.size,2);
    assert.equal(a.value,b.value,'shared R8 allocation');
    assert.notEqual(a.getUniformHash(),b.getUniformHash(),'independent sampler bindings');
    return [a,b];
  });
  const volume={...form.volume,kind:'lenticular',data:new Uint8Array(64).fill(42)};
  sky.setCloudForms([form,{...form,volume}]);
  sky.update(state);
  for(const [a,b] of images){
    assert.deepEqual(new Set([a.value.image.data,b.value.image.data]),new Set([form.volume.data,volume.data]));
  }
  sky.dispose();
});

test('on-demand form samplers translate for each layout, camera and air model',()=>{
  for(const layered of [false,true])for(const forms of [0,1,4]){
    const check=(source,shadow=false)=>{
      const {images,wgsl}=assembleSkyShader(source,'formCheck');
      assert.equal(images.filter(i=>i.name.startsWith('formData')).length,shadow?0:forms);
      assert.equal(wgsl.includes('fn formInterval'),forms>0);
      assert.equal(images.filter(i=>i.name.startsWith('formBounds')).length,shadow?0:forms);
      assert.equal(images.some(i=>i.name==='formLightGrid'),forms>0);
      assert.ok(images.length<=16);
      return wgsl;
    };
    check(shadowFragment(layered,forms),true);
    for(const atmosphere of [false,true])for(const panorama of [false,true]){
      const wgsl=check(makeCloudTrace({layered,atmosphere,forms,panorama}));
      assert.equal(wgsl.includes('fn formEvent'),forms>0);
      assert.equal(wgsl.includes('input_stripe'),panorama);
      assert.equal(wgsl.includes('input_cameraBasis'),!panorama);
    }
  }
});

test('the optional 194 constants replace only indirect light in the live and export shaders',async()=>{
  assert.equal((formNetwork.match(/-?\d+\.\d{8}/g)??[]).length,194);
  await assert.rejects(createWeatherSky({...setup(),cloudFormLighting:'untrained'}),RangeError);
  for(const native of [false,true]){
    const options=setup(native);
    const sky=await createWeatherSky({...options,cloudFormLighting:'neural',cloudForms:[form]});
    sky.update(createWeather().state);
    assert.equal(sky.stats().formLighting.mode,'neural');
    const {material}=options.renderer.passes[1];
    if(native)assert.ok(material.name.includes('Neural'));
    else assert.ok(material.fragmentShader.includes(formNetwork));
    sky.dispose();
  }
  for(const panorama of [false,true]){
    const options={forms:4,atmosphere:true,layered:true,panorama};
    const analytic=assembleSkyShader(makeCloudTrace(options),'checkForms');
    const neural=assembleSkyShader(makeCloudTrace({...options,network:formNetwork}),'checkForms');
    // Compare the entire common program. A change to the procedural
    // bank can inline a temporary without touching the trained model.
    const common=source=>source.replace(/fn formIndirect\([^]*?\n\}/,'');
    assert.ok(analytic.wgsl!==neural.wgsl);
    assert.ok(common(analytic.wgsl)===common(neural.wgsl),'only formIndirect may change');
    for(const key of ['images','controls']){
      const a=analytic[key],b=neural[key];
      assert.ok(a.length===b.length&&a.every(({name,type},i)=>b[i].name===name&&b[i].type===type));
    }
    assert.equal(neural.images.length,15);
    assert.ok(neural.wgsl.includes('fn formDirect')&&neural.wgsl.includes('fn formIndirect'));
    assert.ok(!neural.wgsl.includes('neighbours'));
  }
});

test('the calm trace holds one copy of the density per loop and no tornado blend',()=>{
  const options={forms:3,layered:true,raised:true,atmosphere:true,terrain:true};
  const calls=source=>source.match(/\bcloudDensity\(/g).length-1,calm=makeCloudTrace({...options,calm:true});
  // One for the picture and one for all light probes together.
  assert.equal(calls(calm),2);
  assert.ok(!/int copies=1;/.test(calm)&&/int copies=1;/.test(makeCloudTrace(options)));
});

test('a start names the open step and keeps the age of work that goes on',async()=>{
  const {createProgress}=await import('../examples/cloud-scene.js');
  const seen=[],progress=createProgress(state=>seen.push(state)),gate=[];
  const wait=()=>new Promise(done=>gate.push(done));
  const shader=progress.track('shader',wait(),true),sky=progress.track('sky',wait());
  assert.deepEqual([seen.at(-1).done,seen.at(-1).total,seen.at(-1).name],[0,2,'sky']);
  gate[1]();await sky;await null;
  assert.deepEqual([seen.at(-1).done,seen.at(-1).total,seen.at(-1).name],[1,2,'shader']);
  await new Promise(done=>setTimeout(done,30));
  progress.begin();
  progress.track('shader',wait(),true);
  assert.ok(seen.at(-1).total===1&&seen.at(-1).age>=25,'the clock of the shader runs on');
  gate[0]();await shader;
});

test('a quick shader stands in until the full one is ready',async()=>{
  const {createCloudPass}=await import('../src/clouds/march.js');
  const added=[],gate=[];
  const scene={add:pass=>added.push(pass.name)};
  const make=(uniforms,source,vertex,name)=>Object.assign(new Scene(),{name,geometry:{dispose(){}},material:{dispose(){}}});
  const trace=createCloudPass(scene,make,{},(...of)=>of.join(),'trace');
  const compile=()=>new Promise(done=>gate.push(done));
  const quick=trace.compile(true,3,false,true,compile,true,true);
  gate[0]();await quick;
  const full=trace.compile(true,3,false,true,compile,true);
  trace.select(true,3,false,true,true);
  assert.deepEqual(added,['traceLayersForms3CalmQuick']);
  gate[1]();await full;
  trace.select(true,3,false,true,true);
  assert.equal(added.at(-1),'traceLayersForms3Calm');
  const options={forms:3,layered:true,raised:true,atmosphere:true,terrain:true,calm:true};
  assert.ok(makeCloudTrace({...options,quick:true}).length<makeCloudTrace(options).length-2000);
  assert.match(makeCloudTrace({...options,quick:true}),/vec3 folds=/);
});
