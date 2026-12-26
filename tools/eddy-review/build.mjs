// Run from the repository root with Node 22. Only published curriculum is read.
// No credentials, requests to a live database, or student files are used.
import fs from 'node:fs'
import vm from 'node:vm'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {clean,norm,question,contrast,recall,seeded,shuffle,exactGap} from '../../eddy-review/questions.mjs'
import {PROVERB_COMPASS} from '../../proverb-compass-data.mjs'
import {catalog,legacyCatalog} from '../../synonyms/lesson-catalog.mjs'
import {importantModule} from '../../synonyms/important-data.mjs'
import {socialMediaModule} from '../../synonyms/social-media-data.mjs'
import * as poly from '../../polysemy-lab/core.mjs'
import {targetPatterns} from '../../natural-english/advanced-display.mjs'
import {patternQuestion,expressionGap} from './patterns.mjs'
import * as native from '../../natural-english/catalogue.mjs'
process.chdir(fileURLToPath(new URL('../../',import.meta.url)))
const dest=process.env.EDDY_CANDIDATE||'workers/edmund-eddy-review-bank/public/bank'
fs.mkdirSync(dest,{recursive:true})
const read=f=>fs.readFileSync(f,'utf8')
const json=f=>JSON.parse(read(f))
const window={}
const context=vm.createContext({window,console})
const load=f=>vm.runInContext(read(f),context,{filename:f,timeout:20000})
const encode=obj=>gzipSync(Buffer.from(JSON.stringify(obj)),{level:7})
const index={version:1,sources:{}}, reports={},skipped=[]
// A cue used in two lessons may have two accepted answers. Never grade one as
// wrong for the other. Mark these while compiling, then check only affected files.
const answers=new Map(),ambiguous=new Set()
const cueKey=(s,f)=>JSON.stringify([s,f.task,norm(f.prompt)])
function register(source,key,card){
  const cue=cueKey(source,card),value=norm(card.choices[0])
  const prior=answers.get(cue)
  if(!prior)answers.set(cue,{key,value})
  else if(prior.value!==value||prior.accepted){
    prior.accepted??=new Set([prior.value])
    prior.accepted.add(value)
    ambiguous.add(prior.key);ambiguous.add(key)
  }
}
let batch={},batchSize=0
function flush(){
  if(!batchSize)return
  const blob=encode(batch)
  const name=createHash('sha256').update(blob).digest('hex').slice(0,20)
  fs.writeFileSync(dest+'/'+name+'.bin',blob)
  for(const [key,data] of Object.entries(batch))index.sources[data.source][data.unit].part=name
  batch={};batchSize=0
}
function group(source,unit,title,samples,options={}) {
  const entries=index.sources[source]??={}
  const report=reports[source]??={units:0,examined:0,eligible:0,forms:0}
  const key=source+'/'+unit
  if(Object.hasOwn(entries,unit))throw Error('Repeated unit '+key)
  const items={},ids=[],marks={}
  for(const [id,forms,mark] of samples){
    report.examined++
    const cards=forms.filter(Boolean)
    if(!cards.length){skipped.push([source,unit,id]);continue}
    if(!id||Object.hasOwn(items,id))throw Error('Repeated or missing ID '+key+' '+id)
    for(const form of cards)register(source,key,form)
    items[id]=cards
    report.forms+=cards.length
    report.eligible++
    ids.push(id)
    if(mark)marks[id]=mark
  }
  report.units++
  entries[unit]={ids,...(Object.keys(marks).length?{marks}:{}),...options}
  batch[key]={source,unit,title,items}
  batchSize+=JSON.stringify(batch[key]).length
  if(batchSize>=240000)flush()
}
function swap(q,task,answer,choices,why=[],hint,explain) {
  const at=choices.findIndex(x=>norm(x)===norm(answer))
  if(at<0)return null
  const rest=shuffle(choices.map((_,i)=>i).filter(i=>i!==at),seeded(q.id||q.prompt))
  return question({task,prompt:q.prompt,answer,others:rest.map(i=>choices[i]),notes:[why[at],...rest.map(i=>why[i])],hint,explain})
}
function pairForms(unit, qs, task, title) {
  const models=qs.map(q=>q.answer||q.answerEn)
  const highlights=qs.map(q=>q.highlight).filter(Boolean)
  return qs.map(q=>{
    const answer=q.answer||q.answerEn, prompt=q.prompt||q.promptEn
    const others=contrast(answer,models,unit+q.id,q.acceptedAnswers||[])
    const forms=[patternQuestion(q,title),question({task,prompt,answer,others,hint:q.promptZh,explain:q.answerZh,min:3})]
    const gap=exactGap(answer,q.highlight)
    if(gap){
      const item=question({task:'按原意補回課文中的表達',prompt:gap,answer:q.highlight,others:contrast(q.highlight,highlights,q.id),explain:answer,min:3})
      if(item)item.cue=clean(q.promptZh||q.answerZh||prompt)
      forms.push(item)
    }
    if(q.answerZh && norm(q.answerZh)!==norm(answer)&&q.answerZh.length>3) forms.push(question({task:'哪句英文對應這句中文？',prompt:q.answerZh,answer,others,explain:prompt,min:3}))
    if(!forms.some(Boolean))forms.push(recall(answer,q.id,prompt))
    return [q.id,forms]
  })
}
// Compile original lesson IDs including the first four and later additions.
const ss='assets/sentence-structure/library/'
for(const row of json(ss+'manifest.json').lessons){
  const l=json(ss+row.detail)
  group('sentence',l.id,l.titleEn||l.title,pairForms(l.id,l.questions,'哪句用上所學句式，並保留原意？',l.titleEn||l.title))
}
flush()
for(const file of ['common-expression-system-data','common-expression-system-imported-data'])load(file+'.js')
for(const [key,book] of Object.entries(window.EDMUND_COMMON_EXPRESSION_DATA.systems)){
  for(const l of book.lessons) group('common',key+'/'+l.id,book.titleZh+' · '+l.titleEn,
    pairForms(l.id,l.questions,'哪個改寫保留原意，又用上課文的常用語？',l.titleEn))
}
flush()
for(const file of ['idiom-system-data','idiom-first-five-curation','idiom-compass-06-30-curation','idiom-compass-06-30-bonus','idiom-compass-31-curation','idiom-compass-32-108-curation','idiom-compass-109-138-curation','idiom-compass-guide-zh'])load(file+'.js')
// Reuse the existing lesson-specific foils and explanations for the first 30 lessons.
const code=read('idiom-system.js')
const start=code.indexOf('const COMPASS_DETAIL_SWAPS'),end=code.indexOf('function compassMcHighlightedOptions')
if(start<0||end<=start)throw Error('Check Idiom Compass source boundaries')
const idiomOptions=vm.runInContext(code.slice(start,end)+'\ncompassMcOptions',context)
const idioms=window.EDMUND_IDIOM_SYSTEM_DATA.lessons
const idiomNames=idioms.map(l=>l.titleEn)
for(const l of idioms){
  const support=window.EDMUND_IDIOM_COMPASS[l.id]
  const qs=[...l.questions,...(support?.bonusPractice||[])]
  group('idioms',l.id,l.titleEn,qs.map(q=>{
    const mc=idiomOptions(q,l)
    const forms=[]
    if(mc?.options?.[mc.correctAt])forms.push(swap(q,'哪句準確地用上慣用語？',mc.options[mc.correctAt],mc.options,mc.rationales,q.promptZh,q.answerZh))
    if(!forms.some(Boolean))forms.push(question({task:'哪一句是這段話的慣用語改寫？',prompt:q.prompt,answer:q.answer,others:contrast(q.answer,qs.map(i=>i.answer),q.id),explain:q.answerZh,hint:q.promptZh,min:3}))
    if(l.titleEn&&!norm(q.prompt).includes(norm(l.titleEn)))forms.push(question({task:'課文用哪個慣用語表達這個意思？',prompt:q.prompt,answer:l.titleEn,others:contrast(l.titleEn,idiomNames,q.id),explain:q.answer,hint:q.promptZh}))
    return [q.id,forms]
  }))
}
flush()
for(const l of Object.values(PROVERB_COMPASS)){
  group('proverbs',l.id,l.titleEn,l.items.map(q=>{
    const right=q.options.find(x=>x.correct)
    const forms=[swap({...q,prompt:q.promptEn},'哪個改寫保留了故事細節和諺語的意思？',right.text,q.options.map(x=>x.text),q.options.map(x=>x.reasonZh),q.promptZh)]
    if(!norm(q.promptEn).includes(norm(l.titleEn)))forms.push(question({task:'課文用哪句諺語形容這個情境？',prompt:q.promptEn,answer:l.titleEn,others:contrast(l.titleEn,Object.values(PROVERB_COMPASS).map(p=>p.titleEn),q.id),hint:q.promptZh,explain:right.text}))
    return [q.id,forms]
  }))
}
flush()
for(const row of [{id:'important',...importantModule},{id:'social-media',...socialMediaModule},...catalog,...legacyCatalog]){
  const l=row.words?row:json(new URL('../../synonyms/'+row.dataFile,import.meta.url))
  if(l.id!==row.id)throw Error('Mismatched synonym unit')
  const prefix=l.id==='important'?'':l.id==='social-media'?'social-':l.id+'-'
  group('synonyms',l.id,l.headword||l.title,l.words.flatMap((word,i)=>word.exercises.map((q,j)=>{
    const id=prefix+(i+1)+'-'+(j+1), blank=/_+/.test(q.upgrade)
    const prompt=blank?q.upgrade:q.original
    const task=blank?'按句意選出最合適的用字':'依照課文，哪個詞最適合替換「'+(l.headword||l.title)+'」？'
    const forms=[swap({id,prompt},task,q.answer,q.options.map(o=>o.text),q.options.map(o=>o.explanation),q.zh)]
    if(word.meaning&&norm(q.answer)===norm(word.word)&&!norm(word.meaning).includes(norm(q.answer))){
      const item=question({task:'根據課文的中文解釋，選出對應的同義詞',prompt:word.meaning,answer:q.answer,others:shuffle(q.options.map(o=>o.text),seeded(id+'meaning')),hint:q.zh,explain:q.options.find(o=>o.text===q.answer)?.explanation,min:4})
      if(item)item.cue=clean(blank?q.upgrade:exactGap(q.upgrade,q.answer)||q.original)
      forms.push(item)
    }
    return [id,forms]
  })))
}
flush()
for(const initial of poly.modules){
  const l=await poly.loadModule(initial.id)
  const labels=new Map([...l.senses,...(l.mcqMeanings||[])].map(x=>[x.id,x.title]))
  group('polysemy',l.id,l.word,l.questions.map(q=>{
    const correct=q.correctOption||q.sense
    const ids=q.options.filter(id=>labels.has(id)&&(!q.acceptedSenses?.includes(id)||id===correct))
    const forms=[swap({id:q.id,prompt:q.en},'「'+l.word+'」在這句話中是甚麼意思？',labels.get(correct),ids.map(id=>labels.get(id)),ids.map(id=>q.optionReasons?.[id]),'',q.explanation||q.zh)]
    if(forms[0]&&q.targets?.length)forms[0].highlight=q.targets.filter(t=>typeof t==='string'&&t.length<65).slice(0,4)
    if(q.zh&&/[\u3400-\u9fff]/.test(q.zh)&&q.zh.length>5&&q.en.length<220){
      const foils=l.questions.filter(x=>x.sense!==q.sense&&norm(x.zh)!==norm(q.zh)&&x.en)
      forms.push(question({task:'按中文句意，找出「'+l.word+'」的對應用法',prompt:q.zh,answer:q.en,others:shuffle(foils,seeded(q.id)).map(x=>x.en),explain:q.explanation,min:4}))
    }
    return [q.id,forms,[correct,q.previousCorrectOption||'',q.answerRevisedAt||'']]
  }))
}
flush()
// Keep multi-answer and open-ended items out of single-answer grading.
// They can test recall of a *specific* attested model instead.
const advancedTitles=native.modules.filter(x=>x.course==='advanced-native').map(x=>x.titleEn)
let titleIndex=-1
for(const initial of native.modules){
  const l=await native.hydrateModule(initial.id)
  const source=l.course==='advanced-native'?'advanced':'native'
  if(source==='advanced')titleIndex++
  group(source,l.id,l.titleEn||l.titleZh||l.id,l.questions.map(q=>{
    const s=l.steps.find(s=>s.questions?.includes(q.id))||{}
    const answer=q.answers[0],forms=[]
    const example=s.sentence||s.displayModel||s.model||''
    if(q.allCorrect&&q.golden&&q.options.includes(q.golden)){
      forms.push(swap({id:q.id,prompt:q.prompt},'這些回應都可以，哪一句用了本課的金句？',q.golden,q.options,q.options.map(o=>q.optionZh?.[o]),q.promptZh,q.explanation))
    } else if(q.type==='open'&&source==='advanced'){
      const nearby=advancedTitles.slice(Math.max(titleIndex-45,0),titleIndex+46)
      forms.push(expressionGap(q,targetPatterns[l.id],nearby))
    } else if(q.type==='mc'&&!q.allCorrect&&q.answers.length===1){
      const prompt=clean(q.prompt).replace(/先只聽示範句。|先只聽英文。|只聽一個商店標籤。/gu,'').replace(/聽[完過]後/g,'讀完後')
      const context=example&&!q.options.includes(example)?example:''
      forms.push(swap({id:q.id,prompt:context?context+'  ·  '+prompt:prompt},'選出符合語境的意思或說法',answer,q.options,q.options.map(x=>q.optionZh?.[x]),'',q.explanation))
    } else if(q.type==='blank'){
      const pool=l.questions.filter(x=>x.type==='blank').flatMap(x=>x.answers)
      forms.push(question({task:q.prompt,prompt:[q.before,'____',q.after].join(' '),answer,others:contrast(answer,pool,q.id,q.answers),also:q.answers,hint:q.hint,explain:q.explanation,min:3}))
    }
    if(!forms.some(Boolean)){
      for(const model of [...q.answers,example]){
        const c=recall(model,q.id,q.prompt,q.explanation||model)
        if(c){forms.push(c);break}
      }
    }
    if(!forms.some(Boolean)&&l.id==='dressing'){
      forms.push(question({task:'沙律醬 · 按原句填空',prompt:[q.before,'____',q.after].join(' '),answer,others:answer==='dressing'?['menu','portion','bowl']:['salad bar','side salad','salad bowl'],explain:q.explanation}))
    }
    if(!forms.some(Boolean)&&q.type==='open'){
      const alternatives={
        'native-007':['Do you have this in a small?','Do you have this in a medium?','Do you have this in a large?','Do you have this in an extra large?'],
        'native-008':['Do you have this in white?','Do you have this in navy?','Do you have this in grey?'],
        'native-009':['Can you turn off the AC?', 'Can you turn up the heat?', 'Can you close the window?'],
        'native-014':["I'll go first.",'Wait outside, please.','Shall we go back?'],
        'native-048':['Come in!',"It's free!",'Nobody is here!']
      }
      forms.push(question({task:'按情境選出最合適的英文回應',prompt:q.prompt,answer,others:alternatives[l.id]||[],also:q.answers,explain:q.explanation}))
    }
    if(forms[0]&&q.allCorrect)forms[0].hint='本課表達 · '+l.titleEn
    const mark=q.type==='open'?['*']:q.answers
    return [q.id,forms,mark]
  }))
}
flush()
const suppressed={}
for(const file of fs.readdirSync(dest).filter(f=>/^[0-9a-f]{20}\.bin$/.test(f))){
  const keys=[...ambiguous].filter(key=>{
    const pos=key.indexOf('/')
    return index.sources[key.slice(0,pos)][key.slice(pos+1)].part+'.bin'===file
  })
  if(!keys.length)continue
  const data=JSON.parse(gunzipSync(fs.readFileSync(dest+'/'+file)))
  let changed=false
  for(const key of keys){
    const {items,source}=data[key]
    for(const [id,forms] of Object.entries(items)){
      const safe=forms.filter(form=>{
        const accepted=answers.get(cueKey(source,form)).accepted
        return !accepted||!form.choices.slice(1).some(x=>accepted.has(norm(x)))
      })
      if(!safe.length)throw Error('Needs a different question for '+key+' '+id)
      if(safe.length<forms.length){
        changed=true
        suppressed[source]=(suppressed[source]||0)+(forms.length-safe.length)
        reports[source].forms-=forms.length-safe.length
        items[id]=safe
      }
    }
  }
  if(changed){batch=data;batchSize=1;flush()}
}
answers.clear()
load('flashcards-data-catalog.js')
const catalogue=window.EDMUND_FLASHCARD_DATA_CATALOG
const decks=Object.entries(catalogue).filter(([key])=>!key.startsWith('custom-setup/')&&!key.startsWith('student-custom/'))
const files=new Set(decks.map(([,v])=>v.u.split('?')[0]))
let count=0
for(const file of files) {
  const seeds={}
  vm.runInNewContext(read(file),{window:seeds},{filename:file,timeout:20000})
  for(const [unit,v] of decks.filter(([,v])=>v.u.split('?')[0]===file)){
    const cards=Object.values(seeds).find(s=>Array.isArray(s[unit]))?.[unit]
    if(!cards)throw Error('Missing curriculum seed for '+unit)
    const list=cards.map(c=>{
      const front=clean(c.front),meaning=clean(c.meaning)
      const examples=Array.isArray(c.examples)?c.examples:[]
      const example=examples.find(x=>exactGap(x.en,c.front))||examples[0]
      const row=[front,meaning,clean(example?.en)]
      if(unit.startsWith('government/concept-logic-arguments/')){
        // Each concept is a sequence of Chinese clozes, not a term/definition pair.
        const pairs=examples.flatMap(x=>{
          const prompt=clean(x.en).replace('例子填空：','例子：')
          const parts=prompt.split(/_{2,}/).map(t=>t.trim()),full=clean(x.zh)
          if(parts.length<2||!full.startsWith(parts[0])||!full.endsWith(parts.at(-1)))return []
          let pos=parts[0].length
          const words=[]
          for(let i=1;i<parts.length;i++){
            const at=i===parts.length-1?full.length-parts[i].length:full.indexOf(parts[i],pos+1)
            if(at<=pos)return []
            words.push(full.slice(pos,at).trim())
            pos=at+parts[i].length
          }
          return [[prompt,words.join(' ／ '),full]]
        })
        row.push({pairs})
      }else if(example?.zh&&norm(front)===norm(meaning))row.push({translation:clean(example.zh)})
      return row
    })
    const source='flash', key=source+'/'+unit
    ;(index.sources.flash??={})[unit]={count:list.length}
    batch[key]={source,unit,title:unit,items:list}
    count+=list.length;batchSize+=JSON.stringify(list).length
    if(batchSize>=170000)flush()
  }
}
flush()
reports.flash={units:Object.keys(index.sources.flash).length,cards:count}
fs.writeFileSync(dest+'/catalog.bin',encode(index))
const used=new Set(Object.values(index.sources).flatMap(s=>Object.values(s).map(l=>l.part+'.bin')))
for(const f of fs.readdirSync(dest))if(/^[0-9a-f]{20}\.bin$/.test(f)&&!used.has(f))fs.unlinkSync(dest+'/'+f)
const report={sources:reports,parts:used.size,skipped,suppressed}
fs.writeFileSync(dest+'/coverage.json',JSON.stringify(report,null,2)+'\n')
console.table(reports)
console.log('Published',used.size,'parts. Skipped',skipped.length,skipped.slice(0,5))
