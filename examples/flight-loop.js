// Runs the free flight next to the renderer, in the worker where there is
// one. The page only sends the state of the controls, so a busy page cannot
// make the picture stutter.
const middle=list=>[...list].sort((a,b)=>a-b)[list.length>>1];

// Keeps the cloud target within the time of a frame. It moves the traced
// share by small steps, far apart, and the history hides each of them.
export function createGovernor({low=.34,high=.6,start=.5,budget=11.5}={}){
  let scale=start,load=0,count=0,calm=0;
  return {
    get scale(){return scale},
    get load(){return load},
    // ms is the time the GPU needed for one frame.
    add(ms){
      load=count?load+(ms-load)*.06:ms;
      if(++count%15)return scale;
      if(load>budget){
        calm=0;
        // Cost follows the area. Go half of the way, at most 4 % at once.
        scale=Math.max(low,scale*Math.max(.96,Math.sqrt(budget/load)**.5));
      }else if(load<budget*.72&&++calm>4)scale=Math.min(high,scale*1.008);
      return scale;
    }
  };
}

export function createFlightLoop({lab,settings,report,fail}){
  const {study}=lab,{flight}=study;
  const schedule=globalThis.requestAnimationFrame?.bind(globalThis)??(f=>setTimeout(()=>f(performance.now()),16));
  let running=false,paused=false,last=null,waiting=0,told=0,even=1/60,done=0,governor=null,handle=0,log=null;
  const gaps=[];
  function tick(now){
    handle=0;
    if(!running)return;
    handle=schedule(tick);
    // Up to 60 pictures a second. Faster displays show every second or
    // third refresh. Two frames may be on their way to the GPU.
    if(last!==null&&now-last<12.6||waiting>=2)return;
    const gap=last===null?1/60:(now-last)/1000;
    last=now;
    if(log)log.gaps.push(gap*1000);
    // Timer noise of a millisecond would show as uneven motion.
    gaps.push(Math.min(.1,gap));if(gaps.length>9)gaps.shift();
    const usual=middle(gaps);
    even=Math.abs(gap-usual)<.3*usual?usual:Math.min(.05,gap);
    try{
      if(governor)study.sky.setMotionScale(governor.scale);
      const began=performance.now();
      const pending=lab.paint({...settings,view:study.view,dt:paused?0:even});
      const sent=performance.now();
      if(log)log.cpu.push(sent-began);
      waiting++;
      const shift=performance.now();
      lab.drained().then(()=>{
        waiting--;
        const end=performance.now(),ms=end-Math.max(shift,done);
        done=end;
        if(!paused){governor?.add(ms);log?.gpu.push(ms)}
      },fail);
      if(paused&&!pending){running=false;last=null}
    }catch(error){running=false;fail(error);return}
    if(now-told>90){told=now;report({...flight.state,paused,scale:governor?.scale,load:governor?.load})}
  }
  function wake(){if(!running){running=true;last=null}if(!handle)handle=schedule(tick)}
  return {
    start(){paused=false;governor=settings.auto?createGovernor():null;study.sky.setMotionScale(null);wake()},
    stop(){running=false;last=null},
    set(next){
      const {width,height,auto}=settings;
      Object.assign(settings,next);
      if(settings.auto!==auto){governor=settings.auto?createGovernor():null;study.sky.setMotionScale(null)}
      if(width!==settings.width||height!==settings.height)wake();
    },
    steer({left=0,up=0,push,pace,moment,pause,quality,...keys}){
      if(left||up)flight.pilot.aim(left,up);
      if(push)flight.pilot.push(push);
      if(pace!==undefined)flight.pilot.pace(pace);
      Object.assign(flight.input,keys);
      if(moment)flight.light.go(moment,paused?0:3);
      if(quality)study.view.quality=quality;
      if(pause!==undefined&&pause!==paused){paused=pause;last=null}
      wake();
    },
    // Timings for the measuring tool.
    record(on=true){const old=log;log=on?{gaps:[],cpu:[],gpu:[]}:null;return old},
    get running(){return running}
  };
}
