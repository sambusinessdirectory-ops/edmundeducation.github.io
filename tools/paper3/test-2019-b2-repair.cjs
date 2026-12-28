'use strict';
// Run with NODE_PATH pointing at Playwright. A completed listening fixture
// tests the bank projection, not playback. AUDIO=real plays every decision.
const {readFileSync,writeFileSync,mkdirSync}=require('node:fs');
const assert=require('node:assert/strict'),crypto=require('node:crypto'),vm=require('node:vm'),path=require('node:path');
const pw=require('playwright'),dir=path.resolve(__dirname,'../../paper3/2019-b2');
const url=process.argv[2]||'http://127.0.0.1:8719/paper3/2019-b2/';
const output=process.argv[3]||'/tmp/p3b2-2019',engine=process.argv[4]||'chromium',width=+(process.argv[5]||1440);
const height=({390:844,768:1024,1100:820,640:480})[width]||960;
const name=output+'/'+engine+'-'+width;
mkdirSync(output,{recursive:true});
const ctx={window:{}},digest=data=>crypto.createHash('sha256').update(data).digest('hex');
for(const x of ['curation-lessons','source-units','model-essays'])vm.runInNewContext(readFileSync(path.join(dir,x+'.js'),'utf8'),ctx);
const data=JSON.parse(JSON.stringify(ctx.window));
const {print,voice,writing}=data.EDMUND_2019_B2_LESSONS;
const ids=new Map(data.EDMUND_2019_B2_SOURCE_UNITS.units.map(u=>[u.id.slice(-5),u]));
assert.equal(ids.size,420);
const route=[];
const common=(r,kind)=>({...r,kind});
for(const n of [6,7,9,8,9,5,10,11].entries()){
 const [i,page]=n;
 route.push(...print.filter(s=>s.page===page&&(page!==9||(i===2)===(s.doc==='rules'))).sort((a,b)=>a.order-b.order).map(r=>common(r,'source')));
 if(page===11||i===2)route.push(...voice.reviews.filter(r=>r.task===(i===2?8:10)).map(r=>({...r,excerpt:r.note,kind:'podcast-review'})));
}
assert.equal(route.length,295);assert.equal(new Set(route.map(r=>r.id)).size,295);
assert.deepEqual([...new Set(print.flatMap(r=>r.ids))].sort(),[...ids.keys()].slice(89,303));
const usedKeys=new Map(),banked=[];
for(const r of route){
 const keys=r.bankIds||writing.bank.filter(b=>b.kind==='fact'&&b.key===b.id&&(b.decisionAt?b.decisionAt===r.id:r.ids.includes(b.id))).map(b=>b.key);
 r.add=keys.filter(k=>!usedKeys.has(k));
 for(const id of r.add)usedKeys.set(id,r.id);
 assert.ok(Object.values(r.prompts).length===4&&Object.values(r.prompts).every(x=>x.trim()));
}
assert.equal(usedKeys.size,71);assert.equal(usedKeys.get('U0358'),'A05');
assert.equal(usedKeys.get('U0260'),'P09.24');
route.push({kind:'audit',id:'2019-stage4-final-evidence-audit',add:[]});
const models=writing.models,steps=[];
for(const task of [8,9,10]){
 const text=data.EDMUND_2019_B2_MODELS.tasks[task].sections.flatMap(s=>s.sentences.map(r=>r.text));
 assert.deepEqual(models.filter(m=>m.task===task&&m.kind==='sentence').map(m=>m.text),text);
}
for(const m of models){
 assert.equal(m.fields.length,5);assert.ok(m.fields.every(s=>s.trim()));
 for(const chunk of m.phrases){assert.equal(m.text.slice(chunk.start,chunk.end),chunk.text);assert.ok(chunk.explanation);}
 steps.push({m,kind:'model',id:m.id});
 for(const u of m.uses){
  assert.ok(m.text.includes(u.target));
  const ref=writing.bank.find(b=>b.task===m.task&&b.id===u.id);
  assert.ok(ref);if(ref.kind==='fact')assert.ok(usedKeys.has(ref.key));
  for(const kind of ['source','return'])steps.push({m,kind,id:m.id+'-'+kind+'-'+u.id,u,ref});
 }
}
assert.equal(steps.length,262);
const result={url,engine,width,height,audio:process.env.AUDIO||'prior listening fixture',files:{},read:[],write:[],errors:[]};
const save=()=>writeFileSync(name+'.json',JSON.stringify(result,null,1));
(async()=>{
 const b=await pw[engine].launch({headless:true});
 try{
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:process.env.MOTION||'reduce',serviceWorkers:'block'});
 p.setDefaultTimeout(18000);
 p.on('pageerror',e=>result.errors.push(e.message));
 const loads=[];
 const observe=r=>{
  if(r.status()!==200)return;
  const f=new URL(r.url()).pathname.split('/').pop();
  if(['super-curation.js','curation-lessons.js','super-curation.css'].includes(f))loads.push(r.body().then(buf=>{result.files[f]=digest(buf)}));
 };
 p.on('response',observe);
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForFunction(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS);
 p.off('response',observe);
 await Promise.all(loads);
 for(const f of ['super-curation.js','curation-lessons.js','super-curation.css'])assert.equal(result.files[f],digest(readFileSync(path.join(dir,f))),f);
 const d=()=>p.evaluate(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState());
 const tab=t=>p.locator('[data-tab='+t+']').click();
 const next=p.locator('#gm-next-step');
 await tab('evidence');
 if(process.env.AUDIO!=='real'){
   await p.addInitScript(ids=>{
    const key='edmund-paper3-2019-b2-curation-v12';
    const v=JSON.parse(localStorage.getItem(key));v.slots[1].reviewedAudio=ids;
    localStorage.setItem(key,JSON.stringify(v));
   },voice.reviews.map(r=>r.id));
   await p.reload({waitUntil:'domcontentloaded'});await next.waitFor();assert.equal((await d()).reviewedAudio.length,16);
 }else{
   await tab('listen');await p.locator('[data-audio-rate]').selectOption('2');await tab('evidence');
 }
 await p.evaluate(()=>document.fonts.ready);
 if(height<=560){
   assert.equal(await p.locator('#gm-close-curation').evaluate(b=>{
    const r=b.getBoundingClientRect();
    return getComputedStyle(b.parentElement).backgroundColor==='rgb(19, 62, 56)'&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }),true,'short viewport exit button');
 }
 for(const [i,r] of route.entries()){
   if(r.kind==='podcast-review'&&process.env.AUDIO==='real'){
    await p.locator('[data-review-play="'+r.id+'"]').click();
    await p.waitForFunction(id=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().reviewedAudio.includes(id),r.id,{timeout:60000});
   }
   const row=await p.evaluate(({r,i})=>{
    const s=window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),$=x=>document.querySelector(x),all=x=>[...document.querySelectorAll(x)];
    const compact=t=>t.replace(/\s/g,'');
    const a=$('#reader'),target=$('#reader .gm-native-current'),t=target?.getBoundingClientRect(),v=a.getBoundingClientRect();
    const data=all('#reader [data-print-id="'+r.id+'"]');
    const box=$('#gm-next-step').getBoundingClientRect(),bad=[];
    const check=(ok,msg)=>{if(!ok)bad.push(msg)};
    check($('#gm-next-step').contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)),'Next');
    check(s.unitId===r.id&&s.evidenceIndex===i&&s.evidenceCompleted.length===i,'cursor');
    check(t?.width&&t.height&&t.bottom>=v.top&&t.top<=v.bottom&&t.right>=v.left&&t.left<=v.right,'focus');
    if(r.kind!=='audit'){
     check($('#gm-evidence blockquote').textContent===r.excerpt,'text');
     check(all('#gm-evidence [data-analysis-field]').length===4,'fields');
     for(const [k,val] of Object.entries(r.prompts))check($('#gm-evidence [data-analysis-field="'+k+'"] p')?.textContent===val,k);
    }
    if(r.kind==='source'){
     check(compact(data.map(n=>n.textContent).join(''))===compact(r.excerpt),'original');
     check(data.includes(target)&&data.every(n=>n.dataset.ink===String(r.typeNumber)),'anchor');
     check(data.every(n=>n.classList.contains('paper-strike')===!!r.reject&&!n.hasAttribute('hidden')),'reject');
    }
    if(r.kind==='podcast-review'){
     const turns=all('#reader .talk-row span');
     check(turns.length===r.turns.length&&turns.every((n,j)=>n.textContent===r.turns[j].text),'turns');
     check($('#reader .reference-line p')?.textContent===r.note,'note');
    }
    check(!$('.is-consumed'),'used too early');
    const tags=all('#page-10 .gm-category-page-stamp').map(x=>x.textContent).join('');
    return {id:s.unitId,bad,tags,bank:all('.gm-rail-item').map(x=>x.dataset.bankId).sort(),x:t?.x,y:t?.y,w:t?.width,h:t?.height};
   },{r,i});
   if(row.tags!==(i>=route.findIndex(r=>r.ids?.includes('U0282'))?'CB':'C'))row.bad.push('stamp '+row.tags);
   if(row.bank.join()!==banked.sort().join())row.bad.push('bank delta');
   row.total=row.bank.length;delete row.bank;
   result.read.push(row);banked.push(...r.add);
   if((row.bad.length&&result.read.filter(e=>e.bad.length).length<4)||['A05','P07.14','P10.33','P10.34','C04'].includes(r.id))await p.screenshot({path:name+'-'+r.id+'.png'});
   if(!(i%60)){console.log('Reading',i+1,result.read.filter(r=>r.bad.length).length);save()}
   await next.click();
   // A normal-motion transfer commits on animation end (700 ms fallback).
   await p.waitForFunction(()=>!document.querySelector('#gm-next-step').disabled&&!document.querySelector('.quote-flight'));
 }
 const s=await d();
 assert.equal(s.tab,'writing');assert.ok(s.completedTabs.includes('evidence'));
 assert.deepEqual([8,9,10].map(t=>s.bank[t].length),[30,16,25]);
 let used=[],scroll;
 for(const [i,{kind,id,u,ref,m}] of steps.entries()){
   if(kind==='source'&&ref.kind==='fact'&&!used.includes(ref.key))used.push(ref.key);
   const row=await p.evaluate(({m,id,kind,u,ref,i})=>{
    const all=s=>[...document.querySelectorAll(s)],$=s=>document.querySelector(s),s=window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState();
    const a=$('.model-line.is-current'),b=$('#reader'),v=$('#gm-model-preview'),t=$('#gm-model-preview [data-preview-ink]'),n=$('#gm-next-step'),bad=[];
    const rect=e=>e?.getBoundingClientRect();
    const hit=e=>{const r=rect(e);return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
    const visible=(e,host)=>{const r=rect(e),h=rect(host);return !!r?.width&&!!h?.width&&r.top<h.bottom&&r.bottom>h.top&&r.right>h.left&&r.left<h.right};
    const check=(ok,msg)=>{if(!ok)bad.push(msg)};
    check(s.writingId===id&&s.writingCompleted.length===i,'cursor');
    check(a?.dataset.writingUnit===m.id&&a.textContent===m.text&&visible(a,b),'sentence');
    check(all('#gm-writing .gm-analysis-row>p:first-of-type').every((e,k)=>e.textContent===m.fields[k])&&all('#gm-writing .gm-analysis-row').length===5,'fields');
    check(all('.model-line.is-current .gm-model-structure').map(n=>n.textContent).join('')===m.phrases.map(p=>p.text).join(''),'phrases');
    check(!document.querySelector('.model-line.is-current~.model-line .gm-model-structure'),'future colour');
    check(hit(n),'Next');
    if(kind==='source'){
      check(!v.hidden&&t?.dataset.previewInk==='2019-B2-'+u.id&&visible(t,$('.preview-context')),'source');
      check(t?.classList.contains('navy-use')===(ref.kind==='fact'),'role');
      check(hit($('[data-close-window="preview"]')),'close');
      const rail=$('.gm-evidence-rail'),current=$('.gm-evidence-rail .is-current');
      check(current?.dataset.openUnit==='2019-B2-'+u.id&&(!rect(rail).width||visible(current,rail)),'bank focus');
    }else check(v.hidden&&!t,'closed');
    if(u)check($('.transform-note').textContent.includes(u.note),'explanation');
    return {id,bad,used:all('.is-consumed').map(el=>el.dataset.bankId).sort(),scroll:b.scrollTop};
   },{m,id,kind,u,ref,i});
   if(used.sort().join()!==row.used.join())row.bad.push('use marks');
   row.count=row.used.length;delete row.used;
   if(kind==='return'&&Math.abs(scroll-row.scroll)>2)row.bad.push('scroll');
   scroll=row.scroll;result.write.push(row);
   if([27,65,66,116,255].includes(i+1)||(row.bad.length&&result.write.filter(e=>e.bad.length).length<3))await p.screenshot({path:name+'-w'+(i+1)+'.png'});
   if(!(i%60)){console.log('Writing',i+1,result.write.filter(r=>r.bad.length).length);save()}
   await next.click();
 }
 const end=await d();
 assert.equal(end.writingCompleted.length,262);assert.equal(end.useEvents.length,111);
 assert.ok(end.completedTabs.includes('writing'));
 await p.locator('#gm-prev-step').click();
 assert.equal((await d()).writingCompleted.length,262);
 await tab('evidence');assert.equal(await p.locator('.is-consumed').count(),0);
 await p.locator('#gm-prev-step').click();await p.locator('#gm-next-step').click();
 const problems=[...result.read,...result.write].filter(r=>r.bad.length);
 console.log('Walk complete',result.read.length,result.write.length,'problems',problems.length,problems.slice(0,4));
 assert.equal(problems.length,0);assert.deepEqual(result.errors,[]);result.passed=true;
 }finally{save();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
