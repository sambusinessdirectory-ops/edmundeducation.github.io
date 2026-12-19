import {hubIdentity} from '/learning-hub-client.mjs'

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
const subjects=['All','Vocabulary','Grammar','Reading','Writing','Speaking','Exams','My studies','Explore']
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
function refresh(){
 const words=norm(search.value).split(' ').filter(Boolean)
 list=cards.filter(c=>(!chosen||c.idx===chosen)&&words.every(w=>c.query.includes(w)))
 start=0
 draw()
}
function draw(turn=0){
 const step=capacity(),end=Math.min(list.length,start+step)
 $('#empty').hidden=!!list.length
 $('#empty').textContent='No matches. Try another subject or keyword. 暫無結果。'
 $('#previous').disabled=!start
 $('#next').disabled=end>=list.length
 $('#count').textContent=list.length?(start+1)+' – '+end+'   /   '+list.length+' cards':'0 cards'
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
     const b=insert('button',slots)
     b.dataset.card=card.slug
     b.title=card.title+' · '+card.short
     const medallion=insert('span',b,String(card.number).padStart(2,'0'))
     medallion.className='seal c'+card.idx
     const entry=insert('span',b)
     insert('b',entry,card.title);insert('small',entry,card.short)
     insert('i',b,card.role?'◇':'›').setAttribute('aria-hidden','true')
     b.onclick=()=>{lastButton=b;void open(card)}
   }
 }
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
   cards=catalogue(await res.text());refresh()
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
 lastButton?.focus({preventScroll:true})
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
}
async function open(card){
 if(busy||readerToken)return
 if(card.role)return message('Separate account required',card.title+' is for '+card.role.toLowerCase()+' accounts. Use the main website with the appropriate account.')
 const s=student()
 if(!active(s)){
   if(s?.impersonatedByAdmin||s?.role&&s.role!=='student')return message('Student sign in required','Use a student account to open this system. 請以學生帳戶登入。')
   pick=card
   $('#intro').textContent='Sign in with your Edmund account to open '+card.title+'.'
   $('[data-homepage-student-login]').click()
   if(!login.open){pick=null;message('Sign in unavailable','Please reload the book or sign in at edmundeducation.com.')}
   return
 }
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
 if(requested&&active(student()))void open(requested)
})
function changed(){
 if(readerToken&&student()?.token!==readerToken)closeLesson()
}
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
 b.onclick=()=>{chosen=i;refresh();b.scrollIntoView({block:'nearest',inline:'center',behavior:reduce.matches?'instant':'smooth'})}
}
$('#previous').onclick=()=>flip(-1)
$('#next').onclick=()=>flip(1)
$('#back').onclick=closeLesson
$('#dismiss').onclick=()=>notice.close()
search.oninput=refresh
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
document.addEventListener('visibilitychange',changed)
setInterval(changed,2500)
void load()
