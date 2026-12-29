// Keep an already-open reader on the same JavaScript release as the public
// site. A Pages deployment does not replace code already loaded in a tab.
(function startReaderReleaseHandshake23(){
  if(!/^https?:$/.test(location.protocol))return;
  // A local build may contain the previously deployed release.json. Never
  // redirect preview/test navigation to that snapshot's release identifier.
  if(['localhost','127.0.0.1','[::1]'].includes(location.hostname))return;
  let checking=false;
  async function check(){
    if(checking||document.visibilityState==='hidden')return;
    checking=true;
    try{
      const response=await fetch('/release.json?reader=2023-b2&ts='+Date.now(),{cache:'no-store'});
      const live=String((await response.json()).release||'');
      if(!/^[a-f0-9]{40}$/i.test(live))return;
      const url=new URL(location.href),loaded=url.searchParams.get('release')||'';
      if(loaded===live){try{sessionStorage.removeItem('cur23-release-reload')}catch{}return}
      const guard=loaded+'>'+live;
      try{if(sessionStorage.getItem('cur23-release-reload')===guard)return;sessionStorage.setItem('cur23-release-reload',guard)}catch{}
      url.searchParams.set('release',live);location.replace(url.href);
    }catch{}finally{checking=false}
  }
  addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
  setInterval(check,60000);check();
})();

// If Firefox refuses a read or write, keep this lesson usable in the current tab.
// Only changed keys are held in memory. Existing device data stays untouched.
function createReaderStore(name) {
  const changes = new Map();
  let device;
  if (!new URLSearchParams(location.search).has('readerRecovery')) {
    try { device = window[name]; } catch {}
  }
  let writable = !!device;
  return {
    get persistent() { return writable; },
    getItem(key) {
      if (changes.has(key)) return changes.get(key);
      try { return device?.getItem(key) ?? null; } catch { writable = false; return null; }
    },
    setItem(key, value) {
      const text = String(value);
      if (writable) {
        try { device.setItem(key, text); return; } catch { writable = false; }
      }
      changes.set(key, text);
    },
    removeItem(key) {
      if (writable) {
        try { device.removeItem(key); return; } catch { writable = false; }
      }
      changes.set(key, null);
    },
    keys() {
      const keys = new Set();
      try { for (let i=0; device && i<device.length; i++) keys.add(device.key(i)); } catch { writable=false; }
      for (const [key,value] of changes) { if (value===null) keys.delete(key); else keys.add(key); }
      return [...keys];
    }
  };
}
const readerStore23 = createReaderStore('localStorage');
const readerSession23 = createReaderStore('sessionStorage');

// Migrate each slot on first use. Preserve the unmodified source record for
// recovery, including personal notes and any completion we cannot substantiate.
(function migrateReadingSlot23(){
  if(readerStore23.getItem('cur23-evidence-version')==='2')return;
  const original=Object.fromEntries(readerStore23.keys().filter(k=>
    /^(cur23-|class23-|2023-draft-)/.test(k)&&k!=='cur23-v11-slots'&&!k.startsWith('cur23-slot')
  ).map(k=>[k,readerStore23.getItem(k)]));
  const parse=(key,fallback)=>{try{return JSON.parse(original[key]||'null')??fallback}catch{return fallback}};
  const raw=parse('cur23-done',[]),done=Array.isArray(raw)?raw.filter(t=>typeof t==='string'):[];
  const state=parse('cur23-audioState',{}),positions=parse('cur23-v11-stage-positions',{});
  const suspect=done.some(id=>id.startsWith('heard:'))&&done.filter(id=>id.startsWith('review:')).length>=151;
  const slot=parse('cur23-v11-slots',{}).active||'1';
  if(Object.keys(original).length&&!readerStore23.getItem('cur23-slot-backup-2-'+slot)){
    readerStore23.setItem('cur23-slot-backup-2-'+slot,JSON.stringify(original));
  }
  if(suspect){
    readerStore23.setItem('cur23-unverified-history','1');
    readerStore23.setItem('cur23-clean-legacy-notes','1');
    readerStore23.setItem('cur23-done',JSON.stringify(done.filter(k=>/^p\d+-u\d+$/.test(k)||/^4\|/.test(k))));
    readerStore23.setItem('cur23-v11-review','-1');
    if(positions && typeof positions==='object'){
      for(const stage of [0,1,2])delete positions[stage];
      readerStore23.setItem('cur23-v11-stage-positions',JSON.stringify(positions));
    }
    readerStore23.removeItem('cur23-audioState');
    readerStore23.removeItem('cur23-cue');
  }
  // Previously inferred cursor advances alone are insufficient proof. Preserve
  // old audio snapshots and notes, only reuse independently confirmed stops.
  const validOld=done.filter(key=>key.startsWith('cue:')&&!suspect);
  readerStore23.setItem('cur23-confirmed-cues',JSON.stringify(validOld));
  readerStore23.setItem('cur23-evidence-version','2');
})();
