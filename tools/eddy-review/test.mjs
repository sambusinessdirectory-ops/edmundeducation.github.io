import test from 'node:test'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import fs from 'node:fs'
import {courses,History,allowed,systems} from '../../eddy-review/history.mjs'
import {question,norm,deal,flashVariants,writingVariants,seeded} from '../../eddy-review/questions.mjs'
import {openBank,makeRound,day,draw,enrich,summarise,itemKey} from '../../eddy-review/engine.mjs'
import {sampleHistory} from '../../eddy-review/sample.mjs'
import {loadHistory} from '../../eddy-review/connect.mjs'
const loader=n=>JSON.parse(gunzipSync(fs.readFileSync((process.env.EDDY_CANDIDATE||'workers/edmund-eddy-review-bank/public/bank')+'/'+n+'.bin')))
const bank=await openBank(async n=>loader(n))
const person={id:'test-id',role:'student',name:'Learner',access:{ielts:true,'business-english':true}}
const fixture=()=>new History(bank.catalog,person)
const demo=await sampleHistory(bank)
const rows=enrich(demo.rows,summarise([]))
const prior='2026-09-24T00:00:00Z',recent='2026-12-20T00:00:00Z'
const get=h=>[...h.rows.values()]
test('chooses only scored IDs and ignores aggregate, pending and unknown attempts',()=>{
  const h=fixture()
  h.attempts('sentence',[
    {lessonId:'ss1',updatedAt:recent,result:{correctIds:['ss1-q01'],questionState:{'ss1-q02':{status:'pending'},'ss1-q03':{status:'wrong'}},rounds:[{checkedIds:['ss1-q01'],correctIds:['ss1-q01'],submittedAt:prior}]}},
    {lessonId:'ss1',status:'completed',correctCount:50,result:{}},
    {lessonId:'ss1',updatedAt:prior,result:{correctIds:['ss1-q03','ss1-q99']}}])
  assert.equal(h.rows.size,2);assert.equal(get(h)[0].at,Date.parse(prior));assert.equal(get(h)[1].ok,false)
  assert.equal(h.omitted.sentence,2)
})
test('flashcard names, access, incomplete indexes, old red flags and current green flags',()=>{
  const h=fixture()
  const item={index:1,front:'Autumn',meaning:'秋天',status:'red'}
  const a={studentName:'Learner',deckId:'ielts/reading/x',cardOutcomes:[item],completedAt:prior}
  h.flash([a,{...a,studentName:'Wrong',cardOutcomes:[{...item,front:'Others'}]},{...a,deckId:'dse/writing/1'},
    {...a,completedAt:recent,cardOutcomes:[{...item,status:'green'},{index:7,status:'red'}]},
    {...a,cardOutcomes:[],answeredCount:500}])
  assert.equal(h.rows.size,1);assert.equal(get(h)[0].ok,true)
  assert.equal(h.omitted.flash,2)
  assert.ok(!allowed({ielts:true,'ielts-reading':false},'flash','ielts/reading/x'))
  assert.ok(!allowed({'resource:/sentence-structure.html?lesson=ss1':false},'sentence','ss1'))
  assert.ok(!allowed({'system:idiom-system.html':false},'idioms','idiom-01'))
  assert.ok(!allowed({'system:eddy-review.html':false},'native','scoop'))
})
test('separates the six common-expression systems and ignores saved drafts',()=>{
  const h=fixture()
  for(const book of systems)h.expressions(book,{states:[{lesson_id:'common-expression-01',state:{answers:{'ce01-q01':{answer:'draft'},'ce01-q02':{attempts:1,correct:false}}}}]})
  assert.equal(h.rows.size,6)
  assert.ok(get(h).every(x=>!x.ok&&x.id==='ce01-q02'))
})
test('events resolve the correct course, native accepted answers, and ignored views',()=>{
  const h=fixture()
  h.events(false,[{kind:'view',module:'scoop',question:'listen'}, {kind:'answer',module:'scoop',question:'spot',choice:'BALLS.'},
    {kind:'answer',module:'advanced-native-001',question:'advanced-native-001-v2-reply',choice:'She feels safer with familiar tasks.'}])
  h.events(true,[{kind:'answer',question:'depict-1',module:'show',choice:'wrong'}])
  assert.deepEqual(get(h).map(x=>[x.source,x.ok]),[['native',true],['advanced',true],['polysemy',false]])
})
test('course cache entries never cross owners',()=>{
  const h=fixture()
  const id=bank.catalog.sources.idioms['idiom-01'].ids.at(-1)
  const storage={getItem:k=>k==='idiom-compass-bonus:v1:other:idiom-01'?JSON.stringify([id]):null}
  h.bonus('idioms',storage);assert.equal(h.rows.size,0)
  h.bonus('idioms',{getItem:k=>k==='idiom-compass-bonus:v1:test-id:idiom-01'?JSON.stringify([id]):null})
  assert.equal(h.rows.size,1)
})
test('isolates failed sources, paginates data, and never adds demonstration items',async()=>{
  const api={
    attempts:async(s,p)=>{if(s!=='idioms')throw Error('offline')
      return {hasMore:p===1,attempts:[{id:'id'+p,lessonId:'idiom-01',result:{correctIds:['idiom-01-q0'+p]}}]}},
    rpc:async(name,args,range)=>{
      if(name==='synonyms_important_list')return range[0]===0?[{question_key:'social-1-1',last_correct:true,attempts:1}]:[]
      if(name.endsWith('modules_sync')){assert.deepEqual(args,{p_events:[]});return {events:[]}}
      throw Error('offline')
    }}
  const out=await loadHistory(bank.catalog,person,api,new AbortController().signal)
  assert.equal(out.rows.length,3);assert.equal(out.status.flash,'error')
  assert.equal(out.status.idioms,'ready');assert.equal(out.status.synonyms,'ready')
  const controller=new AbortController();controller.abort()
  await assert.rejects(loadHistory(bank.catalog,person,api,controller.signal),{name:'AbortError'})
})
test('normalisation, accepted alternatives, shuffle and rationale indexing',()=>{
  const q=question({task:'Choose',prompt:'A question',answer:'Cat',others:['cat.','CAt','kitten','dog','dog','pony','horse'],also:['Kitten'],notes:['right','','','','dog note']})
  assert.deepEqual(q.choices,['Cat','dog','pony','horse'])
  const d=deal(q,seeded(1));assert.equal(d.reasons[d.correct],'right');assert.equal(d.reasons[d.choices.indexOf('dog')],'dog note')
  assert.equal(question({task:'Choose',prompt:'A',answer:'A',others:['A.']}),null)
})
test('private answers do not generate impossible questions',()=>{
  assert.equal(flashVariants({front:'test',meaning:'測試'},[],'1')[0].choices[0],'test')
  const [q]=flashVariants({front:'test',meaning:'測試'},[{front:'exam',meaning:'測試；試驗'},{front:'play',meaning:'玩'},{front:'cat',meaning:'貓'},{front:'world',meaning:'世界'}],'x')
  assert.ok(!q.choices.includes('測試；試驗'))
  assert.equal(writingVariants({id:'1',model:'Done',original:'Done'},[]).length,0)
})
test('mixed draws, retries and variants use distinct source items only',async()=>{
  for(const size of [5,10,20]){
    const {cards}=await makeRound({bank,pool:rows,size,random:seeded(size)})
    assert.equal(cards.length,size);assert.equal(new Set(cards.map(c=>c.row.item)).size,size)
    assert.equal(new Set(cards.map(c=>c.row.source)).size,Math.min(size,10))
    assert.equal(new Set(cards.map(c=>norm(c.prompt))).size,size)
  }
  const missed=Array.from(draw(rows,{mode:'missed'}));assert.ok(missed.length&&missed.every(x=>x.missed))
  const avoid=new Set(rows.slice(0,20).map(x=>x.item))
  const fresh=Array.from(draw(rows,{avoid})).slice(0,20);assert.ok(fresh.every(x=>!avoid.has(x.item)))
  const selected=rows.find(x=>x.source==='sentence')
  const round=await makeRound({bank,pool:[{...selected,last:{variant:0}}],size:5})
  assert.equal(round.cards.length,1);assert.equal(round.cards[0].variant,1)
})
test('spacing, lifetime stats and LATEST source result',()=>{
  const now=Date.now(),r=rows[0]
  const e={id:'1',source:r.source,run:'run',item:r.item,ok:true,at:now}
  const s=summarise([{...e,id:'3',at:now+2},e,{...e,id:'2',at:now+1}])
  assert.equal(s.best,3);assert.equal(s.correct,3);assert.equal(s.items.get(e.item).due,now+2+day*7)
  assert.equal(enrich([r],s,now+day)[0].due,false)
  assert.equal(enrich([r],s,now+day*8)[0].due,true)
  assert.equal(enrich([{...r,at:now+10,ok:false}],s,now+day)[0].missed,true)
})
test('100,000-item history is sampled without replacement',()=>{
  const many=Array.from({length:100000},(_,i)=>({key:'flash/'+i,source:'flash',ok:i%2===0,at:Date.now()-day*(i%47)}))
  const full=enrich(many,summarise([]))
  assert.equal(new Set(full.map(x=>x.item)).size,many.length)
  const it=draw(full,{random:seeded('100k')})
  const picked=Array.from({length:20},()=>it.next().value)
  assert.equal(new Set(picked.map(x=>x.item)).size,20)
  assert.equal(itemKey('flash/98'),full[98].item)
})

