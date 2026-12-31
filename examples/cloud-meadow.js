// Grass around a standing observer, and the lightning that lights it.
// Blades are one instanced mesh. On WebGPU they lean with travelling
// gusts. The WebGL 2 fallback draws the same blades without motion.
import * as T from 'three';
import {strokeAt} from '../src/weather/lightning.js';

const blades=6,tufts=30000,radius=125;

function dice(seed){
  return ()=>(seed=seed*16807%2147483647)/2147483647;
}

// One tuft: bent, tapering strips with a shared root. uv.y runs from the
// root to the tip, uv.x holds a constant random number per blade.
function tuft(random){
  const position=[],normal=[],uv=[],index=[];
  for(let i=0;i<blades;i++){
    const turn=2*Math.PI*(i+random())/blades,x=(random()-.5)*.34,z=(random()-.5)*.34;
    const height=.55+.45*random(),lean=.12+.34*random(),width=.011+.008*random(),id=random();
    const cos=Math.cos(turn),sin=Math.sin(turn),first=position.length/3;
    for(let j=0;j<4;j++){
      const t=j/3,out=lean*t*t,w=width*(1-t*t*.96);
      for(const side of j===3?[0]:[-1,1]){
        position.push(x+cos*out-sin*w*side,height*t*(1-.18*t*lean),z+sin*out+cos*w*side);
        normal.push(cos*.35,1,sin*.35);
        uv.push(id,t);
      }
    }
    for(const [a,b,c] of [[0,1,2],[2,1,3],[2,3,4],[4,3,5],[4,5,6]])index.push(first+a,first+b,first+c);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(index);
  return geometry;
}

export async function createMeadow({native,map,fill,flash}){
  const random=dice(4127);
  const geometry=tuft(random);
  const wind={value:new T.Vector2()},time={value:0};
  let material;
  if(native){
    const [{MeshBasicNodeMaterial},t]=await Promise.all([import('three/webgpu'),import('three/tsl')]);
    const {gustAt,strikeLight}=await fieldLight({map,wind,time,flash});
    material=new MeshBasicNodeMaterial({side:T.DoubleSide});
    // The instance matrix is applied to positionLocal afterwards. Bend in
    // the tuft's own frame, turned back by its heading.
    const seat=t.instancedBufferAttribute(new T.InstancedBufferAttribute(new Float32Array(tufts*4),4));
    material.userData.seat=seat.value;
    const tip=t.uv().y,phase=t.uv().x.mul(6.283);
    const gust=t.varying(gustAt(seat.xy));
    const flow=t.uniform(new T.Vector2()).onRenderUpdate(()=>wind.value);
    const clock=t.uniform(0).onRenderUpdate(()=>time.value);
    const flutter=clock.mul(t.uv().x.mul(3).add(7)).add(phase).add(seat.x.mul(1.7)).sin().mul(.035).mul(gust.add(.4));
    const push=flow.mul(gust.mul(.066).add(.018).add(flutter.mul(.06))).mul(tip.mul(tip)).mul(seat.w);
    const cos=seat.z.cos(),sin=seat.z.sin(),y=t.positionLocal.y,scale=seat.w;
    const x=t.positionLocal.x.mul(cos).add(t.positionLocal.z.mul(sin)).mul(scale);
    const z=t.positionLocal.z.mul(cos).sub(t.positionLocal.x.mul(sin)).mul(scale);
    const drop=push.dot(push).mul(.42).min(y.mul(scale).mul(.6));
    material.positionNode=t.vec3(x.add(seat.x).add(push.x),y.mul(scale).sub(drop),z.add(seat.y).add(push.y));
    const root=t.vec3(.035,.045,.024),head=t.mix(t.vec3(.19,.225,.095),t.vec3(.34,.31,.17),t.uv().x.mul(t.uv().x));
    const base=t.mix(root,head,tip.pow(1.3)).mul(gust.mul(.95).add(.66));
    const daylight=t.uniform(new T.Color()).onRenderUpdate(()=>fill);
    material.colorNode=base.mul(daylight.mul(tip.mul(.75).add(.4)).add(strikeLight(t.positionWorld,t.vec3(0,1,0)).mul(tip.pow(2.2).mul(t.uv().x.mul(.55).add(.2))).mul(gust.mul(.6).add(.55))));
  }else{
    const count=geometry.attributes.position.count,color=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      const tip=geometry.attributes.uv.getY(i);
      color.set([.035+.22*tip,.045+.23*tip,.024+.1*tip],3*i);
    }
    geometry.setAttribute('color',new T.BufferAttribute(color,3));
    material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  }
  const mesh=new T.InstancedMesh(geometry,material,tufts);
  mesh.name='Meadow';mesh.frustumCulled=false;mesh.visible=false;
  const matrix=new T.Matrix4(),turn=new T.Quaternion(),up=new T.Vector3(0,1,0);
  const seats=material.userData.seat;
  for(let i=0;i<tufts;i++){
    // Denser near the observer. Distant tufts grow wider and cover more.
    const r=1.1+radius*random()**1.75,a=2*Math.PI*random();
    const x=r*Math.sin(a),z=-r*Math.cos(a),heading=2*Math.PI*random();
    const scale=(.62+.5*random())*(1+.011*r);
    if(seats)seats.setXYZW(i,x,z,heading,scale);
    else mesh.setMatrixAt(i,matrix.compose(new T.Vector3(x,0,z),turn.setFromAxisAngle(up,heading),new T.Vector3(scale,scale,scale)));
  }
  if(seats)for(let i=0;i<tufts;i++)mesh.setMatrixAt(i,matrix.identity());
  return {
    mesh,wind,time,
    update(quality){
      mesh.count=quality==='low'?tufts/3|0:quality==='medium'?tufts*.65|0:tufts;
      if(!native)material.color.copy(flash.color).multiplyScalar(.014).add(fill);
    },
    dispose(){geometry.dispose();material.dispose();mesh.dispose()}
  };
}

