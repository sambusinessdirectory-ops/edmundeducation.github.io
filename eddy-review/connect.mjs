import {History,allowed,systems} from './history.mjs'
const endpoints={
  idioms:'https://edmund-idiom-system.edmundeducation.workers.dev',
  proverbs:'https://edmund-proverb-system.edmundeducation.workers.dev',
  sentence:'https://edmund-sentence-structure.edmundeducation.workers.dev'
}
const SESSION='edmund-universal-student-session-v1'
export function candidate(){
  try {
    const s=window.EdmundSystemNav?.getStudentSession?.()||JSON.parse(sessionStorage.getItem(SESSION)||'null')
    return s?.role==='student'&&s.token&&s.impersonatedByAdmin!==true?s:null
  }catch{return null}
}
const script=(src,integrity)=>new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  if(integrity){tag.integrity=integrity;tag.crossOrigin='anonymous'}
  tag.onload=resolve;tag.onerror=reject;tag.src=src
  document.head.append(tag)
})
let clientPromise
async function init(){
  if(!window.EDMUND_SUPABASE)await script('supabase-config.js')
  if(!window.supabase)await script('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.8/dist/umd/supabase.js','sha384-M65KxMm/JqBppck6onbmAgPVMBHrmPCf1L17Q+71EcvI9/VVI8j5cqoxQf6lj6h2')
  const cfg=window.EDMUND_SUPABASE
  const client=window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{storage:sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}})
  const current=await client.auth.getSession()
  if(current.error)throw current.error
  if(!current.data?.session){
    const result=await client.auth.signInAnonymously()
    if(result.error)throw result.error
  }
  return client
}
async function client(){
  try{return await (clientPromise??=init())}catch(e){clientPromise=null;throw e}
}
async function rpc(name,args,signal,range){
  const supa=await client()
  let call=supa.rpc(name,args)
  if(name==='flashcard_student_get_state_v2')call=call.eq('key','edmundFlashcardAttempts')
  if(range)call=call.range(...range)
  const {data,error}=await call.abortSignal(AbortSignal.any([signal,AbortSignal.timeout(45000)]))
  if(error)throw error
  return data
}
export async function authenticate({token,name,password},signal){
  const rows=token?await rpc('flashcard_student_session_profile',{p_token:token},signal):
    await rpc('flashcard_student_login',{p_name:name.trim(),p_password:password},signal)
  signal.throwIfAborted()
  const row=rows?.[0]
  if(!row?.session_token||!row.id||!row.name||row.role!=='student')throw Error('credentials')
  if(row.access?.['system:eddy-review.html']===false)throw Error('denied')
  const person={id:String(row.id),name:row.name,role:'student',token:row.session_token,access:row.access||{}}
  if(!window.EdmundSystemNav)await script('shared-system-nav.js?v=20261128-no-transition3')
  signal.throwIfAborted()
  window.EdmundSystemNav.rememberStudentSession(person)
  return person
}
export function services(person,signal){
  return {
    rpc:(name,args={},range)=>rpc(name,{...args,p_token:person.token},signal,range),
    attempts:async(source,page)=>{
      const res=await fetch(endpoints[source]+'/v1/attempts?page='+page+'&pageSize=100',{
        headers:{Authorization:'Bearer '+person.token},credentials:'omit',redirect:'error',cache:'no-store',
        signal:AbortSignal.any([signal,AbortSignal.timeout(30000)])
      })
      if(!res.ok)throw Error('attempts-'+res.status)
      return res.json()
    }
  }
}
export async function loadHistory(catalog,person,api,signal,notify=()=>{}){
  const history=new History(catalog,person),status={},jobs=[]
  function job(sources,work) {
    const enabled=sources.filter(s=>allowed(person.access,s))
    if(!enabled.length){sources.forEach(s=>status[s]='locked');return}
    for(const s of sources)status[s]=enabled.includes(s)?'loading':'locked'
    jobs.push(async()=>{
      try{
        const partial=await work()
        for(const s of enabled)status[s]=partial===true?'partial':'ready'
      }catch(e){
        signal.throwIfAborted()
        for(const s of enabled)status[s]=[...history.rows.values()].some(r=>r.source===s)?'partial':'error'
      }
      notify({...status})
    })
  }
  job(['flash'],async()=>{
    const rows=await api.rpc('flashcard_student_get_state_v2')
    if(!Array.isArray(rows))throw Error('state')
    const attempts=rows.find(r=>r.key==='edmundFlashcardAttempts')
    if(attempts&&!Array.isArray(attempts.value))throw Error('attempts')
    history.flash(attempts?.value||[])
  })
  for(const source of Object.keys(endpoints))job([source],async()=>{
    try{history.bonus(source,globalThis.localStorage)}catch{}
    const visited=new Set()
    for(let page=1;page<=10000;page++){
      signal.throwIfAborted()
      const data=await api.attempts(source,page)
      if(!Array.isArray(data?.attempts))throw Error('attempts')
      const first=data.attempts[0]?.id
      if(first&&visited.has(first))return true
      if(first)visited.add(first)
      history.attempts(source,data.attempts)
      if(!data.hasMore)return false
      if(!data.attempts.length)return true
    }
    return true
  })
  job(['synonyms'],async()=>{
    const seen=new Set()
    // PostgREST may cap pages below 1,000. Continue until an empty page.
    for(let start=0;start<100000;){
      signal.throwIfAborted()
      const rows=await api.rpc('synonyms_important_list',{},[start,start+499])
      if(!Array.isArray(rows))throw Error('synonyms')
      if(!rows.length)return false
      if(seen.has(rows[0].question_key))return true
      seen.add(rows[0].question_key)
      history.synonyms(rows);start+=rows.length
    }
    return true
  })
  for(const poly of [true,false])job(poly?['polysemy']:['native','advanced'],async()=>{
    // [] is the existing course protocol's read-only fetch. Do not send local answers.
    const data=await api.rpc(poly?'polysemy_lab_modules_sync':'natural_english_modules_sync',{p_events:[]})
    if(!Array.isArray(data?.events))throw Error('events')
    history.events(poly,data.events)
  })
  job(['common'],async()=>{
    const books=systems.filter(b=>allowed(person.access,'common',b))
    let failed=0
    for(const book of books){
      signal.throwIfAborted()
      try{
        const data=await api.rpc('common_expression_student_snapshot',{p_system_key:book})
        if(!Array.isArray(data?.states)&&!Array.isArray(data?.questionActivity))throw Error('snapshot')
        history.expressions(book,data)
      }catch{failed++}
    }
    if(failed&&failed===books.length)throw Error('common')
    return failed>0
  })
  job(['writing'],async()=>{
    // Opening feedback in the course marks it as read. Only use the dedicated read path.
    let cursor=''
    for(;;){
      signal.throwIfAborted()
      const rows=await api.rpc('eddy_review_writing',{p_after:cursor})
      if(!Array.isArray(rows))throw Error('writing')
      history.writing(rows)
      if(rows.length<250)return false
      if(rows.at(-1).id===cursor)return true
      cursor=rows.at(-1).id
    }
  })
  notify({...status})
  await Promise.all(Array.from({length:4},async()=>{while(jobs.length){signal.throwIfAborted();await jobs.shift()()}}))
  signal.throwIfAborted()
  return {rows:[...history.rows.values()],omitted:history.omitted,status}
}
