import {studyWindow} from './study-window.js'
import {conversations} from './talk.js'
import {speechBar} from './speech.js'
import {Vector3} from 'three'
import {drapes} from './model.js'
import {lamps,roomName,roomId,changeFixture,setFixtures} from './rooms.js'
import {books,readingView,distance} from './paths.js'
import {visual} from './life.js'
const $=s=>document.getElementById(s)
const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'
const glyph={
 talk:icon('M20 11a8 8 0 0 1-8 8 10 10 0 0 1-3-.5L4 21l.9-5A8 8 0 1 1 20 11ZM8 11h.3m3.5 0h.3m3.5 0h.3'),
 lamp:icon('M5 14 8 4h8l3 10H5Zm7 0v6m-4 0h8m1-6v3'),
 curtain:icon('M2 3h20M4 4v16h5l-2-8c3-3 3-6 3-8m10 0v16h-5l2-8c-3-3-3-6-3-8M4 12h3m10 0h3'),
 sit:icon('M6 12V6c0-3 12-3 12 0v6M6 21v-4h12v4M5 10a2 2 0 0 0-2 2v3q0 2 2 2h14q2 0 2-2v-3a2 2 0 1 0-4 0v1H7v-1q0-2-2-2'),
 drink:icon('M4 7h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6ZM17 8h2a3 3 0 0 1 0 6h-2M2 21h17M8 4V2M13 4V2'),
 book:icon('M12 6C9 4 5 4 2 5v13c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v13'),
 sleep:icon('M3 19V5m0 10h18v4M6 11h5m1 0V8h6a3 3 0 0 1 3 3v4M5 15v-4'),
 stand:icon('M4 11l8-8 8 8m-8-8v18'),
 more:icon('M4 12h.5m7.25 0h.5m7.25 0h.5')
}
function dialog(id,label){
 const el=document.createElement('dialog')
 el.id=id;el.setAttribute('aria-label',label)
 $('tour').append(el)
 return el
}
export function interactive(game,pose,{release,visit,redraw,hint}){
 const {life,glasses}=game
 const prompt=document.createElement('div')
 prompt.id='interact';prompt.hidden=true
 prompt.setAttribute('aria-label','Nearby actions');prompt.setAttribute('role','group')
 $('tour').append(prompt)
 const menu=dialog('nearby','Nearby objects')
 const book=dialog('study','Study book')
 const close=icon('M6 6l12 12M6 18 18 6')
 const home=$('world')
 const restore=()=>{release();redraw();home.focus({preventScroll:true})}
 const reader=studyWindow(book,release,restore)
 const speech=speechBar(life,home,release,hint)
 const jump=document.createElement('section')
 jump.id='studySpots';jump.innerHTML='<b>'+glyph.book+' Study spots</b><span>Every book opens the full collection</span><div></div>'
 $('help').before(jump)
 for(const spot of books){
   const btn=document.createElement('button')
   btn.dataset.studySpot=spot.room;btn.textContent=roomName(spot.room)
   btn.onclick=()=>{
     visit(spot,readingView(spot))
   }
   jump.lastElementChild.append(btn)
 }
 const panel=document.createElement('section')
 panel.id='domestic'
 $('preferencesTitle').after(panel)
 panel.innerHTML=`<div class="room-label">WHOLE MANSION</div>
 <div class="controls-row" id="allLights"></div>
 <button id="showBooks" class="slider" role="switch"><span>Show study books<small>Display the six study spots and their shortcuts</small></span><i></i></button>
 <div class="room-label">CURRENT ROOM</div><h4 id="roomTitle"></h4>
 <div class="controls-row" id="lights"></div><div class="controls-row" id="drapery"></div>
 <details id="fixtureDetails"><summary>Individual controls</summary><div></div></details>
 <h4>Friends</h4>
 <button id="company" class="slider" role="switch"><span>Show the other friends</span><i></i></button>
 <button id="wander" class="slider" role="switch"><span>Autonomous behaviour<small>Walk, rest and perform on their own</small></span><i></i></button>
 <button id="smallTalk" class="slider" role="switch"><span>Greetings &amp; thoughts<small>Friends speak as you pass. You can always talk with E or a tap.</small></span><i></i></button>
 <h4>Picture quality</h4>`
 const chats=conversations(game,home,{release,hint,restore})
 function track(camera){speech(camera);chats.track(camera)}
 const toast=document.createElement('div')
 toast.id='bookToast';toast.hidden=true;toast.setAttribute('role','status');$('tour').append(toast)
 let hideToast
 function syncBooks(){
   jump.hidden=!life.showBooks
   $('showBooks').setAttribute('aria-checked',String(life.showBooks))
 }
 function toggleBooks(enabled){
   life.showBooks=enabled
   syncBooks();update();redraw()
   clearTimeout(hideToast);toast.hidden=true
 }
 syncBooks()
 $('showBooks').onclick=()=>toggleBooks(!life.showBooks)
 function hideBooks(){
   toggleBooks(false)
   toast.textContent='Books hidden · Restore in Settings'
   toast.hidden=false;hideToast=setTimeout(()=>toast.hidden=true,3600)
   restore()
 }
 function setting(id){
   const b=$(id)
   const on=id==='wander'?life.roaming:life.show
   b.setAttribute('aria-checked',String(on))
   b.disabled=id==='wander'&&!life.show
   $('smallTalk').disabled=!life.show
   b.onclick=()=>{life.toggle(id,!on);setting('company');setting('wander');redraw()}
 }
 function renderRoom(){
   const room=roomId(pose)
   $('roomTitle').textContent=roomName(room)
   const all=lamps.filter(l=>l.room===room)
   const curtains=drapes.filter(d=>d.room===room)
   const details=$('fixtureDetails').lastElementChild
   details.replaceChildren()
   const sync=[]
   const refresh=()=>sync.forEach(fn=>fn())
   function row(list,id,title,symbol,yes,no,individual=true){
     const host=$(id)
     host.hidden=!list.length
     if(!list.length)return
     host.innerHTML='<b>'+symbol+title+'</b>'
     const on=o=>o.kind==='lamp'?o.on:!o.closed
     for(const value of [true,false]){
       const b=document.createElement('button')
       b.textContent=value?yes:no;b.dataset.set=id+'-'+(value?'on':'off')
       sync.push(()=>{
         const matching=list.filter(o=>on(o)===value).length
         b.setAttribute('aria-pressed',matching===list.length?'true':matching?'mixed':'false')
       })
       b.onclick=()=>{setFixtures(list,value);refresh();redraw()}
       host.append(b)
     }
     if(individual)for(const o of list){
       const b=document.createElement('button')
       b.dataset.fixture=o.id;b.title=o.title
       b.innerHTML=symbol+'<span>'+o.title+'</span><i></i>'
       b.onclick=()=>{changeFixture(o);refresh();redraw()}
       sync.push(()=>{
         b.setAttribute('aria-pressed',String(on(o)))
         b.lastElementChild.textContent=on(o)?yes:no
       })
       details.append(b)
     }
   }
   row(lamps,'allLights','All lights',glyph.lamp,'On','Off',false)
   row(curtains,'drapery','Curtains',glyph.curtain,'Open','Close')
   row(all,'lights','Room lights',glyph.lamp,'On','Off')
   refresh()
   $('fixtureDetails').open=false
   setting('company');setting('wander')
   $('options').scrollTop=0
 }
 let choices=[],signature='',drinking=[]
 function find(){
   const a=life.current
   const here=a.rest?{...visual(a),y:pose.y}:pose
   const possibilities=life.choices(pose)
   const held=a.drink
   const allow=!a.rest||a.rest.goal==='sit'&&a.rest.mount===1
   drinking=allow&&!held?glasses.nearby(here,roomId(pose)):[]
   if(held&&!held.returning){
     const name=held.drink,wait=held.sip>0||held.t<.75||held.refill>0
     const priority={kind:'drink',key:'sip',text:wait?'Holding '+name:held.amount?'Sip · '+name:'Refill · '+name,disabled:wait}
     possibilities.unshift(priority)
     possibilities.push({kind:'drink',key:'return',text:'Return '+held.item.type.toLowerCase()})
     if(a.rest?.seat.bed)return possibilities.filter(c=>c.kind!=='sleep')
   }
   if(drinking.length){
     const o=drinking[0]
     const d={kind:'drink',key:'take',item:o,text:drinking.length>1?'Choose a drink':'Pick up '+o.type.toLowerCase()}
     if(!a.rest&&(distance(o,here)<1.15||!possibilities.length)&&possibilities[0]?.kind!=='book')possibilities.unshift(d)
     else possibilities.splice(1,0,d)
   }
   if(life.showBooks&&!a.rest&&allow&&!possibilities.some(c=>c.kind==='book')){
     const near=books.find(o=>roomId(pose)===o.room&&distance(o,pose)<1.7&&Math.abs(o.y-pose.y)<.6)
     if(near)possibilities.unshift({kind:'book',key:near.id,item:near,text:'Open study book'})
   }
   const which=possibilities.findIndex(c=>c.kind==='book')
   if(which>=0){
     // Reserve space beside the book for its dismiss action. Other actions
     // remain accessible through More or Q, including while holding a cup.
     if(!held&&which>0)possibilities.unshift(...possibilities.splice(which,1))
     const item=possibilities.find(c=>c.kind==='book')
     if(reader.floating)item.text='Resume study'
   }
   return possibilities
 }
 function allActions(){
   const list=find()
   const near=chats.actions()
   if(near.length){
     // Talk remains available even beside a chair, a cup or a book.
     // Preserve life-cycle actions such as getting up in the same menu.
     list.splice(0,0,near.shift())
     list.push(...near)
   }
   return list
 }
 function openMenu(cups){
   release()
   menu.innerHTML='<button aria-label="Close" class="close">'+close+'</button><h3>'+(cups?'Choose a drink':'Nearby')+'</h3><p>'+roomName(roomId(pose))+'</p><div></div>'
   menu.querySelector('button').onclick=()=>menu.close()
   const grid=menu.lastElementChild
   const list=cups?drinking.map(o=>({kind:'drink',key:o.id,item:o,text:o.type+' '+o.index})):choices
   for(const a of list){
     const b=document.createElement('button')
     b.disabled=!!a.disabled
     b.dataset.choice=a.key
     b.innerHTML=(glyph[a.kind]||glyph.sit)+'<span>'+a.text+'</span>'
     if(cups){
       const d=a.item
       const place=d.room==='bar'&&d.x>17?(d.flip?'Hanging rack':'Shelf'):d.room==='bar'&&d.x>14?'Counter':d.room==='cards'&&d.z< -6?'Tray':'Table'
       b.lastElementChild.innerHTML+='<small>'+place+' · '+(d.type==='Teacup'?'Tea':d.type==='Tumbler'?'Apple juice':'Grape juice')+'</small>'
     }
     b.onclick=()=>{menu.close();perform(a)}
     grid.append(b)
   }
   menu.showModal();menu.scrollTop=0
 }
 function perform(a){
   if(!a||a.disabled)return
   const actor=life.current,item=a.item
   release();hint()
   if(a.kind==='talk'){chats.start(a.actor);return}
   if(a.key==='more'){openMenu(false);return}
   if(a.key==='stand')life.stand()
   else if(a.key==='sleep'){life.sleep();game.focusBed()}
   else if(a.kind==='book'){if(life.showBooks)reader.open()}
   else if(a.kind==='lamp'||a.kind==='curtain')changeFixture(item)
   else if(a.kind==='drink'){
     if(a.key==='take'&&drinking.length>1){openMenu(true);return}
     if(item){glasses.take(actor,item);pose.pitch=Math.min(pose.pitch,-.16)}
     else glasses.act(actor,a.key)
   }
   else if(life.sit(item))game.focusSeat(item)
   if(!book.open||reader.floating&&a.kind!=='book')home.focus({preventScroll:true})
   redraw()
 }
 function update(){
   chats.update();choices=game.active&&!chats.open?allActions():[]
   const id=choices.map(c=>c.key+c.text+!!c.disabled).join('|')
   if(id===signature)return
   signature=id
   prompt.replaceChildren();prompt.hidden=!id
   document.body.classList.toggle('hasAction',!!id)
   const limit=choices[0]?.kind==='book'?1:2
   for(const [i,c] of choices.slice(0,limit).entries()){
     const b=document.createElement('button')
     b.dataset.use=c.key;b.disabled=!!c.disabled
     b.innerHTML=(i?'':'<kbd>E</kbd>')+(glyph[c.kind]||glyph.sit)+'<span>'+c.text+'</span>'
     b.onclick=()=>perform(c)
     prompt.append(b)
     if(c.kind==='book'){
       const hide=document.createElement('button')
       hide.id='hideBooks';hide.title='Hide all study books. Restore in Settings.'
       hide.innerHTML=icon('M2 12q10-15 20 0-10 15-20 0ZM3 3l18 18M10 10a3 3 0 0 0 4 4')+'<span>Hide books</span>'
       hide.onclick=hideBooks
       prompt.append(hide)
     }
   }
   if(choices.length>limit){
     const b=document.createElement('button');b.id='moreActions';b.title='All nearby actions (Q)'
     b.setAttribute('aria-label','More actions');b.innerHTML=glyph.more
     b.onclick=()=>openMenu(false)
     prompt.append(b)
   }
 }
 // Resolve a deliberate tap in screen space. The same proximity, room and
 // ownership checks apply as for E and Q. Dragging continues to orbit.
 function tap(e,camera){
   if(!game.active||reader.modal||menu.open||document.body.matches('.choosing,.quiet,.picking'))return
   update()
   const {left,top,width,height}=home.getBoundingClientRect()
   const v=new Vector3(),pad=e.pointerType==='touch'?24:13
   let best,score=1
   const test=(item,a,y,size)=>{
     v.set(item.x,y,item.z).project(camera)
     if(v.z< -1||v.z>1)return
     const d=Math.hypot((v.x+1)*width*.5+left-e.clientX,(1-v.y)*height*.5+top-e.clientY)
     const radius=pad+size*height/(2*Math.tan(camera.fov*Math.PI/360)*Math.max(.4,camera.position.distanceTo(item)))
     const k=d/radius
     if(k<score){best=a;score=k}
   }
   for(const o of drinking)test(o,{key:o.id,kind:'drink',item:o},o.y+(o.flip?-.1:.075),.073)
   if(!best)for(const a of choices){
     const o=a.item
     if(!o)continue
     if(a.kind==='talk'){
       test(o,a,o.y+.66,.31)
       test(o,a,o.y+1.07,.35)
     }
     else if(a.kind==='book')test(o,a,o.y+.97,.30)
     else if(o.top)test(o,a,o.top+.08,.38)
     else if(a.kind==='lamp')test(o,a,o.y,.17)
   }
   if(best)perform(best)
 }
 return {tap,track,update,renderRoom,get talking(){return chats.open},get modal(){return menu.open||reader.modal},use(more){
   update()
   if(!choices.length)return
   if(more&&choices.length>1)openMenu(false)
   else perform(choices[0])
 }}
}
