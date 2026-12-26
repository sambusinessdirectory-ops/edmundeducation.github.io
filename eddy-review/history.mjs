import {clean,norm,seedFor} from './questions.mjs'

export const courses={
  flash:['Flashcards','學習卡','flashcards'],
  sentence:['Sentence Structure','句子結構','sentence-structure'],
  idioms:['Idioms','慣用語','idiom-system'],
  proverbs:['Proverbs','諺語','proverb-system'],
  synonyms:['Synonyms','同義詞','synonyms-system'],
  polysemy:['Polysemy','一字多義','polysemy-lab'],
  native:['Native English','自然英文','natural-english'],
  writing:['Writing Advice','寫作建議','writing-submission'],
  advanced:['Super Native English','進階自然英文','advanced-native'],
  common:['Common Expressions','常用語','common-expression']
}
export const systems=['speaking','written','rhetorical-speaking','rhetorical-writing','professional-message','business-speaking']
export function sourceUrl(source,unit=''){
  const [book,lesson]=unit.split('/')
  const page=source==='common'?'common-expression-'+book:courses[source][2]
  const parameter=({flash:'deck',sentence:'lesson',idioms:'lesson',proverbs:'lesson',common:'lesson',
    polysemy:'module',native:'module',advanced:'module',synonyms:'module'})[source]
  const value=source==='common'?lesson:unit
  return page+'.html'+(value&&parameter?'?'+parameter+'='+encodeURIComponent(value):'')
}
// Follow the same parent, child and deep-link exclusions as the learning portal.
export function allowed(access,source,unit='',exercise=''){
  if(!access||access['system:eddy-review.html']===false)return false
  const url=sourceUrl(source,unit)
  if(access['system:'+url.split('?')[0]]===false||access['resource:/'+url]===false)return false
  if(source==='writing'&&exercise&&access['resource:/writing-submission.html?exercise='+encodeURIComponent(exercise)]===false)return false
  if(source==='flash'&&unit){
    const [parent,child]=unit.split('/')
    if((access[parent]??['student-custom','conversational-english','bookmarks'].includes(parent))!==true)return false
    if(child && access[parent+(parent==='synonyms'?'/':'-')+(child==='paper-3'?'paper3':child)]===false)return false
  }
  return true
}
export function millis(value) {
  const n=typeof value==='number'?value:Date.parse(value||'')
  return Number.isFinite(n)&&n>0?n:0
}
const asList=value=>Array.isArray(value)?value:[]
const tokenise=value=>seedFor(value).toString(36)+'-'+seedFor('second/'+value).toString(36)
export class History {
  constructor(catalog,person){
    this.catalog=catalog.sources
    this.person=person
    this.rows=new Map()
    this.omitted={}
  }
  omit(s){this.omitted[s]=(this.omitted[s]||0)+1}
  add(source,unit,id,at,ok,extra={}){
    if(!id||!unit||!allowed(this.person.access,source,unit,extra.exercise))return
    const lesson=this.catalog[source]?.[unit]
    if(source!=='flash'&&source!=='writing'&&!lesson?.ids?.includes(id)){this.omit(source);return}
    const key=JSON.stringify([source,unit,id])
    const prev=this.rows.get(key)
    const time=millis(at)
    if(prev && (prev.at>time||prev.at===time&&ok==null&&prev.ok!=null))return
    this.rows.set(key,{source,unit,id,key,at:time,ok,...extra})
  }
  attempts(source,rows){
    for(const a of rows) {
      const unit=a.lessonId||a.lesson_id
      let r=a.result
      if(typeof r==='string'){try{r=JSON.parse(r)}catch{r=null}}
      const at=a.completedAt||a.completed_at||a.updatedAt||a.updated_at||a.startedAt||a.started_at
      const checked=new Map()
      for(const round of asList(r?.rounds)){
        const yes=new Set(asList(round.correctIds)),no=new Set(asList(round.incorrectIds))
        for(const id of new Set([...asList(round.checkedIds),...yes,...no])){
          checked.set(id,{at:round.submittedAt||at,ok:yes.has(id)?true:no.has(id)?false:null})
        }
      }
      for(const [id,v] of Object.entries(r?.questionState||{})){
        if(['correct','wrong'].includes(v?.status)){
          const ok=v.status==='correct'
          const old=checked.get(id)
          checked.set(id,{at:old?.ok===ok?old.at:at,ok})
        }
      }
      for(const id of asList(r?.correctIds))if(!checked.has(id))checked.set(id,{at,ok:true})
      if(!checked.size && (Number(a.correctCount??a.correct_count)>0||a.status==='completed'))this.omit(source)
      for(const [id,x] of checked)this.add(source,unit,id,x.at,x.ok)
    }
  }
  bonus(source,storage){
    for(const [unit,lesson] of Object.entries(this.catalog[source])){
      try {
        if(source==='idioms'){
          const ids=JSON.parse(storage.getItem('idiom-compass-bonus:v1:'+this.person.id+':'+unit)||'[]')
          for(const id of asList(ids))this.add(source,unit,id,0,true)
        }else if(source==='proverbs'){
          const key='edmund-proverb-compass:2026-10-28.1:'+encodeURIComponent(this.person.id)+':'+unit
          const obj=JSON.parse(storage.getItem(key)||'{}')
          for(const [id,i] of Object.entries(obj.selections||{})){
            if(lesson.ids.indexOf(id)>=50&&Number.isInteger(i)&&i>=0&&i<4)this.add(source,unit,id,obj.savedAt,null)
          }
        }
      }catch{/* Offline cache unavailable. The server history still applies. */}
    }
  }
  flash(attempts){
    for(const a of asList(attempts)){
      // Match the course's exact identity comparison. Quiz punctuation rules do not apply.
      if(!a?.studentName||a.studentName!==this.person.name)continue
      let found=false
      const outcomes=asList(a.cardOutcomes)
      const seen=new Set()
      for(const x of [...outcomes,...asList(a.cardAttempts)]){
        const status=x?.status||x?.finalStatus
        if(!['green','red'].includes(status)&&!(Number(x?.count)>0))continue
        const unit=x.deckId||a.deckId
        if(typeof unit!=='string'||!unit||!allowed(this.person.access,'flash',unit))continue
        const i=x.index!=null&&x.index!==''?Number(x.index):-1
        const front=clean(x.front),meaning=clean(x.meaning)
        const bound=this.catalog.flash?.[unit]?.count
        // Never substitute today's text for an old index with no evidence of identity.
        if(!front||(!meaning&&!(Number.isInteger(i)&&i>=0&&i<bound))){this.omit('flash');continue}
        const id=tokenise(norm(front)+'\n'+norm(meaning))
        const identity=unit+':'+id
        if(seen.has(identity)&&!x.status)continue
        found=true;seen.add(identity)
        this.add('flash',unit,id,x.answeredAt||x.updatedAt||a.completedAt||a.updatedAt||a.startedAt,
          status==='green'?true:status==='red'?false:null,{front,meaning,index:i})
      }
      if(!found&&!outcomes.length&&!a.cardAttempts?.length&&(a.green||a.red||a.answeredCount))this.omit('flash')
    }
  }
  expressions(book,payload){
    for(const x of asList(payload?.questionActivity||payload?.question_activity)){
      const at=x.completedAt||x.completed_at
      if(at)this.add('common',book+'/'+(x.lessonId||x.lesson_id),x.questionId||x.question_id,at,true)
    }
    for(const row of asList(payload?.states)){
      const state=row.state||{},unit=book+'/'+(row.lesson_id||state.lessonId)
      for(const [id,x] of Object.entries(state.answers||{})){
        if(Number(x.attempts)>0||clean(x.checkedAnswer))this.add('common',unit,id,x.updatedAt||state.updatedAt||row.updated_at,x.correct===true)
      }
    }
  }
  synonyms(rows){
    for(const r of rows){
      if(!(Number(r.attempts)>0))continue
      const id=r.question_key||''
      const unit=/^\d+-\d+$/.test(id)?'important':/^social-\d+-\d+$/.test(id)?'social-media':id.replace(/-\d+-\d+$/,'')
      this.add('synonyms',unit,id,r.updated_at,r.last_correct??r.mastered??null)
    }
  }
  events(isPoly,events){
    for(const e of asList(events)){
      if(e.kind!=='answer'||!e.question)continue
      const unit=e.module||(isPoly?'show':'scoop'), id=e.question
      const source=isPoly?'polysemy':this.catalog.advanced[unit]?'advanced':'native'
      const mark=this.catalog[source]?.[unit]?.marks?.[id]
      let ok=typeof e.correct==='boolean'?e.correct:null
      if(mark&&e.choice!=null){
        if(isPoly)ok=ok===true||e.choice===mark[0]||!!(mark[1]&&mark[1]===e.choice&&millis(e.at)<millis(mark[2]))
        else if(mark[0]==='*')ok=null
        else if(ok==null)ok=mark.map(norm).includes(norm(e.choice))
      }
      this.add(source,unit,id,e.at,ok)
    }
  }
  writing(rows){
    for(const r of rows){
      if(!r.id||!r.unit||!r.at||!clean(r.model))continue
      this.add('writing',r.unit,r.id,r.at,null,{model:clean(r.model),original:clean(r.original),
        comment:clean(r.comment),exercise:r.exercise||''})
    }
  }
}
