import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {join} from 'node:path';

const require=createRequire(import.meta.url);
const dir=process.env.SCREENSHOT_DIR || 'docs/paper3/screenshots/2014-b1-part3';
await mkdir(dir,{recursive:true});
const browser=await require('playwright').chromium.launch({headless:true});
const p=await browser.newPage({viewport:{width:1760,height:1010},reducedMotion:'reduce'});
const errors=[];
p.on('pageerror',e=>errors.push(e.message));
const url=(process.env.BASE_URL||'http://127.0.0.1:8914/paper3/2014-b1/')+'?curation=1&stage=3';
const key='edmund-paper3-2014-b1-podcast:v7:slot:1';
const get=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const notes=()=>p.locator('#page-3 textarea').evaluateAll(list=>list.map(x=>x.value));
const shot=name=>p.screenshot({path:join(dir,name+'.png'),animations:'disabled'});
const seek=async t=>p.locator('.s3-track input').evaluate((s,t)=>{
  s.value=Math.round(t*1000);for(const evt of ['input','change']) s.dispatchEvent(new Event(evt,{bubbles:true}));
},t);
const click=selector=>p.locator(selector).click({timeout:3500});
const single=async()=>{
  for(const selector of ['.s3-player','audio','.s3-pane','.s3-track','.s3-pins','.curation-stage-item.active[data-stage="podcast"]'])
    assert.equal(await p.locator(selector).count(),1,selector);
  assert.equal(await p.locator('.s3-pin').count(),21);
  assert.equal(await p.locator('.s3-turn .s3-translation').count(),77);
  assert.equal((await notes()).length,6);
  assert.deepEqual(await p.locator('.curation-stage-count').allTextContents().then(a=>a.slice(0,2)),['74/74','14/14']);
  assert.equal(await p.locator('.curation-stage-item:disabled').count(),0);
};
try {
  if(process.env.PET_CLUB_MP3) {
    const bytes=await readFile(process.env.PET_CLUB_MP3);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),'a9250b858e1f87df4a30d2de594e0330d560a7eb8d19352ea234acef10b2b3b5');
    await p.route('**/*.mp3',async r=>{
      const range=r.request().headers().range;
      const [,lo,hi]=range?.match(/bytes=(\d+)-(\d*)/)||[];
      const a=+lo||0,b=hi?+hi:bytes.length-1;
      const headers={'Accept-Ranges':'bytes','Content-Type':'audio/mpeg'};
      if(range) headers['Content-Range']='bytes '+a+'-'+b+'/'+bytes.length;
      await r.fulfill({status:range?206:200,headers,body:bytes.subarray(a,b+1)});
    });
  }
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.s3-pane',{timeout:5000});
  await single();
  const {audio,cues,transcript,spans}=await p.evaluate(()=>window.EDMUND_2014_B1_PODCAST);
  assert.equal((await get()).playhead,audio.segmentStart);
  assert.equal(await p.locator('.heard').count(),0);
  assert.equal((await notes()).join(''),'');
  assert.equal(await p.locator('.s3-cut .s3-speaker,.s3-speaker .s3-cut,.s3-cut .s3-point').count(),0);
  for(const turn of transcript){
    const points=await p.locator('[data-turn="'+turn.sourceIndex+'"] .s3-point').allTextContents();
    assert.deepEqual(points.sort(),Object.values(spans[turn.sourceIndex]||{}).flat().sort());
  }
  await shot('01-start');
  await click('#s3-pins'); await click('#s3-zh');
  assert.equal(await p.locator('.s3-pins').isVisible(),true);
  await p.locator('[data-note="3-1"]').fill('My own line');
  const ledger=[];
  for(const [i,c] of cues.entries()) {
    assert.equal(c.playbackStart,i?cues[i-1].endpoint:audio.segmentStart);
    assert.equal(c.sourceEnd,c.endpoint);
    await click(i?'#curation-next':'#s3-play');
    await p.waitForFunction(()=>!document.querySelector('audio').paused,null,{timeout:12000});
    const first=await p.locator('audio').evaluate(a=>{a.playbackRate=8;return a.currentTime;});
    assert.ok(Math.abs(first-c.playbackStart)<.8,'start '+first+' at '+c.id);
    await p.waitForFunction(([k,i])=>{
      const s=JSON.parse(localStorage.getItem(k));
      return s?.completedThrough===i+1 && s.done && document.querySelector('audio').paused && !document.querySelector('#curation-next').disabled;
    },[key,i],{timeout:25000});
    const s=await get();
    assert.equal(s.cueId,c.id);
    assert.equal(s.playhead,c.endpoint);
    const actual=await notes();
    for(let n=1;n<=6;n++){
      const expected=cues.slice(0,i+1).filter(x=>x.field==='3-'+n).map(x=>x.note);
      if (n===1) expected.unshift('My own line');
      assert.equal(actual[n-1],expected.join('\n'));
    }
    assert.equal(await p.locator('.heard').count(),transcript.filter(t=>t.end<=c.endpoint).length);
    assert.equal(await p.locator('.s3-related[open]').count(),0);
    if (c.field) assert.equal(await p.locator('.s3-focus').getAttribute('data-note'),c.field);
    ledger.push({id:c.id,first,endpoint:s.playhead,field:c.field,note:c.note,completedThrough:s.completedThrough});
    if ([2,8,10,14,20].includes(i)) await shot('cue-'+(i+1));
    console.log(i+1,c.id,'OK');
  }
  await writeFile(join(dir,'transactions.json'),JSON.stringify(ledger,null,2)+'\n');
  await click('#curation-next');
  const reviewId=(await get()).reviewId;
  assert.ok(reviewId);
  await click('#curation-next'); await click('#curation-prev');
  assert.equal((await get()).reviewId,reviewId);
  await p.reload();await single();assert.equal((await get()).reviewId,reviewId);
  await shot('review');
  await seek(0);
  assert.deepEqual(await notes(),['My own line','','','','','']);
  assert.equal(await p.locator('.heard').count(),0);
  await seek(270);
  assert.equal((await get()).completedThrough,11);
  await click('#curation-bookmark'); await click('#curation-spotlight');
  await shot('spotlight');
  const before=await get(),own=await notes();
  await p.reload();
  assert.deepEqual(await get(),before);
  assert.deepEqual(await notes(),own);
  for(const stage of ['categorize','instruction','categorize']){
    await click('[data-stage="'+stage+'"]');
    assert.equal(await p.locator('.s3-pane').count(),0);
    assert.equal((await notes()).join(''),'My own line');
    await click('[data-stage="podcast"]');await single();assert.deepEqual(await notes(),own);
  }
  await click('#curation-prev');assert.equal((await get()).playhead,cues[10].playbackStart);
  await p.locator('#curation-step-jump').selectOption(cues[2].id);
  assert.equal((await get()).completedThrough,2);
  await p.locator('.s3-scroll').dispatchEvent('wheel');
  assert.equal((await get()).follow,false);
  await click('#s3-follow');
  await click('#curation-help');await p.locator('dialog[open] textarea').fill('請解釋');await p.keyboard.press('Escape');
  await click('#curation-close');await click('#curation-toggle');await single();
  await p.locator('.s3-pin').first().click();await p.waitForTimeout(350);
  await click('#s3-play');assert.equal((await get()).completedThrough,0);
  for (const width of [1405,1024,390]){
    await p.setViewportSize({width,height:865});await p.waitForTimeout(250);
    if(width===390 && !await p.locator('.s3-pane.folded').count())await click('#s3-fold');
    assert.ok(await p.evaluate(()=>document.querySelector('.s3-player').scrollWidth<=document.querySelector('.s3-player').clientWidth+1));
    await shot('width-'+width);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS · 21 real intervals, review, navigation, recovery, responsive layout');
}finally{await browser.close();}
