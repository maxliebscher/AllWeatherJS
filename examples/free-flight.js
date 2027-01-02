// Flight model, world plan and light for the free flight. Plain numbers in
// and out: no renderer, no input events and no clock of its own.
const clamp=(v,low,high)=>Math.max(low,Math.min(high,v));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const ramp=(x,a,b)=>ease((x-a)/(b-a));
const turnTo=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));

// Metres, Y up. The soft border begins at edge.
export const world={
  centre:{x:0,z:-7000},edge:17500,margin:3500,ceiling:13600,floor:75,
  start:{x:3640,y:2560,z:3905,yaw:.95,pitch:.05,roll:0,speed:280}
};
const box=(x,y,z)=>({x,y,z});
// Seven places for five forms. The thunderstorm stays. Three of the others
// are placed at any time, and the director below changes them out of sight.
export const sites=[
  {name:'storm',kind:'supercell',position:box(-5000,5410,-18000),size:box(19000,10000,11000),bearing:12,density:1,edge:.1,always:true},
  {name:'tower',kind:'congestus',position:box(1300,2710,2700),size:box(4600,4150,3800),bearing:-3,density:2.36},
  {name:'waves',kind:'kelvin-helmholtz',position:box(5400,3900,-5400),size:box(8200,2080,2300),bearing:14,density:1.2,edge:.07},
  {name:'pouches',kind:'mammatus',position:box(1500,6560,-16700),size:box(11900,2730,9300),bearing:12,density:1,edge:.13},
  {name:'lens',kind:'lenticular',position:box(-7600,5000,-5200),size:box(6700,2230,4700),bearing:-24,density:1,edge:.05},
  {name:'shoulder',kind:'congestus',position:box(-5200,2150,2100),size:box(3900,3000,3200),bearing:68,density:1.9},
  {name:'crown',kind:'congestus',position:box(9300,2800,-12600),size:box(4700,4300,3900),bearing:150,density:2.36}
];

// Height above the datum of the polar valley mesh, between its vertices.
export function polarHeight(positions,{sides=1456,rings=156,radius=46000}={}){
  const inner=.0001;
  return (x,z)=>{
    const ring=clamp((Math.sqrt(Math.hypot(x,z)/radius)-inner)/(1-inner)*rings,0,rings-1e-6);
    let turn=Math.atan2(-z,x)*sides/(2*Math.PI);
    if(turn<0)turn+=sides;
    const r=Math.floor(ring),a=Math.floor(turn)%sides,b=(a+1)%sides,u=turn-Math.floor(turn),v=ring-r;
    const y=(i,k)=>positions[3*(i*sides+k)+1];
    return mix(mix(y(r,a),y(r,b),u),mix(y(r+1,a),y(r+1,b),u),v);
  };
}

