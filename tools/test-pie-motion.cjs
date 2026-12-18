const assert=require('node:assert/strict');
let playwright;
try{playwright=require('playwright');}catch{
 playwright=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
}
const {chromium}=playwright;
const base=process.env.PIE_URL||'http://localhost:8764';
(async()=>{
 const browser=await chromium.launch();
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
   rpc:async name=>({data:name==='flashcard_student_session_profile'?[{name:'Test',id:'test'}]:[]})
  })};
 });
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==base)return r.abort();
  if(['shared-system-nav.js','supabase-config.js','pwa-register.js'].includes(u.pathname.slice(1)))return r.fulfill({contentType:'text/javascript',body:''});
  if(process.env.PIE_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 await p.goto(base+'/ielts-chart-teaching.html#T1-022');
 const {scenes}=await import('../ielts-chart-teaching/motion-story.mjs');
 const {essay,analysis}=await import('../ielts-chart-teaching/pie-five-text.mjs');
 assert.equal(scenes.length,58);
 assert.doesNotMatch(JSON.stringify([analysis,scenes]),/不是|而是/);
 await p.click('#motion-launch');
 const d=p.locator('#motion-five');
 const click=name=>d.locator('[data-do="'+name+'"]').click();
 await d.waitFor();
 if(!process.env.QUICK){
 await click('replay');
 await click('play');
 const first=d.locator('.ml-disc svg').first();
 const transform=await first.evaluate(e=>getComputedStyle(e).transform);
 await p.waitForTimeout(150);
 assert.equal(await first.evaluate(e=>getComputedStyle(e).transform),transform);
 await click('play');
 await click('analysis');
 await d.locator('.ml-notes').waitFor();
 await click('dismiss');
 await d.locator('[data-do="play"][aria-label="暫停"]').waitFor();
 await d.locator('.ml-speed').selectOption('2');
 await click('auto');
 await p.waitForFunction(()=>document.querySelector('#motion-five .ml-index span').textContent.includes('02 / 58'),null,{timeout:12000});
 await click('auto');
 await d.locator('.ml-topic select').selectOption('5');
 await p.waitForTimeout(1700);
 assert.equal(await d.locator('.ml-digit').first().textContent(),'37.0%');
 await p.keyboard.press('ArrowLeft');
 await p.keyboard.press('ArrowRight');
 await click('replay');
 }
 await p.emulateMedia({reducedMotion:'reduce'});
 const failures=[];
 for(const [width,height] of [[1280,850],[1440,750],[820,1030],[390,844],[320,650],[768,530]]){
  await p.setViewportSize({width,height});
  await d.locator('nav button').first().click();
  for(let n=0;n<58;n++){
   const info=await d.evaluate((dialog,n)=>{
    if(n)dialog.querySelector('[data-do="next"]').click();
    const overflow=[...dialog.querySelectorAll('nav,header,footer,.ml-scroll,.ml-stage,.ml-disc,.ml-pair,.ml-wheels,.ml-keyword,.ml-line,.ml-comparison,.ml-contrast,.ml-ranking')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[el.className||el.tagName,el.scrollWidth-el.clientWidth]);
    const clipped=[...dialog.querySelectorAll('.ml-stage:not([data-scene=read],[data-scene=line]),.ml-disc')].filter(el=>el.scrollHeight>el.clientHeight+3).map(el=>[el.className,el.scrollHeight-el.clientHeight]);
    const title=dialog.querySelector('h2').textContent;
    return {title,overflow,clipped};
   },n);
   assert.equal(info.title,scenes[n].title);
   if(info.overflow.length||info.clipped.length)failures.push({width,n,...info});
   if(process.env.CAPTURE&&[1280,390].includes(width)&&[0,8,11,14,32,33,34,35,36,37,51,57].includes(n))await p.screenshot({path:'/tmp/ml-'+width+'-'+n+'.png'});
  }
 }
 if(failures.length)console.log(failures.length,JSON.stringify(failures.slice(0,5)),JSON.stringify(failures.slice(-3)));
 assert.equal((await d.locator('.ml-reading p').allTextContents()).join(' '),essay.join(' '));
 const links=d.locator('[data-evidence]');
 for(const link of await links.all()){
  const target=await link.getAttribute('data-evidence');
  await link.click();
  const [step,part]=target.split(',').map(Number);
  assert.equal(await d.locator('h2').textContent(),scenes.find(s=>s.step===step&&s.part===part).title);
  await click('return');
  assert.equal(await d.locator('.ml-returned:focus').getAttribute('data-evidence'),target);
 }
 await d.locator('nav button').first().click();
 assert.equal(await d.locator('.ml-disc').count(),4);
 assert.equal(await d.evaluate(el=>el.getAnimations({subtree:true}).length),0);
 await click('classic');
 await p.locator('#pie-five').waitFor();
 await p.keyboard.press('Escape');
 await p.locator('#chart-selector').selectOption('T1-023');
 assert.equal(await p.locator('#motion-launch').isVisible(),false);
 assert.deepEqual(errors,[]);
 assert.equal(failures.length,0);
 console.log('PASS: all 58 scenes, 6 sizes, controls, evidence and classic mode.');
 }finally{await browser.close()}
})()
