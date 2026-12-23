(function(){
 'use strict'
 const $=id=>document.getElementById(id)
 const gate=$('gameStartGate'),button=$('gameStartButton'),warning=$('mobileDataWarning'),warningContinue=$('mobileDataContinue'),warningCancel=$('mobileDataCancel')
 const manifest=JSON.parse($('farmManifest').textContent),pack=manifest.runtime
 const SAFE_CONNECTION_TYPES=new Set(['wifi','ethernet'])
 let mobileDataConfirmed=false,started=false,failed=false,zh=false,student=false,timer
 try{
  zh=localStorage.getItem('eddys.language.v1')==='zh'
  const s=JSON.parse(sessionStorage.getItem('edmund-universal-student-session-v1')||'null')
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

 const t=(en,cn)=>zh?cn:en
 function label(){
  document.documentElement.lang=zh?'zh-Hant':'en'
  $('farmLang').textContent=t('繁中','English')
  $('farmPitch').textContent=t('Grow your first carrots, meet the pets and explore Honeybridge.','種下第一批紅蘿蔔，認識毛孩，一起漫遊蜜橋村。')
  $('gateLabel').textContent=failed?t('Try again','重試'):t('Play now','開始遊戲')
  $('gateLogin').hidden=student&&!failed
  $('gateLogin').textContent=t('Student sign-in','學生登入')
  $('gateInfo').textContent=failed?'':student?t('Student account · Your farm saves automatically.','學生帳戶 · 農場進度會自動儲存。'):t('to save your farm and use Edmund Coins.','後即可儲存農場進度及使用愛德蒙幣。')
  $('dataTitle').textContent=t('Use mobile data?','使用流動數據？')
  const mb=Math.ceil((manifest.initial+pack.bytes)/1e6)
  $('dataCopy').textContent=t('The first visit downloads about '+mb+' MB. Pets load separately. You can wait for Wi-Fi.','首次進入需下載約 '+mb+' MB。寵物會另行載入。你可以等連上 Wi-Fi 再玩。')
  warningContinue.textContent=t('Continue','繼續')
  warningCancel.textContent=t('Not now','稍後再玩')
 }
 label()
 $('farmLang').onclick=()=>{zh=!zh;try{localStorage.setItem('eddys.language.v1',zh?'zh':'en')}catch{}label()}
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
  started=true;button.hidden=true;$('farmLang').hidden=true;$('gateStep').hidden=false
  window.farmFail=fail
  window.__EDDY_PUBLIC_LOADER__={
   progress(bytes){const n=Math.min(88,Math.round(5+bytes/manifest.initial*83));status(n,t('Opening the farm','正在開啟農場')+' · '+n+'%')},
   preparing(){status(92,t('Meeting the five friends…','正在迎接五位好朋友…'))},
   markReady(){if(failed)return;clearTimeout(timer);status(100,t('Welcome!','歡迎！'));gate.hidden=true;document.body.dataset.farmReady='true'}
  }
  status(3,t('Opening the gate…','正在打開閘門…'))
  timer=setTimeout(()=>fail('startup'),210000)
  try{
   await script('/supabase-config.js')
   await script(pack.url,pack.sri).catch(()=>script(pack.url.replace('/v1/','/r2/v1/'),pack.sri))
  }catch{fail('startup')}
 }
 button.addEventListener('click',()=>{
  if(failed){location.reload();return}
  if (!mobileDataConfirmed && requiresMobileDataWarning()) {warning.showModal();return}
  beginRuntime()
 })
 warningContinue.addEventListener("click",()=>{
  mobileDataConfirmed = true
  closeWarning();beginRuntime()
 })
 warningCancel.addEventListener("click", closeWarning)
 window.EddyGameLaunchGate=Object.freeze({requiresMobileDataWarning})
})()
