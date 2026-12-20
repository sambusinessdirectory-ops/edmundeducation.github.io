import {Vector3} from 'three'

// Only the currently displayed line exists. Never bridge speech into student
// sessions, request payloads, saved settings, URLs, analytics or form history.
export const emblems={
 Eddy:'<path d="M16 2l3.9 9.1L30 12l-7.6 6.8L25 29l-9-5.3L7 29l2.6-10.2L2 12l10-1z"/><path d="M16 10v9m-4-5h8" class="inlay"/>',
 Phoebe:'<path d="M16 10C6-4 2 9 9 13-5 14 3 28 12 21c-5 13 13 13 8 0 9 7 17-7 3-8 7-4 3-17-7-3Z"/><circle cx="16" cy="16" r="4" class="inlay"/>',
 Noir:'<path d="M16 1 27 14 16 31 5 14Z"/><path class="inlay" d="M16 3l5 11-5 15-5-15zM6 14h20"/><path d="M3 3v5M1 5h5m22 18v6m-3-3h6"/>',
 Celeste:'<path d="M19 3a12 12 0 1 0 10 17A12 12 0 0 1 19 3Z"/><path d="M24 4q0 6-5 6 5 0 5 6 0-6 5-6-5 0-5-6Z"/><circle cx="14" cy="14" r="1"/>',
 Elsie:'<path d="M13 13Q0 0 2 14t12 3L7 28l6-2 3-8 4 8 6 2-8-11q13 9 12-3T19 13Z"/><circle cx="16" cy="15" r="4" class="inlay"/>'
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
export function speechBar(life,canvas,release,hint){
 const places=document.getElementById('places'),footer=places.parentElement
 const bar=document.createElement('div')
 bar.id='speech'
 bar.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 18H5q-3 0-3-3V7q0-3 3-3h14q3 0 3 3v8q0 3-3 3h-5l-6 4zM7 10h10M7 13h6"/></svg>
 <input type="text" aria-label="Speak for ten seconds. Only you see this." maxlength="120" enterkeyhint="send" placeholder="Say something…" autocomplete="off" autocapitalize="sentences" spellcheck="false" data-private data-1p-ignore data-lpignore="true">
 <button aria-label="Speak" title="Speak for 10 seconds · Only you can see this"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l19 9-19 9 3-9Z M6 12h15"/></svg></button>`
 places.after(bar)
 const input=bar.querySelector('input'),send=bar.querySelector('button')
 const bubble=document.createElement('div')
 bubble.id='speechBubble';bubble.hidden=true
 bubble.setAttribute('role','status');bubble.setAttribute('aria-live','polite')
 bubble.innerHTML='<div class="speaker"><svg viewBox="0 0 32 32" aria-hidden="true"></svg><b></b><i></i></div><div class="words" dir="auto"></div><span class="tail"></span>'
 canvas.after(bubble)
 const words=bubble.querySelector('.words')
 let who,head,expiry,until
 const pos=new Vector3()
 function wipe(){
   who=null;head=null;clearTimeout(expiry);bubble.hidden=true
   words.textContent=''
 }
 function leave(){
   input.value='';canvas.focus({preventScroll:true})
 }
 function say(){
   const line=input.value.trim()
   if(!line)return leave()
   wipe();release();hint()
   // Restart the fade if a new line replaces one still visible.
   void bubble.offsetHeight
   who=life.current
   head=who.model.body.getObjectByName('Head')
   bubble.dataset.friend=who.name
   bubble.querySelector('svg').innerHTML=emblems[who.name]||emblems.Eddy
   bubble.querySelector('b').textContent=who.name
   words.textContent=line
   until=performance.now()+10000
   expiry=setTimeout(wipe,10000)
   leave()
 }
 function track(camera){
   if(!who)return
   if(who!==life.current||performance.now()>=until||!who.holder.visible){wipe();return}
   if(!head)return
   pos.setFromMatrixPosition(head.matrixWorld)
   pos.y+=who.rest?.sleep>.5?.32:.49
   pos.project(camera)
   if(pos.z< -1||pos.z>1||Math.abs(pos.x)>1.07||pos.y< -1.1){bubble.hidden=true;return}
   bubble.hidden=false
   const w=innerWidth,h=innerHeight,bw=bubble.offsetWidth,bh=bubble.offsetHeight
   const x=(pos.x+1)*w*.5,y=(1-pos.y)*h*.5
   // At portrait zoom move to the clear side of the face if space allows.
   const side=y<bh+72&&Math.max(w-x,x)>bw+152
   const left=clamp(!side?x-bw/2:x>w/2?x-bw-116:x+116,10,w-bw-10)
   const top=clamp(y-bh-17,Math.min(78,Math.max(9,h-bh-94)),h-bh-22)
   bubble.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(top)+'px,0)'
   bubble.style.setProperty('--tip',clamp(x-left,24,bw-24)+'px')
 }
 const size=()=>{
   const r=places.getBoundingClientRect()
   if(!r.width)return
   bar.style.width=r.width+'px';bar.style.height=r.height+'px'
   const room=footer.clientWidth-document.getElementById('utilities').offsetWidth-24
   footer.classList.toggle('stacked',room<2*r.width)
 }
 let scheduled=false
 const watch=new ResizeObserver(()=>{
   if(!scheduled)requestAnimationFrame(()=>{scheduled=false;size()})
   scheduled=true
 })
 watch.observe(places);watch.observe(footer)
 size()
 function keyboard(){
   const v=window.visualViewport
   bar.style.setProperty('--lift',v&&document.activeElement===input?
     Math.max(0,innerHeight-v.height-v.offsetTop)+'px':'0px')
 }
 window.visualViewport?.addEventListener('resize',keyboard)
 window.visualViewport?.addEventListener('scroll',keyboard)
 input.onfocus=()=>{release();hint();keyboard()}
 input.onkeydown=e=>{
   e.stopPropagation()
   if(e.isComposing||e.keyCode===229)return
   if(e.key==='Enter'){e.preventDefault();if(!e.repeat)say()}
   if(e.key==='Escape'){e.preventDefault();leave()}
 }
 bar.onfocusout=()=>queueMicrotask(keyboard)
 // WebKit can blur an input before dispatching the tap on its send button.
 // Clear only on leaving the bar, never between pointerdown and that click.
 document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))input.value=''},true)
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))input.value=''})
 send.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()}
 send.onclick=say
 const clear=()=>{wipe();input.value=''}
 window.addEventListener('pagehide',clear)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()})
 return track
}
