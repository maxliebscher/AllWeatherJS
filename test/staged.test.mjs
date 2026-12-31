import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {makeCloudTrace,createCloudPass,isCalm} from '../src/clouds/march.js';
import {assembleSkyShader} from '../src/gpu/assemble.js';

const uniforms=()=>({
  charge:{value:0},discharge:{value:new T.Vector4(0,0,0,0)},bow:{value:0},mode:{value:0},
  rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},greenCast:{value:0},
  showerCell:{value:new T.Vector4(0,0,0,0)},stormAxis:{value:new T.Vector4(1,0,30,20)},
  stormTiming:{value:new T.Vector4(4,0,1,0)},
  vortexDisc:{value:new T.Vector4(10,20,300,0)},vortexTurn:{value:new T.Vector4(9,1,0,0)}
});

test('the calm shader fixes every storm input and translates to WGSL',()=>{
  for(const forms of [0,1,3]){
    const options={atmosphere:true,layered:true,forms};
    const full=makeCloudTrace(options),calm=makeCloudTrace({...options,calm:true});
    for(const name of Object.keys(uniforms())){
      const declared=new RegExp('uniform (float|int|vec4) [^;]*\\b'+name+'\\b');
      assert.ok(declared.test(full),name+' is an input of the full shader');
      assert.ok(!declared.test(calm),name+' stays out of the calm shader');
      assert.equal(calm.match(new RegExp('const \\w+ '+name+'=','g'))?.length,1);
    }
    const names=assembleSkyShader(calm,'stagedTest'+forms).controls.map(input=>input.name);
    assert.ok(!names.includes('rainfall')&&names.includes('cloud'));
  }
});

test('any storm input leaves the calm shader',()=>{
  assert.ok(isCalm(uniforms()));
  for(const change of [
    u=>u.charge.value=.01,u=>u.discharge.value.z=.1,u=>u.bow.value=.2,u=>u.rainfall.value=.001,
    u=>u.snowfall.value=.1,u=>u.rainFront.value=.1,u=>u.greenCast.value=.1,u=>u.showerCell.value.z=.001,
    u=>u.stormTiming.value.y=.1,u=>u.vortexDisc.value.w=.1,u=>u.mode.value=1
  ]){
    const u=uniforms();
    change(u);
    assert.ok(!isCalm(u),String(change));
  }
});

test('a variant compiles once, ahead of its first draw',async()=>{
  const scene=new T.Scene(),built=[];
  const passes=createCloudPass(scene,(u,source,vertex,name)=>{
    built.push(name);
    return new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial());
  },{},(...key)=>key.join(),'trace');
  const seen=[];
  const compile=async stage=>{seen.push(stage.children.length)};
  await Promise.all([passes.compile(true,3,false,true,compile),passes.compile(true,3,false,true,compile)]);
  assert.deepEqual(seen,[1]);
  assert.equal(scene.children.length,0);
  passes.select(true,3,false,true);
  assert.equal(scene.children.length,1);
  passes.select(true,3,false,false);
  assert.deepEqual(built,['traceLayersForms3Calm','traceLayersForms3']);
  assert.equal(scene.children.length,1);
  await assert.rejects(passes.compile(false,0,false,true,async()=>{throw new Error('lost')}),/lost/);
  await passes.compile(false,0,false,true,compile);
  assert.equal(seen.length,2);
  passes.dispose();
});

test('noise that arrives after compiling brings its own mip levels',async()=>{
  const {createSkyBackend}=await import('../src/gpu/index.js');
  const renderer={backend:{isWebGPUBackend:true,device:{limits:{maxTextureDimension2D:8192}}}};
  const noise={value:null};
  const {makePass}=await createSkyBackend(renderer);
  const mesh=makePass({formNoise:noise},'precision highp float;\nvarying vec2 uvSky;\nuniform highp sampler3D formNoise;\n'+
    'void main(){\n  gl_FragColor=textureLod(formNoise,vec3(uvSky,.5),1.);\n}\n',null,'stagedNoise');
  mesh.onBeforeRender();
  const field=noise.value=new T.Data3DTexture(new Uint8Array(4*8**3).fill(90),8,8,8);
  field.generateMipmaps=true;
  mesh.onBeforeRender();
  assert.equal(field.mipmaps.length,4);
  assert.equal(field.generateMipmaps,false);
  assert.equal(field.mipmaps[3].data[0],90);
  mesh.material.dispose();
});

test('inputs that start on one placeholder keep separate bindings',async()=>{
  const {createSkyBackend}=await import('../src/gpu/index.js');
  const {makePass}=await createSkyBackend({backend:{isWebGPUBackend:true,device:{limits:{maxTextureDimension2D:8192}}}});
  const mesh=makePass({formNoise:{value:null},formLightGrid:{value:null}},'precision highp float;\nvarying vec2 uvSky;\n'+
    'uniform highp sampler3D formNoise;\nuniform highp sampler3D formLightGrid;\n'+
    'void main(){\n  gl_FragColor=textureLod(formNoise,vec3(uvSky,.5),1.)+textureLod(formLightGrid,vec3(uvSky,.5),0.);\n}\n',null,'stagedPair');
  const images=new Set();
  mesh.material.fragmentNode.traverse(node=>{if(node.isTexture3DNode)images.add(node)});
  assert.equal(images.size,2);
  assert.equal(new Set([...images].map(node=>node.getUniformHash())).size,2);
  mesh.material.dispose();
});

test('an ordinary sky keeps equal steps, whole-ray jitter and its own light',()=>{
  for(const layered of [false,true])for(const atmosphere of [false,true]){
    const ordinary=makeCloudTrace({layered,atmosphere});
    const raised=makeCloudTrace({layered,atmosphere,raised:true});
    assert.ok(ordinary!==raised);
    // Strata fixed on the screen draw a comb into thin, shallow banks.
    assert.ok(/float stepSize=span\/float\(steps\)/.test(ordinary),'equal steps');
    assert.ok(/texel,vec2\(.06711056,.00583715\)\)\)\+jitter\)/.test(ordinary),'jitter on the whole ray');
    assert.ok(!/stratum/.test(ordinary),'no strata');
    assert.ok(/stratum/.test(raised)&&!/float stepSize=span/.test(raised));
    assert.ok(makeCloudTrace({layered,atmosphere,forms:1})===makeCloudTrace({layered,atmosphere,forms:1,raised:true}));
  }
});
