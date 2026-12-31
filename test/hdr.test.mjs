import test from 'node:test';
import assert from 'node:assert/strict';
import {FloatType,PerspectiveCamera,RepeatWrapping,Scene} from 'three';
import {createWeather,createWeatherSky} from 'allweatherjs';
import {device,fields} from './sky-renderer.mjs';
import {checkHDR} from './check-hdr.mjs';

// A deterministic analytic readback checks orientation, strip ordering,
// radiance and the two different readback signatures without a GPU.
// tools/cloud-forms.mjs runs the same decoder against actual shader pixels.
for(const [native,width] of [[false,2048],[true,4096]]){
  test((native?'WebGPU':'WebGL2')+' exports a linear '+width+' panorama from a frozen sky',async()=>{
    const renderer=device(native),camera=new PerspectiveCamera(),scene=new Scene();
    const weather=createWeather({preset:'clear',hour:15,seed:42});
    const sky=await createWeatherSky({renderer,camera,scene,fields});
    await assert.rejects(sky.exportHDR(),/sky.update/);
    await assert.rejects(sky.exportHDR({width:1024}),RangeError);
    // Put the sun across the wrap on one run and in the +Z quadrant on the other.
    const az=native?-Math.PI+.001:1.75,el=.44;
    const sun={x:Math.cos(az)*Math.cos(el),y:Math.sin(el),z:Math.sin(az)*Math.cos(el)};
    Object.assign(weather.state.sun,sun);
    camera.position.set(6,470,-970);
    sky.update(weather.state,'medium');
    const original=structuredClone(sky.stats());
    const liveTexture=sky.reflection.skyTexture.value;
    const centre=sky.shadowUniforms.cloudCentre.value.clone();
    const height=width/2;
    const horizontal=Float64Array.from({length:width},(_,i)=>Math.cos((i+.5)*Math.PI/height-Math.PI-az));
    let offset=0,released=false;
    renderer.readRenderTargetPixelsAsync=async(target,x,y,w,h,buffer)=>{
      assert.equal(renderer.xr.enabled,false);
      assert.equal(renderer.getRenderTarget(),target);
      assert.equal(target.texture.type,FloatType);
      assert.deepEqual([x,y,w,h],[0,0,width,width===4096?8:16]);
      assert.equal(w*h*4*Float32Array.BYTES_PER_ELEMENT,512*1024);
      const {material}=renderer.passes.at(-1);
      assert.equal(material.toneMapped,false);
      if(!offset)target.addEventListener('dispose',()=>{released=true});
      if(native){
        assert.ok(material.isNodeMaterial);
        assert.equal(buffer,undefined);
        buffer=new Float32Array(w*h*4);
      }else{
        assert.match(material.fragmentShader,/vec4 sky=trace\(ray\)/);
        assert.doesNotMatch(material.fragmentShader,/tonemapping_fragment|colorspace_fragment/);
        const u=material.uniforms;
        assert.deepEqual(u.stripe.value.toArray(),[offset/height,h/height]);
        assert.deepEqual(u.origin.value.toArray(),[6,470,-970]);
        assert.equal(u.solarDir.value.y,sun.y);
        assert.ok(buffer instanceof Float32Array);
      }
      for(let j=0;j<h;j++){
        const latitude=Math.PI*(.5-(j+offset+.5)/height);
        const base=Math.sin(latitude)*Math.sin(el),ring=Math.cos(latitude)*Math.cos(el);
        for(let i=0;i<width;i++){
          const p=(j*width+i)*4;
          buffer[p]=base+ring*horizontal[i]>Math.cos(.0061)?20:.4+.25*horizontal[i];
          buffer[p+1]=.5+.32*Math.sin(latitude);
          buffer[p+2]=.75;
          buffer[p+3]=1;
        }
      }
      offset+=h;
      return buffer;
    };
    const pending=sky.exportHDR({width});
    assert.deepEqual(renderer.current,renderer.initial);
    assert.equal(renderer.xr.enabled,true);
    await assert.rejects(sky.exportHDR(),/in progress/);
    // The host can move its camera between reads. No export write is
    // allowed to replace a reflection or advance the live temporal history.
    camera.position.set(83,51,555);
    weather.setHour(5);
    const bytes=await pending;
    assert.equal(offset,height);
    assert.equal(released,true);
    assert.deepEqual(renderer.current,renderer.initial);
    assert.equal(sky.reflection.skyTexture.value,liveTexture);
    assert.deepEqual(sky.shadowUniforms.cloudCentre.value,centre);
    assert.deepEqual(sky.stats(),original);
    assert.ok(checkHDR(bytes,width,sun).peak>19);
    if(!native)assert.equal(checkHDR(bytes,width,sun,bytes).relativeRMS,0);
    sky.dispose();
    await assert.rejects(sky.exportHDR(),/disposed/);
  });
}

