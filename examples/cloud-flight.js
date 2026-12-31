import {MathUtils} from 'three';
import {formSunLoss} from '../src/clouds/forms.js';

// The 20 s landscape cut has 1200 samples including both endpoints.
export function towerGrowth(flight){
  // The occupied volume is beyond the right frustum plane by 750;
  // sunlight throws the shadow still further right. Restore the original
  // group for the tail, including when seeking straight into that shot.
  return flight>=750/1199?0:MathUtils.smoothstep(flight,500/1199,590/1199);
}

// Local voxel coordinates in the landscape's 142 x 150 x 116 congestus.
// Start each head inside the parent and carry the smaller boils with it.
export function flightTower(tower,t){
  if(!t)return tower;
  const source=tower.volume;
  const {width:w,height:h,depth:d}=source;
  const data=source.data.slice(),distance=source.distance.slice(),material=source.material.slice();
  // Restart the same spiral jitter for random access, independent of tile order.
  let seed=741;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  function head(x,y,z,r,level=2){
    // Sub-voxel buds gain density gradually rather than popping in.
    const mass=MathUtils.smoothstep(r,0,1);
    const lo=a=>Math.max(0,Math.floor(a-r-2)),hi=(a,n)=>Math.min(n,Math.ceil(a+r+2));
    for(let k=lo(z);k<hi(z,d);k++)for(let j=lo(y);j<hi(y,h);j++)for(let i=lo(x);i<hi(x,w);i++){
      const at=i+w*(j+h*k);
      const gap=Math.sqrt((i+.5-x)**2+(j+.5-y)**2+(k+.5-z)**2)-r;
      data[at]=Math.max(data[at],Math.round(255*mass*MathUtils.smoothstep(-gap,-1.4,2.3)));
    }
    // Signed traversal distances are stored in quarter voxels at half resolution.
    // Bound the two generations of smaller boils even beyond their local
    // stamping region. Each can extend by at most .54 * .51 parent radii.
    const overhang=level===2?.42*r:0;
    const margin=level===2?40+overhang:6;
    const start=a=>Math.max(0,Math.floor((a-r-margin)/2));
    const end=(a,n)=>Math.min(n/2,Math.ceil((a+r+margin)/2));
    for(let k=start(z);k<end(z,d);k++)for(let j=start(y);j<end(y,h);j++)for(let i=start(x);i<end(x,w);i++){
      const at=i+w/2*(j+h/2*k);
      const gap=Math.sqrt((2*i+1-x)**2+(2*j+1-y)**2+(2*k+1-z)**2)-r;
      const safe=gap-1.5-overhang*MathUtils.smoothstep(gap,4,6);
      distance[at]=Math.min(distance[at],Math.floor(110+4*safe));
      if(gap<4){
        // The two nibbles encode roundness and water content separately.
        const fill=Math.round(15*mass*(1-MathUtils.smoothstep(gap,2,4)));
        material[at]=(Math.max(material[at]>>4,fill)<<4)|Math.max(material[at]&15,fill);
      }
    }
    if(!level)return;
    for(let i=0;i<13;i++){
      const a=i*2.4+random()*.6,b=1.03-(i+random())*.15,c=Math.sqrt(Math.max(0,1-b*b));
      const radius=r*(.27+.24*random()),offset=r-.46*radius;
      head(x+Math.cos(a)*c*offset,y+b*offset,z+Math.sin(a)*c*offset,radius,level-1);
    }
  }
  // Two unequal lobes across the cleft, then a higher ledge. The smaller
  // near-side shoulders interrupt the horizontal seams between them.
  head(29-5*t,68+3*t,42-5*t,7.4*t);
  head(24-6*t,65+4*t,43-5*t,4.2*t);
  head(28-7*t,91+4*t,40-6*t,8*t);
  head(27-6*t,77+4*t,44-7*t,6.7*t);
  head(21-6*t,73+5*t,52-6*t,5.2*t);
  head(20-4*t,90+6*t,61-4*t,5*t);
  head(19-5*t,66+4*t,54-4*t,5.6*t);
  head(17-6*t,81+4*t,58-8*t,5.5*t);
  head(25-9*t,87+3*t,45-6*t,5*t);
  head(21-6*t,76+t,45-5*t,4.6*t);
  head(24-7*t,83+2*t,42-8*t,5*t);
  head(20-3*t,62+3*t,42-3*t,4.6*t);
  // Let the longer reaches thicken before moving out of the parent;
  // otherwise their tips appear as detached beads during the fade.
  const reach=t*t;
  // Carry a diagonal spur across the shaded side of the upper shelf.
  head(15-2*t,80+t,55+3*t,3.1*t);
  head(16-6*reach,79-2*t,55,3.4*t);
  head(17-9*reach,77-3*t,52-t,2.5*t);
  // Fan the lower shelves out towards the valley.
  head(21-9*reach,66+5*t,42-4*t,5.5*t);
  head(20-7*reach,65-4*t,41-6*t,6.9*t);
  head(20-8*reach,60-8*t,39-5*t,7.1*t);
  head(20-9*reach,66-7*t,46+2*t,5.1*t);
  head(20-7*reach,57-11*t,46-4*t,8*t);
  head(25-12*reach,51-14*t,39-6*t,8.6*t);
  head(19-7*reach,56-2*t,46+8*reach,5*t);
  // Stagger the foreground ridges. The last two overlap the small
  // exposed tip deep in the lower cleft, also when viewed obliquely.
  head(17-2*t,68+6*t,57+5*t,3.6*t);
  head(16-4*t,68+3*t,56+2*t,2.6*t);
  head(19-5*t,66-5*t,53-t,3.4*t);
  head(19-5*t,60-3*t,57+2*t,3.7*t);
  // The camera also sees the return of the fold before it draws level.
  head(20-3*t,72+2*t,72+4*t,3.7*t);
  head(17-3*t,73-2*t,70+2*t,2.5*t);
  // At the onset, feather the support of still sub-voxel buds too.
  if(t<.08){
    const weight=MathUtils.smoothstep(t,0,.08);
    for(let i=0;i<distance.length;i++){
      distance[i]=Math.round(MathUtils.lerp(source.distance[i],distance[i],weight));
    }
  }
  // Retain extinction and detail rather than thinning the whole cloud.
  // Ease down the solar return in sheltered folds, not the blue sky fill.
  const volume={...source,data,distance,material};
  return {...tower,volume,density:tower.density+.9*t,[formSunLoss]:.61*t};
}
