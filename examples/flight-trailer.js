// The camera work of the 30 s film. It flies through the same renderer as
// the visitor. Three sets follow each other, and both changes happen while
// the eye is deep inside a cloud.
import {formWeight,sites,stormEvents} from './free-flight.js';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(t,a,b)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)};
const box=(x,y,z)=>({x,y,z});
const cumulus=(position,size,bearing,density=2.2)=>({name:'film',kind:'congestus',position,size,bearing,density});
const [storm,tower,waves,pouches,lens]=sites;
export const length=30;
export const sets=[
  {from:0,slots:[tower,
    cumulus(box(6100,2350,4300),box(3900,3500,3300),150),
    cumulus(box(-3600,2000,5000),box(3300,2700,2900),68),
    cumulus(box(10800,2100,1500),box(4200,3100,3600),20)]},
  {from:11.3,slots:[tower,
    {...waves,position:box(1500,3750,-3500),size:box(6400,1700,1900),bearing:16},
    {...lens,position:box(-3900,4700,-7800),bearing:-20},
    cumulus(box(-5600,2100,-3000),box(3600,2900,3200),68)]},
  {from:18,slots:[{...storm,position:box(-2500,5410,-24000)},
    {...pouches,position:box(4600,6000,-8700),size:box(8000,2000,6300)},
    cumulus(box(5800,4500,-5300),box(2100,1900,2100),40),
    cumulus(box(9800,2500,-17000),box(4700,3900,3900),150)]}
];
// Seconds, then metres. Each set has its own path.
const paths=[
  [[-1,4100,415,9500],[0,4000,425,8750],[1.5,3880,450,7670],[3,3720,590,6700],[4.3,3540,890,5960],[5.6,3330,1360,5370],[7,3020,1960,4870],[8.3,2600,2470,4450],
    [9.3,2270,2760,3960],[10.1,1940,2870,3480],[10.9,1560,2930,3060],[11.7,1120,2980,2640],[12.5,780,3010,2160]],
  [[10.1,1940,2870,3480],[10.9,1560,2930,3060],[11.7,1120,2980,2640],[12.5,780,3020,2160],[13.4,600,3110,1700],[14.6,620,3290,600],[16,800,3470,-900],
    [17,1010,3520,-2050],[18,1210,3530,-3250],[19,1400,3540,-4400]],
  [[17,6050,4700,-4500],[18,5800,4520,-5250],[19.3,5430,4330,-6300],[20.8,4980,4500,-7500],[22.3,4420,4600,-8800],[23.7,3750,4370,-10150],
    [25,3130,3860,-11500],[26.3,2670,3370,-12600],[27.6,2420,3080,-13300],[30,2230,2960,-13900],[32,2150,2940,-14150]]
];
// Natural cubic spline: speed and acceleration stay continuous.
function spline(points,axis){
  const n=points.length,t=points.map(p=>p[0]),y=points.map(p=>p[axis]),m=Array(n).fill(0),c=Array(n).fill(0),d=Array(n).fill(0);
  for(let i=1;i<n-1;i++){
    const h0=t[i]-t[i-1],h1=t[i+1]-t[i],r=6*((y[i+1]-y[i])/h1-(y[i]-y[i-1])/h0),w=2*(h0+h1)-h0*c[i-1];
    c[i]=h1/w;d[i]=(r-h0*d[i-1])/w;
  }
  for(let i=n-2;i>0;i--)m[i]=d[i]-c[i]*m[i+1];
  return x=>{
    let i=0;
    while(i<n-2&&x>t[i+1])i++;
    const h=t[i+1]-t[i],a=(t[i+1]-x)/h,b=(x-t[i])/h;
    return a*y[i]+b*y[i+1]+((a**3-a)*m[i]+(b**3-b)*m[i+1])*h*h/6;
  };
}
const curves=paths.map(path=>[1,2,3].map(axis=>spline(path,axis)));
const key=(t,...points)=>{
  let i=0;
  while(i<points.length-2&&t>points[i+1][0])i++;
  const [a,x]=points[i],[b,y]=points[i+1];
  return x+(y-x)*ease(t,a,b);
};
const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
export const setAt=t=>t<sets[1].from?0:t<sets[2].from?1:2;
function heading(k,t){
  const at=u=>curves[k].map(f=>f(u)),[x,y,z]=at(t-.3),[u,v,w]=at(t+.5);
  return {yaw:Math.atan2(x-u,z-w),pitch:Math.atan2(v-y,Math.hypot(u-x,w-z))};
}
const glance=[t=>key(t,[0,.1],[4,.12],[7,.2],[9,0]),t=>key(t,[11,0],[13.3,0],[14.6,.16],[16.5,0],[18,0]),t=>key(t,[18,0],[20,.1],[23,0])];
// Flashes in the last part: index of the event and the moment it starts.
export const flashes=[[22.6,0],[23.9,1],[25.1,4],[26.9,5]];
// The last stroke reaches the ground and lights the whole scene.
const finale={...stormEvents[5],x:500,z:3600,y:2100,spread:13,strength:1,reach:9000,light:2.2};
// Arrival, distance, direction and strength of the thunder. The sources lie
// 11 to 15 km away, so these strokes fell more than half a minute earlier.
export const thunder=[[19.4,15000,-.4,.9],[23.4,13500,-.2,1],[27.4,11500,-.1,1]];
// The two sets overlap by half a second. The film blends them while both
// pictures show the inside of a cloud.
export const overlap=.3;
export function at(t,k=setAt(t)){
  const [x,y,z]=curves[k].map(f=>f(t)),way=heading(k,t);
  let yaw=way.yaw+glance[k](t),pitch=way.pitch*.8;
  if(k===2){
    const s=sets[2].slots[0].position,w=ease(t,22,24.8);
    yaw+=turn(yaw,Math.atan2(x-s.x,z-s.z)-.13)*w;
    pitch+=(key(t,[22,.12],[25.5,.09],[27.5,.06])-pitch)*w;
    pitch+=.13*ease(t,18.8,20.3)*(1-ease(t,21.6,23.6));
  }else if(k===0){
    // Past the wall with the eyes on it, not on the sky above.
    const w=.8*ease(t,2.6,4.6)*(1-ease(t,8.6,10.4)),height=key(t,[2.6,2900],[5.5,2500],[8.5,3100]);
    yaw+=turn(yaw,Math.atan2(x-2050,z-3050))*w;
    pitch+=(Math.atan2(height-y,Math.hypot(x-2050,z-3050))*.8-pitch)*w;
    pitch+=.07*ease(t,.3,2)*(1-ease(t,3,5));
  }
  const rate=turn(heading(k,t-.25).yaw,heading(k,t+.25).yaw)/.5;
  const roll=clamp(rate*1.25,-.5,.5)*(k===2?1-ease(t,25.5,28):1);
  const light=k===0?{hour:key(t,[0,4.86],[4,4.98],[9,5.14]),north:-50,storm:0}:
    k===1?{hour:key(t,[11,18.72],[18,18.85]),north:-14,storm:0}:
    {hour:key(t,[18,19.11],[22,19.2],[27,19.36]),north:26,storm:ease(t,20.8,22.6)};
  let hit=flashes[0];
  for(const flash of flashes)if(t>=flash[0]-.116)hit=flash;
  const index=hit[1],age=t<flashes[0][0]-.116?2.4:t-hit[0];
  return {set:k,direct:{slots:true,eye:{x,y,z,yaw,pitch,roll,boost:0,speed:400},light,fov:key(t,[0,52],[4,56],[9,62],[14,58],[20,62],[23.5,54],[27.5,58]),exposure:key(t,[17.6,1],[18.3,.62],[18.7,.62],[19.6,1],[25,1],[27,1.25]),
    strike:{index,lap:0,age,...index===5&&{event:finale}},weights:[1,1,1,1].map(formWeight)}};
}
export {stormEvents,storm};
