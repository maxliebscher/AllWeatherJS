import {createCloudCanvas} from './cloud-scene.js';

let lab;
self.onmessage=async({data:{id,op,value}})=>{
  try{
    let result;
    switch(op){
      case 'start':
        lab=await createCloudCanvas(value);
        break;
      case 'select':
        Object.assign(lab.study.view,value.view);
        if(await lab.study.select(value.kind,value.angle,value.bank))result=lab.study.view;
        break;
      case 'paint':
        result={pending:lab.paint(value),stats:lab.stats,frameMs:await lab.drained()};
        break;
      case 'warm':
        await lab.study.warm();
        break;
      case 'export':
        result=await lab.study.sky.exportHDR(value);
        break;
      case 'dispose':
        lab?.dispose();
        self.close();
        return;
      default:throw new Error('Unknown cloud renderer request');
    }
    self.postMessage({id,result},op==='export'?[result.buffer]:[]);
  }catch(error){
    self.postMessage({id,error:error.message});
  }
};
