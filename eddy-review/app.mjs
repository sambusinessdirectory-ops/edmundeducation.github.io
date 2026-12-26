import {courses,sourceUrl} from './history.mjs'
import {authenticate,candidate,loadHistory,services} from './connect.mjs'
import {openBank,makeRound,enrich,summarise} from './engine.mjs'
import {sampleHistory} from './sample.mjs'
import {Journal} from './journal.mjs'
import {weekOf,highlights} from './insights.mjs'
const $=id=>document.getElementById(id)
const html=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const fmt=n=>n.toLocaleString('en-US')
const names=Object.keys(courses), params=new URLSearchParams(location.search)
const standalone=!!globalThis.EDDY_PREVIEW
const page=$('page'),modal=$('modal')
const greeting='仲記唔記得之前學過嘅英文？'
const icons={
 smart:'<path d="M10 2q0 8 8 9-8 1-8 10-1-9-8-10 7-1 8-9ZM19 2v6m-3-3h6m-2 10v6m-3-3h6"/>',
 random:'<path d="M3 6h2q3 0 7 6t7 6h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-6q2-3 4-3h3m-3-3 3 3-3 3"/>',
 missed:'<path d="M4 9a9 9 0 1 1 .5 8M4 3v6h6m-.5 1 5 5m0-5-5 5"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15"/>',
 next:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 volume:'<path d="M4 9h4l5-4v14l-5-4H4ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'
}
const icon=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">${icons[k]}</svg>`
const title=`<div class="kicker">Eddy’s Study</div><h1><em>Eddy</em> 考考您！</h1>`
const btn=(action,content,cls='primary',disabled=false)=>`<button class="${cls}" data-action="${action}" ${disabled?'disabled':''}>${content}</button>`
const modes={smart:'智能溫習',random:'隨機抽問',missed:'錯題重溫'}
let ctrl=new AbortController(),person=null,api=null,book=null,history=null,journal=null,summary,rows=[],bankPromise
let size=10,mode='smart',chosen=new Set(),draft=new Set(),avoid=new Set()
let game=null,demo=false,react=()=>{},busy=false,checkTime=0
let lastComputed=0,lastRevision=-1
if(/^\d{4}-\d\d-\d\d$/.test(params.get('week')||''))$('back').href+='?week='+params.get('week')
if(!standalone&&!/^\d{4}-\d\d-\d\d$/.test(params.get('week')||'')){
  $('back').href='index.html';$('back').querySelector('span').textContent='首頁';$('back').setAttribute('aria-label','返回首頁')
}
if(standalone){$('back').href='#';$('back').querySelector('span').textContent='書房';$('back').setAttribute('aria-label','返回書房')}
const bank=()=>bankPromise??=(openBank(standalone?async name=>globalThis.EDDY_PREVIEW.data[name]:undefined).catch(e=>{bankPromise=null;throw e}))
const say=t=>{$('speech').textContent=t}
function cheer(which='win'){
  react(which)
  const el=$('horse')
  el.classList.remove('wave');void el.offsetWidth;el.classList.add('wave')
}
$('horse').onclick=()=>cheer('hello')
import('./eddy.mjs').then(m=>m.mountEddy($('horse'))).then(fn=>react=fn).catch(e=>{
  if(standalone)console.info('Eddy is using the still portrait.',String(e.message).slice(0,120))
})
function show(view,markup,message){
  if(modal.open)modal.close()
  if(message)say(message)
  document.body.dataset.view=view
  page.innerHTML=markup
  page.classList.remove('enter');void page.offsetWidth;page.classList.add('enter')
  page.focus({preventScroll:true})
  window.scrollTo(0,0)
}
function popup(name,body){
  $('inside').innerHTML=`<h2 id="modal-title">${html(name)}</h2>${body}`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function loading(text){
  show('loading',title+`<p class="loading" id="progress" role="status">${html(text)}</p><div class="track"><i id="amount" style="width:5%"></i></div>`,'等我幫你揀幾題先！')
}
function progress(value,total,text){
  if(!$('amount'))return
  $('amount').style.width=(total?value/total*100:0)+'%'
  $('progress').textContent=text
}
function reset(){
  ctrl.abort();ctrl=new AbortController()
  journal?.close()
  book=history=game=api=person=journal=summary=null
  rows=[];chosen.clear();avoid.clear();busy=false
  $('profile').hidden=$('stats').hidden=true
  $('note').textContent='EDDY’S STUDY';$('status').textContent=''
  mode='smart';size=10
}
function login(message=''){
  reset();demo=false
  show('login',title+`<p class="subtitle">登入學生帳戶，重溫你做過的題目。</p>
   <form id="login"><label>學生姓名<input autocomplete="username" name="name" required maxlength="120" placeholder="學生登入名稱"></label>
   <label>密碼<input autocomplete="current-password" type="password" name="password" required></label>
   <p role="alert" class="warn">${html(message)}</p>
   <button type="submit" class="primary">登入書房 ${icon('next')}</button></form>${btn('demo','先用示範紀錄試玩','link')}`,greeting)
  $('login').onsubmit=e=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    e.currentTarget.reset()
    void start({name:data.get('name'),password:data.get('password')})
  }
}
function storageStatus(){
  if(!journal)return
  $('status').textContent=demo?'示範紀錄只在本次體驗有效':
    journal.saving?'正在儲存…':journal.remote&&journal.pending.size?'正在同步溫習紀錄…':journal.remote?'溫習紀錄已同步':journal.local?
    (journal.pending.size?'已儲存在此裝置，等待同步':'紀錄儲存在此裝置'):'尚未儲存，請保持頁面開啟'
}
async function start(credentials,preview=false){
  reset();demo=preview
  const signal=ctrl.signal
  try{
    loading(preview?'正在準備示範題目…':'正在驗證學生帳戶…')
    const who=preview?{name:'體驗模式',id:'demo'}:await authenticate(credentials,signal)
    signal.throwIfAborted();person=who
    api=preview?null:services(person,signal)
    $('profile').hidden=false;$('profile').textContent=who.name
    $('note').textContent=preview?'✦ 示範帳戶 · 使用模擬學習紀錄':'✦ 個人溫習 · 不改動原課程成績'
    const myJournal=new Journal(person.id,api,signal,storageStatus)
    journal=myJournal
    const [b]=await Promise.all([bank(),myJournal.open()])
    signal.throwIfAborted();book=b
    await refresh()
  }catch(e){
    if(signal.aborted)return
    if(preview||person)show('error',title+'<p class="empty">題庫暫時未能載入，請檢查連線再試。</p>'+btn('reload','重新載入'),'等陣再試一次吖！')
    else login(e.message==='denied'?'老師尚未開放此系統。':e.message==='credentials'||credentials?.token?'請重新登入學生帳戶。':'登入失敗，請檢查帳戶資料及網絡連線。')
  }
}
async function refresh(){
  const signal=ctrl.signal
  $('stats').hidden=true
  loading('正在整理你的學習紀錄…')
  const result=demo?await sampleHistory(book):await loadHistory(book.catalog,person,api,signal,status=>{
    const n=Object.values(status).filter(v=>v!=='loading').length
    if(!signal.aborted)progress(n,names.length,'正在整理學習紀錄 · '+n+' / '+names.length)
  })
  signal.throwIfAborted()
  history=result
  lastRevision=-1
  chosen=new Set(history.rows.map(x=>x.source))
  $('stats').hidden=false
  checkTime=Date.now()
  home()
}
const counts=()=>Object.fromEntries(names.map(s=>[s,rows.filter(x=>x.source===s).length]))
function recalc(){
  const now=Date.now()
  if(journal.revision!==lastRevision||now-lastComputed>15000){
    summary=summarise(journal.events)
    rows=enrich(history.rows,summary,now)
    lastRevision=journal.revision;lastComputed=now
  }
  storageStatus()
}
function selection(){return rows.filter(x=>chosen.has(x.source)&&(mode!=='missed'||x.missed))}
function home(){
  game=null;recalc()
  const scope=rows.filter(r=>chosen.has(r.source))
  const missed=scope.filter(r=>r.missed).length
  if(mode==='missed'&&!missed)mode='smart'
  const n=mode==='missed'?missed:scope.length
  const trouble=names.filter(s=>['partial','error'].includes(history.status[s]))
  const detail=trouble.length?btn('coverage',trouble.length+' 個科目未完整載入 · 查看','link'):Object.keys(history.omitted).length?btn('coverage','查看紀錄配對情況','link'):''
  if(!rows.length){
    show('home',title+`<p class="empty">${trouble.length?'暫時未能取得可用的學習紀錄。':'暫時未有可配對的答題紀錄。完成練習後，返回這裡更新。'}</p>${detail}${btn('refresh','重新載入紀錄')}${btn('demo','試玩示範題目','link')}`,'我會等你返嚟溫習！')
    return
  }
  show('home',title+`<p class="subtitle">${demo?'示範題庫':'你的題庫'}共 <b>${fmt(rows.length)}</b> 題，來自 <b>${new Set(rows.map(x=>x.source)).size}</b> 個學習系統</p>
    <fieldset><legend>溫習模式</legend><div class="modes">${Object.entries(modes).map(([k,v])=>`<button data-mode="${k}" aria-pressed="${mode===k}" ${k==='missed'&&!missed?'disabled':''}>${icon(k)}${v}</button>`).join('')}</div></fieldset>
    <button class="select-line" data-action="choose"><span>${icon('book')}溫習範圍</span><span class="sub">${chosen.size===new Set(rows.map(x=>x.source)).size?'全部科目':chosen.size===1?courses[[...chosen][0]][1]:'已選 '+chosen.size+' 科'} · ${fmt(n)} 題　›</span></button>
    <fieldset><legend>每輪題數</legend><div class="choices">${[5,10,20].map(x=>`<button data-size="${x}" aria-pressed="${size===x}"><b>${x}</b> 題</button>`).join('')}</div></fieldset>
    ${btn('begin','開始挑戰'+(n<size?' · '+n+' 題':'')+' '+icon('next'),'primary',!n)}${detail}`,
    mode==='missed'?'今次一齊重溫答錯嘅題目！':mode==='random'?'睇吓今次會抽到邊一題！':greeting)
}
function choose(){
  const totals=counts()
  popup('溫習範圍',`<div class="between" style="margin-top:10px"><span class="caption">至少選一個科目</span>${btn('all',draft.size?'清除選擇':'全選','minor')}</div>
  <div class="course-grid">${names.map(s=>`<button class="course" data-source="${s}" aria-pressed="${draft.has(s)}" ${!totals[s]?'disabled':''}><strong>${courses[s][1]} ${draft.has(s)?'✓':''}</strong><span>${courses[s][0]}</span><span>${totals[s]?fmt(totals[s])+' 題':coverageText(s)}</span></button>`).join('')}</div>${btn('apply','套用範圍','primary',!draft.size)}`)
}
function coverageText(s){
  return ({ready:'尚無配對題目',locked:'未開放',error:'載入失敗',partial:'部分紀錄',demo:'示範'})[history.status[s]]||'未載入'
}
function coverage(){
  const totals=counts()
  popup('學習紀錄',`<p class="dialog-copy">只抽取有答題紀錄、可配對原題的內容。寫作建議須有已儲存的抄寫紀錄。</p>${names.map(s=>`<div class="score-row">${courses[s][1]}<span>${totals[s]?fmt(totals[s])+' 題'+(history.status[s]==='partial'?' · 部分紀錄':''):coverageText(s)}${history.omitted[s]?' · '+fmt(history.omitted[s])+' 筆未配對':''}</span></div>`).join('')}${!demo?btn('refresh','更新學習紀錄'):''}`)
}
function trends(){
  const days=weekOf(journal.events)
  const max=Math.max(1,...days.map(d=>d.total))
  const due=rows.filter(r=>r.due).length
  return `<div class="between"><h3>近七天</h3><small class="tiny">紫色為答對題數 · 香港時間</small></div>
    <div class="days">${days.map(d=>`<div class="day" aria-label="${d.label} 答對 ${d.right} / ${d.total}"><strong>${d.total}</strong><span><i style="height:${d.total/max*100}%"><b style="height:${d.total?d.right/d.total*100:0}%"></b></i></span><small>${d.label}</small></div>`).join('')}</div>
    ${due&&!game?`<div class="due-bar"><span>到期溫習 · 全部科目 ${fmt(due)} 題</span>${btn('due','抽 '+Math.min(due,size)+' 題 ›','minor')}</div>`:''}`
}
function stats(){
  recalc()
  const rate=n=>Math.round(n*100)+'%'
  popup('溫習紀錄',`<p class="dialog-copy">${demo?'本次示範':'你的 Eddy 溫習紀錄'} · ${summary.days} 天</p>
   <div class="grid3"><div><b>${fmt(summary.total)}</b>已答題數</div><div><b>${summary.total?rate(summary.correct/summary.total):'—'}</b>答對率</div><div><b>${summary.best}</b>最長連勝</div></div>
   ${trends()}
   <div class="between"><h3>各科表現</h3><span class="caption">答對 / 已答</span></div>
   ${names.map(s=>{const v=summary.bySource[s];return `<div class="score-row">${courses[s][1]}<span>${v?v.right+' / '+v.count+'　'+rate(v.right/v.count):'—'}</span></div>`}).join('')}
   <p class="tiny" style="margin-top:14px">下次溫習會優先抽取曾答錯的題目，再按上次練習日期安排。連續答對的題目會逐漸減少出現。</p>
   ${!game?btn('coverage','查看學習紀錄來源','outline'):''}`)
}
async function begin(retry=null){
  if(busy||!history)return
  const signal=ctrl.signal
  busy=true
  try{
    recalc()
    const pool=retry?rows.filter(x=>retry.has(x.item)):selection()
    const total=Math.min(size,pool.length)
    loading('正在抽題…')
    const {cards,failures}=await makeRound({bank:book,pool,all:rows,size:total,mode:retry?'random':mode,avoid,signal,
      onProgress:n=>{if(!signal.aborted)progress(n,total,'正在抽題 · '+n+' / '+total)}})
    signal.throwIfAborted()
    if(!cards.length){
      show('empty',title+'<p class="empty">'+(failures?'題庫連線失敗，請稍後再試。':'這個範圍暫時未有足夠的資料組成選擇題。試試增加科目。')+'</p>'+btn('home','返回書房'),'試吓另一個範圍吖！')
      return
    }
    game={cards,run:crypto.randomUUID(),i:0,answers:[],streak:0,best:0}
    avoid=new Set(cards.map(c=>c.row.item));quiz()
  }catch(e){if(!signal.aborted)show('empty',title+'<p class="empty">無法準備題目。</p>'+btn('home','返回書房'))}
  finally{if(!signal.aborted)busy=false}
}
function ageText(row){
  if(row.age==null)return '曾經練習'
  if(row.age<1)return '最近練習'
  return Math.floor(row.age)+' 天前練習過'
}
function quiz(){
  const {i,cards,answers,streak}=game
  const c=cards[i],row=c.row,answer=answers[i]
  const explanation=[c.reasons[answer?.pick],c.reasons[c.correct],c.explain].filter((t,j,arr)=>t&&arr.indexOf(t)===j)
  const link=demo||row.source==='writing'||(row.source==='flash'&&!book.catalog.sources.flash[row.unit])?'':sourceUrl(row.source,row.unit)
  const feedback=!answer?'':`<section class="feedback" aria-live="polite"><strong>${answer.ok?'答對了！':'正確答案是 '+String.fromCharCode(c.correct+65)}</strong>
   ${explanation.map(x=>`<p>${html(x)}</p>`).join('')}
   <p class="tiny">${html(c.title)} · ${ageText(row)}</p>
   ${link?`<a class="study-link" href="${html(link)}" target="_blank" rel="noopener noreferrer">重溫原課程 ↗</a>`:''}
   </section>${btn('next',(i+1===cards.length?'查看成績':'下一題')+' '+icon('next'))}`
  const welcome=streak>=3?'連續答啱 '+streak+' 題，繼續加油！':answer?.ok?'答啱喇！記性真好！':answer?'唔緊要，一齊睇吓答案。':i===0?'準備好未？第一題嚟喇！':'慢慢諗，揀最合適嘅答案。'
  show('quiz',`<div class="between"><span class="progress">第 ${i+1} / ${cards.length} 題</span>${btn('leave','結束本輪','minor')}</div>
    <div class="track"><i style="width:${100*answers.length/cards.length}%"></i></div>
    <div class="between"><span class="pill">${courses[row.source][1]} · ${courses[row.source][0]}</span>
     <span class="tiny">${streak?'連對 '+streak+' 題':ageText(row)}</span></div>
    <p class="task">${html(c.task)}</p><h2 class="prompt ${c.prompt.length>100?'long':''}">${highlights(c.prompt,c.highlight,html)}</h2>
    ${c.cue?'<p class="cue">'+html(c.cue)+'</p>':''}
    ${c.hint?`<details class="hint"><summary>顯示提示</summary>${html(c.hint)}</details>`:''}
    <div class="answers">${c.choices.map((choice,j)=>{
      const state=!answer?'':c.correct===j?'right':answer.pick===j?'wrong':''
      return `<button class="answer ${state}" data-pick="${j}" ${answer?'disabled':''}><b>${String.fromCharCode(65+j)}</b><span class="text">${html(choice)}</span>${state?`<strong aria-label="${state==='right'?'正確':'錯誤'}">${state==='right'?'✓':'✕'}</strong>`:''}</button>`
    }).join('')}</div>${feedback}`,welcome)
  if(answer){
    const target=page.querySelector('[data-action=next]')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
}
function pick(j){
  if(!game||document.body.dataset.view!=='quiz'||game.answers.length!==game.i)return
  const c=game.cards[game.i]
  if(j<0||j>=c.choices.length||!Number.isInteger(j))return
  const ok=c.correct===j
  game.answers.push({ok,pick:j})
  game.streak=ok?game.streak+1:0
  game.best=Math.max(game.best,game.streak)
  journal.record({id:crypto.randomUUID(),run:game.run,item:c.row.item,source:c.row.source,at:Date.now(),ok,variant:c.variant})
  quiz();if(ok)cheer(game.streak>2?'win':'hello')
}
function finish(){
  const {cards,answers,best}=game
  const score=answers.filter(a=>a.ok).length,wrong=answers.length-score
  show('finish',`<div class="result"><div class="kicker">Round complete</div><h2 style="margin:14px 0 4px">${wrong?'完成這輪溫習！':'全部答對！'}</h2>
    <div class="points">${score}<small> / ${answers.length}</small></div>
    <div class="grid3"><div><b>${Math.round(score*100/answers.length)}%</b>答對率</div><div><b>${best}</b>最長連勝</div><div><b>${wrong}</b>待重溫</div></div>
    ${wrong?'':'<p class="caption">下一輪會優先抽取其他題目。</p>'}
    <div class="mistakes">${answers.map((a,i)=>a.ok?'':`<details><summary>${i+1}. ${html(cards[i].prompt)}</summary><p class="bad">你的答案：${html(cards[i].choices[a.pick])}</p><p class="good">正確答案：${html(cards[i].choices[cards[i].correct])}</p><p>${html(cards[i].explain||cards[i].reasons[cards[i].correct])}</p></details>`).join('')}</div>
    ${wrong?btn('retry','再試錯題 · '+wrong+' 題'):btn('begin','再來一輪')}${btn('home','返回書房','outline')}</div>`,
    wrong?'每次重溫，都會記得更牢！':'全對呀！太犀利喇！')
  cheer('win')
}
function next(){
  if(!game||!game.answers[game.i])return
  if(game.i+1===game.cards.length)finish()
  else{game.i++;quiz()}
}
function profile(){
  popup(person.name,`<p class="dialog-copy">${demo?'使用模擬學習紀錄，不會讀取或寫入學生帳戶。':'目前以學生帳戶登入。離開本輪後仍會保留已記錄的成績。'}</p>${standalone?btn('restart','重設示範紀錄'):demo?btn('login','返回登入頁'):btn('logout','登出學生帳戶')}`)
}
function logout(){
  if(person&&api)void services(person,AbortSignal.timeout(12000)).rpc('schedule_student_logout').catch(()=>{})
  reset()
  window.EdmundSystemNav?.forgetStudentSession()
  login()
}
const actions={
  home,begin:()=>begin(),next,stats,due:()=>begin(new Set(rows.filter(r=>r.due).map(r=>r.item))),choose:()=>{draft=new Set(chosen);choose()},apply:()=>{chosen=new Set(draft);home()},
  all:()=>{draft=draft.size?new Set():new Set(rows.map(r=>r.source));choose()},
  coverage,refresh:()=>{if(!game&&!busy){void journal.sync();void refresh().catch(e=>{if(e.name!=='AbortError')login('未能更新紀錄，請重新登入。')})}},
  login:()=>login(),logout,demo:()=>start(null,true),restart:()=>start(null,true),reload:()=>location.reload(),
  close:()=>modal.close(),retry:()=>begin(new Set(game.cards.filter((_,i)=>!game.answers[i].ok).map(c=>c.row.item))),
  leave:()=>popup('結束本輪？','<p class="dialog-copy">已作答的題目會計入本次溫習紀錄。</p>'+btn('home','結束並返回書房')+btn('close','繼續答題','outline'))
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  const d=b.dataset
  if(d.action&&Object.hasOwn(actions,d.action))actions[d.action]()
  else if(d.pick!=null)pick(Number(d.pick))
  else if(d.size){size=Number(d.size);home();page.querySelector('[data-size="'+size+'"]').focus({preventScroll:true})}
  else if(d.mode){mode=d.mode;home();page.querySelector('[data-mode="'+mode+'"]').focus({preventScroll:true})}
  else if(d.source){if(draft.has(d.source))draft.delete(d.source);else draft.add(d.source);choose();modal.querySelector('[data-source="'+d.source+'"]').focus()}
})
$('stats').onclick=stats
$('profile').onclick=profile
if(standalone)$('back').onclick=e=>{e.preventDefault();if(!history)return;if(game&&document.body.dataset.view==='quiz')actions.leave();else home()}
document.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||modal.open||document.body.dataset.view!=='quiz'||!game)return
  if(/^[1-4a-d]$/i.test(e.key))pick(/\d/.test(e.key)?Number(e.key)-1:e.key.toUpperCase().charCodeAt(0)-65)
  if(e.key==='Escape')actions.leave()
})
function accountGuard(){
  if(!person||demo)return
  const shared=candidate()
  if(!shared||shared.token!==person.token||String(shared.id)!==person.id)login('帳戶已更改，請重新登入。')
}
window.addEventListener('edmund-student-session-change',accountGuard)
window.addEventListener('online',()=>journal?.sync())
window.addEventListener('pageshow',e=>{if(e.persisted)accountGuard()})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden||demo||!person)return
  accountGuard()
  if(!person||!api)return
  const expected=person
  if(Date.now()-checkTime>60000)api.rpc('flashcard_student_session_profile').then(data=>{
    if(person!==expected)return
    if(String(data?.[0]?.id)!==person.id)login('登入已過期。')
    else if(JSON.stringify(data[0].access)!==JSON.stringify(person.access))location.reload()
    else checkTime=Date.now()
  }).catch(()=>{})
})
if(standalone||params.get('demo')==='1')start(null,true)
else if(candidate()) start({token:candidate().token})
else login()
