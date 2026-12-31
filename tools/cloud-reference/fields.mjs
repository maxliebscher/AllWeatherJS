// Export our own runtime fields and the shared analytic estimator. No
// renderer, browser, reference implementation or external dataset needed.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {parseArgs} from 'node:util';
import {Vector3} from 'three';
import {studies} from '../../examples/cloud-scene.js';
import {formDetail,tileWidth} from '../../src/clouds/form-detail.js';
import {formField} from '../../src/clouds/form-field.js';
import {formOptics} from '../../src/clouds/form-optics.js';
import {formLights,formExtinction} from '../../src/clouds/form-light-grid.js';
import {cloudFormKinds,prepareCloudForm,placements,formSupport} from '../../src/clouds/forms.js';

const {positionals,values}=parseArgs({allowPositionals:true,options:{'check-scale':{type:'string'}}});
const check=values['check-scale']!==undefined;
const scale=check?Number(values['check-scale']):1;
if(!Number.isFinite(scale)||scale<=0)throw new RangeError('Expected a positive box scale');
const root=positionals[0]??'test-results/cloud-reference'+(check?'/scaled-'+scale:'');
await mkdir(root,{recursive:true});
const store=(file,data)=>writeFile(join(root,file),data);
const radians=Math.PI/180;
function light(split,degrees,azimuth){
  const e=degrees*radians,a=azimuth*radians;
  return {split,degrees,azimuth,dir:[Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a)]};
}
// Probe other physical sizes at new elevations and azimuths. Keep these
// directions entirely out of the training recipe and primary comparison.
const angles=check?[
  light('test',3,71),light('test',26,164),light('test',48,315),light('test',86,20)
]:[
  light('test',8,237),light('test',31,112),light('test',69,349),
  light('test',16,203), // Also test the narrow sunward lobe in projection.
  ...Array.from({length:24},(_,i)=>light('train',Math.asin((i+.5)/24*1.12-.12)/radians,
    (17+i*137.508)%360))
];
const all=[];
await store('noise.raw',formDetail());
await store('analytic.glsl',formField(1)+formOptics);
for(const [id,kind] of cloudFormKinds.entries()){
  const volume=await prepareCloudForm(kind,{load:readFile});
  const size=studies[kind].size.map(m=>m*scale);
  const [item]=placements([{volume,position:new Vector3(),size:new Vector3(...size)}]);
  const support=formSupport(volume);
  const lights=formLights([item]);
  const map=[support.width,support.height,support.depth,0];
  const uniforms={
    formTurn0:item.turn.toArray(),formCentre0:[0,0,0,1],formScale0:item.scale.toArray(),
    formGrain0:item.grain.toArray(),formCells0:item.cells.toArray(),
    formMap0:map,formAtlas:map.map(v=>v?1/v:0)
  };
  const {yaw,rise,zoom=1,altitude,aim=0}=studies[kind];
  all.push({kind,size,uniforms,yaw,rise,zoom,altitude,aim});
  await store(kind+'.profile',volume.data);
  await store(kind+'.support',support.data);
  for(const [a,angle] of angles.entries()){
    lights.advance(new Vector3(...angle.dir),true);
    await store(kind+'-'+a+'.light',lights.texture.image.data);
  }
  lights.texture.dispose();
  console.log(id,kind,size.join(' x '),'m,',angles.length,'lights');
}
await store('scene.json',JSON.stringify({angles,forms:all,tileWidth,formExtinction},null,2));
