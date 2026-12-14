import { hawker, pricerite } from './summary-sets.mjs'
const $ = s => document.querySelector(s)
const esc = x => String(x ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad = n => String(n).padStart(3,'0')
const count = s => s.trim().split(/\s+/).filter(Boolean).length
const labels = {K:'Keep 保留',S:'Simplify 簡化',M:'Merge 合併',D:'Delete 刪除',U:'Not sure 未確定'}
const main = $('main')
const notice = msg => $('#notice').textContent = msg
const sessionKey = 'edmund-writing-submission-session-v1'
const demo = {sets:[hawker,pricerite].map((body,i)=>({body,id:i+1,revision:1,title:body.split('\n')[0]}))}
let db, user, data=demo, set, lesson, state, tool='K', chinese=false, hint=false, timer, pending, queue=Promise.resolve(), generation=0
const words = s => s.parts.map(p=>p.text).join(' ')
function parse(body){
 const blocks=body.trim().split(/\n\s*\n/).map(b=>b.split('\n').map(x=>x.trim()))
 const [title,zh]=blocks.shift()
 const sources=blocks.pop()?.map(row=>row.startsWith('# ')?row.slice(2).split('|'):[])
 if(!title || title.length>300 || !zh || !blocks.length || !sources?.length) throw Error('請填寫標題、譯名、句子和摘要來源。')
 let summary=''
 const sentences=blocks.map(([topic,translation,tip,...rows],i)=>{
  const before=summary
  const update=rows.at(-1)?.startsWith('=') ? rows.pop().slice(1).trim() : ''
  const parts=rows.map((row,j)=>{
   const [a,reason]=row.split('|'), key=a[0], text=a.slice(2).trim()
   if(row.split('|').length!==2|| !/^[KSMD] /.test(a)||!text||!reason|| (key==='M' && !(/本句/.test(reason)&&j>0 || [...reason.matchAll(/S(\d+)/g)].some(m=>+m[1]>0&&+m[1]<=i)))) throw Error(`S${i+1} 第 ${j+1} 個詞組格式有誤。合併須註明前句編號或本句前文。`)
   return {key,text,reason}
  })
  if(!topic||!translation||!tip||!parts.length||(!update && parts.some(p=>'KS'.includes(p.key)))) throw Error(`S${i+1} 請補上翻譯、提示、詞組或更新後的累積摘要。`)
  summary=update||summary
  return {topic,translation,tip,parts,before,summary,update}
 })
 if(!summary || sources.some(([a,b])=>!a||!b||!/^S\d+/.test(b)||[...b.matchAll(/S(\d+)/g)].some(m=>+m[1]<1||+m[1]>sentences.length))) throw Error('請檢查摘要和來源句號。')
 return {title,zh,sentences,sources,summary}
}
function fresh(){return {i:0,answers:{},checked:{},draft:'',submitted:'',asked:{}}}
function cacheKey(){return `outline-v1-${data.student|| (data.admin?'preview':'guest')}-${set.id}-${set.revision}`}
function openSet(id){
 $('#manage')?.replaceChildren()
 if($('#sync'))status('')
 set=data.sets.find(s=>s.id===Number(id))||data.sets[0]
 lesson=parse(set.body)
 let cached
 try{cached=JSON.parse(localStorage.getItem(cacheKey()))}catch{}
 const row=data.work?.find(w=>w.exercise===set.id)
 state=row?.state||fresh()
 if(cached && (!data.student || cached.dirty && cached.version===(row?.version||0))) state=cached.state
 hint=false
 render()
 if(data.student && cached?.dirty && state===cached.state) save()
}
async function rpc(action,payload={},u=user){
 const {data:result,error}=await db.rpc('outline_practice',{p_token:u.token,p_action:action,p_data:payload})
 if(error) throw Error(/Version conflict/.test(error.message)?'另一頁或老師已更新練習。請先複製草稿，再重新載入。':/Session expired/.test(error.message)?'登入已過期，請重新登入。':'未能連線或儲存，請稍後再試。')
 return result
}
function status(msg){if($('#sync')) $('#sync').textContent=msg}
function save(submit=false){
 clearTimeout(timer);pending=null
 const key=cacheKey(), snapshot=structuredClone(state), target=set, seq=++generation
 let row=data.work?.find(w=>w.exercise===set.id)
 if(!row && data.student){row={exercise:set.id,version:0};(data.work??=[]).push(row)}
 if(row) row.state=state
 function store(dirty){
  try{localStorage.setItem(key,JSON.stringify({dirty,version:row?.version,state:snapshot}))}
  catch{notice('瀏覽器無法儲存進度，請保留草稿副本。')}
 }
 if(!submit) store(!!row)
 if(!row){status('已儲存在此裝置');return}
 status(submit?'交文中…':'儲存中…')
 const u=user
 function write(){
  const task=queue.then(async()=>{
   row.version=await rpc(submit?'submit':'save',{id:target.id,revision:target.revision,version:row.version,state:snapshot},u)
   if(seq===generation){store(false);status('已同步')}
   else if(cacheKey()===key) {
    try{const c=JSON.parse(localStorage.getItem(key));if(c?.dirty){c.version=row.version;localStorage.setItem(key,JSON.stringify(c))}}catch{}
   }
  })
  queue=task.catch(e=>{status('未同步');notice(e.message)})
  return task
 }
 if(submit)return write()
 pending=()=>{pending=null;write()}
 timer=setTimeout(pending,350)
}
async function flush(){
 clearTimeout(timer)
 pending?.()
 await queue
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)void flush()})
async function connect(u){
 const result=await rpc('load',{},u)
 if(!result.admin && !result.student) throw Error('請重新登入。')
 user=u; data=result
 $('#account').textContent=u.name+' · 登出'
 notice('')
 openSet(set?.id)
}
async function start(){
 openSet(new URLSearchParams(location.search).get('set'))
 try{
  const cfg=window.EDMUND_SUPABASE
  db=window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{detectSessionInUrl:false}})
  const u=JSON.parse(sessionStorage.getItem(sessionKey)||'null')||window.EdmundSystemNav?.getStudentSession?.()
  if(u?.token){main.inert=true;$('#account').disabled=true;notice('正在載入帳戶進度…');await ensureSession();await connect(u)}
 }catch(e){notice('暫以訪客模式練習。請重新登入以同步進度。')}
 finally{main.inert=false;$('#account').disabled=false}
}
async function ensureSession(){
 if(!db)throw Error('登入服務未能載入，請重新整理。')
 if(!(await db.auth.getSession()).data.session && (await db.auth.signInAnonymously()).error) throw Error('未能連線，請重試。')
}
$('#auth').onsubmit=async e=>{
 e.preventDefault()
 const form=e.target, {username,password,role}=Object.fromEntries(new FormData(form))
 form.querySelector('button').disabled=true
 try{
  await ensureSession()
  let u
  if(role==='admin'){
   const res=await fetch(window.EDMUND_WRITING_SUBMISSION_CONFIG.workerBaseUrl+'/v1/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:username.trim(),password})})
   const a=(await res.json()).admin
   if(a?.adminToken)u={token:a.adminToken,name:a.name,id:a.id,role}
  }else{
   const {data:rows}=await db.rpc('flashcard_student_login',{p_name:username.trim(),p_password:password})
   const r=rows?.[0]
   if(r?.session_token)u={token:r.session_token,name:r.name,id:r.id,access:r.access,role}
  }
  if(!u)throw Error('請核對身分、用戶名稱及密碼。')
  const guest=state, previous=set
  await connect(u)
  sessionStorage.setItem(sessionKey,JSON.stringify(u))
  if(role==='student')window.EdmundSystemNav?.rememberStudentSession?.(u)
  form.reset();$('#login').close()
  if(data.student && !data.work?.some(w=>w.exercise===set.id) && previous.body===set.body && (guest.draft||Object.keys(guest.answers).length) && confirm('將這部裝置的訪客練習轉到你的帳戶？')){
   state=guest;state.asked={};render();save()
  }
 }catch(err){form.querySelector('p').textContent=err.message}
 finally{form.querySelector('button').disabled=false}
}
$('#cancel').onclick=()=>$('#login').close()
$('#account').onclick=async()=>{
 if(!user)return $('#login').showModal()
 await flush()
 sessionStorage.removeItem(sessionKey)
 if(data.admin)void fetch(window.EDMUND_WRITING_SUBMISSION_CONFIG.workerBaseUrl+'/v1/admin/logout',{method:'POST',headers:{Authorization:'Bearer '+user.token}}).catch(()=>{})
 if(data.student)window.EdmundSystemNav?.forgetStudentSession?.()
 user=null;data=demo;$('#account').textContent='登入';notice('');openSet(1)
}
const badge=k=>`<span class="badge ${k}">${labels[k]}</span>`
function render(){
 const {i,answers,checked,draft}=state
 const list=lesson.sentences,s=list[i],a=answers[i]||{},done=checked[i]
 const complete=list.every((_,j)=>checked[j])
 const progress=Object.values(checked).filter(Boolean).length
 const score=s.parts.filter((p,j)=>p.key===a[j]).length
 const help=(data.help||[]).filter(q=>data.admin||q.exercise===set.id)
 const ready=s.parts.every((p,j)=>a[j])
 const latest=done?s.summary:s.before
 const syncing=$('#sync')?.textContent
 const editor=$('#manage')?.hasChildNodes() ? $('#manage') : null
 const openCriteria=$('#criteria')?.open
 const openInbox=$('#inbox')?.open
 main.innerHTML=`
 <div class="row"><select id="sets" class="push" aria-label="選擇練習">${data.sets.map(x=>`<option value="${x.id}" ${x===set?'selected':''}>Set ${pad(x.id)} · ${esc(x.title)}</option>`).join('')}</select>
 <button id="translate" aria-pressed="${chinese}">中文翻譯 ${chinese?'開':'關'}</button>
 <button id="reset">重新練習</button></div>
 ${!user?'<div class="muted gap">訪客進度只存於此裝置。<button id="signin">登入</button> 後可向老師提問及交文。</div>':''}
 ${data.admin?`<section class="panel gap"><div class="row"><strong class="push">老師管理 · ${help.filter(q=>!q.reply).length} 個待答問題</strong><button id="add">＋ 新增練習</button><button id="edit">編輯本篇</button></div><div id="manage"></div></section>`:''}
 ${user?`<details id="inbox"><summary>${data.admin?'學生提問':'我的提問及老師回覆'} (${help.length})</summary><button id="refresh">更新</button>
 ${help.map(q=>`<div class="panel gap"><small>SET ${pad(q.exercise)} · ${esc(q.name)}</small><p>${esc(q.phrase)}</p><p>${esc(q.reply||'等候老師回覆')}</p>${data.admin?`<input aria-label="回覆" maxlength="2000" value="${esc(q.reply)}"> <button data-reply="${q.id}">送出回覆</button>`:''}</div>`).join('')}</details>`:''}
 <h2 lang="en" class="headline">${esc(lesson.title)}</h2>
 ${chinese?`<p>${esc(lesson.zh)}</p>`:''}
 <div class="row muted"><span class="push">${set.id<=2?'The Standard　·　':''}逐句分析及重組　${progress} / ${list.length} 句</span><span id="sync">${esc(syncing||'')}</span></div>
 <progress value="${progress}" max="${list.length}"></progress>
 <nav class="pager" aria-label="句子">${list.map((_,j)=>`<button data-go="${j}" class="${i===j?'current':checked[j]?'done':''}" ${j>0&&!checked[j-1]?'disabled':''}>${j+1}</button>`).join('')}</nav>
 <div class="grid">
 <section class="panel" id="reading">
 <small>SENTENCE ${i+1} / ${list.length}</small>
 <div class="row"><h2 class="push">${esc(s.topic)}</h2><button id="hint">${hint?'收起提示':'看提示'}</button></div>
 ${hint?`<div class="note">${esc(s.tip)}</div>`:''}
 <p class="muted">先選處理方法，再點選詞組。再按同一詞組可取消。紫色標記會向老師提問。</p>
 <div class="tools">${Object.entries(labels).map(([k,v])=>`<button data-tool="${k}" class="${k}" aria-pressed="${tool===k}">${v}</button>`).join('')}</div>
 <details id="criteria"><summary>判斷準則</summary>首次出現的重要資料要保留。可精簡的新資料用較短的說法。重複資料要指出與哪一項合併。與核心事件關係不大的細節可刪去。最後的摘要須涵蓋所有綠色和黃色重點。</details>
 <div class="passage" lang="en">${s.parts.map((p,j)=>`<button data-part="${j}" class="${a[j]||'blank'}" ${done?'disabled':''}>${a[j]?`<b>${a[j]}</b>`:''}${esc(p.text)}</button>`).join(' ')}</div>
 ${chinese?`<p class="translation">${esc(s.translation)}</p>`:''}
 <div class="row"><span class="push">${done?`答對 ${score} / ${s.parts.length}`:`已標記 ${Object.keys(a).length} / ${s.parts.length}`}</span>
 <button id="retry">重試本句</button>
 ${done?`<button id="next" class="primary">${i===list.length-1?'撰寫摘要':'下一句 →'}</button>`:`<button id="check" class="primary" ${ready?'':'disabled'}>核對答案</button>`}</div>
 ${done?`<h3 class="gap">原文與處理原因</h3>${s.parts.map((p,j)=>`<div class="feedback"><strong>${esc(p.text)}</strong><div>${a[j]===p.key?'✓ ':`你的選擇 ${badge(a[j])} → `}${badge(p.key)}</div>${esc(p.reason)}</div>`).join('')}`:''}
 </section>
 <aside class="panel"><small>WORKING SUMMARY</small><h2>目前累積的資訊</h2>
 ${done?`<p class="muted">${s.update?'本句加入新資料。':s.parts.every(p=>p.key==='D')?'整句刪除，摘要維持不變。':'重複或次要資料，毋須更新。'}</p>`:''}
 <div class="english">${esc(latest)||'核對第一句後，在這裏查看重組示例。'}</div>
 ${done&&s.update&&s.before?`<details><summary>比較更新前的摘要</summary><p class="english">${esc(s.before)}</p></details>`:''}
 ${i?`<details><summary>重讀前文</summary>${list.slice(0,i).map((r,j)=>`<p><b>S${j+1}</b> ${esc(words(r))}${chinese?'<br>'+esc(r.translation):''}</p>`).join('')}</details>`:''}
 </aside></div>
 <section class="panel gap" id="writing"><small>YOUR SUMMARY</small><h2>用自己的話寫英文摘要</h2>
 <p class="muted">草稿會自動儲存。核對全部句子後，按「儲存並交文」即可自動送一份到交文系統。</p>
 <textarea id="draft" maxlength="20000" aria-label="英文摘要" lang="en" placeholder="Write your summary here…">${esc(draft)}</textarea>
 <div class="row"><span id="wc" class="push"></span>${data.admin?'老師預覽':`<button class="primary" id="submit">${user?'儲存並交文':'登入後交文'}</button>`}</div>
 ${state.submitted?`<details><summary>已交文 · 查看上次提交的摘要</summary><p>${esc(state.submitted)}</p><a href="writing-submission.html">查看老師評語 ↗</a></details>`:''}
 ${complete?`<details><summary>參考摘要及原文對照 · ${count(lesson.summary)} words</summary><p class="english">${esc(lesson.summary)}</p>${lesson.sources.map(([idea,src])=>`<div class="feedback row"><span class="push">${esc(idea)}</span><b>${esc(src)}</b></div>`).join('')}</details>`:''}</section>`
 if(editor && $('#manage'))$('#manage').replaceWith(editor)
 if(openCriteria)$('#criteria').open=true
 if(openInbox && $('#inbox'))$('#inbox').open=true
 function counter(){
  $('#wc').textContent=count(state.draft)+' words'
  if($('#submit'))$('#submit').disabled=!!user&&(!complete||!state.draft.trim()||state.draft.trim()===state.submitted)
 }
 counter()
 $('#draft').oninput=e=>{state.draft=e.target.value;counter();save()}
 $('#sets').onchange=async e=>{const id=e.target.value;notice('');await flush();openSet(id)}
}
function go(i){
 state.i=i;hint=false;tool='K';render();save()
 $('#reading').scrollIntoView({block:'start'})
}
async function ask(j){
 const i=state.i,p=lesson.sentences[i].parts[j]
 if(!data.student){notice(data.admin?'老師預覽不會送出問題。':'訪客標記只存於此裝置。登入後請重新標記，向老師提問。');return}
 const phrase=`S${i+1} · ${p.text} — ${words(lesson.sentences[i])}`.slice(0,2500)
 const target=set, current=data
 const id=await rpc('ask',{id:set.id,revision:set.revision,phrase})
 if(current!==data)return
 if(!(data.help||[]).some(q=>q.id===id))(data.help??=[]).unshift({id,exercise:target.id,name:user.name,phrase})
 notice('已通知老師。可在「我的提問及老師回覆」查看進度。')
 if(target===set)$('#inbox summary').textContent='我的提問及老師回覆 · 按更新查看'
}
function author(edit){
 const example=`English headline
中文標題

核心事件
這裏填寫第一句的中文翻譯。
誰做了甚麼？
K Police|行動主體
S are investigating the case.|簡化動詞
=Police are investigating.

# Police investigation|S1`
 $('#manage').innerHTML=`<h3 class="gap">${edit?'編輯本篇':'新增練習 · 自動編號'}</h3>
 <p>首兩行填英文和中文標題。每句之間留一空行，先寫小標題、翻譯、提示各一行，再逐行輸入「代號 原文|原因」。保留 K、簡化 S、合併 M、刪除 D。合併須寫明 S1 等來源或「本句前面」的詞組。</p>
 <p>用 = 寫出更新後的完整摘要。最後留一空行，用 # 逐項列出重點和來源。${edit?'發佈後學生將從新版重新開始，舊版草稿不會轉移。':''}</p>
 <details><summary>貼上英文文章，自動分句</summary>
 <p>第一行填英文標題，其餘貼上正文。請檢查分句，補上中文、提示、處理方法、原因及重組示例。每個詞組獨佔一行，保留標點。</p>
 <textarea id="raw" aria-label="英文文章"></textarea><button id="split">建立分句範本</button></details>
 <textarea id="editor"  aria-label="練習內容">${esc(edit?set.body:example)}</textarea>
 <div class="row"><button id="validate">檢查格式</button><button id="publish" class="primary">發佈練習</button><button id="close">取消</button></div><p id="validation"></p>`
 $('#split').onclick=()=>{
  const [title,...lines]=$('#raw').value.trim().split('\n')
  const sentences=lines.flatMap(line=>[...new Intl.Segmenter('en',{granularity:'sentence'}).segment(line)].map(s=>s.segment.trim())).filter(Boolean)
  if(!title||!sentences.length){$('#validation').textContent='請在標題下一行貼上正文。';return}
  if(($('#editor').value!==example||edit)&&!confirm('以分句範本取代目前編輯內容？'))return
  $('#editor').value=[title+'\n【中文標題】',...sentences.map((sentence,j)=>'第 '+(j+1)+' 句\n【中文翻譯】\n【提示】\n? '+sentence+'|【原因】\n=【更新後的摘要，沒有更新可刪除此行】'),'# 【重點】|S1'].join('\n\n')
  $('#validation').textContent='已分成 '+sentences.length+' 句。請把 ? 改為 K、S、M 或 D，並填妥所有【】欄位。'
 }
 $('#close').onclick=()=>$('#manage').replaceChildren()
 function validate(){
  if($('#editor').value.includes('【'))throw Error('請先填妥所有【】欄位。')
  const l=parse($('#editor').value)
  $('#validation').textContent=`${l.sentences.length} 句 · 參考摘要 ${count(l.summary)} words · ${l.summary}`
  return l
 }
 $('#validate').onclick=()=>{try{validate()}catch(e){$('#validation').textContent=e.message}}
 $('#publish').onclick=async e=>{
  const b=e.target
  try{
   const l=validate()
   if(!confirm(edit?'確定發佈新版並重新開始本篇練習？':'確定發佈給所有學生？'))return
   b.disabled=true
   const id=await rpc('publish',{...(edit?{id:set.id,revision:set.revision}:{}),title:l.title,body:$('#editor').value.trim()})
   data=await rpc('load');openSet(id);notice('已發佈 Set '+pad(id))
  }catch(err){$('#validation').textContent=err.message}
  finally{b.disabled=false}
 }
}
main.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const {go:jump,part,tool:k,reply}=b.dataset
 const i=state.i
 try{
  if(k){
   tool=k
   for(const btn of main.querySelectorAll('[data-tool]'))btn.setAttribute('aria-pressed',btn===b)
   return
  }
  if(jump!=null)return go(+jump)
  if(part!=null){
   const a=state.answers[i]??={}
   if(a[part]===tool)delete a[part];else a[part]=tool
   const y=scrollY
   render();window.scrollTo(0,y);save()
   if(a[part]==='U')await ask(+part)
   return
  }
  if(reply){
   const value=b.previousElementSibling.value.trim()
   if(!value)return
   await rpc('reply',{question:+reply,reply:value})
   data.help.find(q=>q.id===+reply).reply=value
   render();$('#inbox').open=true;notice('已回覆學生。');return
  }
  switch(b.id){
   case 'refresh':await flush();await connect(user);$('#inbox').open=true;return
   case 'edit':case 'add':return author(b.id==='edit')
   case 'signin':return $('#login').showModal()
   case 'hint':hint=!hint;render();return
   case 'translate':chinese=!chinese;render();return
   case 'retry':
    delete state.answers[i];delete state.checked[i];go(i);return
   case 'check':state.checked[i]=true;render();save();return
   case 'next':return i===lesson.sentences.length-1?$('#writing').scrollIntoView():go(i+1)
   case 'reset':
    if(confirm('清除本篇標記及草稿，重新練習？已交的文章和提問會保留。')){
     state={...fresh(),submitted:state.submitted};go(0)
    }return
   case 'submit':
    if(!user)return $('#login').showModal()
    main.inert=true;$('#account').disabled=true
    try{
     const old=state.submitted
     state.submitted=state.draft.trim()
     try{await save(true)}catch(err){state.submitted=old;throw err}
     render();notice('已儲存摘要並送到交文系統。')
    }finally{main.inert=false;$('#account').disabled=false}
  }
 }catch(err){notice(err.message)}
}
start()