test('a changing live sky cannot replace the export volume, weather or shadow atlas',async()=>{
  const renderer=device(),camera=new PerspectiveCamera(),scene=new Scene();
  const weather=createWeather({preset:'fair',hour:8});
  const volume={kind:'congestus',width:2,height:2,depth:2,data:new Uint8Array(8)};
  const form={volume,position:{x:1,y:800,z:-500},size:{x:300,y:700,z:400}};
  const sky=await createWeatherSky({renderer,camera,scene,fields,cloudForms:[form],cloudFormLighting:'neural'});
  sky.update(weather.state);
  const current=renderer.passes[1].material.uniforms;
  const grid=current.formLightGrid.value.image.data;
  const original=grid.slice();
  const sun=current.solarDir.value.clone(),texture=current.formData0.value;
  let originalReleased=false,copyReleased=false,copy,reads=0;
  texture.addEventListener('dispose',()=>{originalReleased=true});
  renderer.readRenderTargetPixelsAsync=async(target,x,y,w,h,buffer)=>{
    const snapshot=renderer.passes.at(-1).material.uniforms;
    assert.match(renderer.passes.at(-1).material.fragmentShader,/solar\*solar,sky\*sky/);
    assert.notEqual(snapshot.formLightGrid.value.image.data,grid);
    assert.deepEqual(snapshot.formLightGrid.value.image.data,original);
    const detail=snapshot.formNoise.value;
    assert.deepEqual([detail.wrapS,detail.wrapT,detail.wrapR],Array(3).fill(RepeatWrapping));
    assert.equal(snapshot.formData0.value.wrapR,texture.wrapR);
    assert.ok(snapshot.solarDir.value.equals(sun));
    assert.notEqual(snapshot.cloudShadeMap.value,sky.shadowUniforms.cloudShadeMap.value);
    if(++reads===1){
      copy=snapshot.formData0.value;
      assert.notEqual(copy,texture);
      assert.equal(copy.image.data,texture.image.data);
      copy.addEventListener('dispose',()=>{copyReleased=true});
    }else{
      assert.equal(snapshot.formData0.value,copy);
      assert.ok(originalReleased&&!copyReleased);
      assert.equal(current.formData0.value,null);
      assert.ok(!current.solarDir.value.equals(sun));
    }
    return buffer;
  };
  const capture=sky.exportHDR();
  grid.fill(31);
  sky.setCloudForms([]);
  sky.update(weather.setHour(15));
  await capture;
  assert.equal(reads,64);
  assert.ok(copyReleased);
  sky.dispose();
});

test('a rejected camera update cannot leave a mixed snapshot ready to export',async()=>{
  const renderer=device(),camera=new PerspectiveCamera(),scene=new Scene();
  const sky=await createWeatherSky({renderer,camera,scene,fields});
  const weather=createWeather();
  sky.update(weather.state);
  camera.projectionMatrix.elements[0]=NaN;
  assert.throws(()=>sky.update(weather.setHour(4)),/projection/);
  await assert.rejects(sky.exportHDR(),/sky.update/);
  camera.updateProjectionMatrix();
  sky.update(weather.state);
  assert.equal(sky.stats().history.first,2);
  sky.setCloudForms([]);
  await assert.rejects(sky.exportHDR(),/sky.update/);
  sky.dispose();
});

test('failed or interrupted readback releases export resources and restores the host',async()=>{
  const renderer=device(),camera=new PerspectiveCamera(),scene=new Scene();
  const sky=await createWeatherSky({renderer,camera,scene,fields});
  sky.update(createWeather().state);
  let releases=0;
  renderer.readRenderTargetPixelsAsync=async target=>{
    target.addEventListener('dispose',()=>releases++);
    throw new Error('device read failed');
  };
  await assert.rejects(sky.exportHDR(),/device read failed/);
  assert.equal(releases,1);
  assert.deepEqual(renderer.current,renderer.initial);
  assert.equal(renderer.xr.enabled,true);
  renderer.readRenderTargetPixelsAsync=async(target,x,y,w,h)=>{
    target.addEventListener('dispose',()=>releases++);
    return new Float32Array(w*h*4);
  };
  const capture=sky.exportHDR();
  sky.dispose();
  await assert.rejects(capture,/disposed/);
  assert.equal(releases,2);
});
