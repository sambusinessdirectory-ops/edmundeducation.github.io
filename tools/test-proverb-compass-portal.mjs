import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';import fs from 'node:fs';import http from 'node:http';import path from 'node:path';import {fileURLToPath} from 'node:url';
import defaultWorker from '../workers/proverb-system/src/index.js';import {PROVERB_COMPASS} from '../proverb-compass-data.mjs';import {shuffled} from '../proverb-curation-core.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');const root=fileURLToPath(new URL('../',import.meta.url));
const fixture=process.env.PROVERB_TEST_EDITION_DIR||root;
const worker=fixture?(await import(path.resolve(fixture,'workers/proverb-system/src/index.js'))).default:defaultWorker;
const staged=fixture?(await import(path.resolve(fixture,'proverb-edition-index.mjs'))).PROVERB_EDITIONS:{};
const searchFiles=fixture?(await import(path.resolve(fixture,'proverb-edition-index.mjs'))).PROVERB_SEARCH:[];
const localMedia=process.env.PROVERB_TEST_AUDIO_DIR;
const audioClips=new Map(),played=new Set();
for (const m of Object.values(staged))PROVERB_COMPASS[m.id]=JSON.parse(fs.readFileSync(path.resolve(fixture,m.file),'utf8'));
if(localMedia)for(const m of Object.values(staged)){
 const dir=path.resolve(localMedia,m.id),previous=path.join(dir,'previous');
 const versions=[path.join(dir,'audio.json'),...(fs.existsSync(previous)?fs.readdirSync(previous).filter(f=>/^[a-f0-9]{64}\.json$/.test(f)).map(f=>path.join(previous,f)):[])];
 const fingerprint=body=>createHash('sha256').update(body).digest('hex');
 const scripts=Object.entries(PROVERB_COMPASS[m.id].kokoro);
 const metadata=versions.map(f=>{
    const body=fs.readFileSync(f);
    if(path.basename(f)!=='audio.json')assert.equal(path.basename(f),fingerprint(body)+'.json');
    return JSON.parse(body);
 }).find(v=>v.lessonId===m.id && scripts.length===Object.keys(v.clips).length && scripts.every(([k,o])=>v.clips[k]?.file===o.file&&v.clips[k]?.text===o.text));
 assert(metadata,'No matching Kokoro manifest for '+m.id);
 for(const [key,o] of scripts){
  const clip=path.resolve(dir,o.file);
  assert.equal(fingerprint(fs.readFileSync(clip)),metadata.clips[key].sha256);
  audioClips.set(o.file,clip);
 }
}
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root)){res.writeHead(403).end();return;}fs.readFile(file,(err,body)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(body);});});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
const A='11111111-1111-4111-8111-111111111111',B='22222222-2222-4222-8222-222222222222';let active=A,failWrites=false;const rows=new Map(),payloads=[],errors=[];const realFetch=globalThis.fetch;
globalThis.fetch=async(url,init)=>{const name=String(url).split('/').at(-1),body=JSON.parse(init.body);let data;
 if(name==='proverb_system_student_profile')data=[{id:active,name:'Fixture learner',session_expires_at:'2099-01-01T00:00:00.000Z'}];
 else if(name==='proverb_system_upsert_attempt'){const row={id:body.p_id,lesson_id:body.p_lesson_id,lesson_version:body.p_lesson_version,status:body.p_status,round_number:body.p_round_number,correct_count:body.p_correct_count,total_count:body.p_total_count,duration_ms:body.p_duration_ms,started_at:body.p_started_at,completed_at:body.p_status==='completed'?new Date().toISOString():null,updated_at:new Date().toISOString(),result:body.p_result};rows.set(`${active}:${row.id}`,row);data=[row];}
 else throw Error(`Unexpected fixture RPC ${name}`);
 return new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});
};
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='warning')console.log('BROWSER',m.text());});
try{
 await page.route('https://**/*',r=>r.abort());
 if(localMedia)await page.route('https://edmund-neural-audio.edmundeducation.workers.dev/assets/proverb-system/kokoro/v1/**',r=>{
   const url=new URL(r.request().url()),name=path.basename(url.pathname);
   assert(audioClips.has(name)&&url.pathname.endsWith('/'+name.slice(0,2)+'/'+name));
   played.add(name);return r.fulfill({path:audioClips.get(name),contentType:'audio/mpeg'});
 });
 if(fixture){
  await page.route('**/proverb-edition-index.mjs?*',route=>route.fulfill({path:path.resolve(fixture,'proverb-edition-index.mjs'),contentType:'text/javascript'}));
  for(const asset of searchFiles)await page.route('**/'+asset.file,route=>route.fulfill({path:path.resolve(fixture,asset.file),contentType:'application/json'}));
  for(const meta of Object.values(staged).filter(m=>m.order>12)){
   const file='content/proverb-editions/'+meta.id+'.svg';
   await page.route('**/'+file,route=>route.fulfill({path:path.resolve(fixture,file),contentType:'image/svg+xml'}));
  }
  for(const meta of Object.values(staged))await page.route('**/'+meta.file,route=>route.fulfill({path:path.resolve(fixture,meta.file),contentType:'application/json'}));
 }
 await page.route('**/proverb-system.js?*',route=>route.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(root,'proverb-system.js'),'utf8').replace('initialise().catch(', 'Promise.resolve().catch(')+`\nclassroomLive=null;window.portalFixture={state,open:openLesson,flush:flushCompassSave,clear:clearSession,cache:compassCache,normal:normalizeAttempt,flushStorage:()=>import('./proverb-compass-progress.mjs?v=20261229-1').then(m=>m.flushCompassFallbackWrites()),async login(owner,attempts=[]){bindEvents();state.user={id:owner,name:'Fixture learner',role:'student'};state.authToken=owner;state.attempts=attempts.map(normalizeAttempt);await hydrateCompassFallback(owner,Object.keys(PROVERB_COMPASS));showView('dashboard');}};`}));
 for(const file of ['shared-system-nav.js','shared-speaking-practice.js','pwa-register.js','eddy-global-dialogues.js','eddy-first-question-dialogue.js','eddy-five-streak-dialogue.js'])await page.route(`**/${file}*`,r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('https://edmund-proverb-system.edmundeducation.workers.dev/v1/attempts/**',async route=>{const req=route.request();if(req.method()==='OPTIONS'){await route.fulfill({status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'PUT, OPTIONS','Access-Control-Allow-Headers':'authorization, content-type'}});return;}const body=req.postData();payloads.push(JSON.parse(body));if(failWrites){await route.fulfill({status:503,contentType:'application/json',body:'{"error":"fixture offline"}',headers:{'Access-Control-Allow-Origin':origin}});return;}const response=await worker.fetch(new Request(req.url(),{method:'PUT',headers:{Origin:'https://edmundeducation.com',Authorization:`Bearer ${active}`,'Content-Type':'application/json'},body}),{ALLOWED_ORIGINS:'https://edmundeducation.com',SUPABASE_URL:'https://fixture.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'x'.repeat(64),ADMIN_LOGIN_RATE_LIMITER:{limit:async()=>({success:true})},ATTEMPT_WRITE_RATE_LIMITER:{limit:async()=>({success:true})}});const result=await response.text();if(response.status>=400){console.log('WORKER REJECT',response.status,result);fs.writeFileSync('/tmp/proverb-rejected-fixture.json',body);}await route.fulfill({status:response.status,headers:{...Object.fromEntries(response.headers),'Access-Control-Allow-Origin':origin},body:result});});
 const login=async(owner=A)=>{active=owner;await page.goto(origin+'/proverb-system.html');await page.waitForFunction(()=>window.portalFixture);const attempts=[...rows.entries()].filter(([k])=>k.startsWith(owner+':')).map(([,r])=>({id:r.id,lessonId:r.lesson_id,lessonVersion:r.lesson_version,status:r.status,roundNumber:r.round_number,correctCount:r.correct_count,totalCount:r.total_count,durationMs:r.duration_ms,startedAt:r.started_at,completedAt:r.completed_at,result:r.result}));await page.evaluate(({owner,attempts})=>portalFixture.login(owner,attempts),{owner,attempts});};
 await login();
 if(fixture){
  const entry=Object.values(staged).at(-1);
  const last=PROVERB_COMPASS[entry.id].items.at(-1);
  const search=page.locator('[data-lesson-search-input]');
  await search.fill(last.promptZh.split('\n').at(-1).trim());
  const hit=page.locator('[data-search-question="'+last.id+'"]');
  await hit.waitFor({timeout:10000});
  assert(!(await hit.innerText()).includes(last.options.find(o=>o.correct).reasonZh));
  assert.equal((await page.evaluate(()=>performance.getEntriesByType('resource').filter(x=>x.name.includes('/content/proverb-editions/proverb-')).length)),0);
  await hit.click();
  await page.waitForFunction(id=>document.activeElement?.closest('[data-question-id]')?.id===id,last.id,{timeout:10000});
  assert.equal(await page.locator('.question .feedback li').count(),0);
  assert.equal(await page.locator('#'+last.id+' .scene .en').textContent(),last.promptEn);
  await login();
 }
 for(const l of Object.values(PROVERB_COMPASS)){
  await page.evaluate(id=>portalFixture.open(id),l.id);assert.match(await page.locator('.proverb-compass h2').innerText(),/一眼懂/);assert.equal(await page.locator('[data-step="4"]').isVisible(),false);
  if(localMedia&&staged[l.id]){
   const player=page.locator('[data-audio-host="model"]');
   await player.locator('[data-speak]').click();
   await page.waitForFunction(()=>document.querySelector('[data-audio-host="model"] .audio-status')?.textContent==='正在播放英文錄音…',null,{timeout:8000});
   assert(played.has(l.kokoro.model.file));
  }
  for(const stage of [2,3,5,6,7]){await page.locator(`[data-step="${stage}"]`).click();assert(await page.locator('.proverb-compass').isVisible());}
  await page.locator('[data-step="8"]').click();assert.equal(await page.locator('.proverb-compass .question').count(),l.items.length);assert.equal(await page.locator('[data-answer-input]').count(),0);
  const checks=l.items.map(q=>{const opts=shuffled(q.options,q.id);return{id:q.id,key:opts.findIndex(o=>o.correct),wrong:opts.findIndex(o=>!o.correct)};});
  await page.evaluate(checks=>{for(const q of checks){const c=document.getElementById(q.id),b=c.querySelectorAll('[data-choice]');b[q.wrong].click();if(c.querySelectorAll('.feedback li').length!==0)throw Error('early reveal');b[q.key].click();if(c.querySelectorAll('.feedback li').length!==4)throw Error('missing explanation');}},checks);
  await page.evaluate(()=>portalFixture.flush());assert.match(await page.locator('[data-compass-save-status]').innerText(),/已同步/);assert((await page.locator('.proverb-compass .progress').innerText()).includes(`${l.items.length} / ${l.items.length}`));
  const stored=[...rows.values()].find(r=>r.lesson_id===l.id);assert(stored,l.id);assert.equal(stored.correct_count,l.scoredCount??50);assert.equal(Object.keys(stored.result.questionState).length,l.scoredCount??50);assert.equal(stored.status,'completed');
 }
 await login();await page.evaluate(()=>portalFixture.open('proverb-02',{page:8}));assert.match(await page.locator('.proverb-compass .progress').innerText(),/60 \/ 60/);
 await page.locator('.proverb-compass').scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/proverb-portal-desktop.png'});await page.setViewportSize({width:390,height:844});await page.locator('.proverb-compass .question').first().scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/proverb-portal-mobile.png'});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 for(const l of Object.values(PROVERB_COMPASS))for(const stage of [1,2,3,5,6,7,8]){await page.evaluate(({id,stage})=>portalFixture.open(id,{page:stage}),{id:l.id,stage});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${l.id}/${stage} mobile overflow`);}
 await page.evaluate(()=>portalFixture.open('proverb-11',{page:8}));await page.locator('.proverb-compass .question').first().scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/proverb-next-nine-mobile.png'});
 await login(B);await page.evaluate(()=>portalFixture.open('proverb-01',{page:8}));assert.match(await page.locator('.proverb-compass .progress').innerText(),/0 \/ 60/);
 failWrites=true;const q=PROVERB_COMPASS['proverb-01'].items[0],key=shuffled(q.options,q.id).findIndex(o=>o.correct);await page.locator(`#${q.id} [data-choice]`).nth(key).click();await page.evaluate(()=>portalFixture.flush());assert.match(await page.locator('[data-compass-save-status]').innerText(),/暫未同步/);
 await login(B);await page.evaluate(()=>portalFixture.open('proverb-01',{page:8}));assert.match(await page.locator('.proverb-compass .progress').innerText(),/1 \/ 60/);failWrites=false;await page.evaluate(()=>portalFixture.flush());assert.match(await page.locator('[data-compass-save-status]').innerText(),/已同步/);
 assert.equal([...rows.entries()].filter(([k])=>k.startsWith(B+':')).length,1);
 // A Firefox-style localStorage quota refusal must preserve bonus answers in IndexedDB.
 const C='33333333-3333-4333-8333-333333333333';await login(C);await page.evaluate(()=>portalFixture.open('proverb-01',{page:8}));
 await page.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(String(key).startsWith('edmund-proverb-compass:'))throw new DOMException('Quota exceeded','QuotaExceededError');return original.call(this,key,value);};});
 const bonus=PROVERB_COMPASS['proverb-01'].items[50],bonusKey=shuffled(bonus.options,bonus.id).findIndex(o=>o.correct);
 await page.locator(`#${bonus.id} [data-choice]`).nth(bonusKey).click();
 await page.evaluate(()=>portalFixture.flushStorage());
 await login(C);await page.evaluate(()=>portalFixture.open('proverb-01',{page:8}));
 assert.match(await page.locator('.proverb-compass .progress').innerText(),/1 \/ 60/);
 assert(payloads.every(p=>p.totalCount===(PROVERB_COMPASS[p.lessonId].scoredCount??50)&&p.result.correctIds.every(id=>/-q\d+$/.test(id))));assert.deepEqual(errors,[]);
 for(const meta of Object.values(staged)){
  const saved=payloads.find(p=>p.lessonId===meta.id&&p.correctCount===meta.scoredCount);
  assert.equal(saved?.lessonVersion,meta.order<=3&&meta.version==='2026-10-28.1'?'1':meta.version);
  const first=Object.values(saved.result.questionState)[0];
  assert.equal(first.curationVersion,meta.version);
 }
 if(fixture){
  const entry=Object.values(staged).find(m=>m.scoredCount===30);
  await login();await page.evaluate(id=>portalFixture.open(id,{page:8}),entry.id);
  assert.match(await page.locator('.proverb-compass .progress').innerText(),/30 \/ 30/);
  await login(B);await page.evaluate(id=>portalFixture.open(id,{page:8}),entry.id);
  assert.match(await page.locator('.proverb-compass .progress').innerText(),/0 \/ 30/);
  const oldLesson=Object.values(staged).find(l=>l.order>=4&&l.order<=12);
  const historicId='44444444-4444-4444-8444-444444444444';
  await page.evaluate(async({id,historicId})=>{
   const old={id:historicId,lessonId:id,lessonVersion:'1',totalCount:12,status:'in_progress',result:{questionState:{},correctIds:[]}};
   portalFixture.state.attempts=[old];portalFixture.state.exercise=null;
   await portalFixture.open(id,{page:8,attempt:old});
  },{id:oldLesson.id,historicId});
  const result=await page.evaluate(()=>({id:portalFixture.state.exercise.id,old:portalFixture.state.attempts[0].id,version:portalFixture.state.exercise.lessonVersion}));
  assert.notEqual(result.id,historicId);assert.equal(result.old,historicId);assert.equal(result.version,oldLesson.version);
  const question=PROVERB_COMPASS[oldLesson.id].items[0];
  await page.evaluate(({id,qid})=>{
   const s=portalFixture.state,old=s.attempts[0];
   old.result.correctIds=[qid];
   old.result.questionState[qid]={curationVersion:'2026-10-28.1',status:'correct',lastAnswer:'old choice'};
   s.bookmarks=[{lessonId:id,questionId:qid,includeAnswer:true}];
  },{id:oldLesson.id,qid:question.id});
  await page.locator('[data-open-bookmarks]').click();
  assert.equal(await page.locator('.bookmark-row .bookmark-answer').count(),0);
  await page.locator('[data-open-bookmark]').click();
  const key=shuffled(question.options,question.id).findIndex(o=>o.correct);
  await page.locator('#'+question.id+' [data-choice]').nth(key).click();
  await page.evaluate(()=>portalFixture.flush());
  await page.locator('[data-open-bookmarks]').click();
  assert.equal(await page.locator('.bookmark-row .english-answer').textContent(),question.options.find(o=>o.correct).text);
  assert.deepEqual(errors,[]);
 }
 const total=Object.values(PROVERB_COMPASS).reduce((s,l)=>s+l.items.length,0);
 console.log('PASS main portal',Object.keys(PROVERB_COMPASS).length,'native guides,',total,'MC retries including',Object.keys(staged).length,'test editions. Worker saving, reload, account isolation, offline retry, Firefox-style storage fallback, mobile layout.');
}finally{globalThis.fetch=realFetch;await browser.close();server.close();}
