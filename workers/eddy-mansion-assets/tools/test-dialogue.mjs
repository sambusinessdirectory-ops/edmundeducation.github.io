import assert from 'node:assert/strict'
import {writeFileSync,mkdirSync} from 'node:fs'
import {names,library,contextFor,createDeck} from '../src/tales/deck.js'
const texts=new Set,raw=new Set,spoken=new Set,buttons=new Set,records=[],pairs=[],paths=[],registry={},largest={}
const report={}
function record(name,card,kind,path,t,limit){
 assert.ok(t?.trim()===t&&t.length>0,'empty '+path)
 assert.doesNotMatch(t,/[\uFFFD~@*〔〕/|<>]|undefined|null|NaN|\?\?|的的|一個一個一個|了了|一座一座|一張一張一張|裡裡|。！|。。/,name+' '+card.id+' '+path+' '+t)
 if(largest[kind]?.length<t.length||!largest[kind])largest[kind]=t
 assert.ok(t.length<=limit,t)
 raw.add(t);texts.add(t.replace(/[\p{P}\p{Z}\s]/gu,''))
 ;(kind==='choice'?buttons:spoken).add(t)
 records.push([name,kind,card.id,card.topic,card.where||'',path,t])
}
for(const name of names){
 const all=library(name),r=report[name]={}
 for(const kind of ['greet','think','story']){
  const items=all[kind];r[kind]=items.length
  assert.equal(new Set(items.map(c=>c.id)).size,items.length)
  for(const c of items){
   if(kind!=='story'){record(name,c,kind,'',c.make(),kind==='greet'?20:50);continue}
   if(c.topic==='pair')pairs.push([name,c.where].join('-'))
   function visit(node,p){
     record(name,c,node.choices?'question':'reply',p,node.say,92)
     if(!node.choices){paths.push(p.length);assert.equal(p.length>0,true);return}
     assert.equal(node.choices.length,3)
     for(const key of ['option','answer'])assert.equal(new Set(node.choices.map(a=>key==='option'?a.text:a.next.say)).size,3)
     for(const [i,a]of node.choices.entries()){
       record(name,c,'choice',p+(i+1),a.text,19)
       visit(a.next,p+(i+1))
     }
   }
   const tree=c.make()
   registry[name+'-'+c.id]=tree
   visit(tree,'')
  }
 }
 r.facts=all.think.filter(c=>c.topic==='fact').length
 assert.ok(r.facts>=20&&r.greet>=60&&r.think-r.facts>=80&&r.story>=100)
}
for(const a of names)for(const b of names)if(a!==b)assert.ok(pairs.includes(a+'-'+b))
assert.equal(new Set(pairs).size,20);assert.equal(pairs.length,40)
assert.ok(texts.size>7000)
let seed=4365,history={}
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let deck=createDeck({},m=>history=m,rng),tested=0
for(const who of names)for(const other of names.filter(n=>n!==who)){
 const env=contextFor(who,other,'hall','idle',new Date(2026,11,20,11))
 for(const kind of ['greet','think','story']){
   const list=library(who)[kind].filter(c=>!c.where||env.keys.has(c.where))
   let saved,isolated=createDeck({},m=>saved=m,rng),unique=new Set
   for(let i=0;i<list.length;i++){
     if(i===5)isolated=createDeck(saved,m=>saved=m,rng)
     const v=isolated[kind](env)
     unique.add(v.say||v)
   }
   assert.equal(unique.size,list.length,who+' '+other+' '+kind)
 }
 for(let i=0;i<92;i++){
    const opts=['hall','gallery','library','guest','study','master','music','bar','cards','garden','stair','west','east']
    const c=contextFor(who,other,opts[i%opts.length],['cup','seat','idle'][i%3],new Date(2026,i%12,3,i%24))
    if(i%19===1)deck=createDeck(history,m=>history=m,rng)
    for(const kind of ['greet','think','story']){
      const value=deck[kind](c),id=history[who+'.'+kind].at(-1)
      const entry=library(who)[kind].find(x=>x.id===id)
      assert.ok(!entry.where||c.keys.has(entry.where))
      assert.deepEqual(value,entry.make())
      tested++
    }
 }
}
assert.doesNotMatch(JSON.stringify(history),/[^a-zA-Z0-9"\[\]{},.:]/)
const totals={profiles:report,orderedPairs:new Set(pairs).size,pairExchanges:pairs.length,verbatimUnique:raw.size,uniqueIgnoringPunctuation:texts.size,spoken:spoken.size,choiceTexts:buttons.size,
 paths:paths.length,byDepth:[1,2,3].map(d=>paths.filter(v=>v===d).length),longest:Object.fromEntries(Object.entries(largest).map(([k,t])=>[k,t.length])),draws:tested}
console.log(JSON.stringify(totals,null,1))
mkdirSync('checks',{recursive:true})
writeFileSync('checks/content.json',JSON.stringify(totals,null,2))
if(process.env.EXPORT){
 const csv=v=>v.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')
 writeFileSync('checks/lines.csv','\ufeff'+[['speaker','kind','id','topic','requires','path','zh-Hant-TW'],...records].map(csv).join('\r\n'))
 writeFileSync('checks/topics.json',JSON.stringify(registry,null,1))
}
