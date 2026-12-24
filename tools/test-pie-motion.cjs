const assert=require('node:assert/strict');
let playwright;
try{playwright=require('playwright');}catch{
 playwright=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
}
const browserType=playwright[process.env.PIE_BROWSER||'chromium'];
const base=process.env.PIE_URL||'http://localhost:8764';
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
  if(u.origin==='https://edmund-ielts-motion.edmundeducation.workers.dev' && /^\/v1\/T1-0\d\d\/[a-f0-9]{64}\.json$/.test(u.pathname))return r.continue();
  if(u.origin!==base)return r.abort();
  if(['shared-system-nav.js','supabase-config.js','pwa-register.js'].includes(u.pathname.slice(1)))return r.fulfill({contentType:'text/javascript',body:''});
  if(process.env.PIE_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 await p.goto(base+'/ielts-chart-teaching.html#T1-022');
 const {scenes,startOf}=await import('../ielts-chart-teaching/motion-story.mjs');
 const {essay,analysis}=await import('../ielts-chart-teaching/pie-five-text.mjs');
 const {chinese}=await import('../ielts-chart-teaching/pie-five-text.mjs');
 assert.equal(chinese.length,essay.length);
 assert.equal(scenes.length,72);
 assert.deepEqual(scenes.slice(0,3).map(s=>s.graphic.reveal),['titles','keys','total']);
 for(const {graphic:g} of scenes.slice(0,3)){
  assert.deepEqual(g.ids,[0,1,2,3]);
  assert.equal(g.age,null);
 }
 assert.equal(scenes[3].graphic.type,'brief');
 const first=scenes.slice(startOf(3),startOf(4)).map(s=>s.graphic);
 assert.deepEqual(first.map(g=>g.type),['pies','scan','scan','pies','pies','compare']);
 assert.deepEqual(first[0].ids,[0,1,2,3]);
 assert.equal(first[0].age,null);
 assert.equal(first[1].rule,undefined);
 assert.equal(first[2].rule,'largest');
 assert.equal(scenes[startOf(6)].graphic.age,null);
 assert.equal(scenes[startOf(12)].graphic.age,null);
 assert.doesNotMatch(JSON.stringify(scenes),/四張圖，先看哪裏|顏色代表甚麼|哪個年份屬於預測|交代清楚/);
 for(const s of scenes.filter(s=>[3,4,10,12].includes(s.step)))assert.match(s.title,/靜態分析/);
 for(const s of scenes.filter(s=>[5,6,7,11,14].includes(s.step)))assert.match(s.title,/動態分析/);
 assert.doesNotMatch(JSON.stringify([analysis,scenes]),/不是|而是/);
 await p.click('#motion-launch');
 const d=p.locator('#motion-five');
 const click=name=>d.locator('[data-do="'+name+'"]').click();
 await d.waitFor();
 if(!process.env.QUICK){
 await click('replay');
 await click('play');
 const first=d.locator('.ml-disc svg').first();
 const opacity=await first.evaluate(e=>getComputedStyle(e).opacity);
 await p.waitForTimeout(150);
 assert.equal(await first.evaluate(e=>getComputedStyle(e).opacity),opacity);
 await click('play');
 await click('analysis');
 await d.locator('.ml-notes').waitFor();
 await click('dismiss');
 await d.locator('[data-do="play"][aria-label="暫停"]').waitFor();
 await d.locator('.ml-speed').selectOption('2');
 await click('auto');
 await p.waitForFunction(total=>document.querySelector('#motion-five .ml-index span').textContent.includes('02 / '+total),scenes.length,{timeout:12000});
 await click('auto');
 await d.locator('.ml-topic select').selectOption('5');
 await click('next');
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
  for(let n=0;n<scenes.length;n++){
   const info=await d.evaluate((dialog,n)=>{
    if(n)dialog.querySelector('[data-do="next"]').click();
    const overflow=[...dialog.querySelectorAll('nav,header,footer,.ml-scroll,.ml-stage,.ml-disc,.ml-pair,.ml-wheels,.ml-keyword,.ml-line,.ml-comparison,.ml-contrast,.ml-ranking')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[el.className||el.tagName,el.scrollWidth-el.clientWidth]);
    const clipped=[...dialog.querySelectorAll('.ml-stage:not([data-scene=read],[data-scene=line]),.ml-disc')].filter(el=>el.scrollHeight>el.clientHeight+3).map(el=>[el.className,el.scrollHeight-el.clientHeight]);
    const title=dialog.querySelector('h2').textContent;
    const zh=[...dialog.querySelectorAll('.ml-zh')].map(el=>el.textContent);
    const bilingual=[...dialog.querySelectorAll('.ml-stage p')].every(el=>{
     const en=getComputedStyle(el),cn=getComputedStyle(el.nextElementSibling);
     return el.nextElementSibling.matches('.ml-zh')&&en.color!==cn.color&&parseFloat(en.fontSize)>parseFloat(cn.fontSize);
    });
    return {title,overflow,clipped,zh,bilingual};
   },n);
   assert.equal(info.title,scenes[n].title);
   assert.ok(info.bilingual);
   const g=scenes[n].graphic;
   if(g.type==='scan'&&g.rule){
    const values=await d.locator('tr.is-match .ml-result').allTextContents();
    assert.deepEqual(values,{largest:['35.8'],fall:['−2.8','−15.4'],rise:['+18.2']}[g.rule]);
   }
   if(g.type==='line')assert.deepEqual(info.zh,[chinese[g.id]]);
   if(g.type==='read')assert.equal(info.zh.join(''),chinese.slice(g.start,g.end).join(''));
   assert.ok(info.zh.every(t=>t&&!t.includes('undefined')));
   if(info.overflow.length||info.clipped.length)failures.push({width,n,...info});
   if(process.env.CAPTURE&&[1280,390].includes(width)&&[0,2,3,9,10,11,24,25,29,32,42,50,56,67,71].includes(n))await p.screenshot({path:'/tmp/ml-'+width+'-'+n+'.png'});
  }
  // The Overview bookmark must survive replay and movement across multiple graphics.
  await d.locator('nav button').last().click();
  await click('next');
  const excerpt=d.getByRole('button',{name:'while older groups,',exact:true});
  await excerpt.click();
  const back=d.getByRole('button',{name:/返回範文/});
  assert.ok(await back.isVisible());
  assert.ok(await back.evaluate(b=>b.getBoundingClientRect().top>=0&&b.getBoundingClientRect().right<=innerWidth));
  if(process.env.CAPTURE&&[1280,390].includes(width))await p.screenshot({path:'/tmp/ml-'+width+'-return.png'});
  await click('next');
  await click('replay');
  await click('prev');
  await back.click();
  assert.equal(await d.locator('h2').textContent(),scenes[startOf(15)+1].title);
  assert.ok(await excerpt.evaluate(el=>el===document.activeElement&&el.classList.contains('ml-returned')));
  assert.equal(await back.isVisible(),false);
  await d.locator('[data-scene="'+(scenes.length-1)+'"]').click();
 }
 if(failures.length)console.log(failures.length,JSON.stringify(failures.slice(0,5)),JSON.stringify(failures.slice(-3)));
 assert.equal((await d.locator('.ml-reading p').allTextContents()).join(' '),essay.join(' '));
 const links=d.locator('[data-evidence]');
 assert.equal(await links.count(),16);
 const expected=['line','compare','pies','type','pies','pies','half','compare','rank','pies','pies','pies','line','phrase','compare','pies'];
 for(const link of await links.all()){
  const target=await link.getAttribute('data-evidence');
  await link.click();
  assert.equal(await d.locator('.ml-stage').getAttribute('data-scene'),expected.shift());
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
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 assert.equal(await p.locator('#pie-launch').isVisible(),false);
 await p.locator('#chart-selector').selectOption('T1-024');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 assert.equal(await p.locator('#pie-launch').isVisible(),false);
 await p.locator('#chart-selector').selectOption('T1-033');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 await p.locator('#chart-selector').selectOption('T1-043');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 await p.locator('#chart-selector').selectOption('T1-053');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 await p.locator('#chart-selector').selectOption('T1-054');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 await p.locator('#chart-selector').selectOption('T1-060');
 assert.equal(await p.locator('#motion-launch').isVisible(),true);
 assert.deepEqual(errors,[]);
 assert.equal(failures.length,0);
 console.log('PASS: all 72 scenes, 6 sizes, controls, evidence and classic mode.');
 }finally{await browser.close()}
})()
