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
  Object.assign(view,{yaw:spec.yaw,rise:spec.rise,zoom:spec.zoom??1,flight:0,shadow:false,bank:kind==='landscape'||kind==='front'});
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
