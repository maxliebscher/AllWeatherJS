// Author in kilometres. Store a distance-derived profile, a material per
// brick and a separate conservative distance field for traversal.
import {mkdir,rename,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {lattice} from '../src/clouds/noise.js';
import {cloudFormKinds} from '../src/clouds/forms.js';
import {signedBlocks} from './cloud-distance.mjs';

const {abs,cos,floor,max,min,sin,sqrt}=Math;
const sq=x=>x*x;
const wrap=t=>t-floor(t);
const clamp=t=>max(0,min(1,t));
function ramp(a,b,x){
  const u=clamp((x-a)/(b-a));
  return u*u*(3-2*u);
}
function union(a,b,k){
  return max(a,b)+.25*k*sq(max(0,1-abs(a-b)/k));
}

// Stamp only the bounding brick of each head. Children are rooted inside
// the parent and grow preferentially upwards, with a second tier on the
// exposed flanks. Tight joins leave shadow channels between the turrets.
function stormWall([w,h,d,W,H,D]){
  const field=new Float32Array(w*h*d).fill(-10);
  let seed=595550;
  function roll(){
    seed=(Math.imul(seed,22695477)+1)>>>0;
    return seed/4294967296;
  }
  function head(x,y,z,rx,ry,rz,generation=0){
    const small=min(rx,ry,rz),pad=min(.17,.61*small);
    const fx=w/W,fy=h/H,fz=d/D;
    const x0=max(0,floor((x+W*.5-rx*(1+pad/small))*fx));
    const y0=max(0,floor((y-ry*(1+pad/small))*fy));
    const z0=max(0,floor((z+D*.5-rz*(1+pad/small))*fz));
    const x1=min(w,1+floor((x+W*.5+rx*(1+pad/small))*fx));
    const y1=min(h,1+floor((y+ry*(1+pad/small))*fy));
    const z1=min(d,1+floor((z+D*.5+rz*(1+pad/small))*fz));
    const blend=.07*small;
    for(let k=z0;k<z1;k++)for(let j=y0;j<y1;j++){
      const dz=sq(((k+.5)/fz-D*.5-z)/rz),dy=sq(((j+.5)/fy-y)/ry);
      if(dz+dy>sq(1+pad/small))continue;
      let p=x0+w*(j+h*k);
      for(let i=x0;i<x1;i++,p++){
        const dx=((i+.5)/fx-W*.5-x)/rx;
        field[p]=union(field[p],small*(1-sqrt(dx*dx+dy+dz)),blend);
      }
    }
    if(!generation||small<1.65*H/h)return;
    const count=generation>1?26:15,turn=roll()*6.283;
    for(let n=0;n<count;n++){
      const angle=turn+n*2.399963+.39*roll();
      const up=-.54+1.53*(n+roll())/count;
      const spread=sqrt(1-up*up),bud=(.245+.254*roll())*small;
      const root=.884+.141*roll();
      head(x+cos(angle)*spread*rx*root,y+ry*up*root,z+sin(angle)*spread*rz*root,
        bud*(.88+.23*roll()),bud*(.86+.39*roll()),bud*(.81+.41*roll()),generation-1);
    }
  }
  // One wide rain base, a tilted, fluted wall and a stepped inflow
  // flank. The overshoot remains distinct above the level of outflow.
  head(-2.05,1.3,.04,5.3,.95,2.6,2);
  head(-2.54,1.19,.57,3.83,.8,2.5,2);
  for(const [x,y,z,rx,ry,rz,n] of [
    [-2.6,2.34,.05,2.6,1.48,2.43,3],[-1.75,3.5,-.2,2.35,1.94,2.4,3],
    [-1.5,5.16,-.45,2.2,2,2.15,3],[-1.35,6.6,-.45,2.35,1.6,2.3,3],
    [-1.2,7.3,-.3,2.75,1.05,2.4,2],[-1.62,8.2,-.25,1.35,.98,1.2,3],
    [-.7,7.95,.35,.85,.7,.8,3],
    [-2.95,6.35,.5,.95,1.25,1.05,3],[-.15,5.6,1.1,1.05,1.3,.95,3],
    [-2.3,4.75,1.45,.95,1.35,.85,3],[-.6,3.6,1.6,1.15,1.35,.95,3],
    [-4.35,2.5,.35,1.15,1.35,1.3,3],[-4.2,3.95,.25,.85,1.2,.95,3],[-4.05,4.95,.2,.6,.75,.68,3],
    [-5.95,1.85,-.25,.95,.95,1.15,3],[-5.8,2.85,-.2,.62,.85,.72,3],
    [-7.05,1.4,.3,.62,.62,.8,3],
    [-.96,2.35,1.11,2.2,1.04,1.73,2],[.56,1.91,.54,1.92,.88,1.96,2],
    [1.7,2.2,.2,.75,1.0,.9,3],[-3.2,2.0,2.1,1.0,.95,.75,3],[-1.5,2.75,2.05,.9,1.15,.7,3],
    [.15,2.0,1.9,.85,.8,.75,3],[-1.75,6.3,1.55,.8,1.1,.7,3],[-4.75,1.55,1.5,.9,.7,.8,3],
    [2.5,1.45,.43,.8,.6,1.05,3]
  ])head(x,y,z,rx,ry,rz,n);
  return sampleDisplacement(field,w,h,d,W,H,D);
}

function sampleDisplacement(field,w,h,d,W,H,D){
  return (x,y,z)=>{
    const a=clamp(.5+x/W)*w-.5,b=clamp(y/H)*h-.5,c=clamp(.5+z/D)*d-.5;
    const i=max(0,min(w-2,floor(a))),j=max(0,min(h-2,floor(b))),k=max(0,min(d-2,floor(c)));
    const u=clamp(a-i),v=clamp(b-j),t=clamp(c-k);
    const p=i+w*(j+h*k),plane=w*h;
    const row=q=>field[q]*(1-u)+field[q+1]*u;
    return ((1-v)*row(p)+v*row(p+w))*(1-t)+((1-v)*row(p+plane)+v*row(p+plane+w))*t;
  };
}

// A rising thermal has a broad cap and a persistent, tapering wake.
// Build the large plumes first. Advect successive growth fronts over
// the same surface, so smaller structures cannot detach from a neck.
function updrafts([w,h,d,W,H,D]){
  const field=new Float32Array(w*h*d).fill(-10);
  function plume(x,z,top,rx,rz,rise,dx,dz,lean){
    const lower=max(.16,top-rise),cap=min(rx*.86,rise*.55);
    const middle=top-cap;
    for(let j=0;j<h;j++){
      const y=(j+.5)*H/h;
      if(y<lower-.36||y>top+.36)continue;
      const t=clamp((y-lower)/(middle-lower)),age=1-t;
      const r=1-.33*age+.107*sin(t*5.4+lean);
      const cx=x-dx*age+lean*.11*sin(5.41*t+z);
      const cz=z-dz*age-.074*sin(t*6.37+x);
      const tip=sq(max(0,(y-middle)/cap));
      const root=sq(max(0,age-.55)/.49);
      const scale=min(rx,rz,cap);
      for(let k=0;k<d;k++){
        const v=((k+.5)*D/d-D*.5-cz)/(rz*r);
        if(abs(v)>1.65)continue;
        let p=w*(j+h*k);
        for(let i=0;i<w;i++,p++){
          const u=((i+.5)*W/w-W*.5-cx)/(rx*r);
          const f=scale*(1-sqrt(sq(u+.21*v)+sq(v)+tip+root));
          field[p]=union(field[p],min(f,y-lower),.119);
        }
      }
    }
  }
  // Three differently aged sources. The strongest updraft is off-axis
  // and a descending stream of dry air separates it from the late tower.
  plume(-.803,-.372,3.396,.55,.633,3.24,.354,-.18,.86);
  plume(-.97,-.196,3.626,.309,.32,1.34,.04,-.23,-.27);
  plume(-1.14,.111,2.77,.407,.447,1.83,-.197,.082,-1);
  plume(-.31,-.24,2.972,.398,.487,1.984,.31,.087,-.55);
  plume(-.474,.419,2.139,.299,.4,1.88,.283,-.13,.684);
  plume(-1.343,.387,1.492,.384,.439,1.2,-.234,.09,-.1);
  plume(1.146,-.399,2.073,.328,.384,1.91,.427,.269,.84);
  plume(1.015,.145,2.346,.29,.357,1.896,.223,.126,-.55);
  plume(1.358,.18,1.295,.379,.389,.94,-.059,-.141,.272);
  plume(.018,.709,1.213,.311,.345,.922,.148,.135,.45);
  plume(-.91,.81,1.191,.494,.339,.95,-.1,.042,-.54);
  plume(-.612,.526,2.64,.241,.278,1.37,.097,.038,.16);
  // Repeated advance of the boundary. All sources for this generation
  // are picked before growth and sit well inside the previous front.
  // A new cap can shade its neighbours, but cannot float off the top.
  let seed=503385;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const sx=W/w,sy=H/h,sz=D/d;
  for(const size of [.381,.191,.093,.042]){
    const pitch=size*(.777+.608*size);
    const sprouts=[];
    for(let b=.37;b<3.96;b+=pitch)for(let c=.18;c<D-.11;c+=pitch)for(let a=.1;a<W-.11;a+=pitch){
      const x=a+pitch*random(),y=b+pitch*random(),z=c+pitch*random();
      const r=size*(.69+.512*random())*(.62+.38*ramp(.36,.93,y));
      if(x>=W||y>=H||z>=D)continue;
      const depth=field[floor(x/sx)+w*(floor(y/sy)+h*floor(z/sz))];
      if(depth<r*.097||depth>r*.749)continue;
      sprouts.push([x,y,z,r]);
    }
    for(const [x,y,z,r] of sprouts){
      const rx=r*(.84+.24*random()),rz=r*(.87+.28*random()),ry=r*(.81+.374*random());
      const i0=max(0,floor((x-rx*1.35)/sx)),i1=min(w,1+floor((x+rx*1.35)/sx));
      const j0=max(0,floor((y-ry*1.35)/sy)),j1=min(h,1+floor((y+ry*1.35)/sy));
      const k0=max(0,floor((z-rz*1.35)/sz)),k1=min(d,1+floor((z+rz*1.35)/sz));
      for(let k=k0;k<k1;k++)for(let j=j0;j<j1;j++){
        const dy=((j+.5)*sy-y)/ry;
        const chord=1-sq(((k+.5)*sz-z)/rz)-sq(dy)*(dy<0?1.63:1);
        if(chord<-.27)continue;
        let p=w*(j+h*k)+i0;
        for(let i=i0;i<i1;i++,p++){
          const a=chord-sq(((i+.5)*sx-x)/rx);
          field[p]=max(field[p],.57*r*a);
        }
      }
    }
  }
  return sampleDisplacement(field,w,h,d,W,H,D);
}

function congestus(x,y,z,bend,roll,fine,shape,style){
  const skirt=1-ramp(.41,1.09,y);
  const lee=ramp(.58,1.83,x+.52*bend);
  // Advect the joined fronts together. The entraining side mixes
  // with clear air over a wider interval than the growing face.
  const a=x+.271*bend+.097*roll+.048*fine-lee*(.263*roll+.212*fine);
  const b=y-.193*bend+.072*roll+.035*fine;
  const c=z-.238*bend+.117*roll+.044*fine;
  const crown=shape(a,b,c);
  const slab=(1-sq((a-.024)/2.061)-sq((c+.086)/1.394)-sq((b-.569)/.318))*.233;
  let mass=union(crown,slab,.118);
  if(mass<-.55)return 0;
  mass+=.018*roll+.036*fine+(.127*lee+.076*skirt)*(fine+.77*roll);
  // Ribbons of scud trail the saturated deck. Strong shear tears
  // holes under the base without rounding it into pendant bubbles.
  const wake=outflow.waves(wrap(.12*x+.037*y),wrap(.29*z+.319),wrap(.497*y+.042*bend));
  const torn=ramp(-.16,.396,wake+.58*fine+.38*bend);
  const lip=y-.492+.027*bend+.037*roll+.023*fine;
  const under=1-ramp(.318,.549,y);
  const filaments=.257*torn*torn*(.76+.89*ramp(-.74,.94,x));
  const base=min(mass,lip+filaments);
  style.mass=.966-.177*skirt-.277*lee-.573*under+.095*roll;
  style.billows=1-.409*skirt-.876*lee-.537*under+.17*roll;
  return ramp(-.012,.056+.074*skirt+.105*lee,base);
}

const outflow=lattice(19,70211);
function supercell(x,y,z,bend,roll,fine,shape,style){
  const t=y/10;
  const dx=x+2.85-2.14*t,dz=z+.6*t;
  const distance=sqrt(sq(dx*.75)+dz*dz);
  const angle=1.6*sq(1-t)+.37*y+.36*bend;
  const shear=.22*sin(4.5*distance-3.21*y+.68*angle+2.7*bend);
  const rotation=.49*sin(1.09*y+roll)*ramp(6.6,2.,y);
  const wall=shape(x+.48*bend+.117*roll+shear*.3+.5*rotation*dz,
    y+.32*roll+.092*fine,z+.47*bend-.19*roll-.33*rotation*dx);
  const shelf=2.1+.58*sin(2.4*y-.8*dx+angle)-distance-.61*sq(y-2.09);
  const floor=y-.75+.135*roll+.19*bend+.087*fine+.23*ramp(2.,.7,distance);
  const f=min(union(wall,shelf*.58,.102)+.22*roll+.102*fine,floor);
  const water=ramp(-.071,.212,f);
  // Diverging streamlines in the ice fan. Variable thickness and water
  // content preserve illuminated fibres at the long downwind edge.
  const tail=ramp(-1.2,8.87,x);
  const lateral=z-.38*sin(.44*x)-.24*tail;
  const spread=lateral/(.76+.74*tail);
  const trail=outflow.waves(wrap(.12+x*.012),wrap(.53+.165*spread),.38);
  const strands=outflow.waves(wrap(.24+x*.009),wrap(.16+.397*spread),.84);
  const streak=trail+.91*strands+.38*roll+.196*sin(9.4*spread+.47*x+2.01*bend);
  const speed=.874+.136*sin(3.04*spread+2.04*tail)+.54*trail+.46*strands;
  // The outflow spreads against the wind as well. Its blunt upwind rim is
  // a broad arc, the downwind side tapers into the long plume.
  // Fingers of ice break up that rim, so it never closes to a hard lip.
  const rim=ramp(-1.8,-6.8,x);
  const run=(x-.6)/(x<.6?7.3+1.1*rim*(.22*strands+.5*trail):8.1+2.4*tail*(speed-1));
  const reach=1-(x<.6?abs(run)**3:sq(run))-
    sq(lateral/(3.75+.5*tail))+.18*streak+.052*fine+.081*roll;
  const lid=7.72+.19*tail+.094*sin(.74*x)+.19*bend+.237*trail+.066*roll+.13*strands;
  // The tower widens into the ice. Without this flare the fan would sit
  // on it like a lid, with open air directly underneath.
  const flare=2.1*sq(max(0,1-sqrt(sq((x+.9)/5.2)+sq(z/4.1))));
  const thickness=(1.-.8*tail)*(1-.62*rim)*(.62+flare)*sqrt(max(0,reach));
  const fan=min(reach*1.17,min(lid-y,y-lid+thickness+.244*streak+.139*roll+.037*fine));
  // Older crystals settle into feathered, trailing fallstreaks.
  const wake=lid-thickness-.27*tail-.088+.62*trail-.056*x*max(0.,strands);
  const fringe=min(reach+.238, .062-abs(y-wake)+.183*streak);
  const crystal=outflow.waves(wrap(.01*x+.092*spread),wrap(1.07*spread+.47),wrap(.63*y+.015*x));
  const splinter=max(ramp(.22,.9,tail),1.3*rim)*(.032+.206*crystal+.053*sin(27.5*spread+.88*x+4*trail));
  const ice=(1-.173*tail*tail)*max(ramp(-.112,.161,fan-splinter),tail*.82*ramp(-.097,.134,fringe-.47*splinter));
  const mix=ice/max(.0001,ice+water);
  style.mass=(1-mix)*(.94+.11*bend)+mix*(.423-.387*tail-.31*ramp(.05,.75,rim))*(.877+.91*streak);
  style.billows=(1-mix)*(.53+.47*ramp(.69,3.8,y))+.08*mix;
  return max(water,ice);
}

// Condensation in a standing wave. Two thin, cambered surfaces share
// an upwind lip. The upper one is interrupted as the flow descends.
function lenticular(x,y,z,bend,roll,fine,shape,style){
  let water=0;
  for(let i=0;i<2;i++){
    const u=(x-.39*i-.116*z+.079)/(2.29-.908*i);
    const v=(z+.342*i+.216*sin(3.12*u-.45*i))/(1.513-.445*i);
    const plan=1-u*u-v*v*(.95+.31*u);
    if(plan<-.34)continue;
    const wake=ramp(-.389,.908,u);
    const spine=.381+.608*i+.05*bend-.065*u-.062*i*u*u;
    const dome=.263*plan-.041*plan*plan;
    const flow=outflow.waves(wrap(.056*u+.19),wrap(.27*v+.32),.47*i+.12);
    const fibre=outflow.waves(wrap(.033*u+.18),wrap(.85*v+.72),wrap(.44*y+.027*u));
    const offset=y-spine-dome-.013*flow-.011*roll-wake*(.126*flow+.171*fibre+.018*fine);
    const width=(.101-.049*i)*sqrt(max(0,plan))*(1-.39*u);
    const stripe=sin(69.*offset+2.3*v+2.61*flow-3.9*u);
    const film=min(plan*.17,width-abs(offset)+.013*stripe-.016*flow);
    const wet=ramp(-.016,.031,film);
    const wakeEdge=plan+.248*wake+.827*wake*fibre;
    const streamer=min(wakeEdge*.132,.016-abs(offset+.065+.232*wake*flow+.046*v));
    const shear=offset+.084+.026*v-.039*flow;
    const fringe=min((plan-.26-.47*wake*fibre)*.114,.015-abs(shear+.018*sin(6.7*u+fibre)));
    const ice=max(ramp(-.021,.014,streamer)*wake,.69*ramp(-.018,.011,fringe)*(1.-.78*i));
    const ribbon=.567+.334*bend+.187*flow+.138*fibre;
    const a=max(wet*(.941+.059*stripe),ice*.82);
    if(a>water){
      style.mass=wet>ice*.82?ribbon-.092*i-.388*wake+.184*stripe:.123+.14*flow;
      style.billows=.075;
      water=a;
    }
  }
  return water;
}

function billows(x,y,z,bend,roll,fine,shape,style){
  // Roll the upper boundary of a moist sheet in a row of finite vortices.
  // Advect backwards with a different age, radius and axis for each roll.
  const side=z+.143*sin(x*2.6)+.104*bend;
  const centre=.898+.064*sin(2.07*x+.84*side)+.138*bend;
  const v=(y-centre)*(1.55+.136*cos(3.4*x))+.065*roll;
  const q=(x+.144*side+.188*bend+.125*roll)*1.79+.232*sin(1.59*x)-.41*v;
  const id=floor((q+1)*.5),u=q-2*id;
  const r=sqrt(u*u+v*v);
  const age=4.93+1.31*sin(4*id)+1.16*side+1.27*bend;
  const angle=age*ramp(.896+.068*sin(id*4.77),.115,r);
  const height=u*sin(angle)+v*cos(angle);
  const sheet=-.202-height+.14*roll;
  const wisp=.025-abs(sheet+.127+.050*sin(9*side+4*q));
  const base=.38+.031*sin(1.98*q)+.128*bend+.076*roll;
  const root=y-base;
  const bed=.163+.043*sin(3.08*q)+.148*roll+.062*bend-root;
  const fringe=1-sq((x-.033)/2.78)-sq(side/.478)-.22*ramp(.69,1.1,v);
  const f=min(.321*fringe+.157*roll,root,union(max(sheet,wisp),bed,.116)+.112*roll+.181*fine);
  style.mass=.57+.32*bend-.24*v+.31*roll-.154*ramp(.05,-.08,sheet);
  style.billows=.31-.31*v+.23*roll;
  return ramp(-.074,.167,f);
}

function mammatus(x,y,z,bend,roll,fine,shape,style){
  // Pendants descend from a continuous spreading shelf. Crowding flattens
  // neighbouring tops while uneven fall lengths leave deep, open folds.
  const edge=1-sq(x/5.53)-sq(z/4.29);
  const X=(x+.57*bend+.12*z+.119*sin(1.28*z))*1.27,Z=(z+.145*roll+.182*sin(1.7*x))*1.18;
  let pendant=-10;
  for(let j=floor(Z)-1;j<=floor(Z)+1;j++)for(let i=floor(X)-1;i<=floor(X)+1;i++){
    const a=sin(i*31.22+j*91.44),b=cos(i*33.53+j*61.12);
    const down=.49+.224*a+.154*b+.313*edge;
    const u=X-i-.5-.32*a,v=Z-j-.5-.26*b;
    const dy=(y-1.39-.106*bend-.052*a)*.57/down;
    const drop=.55+.093*b+.051*a-sqrt(u*u+v*v+dy*dy);
    pendant=union(pendant,drop,.108);
  }
  const ceiling=y-1.49+.143*bend+.089*roll;
  const top=1.69+.48*edge+.24*bend+.078*roll;
  const mass=union(ceiling,pendant+.043*fine+.081*roll,.165);
  // Dilute the shelf between dense sinking cores so daylight can enter the folds.
  style.mass=.108+.069*edge+.105*roll+.461*ramp(1.63,.93,y);
  style.billows=.3+.65*ramp(1.63,.88,y)+.12*roll;
  return ramp(-.031,.18,min(top-y,edge*2.08+.056*roll,mass,edge*3.1+y-1.11));
}

// Voxels, then the natural box in kilometres, then the construction.
const recipes={
  congestus:[142,150,116,4.6,4.15,3.8,congestus],
  supercell:[192,124,120,19,10,11,supercell],
  lenticular:[112,88,84,5.6,1.86,3.9,lenticular],
  'kelvin-helmholtz':[192,64,60,6.1,1.55,1.7,billows],
  mammatus:[136,64,112,11.9,2.73,9.3,mammatus],
};

// Erosion may divide a narrow connection between the largest scale
// and its children. Start at the feeder and suppress lobes without a
// six-connected wet path to it, keeping a sub-threshold skin all around.
function connected(profile,w,h,d){
  const n=profile.length,plane=w*h;
  const marked=new Uint8Array(n),queue=new Int32Array(n);
  const seed=floor(w*.31)+w*(floor(h*.43)+h*floor(d*.448));
  let end=0;
  function take(i){
    if(marked[i]||!profile[i])return;
    marked[i]=1;
    if(profile[i]>76)queue[end++]=i;
  }
  take(seed);
  for(let i=0;i<end;i++){
    const p=queue[i];
    take(p-1);take(p+1);take(p-w);take(p+w);take(p-plane);take(p+plane);
  }
  if(end<n*.03)throw new Error('Empty updraft');
  for(let i=0;i<n;i++)if(!marked[i])profile[i]=0;
}

export function generateCloudForm(kind){
  const index=cloudFormKinds.indexOf(kind);
  if(index<0)throw new RangeError('Unknown cloud form: '+kind);
  const recipe=recipes[kind];
  const [w,h,d,W,H,D,field]=recipe;
  const shape=index===0?updrafts(recipe):index===1?stormWall(recipe):null;
  const bytes=new Uint8Array(8+w*h*d*10/8);
  bytes.set([65,87,70,2,index,w,h,d]);
  const profile=bytes.subarray(8,8+w*h*d);
  const material=bytes.subarray(8+profile.length*9/8);
  const largest=new Uint8Array(material.length);
  const style={mass:0,billows:0};
  const wind=lattice(5,1907+index),eddy=lattice(13,601+index),shred=lattice(31,411+index);
  let p=0;
  for(let k=0;k<d;k++)for(let j=0;j<h;j++)for(let i=0;i<w;i++,p++){
    const border=min(i,w-i-1,j,h-j-1,k,d-k-1);
    if(!border)continue;
    const u=(i+.5)/w,v=(j+.5)/h,t=(k+.5)/d;
    const b=wind.waves(u,v,t);
    const r=eddy.waves(wrap(u+.034*b),v,wrap(t-.047*b));
    const f=shred.cells(wrap(u+.023*r),wrap(v+.024*b),t)-.46;
    const rho=field((u-.5)*W,v*H,(t-.5)*D,b,r,f,shape,style);
    const a=profile[p]=Math.round(Math.round(31*clamp(rho)*ramp(0,3,border))*255/31);
    if(!a)continue;
    // Let the densest point of each brick choose its material. Keeping
    // both nibbles separate from the profile preserves thin ice sheets.
    const cell=(i>>1)+(w>>1)*((j>>1)+(h>>1)*(k>>1));
    if(a>largest[cell]){
      largest[cell]=a;
      material[cell]=Math.max(1,Math.round(15*clamp(style.mass)))+
        16*Math.round(15*clamp(style.billows));
    }
  }
  if(kind==='congestus')connected(profile,w,h,d);
  // Extend the *material*, never the water, by one block for filtering.
  // Interpolation against a zero material would turn the illuminated
  // side of every billow into low-density wisps, even in a calm updraft.
  const row=w/2,plane=row*h/2;
  for(let i=0;i<material.length;i++)if(!largest[i]){
    const x=i%row,y=floor(i/row)%(h/2),z=floor(i/plane);
    let best=4;
    for(let k=z? -1:0;k<=min(1,d/2-z-1);k++)for(let j=y? -1:0;j<=min(1,h/2-y-1);j++){
      for(let u=x? -1:0;u<=min(1,row-x-1);u++){
        const near=i+u+row*j+plane*k,r=k*k+j*j+u*u;
        if(largest[near]&&r<best){material[i]=material[near];best=r}
      }
    }
  }
  if(kind==='supercell'){
    // Band-limit the thin ice before erosion. Preserve sharp folds in
    // the updraft and the overshoot, which use the billowing material.
    const delta=new Uint8Array(profile.length);
    for(const stride of [1,w,w*h]){
      delta.set(profile);
      for(let z=1;z<d-1;z++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
        const i=x+w*(y+h*z);
        const cell=(x>>1)+(y>>1)*row+(z>>1)*plane;
        if(y<.56*h||material[cell]>=96)continue;
        const s=(2*delta[i]+delta[i-stride]+delta[i+stride])*.25;
        profile[i]=Math.round(Math.round(31*(s+ramp(.57,.94,x/w)*.60*(delta[i]-s))/255)*255/31);
      }
    }
  }
  bytes.set(signedBlocks(profile,w,h,d),8+profile.length);
  return bytes;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const folder=new URL('../src/clouds/forms/',import.meta.url);
  await mkdir(folder,{recursive:true});
  for(const kind of cloudFormKinds){
    const raw=generateCloudForm(kind),file=gzipSync(raw,{level:9});
    const part=new URL(kind+'.bin.'+process.pid+'.partial',folder);
    await writeFile(part,file,{flush:true});
    await rename(part,new URL(kind+'.bin',folder));
    console.log(kind,file.length,'bytes,',raw[5]*raw[6]*raw[7],'voxels');
  }
}
