import {Vector3} from 'three'
import {roomId,roomName} from './rooms.js'
import {visual} from './life.js'
import {distance} from './paths.js'
import {emblems} from './speech.js'
import {recall,remember} from './settings.js'
import {createDeck,contextFor} from './tales/deck.js'

const $=id=>document.getElementById(id)
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
const range=2.05
const settled=r=>!r.rest||(r.rest.mount>=1&&r.rest.goal==='sit'&&!r.rest.sleep)
const possible=(life,r)=>!!(life.show&&r!==life.current&&r.holder.visible&&r.model&&settled(r)&&settled(life.current)&&!r.drink?.sip&&!r.drink?.returning)
export function conversations(game,canvas,{release,hint,restore}){
 const {life}=game,deck=createDeck(recall('encounters.v1'),v=>remember('encounters.v1',v))
 const toggle=$('smallTalk')
 let enabled=recall('smallTalk',true)!==false
 const bubble=document.createElement('aside')
 bubble.id='npcLine';bubble.lang='zh-Hant-TW';bubble.hidden=true
 bubble.setAttribute('role','status')
 bubble.innerHTML='<div class="speaker"><svg viewBox="0 0 32 32" aria-hidden="true"></svg><b></b><i></i></div><div class="words"></div><span class="tail"></span>'
 canvas.after(bubble)
 const panel=document.createElement('dialog')
 panel.id='friendTalk';panel.lang='zh-Hant-TW'
 panel.setAttribute('aria-labelledby','talkWho');panel.setAttribute('aria-describedby','talkText')
 panel.innerHTML=`<div class="chatFrame">
 <button class="leave" title="離開對話 · Esc" aria-label="離開對話"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
 <div class="chatTop"><div class="cameo"><img alt="" draggable="false"><svg viewBox="0 0 32 32" aria-hidden="true"></svg></div>
 <div class="chatPage"><div class="chatRule"><strong id="talkWho"></strong><i></i><span lang="en"></span></div>
 <div id="talkText" aria-live="polite" aria-atomic="true"></div></div></div>
 <div class="answers"></div></div>`
 $('tour').append(panel)
 const answers=panel.querySelector('.answers')
 const heads=new WeakMap(),encounters=new WeakMap()
 const flag=document.body.classList,point=new Vector3()
 let seen=new Map()
 let owner,peer,last,live,expiry,until=0,free=0,scan=0,near=[],returnView
 const accepts=r=>{
   if(!possible(life,r)||!game.active)return false
   const a=visual(life.current),b=visual(r)
   return Math.abs(life.current.p.y-r.p.y)<.72&&roomId(life.current.p)===roomId(r.p)&&distance(a,b)<=range&&game.canHear(a,b)
 }
 const context=r=>contextFor(r.name,life.current.name,roomId(r.p),r.rest?'seat':r.drink?'cup':'idle',new Date(),!!r.drink)
 function dismiss(){
   clearTimeout(expiry)
   if(live){live.helloUntil=0;live.visitor=null}
   live=null;bubble.hidden=true
   bubble.querySelector('.words').textContent=''
 }
 toggle.setAttribute('aria-checked',String(enabled))
 toggle.onclick=()=>{
   enabled=!enabled
   remember('smallTalk',enabled)
   toggle.setAttribute('aria-checked',String(enabled))
   if(!enabled)dismiss()
 }
 function end(){
   if(!peer)return
   const a=owner,b=peer
   peer=owner=null
   a.partner=b.partner=null
   a.talkHeight=0
   if(a===life.current&&returnView)game.endConversation(returnView)
   returnView=null
   b.wait=Math.max(2.3,b.wait)
   flag.remove('inTalk')
   if(panel.open)panel.close()
   answers.replaceChildren()
   const now=performance.now()
   free=now+6100;scan=0
   seen.set(b,{inside:true,greet:now+60000,think:now+12000})
   restore()
 }
 const measure=()=>{if(owner)owner.talkHeight=panel.offsetHeight}
 const observer=new ResizeObserver(measure)
 observer.observe(panel)
 function display(node,focus=true){
   $('talkText').textContent=node.say
   answers.replaceChildren()
   const done=!node.choices
   answers.classList.toggle('farewell',done)
   const actions=done?[{text:'再聊聊',act:()=>display(deck.story(context(peer)))},{text:'待會見',act:end}]:node.choices
   actions.forEach(({text,next,act},i)=>{
     const btn=document.createElement('button')
     const key=document.createElement('kbd'),label=document.createElement('span')
     key.textContent=i+1;key.setAttribute('aria-hidden','true');label.textContent=text
     btn.append(key,label)
     btn.onclick=()=>{if(peer&&btn.isConnected)(act||(()=>display(next)))()}
     answers.append(btn)
   })
   panel.scrollTop=0
   if(focus)(done?answers.lastChild:answers.firstChild).focus({preventScroll:true})
 }
 function start(r){
   if(peer||!accepts(r))return
   const card=deck.story(context(r))
   release();hint()
   // The greeting yields to the dialogue. helloAt still finishes its blink.
   dismiss()
   owner=life.current;peer=r
   owner.partner=r;r.partner=owner
   owner.model.gestures.stop();r.model.gestures.stop();r.emote=''
   game.turn(false)
   returnView=game.beginConversation()
   panel.dataset.friend=r.name
   panel.querySelector('img').src=$('friends').querySelector('[data-character="'+r.name+'"] img').src
   panel.querySelector('.cameo svg').innerHTML=emblems[r.name]
   $('talkWho').textContent=r.name
   panel.querySelector('.chatRule span').textContent=roomName(roomId(r.p))
   display(card,false)
   flag.add('inTalk')
   panel.showModal()
   answers.firstChild.focus({preventScroll:true});measure()
 }
 panel.querySelector('.leave').onclick=end
 panel.oncancel=e=>{e.preventDefault();end()}
 panel.onclose=()=>{if(!panel.open)end()}
 panel.onkeydown=e=>{
   e.stopPropagation()
   if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return
   const buttons=[...answers.children],index=buttons.indexOf(document.activeElement)
   if(e.repeat&&['Enter',' ','e','E','1','2','3'].includes(e.key)){e.preventDefault();return}
   if(e.key==='Escape'){e.preventDefault();end()}
   else if(/^[123]$/.test(e.key)){
     e.preventDefault();buttons[Number(e.key)-1]?.click()
   }else if(e.code==='KeyE'){
     e.preventDefault();if(index>=0)buttons[index].click()
   }else if(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.key)){
     e.preventDefault();buttons[(index+(e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length].focus()
   }
 }
 function line(r,kind,now){
   const value=deck[kind](context(r))
   live=r
   if(kind==='greet'){
     r.helloAt=now;r.helloUntil=now+3000;r.visitor=life.current
     r.model.gestures.stop();r.emote=''
   }
   const duration=kind==='greet'?3000:clamp(1900+Array.from(value).length*132,4400,7300)
   until=now+duration
   free=until+(kind==='greet'?2200:13200)
   bubble.dataset.friend=r.name
   bubble.dataset.kind=kind
   bubble.querySelector('.speaker b').textContent=r.name
   bubble.querySelector('svg').innerHTML=emblems[r.name]
   bubble.querySelector('.words').textContent=value
   bubble.hidden=false
   expiry=setTimeout(dismiss,duration)
 }
 function project(r,camera){
   const body=r.model.body
   if(!heads.has(body))heads.set(body,body.getObjectByName('Head'))
   const head=heads.get(body)
   if(!head)return false
   point.setFromMatrixPosition(head.matrixWorld)
   point.y+=.56
   point.project(camera)
   return point.z>-1&&point.z<1&&Math.abs(point.x)<1&&Math.abs(point.y)<1.05
 }
 let cameraView
 function track(camera){
   cameraView=camera
   if(!live)return
   if(!possible(life,live)||performance.now()>=until||!project(live,camera)){
     dismiss();return
   }
   const x=(point.x+1)*innerWidth*.5,y=(1-point.y)*innerHeight*.5
   const w=bubble.offsetWidth,h=bubble.offsetHeight
   let top=y-h-22
   if(Math.abs(x-innerWidth*.5)<w*.5+innerHeight*.12)top=Math.min(top,innerHeight*.29-h-15)
   const side=top<76&&Math.max(innerWidth-x,x)>w+100
   const left=clamp(side?(x>innerWidth/2?x-w-104:x+104):x-w/2,10,innerWidth-w-10)
   bubble.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(clamp(top,side?68:9,innerHeight-h-72))+'px,0)'
   bubble.style.setProperty('--tip',clamp(x-left,24,w-24)+'px')
 }
 function clear(){
   end();dismiss();near=[];scan=0
 }
 window.addEventListener('pagehide',clear)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()})
 canvas.addEventListener('webglcontextlost',clear)
 function update(){
   const now=performance.now(),a=life.current
   if(last!==a){
     clear();last=a
     if(!encounters.has(a))encounters.set(a,new Map())
     seen=encounters.get(a)
     for(const s of seen.values())s.inside=false
     free=now+300
   }
   if(peer){
     if(now>=scan){scan=now+110;if(!accepts(peer))end()}
     return
   }
   if(!game.active||!life.show||!settled(a)){if(live||near.length)clear();return}
   if(now<scan)return
   scan=now+110
   const here=visual(a)
   near=life.everyone.filter(accepts).map(r=>({actor:r,d:distance(here,visual(r))})).sort((u,v)=>u.d-v.d)
   const muted=!enabled||document.body.matches('.picking,.quiet,.choosing')||!$('loading').hidden||
    !!document.querySelector('dialog[open]:not(.floating)')||!$('speechBubble').hidden||document.activeElement?.closest('#speech,#study')
   if(live&&(muted||!near.some(x=>x.actor===live)))dismiss()
   for(const [r,s] of seen){
     if(!possible(life,r)||distance(here,visual(r))>range+.55||roomId(r.p)!==roomId(a.p))s.inside=false
   }
   if(muted||live||now<free||!cameraView)return
   for(const {actor:r} of near){
     if(!project(r,cameraView))continue
     const s=seen.get(r)||{inside:false,greet:0,think:0}
     seen.set(r,s)
     if(!s.inside&&now>=s.greet){
       s.inside=true;s.greet=now+55000;s.think=now+8900+Math.random()*4200
       line(r,'greet',now);break
     }
     if(!s.inside){s.inside=true;s.think=Math.max(s.think,now+8000)}
     if(now>=s.think&&r.motion<.06&&!r.emote&&!r.model.gestures.current){
       s.think=now+26000+Math.random()*18000
       line(r,'think',now);break
     }
   }
 }
 return {update,track,start,get open(){return !!peer},actions(){
   return near.filter(({actor})=>possible(life,actor)).map(({actor})=>({key:'talk-'+actor.name,kind:'talk',text:'與 '+actor.name+' 聊天',item:visual(actor),actor}))
 }}
}
