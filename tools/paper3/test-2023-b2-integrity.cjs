// Interactive checks against an isolated context. No student's profile is opened.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const url=process.env.BASE||require('node:url').pathToFileURL(path.resolve(__dirname,"../../paper3/2023-b2/curation/index.html")).href+'?curation=1';
const engine=process.argv[2]||'chromium';
(async()=>{
const browser=await ({chromium,webkit})[engine].launch();
try{
const p=await browser.newPage({viewport:{width:1480,height:926},reducedMotion:'reduce'});
p.setDefaultTimeout(12000);
const errors=[],issues=[];
p.on('pageerror',err=>errors.push(err.message));
p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))issues.push([r.status(),r.url().slice(0,120)])});
await p.goto(url);
await p.locator('[data-chapter=writing]').click();
const jump=async id=>{await p.evaluate(id=>jump23(lesson23.at(id)),id);await p.waitForTimeout(240)};
const getRect=async()=>p.locator('#pop').boundingBox();
const model=async()=>p.evaluate(()=>{const s=native.querySelector('.is-current[data-unit]');return [s.dataset.unit,s.getBoundingClientRect().top,scrollY]});
await jump('model-a4');let first=await model();
await p.locator('#curation-next').click();await p.waitForTimeout(220);
const drag=async (sel,dx,dy)=>{
 const b=await p.locator(sel).boundingBox(),x=b.x+b.width*(sel.includes('head')?.25:.5),y=b.y+b.height/2;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:5});await p.mouse.up()
};
let f=await getRect();
await drag('#pop .curation-source-preview-head',32,-60);
let m=await getRect();
assert(Math.abs(m.x-f.x-32)<2&&Math.abs(m.y-f.y+60)<2);
for(const corner of ['nw','ne','sw','se']){
 const old=await getRect();
 await drag('#pop .corner.'+corner,corner.endsWith('w')?21:-21,corner[0]==='n'?18:-18);
 const r=await getRect();assert(Math.abs(r.width-old.width+21)<2&&Math.abs(r.height-old.height+18)<2,JSON.stringify([corner,r,old]));
}
assert(await p.evaluate(()=>{const old=excerpt.scrollTop;excerpt.scrollTop=old>70?0:140;return excerpt.scrollTop!==old}));
await p.locator('#pop .return-model').click();await p.waitForTimeout(140);assert.deepEqual(await model(),first);
console.log(engine,'drag, four corner resizes, internal scroll and stationary return passed');
await p.locator('#curation-prev').click();await p.waitForSelector('#pop[open]');await p.keyboard.press('Escape');
assert.deepEqual(await model(),first);
await p.locator('#curation-close').click();
assert.equal(await p.locator('.curation-model-essay').count(),0);await p.locator('#curation-toggle').click();
await p.waitForTimeout(350);assert.equal((await model())[0],'a4');
await p.locator('[data-chapter=data]').click();
await p.locator('#show-translation').check();await jump('p9-u44');
assert.equal(await p.evaluate(()=>Array.from(native.querySelectorAll('mark.target'),m=>m.textContent).join('')===rows[i].excerpt),true);
const times=await p.evaluate(()=>podcastController23.cues.map(c=>tstr(c.end-meetingStart23)));
assert.deepEqual([times[1],times[2],times[7],times[10]],['1:04','1:28','3:03','4:48']);console.log('17 clock labels',times.join(' '));
const counts=await p.evaluate(()=>{
 const r=lesson23;
 return r.reviews.map(s=>[s.id,s.speech.join(','),s.written.join(','),s.claims.join(',')]);
});
assert.equal(counts.length,10);
const cases=[0,7,10,11,12,16],expected=[0,3,6,6,7,10];
for(const [ix,cut] of cases.entries()){
 // Use a saved fixture for each partial listening state. The real audio is tested separately.
 await p.evaluate(cut=>{const fields=podcastController23.cues.slice(0,cut).map(c=>c.id);
  readerStore23.setItem('cur23-confirmed-cues',JSON.stringify(fields));},cut);
 await p.reload();await p.locator('#curation-next').waitFor();
 const state=await p.evaluate(()=>{
   const audioState=()=>JSON.stringify([podcastController23.snapshot(),...Array.from(native.querySelectorAll('#page-3 textarea'),n=>n.value)]);
   const before=audioState();
   const available=[];
   for(const review of lesson23.reviews){
    jump23(lesson23.at('recall-'+review.id));
    const lines=Array.from(native.querySelectorAll('.ev-review .ev-speech span'),s=>s.textContent);
    if(lines.length)available.push(review.id);
    if(lines.length!==0&&JSON.stringify(lines)!==JSON.stringify(review.speech.map(k=>lesson23.clause(k).sentence)))throw Error('Wrong quotation '+review.id);
    if(before!==audioState())throw Error('changed audio while reading');
   }
   return available;
 });
 assert.equal(state.length,expected[ix]);assert.deepEqual(state,counts.map(x=>x[0]).filter(id=>+id.slice(-2)<=cut));console.log('through',cut,state.join(',')||'none');
}
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(180);
await p.locator('[data-filter="practice"]').click();assert.equal(await p.evaluate(()=>rows[i].stage),4);
await p.locator('.ev-bank-switch').click();assert.equal(await p.locator('.ev-bank-switch').getAttribute("aria-expanded"),"true");
await p.locator('.ev-bank-switch').click();
assert.deepEqual(errors,[]);assert.deepEqual(issues,[]);
console.log(engine,'Corners, exact return, reopened reader, translation, audio eligibility, mobile practice, mobile bank and resource checks passed');
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
