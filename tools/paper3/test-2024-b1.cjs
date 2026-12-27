// node tools/paper3/test-2024-b1.cjs [baseURL] [optional evidence directory]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const read = path => fs.readFileSync(path, 'utf8');
const route = '/paper3/2024-b1/';
const dir = route.slice(1);
const markup = read(dir+'index.html');
const source = JSON.parse(read(dir+'source-text.json'));
const audit = JSON.parse(read(dir+'audit.json'));
const ledger = JSON.parse(read(dir+'source-record.json'));
const index = JSON.parse(read('paper3-search-index.json')).filter(r => r.url === route);
assert.deepEqual([audit.pages,audit.data_pages,audit.qab_pages,source.length,index.length],[15,11,4,15,15]);
for (const key of ['missing_source_pages','low_coverage','nontext_qab_pages']) assert.deepEqual(audit[key],[]);
assert.equal(ledger.pages.length,15);
assert.equal(ledger.certification_status,'UNCERTIFIED');
const count = (s,token) => s.split(token).length-1;
assert.equal(count(markup,'class="translation" lang="zh-Hant"'),216);
assert.equal(count(markup,'<details class="reference-scan">'),15);
assert.equal(count(markup,'class="paper-page verified-reconstruction"'),15);
assert.doesNotMatch(markup,/super-curation|model-essay|<audio|type="submit"/i);
for (let n=1;n<=15;n++) {
  const num = String(n).padStart(2,'0');
  const layout = read('tools/paper3/layouts/2024-b1-page-'+num+'.html');
  const record = ledger.pages[n-1], leaf = source[n-1];
  assert.equal(record.layout_sha256,crypto.createHash('sha256').update(layout).digest('hex'));
  assert.equal(leaf.source_page,n>11?n-11:n);
  assert.equal(leaf.kind,n>11?'qab':'data');
  assert.equal(leaf.source,ledger.sources[n>11?1:0].filename);
  assert.equal(record.physical,leaf.source_page);
  assert.ok(markup.includes(layout) && leaf.text.includes(record.printed));
  assert.ok(index.some(r=>r.anchor==='page-'+n && r.text.includes(record.printed)));
  assert.ok(record.pairs>0 && record.pairs===count(layout,'class="translation"'));
  assert.equal(count(layout,'class="turn-msg '),({7:3,8:14,9:10})[n]||0);
  assert.equal(count(layout,'data-note='),({3:6,12:15,13:2,14:2,15:1})[n]||0);
  assert.equal(count(layout,'class="turn"'),[3,5,7,9,14].includes(n)?1:0);
  assert.ok(fs.statSync(dir+'assets/page-'+num+'.webp').size>30000);
}
assert.equal(new Set(ledger.pages.flatMap(p=>p.fields)).size,26);
assert.deepEqual(ledger.pages[11].fields,Array.from({length:15},(_,i)=>'task5-'+(i+1)));
assert.match(source[11].text,/Task 5: Email to participants\s+\(17 marks\)/);
assert.match(source[12].text,/Task 6: Email\s+\(18 marks\)[\s\S]*around 150 words/);
assert.match(source[13].text,/END OF TASK 6\s+Task 7: Blog Post\s+\(18 marks\)[\s\S]*around 120 words/);
assert.match(source[14].text,/END OF TASK 7\s+END OF PART B1/);
assert.ok(read('paper3/index.html').includes('href="'+route+'"'));
assert.ok(read('dse-paper3-analysis.js').includes('"2024-b1":["'+route+'"'));
assert.equal(count(read('paper3/index.html'),'class="card"'),30);
console.log('2024 B1 static checks passed');
const [base, evidence] = process.argv.slice(2);
if (!base) process.exit(0);
if (evidence) fs.mkdirSync(evidence,{recursive:true});
const url = new URL(route,base).href;
async function verify(engine) {
  const options = {timeout:45000};
  if (engine==='firefox' && process.env.FIREFOX_PATH) options.executablePath = process.env.FIREFOX_PATH;
  const browser = await require('playwright')[engine].launch(options);
  try {
    const ctx = await browser.newContext({viewport:{width:1366,height:900}});
    const errors = [];
    ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
    let page = await ctx.newPage();
    const $ = s=>page.locator(s);
    await page.goto(url);
    assert.equal(await $('.paper-page:visible').count(),15);
    assert.equal(await $('details[open]').count(),0);
    await page.keyboard.press(engine==='webkit' && process.platform==='darwin' ? 'Alt+Tab' : 'Tab');
    assert.equal(await $('.skip:focus').count(),1);
    await page.keyboard.press('Enter');
    await $('#page-1 summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await $('details[open]').count(),1);
    await page.keyboard.press('Enter');
    assert.equal(await $('details[open]').count(),0);
    assert.deepEqual(await $('.entry').evaluateAll(links=>links.map(l=>l.hash)),[3,4,5,5,6,7,8,9,10,11].map(n=>'#page-'+n));
    for (const width of [375,768,1366]) {
      await page.setViewportSize({width,height:880});
      for (const show of [true,false]) {
        await $('#toggle-zh').setChecked(show);
        assert.equal(await $('.translation:visible').count(),show?216:0);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        assert.deepEqual(await $('.wct :is(img,input,textarea,.turn-msg,.slot)').evaluateAll(els=>els.filter(e=>{
          const b=e.getBoundingClientRect();return b.width<1 || b.left<0 || b.right>innerWidth+1;
        }).map(e=>e.id||e.className)),[]);
        if (evidence && show && engine==='chromium') {
          for (const n of (width===1366?Array.from({length:15},(_,i)=>i+1):[3,4,5,6,8,12,14]))
            await $('#page-'+n).screenshot({path:evidence+'/'+width+'-'+n+'.png'});
        }
      }
    }
    await page.evaluate(()=>{document.body.style.zoom='200%'});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.evaluate(()=>{document.body.style.zoom=''});
    await $('.wct img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
    assert.deepEqual(await $('.gallery figcaption').evaluateAll(els=>els.map(e=>e.firstChild.textContent)),['Asian Baller','Red Baller','Blue Tail','Blue Stripe']);
    for (const scan of await $('details').all()) {
      await scan.locator('summary').click();
      await scan.locator('img').evaluate(async img=>{img.loading='eager'; await img.decode()});
      assert.ok(await scan.locator('img').evaluate(i=>i.naturalWidth>1500));
      await scan.locator('summary').click();
    }
    await $('[data-filter="qab"]').click();
    assert.equal(await $('.paper-page:visible').count(),4);
    await $('aside a[href="#page-3"]').click();
    await $('#page-3').waitFor();
    assert.equal(await $('[data-filter="all"]').getAttribute('aria-pressed'),'true');
    await $('[data-filter="data"]').click();
    assert.equal(await $('.paper-page:visible').count(),11);
    await $('[data-filter="all"]').click();
    assert.equal(await $('#progress').textContent(),'0 / 15');
    await $('[data-read="3"]').check();
    const ids=ledger.pages.flatMap(p=>p.fields);
    for(const id of ids) await $('#'+id).fill('test '+id);
    await $('#task5-1').focus();
    await page.keyboard.press('Tab');
    assert.equal(await $('#task5-2:focus').count(),1);
    await $('#task6-p3').fill('one two three');
    await $('#task7-p4').fill('final');
    await page.reload();
    for (const id of ids) assert.equal(await $('#'+id).inputValue(),({'task6-p3':'one two three','task7-p4':'final'})[id]||'test '+id);
    assert.equal(await $('#progress').textContent(),'1 / 15');
    assert.equal(await $('#toggle-zh').isChecked(),false);
    for (const [n,total] of [[6,5],[7,3]]) {
      const counters=await $('[data-total="'+n+'"]').allTextContents();
      assert.equal(counters.length,2);
      for(const c of counters)assert.ok(c.endsWith(total+' words'));
    }
    await $('#task7-p4').fill('reopen marker');
    await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
    await page.close();
    page = await ctx.newPage();
    await page.goto(url+'#page-15');
    assert.equal(await $('#task7-p4').inputValue(),'reopen marker');
    if (engine==='chromium' && evidence) {
      await $('#task6-p2').fill('Long draft\n'.repeat(60)+'ENDMARKER');
      await page.pdf({path:evidence+'/long.pdf',preferCSSPageSize:true,printBackground:true});
      assert.equal(await $('.print-value').count(),0);
      await page.evaluate(()=>localStorage.clear());
      await page.goto(url+'?blank');
      for(const show of [true,false]) {
        await $('#toggle-zh').setChecked(show);
        await page.pdf({path:evidence+'/'+(show?'both':'en')+'.pdf',preferCSSPageSize:true,printBackground:true});
      }
    }
    await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('unavailable')}});
    await $('#task5-3').fill('still usable');
    await $('#task5-3').blur();
    assert.match(await $('#save-status').textContent(),/儲存失敗/);
    assert.equal(await $('#task5-3').inputValue(),'still usable');
    const plain=await browser.newPage({javaScriptEnabled:false});
    await plain.goto(url);
    assert.equal(await plain.locator('.wct:visible').count(),15);
    assert.equal(await plain.locator('.wct [data-note]:visible').count(),26);
    const catalogue=await ctx.newPage();
    await catalogue.goto(new URL('/paper3/',base).href);
    assert.equal(await catalogue.locator('a[href="'+route+'"]').count(),1);
    await catalogue.evaluate(async()=>{
      const {mountPaper3Search}=await import('/paper3-search.mjs');
      const host=document.createElement('section');
      host.id='search-test';
      document.body.append(host);
      mountPaper3Search(host,()=>{});
    });
    await catalogue.locator('#search-test input').fill('Oggie');
    const result=catalogue.locator('#search-test a[href^="'+route+'#page-7"]');
    await result.waitFor();
    await result.click();
    await catalogue.locator('#page-7 .turn-msg').first().waitFor();
    assert.ok(catalogue.url().includes(route+'#page-7'));
    assert.deepEqual(errors,[]);
    console.log(engine+' '+browser.version()+': controls, accessibility, persistence, responsive and scan checks passed');
  } finally {await browser.close()}
}
(async()=>{for(const engine of (process.env.BROWSERS || 'chromium,webkit,firefox').split(',')) await verify(engine)})().catch(e=>{console.error(e);process.exitCode=1});
