const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const url=process.env.BASE||require('node:url').pathToFileURL(path.resolve(__dirname,"../../paper3/2023-b2/curation/index.html")).href+'?curation=1';
const engine=process.argv[2]||'chromium';
(async()=>{
 const b=await require('playwright')[engine].launch();try{
 const p=await b.newPage({viewport:{width:1430,height:926},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(18000);
 p.on('pageerror',e=>{errors.push(e.message);console.error('Err',e.message)});
 const fail=r=>{if(!(r.url().endsWith('favicon.ico')||r.url().endsWith('.mp3')&&r.failure()?.errorText?.includes('ABORT')))console.log('Request',r.url().slice(0,105),r.failure()?.errorText)};
 p.on('requestfailed',fail);
 const go=async()=>{await p.goto(url);await p.locator('#curation-step-jump').waitFor()};
 const reload=async()=>{await p.reload();await p.locator('#curation-step-jump').waitFor();await p.waitForTimeout(210)};
 const stage=async n=>{await p.locator('.curation-stage-item').nth(n-1).click();await p.waitForTimeout(130)};
 const jump=async k=>{await p.evaluate(k=>jump23(lesson23.at(k)),k);await p.waitForTimeout(115)};
 const get=()=>p.evaluate(()=>({row:key23(rows[i]),audio:podcastController23.snapshot(),progress:[...completed],stars:books,notes:[...native.querySelectorAll('#page-3 textarea')].map(f=>f.value),slot:$s('#curation-slot').value,subject:native.querySelector('#subject23')?.value,body:native.querySelector('[data-note="14-response"]')?.value,plan:native.querySelector('[data-note=plan-9]')?.value,stored:readerStore23.persistent}));
 const switchSlot=async n=>{
  await p.evaluate(()=>{$s('.curation-save').open=true});
  await Promise.all([p.waitForEvent('load'),p.locator('#curation-slot').selectOption(String(n))]);await p.waitForTimeout(360);
  const s=await get();assert.equal(s.slot,String(n));return s;
 };
 await go();
 await stage(5);await jump('model-b0');
 await p.locator('#subject23').fill('Subject from slot 1');
 await p.locator('[data-note="14-response"]').fill("Dear colleagues,\nPlease join us.");
 await p.evaluate(()=>{native.querySelector('[data-note=plan-9]').parentNode.open=true});
 await p.locator('[data-note=plan-9]').fill("my outline 1");
 await p.locator('#curation-next').click();
 const one=await get();console.log('Source',one.row);
 assert(one.row.includes('-visit-'));
 await p.locator('#curation-bookmark').click();await reload();
 let s=await get();assert.equal(s.row,one.row);assert(s.stars.includes(one.row));
 assert.equal(s.subject,'Subject from slot 1');assert.equal(s.body,one.body);assert.equal(s.plan,'my outline 1');assert(await p.locator('#pop[open]').count());
 console.log('Restored bookmark, source, plan, draft and Subject');
 await p.keyboard.press('Escape');await p.waitForTimeout(125);assert((await get()).row.includes('resume'));
 await p.evaluate(()=>{$s('.curation-save').open=true});
 const [exp]=await Promise.all([p.waitForEvent('download'),p.locator('#curation-export').click()]);
 const original=JSON.parse(fs.readFileSync(await exp.path(),'utf8'));assert.equal(original.state['cur23-reader-note:14-subject'],'Subject from slot 1');
 for(let n=2;n<=5;n++){
   s=await switchSlot(n);assert.equal(s.subject,'');assert.equal(s.progress.length,0);assert.equal(s.stars.length,0);
   await stage(5);await p.locator('#subject23').fill('Slot '+n);
 }
 for(const n of [2,5,3,4,1]){
   s=await switchSlot(n);assert.equal(s.subject,n===1?'Subject from slot 1':'Slot '+n);
 }
 console.log('All five save slots isolated');
 await p.locator('#subject23').fill('replace me');
 await Promise.all([p.waitForEvent('load'),p.locator('#curation-import').setInputFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(original))})]);
 await p.waitForTimeout(300);s=await get();assert.equal(s.subject,'Subject from slot 1');assert(s.stars.includes(one.row));
 console.log('Downloaded and imported the actual save');
 await stage(3);await p.waitForFunction(()=>audio.readyState>=1);
 await p.locator('#notes-william-video').fill('My own observation');
 await p.evaluate(()=>{podcastController23.seek(podcastCueMetaV7[4].sourceStart+.23);podcastController23.persist()});
 const before=await get();assert.deepEqual(before.audio.heardIds,[]);
 await stage(4);await jump('recall-cue-05');s=await get();assert.deepEqual(s.audio.heardIds,[]);assert.equal(s.notes[3],'My own observation');assert.equal(await p.locator('.ev-speech').count(),0);
 await reload();await stage(3);s=await get();assert.equal(s.audio.cueId,'cue-05');assert(Math.abs(s.audio.time-before.audio.time)<.15,JSON.stringify([s.audio,before.audio]));
 console.log('Unheard seek, jump and reload preserved the real cursor and personal text');
 await stage(4);await p.locator('#curation-explanation .ev-action').filter({hasText:'聆聽這一段'}).click();
 await p.evaluate(()=>{audio.playbackRate=4});await p.locator('#play').click();
 await p.waitForFunction(()=>podcastController23.reached('cue-05'));
 await reload();s=await get();assert.deepEqual(s.audio.heardIds,['cue-05']);
 assert.match(s.notes[3],/Flood in the test kitchen\nMy own observation/);
 await stage(4);await jump('recall-cue-05');assert.equal(await p.locator('section.ev-review .ev-speech').count(),1);
 await p.locator('#curation-next').click();s=await get();assert(s.progress.includes('recall-cue-05'));assert.equal(s.row,'recall-cue-06');
 await jump('model-a4-visit-cue-05');assert.equal(await p.locator('#pop .ev-meeting .curation-essay-source-new').count(),1);
 await stage(3);await p.evaluate(()=>podcastController23.replay(4,false));
 await stage(4);s=await get();assert.deepEqual(s.audio.heardIds,[]);assert(!s.progress.includes('recall-cue-05'));assert.equal(s.notes[3],'My own observation');
 console.log('Real cue 05 only, mid-note reload, meeting card, quoted model source and rewind');
 await p.evaluate(()=>{localStorage.clear();localStorage.setItem('cur23-stable','p7-u26');
  localStorage.setItem('cur23-done',JSON.stringify(['p5-u1','cue:18','heard:old',...reviewUnits23.map(u=>'review:'+u.turn+':'+u.part)]));
  localStorage.setItem('cur23-reader-note:3-4','Flood in the test kitchen\nKeep my personal note');
  localStorage.setItem('cur23-reader-note:14-subject','My old subject');localStorage.setItem('cur23-reader-note:14-response','My old essay');
  localStorage.setItem('cur23-stars',JSON.stringify(['p7-u26']));
  for(const [k,v] of Object.entries(localStorage))readerSession23.setItem('test:'+k,v);
 });
 // Install a synthetic legacy state before the document parses, after pagehide.
 await p.addInitScript(()=>{if(!sessionStorage.getItem('test:cur23-stable'))return;localStorage.clear();for(const k of Object.keys(sessionStorage))if(k.startsWith('test:')){localStorage.setItem(k.slice(5),sessionStorage.getItem(k));sessionStorage.removeItem(k)}});
 await reload();s=await get();console.log('Migrated',s.row,s.progress.length,s.notes[3]);assert.equal(s.row,'p7-u26');assert.deepEqual(s.progress,['p5-u1']);assert(s.stars.includes('p7-u26'));
 assert.equal(s.subject,'My old subject');assert.equal(s.body,'My old essay');assert.deepEqual(s.audio.heardIds,[]);assert.equal(s.notes[3],'Keep my personal note');
 assert(await p.evaluate(()=>JSON.parse(localStorage.getItem('cur23-slot-backup-2-1'))['cur23-reader-note:3-4'].includes('Flood')));
 await p.goto(url+'&readerRecovery=1');await stage(5);await p.locator('#curation-next').click();s=await get();assert.equal(s.stored,false);
 assert(await p.locator('#pop .return-model').count());await p.waitForTimeout(280);assert.match(await p.locator('#curation-save-status').textContent(),/無法儲存/);
 assert.deepEqual(errors,[]);console.log(engine,'Migration and storage recovery passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
