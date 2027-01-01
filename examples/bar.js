// The one bar and the input rules of the storm examples: drag looks around,
// a click starts the event again, only the button and the space key stop it.
export const pages=[
  ['tornado','Tornado','A funnel reaches down and crosses the plain.'],
  ['directed-strikes','Lightning','Two strikes hit a stone court.'],
  ['cloud-forms','Cloud forms','Fly through clouds of your own.']
]
const reach={yaw:.3,up:.16,down:.07},rest=3

// A small turn of the directed camera that glides back once left alone.
export function lookAround(){
  let yaw=0,pitch=0,goalYaw=0,goalPitch=0,idle=0
  const clamp=(v,low,high)=>Math.max(low,Math.min(high,v))
  return {
    get yaw(){return yaw},
    get pitch(){return pitch},
    get moving(){return Boolean(goalYaw||goalPitch||yaw||pitch)},
    // Fractions of the picture's width and height.
    drag(x,y){
      goalYaw=clamp(goalYaw+x*.9,-reach.yaw,reach.yaw)
      goalPitch=clamp(goalPitch+y*.5,-reach.down,reach.up)
      idle=0
    },
    update(dt){
      idle+=dt
      if(idle>rest)goalYaw=goalPitch=0
      const share=1-Math.exp(-7*dt)
      yaw+=(goalYaw-yaw)*share;pitch+=(goalPitch-pitch)*share
      if(!goalYaw&&!goalPitch&&Math.abs(yaw)+Math.abs(pitch)<1e-4)yaw=pitch=0
    },
    apply(camera){
      if(!yaw&&!pitch)return
      camera.rotation.reorder('YXZ')
      camera.rotation.y+=yaw
      camera.rotation.x+=pitch
      camera.updateMatrixWorld()
    }
  }
}

// The frame that follows from the clock. Rebasing after a stop means no time
// is caught up and the picture goes on from where it was.
export function transport(fps,frames){
  let began=null,frame=0
  return {
    get frame(){return frame},
    set(value){frame=value;began=null},
    hold(){began=null},
    at(now){
      began??=now-frame*1000/fps
      return frame=Math.floor((now-began)*fps/1000)%frames
    }
  }
}

const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'
const css=`
html,body{margin:0;height:100%;overflow:hidden;background:#05070b;color:#ece6da;font:14px/1.35 system-ui,sans-serif}
body{display:grid;grid-template-rows:minmax(0,1fr) auto}
main{position:relative;min-height:0}
main canvas{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain;touch-action:none;cursor:grab}
main canvas:active{cursor:grabbing}
#hint{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);margin:0;padding:7px 14px;border-radius:999px;background:#131c2be0;white-space:nowrap;pointer-events:none}
footer{display:grid;grid-template-columns:44px 44px minmax(0,1fr) auto;align-items:center;gap:6px;padding:8px 12px max(8px,env(safe-area-inset-bottom));background:#131c2b;touch-action:pan-y}
footer [hidden],#hint[hidden]{display:none}
h1{margin:0;padding-left:6px;font:400 clamp(20px,3vw,30px)/1.15 Georgia,serif}
p{margin:0}
footer p{padding-left:6px;color:#b9bfc9;font-size:13px}
.tools{display:flex;gap:6px}
footer :is(button,a){display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid #ece6da55;border-radius:50%;background:none;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}
footer :is(button,a):focus-visible,input:focus-visible{outline:3px solid #f2ae6c;outline-offset:2px}
footer #next,footer [aria-pressed=true],footer [aria-expanded=true]{background:#f2ae6c;border-color:#f2ae6c;color:#131c2b}
footer svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#tray{grid-column:1/-1;display:flex;align-items:center;gap:12px}
#tray input{flex:1;accent-color:#f2ae6c}
#tray output{min-width:56px;font-variant-numeric:tabular-nums}
@media(max-width:420px){footer{padding-inline:6px;gap:4px;grid-template-columns:40px 40px minmax(0,1fr) auto}footer :is(button,a){width:40px;height:40px}footer p{font-size:12px}.tools{gap:4px}#code{display:none!important}}
`