// Gusts and the light of a strike, for the blades and the open ground.
// Both read the same travelling pattern, so a gust runs from the far
// slope into the foreground without a break.
export async function fieldLight({map,wind,time,flash}){
  const {uniform,texture,vec2,vec3,smoothstep,normalize}=await import('three/tsl');
  const flow=uniform(new T.Vector2()).onRenderUpdate(()=>wind.value);
  const clock=uniform(0).onRenderUpdate(()=>time.value);
  const place=uniform(new T.Vector3()).onRenderUpdate(()=>flash.position);
  const colour=uniform(new T.Color()).onRenderUpdate(()=>flash.color);
  const reach=uniform(1).onRenderUpdate(()=>flash.reach);
  function gustAt(p){
    const q=p.sub(flow.mul(clock));
    const wide=texture(map,q.div(1450)).level(5).r,narrow=texture(map,q.yx.mul(vec2(1,-1)).div(420)).level(4).r;
    return smoothstep(.45,.68,wide.mul(.55).add(narrow.mul(.45)));
  }
  function strikeLight(p,normal){
    const leg=place.sub(p),d2=leg.dot(leg);
    const facing=normal.dot(normalize(leg)).mul(.8).add(.2).max(0);
    return colour.mul(facing.div(d2.div(reach.mul(reach)).add(1))).add(colour.mul(.05));
  }
  return {gustAt,strikeLight,vec3};
}

// Closed form in time: a paused or captured frame always shows the same
// discharge. Two strokes reach the ground, the others stay in the cloud.
const strikes=[
  {at:1.1,x:-260,z:-1480,y:430,ground:true},
  {at:4.4,x:640,z:-1350,y:470},
  {at:5.0,x:-520,z:-1050,y:440},
  {at:8.2,x:330,z:-1130,y:420,ground:true},
  {at:11.6,x:-90,z:-1700,y:480}
];
export const strikePeriod=14.2;
export function strikeAt(time,out){
  const lap=Math.floor(time/strikePeriod),t=time-lap*strikePeriod;
  let i=strikes.length-1;
  while(i>0&&t<strikes[i].at-.116)i--;
  const hit=strikes[i];
  strokeAt(t-hit.at,.86+.14*Math.sin(7*i),i,out);
  const source=out.source??={};
  source.x=hit.x;source.y=hit.y;source.z=hit.z;source.spread=hit.ground?1.7:2.6;
  out.id=source.id=1+i;
  out.cloudX=hit.x+(hit.ground?70:0);out.cloudZ=hit.z-40;
  out.ground=!!hit.ground;
  if(!hit.ground)out.bolt=out.impact=0;
  return out;
}
