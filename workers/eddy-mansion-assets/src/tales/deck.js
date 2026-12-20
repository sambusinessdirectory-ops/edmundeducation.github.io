import {air} from './air.js'
import {portraits} from './portraits.js'
import {episodes} from './episodes.js'
import {serials} from './serials.js'

// Dialogue stays in this bundle. No study data, typed speech, mood or option
// selections enter the ledger. The only persisted values are rotating card IDs.
export const names=['Eddy','Phoebe','Noir','Celeste','Elsie']
export const lines=s=>s.trim().split(/\n+/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('//'))
export function contextFor(who,other,room,action,date=new Date(),cup=false){
 const h=date.getHours(),month=date.getMonth()+1
 const period=h<5?'late':h<11?'morning':h<14?'noon':h<18?'day':h<22?'evening':'late'
 return {who,other,room,action,period,keys:new Set([room,action,other,period,cup?'cup':action,month===12?'winter':month<=2?'newyear':month<=5?'spring':month<=8?'summer':'autumn'])}
}
// Use an immutable content ID so inserting new chapters never reassigns history.
function code(s){
 let id=5381
 for(let n=0;n<s.length;n++)id=(id*33)^s.charCodeAt(n)
 return (id>>>0).toString(36)
}
const cache=new Map()
export function library(name){
 if(cache.has(name))return cache.get(name)
 const role=names.indexOf(name)
 const book={greet:[],think:[],story:[]}
 const put=(kind,label,key,make)=>{
   const [topic,where]=label.split(':')
   book[kind].push({id:code(key),topic,where,make})
 }
 for(const row of lines(air[name])){
   const [label,...entries]=row.split('|')
   const kind=label.startsWith('hi')?'greet':'think'
   for(const entry of entries)put(kind,label,entry,()=>entry)
 }
 const node=(say,words,callback)=>({say,choices:[0,1,2].map(i=>({text:words[2*i],next:callback(words[2*i+1],i)}))})
 for(const row of lines(portraits[name])){
   const [label,intro,...pairs]=row.split('|')
   if(pairs.length!==6)throw Error('Portrait '+intro)
   put('story',label,intro,()=>node(intro,pairs,say=>({say})))
 }
 for(const card of book.story)card.personal=true
 // Shared situations are authored in five parallel voices. @ is the prop,
 // place or detail supplied by that speaker. * recalls the player's first
 // decision. A ~ supplies a grammatical short form for that callback.
 for(const row of lines(episodes)){
   const [label,items,opening,...parts]=row.split('|')
   if(parts.length!==13||items.split('/').length!==5)throw Error('Episode '+opening)
   const item=items.split('/')[role]
   const render=(s,choice)=>s.replaceAll('@',item).replaceAll('*',choice??'*').replace(/〔([^〕]*)〕/g,(_,v)=>v.split('/')[role])
   put('story',label,opening,()=>{
     const first=parts.slice(0,6).map(v=>render(v).split('~')[0])
     return node(render(opening),first,(reply,i)=>{
       const ref=render(parts[2*i]).split('~').at(-1)
       const rest=parts.slice(6).map(v=>render(v,ref))
       return node(render(reply,ref)+rest[0],rest.slice(1),say=>({say}))
     })
   })
 }
 // Directed story trees contain genuinely divergent intermediate scenes.
 for(const block of serials[name].trim().split(/\n\s*\n/)){
   if(!block)continue
   const rows=new Map(lines(block).map(row=>{
     const [key,say,...pairs]=row.split('|')
     if(pairs.length!==6)throw Error('Scene '+say)
     return [key,{say,pairs}]
   }))
   function visit(key,depth=0){
     if(depth>6)throw Error('Loop in '+key)
     const {say,pairs}=rows.get(key)
     return node(say,pairs,v=>v.startsWith('>')?visit(v.slice(1),depth+1):{say:v})
   }
   put('story','adventure',rows.get('start').say,()=>visit('start'))
 }
 cache.set(name,book)
 return book
}
export function createDeck(prior,save=()=>{},random=Math.random){
 const ids=arr=>Array.isArray(arr)?arr.filter(s=>typeof s==='string'&&/^[0-9a-z]{1,7}$/.test(s)):[]
 const log={},lastTopics=[],lastStories=ids(prior?.recent).slice(-35)
 function pick(c,kind){
   const key=c.who+'.'+kind,list=library(c.who)[kind]
   if(!log[key])log[key]=(Array.isArray(prior?.[key])?prior[key]:[]).filter(id=>list.some(a=>a.id===id)).slice(-list.length)
   const history=log[key]
   let eligible=list.filter(x=>!x.where||c.keys.has(x.where))
   let fresh=eligible.filter(x=>!history.includes(x.id))
   if(!fresh.length){
     // Recycle the oldest quarter, keeping unvisited contexts intact.
     const ids=new Set(eligible.map(x=>x.id))
     const oldest=history.filter(id=>ids.has(id)).slice(0,Math.max(1,Math.ceil(ids.size*.25)))
     fresh=eligible.filter(x=>oldest.includes(x.id))
   }
   const varied=fresh.filter(x=>!lastTopics.slice(-2).includes(x.topic)&&(kind!=='story'||!lastStories.includes(x.id)))
   if(varied.length)fresh=varied
   // Give people a chance to hear each friend's own writing early. The same
   // situation gets a shared ID across all five speakers to space out repeats.
   const weight=x=>x.where?(kind==='story'?10:6):x.topic==='adventure'?10:x.topic==='today'?5:x.personal?4:1
   let roll=random()*fresh.reduce((a,x)=>a+weight(x),0)
   const x=fresh.find(x=>(roll-=weight(x))<0)||fresh.at(-1)
   const at=history.indexOf(x.id)
   if(at>=0)history.splice(at,1)
   history.push(x.id)
   lastTopics.push(x.topic);if(lastTopics.length>4)lastTopics.shift()
   if(kind==='story'){lastStories.push(x.id);if(lastStories.length>35)lastStories.shift()}
   // Retain untouched decks as well, never save text or branch paths.
   const all={recent:lastStories.slice()}
   for(const n of names)for(const k of ['story','greet','think']){
     const id=n+'.'+k,v=log[id]||prior?.[id]
     if(Array.isArray(v))all[id]=ids(v).slice(-256)
   }
   save(all)
   return x.make()
 }
 return {greet:c=>pick(c,'greet'),think:c=>pick(c,'think'),story:c=>pick(c,'story')}
}
