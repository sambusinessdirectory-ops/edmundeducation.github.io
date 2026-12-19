import {hubIdentity} from '/learning-hub-client.mjs'

import {hongKongDayKey,mondayFor,toISODate,parseISODate} from '/schedule-calendar.mjs'
import {parseScheduleMessage,homeworkResourceDisplayTitle} from '/schedule-homework-links.mjs'

const $=s=>document.querySelector(s)
const pages=[...document.querySelectorAll('article')]
const login=$('[data-homepage-login-dialog]'),notice=$('#notice')
const student=()=>window.EdmundSystemNav?.getStudentSession?.()
const active=s=>s?.role==='student'&&!s.impersonatedByAdmin&&s.token&&s.name
const nav=$('#chapters'),search=$('#search'),shelf=$('#library')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const narrow=matchMedia('(max-width:760px)')
const insert=(tag,parent,text)=>{
 const el=document.createElement(tag)
 if(text)el.textContent=text
 parent.append(el)
 return el
}
const subjects=['All','Vocabulary','Grammar','Reading','Writing','Speaking','Exams','My studies','Explore','Bookmarks']
const names={
 schedule:'Homework & Revision','writing-practice':'Exam Writing','writing-submission':'Writing Submissions',
 'sentence-structure':'Sentence Structure',idiom:'Idioms',proverb:'Proverbs','phrasal-verb':'Phrasal Verbs',
 'polysemy-lab':'Polysemy','part-of-speech':'Parts of Speech','irregular-verb':'Irregular Verbs',
 'common-expression-speaking':'Spoken Expressions','common-expression-written':'Written Expressions',
 'common-expression-rhetorical-speaking':'Rhetoric in Speech','common-expression-rhetorical-writing':'Rhetoric in Writing',
 'common-expression-professional-message':'Professional Messages','common-expression-business-speaking':'Business Conversations',
 'english-humour-writing':'Humour in Writing','english-humour-speaking':'Humour in Speech',
 'professional-english/':'Professional English Flash Cards','professional-english/recall':'Recall Admin Checklist',
 'parent-communication':'Parent Communication','news-reader':'Daily Listening','eddie-farm':'Edmund Coins',
 'excellent-learning':'English Accents','chip-course':'Chip Design','companion-exp':'Companion EXP',
 'childrens-stories':"Children’s Stories",'teens-stories':"Teens’ Stories",'adults-stories':"Adults’ Stories",
 'dse-paper3-analysis':'DSE Paper 3 Analysis','ielts-chart-teaching':'IELTS Charts','ielts-writing-question-preview':'IELTS Writing Questions',
 'ted-talk-english':'TED Talk English','dse-practical-writing':'DSE Practical Writing','dse-argument-bank':'DSE Argument Bank',
 'exam-resources':'Exam Resources','latest-courses':'Live Courses','recorded':'Recorded Lessons',vs:'Why Edmund?',
 'notes-shop':'Study Notes','student-reviews':'Student Reviews',about:'About Edmund','cre':'CRE','mock-exam':'Mock Exams',
 'abbreviation':'Abbreviations','acronym':'Acronyms','literary-device':'Literary Devices','collocation':'Collocations'
}
const first=['sentence-structure','synonyms','idiom','proverb','phrasal-verb','polysemy-lab']
const keywords={
 'sentence-structure':'句子結構','synonyms':'同義詞','idiom':'英文慣用語 成語','proverb':'英文諺語',
 'phrasal-verb':'短語動詞 片語動詞','polysemy-lab':'一詞多義','schedule':'功課及溫習安排','listening':'聆聽','speaking':'說話'
}
function subject(slug,info){
 if(info)return 8
 if(/grammar|sentence|part-of|irregular|error-identifier|complex-question/.test(slug))return 2
 if(/exam|ielts|dse-|cre$|junior|essay-memori/.test(slug))return 6
 if(/read|stories|poem|literary|shows|joke|discussion|translation/.test(slug)&&slug!=='news-reader')return 3
 if(/writing|written|argument|essay|summary|message/.test(slug))return 4
 if(/speaking|speech|listening|news-reader|excellent|song|ted-|liaison/.test(slug))return 5
 if(/schedule|parent|student-|learning-roadmap|question-collection|execution|membership|music|edd|bookmark|companion|chip-course|recall/.test(slug))return 7
 return 1
}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[’'"]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
// Read the same cards used by the homepage deck. Never insert the source
// markup into the book. Titles are text, and destinations must be local.
function catalogue(markup){
 const template=document.createElement('template')
 template.innerHTML=markup
 const links=template.content.querySelectorAll('.category-strip a.category[href]')
 const cards=[],seen=new Set()
 let info=true
 for(const link of links){
   if(link.hasAttribute('data-system-card-start'))info=false
   const raw=link.getAttribute('href')
   let url
   try{url=new URL(raw,location.origin+'/')}catch{continue}
   if(url.origin!==location.origin||url.username||url.password||seen.has(url.href)||
      /^\/(eddys-mansion|workers|admin)(\/|$)/i.test(url.pathname))continue
   if(!(url.pathname==='/'&&url.hash)&&!/^\/(?:[\w-]+\/)*(?:[\w-]+\.html)?$/i.test(url.pathname))continue
   if(url.pathname==='/'&&!url.hash)continue
   seen.add(url.href)
   const slug=(url.pathname==='/'?url.hash:url.pathname).slice(1).replace(/(?:-system)?\.html$/,'')
   const title=names[slug]||slug.replace(/[-/]+/g,' ').replace(/\b[a-z]/g,c=>c.toUpperCase()).trim()
   const label=link.querySelector('.category-name')?.cloneNode(true)
   label?.querySelectorAll('br').forEach(br=>br.replaceWith(' '))
   const detail=(label?.textContent||link.getAttribute('aria-label')||'').trim()
   const role=slug==='parent-communication'?'Parent':slug==='professional-english/recall'?'Administrator':null
   const short=role?role+' account only':keywords[slug]?.split(' ')[0]||
      detail.replace(/\(學生使用\)|學生使用/g,'').replace(/[^\p{Script=Han}]/gu,'').slice(0,18)
   const idx=subject(slug,info)
   const rank=first.indexOf(slug)
   cards.push({url,slug,title,idx,role,short:short||subjects[idx],number:cards.length+1,
     sort:rank>=0?rank:cards.length+(info?10000:10),
     query:norm([title,detail,link.getAttribute('aria-label'),slug,keywords[slug],subjects[idx]].join(' '))})
 }
 if(!cards.length||info)throw Error('Missing homepage deck')
 return cards.sort((a,b)=>a.sort-b.sort)
}
let cards=[],list=[],chosen=0,start=0,busy=false,pick=null,readerToken=null,lastButton=null
const capacity=()=>narrow.matches?5:10
const TODAY=7,SAVED=9
const scheduleURL=new URL('/schedule-system.html',location.origin)
const signedIn=()=>active(student())?student():null
const still=s=>!!s&&signedIn()?.token===s.token
let currentToken,marks=new Set(),markState='idle',markRequest=0,markSaving=false
let tasks=[],taskState='idle',day='',taskRequest=0,saving=false
const detail=$('#assignment')
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
let toastTimer
function tell(text){
 const el=$('#feedback')
 el.textContent=text;el.hidden=false
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>el.hidden=true,3200)
}
function signIn(reason,then){
 const s=student()
 if(s?.impersonatedByAdmin||s?.role&&s.role!=='student')return message('Student sign in required','Use a student account. 請以學生帳戶登入。')
 pick=then
 $('#intro').textContent='Sign in with your Edmund account to '+reason+'.'
 $('[data-homepage-student-login]').click()
 if(!login.open){pick=null;message('Sign in unavailable','Please reload the book or sign in at edmundeducation.com.')}
}
async function rpc(s,name,args){
 // The homepage login manages the device session. The existing school
 // token identifies the student, even if two people share the same device.
 const auth=await abortAfter(login.studyConnection())
 if(!auth?.session?.user?.id||!still(s))throw Error('Session changed')
 const {data,error}=await abortAfter(auth.client.rpc(name,{...args,p_token:s.token}),18000)
 if(error)throw error
 if(!still(s))throw Error('Session changed')
 return data
}
function updateMarks(){
 for(const b of document.querySelectorAll('[data-bookmark]')){
   const saved=marks.has(b.dataset.bookmark)
   const label=(saved?'Remove bookmark for ':'Bookmark ')+b.dataset.name
   b.title=label;b.setAttribute('aria-label',label)
   b.setAttribute('aria-pressed',String(saved))
   b.disabled=markSaving||markState==='loading'
 }
}
async function bookmarks(card){
 const s=signedIn()
 if(!s)return signIn('save your favourite systems',()=>bookmarks(card))
 if(markSaving)return
 const id=++markRequest
 const save=card&&!marks.has(card.slug)
 markSaving=!!card
 markState='loading'
 updateMarks()
 if(chosen===SAVED&&!list.length)draw()
 try{
   const args=card?{p_system:card.slug,p_saved:save}:{}
   const data=await rpc(s,'mansion_study_bookmarks',args)
   if(id!==markRequest||!still(s))return
   if(!Array.isArray(data)||!data.every(v=>typeof v==='string'))throw Error('Missing list')
   marks=new Set(data)
   markState='ready'
   if(card)tell((save?'Bookmarked · ':'Removed · ')+card.title)
 }catch{
   if(id!==markRequest||!still(s))return
   markState='error'
   if(card)message('Bookmark not confirmed','Check your connection or sign in again. Reload the list before trying again.',()=>bookmarks())
   else if(chosen!==SAVED)tell('Bookmarks unavailable · Open Bookmarks to retry')
 }finally{
   if(id===markRequest&&still(s)){
     markSaving=false
     if(chosen===SAVED)refresh(true)
     else updateMarks()
   }
 }
}
function markButton(row,card){
 const b=insert('button',row)
 b.className='ribbon'
 b.dataset.bookmark=card.slug;b.dataset.name=card.title
 b.innerHTML=icon('M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z')
 b.onclick=()=>{if(markState==='error'&&signedIn())void bookmarks();else void bookmarks(card)}
}
async function homework(entry=null){
 const s=signedIn()
 if(!s)return signIn('view today’s homework',()=>{if(taskState==='idle')void homework()})
 if(saving)return
 const today=hongKongDayKey(),write=entry!==null
 if(write&&(!tasks.includes(entry)||entry.scheduleDate!==today||!entry.updatedAt||!entry.id)){
   tell('The schedule changed · Checking today’s work')
   return homework()
 }
 const id=++taskRequest
 const valid=()=>id===taskRequest&&still(s)&&today===hongKongDayKey()
 saving=write
 day=today
 if(!write){taskState='loading';tasks=[]}
 if(chosen===TODAY)refresh(true)
 let failedWrite=false,committed=false
 try{
   const who=await abortAfter(hubIdentity(s))
   if(!valid())return
   if(!who||who.kind!=='student'||(who.id&&s.id&&String(who.id)!==String(s.id)))throw Error('Invalid session')
   if(!allowed(scheduleURL,who.access||{})||!allowed(scheduleURL,s.access||{})){
     taskState='denied';tasks=[];return
   }
   if(write){
     try{
       await rpc(s,'schedule_student_set_entry_completed',{p_entry_id:entry.id,
         p_expected_updated_at:entry.updatedAt,p_completed:!entry.isCompleted})
       committed=true
     }catch(error){
       failedWrite=error?.code==='40001'||/another session/i.test(error?.message||'')?'changed':'unknown'
     }
     if(!valid())return
   }
   const data=await rpc(s,'schedule_student_get_week',{p_week_start:toISODate(mondayFor(parseISODate(today)))})
   if(!valid())return
   if(!Array.isArray(data?.entries))throw Error('Missing schedule')
   tasks=data.entries.filter(e=>e.scheduleDate===today).map(e=>{
     const {text,resources,tags}=parseScheduleMessage(e.message)
     const title=text||homeworkResourceDisplayTitle(resources[0])
     return {...e,text,resources,tags,title,query:norm([text,...tags.map(t=>t.label),...resources.map(homeworkResourceDisplayTitle)].join(' '))}
   }).filter(e=>e.text||e.resources.length).sort((a,b)=>a.slotIndex-b.slotIndex)
   taskState='ready'
   if(write&&chosen===TODAY){
     const match=tasks.find(t=>t.id===entry.id)
     if(failedWrite==='changed')message('Homework updated elsewhere','The latest schedule is now shown. Check the task before marking it again.')
     else if(!match||!!match.isCompleted===!!entry.isCompleted)message('Update not confirmed','The latest schedule is shown. Please check the entry and try again.')
     else tell(match.isCompleted?'Completed · Schedule updated':'Reopened · Schedule updated')
   }
 }catch{
   if(id!==taskRequest||!still(s))return
   taskState='error';tasks=[]
   if(write)message(committed?'Saved · Reload needed':'Unable to confirm this change','Reopen today’s homework to check its latest status.',()=>homework())
 }finally{
   if(id===taskRequest&&still(s)){
     saving=false
     if(chosen===TODAY){
       if(day!==hongKongDayKey())void homework()
       else refresh(true)
     }
   }
 }
}
function taskStatus(task){
 return task.isCompleted?'Completed':task.isMoreThanHalfCompleted?'More than halfway':task.isInProgress?'In progress':'To do'
}
function completeButton(b,task){
 const label=task.isCompleted?'Reopen':'Mark complete'
 b.setAttribute('aria-pressed',String(!!task.isCompleted))
 b.setAttribute('aria-label',label+' · '+task.title)
 b.title=label
 b.disabled=saving||!task.id||!task.updatedAt
 b.onclick=()=>{detail.close();void homework(task)}
}
function showTask(task){
 if(!signedIn()||!tasks.includes(task)||day!==hongKongDayKey())return homework()
 const links=$('#resources')
 links.replaceChildren()
 $('#task-label').textContent=day+' · Slot '+task.slotIndex+' · '+taskStatus(task)
 $('#task-title').textContent=task.text||task.title
 $('#task-meta').textContent=[...task.tags.map(t=>t.label),task.estimatedMinutes?task.estimatedMinutes+' min':''].filter(Boolean).join(' · ')
 for(const r of task.resources){
   // parseScheduleMessage already checks each resource against the schedule
   // catalogue. Apply the same sign-in and topic checks as a book card.
   const url=new URL(r.url,location.origin+'/')
   if(url.origin!==location.origin||url.username||url.password)continue
   const title=homeworkResourceDisplayTitle(r)||r.label
   const b=insert('button',links,title)
   b.onclick=()=>{detail.close();void open({title,url})}
 }
 const b=$('#task-done')
 b.textContent=task.isCompleted?'Reopen':'Mark complete'
 completeButton(b,task)
 detail.showModal()
}
function taskRow(row,task){
 row.classList.add('task')
 row.classList.toggle('completed',!!task.isCompleted)
 const b=insert('button',row)
 b.dataset.task=String(task.slotIndex)
 b.title=task.title
 b.onclick=()=>{lastButton=b;showTask(task)}
 const medallion=insert('span',b,String(task.slotIndex).padStart(2,'0'))
 medallion.className='seal c7'
 const text=insert('span',b)
 insert('b',text,task.title)
 insert('small',text,[taskStatus(task),task.estimatedMinutes?task.estimatedMinutes+' min':'',
   task.resources.length?task.resources.length+' linked':''].filter(Boolean).join(' · '))
 const check=insert('button',row)
 check.className='check'
 check.innerHTML=icon('M20 6 9 17l-5-5')
 completeButton(check,task)
}
function empty(){
 const box=$('#empty')
 box.hidden=!!list.length
 box.replaceChildren()
 if(list.length)return
 const special=chosen===TODAY||chosen===SAVED
 const state=chosen===TODAY?taskState:markState
 const retry=chosen===TODAY?()=>homework():()=>bookmarks()
 const line=(text,label,fn)=>{
   insert('span',box,text)
   if(fn)insert('button',box,label).onclick=fn
 }
 if(!cards.length)return line('Opening the collection…')
 if(special&&!signedIn())return line(chosen===TODAY?'Sign in for today’s homework.':'Keep your favourite systems here.','Student sign in',retry)
 if(special&&(state==='idle'||state==='loading'))return line('Checking your account…')
 if(special&&state==='denied')return line('Your teacher has not opened the schedule yet.')
 if(special&&state==='error')return line('Couldn’t load your list. Check your connection or sign in again.','Retry',retry)
 if(!search.value.trim()){
   if(chosen===TODAY)return line('No homework for today · 今日沒有功課','Open schedule',openSchedule)
   if(chosen===SAVED)return line('Tap the ribbon beside a system to bookmark it.','Browse all',()=>nav.firstElementChild.click())
 }
 line('No matches. Try another keyword. 暫無結果。')
}
function openSchedule(){
 const schedule=cards.find(c=>c.slug==='schedule')
 if(schedule)void open(schedule)
}
function refresh(keep=false){
 const words=norm(search.value).split(' ').filter(Boolean)
 const source=chosen===TODAY?tasks:cards.filter(c=>!chosen||(chosen===SAVED?marks.has(c.slug):c.idx===chosen))
 list=source.filter(c=>words.every(w=>c.query.includes(w)))
 start=keep&&list.length?Math.min(start,Math.floor((list.length-1)/capacity())*capacity()):0
 draw()
}
function draw(turn=0){
 const step=capacity(),end=Math.min(list.length,start+step)
 empty()
 $('#daily').hidden=chosen!==TODAY
 if(chosen===TODAY){
   $('#today').textContent=(day||hongKongDayKey())+' · HK'
   $('#reload-day').disabled=saving||taskState==='loading'
   $('#schedule').disabled=taskState==='denied'
 }
 search.placeholder=chosen===TODAY?'Find homework · 搜尋':chosen===SAVED?'Find a bookmark · 搜尋':'Find a subject · 搜尋'
 $('#previous').disabled=!start
 $('#next').disabled=end>=list.length
 $('#count').textContent=chosen===TODAY?
   saving?'Saving…':tasks.filter(t=>t.isCompleted).length+' / '+tasks.length+' complete':list.length?(start+1)+' – '+end+'   /   '+list.length+' cards':'0 cards'
 $('#subject').textContent=chosen===0?'All subjects':subjects[chosen]
 for(const [i,b] of [...nav.children].entries())b.setAttribute('aria-pressed',String(chosen===i))
 for(const [j,page] of pages.entries()){
   const from=start+5*j,slots=page.querySelector('.entries')
   slots.replaceChildren()
   page.querySelector('.number').textContent=from<end?'—  '+(1+from/5)+'  —':''
   if(from>=end&&list.length&&j===1){
     const tip=insert('div',slots);tip.className='endpaper'
     insert('i',tip,'✦');insert('em',tip,'Eddy’s Mansion');insert('small',tip,'THE STUDY BOOK')
   }
   for(const card of list.slice(from,Math.min(end,from+5))){
     const row=insert('div',slots)
     row.className='line'
     if(chosen===TODAY){taskRow(row,card);continue}
     const b=insert('button',row)
     b.dataset.card=card.slug
     b.title=card.title+' · '+card.short
     const medallion=insert('span',b,String(card.number).padStart(2,'0'))
     medallion.className='seal c'+card.idx
     const entry=insert('span',b)
     insert('b',entry,card.title);insert('small',entry,card.short)
     markButton(row,card)
     b.onclick=()=>{lastButton=b;void open(card)}
   }
 }
 updateMarks()
 if(turn&&!reduce.matches){
   const sheet=pages[narrow.matches?0:turn>0?1:0]
   sheet.animate([{transform:'perspective(960px) rotateY('+(turn*44)+'deg)',filter:'brightness(.77)'},{transform:'perspective(960px) rotateY(0deg)',filter:'brightness(1)'}],{duration:340,easing:'ease-out'})
 }
}
function flip(n){
 if(busy||start+n*capacity()<0||start+n*capacity()>=list.length)return
 start+=capacity()*n;draw(n)
}
const abortAfter=async(promise,ms=12000)=>{
 let stop
 try{return await Promise.race([promise,new Promise((_,reject)=>stop=setTimeout(()=>reject(Error('Timeout')),ms))])}
 finally{clearTimeout(stop)}
}
function message(title,reason,again){
 $('#title').textContent=title;$('#message').textContent=reason
 $('#retry').hidden=!again
 $('#retry').onclick=()=>{notice.close();again?.()}
 if(!notice.open)notice.showModal()
}
async function load(){
 try{
   const res=await abortAfter(fetch('/',{cache:'no-cache',credentials:'same-origin'}))
   if(!res.ok)throw Error()
   cards=catalogue(await res.text());refresh();changed()
 }catch{
   $('#empty').textContent='Collection unavailable'
   message('Unable to open the collection','Check your connection and try again. 暫時未能載入學習系統。',load)
 }
}
// Mirror the existing site guard, including the per-resource URL restrictions.
// The destination keeps its own sign-in and server-side authorisation.
function allowed(url,access){
 const path=url.pathname
 const file=path.endsWith('speaking-professional.html')?'speaking-system.html':
   path.startsWith('/paper3/')?'dse-paper3-analysis.html':
   path.endsWith('mistake-logbook.html')?(url.searchParams.get('system')==='listening'?'listening-system.html':'reading-comprehension.html'):path.split('/').pop()
 if([file,path.slice(1),path.slice(1)+'index.html'].some(key=>key&&access['system:'+key]===false))return false
 for(const [key,value] of Object.entries(access)){
   if(value!==false||!key.startsWith('resource:'))continue
   try{
     const denied=new URL(key.slice(9),location.origin)
     if(denied.pathname===path&&[...denied.searchParams].every(([k,v])=>url.searchParams.get(k)===v))return false
   }catch{}
 }
 return true
}
function closeLesson(){
 $('#desk').replaceChildren()
 $('#separate').removeAttribute('href')
 $('#lesson').hidden=true;shelf.hidden=false;readerToken=null
 if(inMansion)window.parent.postMessage('mansion:library',location.origin)
 lastButton?.focus({preventScroll:true})
 if(chosen===TODAY&&signedIn())void homework()
 if(chosen===SAVED&&signedIn())void bookmarks()
}
function launch(card,s){
 const frame=document.createElement('iframe')
 frame.title=card.title
 frame.allow="microphone 'self'; fullscreen 'self'"
 frame.src=card.url.href
 readerToken=s.token
 $('#separate').href=card.url.href
 $('#lesson h2').textContent=card.title
 shelf.hidden=true;$('#lesson').hidden=false
 $('#desk').replaceChildren(frame)
 $('#back').focus()
 if(inMansion)window.parent.postMessage({type:'mansion:lesson',title:card.title},location.origin)
}
async function open(card){
 if(busy||readerToken)return
 if(card.role)return message('Separate account required',card.title+' is for '+card.role.toLowerCase()+' accounts. Use the main website with the appropriate account.')
 const s=student()
 if(!active(s))return signIn('open '+card.title,()=>open(card))
 busy=true;shelf.setAttribute('aria-busy','true')
 const count=$('#count'),original=count.textContent
 count.textContent='Checking student access…'
 try{
   const who=await abortAfter(hubIdentity(s))
   if(student()?.token!==s.token)return
   if(!who||who.kind!=='student'||(who.id&&s.id&&String(who.id)!==String(s.id))){
     message('Couldn’t verify the account','Retry, or sign out and sign in again. 暫時未能核實學生帳戶。',()=>open(card))
     return
   }
   if(!allowed(card.url,who.access||{})||!allowed(card.url,s.access||{})){
     message('Access unavailable · 暫未開放','Your teacher has not opened this system or topic yet. 老師尚未開放此系統或課題。')
     return
   }
   window.EdmundSystemNav.bridgeStudentSession?.(s,true)
   launch(card,s)
 }catch{message('Connection interrupted','Please check your connection and retry.',()=>open(card))}
 finally{
   busy=false;shelf.removeAttribute('aria-busy')
   if(count.textContent==='Checking student access…')count.textContent=original
 }
}
login.addEventListener('close',()=>{
 const requested=pick;pick=null
 $('#intro').textContent='Use your Edmund student account to open a learning system.'
 changed()
 if(requested&&active(student()))void requested()
})
function changed(){
 const s=signedIn()
 if(currentToken!==s?.token){
   currentToken=s?.token
   markRequest++;taskRequest++
   marks.clear();markSaving=saving=false
   markState=taskState='idle';tasks=[];day=''
   detail.close();$('#resources').replaceChildren()
   for(const id of ['#task-title','#task-meta','#task-label','#task-done','#feedback'])$(id).textContent=''
   $('#task-done').onclick=null;$('#task-done').removeAttribute('aria-label')
   $('#feedback').hidden=true
   if(readerToken)closeLesson()
   refresh(true)
   if(s){void bookmarks();if(chosen===TODAY)void homework()}
 }else if(s&&!readerToken&&chosen===TODAY&&!saving&&day!==hongKongDayKey()){
   detail.close();void homework()
 }
}
const inMansion=window.parent!==window
document.body.classList.toggle('embedded',inMansion)
function exit(){
 if(window.parent!==window)window.parent.postMessage('mansion:close-book',location.origin)
 else location.href='/eddys-mansion/'
}
if(window.top===window){
 const b=insert('button',document.body,'×')
 b.className='standalone';b.setAttribute('aria-label','Go to mansion');b.onclick=exit
}
for(const [i,label] of subjects.entries()){
 const b=insert('button',nav,label)
 b.onclick=()=>{
   if(i!==chosen){search.value='';$('#feedback').hidden=true}
   chosen=i;refresh()
   if(i===TODAY&&signedIn())void homework()
   if(i===SAVED&&signedIn())void bookmarks()
   b.scrollIntoView({block:'nearest',inline:'center',behavior:reduce.matches?'instant':'smooth'})}
}
$('#previous').onclick=()=>flip(-1)
$('#next').onclick=()=>flip(1)
$('#back').onclick=closeLesson
$('#dismiss').onclick=()=>notice.close()
$('#task-back').onclick=()=>detail.close()
$('#reload-day').onclick=()=>homework()
$('#schedule').onclick=openSchedule
search.oninput=()=>refresh()
narrow.onchange=()=>{start=Math.floor(start/capacity())*capacity();draw()}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'){if(readerToken)closeLesson();else if(search.value){search.value='';refresh()}else exit();return}
 if(e.target===search)return
 if(!readerToken&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();flip(e.key==='ArrowRight'?1:-1)}
})
let down
$('#binding').addEventListener('touchstart',e=>{down=e.touches[0]},{passive:true})
$('#binding').addEventListener('touchend',e=>{
 if(!down)return
 const {clientX:x,clientY:y}=e.changedTouches[0],dx=x-down.clientX,dy=y-down.clientY
 if(Math.abs(dx)>68&&Math.abs(dx)>1.8*Math.abs(dy))flip(dx<0?1:-1)
 down=null
},{passive:true})
for(const event of ['storage','focus','edmund-student-session-change'])window.addEventListener(event,changed)
document.addEventListener('visibilitychange',()=>{
 changed()
 if(!document.hidden&&signedIn()&&!readerToken&&!detail.open){
   if(chosen===TODAY&&!saving&&taskState!=='loading')void homework()
   if(chosen===SAVED&&!markSaving&&markState!=='loading')void bookmarks()
 }
})
setInterval(changed,2500)
void load()
