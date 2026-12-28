'use strict';
// Run from anywhere with NODE_PATH pointing at Playwright. Only fixture data in isolated Chromium contexts.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),crypto=require('crypto'),http=require('http');
const folder=process.env.PAPER3_EVIDENCE_DIR||'/tmp/p3b2-2019';
fs.mkdirSync(folder,{recursive:true});
const lessonDir=path.resolve(__dirname,'../../paper3/2019-b2');
const base=process.env.LESSON||'http://127.0.0.1:8719/paper3/2019-b2/';
const log={base,checks:0,issues:[],errors:[],exports:[],tabs:{},migration:[],bytes:{},sha:crypto.createHash('sha256').update(fs.readFileSync(lessonDir+'/super-curation.js')).digest('hex')};
const save=()=>fs.writeFileSync(path.join(folder,'observed.json'),JSON.stringify(log,null,2));
const same=(actual,expected,id)=>{log.checks++; if(JSON.stringify(actual)!==JSON.stringify(expected)){log.issues.push({id,actual,expected}); console.log('MISMATCH',id,JSON.stringify({actual,expected}).slice(0,350))}};
const yes=(cond,id)=>same(!!cond,true,id);
const v11='2019-b2-super-curation-v11',v12='2019-b2-super-curation-v12',key='edmund-paper3-2019-b2-curation-v';
const tabs=['evidence','writing','listen','categorize','contracts'];
const readIDs=['2019-review-podcast-brighthouse','2019-B2-U0198','2019-review-podcast-cinema-home','2019-review-podcast-film-budget','2019-B2-U0153'];
const readNew=['A01','P07.23','C01','C04','P06.14'];
const writePositions=[69,33,92,164,277], writeIds=['writing-8-model-13-source-U0198','writing-8-model-7-source-U0358','writing-9-model-3','writing-10-model-3','writing-10-model-18'];
const fixture={format:'edmund-paper3-curation-save',year:2019,level:'B2',version:v11};
const envelope={version:v11,activeSlot:'1',slots:{}};
for(let i=0;i<5;i++){
 const k=i+1,t=[8,8,9,10,10][i],text='手寫 '+k+' Ω ✍️ \n第 '+k+' 格 <text> & \n';
 const s={version:v11,tab:tabs[i],notes:{brighthouse:text,prize:'Cultural Plaza, Central;\nSaturday 22 June;\n7:30 p.m.'},generatedNotes:{prize:'Cultural Plaza, Central;\nSaturday 22 June;\n7:30 p.m.'},noteRevealed:['prize'],heardCues:[59,60,80],contractIndex:k,categoryIndex:2,categoryCompleted:['category-page-5'],categories:{'category-page-5':[9,10]},listenIndex:8,listenCompleted:['guide-poster'],evidenceIndex:78,unitId:readIDs[i],evidenceCompleted:['2019-B2-U0141','2019-B2-U0153','2019-review-podcast-brighthouse','2019-B2-U0198'],bank:{8:['2019-B2-U0198'],9:[],10:[]},writingTask:t,writingIndex:writePositions[i],writingPositions:{8:69,9:92,10:164,[t]:writePositions[i]},writingCompleted:['writing-8-prep-2','writing-8-model-3','writing-8-model-3-source-2','writing-9-model-2'],bookmarks:['evidence:'+readIDs[i],'writing:writing-8-model-13-source-1','writing:writing-9-model-1','listen:guide-poster','contracts:0','categorize:category-page-5'],completedTabs:['contracts','evidence','writing'],plans:{8:'',9:'',10:text+'plan'},drafts:{8:'d'+text,9:'more '+text,10:text+'draft'},questionDraft:'q'+text,playbackRate:1.5,spotlight:false,transcriptOpen:false,windowLayout:{transcript:null,preview:null},returnRoute:null};
 envelope.slots[k]=s;
}
let browser;
async function session(storage,deny=false){
 const ctx=await browser.newContext({viewport:{width:1440,height:960},reducedMotion:'reduce',acceptDownloads:true,serviceWorkers:'block'});
 const page=await ctx.newPage();page.setDefaultTimeout(9000);
 page.on('response',async r=>{
   const key=new URL(r.url()).pathname.split('/').at(-1);
   if(!['super-curation.js','curation-lessons.js','super-curation.css'].includes(key))return;
   try{
      const digest=crypto.createHash('sha256').update(await r.body()).digest('hex');
      if(!log.bytes[key])log.bytes[key]=digest;else same(digest,log.bytes[key],'stable assets '+key);
   }catch{}
 });
 page.on('pageerror',err=>{log.errors.push(String(err.stack).slice(0,600)); console.error(err.message)});
 if(storage)await page.addInitScript(({key,storage})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(storage))},{key:key+11,storage});
 if(deny)await page.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Test access denied','SecurityError')}})});
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
 await page.waitForFunction(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS);
 return page;
}
const state=p=>p.evaluate(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState());
const env=p=>p.evaluate(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getEnvelope());
const reload=async p=>{await p.reload({waitUntil:'domcontentloaded',timeout:30000});await p.waitForFunction(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS);await p.waitForTimeout(90)};
const tab=(p,t)=>p.locator('[data-tab="'+t+'"]').click();
const saveOpen=async p=>{if(!await p.locator('.gm-save').evaluate(n=>n.open))await p.locator('.gm-save summary').click()};
const exported=async p=>{await saveOpen(p);const event=p.waitForEvent('download');await p.locator('#gm-export').click();const download=await event;log.exports.push(download.suggestedFilename());return JSON.parse(fs.readFileSync(await download.path()))};
const importSlot=async(p,payload)=>{await p.locator('#gm-import').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(typeof payload==='string'?payload:JSON.stringify(payload))});await p.waitForTimeout(125);return p.locator('#gm-save-status').textContent()};
function restored(s,i,phase){
 const f=envelope.slots[i+1],id=phase+' '+(i+1)+' · ';
 same(s.version,v12,id+'version');same(s.tab,f.tab,id+'chapter');same(s.writingId,writeIds[i],id+'write cursor');
 same(s.unitId,readNew[i],id+'read cursor');same(s.migrated,true,id+'migration');
 for(const name of ['notes','generatedNotes','noteRevealed','heardCues','categories','categoryIndex','categoryCompleted','listenIndex','listenCompleted','contractIndex','plans','drafts','questionDraft','playbackRate','transcriptOpen'])same(s[name],f[name],id+name);
 same(s.bookmarks,['evidence:'+readNew[i],'writing:writing-8-model-13-source-U0198','writing:writing-9-model-3','listen:guide-poster','contracts:0','categorize:category-page-5'],id+'bookmarks');
 same(s.completedTabs,['contracts'],id+'completion');same(s.writingCompleted,['writing-8-model-3','writing-8-model-3-source-U0152'],id+'writing credit');
 same(s.evidenceCompleted,['P06.01','P07.23'],id+'printed credit');same(s.bank[8],['2019-B2-U0198'],id+'bank');same(s.reviewedAudio,[],id+'no automatic audio credit');
}
async function migration(){
 const p=await session(envelope);
 const current=await env(p);
 for(let i=0;i<5;i++)restored(current.slots[i+1],i,'automatic migration');
 same(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key+11),envelope,'v11 backup stays unchanged');
 for(let i=0;i<5;i++){
  const k=i+1;
  await saveOpen(p);await p.locator('#gm-slot').selectOption(String(k));
  await p.waitForTimeout(150);
  const s=await state(p);restored(s,i,'slot');
  log.migration.push({slot:k,tab:s.tab,id:s.unitId,w:s.writingId});
  same((await env(p)).activeSlot,String(k),'active slot '+k);
  const copy=await exported(p);same(copy.version,v12,'export version');same(copy.slot,String(k),'export slot');restored(copy.state,i,'export');
  await reload(p);restored(await state(p),i,'reload');same((await env(p)).activeSlot,String(k),'active slot on reload '+k);
  same(await p.locator('[data-curation-note=brighthouse]').inputValue(),s.notes.brighthouse,'note control '+k);
  same(await p.locator('#gm-audio').count(),1,'audio owners '+k);
  same(await p.locator('#gm-transcript-window').count(),1,'transcript owners '+k);
  same(await p.locator('[data-curation-note]').count(),6,'native fields '+k);
  save();
 }
 const before=(await env(p)).slots;
 const back=await exported(p);
 const old={...fixture,state:envelope.slots[1]};
 yes((await importSlot(p,old)).includes('已匯入'),'v11 import status');restored(await state(p),0,'v11 import');
 yes((await importSlot(p,back)).includes('已匯入'),'v12 import status');restored(await state(p),4,'v12 import');
 for(const payload of ['wrong JSON',{}, {...old,year:2020}, {...old,version:'invalid'}, {...old,state:{...old.state,notes:{test:54}}}, {...old,state:null}, 'a'.repeat(1024*1024+1)]){
   const starting=await state(p);
   yes((await importSlot(p,payload)).includes('失敗'),'malformed import status');
   same(await state(p),starting,'bad import changes no state');
 }
 const current2=(await env(p)).slots;
 for(let j=1;j<5;j++)same(current2[j],before[j],'isolated slot '+j);
 for(const [kind,bookmark,expected] of [['evidence','P06.14','P06.14'],['writing','writing-8-model-13-source-U0198','writing-8-model-13-source-U0198'],['writing','writing-9-model-3','writing-9-model-3'],['listen','guide-poster',0],['contracts','0',0],['categorize','category-page-5',0]]){
   if(!await p.locator('#gm-bookmark-jump').isVisible())await p.locator('[data-lesson-tools]').click();
   await p.locator('#gm-bookmark-jump').selectOption(kind+':'+bookmark);
   const s=await state(p);same(s.tab,kind,'bookmark '+kind);same(s[{evidence:'unitId',writing:'writingId',listen:'listenIndex',contracts:'contractIndex',categorize:'categoryIndex'}[kind]],expected,'bookmark target '+bookmark);
 }
 await p.context().close();save();
}
async function earlier(){
 const p=await session();
 same((await state(p)).tab,'contracts','fresh contracts');
 const n=p.locator('#gm-next-step');
 for(const [t,count,k] of [['contracts',27,'contractIndex'],['categorize',16,'categoryIndex']]){
   for(let i=0;i<count;i++){
     const s=await state(p);same(s.tab,t,t+' active '+i);same(s[k],i,t+' index '+i);
     await n.click();
   }
   yes((await state(p)).completedTabs.includes(t),t+' completed via Next');
   log.tabs[t]=count;
   save();
 }
 same((await state(p)).tab,'listen','enter listening naturally');
 same(await p.locator('[data-listening-jump] option').count(),114,'7 guides + 107 turns');
 for(const k of [0,1,6,7,16,68,76,109,113]){
   await p.locator('[data-listening-jump]').selectOption(String(k));
   same((await state(p)).listenIndex,k,'listen selector '+k);
 }
 await p.locator('[data-curation-note=brighthouse]').fill('Typed on page 3\nKeep this raw text.');
 await tab(p,'evidence');await tab(p,'writing');await tab(p,'listen');await reload(p);
 same(await p.locator('[data-curation-note=brighthouse]').inputValue(),'Typed on page 3\nKeep this raw text.','manual text after multiple chapters and reload');
 same((await state(p)).listenIndex,113,'transcript selection after reload');
 const marker=await state(p);
 await tab(p,'evidence');await tab(p,'writing');await tab(p,'listen');
 const returned=await state(p);
 for(const key of ['notes','generatedNotes','heardCues','playedCues','listenCompleted','listenIndex'])same(returned[key],marker[key],'chapter return '+key);
 await p.context().close();log.tabs.listen=114;save();
}
async function denied(){
 const p=await session(null,true);
 await tab(p,'evidence');await p.locator('#gm-next-step').click();same((await state(p)).evidenceIndex,1,'navigation with storage blocked');
 await p.locator('#gm-bookmark').evaluate(b=>b.click());const s=await state(p);yes(s.bookmarks.length,'bookmarking despite denied storage');
 const copy=await exported(p);same(copy.state.bookmarks,s.bookmarks,'export despite denied storage');
 yes((await p.locator('#gm-save-status').textContent()).includes('失敗'),'save denied alert');
 await p.context().close();save();
}
(async()=>{
 browser=await chromium.launch({headless:true});
 try{
 for(const fn of [migration,earlier,denied]){
  console.log(fn.name);
  try{await fn();}catch(e){log.errors.push(fn.name+' '+e.stack.slice(0,750));console.error(log.errors.at(-1));}
  for(const ctx of browser.contexts())await ctx.close();save();
 }
 }finally{await browser.close()}
 same(log.bytes['super-curation.js'],log.sha,'served controller matches local build');save();
 const ok=!log.errors.length&&!log.issues.length;
 console.log({checks:log.checks,errors:log.errors.length,issues:log.issues.length,ok});if(!ok)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
