import {Vector3} from 'three'
import {drapes} from './model.js'
import {lamps,roomName,roomId,changeFixture,setFixtures} from './rooms.js'
import {books,readingView,distance} from './paths.js'
import {visual} from './life.js'
const $=s=>document.getElementById(s)
const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'
const glyph={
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
 book.innerHTML='<button class="book-exit" aria-label="Return to mansion">'+close+'</button>'
 const home=$('world')
 const restore=()=>{release();redraw();home.focus({preventScroll:true})}
 function openBook(){
   if(book.open)return
   release()
   if(location.protocol==='file:'){
     window.open('https://edmundeducation.com/eddys-mansion/study.html','_blank','noopener,noreferrer')
     return
   }
   const frame=document.createElement('iframe')
   frame.title='Edmund study book'
   frame.src='/eddys-mansion/study.html'
   frame.allow='microphone \'self\'; fullscreen \'self\''
   book.append(frame);book.showModal()
 }
 book.querySelector('button').onclick=()=>book.close()
 book.onclose=()=>{book.querySelector('iframe')?.remove();restore()}
 window.addEventListener('message',e=>{
   if(book.open&&e.source===book.querySelector('iframe')?.contentWindow&&e.origin===location.origin&&e.data==='mansion:close-book')book.close()
 })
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
 panel.innerHTML=`<div class="room-label">CURRENT ROOM</div><h4 id="roomTitle"></h4>
 <div class="controls-row" id="lights"></div><div class="controls-row" id="drapery"></div>
 <details id="fixtureDetails"><summary>Individual controls</summary><div></div></details>
 <h4>Friends</h4>
 <button id="company" class="slider" role="switch"><span>Show the other friends</span><i></i></button>
 <button id="wander" class="slider" role="switch"><span>Autonomous behaviour<small>Walk, rest and perform on their own</small></span><i></i></button>
 <h4>Picture quality</h4>`
 function setting(id){
   const b=$(id)
   const on=id==='wander'?life.roaming:life.show
   b.setAttribute('aria-checked',String(on))
   b.disabled=id==='wander'&&!life.show
   b.onclick=()=>{life.toggle(id,!on);setting('company');setting('wander');redraw()}
 }
 function renderRoom(){
   const room=roomId(pose)
   $('roomTitle').textContent=roomName(room)
   const all=lamps.filter(l=>l.room===room)
   const curtains=drapes.filter(d=>d.room===room)
   const details=$('fixtureDetails').lastElementChild
   details.replaceChildren()
   function row(list,id,title,symbol,yes,no){
     const host=$(id)
     host.hidden=!list.length
     if(!list.length)return
     host.innerHTML='<b>'+symbol+title+'</b>'
     const on=o=>o.kind==='lamp'?o.on:!o.closed
     for(const value of [true,false]){
       const b=document.createElement('button')
       b.textContent=value?yes:no;b.dataset.set=id+'-'+(value?'on':'off')
       b.setAttribute('aria-pressed',String(list.every(o=>on(o)===value)))
       b.onclick=()=>{setFixtures(list,value);refresh();redraw()}
       host.append(b)
     }
     for(const o of list){
       const b=document.createElement('button')
       b.dataset.fixture=o.id;b.title=o.title
       b.innerHTML=symbol+'<span>'+o.title+'</span><i></i>'
       b.onclick=()=>{changeFixture(o);refresh();redraw()}
       details.append(b)
     }
     function refresh(){
       for(const b of host.querySelectorAll('button'))b.setAttribute('aria-pressed',String(list.every(o=>on(o)===b.dataset.set.endsWith('-on'))))
       list.forEach(o=>{
         const b=details.querySelector('[data-fixture="'+o.id+'"]')
         b.setAttribute('aria-pressed',String(on(o)))
         b.lastElementChild.textContent=on(o)?yes:no
       })
     }
     refresh()
   }
   row(curtains,'drapery','Curtains',glyph.curtain,'Open','Close')
   row(all,'lights','All lights',glyph.lamp,'On','Off')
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
   if(!a.rest&&allow&&!possibilities.some(c=>c.kind==='book')){
     const near=books.find(o=>roomId(pose)===o.room&&distance(o,pose)<1.7&&Math.abs(o.y-pose.y)<.6)
     if(near)possibilities.unshift({kind:'book',key:near.id,item:near,text:'Open study book'})
   }
   return possibilities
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
   if(a.key==='more'){openMenu(false);return}
   if(a.key==='stand')life.stand()
   else if(a.key==='sleep'){life.sleep();game.focusBed()}
   else if(a.kind==='book')openBook()
   else if(a.kind==='lamp'||a.kind==='curtain')changeFixture(item)
   else if(a.kind==='drink'){
     if(a.key==='take'&&drinking.length>1){openMenu(true);return}
     if(item){glasses.take(actor,item);pose.pitch=Math.min(pose.pitch,-.16)}
     else glasses.act(actor,a.key)
   }
   else if(life.sit(item))game.focusSeat(item)
   if(!book.open)home.focus({preventScroll:true})
   redraw()
 }
 function update(){
   choices=game.active?find():[]
   const id=choices.map(c=>c.key+c.text).join('|')
   if(id===signature)return
   signature=id
   prompt.replaceChildren();prompt.hidden=!id
   document.body.classList.toggle('hasAction',!!id)
   for(const [i,c] of choices.slice(0,2).entries()){
     const b=document.createElement('button')
     b.dataset.use=c.key;b.disabled=!!c.disabled
     b.innerHTML=(i?'':'<kbd>E</kbd>')+(glyph[c.kind]||glyph.sit)+'<span>'+c.text+'</span>'
     b.onclick=()=>perform(c)
     prompt.append(b)
   }
   if(choices.length>2){
     const b=document.createElement('button');b.id='moreActions';b.title='All nearby actions (Q)'
     b.setAttribute('aria-label','More actions');b.innerHTML=glyph.more
     b.onclick=()=>openMenu(false)
     prompt.append(b)
   }
 }
 // Resolve a deliberate tap in screen space. The same proximity, room and
 // ownership checks apply as for E and Q. Dragging continues to orbit.
 function tap(e,camera){
   if(!game.active||book.open||menu.open||document.body.matches('.choosing,.quiet,.picking'))return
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
     if(a.kind==='book')test(o,a,o.y+.97,.30)
     else if(o.top)test(o,a,o.top+.08,.38)
     else if(a.kind==='lamp')test(o,a,o.y,.17)
   }
   if(best)perform(best)
 }
 return {tap,update,renderRoom,get modal(){return menu.open||book.open},use(more){
   update()
   if(!choices.length)return
   if(more&&choices.length>1)openMenu(false)
   else perform(choices[0])
 }}
}
