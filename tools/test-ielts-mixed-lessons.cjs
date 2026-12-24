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
 const sizes=[[1520,1030],[1280,850],[1440,750],[1024,645],[820,1030],[768,530],[390,844],[320,650],[320,568]];
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.goto(base+'/ielts-chart-teaching.html#T1-054');
 const d=p.locator('#motion-five'),problems=[];
 const results={scenes:0,frames:0,links:0,panels:0};
 for(let i=54;i<=Number(process.env.MIXED_END||60);i++){
  const route='T1-0'+i;
  await p.locator('#chart-selector').selectOption(route);
  await p.click('#motion-launch');await d.waitFor();
  assert.equal(await d.getAttribute('data-mixed'),String(i-53));
  const counts=await d.evaluate(dialog=>{
   const q=s=>dialog.querySelector(s),go=n=>q('[data-do='+n+']').click();
   const select=q('.ml-topic select');
   const move=k=>{select.value=k;select.dispatchEvent(new Event('change'))};
   const check=(ok,why)=>{if(!ok)throw Error(dialog.dataset.mixed+' '+q('.ml-index span').textContent+' '+why)};
   move(2);const candidate=q('button.mx-cell');candidate.click();
   check(candidate.getAttribute('aria-pressed')==='true','cell');q('[data-reset]').click();
   check(candidate.getAttribute('aria-pressed')==='false','reset');
   go('analysis');check(q('.ml-notes[open] .ml-zh'),'analysis');go('dismiss');
   const last=select.options.length-1;
   move(last);
   const targets=[...dialog.querySelectorAll('button[data-scene]')].map(x=>x.dataset.scene);
   let links=0;
   for(const target of targets){
    q('[data-scene="'+target+'"]').click();
    const buttons=[...dialog.querySelectorAll('[data-evidence]')];
    for(let j=0;j<buttons.length;j++){
     const key=buttons[j].dataset.evidence;
     dialog.querySelectorAll('[data-evidence]')[j].click();
     check(q('.mx-board')&&q('[data-do=return]').nextElementSibling?.dataset.do==='prev','evidence');
     go('return');const returned=q('.ml-returned');
     check(returned?.dataset.evidence===key&&document.activeElement===returned&&q('[data-scene="'+target+'"]').getAttribute('aria-current')==='true','bookmark');
     links++;
    }
   }
   return {links,scenes:Number(q('.ml-index span').textContent.split('/').at(-1))};
  });
  results.links+=counts.links;results.scenes+=counts.scenes;
  for(const [width,height] of process.env.QUICK?[sizes[1],sizes[5],sizes[8]]:sizes){
   await p.setViewportSize({width,height});
   const run=await d.evaluate(dialog=>{
    const q=s=>dialog.querySelector(s),all=s=>[...dialog.querySelectorAll(s)];
    const select=q('.ml-topic select'),box=q('.ml-stage');
    let frames=0,panels=0;
    const failures={};
    const fail=why=>(failures[why]??=[]).push(frames);
    const rect=n=>n.getBoundingClientRect();
    const outside=(r,b)=>r.x<b.x-1.2||r.y<b.y-1.2||r.right>b.right+1.2||r.bottom>b.bottom+1.2;
    for(let k=0;k<select.options.length;k++){
     select.value=k;select.dispatchEvent(new Event('change'));
     for(const target of all('button[data-scene]').map(b=>b.dataset.scene)){
      q('[data-scene="'+target+'"]').click();
      frames++;
      const note=q('.ml-note'),outer=q('.ml-scroll');
      if(getComputedStyle(note).opacity!=='1'||!note.textContent.trim())fail('caption');
      if(q('[data-do=next]').disabled)fail('lock');
      if(outer.scrollWidth>outer.clientWidth+1||box.scrollWidth>box.clientWidth+1)fail('horizontal');
      if(rect(q('.ml-move')).right>rect(dialog).right+1)fail('footer');
      if(q('.ml-line')&&!q('.ml-line .ml-zh')||q('.ml-reading section')&&!q('.ml-reading .ml-zh'))fail('translation');
      if(q('.ml-line')&&all('.ml-chunk').some(n=>getComputedStyle(n).clipPath!=='none'||getComputedStyle(n).opacity!=='1'))fail('model mask');
      if(q('.mx-board')){
       const bound=rect(box),band=rect(q('.mx-band'));
       if(outside(band,bound))fail('band outside');
       if(all('.mx-panel').some(n=>outside(rect(n),bound)||rect(n).bottom>band.top+1))fail('panel');
       if(all('.mx-cell b,.mx-label').some(n=>outside(rect(n),rect(n.closest('.mx-row')))))fail('row');
       if(all('.mx-wheel').some(n=>n.clientHeight<37))fail('wheel');
       if(rect(note).bottom>rect(outer).bottom+1)fail('caption below');
       if(all('.mx-row').some(n=>n.scrollWidth>n.clientWidth+1))fail('value');
       if(q('.mx-steps'))for(const b of all('[data-review]')){
        b.click();panels++;
        const pass=all('.mx-pass').find(n=>getComputedStyle(n).visibility==='visible');
        if(!pass||!q('[data-state=now]')||b.getAttribute('aria-pressed')!=='true')fail('operand');
        else if([...pass.children].some(c=>outside(rect(c),band)||c.scrollWidth>c.clientWidth+1))fail('equation');
        if(all('.mx-cell small').some(m=>m.textContent&&rect(m).left<rect(m.previousElementSibling).right-1))fail('rank badge');
       }
      }
     }
    }
    return {frames,panels,failures};
   });
   results.frames+=run.frames;results.panels+=run.panels;
   assert.equal(run.frames,counts.scenes);
   if(Object.keys(run.failures).length)problems.push({route,width,height,...run.failures});
  }
  await d.locator('[data-do=close]').click();await d.waitFor({state:'detached'});
 }
 console.log(browser.version(),JSON.stringify(results));
 console.log(JSON.stringify(problems));
 assert.deepEqual(errors,[]);assert.equal(problems.length,0);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
