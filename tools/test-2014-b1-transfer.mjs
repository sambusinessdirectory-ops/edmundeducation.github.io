import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {serve} from './serve-2014-b1.mjs';

const require = createRequire(import.meta.url);
const server = await serve(0);
const origin='http://127.0.0.1:'+server.address().port;
const browser = await require('playwright').chromium.launch({headless:true});
const context = await browser.newContext();
const blocked=[];
await context.route('**/*',route=>{
  const request=route.request();
  if(new URL(request.url()).origin!==origin || !['GET','HEAD'].includes(request.method())) {
    blocked.push(request.method()+' '+request.url());
    return route.abort();
  }
  return route.continue();
});
const page=await context.newPage();
context.setDefaultTimeout(4000);
const key=(n,owner='local-preview-2014-b1')=>'edmund-paper3-writing-v1:'+owner+':fill:paper3-2014-b1-task-'+n;
const read=n=>page.evaluate(k=>localStorage.getItem(k),key(n));
const open=async()=>{await page.click('#test-transfer'); await page.waitForSelector('#b1-transfer input');};
const go=async()=>{
  const next=context.waitForEvent('page');
  await page.getByRole('button',{name:'轉移並開啟新分頁'}).click();
  const target=await next;
  await target.waitForSelector('.paper3-writing-bridge details[open] textarea');
  return target;
};
const input=n=>'#paper3-task-'+n+' textarea';
const source=(task,n)=>task===5?'#page-11 input[data-note]':task===6?
  '[data-note="12-task6"],[data-note="13-task6-cont"]':'[data-note="13-task7"],[data-note="14-task7-cont"]';
const docs={
  5:Array.from({length:14},(_,i)=>i===0||i===8?'':'FAQ '+i),
  6:['  Dear Mrs Cheung,\n\n  Task 6  ','A second page\n'],
  7:['Title\n\nTask 7','\nMore\n']
};
const fill=async(task,list)=>page.locator(source(task)).evaluateAll((nodes,values)=>{
  if(nodes.length!==values.length) throw Error('Incorrect native field count');
  nodes.forEach((x,i)=>{x.value=values[i];x.dispatchEvent(new Event('input',{bubbles:true}));});
},list);
try {
  assert.equal((await fetch(origin+'/tools/serve-2014-b1.mjs')).status,404);
  assert.equal((await fetch(origin+'/paper3/2014-b1/audit.json')).status,404);
  assert.equal((await fetch(origin+'/paper3-writing-bridge.css')).status,200);
  const res=await page.goto(origin+'/paper3/2014-b1/');
  assert.equal(res.status(),200);
  if(!await page.evaluate(()=>!!window.EDMUND_2014_B1_WRITE_TRANSFER))
    await page.addScriptTag({url:'/paper3/2014-b1/writing-transfer.js'});
  await page.evaluate(()=>{
    const b=document.createElement('button');
    b.id='test-transfer';b.type='button';b.textContent='轉到寫作系統';
    b.onclick=window.EDMUND_2014_B1_WRITE_TRANSFER.open;
    b.style.cssText='position:fixed;top:0;left:0;z-index:5000';
    document.body.append(b);
    document.querySelector('[data-note="3-1"]').value='EXCLUDED PODCAST';
    document.body.insertAdjacentHTML('beforeend','<textarea data-note="model">EXCLUDED MODEL</textarea>');
    b.click();
  });
  assert.equal(await page.locator('#b1-transfer').count(),0);
  await open();
  assert.equal(await page.locator('#b1-transfer input:disabled').count(),3);
  await page.keyboard.press('Escape');
  for(const n of [5,6,7]) {
    await fill(n,docs[n]);
    await open();
    assert.equal(await page.locator('#b1-transfer input:checked').count(),1);
    assert.equal(await read(n),null);
    const target=await go();
    assert.ok(target.url().endsWith('#2014-b1-task-'+n));
    assert.equal(await target.locator(input(n)).inputValue(),docs[n].join('\n'));
    assert.equal(await target.locator('details[open]').getAttribute('id'),'paper3-task-'+n);
    assert.equal(await target.evaluate(()=>window.opener),null);
    assert.equal(await target.locator('.paper3-writing-actions').count(),0);
    assert.equal(JSON.parse(await read(n)).dirty,true);
    await target.close();
    assert.deepEqual(await page.locator(source(n)).evaluateAll(xs=>xs.map(x=>x.value)),docs[n]);
    await fill(n,docs[n].map(()=>''));
  }
  for(const n of [5,6,7]) await fill(n,docs[n]);
  await open();
  const all=await go();
  for(const n of [5,6,7]) assert.equal(await all.locator(input(n)).inputValue(),docs[n].join('\n'));
  await all.close();
  await open();
  const newer=JSON.stringify({text:'newer',dirty:true});
  await page.evaluate(([k,text])=>localStorage.setItem(k,text),[key(6),newer]);
  await page.getByRole('button',{name:'轉移並開啟新分頁'}).click();
  assert.match(await page.locator('#b1-transfer [role=status]').textContent(),/已更新/);
  assert.equal(await read(6),newer);
  await page.keyboard.press('Escape');
  await open();
  assert.equal(await page.locator('#b1-transfer input[value="6"]').isChecked(),false);
  await page.keyboard.press('Escape');
  await page.route('**/dse-paper3-analysis.html',r=>r.fulfill({status:503}));
  await page.click('#test-transfer');
  await page.getByText(/未能連接寫作系統/).waitFor();
  await page.keyboard.press('Escape');
  await page.route('**/dse-paper3-analysis.html',r=>r.fulfill({status:200}));
  await page.click('#test-transfer');
  await page.getByText(/請先在同一分頁登入/).waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await read(6),newer);
  assert.deepEqual(blocked,[]);
  console.log('PASS · 18 native fields, actual bridge, single/all/empty, whitespace, stale draft, offline, no identity and zero external requests');
} finally {
  await browser.close();
  server.close();
}
