// Shared by the controls and the renderer. The UI can boot without
// parsing Three.js, even while the worker is preparing its first frame.
import {sunPosition} from '../src/weather/solar.js';

export const studies={
  congestus:{title:'Cumulus congestus',size:[4600,4150,3800],altitude:2710,yaw:-.19,rise:.345,zoom:.955,aim:-.076,core:-.169,afternoon:[16.37,-1],
    detail:'Updrafts build a cauliflower crown above a common condensation level.'},
  supercell:{title:'Supercell anvil',size:[19000,10000,11000],altitude:5330,yaw:-.18,rise:.245,core:-.145,zoom:.89,aim:-.03,afternoon:[16.6,20],
    detail:'A tilted updraft spreads into a high ice fan with an overshooting top.'},
  lenticular:{title:'Lenticular',size:[5600,1860,3900],altitude:3450,yaw:.182,rise:.132,zoom:.82,aim:-.04,afternoon:[17.71,-18],
    detail:'Two thin lenses condense on a mountain wave and unravel downwind.'},
  'kelvin-helmholtz':{title:'Kelvin–Helmholtz',size:[6100,1550,1700],altitude:2260,yaw:-.146,rise:.228,zoom:.84,aim:-.042,
    detail:'Wind shear rolls a narrow ribbon of cloud into a row of breaking waves.'},
  mammatus:{title:'Mammatus',size:[11900,2730,9300],yaw:-.53,rise:.394,altitude:3670,zoom:.578,aim:-.111,afternoon:[18.43,-57],
    detail:'Pockets of sinking air hang beneath a turbulent canopy.'},
  landscape:{title:'Across the range',size:[4600,4150,3800],altitude:2710,yaw:0,rise:.17,zoom:1,aim:0,afternoon:[16.55,10],
    detail:'Sunlit towers rise above the foothills. A distant storm spreads ice across the valley.'},
  front:{title:'Storm front',size:[4000,1000,4000],altitude:800,yaw:0,rise:.25,zoom:1,aim:0,afternoon:[17.6,57],
    detail:'A shelf cloud rolls over the valley ahead of the rain.'}
};

// Pitch in radians. Zoom scales the lens on the two free-look views and
// the orbit radius on the other five. Keep each preset inside its range.
const limits={
  congestus:         {rise:[-.09,.4],zoom:[.53,1.65]},
  supercell:         {rise:[-.13,.35],zoom:[.57,1.45]},
  lenticular:        {rise:[-.12,.35],zoom:[.46,1.36]},
  'kelvin-helmholtz':{rise:[-.12,.35],zoom:[.5,1.4]},
  mammatus:          {rise:[-.055,.43],zoom:[.4,1.12]},
  landscape:         {rise:[-.035,.37],zoom:[.7,1.5]},
  front:             {rise:[-.14,.44],zoom:[.66,1.25]}
};

// The orbit stops 150 m above the valley. Share the actual geometric
// limit with input so zooming out never builds up invisible pitch.
export function orbitFrame(kind,aspect,zoom){
  const {size:[width,height,depth],altitude}=studies[kind];
  const t=Math.max(0,Math.min(1,(aspect-.55)/(1.48-.55)));
  const narrow=t*t*(3-2*t),fov=67-28*narrow;
  const frame=Math.max(height/.82,width/(aspect*(.91-.19*narrow)));
  const distance=zoom*(frame/(2*Math.tan(fov*Math.PI/360))+.13*depth);
  return {narrow,fov,distance,ceiling:Math.asin(Math.min(1,(altitude-150)/distance))};
}

// Travel at full speed until the last fifth, then brake to zero. Integrate
// from the current position so event frequency doesn't change the result
// and reversing after an overshoot moves away from the limit immediately.
function move(value,delta,low,high){
  if(!delta)return value;
  const end=delta<0?low:high,room=Math.abs(end-value),band=.2*(high-low);
  const travel=Math.abs(delta),free=Math.max(0,room-band);
  if(travel<=free)return value+delta;
  const left=Math.sqrt(Math.min(room,band))-(travel-free)/(2*Math.sqrt(band));
  return end-Math.sign(delta)*Math.max(0,left)**2;
}