const slow=90,fast=480;
const lookAhead=[.5,1,1.7,2.6,3.8,5.2];
// yaw turns left from -Z, pitch is up, roll is to the left. Steering moves
// an aim, and the aircraft follows it with a limited turn rate. The bank
// comes from the rate, so that the horizon tells how hard the turn is.
export function createPilot({groundAt=()=>0,area=world}={}){
  const s={...area.start,cruise:area.start.speed,aimYaw:area.start.yaw,aimPitch:area.start.pitch,
    yawRate:0,pitchRate:0,boost:0,distance:0,time:0};
  function reset(from=area.start){
    Object.assign(s,area.start,from);
    Object.assign(s,{cruise:s.speed,aimYaw:s.yaw,aimPitch:s.pitch,yawRate:0,pitchRate:0,boost:0,distance:0,time:0});
  }
  // Radians. Positive is left and up.
  function aim(left,up){
    s.aimYaw=s.yaw+clamp(s.aimYaw+left-s.yaw,-1.15,1.15);
    s.aimPitch=clamp(s.aimPitch+up,-1.1,1.1);
  }
  // Metres per second on top of the chosen speed, and the slider's share.
  function push(more){s.cruise=clamp(s.cruise+more,slow,fast)}
  function pace(share){s.cruise=mix(slow,fast,clamp(share,0,1))}
  function step(dt,input){
    const {turn=0,climb=0,throttle=0,boost=false}=input;
    if(turn||climb)aim(turn*.85*dt,climb*.6*dt);
    if(throttle)push(throttle*170*dt);
    s.boost+=((boost?1:0)-s.boost)*(1-Math.exp(-dt/.55));
    const goal=s.cruise*(1+1.5*s.boost)*(1-.22*Math.sin(s.pitch));
    s.speed+=(goal-s.speed)*(1-Math.exp(-dt/.85));
    // Border: bring the aim round towards the middle, harder further out.
    const ox=s.x-area.centre.x,oz=s.z-area.centre.z,out=Math.hypot(ox,oz);
    const pull=ramp(out,area.edge,area.edge+area.margin);
    if(pull>0){
      const home=turnTo(s.aimYaw,Math.atan2(ox,oz));
      // One calm curve of 12 degrees per second, tighter only at high speed.
      // Inside about 70 degrees of home the pilot has the stick again.
      const calm=.21*Math.max(1,s.speed/420)*pull;
      const against=turn*home<0?.85*Math.abs(turn)*pull:0;
      const late=ramp(out,area.edge+area.margin,area.edge+1.6*area.margin);
      aim(Math.sign(home)*(calm+against+late)*ramp(Math.abs(home),1.1,1.5)*dt,0);
    }
    // Terrain: the steepest path to a clear point ahead, never lower.
    const across=Math.max(40,s.speed*Math.cos(s.pitch));
    const dx=-Math.sin(s.yaw),dz=-Math.cos(s.yaw);
    let least=-1.2;
    for(const t of lookAhead){
      const d=across*t,clear=groundAt(s.x+dx*d,s.z+dz*d)+area.floor;
      least=Math.max(least,Math.atan((clear-s.y)/d));
    }
    const most=Math.min(1.1,(area.ceiling-s.y)/2600);
    const wanted=Math.min(Math.max(s.aimPitch,least),Math.max(most,least));
    // Do not wind the aim up against the ground or the ceiling.
    if(wanted!==s.aimPitch)s.aimPitch+=(wanted-s.aimPitch)*(1-Math.exp(-dt/.5));
    const save=least>s.pitch&&least>-1.1?1:0;
    const yawGoal=clamp((s.aimYaw-s.yaw)*1.9,-.62,.62);
    const pitchGoal=clamp((wanted-s.pitch)*(2.1+1.6*save),-.5,.5+.8*save);
    s.yawRate+=(yawGoal-s.yawRate)*(1-Math.exp(-dt/.24));
    s.pitchRate+=(pitchGoal-s.pitchRate)*(1-Math.exp(-dt/(.2-.08*save)));
    s.yaw+=s.yawRate*dt;
    s.pitch=clamp(s.pitch+s.pitchRate*dt,-1.15,1.15);
    s.roll+=(clamp(s.yawRate*1.35,-.78,.78)-s.roll)*(1-Math.exp(-dt/.38));
    const flat=s.speed*Math.cos(s.pitch)*dt;
    s.x-=Math.sin(s.yaw)*flat;s.z-=Math.cos(s.yaw)*flat;
    s.y+=s.speed*Math.sin(s.pitch)*dt;
    // The last word, for a step across a cliff. It eases instead of hitting.
    const low=groundAt(s.x,s.z)+.55*area.floor;
    if(s.y<low)s.y+=(low-s.y)*(1-Math.exp(-dt/.08));
    s.y=Math.max(s.y,low-.25*area.floor);
    s.distance+=s.speed*dt;s.time+=dt;
    return s;
  }
  return {state:s,aim,push,pace,step,reset,get share(){return (s.cruise-slow)/(fast-slow)}};
}

const bounds=site=>.5*Math.hypot(site.size.x,site.size.y,site.size.z);
const span=(site,eye)=>site.size.x/Math.max(900,Math.hypot(site.position.x-eye.x,site.position.y-eye.y,site.position.z-eye.z));
// True when no part of the site's sphere can be on the screen.
export function outOfSight(site,eye,forward,halfAngle){
  const x=site.position.x-eye.x,y=site.position.y-eye.y,z=site.position.z-eye.z,d=Math.hypot(x,y,z),r=bounds(site);
  if(d<=r)return false;
  const off=Math.acos(clamp((x*forward.x+y*forward.y+z*forward.z)/d,-1,1));
  return off-Math.asin(r/d)>halfAngle;
}

