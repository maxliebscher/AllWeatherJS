import {navigate,studies} from './cloud-views.js';

// Operate on the same small view snapshot on the main thread and in
// worker mode. Two captured pointers zoom, one orbits or looks around.
export function bindNavigation(canvas,study,request){
  const points=new Map();
  function change(yaw,rise,zoom){
    const {view,kind}=study;
    if(!kind||!Object.hasOwn(studies,kind))return;
    const oldYaw=view.yaw,oldRise=view.rise,oldZoom=view.zoom;
    navigate(view,kind,yaw,rise,zoom,canvas.clientWidth/canvas.clientHeight||1);
    if(view.yaw!==oldYaw||view.rise!==oldRise||view.zoom!==oldZoom)request();
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0||points.size>=2)return;
    points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>points.delete(e.pointerId);
  canvas.onpointermove=e=>{
    const p=points.get(e.pointerId);
    if(!p)return;
    const x=e.clientX,y=e.clientY;
    if(points.size===1)change((p.x-x)*.006,(p.y-y)*.004,0);
    else{
      const [a,b]=points.values(),other=p===a?b:a;
      const span=(x,y)=>Math.max(8,Math.hypot(x-other.x,y-other.y));
      change(0,0,Math.log(span(p.x,p.y)/span(x,y)));
    }
    p.x=x;p.y=y;
  };
  canvas.onwheel=e=>{
    e.preventDefault();
    const unit=e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1;
    change(0,0,e.deltaY*unit*.001);
  };
  return {
    get dragging(){return points.size>0},
    clear(){points.clear()},
    key(e){
      switch(e.key){
        case 'ArrowUp':change(0,.045,0);break;
        case 'ArrowDown':change(0,-.045,0);break;
        case '+':case '=':change(0,0,-.1);break;
        case '-':case '_':change(0,0,.1);break;
        default:return false;
      }
      e.preventDefault();
      return true;
    }
  };
}