export function navigate(view,kind,yaw,rise,zoom,aspect){
  const range=limits[kind];
  if(!yaw&&!rise&&!zoom)return;
  view.manualAim=true;
  view.yaw+=yaw;
  if(zoom){
    const [near,far]=range.zoom;
    view.zoom=Math.exp(move(Math.log(view.zoom),zoom,Math.log(near),Math.log(far)));
  }
  const [low,high]=range.rise;
  // Zooming a free lens also narrows the available sky above the horizon.
  const lens=kind==='front'||kind==='landscape'&&!view.shadow;
  const top=lens?high*Math.min(1,view.zoom):Math.min(high,orbitFrame(kind,aspect,view.zoom).ceiling);
  view.rise=move(Math.min(top,view.rise),rise,low,top);
}

// A manual adjustment can start anywhere on the slider. The flight adds
// its own elevation and bank after the orbit has been computed. Ease the
// resulting angle into the visible field only when the viewer takes over.
export function viewTilt(view,tilt,fov){
  if(!view.manualAim)return tilt;
  const half=fov*Math.PI/360;
  const knee=(tilt<0?.45:.84)*half;
  const extra=Math.abs(tilt)-knee;
  if(extra<=0)return tilt;
  return Math.sign(tilt)*(knee+extra/(1+extra/(.1*half)));
}

// One key each: a place, a time of day and the weather that suits them.
export const moments={
  sunrise:{detail:'The first light reaches the tops while the valley is still dark.',kind:'landscape',hour:5.05,north:-70,flight:0,rise:.24},
  midday:{detail:'High sun, hard white crowns and deep shade beneath them.',kind:'landscape',hour:12.4,north:10,flight:.06},
  close:{detail:'Close to the wall of a growing tower.',kind:'congestus',hour:16.37,north:-1,flight:.3,bank:true},
  inside:{detail:'Through a tower: open rooms, bright walls and passing shreds.',kind:'congestus',hour:17.3,north:150,flight:.6825,bank:true,cruise:[.6825,.6895]},
  above:{detail:'Level with the anvil of a distant thunderstorm, above the lower clouds.',kind:'landscape',hour:16.55,north:10,flight:1},
  dusk:{detail:'The sun is at the horizon. Only the highest ice still catches it.',kind:'landscape',hour:18.98,north:10,flight:1},
  storm:{detail:'A shelf cloud rolls in ahead of the rain. Contains flashes.',kind:'front',hour:17.6,north:57,flight:0,wind:true}
};

export function resetView(view,kind){
  const spec=studies[kind];
  Object.assign(view,{yaw:spec.yaw,rise:spec.rise,zoom:spec.zoom??1,manualAim:false,flight:0,shadow:false,bank:kind==='landscape'||kind==='front'});
}

export function lightView(view,kind,preset){
  const [afternoon,north]=studies[kind].afternoon??[17.3,-36];
  const hour={afternoon,noon:12,side:kind==='mammatus'?18.65:18.25,back:17.95}[preset];
  if(!Number.isFinite(hour))throw new RangeError('Unknown light preset');
  view.hour=hour;
  view.north=preset==='afternoon'?north:-119;
  if(preset==='back'||preset==='side'){
    const sun=sunPosition(view.hour,200,38);
    const offsets={congestus:.222,supercell:-.112,lenticular:.125,'kelvin-helmholtz':.094,mammatus:.16};
    const angle=preset==='back'?offsets[kind]??.22:Math.PI*(kind==='mammatus'?.607:.552);
    view.north=(Math.atan2(-sun.x,-sun.z)-view.yaw-angle)*180/Math.PI;
  }
}
