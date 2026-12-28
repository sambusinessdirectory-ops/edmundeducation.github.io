// node tools/paper3/test-b1-entries.cjs https://edmundeducation.com
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const manifest=require('./b1-lessons.json');
const origin=new URL(process.argv[2]).origin;
const native=y=>y==='2025'?'/dse-paper3-2025-b1-data-file.html':'/paper3/'+y+'-b1/';
const course=y=>manifest[y]?'/paper3/'+y+'-b1/curation/':native(y)+'?curation=1';
const years=Object.keys(manifest).concat('2014','2018').sort().reverse();
assert.deepEqual(years,Array.from({length:14},(_,i)=>String(2025-i)));
const cacheBust=()=>'?entryCheck='+Date.now();
(async()=>{
 const b=await chromium.launch({headless:true});try{
 const context=await b.newContext({viewport:{width:390,height:844}});
 const p=await context.newPage();
 await p.goto(origin+'/paper3/'+cacheBust(),{waitUntil:'domcontentloaded'});
 assert.equal(await p.locator('.card').count(),30);
 assert.deepEqual(await p.locator('#b1-curation a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))),years.map(course));
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/catalogue.png'});
 const module=fs.readFileSync(path.join(root,'dse-paper3-analysis.js'),'utf8');
 const publicModule=await (await p.request.get(origin+'/dse-paper3-analysis.js'+cacheBust())).text();
 // Match the single neural audio origin rewrite in the Pages production build.
 const expectedModule=origin==='https://edmundeducation.com'
  ? module.replace('https://edmund-neural-audio.edmundeducation.workers.dev/v1/listening/catalog',
                   'https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/public-audio-relay/v1/listening/catalog')
  : module;
 assert.equal(publicModule===expectedModule,true,'Portal module differs from the checked source');
 const src=module.slice(module.indexOf('const b1Lessons ='),module.indexOf('const SUPABASE_CONFIG'));
 const render=Function('readerFor','escapeHtml',src+';return readerLinkFor')(()=>['/test','test'],String);
 for(const y of years)assert.ok(render(y,'B1').includes('href="'+course(y)+'"'));
 assert.ok(!render('2026','b1').includes('data-b1-lesson'));
 for(const y of years)assert.ok(!render(y,'b2').includes('data-b1-lesson'));
 // A portal test never needs to supply credentials or write a real learner record.
 for(const y of Object.keys(manifest)){
  const q=await context.newPage();
  await q.route('**/*',r=>['document','stylesheet','script'].includes(r.request().resourceType())&&r.request().method()==='GET'?r.continue():r.abort());
  await q.goto(origin+native(y)+cacheBust(),{waitUntil:'domcontentloaded'});
  const a=q.locator('a.b1-complete');
  assert.equal(await a.getAttribute('href',{timeout:8000}),course(y));
  assert.ok(await a.isVisible(),y);
  const box=await a.boundingBox();assert.ok(box.x>=-1&&box.x+box.width<=391,y+' link is outside the viewport');
  console.log(y,'original reader + full course link');
  await q.close();
 }
 for(const y of ['2016','2020']){
  await p.goto(origin+native(y)+'?curation=1&stage=4',{waitUntil:'commit'});
  await p.waitForURL(u=>u.pathname===course(y)&&u.searchParams.get('stage')==='4',{timeout:20000});
  await p.waitForFunction(()=>window.B1?.stage===4,null,{timeout:90000});
  assert.equal(await p.evaluate(()=>document.documentElement.dataset.b1Release),manifest[y].sha256);
 }
 await p.route('**/*.workers.dev/**',r=>r.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:'<title>unverified</title>'}));
 await p.goto(origin+course('2015')+cacheBust(),{waitUntil:'domcontentloaded'});
 await p.locator('#retry').waitFor({timeout:15000});
 assert.ok(!await p.evaluate(()=>window.B1));
 assert.equal(await p.locator('nav a').first().getAttribute('href'),native('2015'));
 console.log('30 native cards, 14 five-stage links, portal labels, stage link and failed-integrity recovery passed.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
