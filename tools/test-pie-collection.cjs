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
 const {reconstructions}=await import('../ielts-chart-teaching/reconstructions.mjs');
 const failures=[];
 console.log(await p.evaluate(()=>navigator.userAgent));
 const numbers=process.env.PIES||'12346';
 const d=p.locator('#motion-five');
 const click=name=>d.locator('[data-do="'+name+'"]').click();
 await p.goto(base+'/ielts-chart-teaching.html#T1-0'+(17+Number(numbers[0])));
 for(const num of numbers){
  const id='T1-0'+(17+Number(num));
  const data=reconstructions[id];
  const {lesson}=await import('../ielts-chart-teaching/pie-'+num+'.mjs');
  const {scenes,steps,paired,analysis,keys,titles,artwork,startOf}=lesson(data);
  if(id==='T1-018'){
   // Learners get an unmarked comparison before each answer, even from a chapter jump.
   const intro=scenes.filter(s=>s.chapter===0).map(s=>s.graphic);
   const overview=scenes.filter(s=>s.chapter===1).map(s=>s.graphic);
   assert.deepEqual(intro.slice(0,3).map(g=>g.reveal),['titles','keys','total']);
   for(const g of intro.filter(g=>g.type==='wheels')){
    assert.deepEqual(g.ids,[0,1,2]);
    assert.equal(g.focus,null);
   }
   assert.equal(intro[3].type,'scope');
   assert.equal(intro[3].place,'the USA');
   assert.deepEqual(overview.slice(0,4).map(g=>g.focus),[null,'max','max','max']);
   assert.deepEqual(overview.slice(2,4).map(g=>g.group),['pair','exception']);
   const low=overview.findIndex(g=>g.focus==='min');
   assert(low>0&&overview[low-1].focus===null);
   for(const [g,answers] of [[overview[1],['43%','37%','42%']],[overview[low],['14%','16%','16%']]]){
    assert(g.stagger>0);
    const html=artwork(g);
    assert.deepEqual([...html.matchAll(/class="ml-digit">([^<]+)/g)].map(m=>m[1]),answers);
   }
   assert.match(artwork(overview[low]),/data-focus="0,3"/);
   assert.match(artwork(overview[low]),/並列最低/);
  }else{
   const intro=scenes.filter(s=>s.chapter===0).map(s=>s.graphic);
   const overview=scenes.filter(s=>s.chapter===1).map(s=>s.graphic);
   assert.deepEqual(intro.slice(0,3).map(g=>g.reveal),['titles','keys','total']);
   assert.equal(intro[3].type,'brief');
   for(const g of [...intro.slice(0,3),overview[0]]){
    assert.equal(g.type,'wheels');
    assert.deepEqual(g.ids,data.panels.map((_,i)=>i));
    assert.equal(g.focus,null);
   }
   for(const chapter of [2,3]){
    const g=scenes.find(s=>s.chapter===chapter).graphic;
    assert(g.focus===null||g.type==='scan'&&!g.rule);
   }
   if(num!=='3')assert.equal(overview[1].focus,'max');
   if(num==='2'){
    for(const leader of [0,2]){
     const g=overview.find(g=>g.leader===leader);
     assert.equal(artwork(g).split('ml-leader').length-1,leader===0?4:2);
    }
   }
   const matches={3:{rise:[3,4,5],lastTie:[0,1,2],flat:[2]},4:{largest:[0],highest:[3],twice:[2,4]},6:{steadyFall:[3],sameStart:[1,2]}};
   for(const [rule,expected] of Object.entries(matches[num]||{})){
    const html=artwork(scenes.find(s=>s.graphic.rule===rule).graphic);
    assert.deepEqual([...html.matchAll(/<tr class="age(\d+) is-match"/g)].map(m=>+m[1]),expected);
   }
  }
  assert.equal(data.categories.length,keys.length);
  assert.equal(data.panels.length,titles.length);
  assert.deepEqual([...new Set(scenes.flatMap(s=>s.pages))].sort((a,b)=>a-b),analysis.map((_,i)=>i));
  assert.doesNotMatch(JSON.stringify([scenes,analysis,paired]),/不是|而是|交代清楚|四張圖，先看哪裏/);
  assert.deepEqual(scenes.filter(s=>s.graphic.type==='line').map(s=>s.graphic.id),paired.map((_,i)=>i));
  for(const [en,zh] of paired){
   assert(en&&zh);
   assert(analysis.some(note=>note.split('\n').includes(en)),en);
  }
  for(const panel of data.panels)assert.equal(panel.values.reduce((a,b)=>a+b),100);
  for(const {title,graphic:g,note} of scenes){
   const html=artwork(g);
   assert.doesNotMatch(html,/undefined|NaN|Infinity/);
   if(g.words)assert(g.words.includes(g.accent||g.words),g.words);
   if(g.type==='line')for(const a of g.accents)assert(paired[g.id][0].includes(a),a);
   assert(title&&note);
   if(g.move||g.type==='series')assert.match(title,/動態分析/);
  }
  await p.locator('#chart-selector').selectOption(id);
  await p.setViewportSize({width:1280,height:850});
  await p.emulateMedia({reducedMotion:'no-preference'});
  await p.click('#motion-launch');
  await d.waitFor();
  assert.equal(await d.getAttribute('data-pie'),num);
  assert.equal(await d.locator('nav button').count(),5);
  assert.equal(await d.locator('.ml-topic option').count(),steps.length);
  assert.equal(await d.locator('[data-do="classic"]').count(),0);
  if(!process.env.QUICK){
   await click('replay');await click('play');
   const still=()=>d.locator('.ml-disc svg').first().evaluate(n=>getComputedStyle(n).opacity);
   const paused=await still(); await p.waitForTimeout(150);assert.equal(await still(),paused);
   await click('analysis');await click('dismiss');
   await click('play');await click('analysis');await click('dismiss');
   await d.locator('[data-do="play"][aria-label="暫停"]').waitFor();
   await d.locator('.ml-speed').selectOption('2');
   await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowLeft');
   await d.evaluate(el=>{
    for(let i=0;i<6;i++)el.querySelector('[data-do=next]').click();
    for(let i=0;i<3;i++)el.querySelector('[data-do=prev]').click();
   });
   assert.equal(await d.locator('h2').textContent(),scenes[0].title);
   await d.locator('.ml-topic select').selectOption('0');
   await click('auto');
   await p.waitForFunction(()=>document.querySelector('#motion-five .ml-index span').textContent.includes('02 / '),null,{timeout:18000});
   await click('auto');
  }
  if(id==='T1-018'){
   // The transient scrollbar disappeared before our reduced-motion layout pass.
   // Exercise the real transition between dinner and snacks, including replay.
   await p.setViewportSize({width:1520,height:1030});
   await d.locator('.ml-topic select').selectOption('3');
   await d.locator('button[data-scene="'+(startOf(3)+2)+'"]').click();
   await d.locator('.ml-speed').selectOption('1');
   await d.locator('[data-do=next]:enabled').waitFor();
   const drift=await d.evaluate(async dialog=>{
    const stage=dialog.querySelector('.ml-stage');
    const bounds=()=>[...stage.querySelectorAll('.ml-disc svg')].flatMap(svg=>{
     const r=svg.getBoundingClientRect();
     return [r.x,r.y,r.width,r.height];
    });
    const before=bounds();
    if(before.length!==12)return 'expected three plots';
    for(const command of ['next','replay','prev']){
     dialog.querySelector('[data-do="'+command+'"]').click();
     const start=performance.now();
     do{
      await new Promise(requestAnimationFrame);
      if(stage.scrollWidth>stage.clientWidth||stage.scrollHeight>stage.clientHeight)return 'overflow during '+command;
      const now=bounds();
      if(now.length!==before.length||now.some((v,i)=>Math.abs(v-before[i])>.5))return 'plot moved during '+command;
     }while(performance.now()-start<1100);
    }
    return null;
   });
   assert.equal(drift,null);
  }
  await p.emulateMedia({reducedMotion:'reduce'});
  for(const [width,height] of [[1280,850],[1440,750],[820,1030],[390,844],[320,650],[768,530]]){
   await p.setViewportSize({width,height});
   await d.locator('nav button').first().click();
   for(let n=0;n<scenes.length;n++){
    const info=await d.evaluate((dialog,n)=>{
     if(n)dialog.querySelector('[data-do="next"]').click();
     const one=s=>dialog.querySelector(s),all=s=>[...dialog.querySelectorAll(s)];
     const overflow=all('nav,header,footer,.ml-scroll,.ml-stage,.ml-disc,.ml-pair,.ml-collection,.ml-keyword,.ml-line,.ml-comparison,.ml-series,.ml-reading,.ml-type').filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[el.className||el.tagName,el.scrollWidth-el.clientWidth]);
     const clipped=all('.ml-disc,.ml-pair,.ml-collection,.ml-stage:not([data-scene=read],[data-scene=line])').filter(el=>el.scrollHeight>el.clientHeight+3).map(el=>[el.className,el.scrollHeight-el.clientHeight]);
     const stage=one('.ml-stage');
     return {title:one('h2').textContent,overflow,clipped,
      note:one('.ml-note').textContent,zh:all('.ml-stage .ml-zh').map(el=>el.textContent),
      en:all('.ml-stage p').map(el=>el.textContent),top:stage.scrollTop,
      labels:all('.ml-disc').map(el=>[+el.dataset.panel,[...el.querySelectorAll('.ml-labels i')].map(e=>e.textContent)]),
      paths:all('.ml-parts path').every(path=>path.getAttribute('d')?.startsWith('M')&&!/NaN/.test(path.getAttribute('d'))),
      animations:dialog.getAnimations({subtree:true}).length};
    },n);
    const scene=scenes[n],g=scene.graphic;
    assert.equal(info.title,scene.title);assert.equal(info.note,scene.note);
    assert(info.paths);assert.equal(info.animations,0);
    for(const [id,labels] of info.labels)assert.deepEqual(labels,data.panels[id].values.map(n=>n+'%'));
    if(g.type==='line')assert.deepEqual([info.en[0],info.zh[0]],paired[g.id]);
    if(g.words)assert.deepEqual(info.zh,[g.zh]);
    if(info.overflow.length||info.clipped.length||info.top)failures.push([num,width,n,g.type,info.overflow,info.clipped,info.top]);
    if(process.env.PIE_CAPTURE&&[1280,390,320].includes(width)&&
       (n===0||n===scenes.length-1||scenes.findIndex(s=>s.graphic.type===g.type)===n||g.mode==='double'||g.type==='series'))
     await d.screenshot({path:process.env.PIE_CAPTURE+'/'+num+'-'+width+'-'+n+'.png'});
   }
  }
  const text=await d.locator('.ml-reading p').allTextContents();
  assert.equal(text.join(' '),paired.map(x=>x[0]).join(' '));
  assert.equal((await d.locator('.ml-stage .ml-zh').allTextContents()).join(''),paired.map(x=>x[1]).join(''));
  const count=await d.locator('[data-evidence]').count();
  for(const [n,s] of scenes.entries()){
   if(s.graphic.type!=='read')continue;
   await d.locator('.ml-topic select').selectOption(String(s.step));
   await d.locator('button[data-scene="'+n+'"]').click();
   await click('analysis');
   const leaves=await d.locator('.ml-notes p').evaluateAll(nodes=>nodes.map(node=>{
    const copy=node.cloneNode(true);
    for(const gloss of copy.querySelectorAll('.ml-zh'))gloss.remove();
    return copy.textContent;
   }));
   assert.deepEqual(leaves,s.pages.map(i=>analysis[i]));
   await click('dismiss');
   for(const button of await d.locator('[data-evidence]').all()){
    const address=await button.getAttribute('data-evidence');
    const [step,part]=address.split(',').map(Number);
    await button.click();
    assert.equal(await d.locator('h2').textContent(),scenes[startOf(step)+part].title);
    if(!process.env.QUICK&&part===0){await click('next');await click('replay');await click('prev');}
    await click('return');
    assert.equal(await d.locator('h2').textContent(),s.title);
    assert(await button.evaluate(el=>el===document.activeElement&&el.classList.contains('ml-returned')));
   }
  }
  await click('next'); await d.waitFor({state:'detached'});
  console.log(id,scenes.length,'scenes',count,'excerpt links',failures.length,'cumulative issues');
 }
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
 console.log(JSON.stringify(failures.slice(0,24)));
 assert.deepEqual(errors,[]);assert.equal(failures.length,0);
 }finally{await browser.close()}
})()
