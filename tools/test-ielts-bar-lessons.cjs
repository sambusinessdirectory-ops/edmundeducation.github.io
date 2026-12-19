const assert=require('node:assert/strict');
let playwright;
try{playwright=require('playwright');}catch{
 playwright=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
}
const browserType=playwright[process.env.BAR_BROWSER||'chromium'];
const base=process.env.BAR_URL||'http://localhost:8764';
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
   rpc:async name=>({data:name==='flashcard_student_session_profile'?[{name:'Test',id:'test'}]:[]})
  })};
 });
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==base)return r.abort();
  if(['shared-system-nav.js','supabase-config.js','pwa-register.js'].includes(u.pathname.slice(1)))return r.fulfill({contentType:'text/javascript',body:''});
  if(process.env.BAR_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 const {barLesson}=await import('../ielts-chart-teaching/bar-course.mjs');
 const numbers=process.env.BARS||'12345678';
 const d=p.locator('#motion-five'), failures=[];
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.goto(base+'/ielts-chart-teaching.html#T1-00'+numbers[0]);
 const sizes=[[1440,750],[1280,850],[820,1030],[390,844],[320,568],[768,530],[1024,645],[1520,1030],[375,667]];
 let total=0,count=0;
 for(const num of numbers){
  const id='T1-00'+num;
  const material=await import('../ielts-chart-teaching/bar-'+num+'.mjs');
  const {scenes,paired,chapters,steps,analysis,artwork}=barLesson(+num,material);
  const original=require('fs').readFileSync('essay-memory-lessons/model-essay-'+num+'-ielts-task1-bar-charts.js','utf8');
  const matches=JSON.parse(original.slice(original.indexOf(']={')+2,original.lastIndexOf('}')+1));
  assert.deepEqual(paired,matches.sentences.map(s=>[s.english,s.chinese]));
  assert(!/不是[^。！？]{0,120}而是/.test(JSON.stringify({scenes,analysis,paired})));
  assert.equal(chapters.length,5);
  for(const s of scenes){
   const g=s.graphic;
   assert(s.title&&s.note&&s.pages.every(j=>analysis[j]));
   assert(!/undefined|NaN/.test(artwork(g)));
   if(!s.chapter||s.predict)assert(!g.pick);
   if(s.chapter>0&&s.chapter<4&&s.part===0)assert(s.predict&&g.type==='plot');
   if(g.pick)assert(scenes.find(x=>x.step===s.step&&x.part===0).predict);
  }
  await p.locator('#chart-selector').selectOption(id);
  await p.click('#motion-launch');
  await d.waitFor();
  assert.equal(await d.getAttribute('data-bar'),num);
  assert.equal(await d.locator('.ml-topic option').count(),steps.length);
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   const issues=await d.evaluate((dialog,scenes)=>{
    const q=s=>dialog.querySelector(s);
    const stage=q('.ml-stage'),out=q('.ml-scroll');
    const issues=[];
    for(const [i,s] of scenes.entries()){
     if(i===0){q('.ml-topic select').value=0;q('.ml-topic select').dispatchEvent(new Event('change'))}
     else q('[data-do=next]').click();
     const check=(ok,issue)=>{if(!ok)issues.push([i+1,issue])};
     check(q('h2').textContent===s.title,'title');
     check(q('.ml-note').textContent===s.note,'note');
     check(!dialog.getAnimations({subtree:true}).length,'animation');
     check(stage.scrollWidth<=stage.clientWidth+1,'overflow x '+(stage.scrollWidth-stage.clientWidth));
     check(out.scrollHeight<=out.clientHeight+1,'outer y '+(out.scrollHeight-out.clientHeight));
     check(dialog.scrollWidth<=dialog.clientWidth+1,'controls');
     const area=stage.getBoundingClientRect();
     if(!['type','line','read'].includes(s.graphic.type)){
      const elements=[stage.firstElementChild,...stage.querySelectorAll('.bc-vertical b,.bc-horizontal b,.bc-group>strong,.bc-audit table,.bc-meta,.bc-proof,.bc-scope strong')];
      if(!q('.bc-wide')?.offsetWidth&&q('.bc-table'))elements.push(q('.bc-table'));
      for(const el of elements){
       const b=el.getBoundingClientRect();if(!b.width)continue;
       if(b.left<area.left-1||b.right>area.right+1||b.top<area.top-1||b.bottom>area.bottom+1){
        issues.push([i+1,el.className||el.textContent.slice(0,12),...[b.left-area.left,b.right-area.right,b.top-area.top,b.bottom-area.bottom].map(Math.round)]);break;
       }
      }
     }
    }
    return issues;
   },scenes);
   if(issues.length)failures.push([num,width,issues.length,issues.slice(0,6)]);
  }
  // Advance the player by one long frame. Prediction must still wait for
  // an explicit Next, even with animation disabled and autoplay engaged.
  await d.evaluate((dialog,scenes)=>{
   const q=s=>dialog.querySelector(s),auto=q('[data-do=auto]');
   const frame=window.requestAnimationFrame;
   try{
    for(const s of scenes.filter(s=>s.predict)){
     const select=q('.ml-topic select');select.value=s.step;select.dispatchEvent(new Event('change'));
     q('[data-scene="'+scenes.indexOf(s)+'"]').click();
     let tick;
     window.requestAnimationFrame=fn=>{tick=fn;return 0};
     auto.click();tick(performance.now()+600000);
     if(q('h2').textContent!==s.title||auto.getAttribute('aria-pressed')!=='false')throw Error('prediction skipped');
    }
   }finally{window.requestAnimationFrame=frame}
  },scenes);
  const result=await d.evaluate((dialog,{scenes,paired})=>{
   const q=s=>dialog.querySelector(s);
   const jump=i=>{q('.ml-topic select').value=i;q('.ml-topic select').dispatchEvent(new Event('change'))};
   for(const s of scenes.filter(s=>!s.part)){
    jump(s.step);q('[data-do=analysis]').click();
    if(!q('.ml-notes').open||!q('.ml-notes p')?.textContent)throw Error('no notes');
    q('[data-do=dismiss]').click();
   }
   const seen=[];let links=0;
   for(let i=0;i<scenes.length;i++){
    const s=scenes[i];
    if(!['line','read'].includes(s.graphic.type))continue;
    jump(s.step);q('[data-scene="'+i+'"]').click();
    if(s.graphic.type==='line'){
     const [en,zh]=paired[s.graphic.id];
     if(q('.ml-line p').textContent!==en||q('.ml-zh').textContent!==zh)throw Error('model '+i);
     seen.push(s.graphic.id);continue;
    }
    const passages=()=>[...dialog.querySelectorAll('[data-evidence]')];
    if(i===scenes.length-1&&passages().map(b=>b.textContent).join(' ')!==paired.map(a=>a[0]).join(' '))throw Error('wording');
    for(let j=0;j<passages().length;j++){
     const b=passages()[j];b.scrollIntoView({block:'center'});
     const [step,part]=b.dataset.evidence.split(',').map(Number);
     b.click();
     if(q('h2').textContent!==scenes.find(x=>x.step===step&&x.part===part).title)throw Error('destination');
     q('[data-do=next]').click();q('[data-do=replay]').click();q('[data-do=return]').click();
     if(q('h2').textContent!==s.title||document.activeElement!==passages()[j])throw Error('bookmark');
     links++;
    }
   }
   if(seen.length!==paired.length)throw Error('incomplete models');
   return links;
  },{scenes,paired});
  total+=scenes.length;count+=result;
  if(!process.env.QUICK){
   await p.setViewportSize({width:1280,height:850});await p.emulateMedia({reducedMotion:'no-preference'});
   const drift=await d.evaluate(async dialog=>{
    const q=s=>dialog.querySelector(s);
    const jump=q('.ml-topic select');jump.value='2';jump.dispatchEvent(new Event('change'));
    const samples=[];
    for(const action of ['replay','next','next','prev']){
     q('[data-do='+action+']').click();
     const stage=q('.ml-stage'),out=q('.ml-scroll');
     const bounds=()=>[stage,out,...stage.querySelectorAll('.bc-vertical,.bc-horizontal,.bc-audit table')].flatMap(e=>{
      const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height,e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]
     });
     const a=bounds();let n=0;
     do{
      await new Promise(resolve=>requestAnimationFrame(resolve));
      const b=bounds();n++;
      if(b.some((v,i)=>Math.abs(v-a[i])>.5))throw Error('drift '+action+' '+a+' '+b);
     }while(q('[data-do=play]').title==='暫停'&&n<240);
     samples.push(n);
    }
    return samples;
   });
   assert(drift.every(n=>n>1));await p.emulateMedia({reducedMotion:'reduce'});
  }
  await d.locator('[data-do=close]').click();await d.waitFor({state:'detached'});
  console.log(id,scenes.length,'scenes',result,'round trips',failures.length,'cumulative layout failures');
 }
 console.log(JSON.stringify({total,count,errors,failures}));
 assert.deepEqual(errors,[]);assert.equal(failures.length,0);
 }finally{await browser.close()}
})()