// Keeps the four placements that matter most from here. A place changes
// hands while it is out of sight or the eye is deep inside a cloud. If that
// never happens, a far cloud dissolves and the next one condenses slowly.
export function createDirector(plan=sites,places=4){
  const slots=[];let busy=false,rest=0;
  function choose(eye,count,skip=[]){
    return plan.filter(site=>!site.always&&!skip.includes(site)).sort((a,b)=>span(b,eye)-span(a,eye)).slice(0,count);
  }
  function reset(eye,count=places){
    const fixed=plan.filter(site=>site.always);
    slots.splice(0,slots.length,...[...fixed,...choose(eye,count-fixed.length)].map(site=>({site,fade:1,goal:1,rate:1})));
    busy=false;rest=0;
  }
  // Returns {slot, site} when a placement has to be rebuilt. The caller
  // answers with placed() after the new list is live.
  function update(dt,eye,forward,{halfAngle=.95,inside=0}={}){
    for(const slot of slots){
      if(slot.fade<slot.goal)slot.fade=Math.min(slot.goal,slot.fade+slot.rate*dt);
      else if(slot.fade>slot.goal)slot.fade=Math.max(slot.goal,slot.fade-slot.rate*dt);
    }
    if(busy)return null;
    rest=Math.max(0,rest-dt);
    const hidden=site=>inside>.85||outOfSight(site,eye,forward,halfAngle);
    const leaving=slots.find(slot=>slot.next);
    if(leaving){
      if(leaving.fade>0&&hidden(leaving.site))leaving.fade=0;
      if(leaving.fade>0)return null;
      busy=true;
      return {slot:slots.indexOf(leaving),site:leaving.next};
    }
    if(rest>0)return null;
    const [best]=choose(eye,1,slots.map(slot=>slot.site));
    if(!best)return null;
    let weakest=null;
    for(const slot of slots)if(!slot.site.always&&(!weakest||span(slot.site,eye)<span(weakest.site,eye)))weakest=slot;
    if(!weakest||span(best,eye)<1.3*span(weakest.site,eye))return null;
    const away=hidden(weakest.site),distance=weakest.site.size.x/span(weakest.site,eye);
    // Something close and in view stays, whatever the plan would prefer.
    if(!away&&distance<7000)return null;
    weakest.next=best;weakest.goal=0;weakest.rate=1/7;
    return null;
  }
  // One more placement than before. The caller answers with joined().
  function grow(eye){
    if(busy||slots.length>=places||slots.some(slot=>slot.next))return null;
    const [best]=choose(eye,1,slots.map(slot=>slot.site));
    if(best)busy=true;
    return best??null;
  }
  function joined(site,eye,forward,{halfAngle=.95,inside=0}={}){
    const unseen=inside>.85||outOfSight(site,eye,forward,halfAngle);
    slots.push({site,next:null,fade:unseen?1:0,goal:1,rate:1/7});
    busy=false;rest=2;
  }
  function placed(eye,forward,{halfAngle=.95,inside=0}={}){
    const slot=slots.find(slot=>slot.next);
    if(slot){
      const {next}=slot;
      const unseen=inside>.85||outOfSight(next,eye,forward,halfAngle);
      Object.assign(slot,{site:next,next:null,fade:unseen?1:0,goal:1,rate:1/7});
    }
    busy=false;rest=2;
  }
  return {slots,reset,update,grow,joined,placed,cancel(){busy=false;rest=2}};
}
// The forms of the first picture, each once. The others can wait.
export function openingKinds(count){
  const director=createDirector();
  director.reset(world.start,count);
  return [...new Set(director.slots.map(slot=>slot.site.kind))];
}
// Weight of the extinction for a fade from 0 to 1. A cloud is hundreds of
// optical depths thick, so an even ramp would show nothing for a moment and
// then everything at once.
export const formWeight=fade=>fade<=0?0:fade>=1?1:Math.expm1(6.5*fade)/Math.expm1(6.5);

// Hour, direction of north in degrees and share of the storm.
export const flightLights={
  sunrise:{hour:5.2,north:-5,storm:0},
  midday:{hour:12.4,north:10,storm:0},
  afternoon:{hour:16.55,north:10,storm:0},
  dusk:{hour:18.95,north:-8,storm:0},
  storm:{hour:19.38,north:-8,storm:1}
};
export function createLight(name='afternoon'){
  const now={...flightLights[name]},from={...now},to={...now};
  let t=1;
  return {
    now,
    // Three seconds, or at once for the first picture.
    go(next,seconds=3){
      Object.assign(from,now);Object.assign(to,flightLights[next]??next);
      const way=(to.north-from.north+540)%360-180;
      to.north=from.north+way;
      t=0;this.rate=1/Math.max(.001,seconds);
      if(seconds<=0){t=1;Object.assign(now,to)}
    },
    rate:1,
    get moving(){return t<1},
    step(dt){
      if(t>=1)return now;
      t=Math.min(1,t+dt*this.rate);
      const k=ease(t);
      for(const key of ['hour','north','storm'])now[key]=mix(from[key],to[key],k);
      return now;
    }
  };
}

// Discharges inside the thunderstorm, closed in time so that a film and a
// live flight see the same ones. One event holds three pulses at most and
// the next one is at least 1.6 s away: never more than three in a second.
export const stormPeriod=17;
export const stormEvents=[
  {at:1.2,x:-900,y:4300,z:500,spread:8,strength:1},
  {at:3.6,x:1100,y:6900,z:1500,spread:7,strength:.72},
  {at:5.6,x:-1900,y:1500,z:1900,spread:6.5,strength:1,ground:true},
  {at:8.5,x:2600,y:7700,z:900,spread:7.5,strength:.8},
  {at:10.6,x:-300,y:3000,z:2300,spread:7,strength:.9},
  {at:13.2,x:900,y:1500,z:2600,spread:6.5,strength:.95,ground:true},
  {at:15.2,x:-1500,y:5900,z:-300,spread:8,strength:.66}
];
export function stormAt(time){
  const lap=Math.floor(time/stormPeriod),t=time-lap*stormPeriod;
  let i=stormEvents.length-1;
  while(i>0&&t<stormEvents[i].at-.116)i--;
  return {index:i,lap,event:stormEvents[i],age:t<stormEvents[i].at-.116?2.4:t-stormEvents[i].at};
}
