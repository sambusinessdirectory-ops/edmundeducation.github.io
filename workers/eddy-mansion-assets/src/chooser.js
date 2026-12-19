const $=id=>document.getElementById(id)
const colors=['#ffcb84','#fec2b4','#adcbed','#e2c5ed','#b2e5df']
const check='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>'
export function characterMenu(game,cast,open,changed){
 const toggle=$('characters'),panel=$('roster'),list=$('friends')
 const names=Object.keys(cast),items=new Map()
 let pending='',serial=0
 function refresh(){
  const {name,portrait}=game.profile
  toggle.querySelector('img').src=portrait
  toggle.style.setProperty('--tint',colors[names.indexOf(name)])
  $('current-name').textContent=name
  toggle.title='Switch character (X)'
  toggle.setAttribute('aria-label','Switch character, playing as '+name)
  toggle.setAttribute('aria-busy',String(!!pending))
  for(const [id,b] of items){
   b.querySelector('small').textContent=game.life.where(id)
   b.setAttribute('aria-pressed',String(id===name))
   b.setAttribute('aria-busy',String(id===pending))
  }
 }
 function hide(focus=false){
  if(panel.hidden)return
  toggle.setAttribute('aria-expanded','false')
  panel.hidden=true;document.body.classList.remove('picking')
  if(focus)toggle.focus({preventScroll:true})
 }
 function show(){
  if(!panel.hidden){hide(true);return}
  open()
  refresh()
  panel.hidden=false;document.body.classList.add('picking')
  toggle.setAttribute('aria-expanded','true')
  items.get(game.profile.name).focus({preventScroll:true})
 }
 async function select(name){
  const ticket=++serial
  pending=name;refresh()
  $('feedback').textContent='Switching to '+name
  try{
   if(await game.choose(name)&&ticket===serial){
     changed()
     $('feedback').textContent='Playing as '+name
     hide(true)
   }
  }catch(error){
   if(ticket===serial){
    console.error(error)
    const notice=$('switch-error')
    notice.textContent='Couldn’t load '+name+'. Try again.'
    notice.hidden=false
    setTimeout(()=>notice.hidden=true,3900)
   }
  }finally{if(ticket===serial){pending='';refresh()}}
 }
 for(const [i,name] of names.entries()){
  const b=document.createElement('button')
  b.type='button';b.dataset.character=name
  b.title=name+' ('+(i+1)+')'
  b.style.setProperty('--tint',colors[i])
  b.innerHTML='<span class="medal"><img alt="" draggable="false"></span><span class="identity">'+name+'<small></small></span><i>'+check+'</i>'
  b.querySelector('img').src=cast[name].portrait
  b.onclick=()=>select(name)
  b.onpointerenter=e=>{
   if(e.pointerType==='mouse'&&matchMedia('(hover:hover)').matches)game.warm(name).catch(()=>{})
  }
  list.append(b);items.set(name,b)
 }
 toggle.onclick=show
 $('cast-close').onclick=()=>hide(true)
 document.addEventListener('pointerdown',e=>{
  if(!panel.contains(e.target)&&!toggle.contains(e.target))hide()
 },true)
 document.addEventListener('focusin',e=>{
  if(!panel.contains(e.target)&&!toggle.contains(e.target))hide()
 })
 setInterval(()=>{if(!panel.hidden)refresh()},900)
 refresh()
 return {hide,key(e){
  if(e.code==='KeyX'){if(!e.repeat)show();return true}
  if(/^Digit[1-5]$/.test(e.code)){
   if(!e.repeat){open();select(names[Number(e.code.slice(-1))-1])}
   return true
  }
  if(panel.hidden)return false
  if(e.key==='Escape'){hide(true);return true}
  if(e.key.startsWith('Arrow')){
   const d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1
   const i=names.indexOf(document.activeElement.dataset.character)
   items.get(names[(i+d+names.length)%names.length]).focus()
   return true
  }
  if(/^(Key[HMRCGVF]|Key[WASD])$/.test(e.code))hide()
  return false
 }}
}
