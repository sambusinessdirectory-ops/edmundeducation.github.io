// Full structural audit. It cannot certify the semantics of each distractor.
import {strict as assert} from 'node:assert'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {norm,deal,flashVariants,seeded} from '../../eddy-review/questions.mjs'
const dir=(process.env.EDDY_CANDIDATE||'workers/edmund-eddy-review-bank/public/bank')+'/'
const read=name=>fs.readFileSync(dir+name+'.bin')
const index=JSON.parse(gunzipSync(read('catalog'))).sources
const coverage=JSON.parse(fs.readFileSync(dir+'coverage.json'))
const counts={},missing=[],sizes={},seeds=seeded('audit')
const groups=new Map()
const keys=new Map()
for(const [source,units] of Object.entries(index)) {
  counts[source]={units:0,items:0,forms:0}
  for(const [unit,meta] of Object.entries(units)){
    const g=groups.get(meta.part)||[]
    g.push({source,unit,meta})
    groups.set(meta.part,g)
  }
}
assert.equal(groups.size,coverage.parts)
assert.equal(fs.readdirSync(dir).filter(f=>f.endsWith('.bin')).length,groups.size+1)
function inspect(form,source,key){
  const {prompt,task,choices,reasons}=form
  assert.ok(norm(prompt)&&norm(task),key)
  assert.ok(choices.length>=2&&choices.length<=4,key)
  assert.ok(choices.every(x=>typeof x==='string'&&norm(x)),key)
  assert.equal(new Set(choices.map(norm)).size,choices.length,key)
  assert.ok(!reasons||reasons.length===choices.length,key)
  assert.ok(!JSON.stringify(form).includes('[object Object]'),key)
  assert.ok(!choices.some(x=>/^(null|undefined)$/i.test(x)),key)
  if(source!=='flash'){
    const cue=JSON.stringify([source,task,norm(prompt)])
    const prev=keys.get(cue)
    if(prev){
      for(const list of prev){
        assert.ok(!list.slice(1).includes(norm(choices[0]))&&!choices.slice(1).map(norm).includes(list[0]),'Conflicting answers for '+key)
      }
      prev.push(choices.map(norm))
    }else keys.set(cue,[choices.map(norm)])
  }
  const dealt=deal(form,seeds)
  assert.equal(dealt.choices[dealt.correct],choices[0],key)
  if(reasons)assert.equal(dealt.reasons[dealt.correct],reasons[0],key)
  sizes[choices.length]=(sizes[choices.length]||0)+1
  counts[source].forms++
}
for(const [name,refs] of groups){
  const bytes=read(name)
  assert.equal(createHash('sha256').update(bytes).digest('hex').slice(0,20),name)
  const blob=JSON.parse(gunzipSync(bytes))
  assert.equal(Object.keys(blob).length,refs.length)
  for(const {source,unit,meta} of refs){
    const group=blob[source+'/'+unit]
    assert.equal(group.unit,unit)
    const items=group.items
    counts[source].units++
    if(source==='flash'){
      assert.ok(!/^(custom-setup|student-custom)\//.test(unit))
      assert.equal(items.length,meta.count)
      const pool=items.slice(0,100).map(([front,meaning])=>({front,meaning}))
      for(const [i,[front,meaning,example,details]] of items.entries()){
        counts.flash.items++
        const key=unit+'/'+i
        const forms=flashVariants({front,meaning,example,details},pool,key)
        if(!forms.length)missing.push(key)
        for(const form of forms)inspect(form,source,key)
      }
    }else{
      assert.deepEqual(Object.keys(items),meta.ids)
      for(const [id,forms] of Object.entries(items)){
        const key=source+'/'+unit+'/'+id
        counts[source].items++
        assert.ok(forms.length,key)
        if(['polysemy','native','advanced'].includes(source))assert.ok(meta.marks[id]?.length,key)
        for(const form of forms)inspect(form,source,key)
      }
    }
  }
}
for(const [s,record] of Object.entries(counts)){
  const expected=coverage.sources[s]
  assert.equal(record.units,expected.units)
  assert.equal(record.items,expected.cards??expected.eligible)
  if(s!=='flash')assert.equal(record.forms,expected.forms)
}
console.table(counts)
console.log({sizes,unableToGenerateFromOwnDeck:missing.length,missingExamples:missing.slice(0,4)})
assert.equal(coverage.skipped.length,0)
if(process.env.EDDY_AUDIT)fs.writeFileSync(process.env.EDDY_AUDIT,JSON.stringify({counts,sizes,missing},null,2)+'\n')
assert.equal(missing.length,0,'Some flashcards need a new question format')