import {weekOf,highlights} from '../../eddy-review/insights.mjs'
import {Journal} from '../../eddy-review/journal.mjs'
import {unpack} from '../../eddy-review/decode.mjs'
import {gzipSync} from 'node:zlib'
test('HK day boundary, rolling window, overlapping phrases and safe display',()=>{
  const now=Date.parse('2026-12-25T16:03:00.000Z')
  const days=weekOf([{at:now,ok:true},{at:now-4*60000,ok:false},{at:now-8*day,ok:true}],now)
  assert.equal(days.length,7);assert.equal(days[5].label,'12/25')
  assert.equal(days[5].right,0);assert.equal(days[5].total,1)
  assert.equal(days[6].right,1);assert.equal(days.reduce((n,x)=>n+x.total,0),2)
  const escape=x=>x.replaceAll('<','&lt;')
  assert.equal(highlights('<img> go home', ['go','go home'],escape),'&lt;img> <mark>go home</mark>')
})
test('student names are exact and older finalStatus records work',()=>{
  const h=fixture()
  const a={deckId:'ielts/writing/task',studentName:'Learner',cardAttempts:[{count:2,front:'propose',meaning:'提出',finalStatus:'red'}]}
  h.flash([{...a,studentName:'Learner!'},{...a,studentName:'learner'}])
  assert.equal(h.rows.size,0)
  h.flash([a]);assert.equal(get(h)[0].ok,false)
  h.synonyms([{question_key:'1-1',mastered:true}]);assert.equal(h.rows.size,1)
})
test('does not load locked systems and does not infer question activity from total scores',async()=>{
  const person={id:'disabled',name:'Disabled',access:{'system:eddy-review.html':false}}
  let calls=0
  const fail=async()=>{calls++;throw Error('must be locked')}
  const state=await loadHistory(bank.catalog,person,{attempts:fail,rpc:fail},new AbortController().signal)
  assert.equal(calls,0);assert.deepEqual(state.rows,[])
  assert.equal(Object.keys(state.status).length,10)
  assert.ok(Object.values(state.status).every(v=>v==='locked'))
  const h=fixture()
  h.attempts('sentence',[{lessonId:'ss1',correct_count:49,status:'completed'}])
  assert.equal(h.rows.size,0);assert.equal(h.omitted.sentence,1)
})
test('partial source history with a repeated page stops and shows a warning',async()=>{
  const api={rpc:async()=>{throw Error()},attempts:async(s,page)=>{
    if(s!=='proverbs')throw Error()
    return {hasMore:true,attempts:[{id:'constant',lessonId:'proverb-01',result:{correctIds:['proverb-01-q01']}}]}
  }}
  const state=await loadHistory(bank.catalog,person,api,new AbortController().signal)
  assert.equal(state.status.proverbs,'partial');assert.equal(state.rows.length,1)
})
test('journal permits only review metadata, handles replay and rejects stalled cursors',async()=>{
  const c=new AbortController(),sent=[]
  const e={id:crypto.randomUUID(),source:'writing',item:'ab'.repeat(12),at:Date.now(),run:crypto.randomUUID(),ok:true,variant:1}
  const api={rpc:async(name,input)=>{
    sent.push(input)
    assert.equal(name,'eddy_review_sync')
    return [{...e,seq:1}]
  }}
  const j=new Journal('one',api,c.signal)
  await j.record({...e,model:'private',teacher:'private'})
  assert.deepEqual(sent[0].p_events,[e]);assert.equal(j.remote,true)
  await j.record(e);assert.equal(j.events.length,1)
  await j.sync();assert.equal(j.remote,false);assert.equal(j.cursor,1)
  c.abort();await j.record({...e,id:crypto.randomUUID()});assert.equal(j.events.length,1)
})
test('reads gzipped parts and transparent content decoding with the same parser',async()=>{
  const body=Buffer.from(JSON.stringify({sample:'英語'}))
  assert.deepEqual(await unpack(gzipSync(body)),await unpack(body))
})
