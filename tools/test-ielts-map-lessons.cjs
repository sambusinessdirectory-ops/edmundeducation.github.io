const assert=require('node:assert/strict');
let playwright;
try{playwright=require('playwright');}catch{
 playwright=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
}
const browserType=playwright[process.env.MAP_BROWSER||'chromium'];
const base=process.env.MAP_URL||'http://localhost:8764';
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
  if((process.env.MAP_URL||process.env.MAP_CATALOGUE)&&u.origin==='https://edmund-site-assets.edmundeducation.workers.dev'&&
   /^\/site-assets\/v1\/assets\/writing-practice\/questions\/ielts-task1\/model-essay-(?:[1-9]|10)-ielts-task1-maps\.webp$/.test(u.pathname))return r.continue();
  if(u.origin==='https://edmund-ielts-motion.edmundeducation.workers.dev' && /^\/v1\/T1-0\d\d\/[a-f0-9]{64}\.json$/.test(u.pathname))return r.continue();
  if(u.origin!==base)return r.abort();
  if(['shared-system-nav.js','supabase-config.js','pwa-register.js'].includes(u.pathname.slice(1)))return r.fulfill({contentType:'text/javascript',body:''});
  if(process.env.MAP_CATALOGUE&&u.pathname==='/ielts-writing-preview/task1-diagrams.json')
   return r.fulfill({path:process.env.MAP_CATALOGUE});
  if(process.env.MAP_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 const {mapLesson}=await import('../ielts-chart-teaching/map-course.mjs');
 const numbers=(process.env.MAPS||'1,2,3,4,5,6,7,8,9,10').split(',');
 const d=p.locator('#motion-five'), failures=[];
 async function changeMotion(reduce){
  await p.emulateMedia({reducedMotion:reduce?'reduce':'no-preference'});
  // WebKit can update an existing MediaQueryList one frame after fresh queries.
  await p.waitForFunction(value=>{
   const btn=document.querySelector('#motion-five [data-do=play]');
   return matchMedia('(prefers-reduced-motion: reduce)').matches===value&&(!btn||btn.disabled===value);
  },reduce);
 }
 await changeMotion(true);
 await p.goto(base+'/ielts-chart-teaching.html#T1-0'+(+numbers[0]+32));
 const sizes=[[1440,750],[1280,850],[820,1030],[390,844],[320,568],[768,530],[1024,645],[1520,1030],[375,667],[320,650]];
 let total=0,count=0;
 for(const num of numbers){
  const id='T1-'+String(+num+32).padStart(3,'0');
  const material=await import('../ielts-chart-teaching/map-'+num+'.mjs');
  const {scenes,paired,chapters,steps,analysis,artwork}=mapLesson(+num,material);
  const original=require('fs').readFileSync('essay-memory-lessons/model-essay-'+num+'-ielts-task1-maps.js','utf8');
  const matches=JSON.parse(original.slice(original.indexOf(']={')+2,original.lastIndexOf('}')+1));
  assert.deepEqual(paired,matches.sentences.map(s=>[s.english,s.chinese]));
  assert(!/不是[^。！？]{0,120}而是/.test(JSON.stringify({scenes,analysis,paired})));
  assert.equal(chapters.length,5);
  for(const s of scenes){
   const g=s.graphic;
   assert(s.title&&s.note&&s.pages.every(j=>analysis[j]));
   assert(!/undefined|NaN/.test(artwork(g)));
   if(s.predict)assert(!g.beats?.length);
   if(s.chapter>0&&s.chapter<4&&s.part===0)assert(s.predict&&g.phase==='predict');
   if(g.phase==='locate'||g.phase==='proof')assert(g.beats.length);
  }
  await p.locator('#chart-selector').selectOption(id);
  await p.click('#motion-launch');
  await d.waitFor();
  assert.equal(await d.getAttribute('data-map'),num);
  assert.equal(await d.locator('.ml-topic option').count(),steps.length);
  await d.locator('[data-do=source]').click();
  await d.locator('.lg-source img').evaluate(el=>el.decode());
  assert.deepEqual(await d.locator('.lg-source img').evaluate(el=>[el.naturalWidth,el.naturalHeight]),material.size);
  await d.locator('[data-do=dismiss]').click();
  const plan=d.locator('.mp-window svg').first();
  await plan.click();
  assert.equal(await d.locator('.mp-pins circle').count(),1);
  await d.locator('[data-clear]').click();
  assert.equal(await d.locator('.mp-pins circle').count(),0);
  await d.locator('[data-viewmode=A]').click();
  await d.locator('[data-zoom="1"]').click();
  await d.locator('.mp-window').first().focus();
  await p.keyboard.press('ArrowRight');
  await d.locator('[data-viewmode=B]').click();
  await d.evaluate((e,crops)=>{
   const views=[...e.querySelectorAll('.mp-window svg')].map((s,k)=>{
    const [x,y,w,h]=crops[k],v=s.viewBox.baseVal;
    return [(v.x-x)/w,(v.y-y)/h,v.width/w];
   });
   if(views[0][0]<=.25||views[0][2]!==.5||views[0].some((a,i)=>Math.abs(a-views[1][i])>.001))throw Error('lost inspection on switch');
  },material.crops);
  await d.locator('[data-zoom="0"]').click();
  await d.locator('[data-viewmode=both]').click();
  await p.keyboard.press('ArrowRight');
  await p.keyboard.press('ArrowLeft');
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
      const elements=[stage.firstElementChild,...stage.querySelectorAll('.mp-window,.mp-task,.mp-strip,.mp-read span,.mp-controls,.mp-plan,.mp-date,.mp-root button,.bc-scope strong,.bc-proof')];
      if(s.graphic.type==='map')check(q('.mp-window').clientHeight>49,'collapsed source');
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
   if(issues.length)console.log(num,width,JSON.stringify(issues.slice(0,3)));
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
     const back=q('[data-do=return]'),prev=q('[data-do=prev]');
     if(back.nextElementSibling!==prev||back.hidden||back.getBoundingClientRect().right>prev.getBoundingClientRect().left||dialog.scrollWidth>dialog.clientWidth+1)throw Error('return placement');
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
  // Exercise the player clock at points inside each comparison. This catches
  // stationary routes, stale masks, wrong coordinates and obscured evidence.
  await changeMotion(false);
  for(const [width,height] of [[1350,922],[320,568]]){
   await p.setViewportSize({width,height});
   await d.evaluate((e,scenes)=>{
    const q=s=>e.querySelector(s),go=a=>q('[data-do='+a+']').click();
    let tick;
    const raf=window.requestAnimationFrame;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+q('.ml-index span').textContent)};
    const jump=s=>{const select=q('.ml-topic select');select.value=s.step;select.dispatchEvent(new Event('change'));q('[data-scene="'+scenes.indexOf(s)+'"]').click()};
    const step=ms=>tick(performance.now()+ms);
    try{
     window.requestAnimationFrame=fn=>{tick=fn;return 0};
     for(const [i,s] of scenes.entries()){
      const g=s.graphic;
      if(i&&scenes[i-1].chapter!==s.chapter){
       jump(scenes[i-1]);if(q('[data-do=next]').disabled)step(600000);
       go('next');step(950);
       check(q('.bc-chapter')&&getComputedStyle(q('.bc-chapter')).opacity>.95,'chapter');
       go('skip');check(!q('.bc-chapter')&&q('h2').textContent===s.title,'skip');
       go('prev');check(q('.bc-chapter'),'backwards');step(2000);check(!q('.bc-chapter'),'stale chapter');
      }
      if(g.beats?.length){
       jump(s);
       const root=q('.mp-root'),sig=()=>[...e.querySelectorAll('.mp-window,.mp-strip,.mp-controls')].flatMap(f=>{
        const b=f.getBoundingClientRect();return [b.x,b.y,b.width,b.height]
       });
       const base=sig(),start=performance.now();
       let elapsed=0;
       for(const [j,m] of g.beats.entries()){
        const nodes=[...root.querySelectorAll('.mp-mark[data-index="'+j+'"]')];
        check(nodes.length===m.marks.filter(Boolean).length,'missing operand');
        tick(start+elapsed+(m.anchor?130:205));
        const strokes=[...nodes[0].querySelectorAll('mask path')];
        const dash=strokes.reduce((sum,p)=>sum+Number(p.getAttribute('stroke-dashoffset')),0)/strokes.length;
        check(dash>0&&dash<1,'no motion '+m.key+' '+dash);
        if(m.gates){
         for(let k=0;k<m.gates;k++){
          tick(start+elapsed+265+325*k);
          check(q('.mp-read').textContent.includes('閘口 '+(k+1)),'gate number');
          check(strokes.length===m.gates&&strokes.every((path,index)=>
           +path.getAttribute('opacity')===(index<=k?1:0)&&
           +path.getAttribute('stroke-dashoffset')===(index<=k?0:1)),'gate reveal '+(k+1));
         }
        }
        tick(start+elapsed+m.duration-80);
        check(root.dataset.active===m.key,'reading '+m.key);
        for(const el of nodes){
         const side=el.closest('[data-panel]').dataset.panel==='A'?0:1;
         const path=el.querySelector('mask path');
         check(el.dataset.key===m.key&&[...el.querySelectorAll('mask path')].map(p=>p.getAttribute('d')).join('')===m.marks[side][1].replace(/^[~!]/,''),'identity '+m.key);
         check(+el.getAttribute('opacity')===1&&[...el.querySelectorAll('mask path')].every(p=>+p.getAttribute('opacity')===1&&+p.getAttribute('stroke-dashoffset')===0),'absent mark '+m.key);
         const svg=el.closest('svg'),box=svg.viewBox.baseVal;
         const point=path.getPointAtLength(0);
         const rect=svg.getBoundingClientRect(),scale=Math.min(rect.width/box.width,rect.height/box.height);
         const expected=[rect.left+rect.width/2+(point.x-box.x-box.width/2)*scale,rect.top+rect.height/2+(point.y-box.y-box.height/2)*scale];
         const actual=point.matrixTransform(svg.getScreenCTM());
         check(Math.max(Math.abs(actual.x-expected[0]),Math.abs(actual.y-expected[1]))<=1,'source transform');
         const pathBox=el.querySelector('g[mask] path').getBBox();
         check(pathBox.x>=box.x-1&&pathBox.y>=box.y-1&&pathBox.x+pathBox.width<=box.x+box.width+1&&pathBox.y+pathBox.height<=box.y+box.height+1,'crop '+m.key);
         check(q('.mp-read').textContent.includes(m.labels[side]),'caption '+m.key);
        }
        if(m.key==='totals')check(q('.mp-difference')?.textContent==='18 − 8 ＝ 10','difference');
        for(const el of root.querySelectorAll('.mp-mark'))if(+el.dataset.index!==j)check(+el.getAttribute('opacity')===(+el.dataset.index<j?.4:0),'stale mark');
        check(sig().every((x,k)=>Math.abs(x-base[k])<.5),'diagram drift');
        elapsed+=m.duration;
       }
       if(g.beats.length>1){
        go('earlier');check(root.dataset.active===g.beats.at(-2).key,'previous reading');
        go('later');check(root.dataset.active===g.beats.at(-1).key,'next reading');
       }
      }
      if(g.type==='line'){
       jump(s);step(30000);
       for(const chunk of e.querySelectorAll('.ml-chunk')){
        const css=getComputedStyle(chunk);
        check(css.clipPath==='none'&&css.opacity==='1','clipped model');
       }
      }
     }
    }finally{window.requestAnimationFrame=raf}
   },scenes);
  }
  if(process.env.PIXELS){
   for(const [width,height] of [[1461,927],[1350,922],[390,844]]){
    await p.setViewportSize({width,height});
    for(const [i,s] of scenes.entries()){
     if(s.graphic.type!=='line')continue;
     await d.evaluate((e,[step,i])=>{
      const select=e.querySelector('.ml-topic select');select.value=step;select.dispatchEvent(new Event('change'));
      e.querySelector('[data-scene="'+i+'"]').click();
      const b=e.querySelector('[data-do=play]');if(b.title==='暫停')b.click();
      for(const a of e.querySelectorAll('.ml-line *'))for(const anim of a.getAnimations())anim.currentTime=anim.effect.getComputedTiming().endTime;
     },[s.step,i]);
     const model=d.locator('.ml-line p');
     await p.evaluate(()=>document.fonts.ready);
     const rendered=await model.screenshot();
     await model.evaluate(el=>el.querySelectorAll('.ml-chunk').forEach(c=>{c.getAnimations().forEach(a=>a.cancel());c.style.setProperty('clip-path','none','important')}));
     const reference=await model.screenshot();
     if(!rendered.equals(reference)){
      // A layer promotion can change antialiasing at a glyph edge. Compare
      // the decoded pixels, never tolerate a missing stroke or shifted text.
      const changed=await p.evaluate(async urls=>{
       const [a,b]=await Promise.all(urls.map(async data=>{
        const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
        const canvas=document.createElement('canvas');
        canvas.width=image.width;canvas.height=image.height;
        const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
        return ctx.getImageData(0,0,image.width,image.height).data;
       }));
       if(a.length!==b.length)return Infinity;
       let n=0;for(let k=0;k<a.length;k++)if(Math.abs(a[k]-b[k])>12)n++;
       return n;
      },[rendered,reference].map(b=>b.toString('base64')));
      assert.equal(changed,0,'painted model differs '+id+' step '+(i+1)+' width '+width);
     }
    }
   }
  }
  if(!process.env.QUICK){
   await p.setViewportSize({width:1280,height:850});
   const drift=await d.evaluate(async dialog=>{
    const q=s=>dialog.querySelector(s);
    const jump=q('.ml-topic select');jump.value='2';jump.dispatchEvent(new Event('change'));
    const samples=[];
    for(const action of ['replay','next','next','prev']){
     q('[data-do='+action+']').click();
     const stage=q('.ml-stage'),out=q('.ml-scroll');
     const bounds=()=>[stage,out,...stage.querySelectorAll('.mp-window,.mp-strip,.mp-controls')].flatMap(e=>{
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
   assert(drift.slice(1).every(n=>n>1));
  }
  await changeMotion(true);
  await d.locator('[data-do=close]').click();await d.waitFor({state:'detached'});
  console.log(id,scenes.length,'scenes',result,'round trips',failures.length,'cumulative layout failures');
 }
 console.log(JSON.stringify({total,count,errors,failures}));
 assert.deepEqual(errors,[]);assert.equal(failures.length,0);
 }finally{await browser.close()}
})()
