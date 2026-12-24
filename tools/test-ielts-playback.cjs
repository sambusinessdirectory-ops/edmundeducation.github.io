const assert=require('node:assert/strict');
let playwright;
try{playwright=require('playwright');}catch{
 playwright=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
}
const browserType=playwright[process.env.LESSON_BROWSER||'chromium'];
const base=process.env.LESSON_URL||'http://localhost:8764';
(async()=>{
 const browser=await browserType.launch();
 try{
 const p=await browser.newPage({viewport:{width:1280,height:850}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(12000);
 // Exercise the real auth entry and its app import using a local session fixture.
 await p.addInitScript(()=>{
  window.EdmundSystemNav={getStudentSession:()=>({token:'fixture',role:'student'}),rememberStudentSession(){}};
  window.EDMUND_SUPABASE={};
  window.supabase={createClient:()=>({
   auth:{getSession:async()=>({data:{session:{}}})},
   rpc:async name=>({data:name==='flashcard_student_session_profile'?[{name:'Test',id:'test'}]:name==='ielts_motion_open'?{account:'A123456789',playback:'F01234567890',started:new Date().toISOString()}:[]})
  })};
 });
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if((process.env.LESSON_URL||process.env.LESSON_CATALOGUE)&&u.origin==='https://edmund-site-assets.edmundeducation.workers.dev'&&
   /^\/site-assets\/v1\/assets\/writing-practice\/questions\/ielts-task1\/model-essay-(?:[1-9]|1[01])-ielts-task1-[a-z-]*\.webp$/.test(u.pathname))return r.continue();
  if(u.origin==='https://edmund-ielts-motion.edmundeducation.workers.dev' && /^\/v1\/T1-0\d\d\/[a-f0-9]{64}\.json$/.test(u.pathname))return r.continue();
  if(u.origin!==base)return r.abort();
  if(['shared-system-nav.js','supabase-config.js','pwa-register.js'].includes(u.pathname.slice(1)))return r.fulfill({contentType:'text/javascript',body:''});
  if(process.env.LESSON_CATALOGUE&&u.pathname==='/ielts-writing-preview/task1-diagrams.json')
   return r.fulfill({path:process.env.LESSON_CATALOGUE});
  if(process.env.LESSON_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 await p.goto(base+'/ielts-chart-teaching.html#T1-033');
 const d=p.locator('#motion-five');
 const result={lessons:0,scenes:0,animated:0};
 for(let n=1;n<=60;n++){
  const route='T1-'+String(n).padStart(3,'0');
  await p.locator('#chart-selector').selectOption(route);
  await p.locator('#motion-launch').click();await d.waitFor();
  assert.equal(await d.locator(':scope > .lesson-watermark > span').count(),5);
  assert.match(await d.locator(':scope > .lesson-watermark .lesson-stamp').textContent(),new RegExp('A123456789 · F01234567890 · '+route));
  const counts=await d.evaluate((el,id)=>{
   const q=s=>el.querySelector(s),select=q('.ml-topic select'),next=q('[data-do=next]');
   const go=k=>q('[data-do='+k+']').click();
   const index=()=>q('.ml-index span').textContent;
   const check=(ok,why)=>{if(!ok)throw Error(id+' '+index()+' '+why)};
   const layer=q(':scope > .lesson-watermark');
   check(layer&&getComputedStyle(layer).pointerEvents==='none'&&layer.clientWidth>0&&layer.clientHeight>0,'watermark bounds');
   const old=window.requestAnimationFrame;
   let tick,scenes=0,animated=0;
   try{
    window.requestAnimationFrame=fn=>{if(fn.name==='tick'){tick=fn;return 0}return old(fn)};
    for(let i=0;i<select.options.length;i++){
     select.value=i;select.dispatchEvent(new Event('change'));
     const targets=[...el.querySelectorAll('button[data-scene]')].map(b=>b.dataset.scene);
     for(const target of targets){
      q('button[data-scene="'+target+'"]').click();
      scenes++;
      check(layer.isConnected&&layer.querySelector('.lesson-stamp').textContent.includes(id),'missing watermark');
      const start=index();
      if(next.disabled){
       animated++;
       tick(performance.now()+5);
       go('play');
       check(next.disabled&&q('[data-do=play]').title==='繼續播放','paused lock');
       next.click();
       el.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
       check(index()===start,'premature advance');
       go('play');tick(performance.now()+600000);
       check(!next.disabled,'late unlock');
      }
      const note=q('.ml-note');
      check(note.textContent.trim()&&getComputedStyle(note).opacity==='1','faded caption');
      if(id==='T1-033'&&target==='8')check(!next.disabled&&!note.getAnimations().length,'static prediction');
     }
    }
    check(Number(index().split('/').at(-1))===scenes,'missing scenes');
    return {scenes,animated};
   }finally{window.requestAnimationFrame=old}
  },route);
  result.lessons++;result.scenes+=counts.scenes;result.animated+=counts.animated;
  await d.locator('[data-do=close]').click();await d.waitFor({state:'detached'});
 }
 console.log(browser.version(),result);
 await p.locator('#chart-selector').selectOption('T1-033');await p.click('#motion-launch');
 const next=d.locator('[data-do=next]');
 await d.locator('.ml-topic select').selectOption('2');
 await next.click();await d.locator('.ml-speed').selectOption('2');
 assert(await next.isDisabled());
 await d.locator('[data-do=analysis]').click();
 await d.locator('.ml-notes .lesson-stamp').waitFor();
 assert(await next.isDisabled());
 await d.locator('[data-do=dismiss]').click();
 await d.locator('[data-do=next]:enabled').waitFor();
 await d.locator('[data-do=replay]').click();assert(await next.isDisabled());
 await d.locator('[data-do=prev]').click();assert(await next.isEnabled());
 await p.keyboard.press('ArrowRight');assert(await next.isDisabled());
 await p.emulateMedia({reducedMotion:'reduce'});
 await d.locator('[data-do=next]:enabled').waitFor();
 await next.click();assert(await next.isEnabled());
 await d.locator('[data-do=close]').click();await d.waitFor({state:'detached'});
 await p.emulateMedia({reducedMotion:'no-preference'});
 await p.locator('#chart-selector').selectOption('T1-022');await p.click('#motion-launch');
 await d.locator('[data-do=classic]').click();
 const legacy=p.locator('#pie-five [data-next]');
 await p.locator('#pie-five .lesson-stamp').waitFor();assert(await legacy.isDisabled());await p.keyboard.press('ArrowRight');
 await p.locator('#pie-five [data-next]:enabled').waitFor();
 assert.match(await p.locator('#pie-five footer span').textContent(),/^1 \/ /);
 await legacy.click();assert(await legacy.isDisabled());
 assert.deepEqual(errors,[]);
 console.log('PASS: all captions, pause, completion, arrow keys, notes, replay, reduced motion and classic pilot');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
