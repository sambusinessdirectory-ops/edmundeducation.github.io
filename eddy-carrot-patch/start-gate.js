(function(){
 'use strict'
 // The lightweight Farm lobby and the two games share these keys on the site origin.
// A failed persistent write can still survive a same-tab visit to the other game.
const languageKey='eddys.language.v1', soundKey='eddy.farm.sound3'
const filesKey='eddy.farm.files.v1'
const exitKey='eddy.farm.logout.v1'
// A previous page restored by Back must not reveal the prior player's farm.
try{
 const at=sessionStorage.getItem(exitKey)
 window.addEventListener?.('pageshow',e=>{
  if(e.persisted&&at!==sessionStorage.getItem(exitKey)){
   e.stopImmediatePropagation()
   document.documentElement.hidden=true
   location.replace('/eddy-carrot-patch/?login=1')
  }
 },true)
}catch{}
function preference(key){
 try{
  const value=sessionStorage.getItem(key+'.fallback')
  if(value!=null)return value
 }catch{}
 try{
  const value=localStorage.getItem(key)
  if(value!=null)return value
  if(key===soundKey&&localStorage.getItem('family.v1.muted')==='true')return '0'
 }catch{}
 return key===soundKey?'1':null
}
function storePreference(key,value){
 try{
  localStorage.setItem(key,value)
  if(localStorage.getItem(key)===value){
   try{sessionStorage.removeItem(key+'.fallback')}catch{}
   return
  }
 }catch{}
 try{sessionStorage.setItem(key+'.fallback',value)}catch{}
}
function observePreference(key,apply){
 const sync=()=>{const v=preference(key);if(v!=null)apply(v)}
 window.addEventListener?.('storage',e=>{if(e.key===key||e.key===key+'.fallback')sync()})
 window.addEventListener?.('pageshow',e=>{if(e.persisted)sync()})
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)sync()})
}

 const $=id=>document.getElementById(id)
 const gate=$('gameStartGate'),button=$('gameStartButton'),warning=$('mobileDataWarning'),warningContinue=$('mobileDataContinue'),warningCancel=$('mobileDataCancel')
 const manifest=JSON.parse($('farmManifest').textContent),pack=manifest.runtime
 const SAFE_CONNECTION_TYPES=new Set(['wifi','ethernet'])
 const keeperKey='eddy.keeper.v1',schoolKey='edmund-universal-student-session-v1',freeKey='eddy.free.v1'
 let showSignIn=/(?:^|[?&])login=1(?:&|$)/.test(window.location?.search||'')
 let keeper=false,signedOut=false
 let mobileDataConfirmed=false,started=false,failed=false,zh=false,student=false,timer
 try{
  zh=preference(languageKey)==='zh'
  signedOut=!!sessionStorage.getItem(exitKey)
  keeper=!!sessionStorage.getItem(keeperKey)
  const s=JSON.parse(sessionStorage.getItem(schoolKey)||'null')
  student=!!(s?.role==='student'&&s.token&&!s.impersonatedByAdmin)
 }catch{}
   function connectionInfo() {
    return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  }

  function likelyMobileDevice() {
    if (navigator.userAgentData && navigator.userAgentData.mobile === true) return true;
    var ua = String(navigator.userAgent || "");
    if (/Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(ua)) return true;
    if (/Macintosh/i.test(ua) && Number(navigator.maxTouchPoints || 0) > 1) return true;
    return (Number(navigator.maxTouchPoints || 0) > 0 || /Macintosh/i.test(ua))
      && typeof window.matchMedia === "function"
      && window.matchMedia("(pointer: coarse)").matches;
  }

  function requiresMobileDataWarning() {
    var connection = connectionInfo();
    if (connection && connection.saveData === true) return true;
    var type = String(connection && connection.type || "").toLowerCase();
    if (type === "cellular") return true;
    if (!likelyMobileDevice()) return false;
    return !SAFE_CONNECTION_TYPES.has(type);
  }

 const form=$('studentForm'),film=$('orchardFilm'),toggle=$('filmToggle'),name=$('studentName'),pass=$('studentPass')
 let signing=false,preview=false,ready=false,pausedByUser=false
 // Some embedded browsers omit the referrer or drop a query during navigation.
 let visit
 try{visit=JSON.parse(sessionStorage.getItem('eddy.mansion.visit.v1'))}catch{}
 const recent=visit&&Date.now()>=visit.at&&Date.now()-visit.at<3600000
 const ticket=recent&&visit.returnAt&&Math.abs(Date.now()-visit.returnAt)<30000
 const direct=ticket||/(?:^|[?&])from=mansion(?:&|$)/.test(window.location?.search||'')||!!window.history?.state?.farmReturn
 if(direct){
  if(recent)window.eddyFarmReturn=visit.returnTo
  try{sessionStorage.removeItem('eddy.mansion.visit.v1')}catch{}
 }
 const network=()=>String(connectionInfo()?.type||'unknown')+'-'+!!connectionInfo()?.saveData
 if(direct&&recent&&visit.consent===network())mobileDataConfirmed=true
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const rendition=()=>{
  const info=connectionInfo()
  return !manifest.hd||likelyMobileDevice()||info?.saveData||
   /^(?:slow-)?2g|3g$/.test(info?.effectiveType||'')||window.innerWidth<760?manifest.preview:manifest.hd
 }
 const t=(en,cn)=>zh?cn:en
  // The browser can clear storage independently of account sessions.
 const core=[pack,manifest.sculpt,...manifest.art,...Object.entries(manifest.models).filter(([k])=>/^[A-Z]/.test(k)).map(([,v])=>v)]
 const all=manifest.initial+pack.bytes
 const path=p=>p.url||manifest.origin+'/v1/'+p.sha+'.bin'
 const held=()=>preference(filesKey)?.startsWith('off')
 let cache,missing=all,checking=false,storedCode
 async function checked(response,p){
  if(!response?.ok)return
  const bytes=await response.arrayBuffer()
  if(bytes.byteLength!==p.bytes)return
  const h=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
  if(Array.from(h,x=>x.toString(16).padStart(2,'0')).join('')===p.sha)return bytes
 }
 function deviceLabel(){
  const el=$('storageState'),mb=Math.ceil(missing/1e6)
  el.hidden=started&&!failed
  el.textContent=checking?t('Checking this browser…','正在檢查此瀏覽器……'):
   !cache?t('Temporary storage · Downloads may repeat','暫存空間未開放 · 可能需要再次下載'):
   !missing?t('✓ Downloaded on this device','✓ 此裝置已下載')+' · '+Math.ceil(all/1e6)+' MB':
   (missing===all?held()?t('Download again','重新下載'):t('First download','首次下載'):t('Update remaining','尚需下載'))+' · '+mb+' MB'
  if(missing<all&&missing)$('dataCopy').textContent=t('Only '+mb+' MB of the game package remains. Pets load separately.','遊戲只需再下載約 '+mb+' MB。寵物會另行載入。')
 }
 // WebKit can discard Cache Storage on reload in an ephemeral session.
 // Use one IndexedDB copy, still accepting verified downloads from an older build.
 async function storage(){
  const existing=await window.caches?.open('eddy-honeybridge-public-v1').catch(()=>null)
  if(existing&&!(/AppleWebKit/.test(navigator.userAgent)&&!/(Chrome|Chromium)\//.test(navigator.userAgent)))return existing
  try{
   const db=await new Promise((ok,no)=>{
    const req=indexedDB.open('eddy-farm-public',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('art')
    req.onsuccess=()=>ok(req.result)
    req.onerror=req.onblocked=no
   })
   const run=(op,key,value)=>new Promise((ok,no)=>{
    const tx=db.transaction('art',op==='put'||op==='delete'?'readwrite':'readonly')
    const store=tx.objectStore('art')
    const req=op==='put'?store.put(value,key):op==='getAllKeys'?store.getAllKeys():store[op](key)
    tx.oncomplete=()=>ok(req.result)
    tx.onerror=tx.onabort=no
   })
   return {
    async match(key){
     const data=await run('get',key)
     return data?new Response(data):existing?.match(key)
    },
    async put(key,r){await run('put',key,await r.arrayBuffer())},
    async delete(key){await run('delete',key);await existing?.delete(key)},
    async keys(){return (await run('getAllKeys')).map(url=>({url}))}
   }
  }catch{return existing}
 }
 async function scan(){
  checking=true;deviceLabel()
  try{
   cache=window.eddyCoreCache=await storage()
   if(!cache)throw Error()
   for(const p of core){
    const bytes=await checked(await cache.match(path(p)),p)
    if(bytes){missing-=p.bytes;if(p===pack)storedCode=bytes}
   }
  }catch{cache=null;missing=all}
  checking=false;deviceLabel()
 }
 async function code(){
  if(cache||storedCode)try{
   let bytes=storedCode
   if(!bytes){
    const get=async u=>checked(await fetch(u,{mode:'cors',integrity:pack.sri,credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(40000)}),pack)
    bytes=await get(pack.url).catch(()=>null)||await get(pack.url.replace('/v1/','/r2/v1/'))
    if(!bytes)throw Error()
    try{if(!held())await cache.put(pack.url,new Response(bytes.slice(0)))}catch{}
   }
   const src=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}))
   try{await script(src,pack.sri);return}finally{URL.revokeObjectURL(src);storedCode=null}
  }catch{}
  await script(pack.url,pack.sri).catch(()=>script(pack.url.replace('/v1/','/r2/v1/'),pack.sri))
 }
 async function trim(){
  if(!cache)return
  try{
   if(!await cache.match(pack.url))return
   for(const req of await cache.keys()){
    if(req.url.startsWith(manifest.origin+'/v1/')&&req.url.endsWith('.js')&&req.url!==pack.url)await cache.delete(req)
   }
  }catch{}
 }

 if(held())mobileDataConfirmed=false
 let emailed=false,authTask
 const door=$('emailAccess')
 async function email(){
  await config()
  const p=manifest.email
  if(!window.eddyEmail)await (authTask??=script(p.url,p.sri).catch(()=>script(p.url.replace('/v1/','/r2/v1/'),p.sri)).catch(e=>{authTask=null;throw e}))
  return window.eddyEmail
 }
 function signed(){emailed=!!window.eddyEmail?.id;showSignIn=false;label();button.focus()}
 function clearStudent(store,k){
  try{
   const s=JSON.parse(store.getItem(k))
   if(s?.role==='student'&&!s.impersonatedByAdmin)store.removeItem(k)
  }catch{}
 }
 async function revoke(owner,school){
  await config()
  const {url,anonKey:apikey}=window.EDMUND_SUPABASE
  const post=(path,body,token)=>fetch(url+path,{method:'POST',cache:'no-store',credentials:'omit',
   headers:{apikey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
   signal:AbortSignal.timeout(6000),body:JSON.stringify(body)})
  const tasks=[]
  if(owner)tasks.push(post('/rest/v1/rpc/eddy_keeper_logout',{p_token:owner}))
  if(school)try{
   const k='sb-'+new URL(url).hostname.split('.')[0]+'-auth-token',session=JSON.parse(localStorage.getItem(k))
   if(session?.user?.is_anonymous===true&&session.access_token){
    localStorage.removeItem(k)
    tasks.push(post('/rest/v1/rpc/homepage_student_forget_device',{},session.access_token).catch(()=>{}).then(()=>post('/auth/v1/logout?scope=local',{},session.access_token)))
   }
  }catch{}
  await Promise.allSettled(tasks)
 }
 window.eddyFarmLogout=async()=>{
  if(signing)return
  signing=button.disabled=door.disabled=$('gateLogin').disabled=true
  name.value=pass.value=''
  try{
   const s=sessionStorage,owner=s.getItem(keeperKey),school=!!s.getItem(schoolKey)
   const tasks=[revoke(owner,school)]
   if(window.eddyEmail?.id)tasks.push(window.eddyEmail.revoke())
   let done=false
   const clean=()=>{
    if(done)return
    done=true
    for(const k of Object.keys(s)){
     if(/^edmund-.+-session-v1$|^(edmundFlashcardSession|edmundSpeakingSessionV1|edmundModelEssayDownloadSession|edmund-dse-argument-bank-student-v1)$/.test(k))clearStudent(s,k)
     if(k.startsWith('eddy.visit.confirmed.'))s.removeItem(k)
    }
    for(const k of [keeperKey,freeKey,freeKey+'-user','eddie-farm-admin-session-v1','eddy.mansion.visit.v1'])s.removeItem(k)
    try{clearStudent(localStorage,'edmundWritingSession');localStorage.removeItem(freeKey+'-code-verifier')}catch{}
    s.setItem(exitKey,String(Date.now()))
   }
   window.addEventListener('pagehide',clean,{once:true})
   await Promise.race([Promise.allSettled(tasks),new Promise(ok=>setTimeout(ok,7000))])
   clean()
   location.replace('/eddy-carrot-patch/?login=1')
  }finally{signing=button.disabled=door.disabled=$('gateLogin').disabled=false}
 }
 door.onclick=async()=>{
  if(signing||started&&!failed)return
  try{
   if(keeper||emailed||student)return await window.eddyFarmLogout()
   signing=true
   const auth=await email()
   auth.open('signin',signed)
  }catch{$('loginError').textContent=t('Email sign-in unavailable. Try again.','暫時未能使用電郵登入，請再試一次。')}
  finally{signing=false}
 }
 async function restore(){
  try{
   const auth=await email(),result=await auth.callback()
   emailed=await auth.restore()
   if(result==='reset')auth.open('reset',signed)
   else if(result)$('loginError').textContent=result
   else if(!emailed)$('loginError').textContent=t('Sign in again to open your saved farm.','請重新登入以開啟已儲存的農場。')
  }catch{$('loginError').textContent=t('Sign in again to continue.','請重新登入。')}
  label()
  return emailed
 }
 function label(){
  document.documentElement.lang=zh?'zh-Hant':'en'
  $('farmLang').textContent=t('繁中','English')
  $('farmPitch').textContent=t('Grow your first carrots, meet the pets and explore Honeybridge.','種下第一批紅蘿蔔，\n認識毛孩，\n一起漫遊蜜橋村。')
  $('gateLabel').textContent=failed?t('Try again','重試'):t('Play now','開始遊戲')
  button.hidden=started&&!failed
  $('gateInfo').hidden=started&&!failed
  if(direct&&started&&!failed)$('farmPitch').textContent=t('Returning from the Mansion…','正在從大宅返回農場…')
  form.hidden=started&&!failed||!showSignIn&&(keeper||student||emailed)&&!failed
  name.placeholder=t('Username','學生帳號');pass.placeholder=t('Password','密碼')
  name.setAttribute?.('aria-label',name.placeholder);pass.setAttribute?.('aria-label',pass.placeholder)
  toggle.textContent=preview?t('Ⅱ Pause','Ⅱ 暫停'):t('▶ Preview','▶ 預覽')
  $('gateLogin').textContent=t('Student sign-in','學生登入')
  $('gateInfo').textContent=failed?'':student?t('Student account · Your farm saves automatically.','學生帳戶 · 農場進度會自動儲存。'):t('Sign in to save your farm and use Edmund Coins.','登入後即可儲存進度及使用 Edmund Coins。')
  if(emailed)$('gateInfo').textContent=t('Email farm · Progress saved automatically','電郵帳戶 · 自動儲存進度')
  if(keeper)$('gateInfo').textContent=t('Farm owner · Unlimited Edmund Coins and Amber','農場管理員 · 無限 Edmund Coins 和琥珀')
  door.hidden=started&&!failed
  door.textContent=keeper||emailed||student?t('Sign out','登出'):t('Not a student? Free email sign-in','不是學生？免費用電郵登入')
  $('dataTitle').textContent=t('Use mobile data?','使用流動數據？')
  const mb=Math.ceil((manifest.initial+pack.bytes)/1e6)
  $('dataCopy').textContent=t('The first visit downloads about '+mb+' MB. Pets load separately. You can wait for Wi-Fi.','首次進入需下載約 '+mb+' MB。寵物會另行載入。你可以等連上 Wi-Fi 再玩。')
  warningContinue.textContent=t('Continue','繼續')
  warningCancel.textContent=t('Not now','稍後再玩');deviceLabel()
 }
 function playback(){
  if(!film.play)return
  if(!preview||ready||document.hidden){film.pause();return}
  if(!film.src)film.src=manifest.origin+'/v1/'+rendition().sha+'.mp4'
  film.muted=true
  film.play().catch(()=>{if(!started&&!document.hidden){preview=false;label()}})
 }
 film.addEventListener('playing',()=>film.classList.add('ready'))
 toggle.onclick=()=>{preview=!preview;pausedByUser=!preview;playback();label()}
 document.addEventListener?.('visibilitychange',playback)
 window.addEventListener?.('storage',e=>{
  if(e.key===filesKey&&held()&&!started){
   preview=mobileDataConfirmed=false;storedCode=null;missing=all;playback();deviceLabel()
  }
 })
 if(!held()&&!requiresMobileDataWarning()&&!reduced()){preview=true;playback()}
 const config=()=>window.EDMUND_SUPABASE?Promise.resolve():script('/supabase-config.js')
 let caps=false
 pass.addEventListener('keyup',e=>{
  const next=!!e.getModifierState?.('CapsLock')
  if(next!==caps)$('loginError').textContent=next?t('Caps Lock is on.','大寫鎖定已開啟。'):''
  caps=next
 })
 form.addEventListener('submit',async e=>{
  e.preventDefault()
  if(signing||started&&!failed||!name.value.trim())return
  signing=button.disabled=$('gateLogin').disabled=true
  $('loginError').textContent=''
  try{
   await config()
   const {url,anonKey}=window.EDMUND_SUPABASE
   // Route the reserved name without shipping it in the public page.
   // Only the database grants access. The ordinary student session stays separate.
   const loginName=name.value.trim(),ownerName=loginName.normalize('NFKC').replace(/\s+/g,' ')
   const route=window.crypto?.subtle?await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ownerName.toLowerCase())):null
   const isKeeper=route&&Array.from(new Uint8Array(route),x=>x.toString(16).padStart(2,'0')).join('')==='5d2dd368814eaabae3c688c8807e4c6954a48d3a2b07ff9082bb541b94794c16'
   const res=await fetch(url+(isKeeper?'/rest/v1/rpc/eddy_keeper_login':'/rest/v1/rpc/flashcard_student_login'),{method:'POST',cache:'no-store',credentials:'omit',
    headers:{apikey:anonKey,'Content-Type':'application/json'},signal:AbortSignal.timeout(18000),
    body:JSON.stringify({p_name:isKeeper?ownerName:loginName,p_password:pass.value})})
   const reply=res.ok?await res.json():null
   if(isKeeper){
    if(reply?.role!=='keeper'||!reply?.session_token){$('loginError').textContent=t('Use the separate Farm owner password.','請使用農場管理員的專用密碼。')+(caps?t(' Caps Lock is on.','大寫鎖定已開啟。'):'');return}
    sessionStorage.setItem(keeperKey,reply.session_token)
    keeper=true;showSignIn=false;name.value=''
    if(failed){location.reload();return}
    label();button.focus();return
   }
   const data=reply?.[0]
   if(data?.role!=='student'&&data?.role!=null||!data?.session_token||!data.name||!data.id){
    $('loginError').textContent=t('Check your username and password and try again.','請檢查帳號和密碼後再試。');return
   }
   sessionStorage.setItem(schoolKey,JSON.stringify({role:'student',id:String(data.id),name:data.name,token:data.session_token}))
   sessionStorage.removeItem('eddie-farm-admin-session-v1')
   sessionStorage.removeItem(keeperKey);keeper=false
   showSignIn=false;student=true;name.value=''
   if(failed){location.reload();return}
   label();button.focus()
  }catch{$('loginError').textContent=t('Couldn’t sign in. Check your connection and browser storage.','未能登入，請檢查網絡連線及瀏覽器儲存設定。')}
  finally{pass.value='';signing=button.disabled=$('gateLogin').disabled=false}
 })
 label()
 if(showSignIn)name.focus()
 $('farmLang').onclick=()=>{zh=!zh;storePreference(languageKey,zh?'zh':'en');label()}
 observePreference(languageKey,value=>{if(!started){zh=value==='zh';label()}})
 function closeWarning(){warning.close();button.focus()}
 const status=(n,msg)=>{$('gateMeter').value=n;$('gateStatus').textContent=msg}
 function fail(kind){
  clearTimeout(timer);failed=true
  for(const d of document.querySelectorAll('dialog[open]'))d.close()
  gate.hidden=false;button.hidden=false;$('gateStep').hidden=true;label()
  $('farmPitch').textContent=kind==='account'?t('We couldn’t open your farm. Check your connection or sign in again.','未能開啟農場，請檢查網絡連線或重新登入。'):kind==='graphics'?t('3D graphics stopped. Close other tabs and try again.','3D 畫面已停止。請關閉其他分頁後重試。'):t('Check your connection and use a browser with WebGL 2, then try again.','請檢查網絡連線，並使用支援 WebGL 2 的瀏覽器重試。')
  button.focus()
 }
 function script(src,sri){
  return new Promise((ok,no)=>{
   const s=document.createElement('script')
   if(sri){s.crossOrigin='anonymous';s.integrity=sri}
   s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)
  })
 }
 async function beginRuntime(){
  if(started)return
  if(held())storePreference(filesKey,'play'+Date.now())
  started=true;window.eddyDataConsent=mobileDataConfirmed?network():null;window.eddyLobbyLanguage=zh?'zh':'en';form.hidden=true;pass.value=''
  if(!pausedByUser&&!reduced()&&!connectionInfo()?.saveData&&(missing||!requiresMobileDataWarning()))preview=true
  playback();label();button.hidden=true;$('farmLang').hidden=true;$('gateStep').hidden=false
  window.farmFail=fail
  window.__EDDY_PUBLIC_LOADER__={
   progress(bytes){if(ready||failed)return;const n=Math.min(88,Math.round(5+bytes/manifest.initial*83));status(n,t('Opening the farm','正在開啟農場')+' · '+n+'%')},
   preparing(){status(92,t('Meeting the five friends…','正在迎接五位好朋友…'))},
   markReady(){if(failed)return;ready=true;film.pause?.();trim();clearTimeout(timer);status(100,t('Welcome!','歡迎！'));gate.hidden=true;document.body.dataset.farmReady='true'}
  }
  status(3,t('Opening the gate…','正在打開閘門…'))
  timer=setTimeout(()=>fail('startup'),210000)
  try{
   await config()
   await code()
  }catch{fail('startup')}
 }
 let check,credentials
 try{
  if((window.caches||window.indexedDB)&&window.crypto?.subtle)check=scan()
  if(!keeper&&!student&&(sessionStorage.getItem(freeKey)||window.location?.search.includes('code='))){
   signing=button.disabled=$('gateLogin').disabled=true
   credentials=restore().finally(()=>signing=button.disabled=$('gateLogin').disabled=false)
  }
 }catch{}
 function start(){
  if(checking)return check.then(start)
  if(started||warning.open)return
  if(!missing)mobileDataConfirmed=true
  if (!mobileDataConfirmed && requiresMobileDataWarning()) {warning.showModal();return}
  beginRuntime()
 }
 button.addEventListener('click',()=>{
  if(signing)return
  if(failed){location.reload();return}
  start()
 })
 warningContinue.addEventListener("click",()=>{
  mobileDataConfirmed = true
  closeWarning();beginRuntime()
 })
 warningCancel.addEventListener("click", closeWarning)
 // Direct visitors may still decline a first cellular download.
 if(direct&&!held()&&(!signedOut||recent)&&!window.location?.search.includes('login=1')){
  if(credentials)credentials.then(ok=>{if(ok&&!$('emailDialog').open)start()})
  else start()
 }
 window.EddyGameLaunchGate=Object.freeze({requiresMobileDataWarning})
})()
