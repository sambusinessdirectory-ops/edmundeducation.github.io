// Pure generators shared by the offline publisher, browser and audits.
export const clean = value => String(value ?? '').replace(/[\u200B\uFEFF]/g,'').replace(/\s+/gu,' ').trim()
export const norm = value => clean(value).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[\s.!?。！？,，;；:：…]+$/gu,'')
export function shuffle(values, random=Math.random) {
  const a = [...values]
  for(let i=a.length-1;i>0;i--) {
    const j = Math.floor(random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
export function seedFor(value) {
  let n=2166136261
  for(const c of String(value)) n=Math.imul(n^c.codePointAt(0),16777619)
  return n>>>0
}
export function seeded(value) {
  let n=seedFor(value)
  return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
export function question({task,prompt,answer,others=[],notes=[],explain='',hint='',also=[],min=2}) {
  const taken=new Set([answer,...also].map(norm))
  const choices=[clean(answer)], reasons=[clean(notes[0])]
  for(const [i,text] of others.entries()){
    const k=norm(text)
    if(!k || taken.has(k) || k==='undefined' || k==='null' || !/[\p{L}\p{N}]/u.test(k)) continue
    taken.add(k)
    choices.push(clean(text))
    reasons.push(clean(notes[i+1]))
    if(choices.length===4) break
  }
  if(!clean(task)||!norm(prompt)||!norm(answer)||! /[\p{L}\p{N}]/u.test(answer)||choices.length<min) return null
  if(choices.some(t=>t.length>1400)||clean(prompt).length>1800)return null
  return {task:clean(task),prompt:clean(prompt),choices,...(reasons.some(Boolean)?{reasons}:{}),
    ...(clean(explain)?{explain:clean(explain)}:{}),...(clean(hint)?{hint:clean(hint)}:{})}
}
export function deal(card,random=Math.random){
  const order=shuffle(card.choices.map((_,i)=>i),random)
  return {...card,choices:order.map(i=>card.choices[i]),correct:order.indexOf(0),
    reasons:order.map(i=>card.reasons?.[i]||'')}
}
const wordPattern=/[a-z]+(?:['’-][a-z]+)*/gi
const glue=new Set('i a the he she it my your me we his her us our him to as in on of with or at be an for is you are by and have has do did am was were they that from this there its'.split(' '))
const words=t=>clean(t).toLowerCase().match(wordPattern)||[]
function parts(s){return norm(s).split(/[，；、/;,（）()]/u).map(x=>x.trim()).filter(x=>x.length>1)}
export function overlaps(a,b) {
  if(!norm(a)||!norm(b))return true
  return parts(a).some(x=>parts(b).some(y=>x===y||(Math.min(x.length,y.length)>=2&&(x.includes(y)||y.includes(x)))))
}
// Use complete, attested course examples. A prompt is only paired with its own model.
// Other examples must have different contexts and cannot be accepted alternatives.
export function contrast(answer,pool,key,accepted=[]) {
  const a=norm(answer),tokens=new Set(words(a).filter(w=>!glue.has(w)))
  const foreign=/\p{Script=Han}/u.test(answer)
  const rng=seeded(key)
  return pool.map(x=>clean(x)).filter(x=>x && foreign===/\p{Script=Han}/u.test(x)
    && ![answer,...accepted].some(y=>norm(x)===norm(y))).map(x=>{
      const b=words(x).filter(w=>!glue.has(w))
      const shared=b.filter(w=>tokens.has(w)).length
      const score=Math.abs(Math.log(x.length/a.length))+.5*rng()-.08*shared
      return {x,score,near:b.length>3 && shared/Math.max(tokens.size,b.length)>.85}
    }).filter(x=>!x.near).sort((a,b)=>a.score-b.score).map(x=>x.x)
}
export function exactGap(sentence, phrase) {
  const s=clean(sentence), p=clean(phrase)
  if(!s||!p||s.length<=p.length+5)return ''
  const i=s.toLowerCase().indexOf(p.toLowerCase())
  if(i<0||/[a-z]/i.test(s[i-1]||'')||/[a-z]/i.test(s[i+p.length]||''))return ''
  const rest=s.slice(i+p.length)
  return rest.toLowerCase().includes(p.toLowerCase())?'':s.slice(0,i).trimEnd()+' ____'+(/^[.,;:!?]/.test(rest)?'':' ')+rest.trimStart()
}
// A verbatim recall prompt also works for personal feedback. Never invent a teacher's advice.
export function recall(sentence,key,context='',explain='') {
  const s=clean(sentence)
  const candidates=[...s.matchAll(wordPattern)].filter(m=>m[0].length>=3&&!glue.has(m[0].toLowerCase()))
  const unique=[...new Set(candidates.map(m=>m[0].toLowerCase()))]
  if(unique.length<3)return null
  for(const target of shuffle(candidates,seeded(key))){
    const gap=exactGap(s,target[0])
    if(!gap)continue
    const foils=shuffle(unique.filter(x=>x!==norm(target[0])),seeded(key+'gap'))
    return question({task:'填回原句中的用字',prompt:gap,hint:context,answer:target[0].toLowerCase(),others:foils,explain:explain||s})
  }
  return null
}
export function flashVariants(card,pool,key) {
  const {front,meaning,example}=card
  if(!front||!meaning)return []
  if(card.details?.pairs?.length){
    const pairs=card.details.pairs
    return pairs.map(([prompt,answer,sentence],i)=>question({task:'根據原卡的概念流程填空',prompt,answer,
      others:contrast(answer,pairs.filter(x=>x[1].split(' ／ ').length===answer.split(' ／ ').length).map(x=>x[1]),key+i),hint:front,explain:sentence,min:3})).filter(Boolean)
  }
  if(meaning==='完整概念流程及例子')return []
  if(norm(front)===norm(meaning)){
    const gap=exactGap(example,front)
    if(!gap)return []
    const others=pool.filter(x=>norm(x.front)!==norm(front)).map(x=>x.front)
    return [question({task:'補回例句中的名稱或數字',prompt:gap,answer:front,others:contrast(front,others,key),explain:example,hint:card.details?.translation,min:3})].filter(Boolean)
  }
  // A repeated front can have multiple valid meanings and vice versa.
  const a=norm(front),b=norm(meaning),otherFronts=new Set(),otherMeanings=new Set()
  for(const x of pool){
    if(norm(x?.front)===a)otherMeanings.add(norm(x.meaning))
    if(norm(x?.meaning)===b)otherFronts.add(norm(x.front))
  }
  const valid=pool.filter(x=>x?.front&&x.meaning&&!otherMeanings.has(norm(x.meaning))&&!otherFronts.has(norm(x.front))
    &&!overlaps(x.front,front)&&!overlaps(x.meaning,meaning))
  const fronts=contrast(front,valid.map(x=>x.front),key)
  const meanings=contrast(meaning,valid.map(x=>x.meaning),key)
  const results=[
    question({task:'這張學習卡的意思是甚麼？',prompt:front,answer:meaning,others:meanings,explain:example,min:3}),
    question({task:'選出這張卡的英文',prompt:meaning,answer:front,others:fronts,explain:example,min:3})
  ]
  const gap=exactGap(example,front)
  if(gap)results.push(question({task:'按原卡例句填空',prompt:gap,answer:front,others:fronts,explain:example,hint:meaning,min:3}))
  if(!results.some(Boolean))results.push(recall(front,key,meaning))
  if(!results.some(Boolean)){
    const wrong=spellingChoices(front)
    results.push(question({task:'哪個拼法與原卡相同？',prompt:meaning,answer:front,others:wrong,explain:example,min:3}))
  }
  return results.filter(Boolean)
}
function spellingChoices(text){
  const word=clean(text).match(/[a-z]{4,}/i)?.[0]
  if(!word)return []
  const i=Math.floor(word.length/2)
  const changes=[word.slice(0,i)+word.slice(i+1),word.slice(0,i)+word[i]+word.slice(i),
    word.slice(0,i-1)+word[i]+word[i-1]+word.slice(i+1),word.slice(0,i-1)+word.slice(i)]
  return changes.map(s=>text.replace(word,s))
}
export function writingVariants(item,items) {
  const {original,model,comment}=item
  const others=contrast(model,items.filter(x=>norm(x.original)!==norm(original)).map(x=>x.model),item.id)
  return [
    original&&norm(original)!==norm(model)&&question({task:'哪一句是老師對這段文字的建議寫法？',prompt:original,answer:model,others,explain:comment,min:3}),
    recall(model,item.id,original,comment?model+' · '+comment:model)||
      (norm(original)!==norm(model)&&question({task:'哪個寫法與你的訂正紀錄相同？',prompt:original,answer:model,others:spellingChoices(model),explain:comment,min:3}))
  ].filter(Boolean)
}
