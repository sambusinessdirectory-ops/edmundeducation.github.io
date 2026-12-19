// Keep the book and its nested lesson connected while changing focus, size
// and position. Only closing the reader intentionally unloads its document.
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const directions={nw:'top left',ne:'top right',sw:'bottom left',se:'bottom right'}
export function studyWindow(panel,release,restore){
 let frame,box,drag,floating=false,folded=false
 const button=(name,label,path)=>{
   const b=document.createElement('button')
   b.className='book-'+name
   b.title=label;b.setAttribute('aria-label',label)
   b.innerHTML=icon(path)
   panel.append(b)
   return b
 }
 const title=button('drag','Move window · Arrow keys to move, Shift and arrows to resize, double-click to centre','M8 8h.1M8 12h.1M8 16h.1M14 8h.1M14 12h.1M14 16h.1')
 const caption=document.createElement('span')
 title.append(caption)
 const fold=button('fold','Minimise study window','M5 16h14')
 const close=button('exit','Return to mansion','M6 6l12 12M6 18 18 6')
 const control=button('focus','Focus the mansion','M8 5H5v3m11-3h3v3M5 16v3h3m11-3v3h-3M8 12h8m-4-4v8')
 control.onclick=restore
 const size=()=>{
   // Use layout pixels. A phone keyboard resizing the visual viewport must
   // not accidentally shrink the user's lesson or erase its scroll position.
   const w=innerWidth,h=innerHeight,m=Math.min(9,w*.015,h*.02)
   return {w,h,m,mw:Math.min(w-2*m,Math.min(368,w*.79)),mh:Math.min(h-2*m,Math.min(250,h*.77))}
 }
 function layout(){
   if(!floating)return
   const {w,h,m,mw,mh}=size()
   if(!box)box={x:w*.1,y:h*.1,w:w*.8,h:h*.8}
   box.w=clamp(box.w,mw,w-2*m);box.h=clamp(box.h,mh,h-2*m)
   box.x=clamp(box.x,m,w-m-box.w);box.y=clamp(box.y,m,h-m-box.h)
   const width=folded?Math.min(285,w-2*m):box.w
   const height=folded?52:box.h
   const x=folded?w-m-width:box.x,y=folded?Math.min(h-height-m,80):box.y
   panel.classList.toggle('compact',width<530)
   Object.assign(panel.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'})
 }
 function compact(on){
   folded=on
   panel.classList.toggle('folded',on)
   const label=on?'Restore study window':'Minimise study window'
   fold.title=label;fold.setAttribute('aria-label',label)
   fold.innerHTML=icon(on?'M4 5h16v14H4zM4 9h16':'M5 16h14')
   layout()
   if(frame)frame.inert=on
   if(on)restore()
   else frame?.focus({preventScroll:true})
 }
 function finish(){
   drag=null;panel.classList.remove('adjusting')
 }
 function present(isLesson,label){
   release();finish()
   if(panel.open)panel.close()
   floating=isLesson
   panel.classList.toggle('floating',isLesson)
   panel.removeAttribute('style')
   panel.setAttribute('aria-label',isLesson?'Study window':'Study book')
   caption.textContent=isLesson?label:''
   if(isLesson)panel.show()
   else panel.showModal()
   compact(false)
 }
 function dismiss(){
   if(!frame)return
   finish();panel.close();frame.remove();frame=null;box=null;floating=false
   panel.classList.remove('floating','folded')
   restore()
 }
 fold.onclick=()=>compact(!folded)
 close.onclick=dismiss
 panel.oncancel=e=>{e.preventDefault();dismiss()}
 panel.addEventListener('focusin',release)
 panel.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();if(floating)restore();else dismiss()}
 })
 window.addEventListener('message',e=>{
   if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return
   if(e.data==='mansion:close-book')dismiss()
   if(e.data==='mansion:library'&&floating)present(false)
   if(e.data?.type==='mansion:lesson'&&typeof e.data.title==='string')present(true,e.data.title.slice(0,140))
 })
 function alter(edge,rect,dx,dy){
   const {w,h,m,mw,mh}=size()
   const {x,y,w:width,h:height}=rect
   if(!edge)box={...rect,x:x+dx,y:y+dy}
   else{
     const left=edge.includes('w')?clamp(x+dx,m,x+width-mw):x
     const top=edge.includes('n')?clamp(y+dy,m,y+height-mh):y
     const right=edge.includes('e')?clamp(x+width+dx,x+mw,w-m):x+width
     const bottom=edge.includes('s')?clamp(y+height+dy,y+mh,h-m):y+height
     box={x:left,y:top,w:right-left,h:bottom-top}
   }
   layout()
 }
 function grip(element,edge){
   element.onpointerdown=e=>{
     if(!floating||folded||drag||e.button!==0)return
     release()
     element.setPointerCapture(e.pointerId)
     panel.classList.add('adjusting')
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,rect:{...box}}
   }
   element.onpointermove=e=>{
     if(e.pointerId===drag?.id)alter(edge,drag.rect,e.clientX-drag.x,e.clientY-drag.y)
   }
   element.onlostpointercapture=element.onpointercancel=element.onpointerup=e=>{
     if(e.pointerId===drag?.id)finish()
   }
 }
 grip(title,'')
 title.ondblclick=()=>{if(!folded){box=null;layout()}}
 title.onclick=()=>{if(folded)compact(false)}
 title.onkeydown=e=>{
   if(!e.key.startsWith('Arrow')||folded)return
   e.preventDefault()
   const dx=(e.key==='ArrowRight')-(e.key==='ArrowLeft'),dy=(e.key==='ArrowDown')-(e.key==='ArrowUp')
   alter(e.shiftKey?'se':'',box,dx*16,dy*16)
 }
 for(const [edge,label] of Object.entries(directions)){
   const b=button('corner','Resize from '+label,'M5 16V5h11')
   b.dataset.edge=edge;b.tabIndex=-1
   grip(b,edge)
 }
 window.addEventListener('resize',()=>{finish();layout()})
 window.addEventListener('blur',finish)
 return {
   get floating(){return floating},
   get modal(){return panel.open&&!floating},
   open(){
     release()
     if(frame){compact(false);return}
     if(location.protocol==='file:'){
       window.open('https://edmundeducation.com/eddys-mansion/study.html','_blank','noopener,noreferrer')
       return
     }
     frame=document.createElement('iframe')
     frame.title='Edmund study book'
     frame.src='/eddys-mansion/study.html?v=2'
     frame.allow="microphone 'self'; fullscreen 'self'"
     panel.append(frame)
     present(false)
   }
 }
}
