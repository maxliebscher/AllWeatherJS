// The camera work of the film. It flies through the same renderer as the
// visitor: one unbroken flight with two long curves, first to the left,
// then to the right. The eye looks where it is going, and every cloud lies
// on the way. The renderer holds four placements, so they change twice
// while the eye is deep inside a cloud that belongs to both sets.
import {formWeight,sites,stormEvents} from './free-flight.js';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(t,a,b)=>{const k=clamp((t-a)/(b-a));return k*k*k*(10+k*(6*k-15))};
const swell=(t,a,b)=>t<=a||t>=b?0:Math.sin(Math.PI*(t-a)/(b-a))**2;
const mix=(a,b,k)=>a+(b-a)*k;
export const length=32;

// Degrees per second, degrees and metres per second. Left and up are
// positive. The path is their integral, so nothing in it can jerk.
const turnRate=t=>3.1*swell(t,-.5,13.5)-2.3*swell(t,15.5,34);
const climbAngle=t=>4+13*ease(t,-1.5,5)-13*ease(t,11,19)-4*ease(t,20,29);
const speed=t=>590-90*ease(t,16,30);
const rad=Math.PI/180,rate=120,before=2,after=3;
const track=[];
{
  let x=-1000,y=330,z=8950,yaw=-4*rad;
  const step=1/rate,move=t=>{
    const v=speed(t)*step,up=climbAngle(t)*rad;
    yaw+=turnRate(t)*rad*step;
    x-=Math.sin(yaw)*Math.cos(up)*v;z-=Math.cos(yaw)*Math.cos(up)*v;y+=Math.sin(up)*v;
  };
  const first={x,y,z,yaw};
  // Back to the lead-in first, in a straight line.
  const up=climbAngle(0)*rad,v=speed(0);
  for(let i=-before*rate;i<0;i++){
    const d=v*i/rate;
    track.push({x:first.x-Math.sin(yaw)*Math.cos(up)*d,y:first.y+Math.sin(up)*d,z:first.z-Math.cos(yaw)*Math.cos(up)*d,yaw});
  }
  for(let i=0;i<=(length+after)*rate;i++){track.push({x,y,z,yaw});move(i/rate)}
}
function along(t){
  const at=clamp((t+before)*rate,0,track.length-1.001),i=Math.floor(at),k=at-i,a=track[i],b=track[i+1];
  return {x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),z:mix(a.z,b.z,k),yaw:mix(a.yaw,b.yaw,k)};
}
// A place seen from the path: metres ahead, to the left and up.
function beside(t,ahead,left,up){
  const p=along(t),s=Math.sin(p.yaw),c=Math.cos(p.yaw);
  return {x:p.x-s*ahead-c*left,y:p.y+up,z:p.z-c*ahead+s*left};
}
// Bearing of a form whose long side leaves the path by `off` degrees.
const facing=(t,off)=>-90-along(t).yaw/rad-off;

const box=(x,y,z)=>({x,y,z});
const cumulus=(position,size,bearing,density=2.2)=>({name:'film',kind:'congestus',position,size,bearing,density});
const [storm,tower,waves,pouches,lens]=sites;
// The eye is in the middle of a cloud at these times.
const first=11.6,second=21.2;
const gate=cumulus(beside(second,150,-420,-250),box(2700,2300,2700),40,1.5);
const pillar={...tower,position:beside(first,100,650,350),bearing:20};
export const sets=[
  {from:0,slots:[pillar,
    cumulus(beside(first,-1500,-4300,100),box(3900,3500,3300),150),
    cumulus(beside(first,-600,5200,0),box(3300,2700,2900),68),
    cumulus(beside(first,6500,-5500,300),box(4200,3100,3600),20)]},
  {from:9.8,slots:[pillar,
    {...waves,position:beside(13,7000,2700,450),size:box(8200,2080,2300),bearing:facing(13,-20)},
    {...lens,position:beside(13,9500,-4200,1500),bearing:-20},gate]},
  // The bank is moved so that no large cloud of it fills the foreground.
  {from:20.5,bank:{x:-1500,z:-2500},slots:[{...storm,position:{...beside(second,16500,1700,0),y:5410}},
    {...pouches,position:beside(second,4700,-500,1650),size:box(8000,2000,6300)},gate,
    cumulus({...beside(second,11000,-6500,0),y:2500},box(4700,3900,3900),150)]}
];
export const setAt=t=>t<sets[1].from?0:t<sets[2].from?1:2;

// Flashes in the last part: index of the event and the moment it starts.
export const flashes=[[23.4,0],[24.9,1],[26.2,4],[27.7,5]];
// The last stroke reaches the ground and lights the whole scene.
const finale={...stormEvents[5],x:2800,z:3600,y:2100,spread:13,strength:1,reach:9000,light:1.5};
// Arrival, distance, direction and strength of the thunder. The sources lie
// 11 to 15 km away, so these strokes fell more than half a minute earlier.
export const thunder=[[20.6,15000,-.4,.9],[24.5,13500,-.2,1],[28.6,11500,-.1,1]];
// The two sets overlap by this much on either side of the change.
export const overlap=.2;

// The eye looks a little ahead on its path, and the bank follows the turn.
const lead=.6,bank=3.2;
export function at(t,k=setAt(t)){
  const {x,y,z}=along(t),ahead=along(t+lead);
  const pitch=.85*climbAngle(t+lead)*rad,roll=bank*turnRate(t+.2)*rad;
  const light=k===0?{hour:mix(4.86,5.14,ease(t,0,10)),north:-50,storm:0}:
    k===1?{hour:mix(18.72,18.85,ease(t,9,20)),north:-14,storm:0}:
    {hour:mix(19.02,19.13,ease(t,19,31)),north:71,storm:.75*ease(t,21,24)*(1-ease(t,27.6,31.6))};
  let hit=flashes[0];
  for(const flash of flashes)if(t>=flash[0]-.116)hit=flash;
  const index=hit[1],age=t<flashes[0][0]-.116?2.4:t-hit[0];
  return {set:k,direct:{slots:true,bank:sets[k].bank,eye:{x,y,z,yaw:ahead.yaw,pitch,roll,boost:0,speed:speed(t)},light,fov:56,exposure:1,
    strike:{index,lap:0,age,...index===5&&{event:finale}},weights:[1,1,1,1].map(formWeight)}};
}
export {stormEvents,storm};
