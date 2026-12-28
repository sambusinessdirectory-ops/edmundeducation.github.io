const fs=require('fs'),pw=require('playwright'),assert=require('assert/strict');
const output=process.env.PAPER3_EVIDENCE_DIR||'/tmp/p3b2-2019';
fs.mkdirSync(output,{recursive:true});
const url=process.env.LESSON||'http://127.0.0.1:8719/paper3/2019-b2/';
const engine=process.argv[2]||'chromium',name=process.env.TAG||engine;
(async()=>{
 const b=await pw[engine].launch({headless:true});const errors=[],results=[];
 try{
 const p=await b.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
 p.on('pageerror',e=>{errors.push(e.message);console.log('page error',e.message)});
 p.on('requestfailed',req=>console.log('request failed',req.url().slice(0,100),req.failure()));
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS);
 const d=await p.evaluate(()=>window.EDMUND_2019_B2_LESSONS.voice.reviews);
 const tab=t=>p.locator('[data-tab='+t+']').click();
 await tab('listen');
 await p.locator('[data-curation-note="brighthouse"]').fill('My note · ten?');
 await p.locator('[data-audio-rate]').selectOption('2');
 await p.waitForFunction(()=>document.querySelector('#gm-audio').readyState>=1);
 await tab('evidence');
 const state=()=>p.evaluate(()=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState());
 const before=await state();
 for(const r of d){
   if(process.env.ONLY&&!process.env.ONLY.split(',').includes(r.id))continue;
   const pos=await p.evaluate(id=>window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.evidenceIds.indexOf(id),r.id);
   await p.locator('[data-evidence-jump]').selectOption(String(pos));
   const play=p.locator('[data-review-play="'+r.id+'"]');
   await play.click();
   await p.waitForFunction(()=>!document.querySelector('#gm-audio').paused||document.querySelector('[data-review-status]').textContent.includes('未能'),null,{timeout:18000});
   const start=await p.evaluate(()=>{const a=document.querySelector('#gm-audio');return [a.currentTime,a.playbackRate,a.paused,a.error?.message]});
   console.log(r.id,start);
   assert.equal(start[2],false);assert.ok(Math.abs(start[0]-r.start)<1.1);
   await p.waitForFunction(()=>document.querySelector('#gm-audio').paused,null,{timeout:50000});
   await p.waitForTimeout(270);
   const after=await state();const t=await p.evaluate(()=>document.querySelector('#gm-audio').currentTime);
   assert.ok(after.reviewedAudio.includes(r.id));assert.deepEqual(after.notes,before.notes);
   for(const k of ['listenTime','listenIndex','listenCompleted','generatedNotes','heardCues'])assert.deepEqual(after[k],before[k]);
   assert.ok(Math.abs(t-before.listenTime)<.35,[t,before.listenTime]);
   await p.locator('#gm-next-step').click();
   const final=await state();
   assert.ok(final.evidenceCompleted.includes(r.id));assert.ok(r.bankIds.every(x=>final.bank[r.task].includes('2019-B2-'+x)));
   results.push({id:r.id,start,restored:t,step:pos+1,bank:final.bank[r.task]});
   fs.writeFileSync(output+'/'+name+'-audio.json',JSON.stringify({results,errors},null,2));
 }
 assert.deepEqual(errors,[]);console.log('completed',results.length);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