// show(seconds) draws one picture. start is where a click begins again,
// poster the frame that waits when the page must not play by itself.
export function bar({page,canvas,show,fps,frames,look,start=0,poster=0,auto=true,hintText}){
  const at=pages.findIndex(([name])=>name===page)
  const [,title,line]=pages[at]
  const style=document.createElement('style');style.textContent=css;document.head.append(style)
  const main=document.createElement('main'),footer=document.createElement('footer')
  main.append(canvas)
  main.insertAdjacentHTML('beforeend','<p id="hint"></p>')
  footer.innerHTML=`<button id="prev" aria-label="Previous scene">${icon('m15 5-7 7 7 7')}</button>
<button id="next" aria-label="Next scene">${icon('m9 5 7 7-7 7')}</button>
<div><h1></h1><p></p></div>
<div class="tools"><button id="play" aria-label="Pause" title="Pause (space)">${icon('M8 5v14M16 5v14')}</button>
<button id="more" aria-label="Frame slider" aria-expanded="false" title="Frame slider">${icon('M3 7h4m6 0h8M3 17h10m6 0h2M10 4v6m6 4v6')}</button>
<a id="code" href="https://github.com/maxliebscher/AllWeatherJS" aria-label="Source code on GitHub" target="_blank" rel="noopener">${icon('m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16')}</a></div>
<div id="tray" hidden><input type="range" min="0" max="${frames-1}" value="0" aria-label="Frame"><output></output></div>`
  document.body.append(main,footer)
  const $=selector=>document.querySelector(selector)
  $('h1').textContent=title;$('footer p').textContent=line
  const slider=$('input'),output=$('output'),button=$('#play'),hint=$('#hint')
  const clock=transport(fps,frames)
  let playing=false,request=0,shown=-1,last=null

  function draw(frame){
    slider.value=shown=frame
    output.textContent=(frame/fps).toFixed(2)+' s'
    show(frame/fps)
  }
  function tick(now){
    request=0
    const dt=last===null?0:Math.min(.1,(now-last)/1000)
    last=now
    const turning=look.moving
    look.update(dt)
    const frame=playing?clock.at(now):clock.frame
    if(frame!==shown||turning)draw(frame)
    wake()
  }
  function wake(){
    if(!request&&!document.hidden&&(playing||look.moving))request=requestAnimationFrame(tick)
    if(!request)last=null
  }
  function setPlaying(value){
    playing=value
    clock.hold()
    button.innerHTML=icon(value?'M8 5v14M16 5v14':'m8 5 11 7-11 7z')
    button.setAttribute('aria-label',value?'Pause':'Play')
    button.title=(value?'Pause':'Play')+' (space)'
    wake()
  }
  function again(){
    clock.set(start);shown=-1
    setPlaying(true)
  }
  function go(step){location.assign('./'+pages[(at+step+pages.length)%pages.length][0]+'.html')}
  function unhint(){hint.hidden=true}
  hint.textContent=hintText
  setTimeout(unhint,6000)
  addEventListener('pointerdown',unhint,{capture:true,once:true})
  addEventListener('keydown',unhint,{capture:true,once:true})

  let drag=null
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false}
  }
  canvas.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
    drag.moved=true
    look.drag((e.clientX-drag.lastX)/canvas.clientWidth,(e.clientY-drag.lastY)/canvas.clientHeight)
    drag.lastX=e.clientX;drag.lastY=e.clientY
    wake()
  }
  canvas.onpointercancel=()=>{drag=null}
  canvas.onpointerup=e=>{
    if(e.pointerId!==drag?.id)return
    const {moved}=drag
    drag=null
    if(!moved)again()
  }
  button.onclick=()=>setPlaying(!playing)
  $('#prev').onclick=()=>go(-1)
  $('#next').onclick=()=>go(1)
  $('#more').onclick=()=>{
    const open=$('#tray').hidden
    $('#tray').hidden=!open
    $('#more').setAttribute('aria-expanded',String(open))
  }
  slider.oninput=()=>{
    setPlaying(false)
    clock.set(+slider.value)
    draw(clock.frame)
  }
  // A clicked button keeps no focus, so that space still means pause.
  footer.addEventListener('click',e=>{if(e.detail)e.target.closest('button')?.blur()})
  addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.target.matches?.('input'))return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(!e.repeat)go(e.key==='ArrowLeft'?-1:1)}
    else if(e.key===' '&&!e.target.matches?.('button:focus-visible,a:focus-visible')){
      e.preventDefault()
      if(!e.repeat)setPlaying(!playing)
    }
  })
  let stroke=null
  footer.addEventListener('pointerdown',e=>{
    stroke=e.isPrimary&&e.pointerType!=='mouse'&&!e.target.closest('#tray')?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
  })
  footer.addEventListener('pointercancel',()=>{stroke=null})
  footer.addEventListener('pointerup',e=>{
    if(e.pointerId!==stroke?.id)return
    const dx=e.clientX-stroke.x,dy=e.clientY-stroke.y
    stroke=null
    if(Math.abs(dx)>44&&Math.abs(dx)>1.35*Math.abs(dy))go(dx<0?1:-1)
  })
  document.addEventListener('visibilitychange',()=>{
    if(request)cancelAnimationFrame(request)
    request=0;last=null
    clock.hold()
    wake()
  })

  const query=new URLSearchParams(location.search)
  // Captures ask for one picture. Less motion means waiting for a request.
  const still=query.has('frame')||query.has('film')
  clock.set(Number(query.get('frame')??0))
  const play=auto&&!still&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  if(!play&&!still)clock.set(poster)
  draw(clock.frame)
  setPlaying(play)
  return draw
}
