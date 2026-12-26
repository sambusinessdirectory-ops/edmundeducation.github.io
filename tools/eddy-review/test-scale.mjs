// Exercise the production mapping and draw path. Build every event from course data.
import {History,courses} from '../../eddy-review/history.mjs'
import {openBank,enrich,summarise,makeRound,day} from '../../eddy-review/engine.mjs'
import {seeded,norm} from '../../eddy-review/questions.mjs'
import {examples} from '../../eddy-review/sample.mjs'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import fs from 'node:fs'
let reads=0
const started=performance.now(),now=Date.now()
const bank=await openBank(async n=>{reads++;return JSON.parse(gunzipSync(fs.readFileSync((process.env.EDDY_CANDIDATE||'workers/edmund-eddy-review-bank/public/bank')+'/'+n+'.bin')))})
const sources=bank.catalog.sources
const person={name:'Synthetic',id:'test-only',access:Object.fromEntries(Object.keys(sources.flash).map(u=>[u.split('/')[0],true]))}
const history=new History(bank.catalog,person)
let expected=0,uniqueFlash=0
for(const [s,units] of Object.entries(sources)){
  for(const [unit,record] of Object.entries(units)){
    const at=now-(1+(expected%120))*day
    expected+=record.count||record.ids.length
    if(s==='flash'){
      const group=await bank.lookup(s,unit)
      uniqueFlash+=new Set(group.items.map(([a,b])=>JSON.stringify([norm(a),norm(b)]))).size
      history.flash([{deckId:unit,studentName:person.name,completedAt:at,cardOutcomes:group.items.map(([front,meaning],index)=>({index,front,meaning,status:index%5?'green':'red'}))}])
    }else if(s==='synonyms'){
      history.synonyms(record.ids.map(question_key=>({question_key,attempts:1,last_correct:true,updated_at:at})))
    }else if(s==='common'){
      const [book,lessonId]=unit.split('/')
      history.expressions(book,{questionActivity:record.ids.map(questionId=>({lessonId,questionId,completedAt:at}))})
    }else if(['sentence','idioms','proverbs'].includes(s)){
      history.attempts(s,[{lessonId:unit,completedAt:at,result:{correctIds:record.ids}}])
    }else{
      history.events(s==='polysemy',record.ids.map(question=>({kind:'answer',question,module:unit,at,correct:true})))
    }
  }
}
const counts=Object.fromEntries(Object.keys(courses).map(s=>[s,0]))
for(const x of history.rows.values())counts[x.source]++
assert.deepEqual(history.omitted,{})
// Flashcard histories deduplicate identical front + meaning within the same deck.
for(const [s,units] of Object.entries(sources))if(s!=='flash')assert.equal(counts[s],Object.values(units).reduce((n,x)=>n+x.ids.length,0))
assert.equal(counts.flash,uniqueFlash)
history.writing(examples.map(([original,model,comment],i)=>({id:'sample-'+i,unit:'sample',original,model,comment,at:now})))
const mapped=performance.now()
counts.writing=examples.length
const pool=enrich([...history.rows.values()],summarise([]))
const prepared=performance.now()
assert.equal(new Set(pool.map(x=>x.item)).size,pool.length,'Item identifiers must not collide')
const rounds=[]
for(const mode of ['smart','random','missed']){
  const t=performance.now(),old=reads
  const {cards,failures}=await makeRound({pool,bank,size:20,mode,random:seeded('benchmark'+mode)})
  assert.equal(cards.length,20);assert.equal(failures,0)
  assert.equal(new Set(cards.map(c=>c.row.item)).size,20)
  if(mode==='smart')assert.equal(new Set(cards.map(c=>c.row.source)).size,10)
  if(mode==='missed')assert.ok(cards.every(c=>c.row.missed))
  rounds.push({mode,items:20,elapsedMs:Math.round(performance.now()-t),partsRead:reads-old})
}
console.log(JSON.stringify({syntheticOnly:true,sourceItems:expected,counts,writingExamples:examples.length,distinctItems:pool.length,
  mappingMs:Math.round(mapped-started),enrichmentMs:Math.round(prepared-mapped),rounds},null,2))
