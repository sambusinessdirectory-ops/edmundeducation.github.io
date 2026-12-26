import {day} from './engine.mjs'
const localDay=at=>Math.floor((at+8*3600000)/day)
export function weekOf(events,now=Date.now()){
  const today=localDay(now)
  const days=Array.from({length:7},(_,i)=>{
    const id=today-6+i,d=new Date(id*day)
    return {id,label:i===6?'今天':(d.getUTCMonth()+1)+'/'+d.getUTCDate(),right:0,total:0}
  })
  for(const e of events){
    const slot=days[localDay(e.at)-days[0].id]
    if(!slot)continue
    slot.total++
    if(e.ok)slot.right++
  }
  return days
}
export function highlights(prompt,targets,escape){
  if(!Array.isArray(targets))return escape(prompt)
  const lower=prompt.toLowerCase()
  const matches=targets.map(t=>[lower.indexOf(t.toLowerCase()),t.length]).filter(([start,n])=>start>=0&&n>0).sort((a,b)=>a[0]-b[0]||b[1]-a[1])
  let result='',i=0
  for(const [start,n] of matches){
    if(start<i)continue
    result+=escape(prompt.slice(i,start))+'<mark>'+escape(prompt.slice(start,start+n))+'</mark>'
    i=start+n
  }
  return result+escape(prompt.slice(i))
}
