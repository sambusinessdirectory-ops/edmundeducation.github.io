import {norm,shuffle,seedFor,flashVariants,writingVariants,deal} from './questions.mjs'
import {courses} from './history.mjs'
import {unpack} from './decode.mjs'
export const day=86400000
const intervals=[10/1440,1,3,7,14,30,60,120]
export function itemKey(key){
  // Non-secret item identifier. Never persist an essay, answer text, or a custom deck name.
  return [key,'a/'+key,'b:'+key].map(s=>seedFor(s).toString(16).padStart(8,'0')).join('')
}
export function summarise(events){
  const items=new Map(),bySource={},runs=new Set(),days=new Set()
  let streak=0,best=0,correct=0
  for(const e of [...events].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))){
    const prev=items.get(e.item)
    const chain=e.ok?(prev?.chain||0)+1:0
    items.set(e.item,{...e,chain,due:e.at+intervals[Math.min(chain,intervals.length-1)]*day,seen:(prev?.seen||0)+1})
    const stats=bySource[e.source]??={count:0,right:0}
    stats.count++
    if(e.ok){stats.right++;correct++;best=Math.max(best,++streak)}else streak=0
    runs.add(e.run)
    days.add(Math.floor((e.at+8*3600000)/day))
  }
  return {items,bySource,total:events.length,correct,best,runs:runs.size,days:days.size,streak}
}
export function enrich(rows,summary,now=Date.now()){
  return rows.map(row=>{
    const item=row.item||itemKey(row.key)
    const last=summary.items.get(item)
    const reviewed=last&&last.at>=row.at?last:null
    const at=reviewed?.at||row.at
    const age=at?Math.max(0,(now-at)/day):null
    const missed=(reviewed?reviewed.ok:row.ok)===false
    const due=reviewed?reviewed.due<=now:missed||age>=7
    return {...row,item,age,missed,due,last,reviewed}
  })
}
// Draw without replacement, first balancing subjects, then sampling within each subject.
// An unseen subject gets a chance even when a flashcard deck has 50,000 entries.
export function* draw(pool,{mode='smart',random=Math.random,avoid=new Set()}={}){
  const filtered=pool.filter(x=>mode==='missed'?x.missed:mode==='due'?x.due:true)
  if(mode==='random'){yield* shuffle(filtered,random);return}
  const groups=new Map()
  for(const x of filtered){
    const priority=(avoid.has(x.item)?2:0)+(x.reviewed&&!x.due&&!x.missed?1:0)
    if(!groups.has(priority))groups.set(priority,{})
    const subjects=groups.get(priority)
    const bins=subjects[x.source]??=[[],[],[],[],[]]
    bins[x.missed?0:x.age==null?4:x.age>=30?1:x.age>=7?2:3].push(x)
  }
  function take(a){const j=Math.floor(random()*a.length);const x=a[j];a[j]=a.at(-1);a.pop();return x}
  for(const rank of [...groups.keys()].sort()){
    const subjects=groups.get(rank)
    while(Object.keys(subjects).length){
      for(const s of shuffle(Object.keys(subjects),random)){
        const bins=subjects[s]
        const r=random()
        let i=r<.35?0:r<.60?1:r<.80?2:r<.90?3:-1
        const total=bins.reduce((n,b)=>n+b.length,0)
        if(!total){delete subjects[s];continue}
        if(!bins[i]?.length){
          let n=random()*total
          i=bins.findIndex(b=>(n-=b.length)<0)
        }
        yield take(bins[i])
      }
    }
  }
}
async function getJSON(name){
  if(name!=='catalog'&&!/^[a-f0-9]{20}$/.test(name))throw Error('bank-part')
  const local=['127.0.0.1','localhost','[::1]'].includes(location.hostname)
  const root=local?'/workers/edmund-eddy-review-bank/public/bank/':'https://edmund-eddy-review-bank.edmundeducation.workers.dev/bank/'
  const response=await fetch(root+name+'.bin',{credentials:'omit',referrerPolicy:'no-referrer',
    cache:name==='catalog'?'no-cache':'default',signal:AbortSignal.timeout(25000)})
  if(!response.ok)throw Error('lesson')
  const bytes=new Uint8Array(await response.arrayBuffer())
  return unpack(bytes)
}
export async function openBank(loader=getJSON){
  const catalog=await loader('catalog')
  if(catalog.version!==1)throw Error('catalog')
  const cache=new Map()
  async function lookup(s,u){
    const part=catalog.sources[s]?.[u]?.part
    if(!part)return null
    if(!cache.has(part)){
      const read=loader(part).catch(e=>{cache.delete(part);throw e})
      cache.set(part,read)
      if(cache.size>36)cache.delete(cache.keys().next().value)
    }
    return (await cache.get(part))[s+'/'+u]
  }
  return {catalog,lookup}
}
function flashForms(row,lesson,personal,byDeck){
  const cards=lesson?.items||[]
  const seed=cards[row.index]
  const original=seed&&norm(seed[0])===norm(row.front)?seed:cards.find(c=>norm(c[0])===norm(row.front))
  const agrees=original&&(!row.meaning||norm(row.meaning)===norm(original[1]))
  if(!row.meaning&&!agrees)return []
  const card={front:row.front,meaning:row.meaning||original?.[1],example:agrees?original[2]:'',details:agrees?original[3]:null}
  const options=cards.slice(0,100).map(([front,meaning])=>({front,meaning}))
  for(const x of byDeck.get(row.unit)||[]){if(options.length>=140)break;options.push(x)}
  if(options.length<8)options.push(...personal.slice(0,50))
  return flashVariants(card,options,row.key)
}
export async function makeRound({bank,pool,all=pool,size,mode,avoid,random=Math.random,signal,onProgress=()=>{}}){
  const iterator=draw(pool,{mode,avoid,random}),cards=[],used=new Set()
  const privateCards=[],byDeck=new Map(),writing=[]
  for(const row of all){
    if(row.source==='writing')writing.push(row)
    if(row.source!=='flash')continue
    if(!byDeck.has(row.unit))byDeck.set(row.unit,[])
    const deck=byDeck.get(row.unit)
    if(deck.length<140)deck.push(row)
    if(privateCards.length<50)privateCards.push(row)
  }
  let missing=0,failures=0
  async function build(row){
    const lesson=await bank.lookup(row.source,row.unit)
    const forms=row.source==='flash'?flashForms(row,lesson,privateCards,byDeck):
      row.source==='writing'?writingVariants(row,writing):lesson?.items?.[row.id]||[]
    if(!forms.length)return null
    const variant=row.last&&forms.length>1?(row.last.variant+1)%forms.length:Math.floor(random()*forms.length)
    return {...deal(forms[variant],random),variant,row,title:lesson?.title||courses[row.source][0]}
  }
  while(cards.length<size){
    signal?.throwIfAborted()
    const batch=[]
    for(let i=0;i<Math.min(5,size-cards.length);i++){
      const next=iterator.next()
      if(next.done)break
      batch.push(next.value)
    }
    if(!batch.length)break
    const result=await Promise.allSettled(batch.map(build))
    signal?.throwIfAborted()
    for(const r of result){
      if(r.status==='rejected'){failures++;continue}
      const card=r.value
      const key=card&&norm(card.prompt)
      if(!card||used.has(key)){missing++;continue}
      used.add(key);cards.push(card)
    }
    onProgress(cards.length)
    if(failures>=10)break
  }
  return {cards,missing,failures}
}
