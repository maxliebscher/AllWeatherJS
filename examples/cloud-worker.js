// Safari runs a module worker's entry file a second time when another chunk
// imports it, and the copy takes over the messages without a scene. Keep this
// file free of static imports, so that the bundler puts shared code elsewhere.
let lab;
self.onmessage=async({data:{id,op,value}})=>{
  try{
    let result;
    switch(op){
      case 'start':
        const {createCloudCanvas}=await import('./cloud-scene.js');
        lab=await createCloudCanvas({...value,tell:progress=>self.postMessage({progress})});
        break;
      case 'select':
        Object.assign(lab.study.view,value.view);
        if(await lab.study.select(value.kind,value.angle,value.bank))result=lab.study.view;
        break;
      case 'paint':
        result={pending:lab.paint(value),stats:lab.stats,frameMs:await lab.drained()};
        break;
      // The flight runs here on its own. No answers: only its state goes back.
      case 'fly':
        lab.fly(value,state=>self.postMessage({flight:state}),error=>self.postMessage({flight:{error:error.message}}));
        break;
      case 'steer':
        lab.steer(value);
        return;
      case 'resize':
        lab.resize(value);
        return;
      case 'land':
        lab.land();
        break;
      case 'record':
        result=lab.loop?.record(value);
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
