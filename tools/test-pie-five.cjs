const assert=require('node:assert/strict');
const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const base=process.env.PIE_URL||'http://localhost:8764';
(async()=>{
 const browser=await chromium.launch();
 try{
 const p=await browser.newPage({viewport:{width:1280,height:850}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(9000);
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin==='https://edmund-ielts-motion.edmundeducation.workers.dev' && /^\/v1\/T1-0\d\d\/[a-f0-9]{64}\.json$/.test(u.pathname))return r.continue();
  if(u.origin!==base)return r.abort();
  if(u.pathname.endsWith('/auth.mjs'))return r.fulfill({contentType:'text/javascript',body:"window.chartStudentId='test';document.querySelector('#student-login').hidden=true;document.querySelector('#student-workspace').hidden=false;import('./app.mjs?v=20261218-pie5');"});
  if(process.env.PIE_URL)return r.continue();
  const path='.'+u.pathname;
  return require('fs').existsSync(path)?r.fulfill({path}):r.abort();
 });
 await p.goto(base+'/ielts-chart-teaching.html#T1-022');
 await p.click('#pie-launch');
 const d=p.locator('#pie-five');
 for(let i=0;i<16;i++){
  await d.locator('footer span').getByText((i+1)+' / 16',{exact:true}).waitFor();
  if(i===3||i===7){
   await p.waitForTimeout(1300);
   await p.screenshot({path:'/tmp/pie'+i+'.png'});
  }
  if(i<15)await d.locator('[data-next]').click();
 }
 assert.equal(await d.locator('.pf-essay').count(),4);
 await d.locator('.pf-link').last().click();
 await d.locator('[data-return]').click();
 await p.keyboard.press('ArrowLeft');
 await d.locator('[data-replay]').click();
 await d.locator('summary').click();
 await p.emulateMedia({reducedMotion:'reduce'});
 for(const width of [390,320,820,1024]){
  await p.setViewportSize({width,height:844});
  await d.locator('nav button').first().click();
  for(let i=0;i<16;i++){
   if(i===7&&width===390)await p.screenshot({path:'/tmp/pie-mobile.png'});
   const overflow=await d.evaluate(el=>[el,...el.querySelectorAll('main,article,.pf-card,footer,nav')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.className||x.tagName));
   assert.deepEqual(overflow,[],width+' step '+i+' overflow '+overflow);
   if(i<15)await p.keyboard.press('ArrowRight');
  }
 }
 await d.locator('[data-next]').click();
 await p.locator('#chart-selector').selectOption('T1-023');
 assert.equal(await p.locator('#pie-launch').isVisible(),false);
 assert.deepEqual(errors,[]);
 console.log('Pie 05 passed');
 }finally{await browser.close()}
})()
