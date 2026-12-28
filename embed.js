// RingTwice — A two-drag Cal.com button.
// Place this script in the page body. Set data-cal to your Cal.com event URL.
(() => {
const script=document.currentScript
const destination=new URL(script.dataset.cal || 'https://cal.com/')
if(destination.origin!=='https://cal.com'||destination.username||destination.password){
 throw new Error('Use a full https://cal.com/ booking link.')
}
const host=document.createElement('div')
const width=Math.min(620,Math.max(280,Number(script.dataset.width)||460))
host.style.cssText='display:block;width:100%;max-width:'+width+'px'
if(script.hasAttribute('data-demo'))host.setAttribute('data-demo','')
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box}
main{
 width:100%;container-type:inline-size;
 margin:0;position:relative;user-select:none
}
#case{
 position:relative;display:flex;align-items:center;
 padding:4.7cqw 6.4cqw;gap:5.2cqw;border-radius:4cqw;
 background:linear-gradient(177deg,#ffffff20,transparent 19%,#24000022 80%,#17000166),radial-gradient(ellipse at 32% 0%,#ac3730,#811919 60%,#601010);
 box-shadow:inset 0 2px 2px #ffb99899,inset 0 -3px 3px #210005aa,
 inset 0 0 0 1px #450b0b,0 2px #450709,0 5px #460607,0 8px 2px #260204,0 23px 34px -6px #0d0000bd;
 transition:filter .18s
}
#case:before,#case:after{content:'';position:absolute;pointer-events:none}
#case:before{inset:1.65cqw;border-radius:2.55cqw;border:1px solid #e6b272bb;box-shadow:0 1px 1px #370606,inset 0 1px #40030080}
#case:after{inset:0;border-radius:inherit;clip-path:inset(0 round 4cqw);filter:url(#grain);opacity:.09;mix-blend-mode:soft-light}
.screw{position:absolute;width:1.7cqw;aspect-ratio:1;border-radius:50%;background:linear-gradient(45deg,#6d4220,#fbe0a2 39%,#40220d 43% 54%,#f6ce85 59%,#8d6035);box-shadow:0 1px 2px #240000,0 -1px #ffe4aeaa;pointer-events:none}
.screw:nth-child(1){top:3.3cqw;left:3.3cqw}
.screw:nth-child(2){top:3.3cqw;right:3.3cqw;transform:rotate(75deg)}
.screw:nth-child(3){bottom:3.3cqw;left:3.3cqw;transform:rotate(65deg)}
.screw:nth-child(4){bottom:3.3cqw;right:3.3cqw;transform:rotate(-17deg)}
#copy{flex:1;text-align:left;white-space:nowrap;text-shadow:0 2px 2px #430003}
#toggle{display:flex;align-items:center;gap:3.3cqw;padding:0;font:italic 8.6cqw/1.12 Georgia,serif;letter-spacing:-.4cqw;color:#ffebc6;text-shadow:inherit}
#toggle:before{content:'';position:absolute;inset:0;border-radius:4cqw}
#toggle:focus-visible{outline:none}
#toggle:focus-visible:before{outline:3px solid #ffebb9;outline-offset:5px}
#toggle svg{width:7.5cqw;transition:transform .2s}
#case:has(#toggle:hover){filter:brightness(1.08)}
#case:has(#toggle:hover) #toggle svg{transform:translateX(.9cqw)}
#hint{margin:2.1cqw 0 0 .5cqw;display:flex;align-items:center;gap:1.7cqw;
 font:500 2.1cqw/1.3 Arial,sans-serif;letter-spacing:.28cqw;text-transform:uppercase;color:#f6cc96}
#hint svg{width:3.1cqw}
#count{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
@container (max-width:440px){
 #hint{font-size:2.75cqw;letter-spacing:.23cqw}
 #hint svg{width:4cqw}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
#phone{width:27cqw;flex:none;z-index:1;cursor:pointer;touch-action:none;aspect-ratio:1;position:relative;container-type:inline-size;user-select:none;border-radius:50%;box-shadow:0 0 0 .65cqw #320d05,0 0 0 .9cqw #d38259,0 1cqw 1.2cqw #230001cc}
#wheel,.metal,.metal:after,#hub,.number{position:absolute;border-radius:50%}
#wheel,.metal,.metal:after{inset:0}
.metal{overflow:hidden;background:repeating-radial-gradient(circle,#fff3c418 0 .35px,#20160622 .6px 1px,transparent 1.4px 2px),conic-gradient(from 12deg,#80603e,#ebd4a1 12%,#957449 22%,#533b25 33%,#b4925f 44%,#6b4f34 55%,#c6a677 66%,#7c603f 78%,#ebd1a0 90%,#80603e);box-shadow:inset 0 0 0 .4cqw #49321e,inset 0 0 0 .75cqw #efdaa6,inset 0 0 1cqw 1cqw #372010,inset 0 0 0 1.8cqw #fbe3b259}
.metal:after{content:'';filter:url(#grain);opacity:.36;mix-blend-mode:overlay}
button{cursor:pointer;color:inherit;background:none;border:none}
.number{width:14.6%;height:14.6%;transform:translate(-50%,-50%);touch-action:none;cursor:grab;padding:0;font:500 9.5cqw/1 Arial;color:#29180f;background:linear-gradient(135deg,#ffefcd,#dbc59f);box-shadow:inset .6cqw 1cqw 1.6cqw #361905be,inset 0 .45cqw .2cqw #22120b,0 0 0 .48cqw #392413,0 .18cqw .3cqw .89cqw #ffe9ba,0 0 .25cqw 1.18cqw #544028}
.number:hover,.number:focus-visible{background:#fff1cb}
.number:active{cursor:grabbing;color:#a02e1d}
#hub{inset:26%;display:grid;place-content:center;justify-items:center;color:#441b13;background:radial-gradient(at 35% 30%,#fff2d4,#e3cba4);box-shadow:inset 0 1cqw 2cqw #4f260d87,0 0 0 .52cqw #4b301b,0 0 0 1cqw #dec391,0 0 0 1.48cqw #6b492b,0 0 0 2.2cqw #a78654,0 -.25cqw .2cqw 2.6cqw #fff0c9,0 0 .4cqw 3.5cqw #211207,0 0 0 4cqw #503520,0 .25cqw .25cqw 4.35cqw #f5d9a8}
#hub:before{content:'';position:absolute;inset:6%;border:1px solid #79482775;border-radius:50%}
#hub svg{width:25cqw;margin:2cqw 0 3cqw}
#hub div{display:flex}
i{display:inline-block;border-radius:50%;width:4cqw;height:4cqw;margin:0 2cqw;background:#441e13;box-shadow:0 0 0 .4cqw #b28b53,inset 0 .5cqw .6cqw #160802,0 .6cqw .4cqw #fff5d5}
i.on{background:#ff5e30;box-shadow:0 0 0 .4cqw #925d2d,0 0 2cqw #ff5216,inset 0 .4cqw .5cqw #ffca74}
#stop{position:absolute;inset:0;width:100%;pointer-events:none;filter:drop-shadow(-4px 6px 4px #180f08aa)}
#sound{position:absolute;right:20px;top:18px;border:1px solid #ecc99255;border-radius:50%;width:40px;height:40px;display:grid;place-items:center}
#sound{display:none}
:host([data-demo]) #sound{display:grid;position:fixed}
:host{display:block;color:#f7e2bd;text-align:center;line-height:normal}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="grain"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/></filter></svg>
<button type="button" id="sound" aria-label="Dial sound" aria-pressed="true"><svg width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path id="waves" d="M16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button>
<main>
<div id="case">
<span class="screw"></span><span class="screw"></span><span class="screw"></span><span class="screw"></span>
<div id="phone" role="group" aria-label="Rotary dial" aria-describedby="hint">
<div id="wheel"><div class="metal"></div></div>
<div id="hub"><svg viewBox="0 0 100 48" fill="currentColor"><path d="M3 23Q4 6 35 4Q85 0 96 20L99 30Q99 35 94 36L77 39Q71 40 70 35L67 22Q50 16 33 22L30 35Q29 40 23 39L6 36Q1 35 1 30Z"/></svg>
<div><i></i><i></i></div></div>
<svg id="stop" viewBox="0 0 500 500"><defs><linearGradient id="brass" x2="1" y2=".25"><stop stop-color="#4d321e"/><stop offset=".34" stop-color="#bda071"/><stop offset=".49" stop-color="#ffedbc"/><stop offset=".59" stop-color="#ab8752"/><stop offset=".92" stop-color="#604225"/><stop offset="1" stop-color="#e6c389"/></linearGradient></defs><path d="M316 399Q313 392 320 389L332 383Q338 381 342 387Q369 427 397 452Q364 477 330 488Q331 443 316 399Z" stroke="#f3d8a4" stroke-width="2" fill="url(#brass)"/></svg>
</div>
<div id="copy">
<button type="button" id="toggle" aria-describedby="hint">Ring to Book
<svg viewBox="0 0 40 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 14H37M25 2l12 12-12 12"/></svg></button>
<section aria-live="polite">
<div id="hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M21 10a9 9 0 1 0-1 6M21 4v6h-6"/></svg><span>Drag twice to dial</span></div>
<small id="count">0 OF 2 DIALED</small>
</section></div>
</div>
</main>
`
script.before(host)
const $=selector=>root.querySelector(selector), wheel=$('#wheel')
let steps=0, drag, busy=false, ctx, enabled=script.dataset.sound!=="off"
const motionReduced=matchMedia('(prefers-reduced-motion: reduce)')
let shake, highlight
function updateHint(){
 $('#hint span').textContent=steps===2?'Opening Cal.com…':steps===1?'Dial once more':'Drag twice to dial'
}
function remind(){
 if(drag||steps===2)return
 $('#hint span').textContent='Drag twice to dial'
 shake?.cancel()
 highlight?.cancel()
 if(!motionReduced.matches){
  shake=$('main').animate([0,-4,4,-3,3,-1,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:270})
  navigator.vibrate?.(30)
 }
 highlight=$('#hint').animate([
  {color:'#fff8de',textShadow:'0 0 8px #ffbe69'},
  {color:'#f6cc96',textShadow:'0 2px 2px #430003'}
 ],{delay:motionReduced.matches?0:240,duration:700,easing:'ease-out'})
}
$('#toggle').onclick=remind
$('#phone').onclick=e=>{if(!e.target.closest('.number'))remind()}
$('#sound').onclick=e=>{
 enabled=!enabled
 e.currentTarget.setAttribute('aria-pressed',enabled)
 $('#waves').setAttribute('d',enabled?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')
}
function tick(freq=760){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=freq;o.type='triangle';g.gain.value=.09
 g.gain.exponentialRampToValueAtTime(.0001,t+.045)
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+.05)
}
function rotate(a){wheel.style.transform='rotate('+a+'deg)'}
function finish(ok){
 drag=null;busy=true
 const ms=motionReduced.matches?0:320
 wheel.style.transition='transform '+ms+'ms cubic-bezier(.2,.72,.3,1.08)'
 rotate(0)
 if(ok){
 root.querySelectorAll('i')[steps++].className='on'
 tick(1050)
 updateHint()
 $('#count').textContent=steps+' OF 2 DIALED'
 }
 setTimeout(()=>{
 wheel.style.transition='none';busy=false
 if(steps===2){
  steps=0
  root.querySelectorAll('i').forEach(light=>light.classList.remove('on'))
  $('#count').textContent='0 OF 2 DIALED'
  updateHint()
  window.location.assign(destination.href)
 }
 },ms)
}
for(let n=1;n<=10;n++){
 const b=document.createElement('button'),a=(-30-(n-1)*26.5)*Math.PI/180
 b.type='button';b.className='number';b.textContent=n%10
 b.style.left=50+39.8*Math.cos(a)+'%';b.style.top=50+39.8*Math.sin(a)+'%'
 wheel.append(b)
 b.onpointerdown=e=>{
 if(busy||drag||steps===2||e.button!==0)return
 shake?.cancel()
 highlight?.cancel()
 const r=wheel.getBoundingClientRect()
 const angle=p=>Math.atan2(p.clientY-r.top-r.height/2,p.clientX-r.left-r.width/2)*180/Math.PI
 drag={id:e.pointerId,angle,last:angle(e),turn:0,max:77+(n-1)*26.5}
 b.setPointerCapture(e.pointerId);tick(420)
 }
 b.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const d=drag,v=d.angle(e),old=d.turn
 d.turn=Math.min(d.max,Math.max(0,old+((v-d.last+540)%360)-180));d.last=v
 if(Math.floor(old/12)!==Math.floor(d.turn/12))tick()
 rotate(d.turn)
 }
 b.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if(drag.turn===0){
   drag=null
   remind()
  }else finish(drag.turn>=16)
 }
 b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)finish(false)}
 b.onclick=e=>{if(!e.detail&&!busy&&!drag&&steps<2){rotate(32);wheel.getBoundingClientRect();finish(true)}}
}
})()
