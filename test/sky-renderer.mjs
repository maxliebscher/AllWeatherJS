import {Vector4} from 'three';
import {volumeWidth} from '../src/clouds/noise.js';
import {airSize} from '../src/weather/solar-air.js';

export const fields={
  noise:new Uint8Array(2*volumeWidth**3),
  daylight:new Uint8Array(4*airSize.view*airSize.sun*airSize.back)
};

// Use real Three.js materials and targets, intercept only the device calls.
export function device(native=false){
  const viewport=new Vector4(2,3,111,72);
  const host={viewport,scissor:viewport,scissorTest:false};
  const initial=[host,3,1];
  return {
    isWebGLRenderer:!native,isWebGPURenderer:native,passes:[],initial,current:initial,
    xr:{enabled:true},extensions:{has:()=>true},capabilities:{maxTextureSize:4096},
    domElement:{addEventListener(){},removeEventListener(){}},
    init:async()=>{},backend:{isWebGPUBackend:true,device:{limits:{maxTextureDimension2D:4096}}},
    getPixelRatio:()=>1,getDrawingBufferSize:v=>v.set(1280,720),getScissor:v=>v.copy(viewport),getViewport:v=>v.copy(viewport),
    getCurrentViewport:v=>v.copy(viewport),
    getRenderTarget(){return this.current[0]},
    getActiveCubeFace(){return this.current[1]},
    getActiveMipmapLevel(){return this.current[2]},
    async compileAsync(){},
    setRenderTarget(...next){this.current=next},
    render(scene){
      const mesh=scene.children[0];
      mesh.onBeforeRender();
      this.passes.push({target:this.current[0],mesh,material:mesh.material});
    }
  };
}
