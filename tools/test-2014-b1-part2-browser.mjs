import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const preview = process.argv.includes('--serve');
const root = process.cwd();
const server = createServer(async (req,res) => {
  const file = new URL(req.url,'http://localhost').pathname;
  if (file === '/favicon.ico') return res.writeHead(204).end();
  if (!/^\/paper3\/(?:2014-b1\/[\w./-]*|native-facsimile\.(css|js))$/.test(file)) return res.writeHead(404).end();
  const target = file.endsWith('/') ? file+'index.html' : file;
  try {
    const bytes = await readFile(path.join(root,target));
    const types = {'.css':'text/css','.html':'text/html','.js':'text/javascript','.webp':'image/webp'};
    res.writeHead(200,{'Content-Type':types[path.extname(target)] || 'application/octet-stream'});
    res.end(bytes);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(preview ? Number(process.env.PORT || 8914) : 0,'127.0.0.1',resolve));
const base = 'http://127.0.0.1:'+server.address().port+'/paper3/2014-b1/';
const viewport = {width:1920,height:1200};
const output = process.env.SCREENSHOT_DIR || 'docs/paper3/screenshots/2014-b1-part2';
const names = ['complaint','association','forum','foreword','statistics','interview','newsletter','pet-club',
  'definition','reasons','examples','email-one','email-two','advice'];
const ids = names.map(s => '2014-category-' + s);
const sources = [5,6,7,8,8,9,10,3,3,3,3,3,3,3];
const groups = ['B','B','AB','AB','C','C','C','','A','A','A','pending','pending','notes'];
const shots = new Map([[0,'01-first'],[1,'02-task-b'],[2,'03-multi-task'],[4,'04-task-c'],
  [7,'05-sheet'],[8,'06-task-a'],[11,'07-uncertain'],[13,'08-final']]);
const key = 'edmund-paper3-2014-b1-categories';
const key1 = 'edmund-paper3-2014-b1-curation-stage1-v1';
const choice = '.curation-category-choices';
async function run(engine) {
  const browser = await require('playwright')[engine].launch({headless:true,timeout:20000});
  const dir = path.join(output,engine);
  await mkdir(dir,{recursive:true});
  try {
    const p = await browser.newPage({viewport,reducedMotion:'reduce'});
    p.setDefaultTimeout(5500);
    const errors = [];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{ if (r.status() >= 400) errors.push(r.url()); });
    p.on('console',m=>{ if (m.type()==='error') errors.push(m.text()); });
    const click = s => p.locator(s).click();
    const get = k => p.evaluate(k=>JSON.parse(localStorage.getItem(k)), k);
    const slot = async() => (await get(key+':slot:'+(await get(key)).slot)).state;
    const at = async i => assert.equal(await p.inputValue('#curation-step-jump'),ids[i]);
    const jump = i => p.selectOption('#curation-step-jump',ids[i]);
    const selected = () => p.locator(choice+' input:checked').evaluateAll(els=>els.map(el=>el.value).join(''));
    const check = v => click(choice+' input[value="'+v+'"]');
    const marks = selector => p.locator(selector+' .curation-file-stamp').evaluateAll(list=>list.map(x=>x.dataset.task).join(''));
    const screenshot = async name => {
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(dir,name+'.png'),animations:'disabled'});
    };
    const count = async () => (await slot()).completed.length;
    async function inspect(i) {
      await at(i);
      const view = await p.evaluate(() => {
        const $ = q=>document.querySelector(q);
        const rect = q=>$(q).getBoundingClientRect();
        const target = $('.s2-focused');
        const n = window.EDMUND_2014_B1_CATEGORIES.steps;
        const r = target.getBoundingClientRect();
        return {
          page:target.closest('article').id, id:n.find(s=>$(s.selector)===target)?.id,
          stamps:Array.from(target.querySelectorAll('[data-task].curation-file-stamp'),e=>e.dataset.task).join(''),
          geometry:r.top>=rect('.curation-stage').bottom && r.bottom<innerHeight && r.width>100 &&
            rect('.curation-dock').right<rect('#reader').left &&
            rect('.curation-task-map').left>rect('#reader').right && document.documentElement.scrollWidth<=innerWidth+1,
          clipped:!$('#s2-controls').hidden && rect('fieldset').bottom>rect('.s2-footer').top+1,
          disabled:document.querySelectorAll('.curation-stage-item:disabled').length,
          rail:$('.curation-stage-item[aria-current="step"]').dataset.stage,
          next:$('#curation-next').disabled,
          later:document.querySelectorAll('audio,video,.curation-transcript-window,.curation-player,.curation-evidence,.model-essay').length,
          bank:Array.from(document.querySelectorAll('.s2-bank .s2-row strong:last-child'),e=>e.textContent),
          notes:document.querySelectorAll('#page-3 textarea').length,
          strike:target.classList.contains('s2-notes-only'),
          leaked:n.filter(s=>s.field && s.order>n.find(k=>$(k.selector)===target).order)
            .filter(s=>$(s.selector).matches('.s2-notes-only') || $(s.selector).querySelector('.curation-file-stamp')).length
        };
      });
      assert.equal(view.page,'page-'+sources[i]);
      assert.equal(view.id,ids[i]);
      assert.equal(view.geometry,true,'Stage 2 geometry '+i);
      assert.equal(view.clipped,false,'Task controls not fully visible '+i);
      assert.equal(view.disabled,0);
      assert.equal(view.rail,'categorize');
      assert.equal(view.later+view.leaked,0);
      assert.equal(view.notes,6);
      assert.deepEqual(view.bank,['0 句','0 句','0 句']);
      if (i!==7) assert.equal(await selected(),groups[i]);
      assert.equal(view.stamps,i===13?'':groups[i]);
      assert.equal(view.strike,i===13);
      if (i!==13) assert.equal(view.next,false);
    }
    await p.goto(base+'?curation=1');
    const debug = 'EDMUND_2014_B1_CURATION_DEBUG';
    const original = await p.evaluate(k=>{
      const b = window[k];
      b.setSpotlight(false);
      document.querySelector('#curation-bookmark').click();
      const n = b.steps.length;
      for (let i=0;i<n;i++) b.next();
      return [n,b.targetAudit,b.getState().completedIds.length,b.getState().stageComplete];
    },debug);
    assert.deepEqual(original,[74,[],74,true]);
    await click('#curation-help');
    await p.fill('#curation-help-question','原有問題');
    await click('#curation-help-form button[type="submit"]');
    await click('#curation-help-close');
    await p.fill('[data-note="3-5"]','My own note');
    await p.waitForTimeout(240);
    const before = await get(key1);
    await click('#curation-next');
    assert.equal(await p.textContent('[data-stage="instruction"] .curation-stage-count'),'74/74');
    assert.equal(await p.isChecked('#curation-spotlight'),false);
    assert.equal(await p.isDisabled('#curation-prev'),true);
    for (let i=0;i<ids.length;i++) {
      await inspect(i);
      assert.equal(await count(),i);
      if ([0,7,13].includes(i)) { await p.reload(); await inspect(i); assert.equal(await count(),i); }
      if (i===4) {
        assert.equal(await marks('#page-8 h2:first-of-type'),'AB');
        assert.equal(await marks('#page-8 h2:nth-of-type(2)'),'C');
      }
      if (i===2) {
        await click('#curation-bookmark');
        await click('#s2-revision'); assert.equal(await p.isVisible('#s2-reminder'),true);
        await click('#s2-revision');
      }
      if (i===8) {
        assert.equal(await p.inputValue('[data-note="3-5"]'),'My own note');
        await p.fill('[data-note="3-5"]','');
        await p.waitForTimeout(240);
        await click('#curation-spotlight');
        assert.equal(await p.locator('.curation-mask:visible').count(),4);
        await screenshot('spotlight');
        await click('#curation-spotlight');
        assert.equal(await p.locator('.curation-mask:visible').count(),0);
      }
      if (shots.has(i) && i!==13) await screenshot(shots.get(i));
      await click('#curation-next');
    }
    assert.equal(await count(),14);
    assert.equal(await p.isDisabled('#curation-next'),false);
    assert.equal(await p.isVisible('#s2-done'),true);
    assert.equal(await p.isDisabled('[data-stage="podcast"]'),false);
    await screenshot(shots.get(13));
    await p.reload();
    await inspect(13);
    assert.equal(await count(),14);
    assert.equal(await p.inputValue('[data-note="3-5"]'),'');
    for (let i=12;i>=0;i--) {
      await click('#curation-prev');
      await inspect(i);
    }
    assert.equal(await count(),14);
    await p.selectOption('#curation-bookmark-jump',ids[2]);
    await at(2);
    await check('A'); await check('C');
    assert.equal(await selected(),'BC');
    assert.equal(await marks('#page-7 h2'),'BC');
    await click('#curation-prev');
    assert.equal(await marks('#page-7 h2'),'AB','rewind must restore only Stage 1 routes');
    await click('#curation-next');
    assert.equal(await selected(),'BC');
    await p.reload(); await at(2);
    assert.equal(await selected(),'BC');
    assert.deepEqual((await slot()).original[ids[2]],['A','B']);
    await check('pending'); assert.equal(await selected(),'pending');
    await check('A'); assert.equal(await selected(),'A');
    await check('B'); assert.equal(await selected(),'AB');
    await jump(4); await check('A'); assert.equal(await marks('#page-8 h2:nth-of-type(2)'),'AC');
    await jump(3); assert.equal(await marks('#page-8 h2:nth-of-type(2)'),'C');
    await jump(4); await click('#s2-default');
    await jump(11); await check('B'); await p.reload(); await at(11); assert.equal(await selected(),'B');
    await jump(10); assert.equal(await marks('#page-3 .notes-form-body h3:nth-of-type(4)'),'');
    await jump(11); await click('#s2-default'); await click('#s2-eddy');
    await click('#curation-help');
    await p.fill('.s2-dialog textarea','分類問題');
    await click('.s2-dialog header button');
    await click('[data-stage="instruction"]');
    assert.deepEqual(await get(key1),before);
    assert.equal(await p.inputValue('#curation-step-jump'),'stage-1-complete');
    assert.equal(await p.locator('.s2-focused, .s2-generated, .s2-notes-only').count(),0);
    await p.reload(); assert.equal(await p.inputValue('#curation-step-jump'),'stage-1-complete');
    await click('[data-stage="categorize"]'); await at(11);
    assert.equal(await p.isChecked('#s2-eddy'),true);
    await click('#curation-help');
    assert.equal(await p.inputValue('.s2-dialog textarea'),'分類問題');
    await click('.s2-dialog header button');
    await click('#s2-eddy');
    await click('#curation-close'); await click('#curation-toggle'); await at(11);
    await click('#s2-save'); await p.selectOption('.s2-dialog select','2');
    await at(0); assert.equal(await count(),0);
    await jump(13); await click('#curation-next'); await at(0); assert.equal(await count(),1);
    await click('#s2-save'); await p.selectOption('.s2-dialog select','1');
    await at(11); assert.equal(await count(),14);
    await click('#s2-save');
    const pendingFile = p.waitForEvent('download');
    await p.getByRole('button',{name:'匯出',exact:true}).click();
    const file = await pendingFile;
    const dump = JSON.parse(await readFile(await file.path(),'utf8'));
    assert.deepEqual(dump.state,await slot());
    await p.setInputFiles('.s2-dialog input[type=file]',{name:'wrong.json',mimeType:'application/json',
      buffer:Buffer.from(JSON.stringify({...dump,lessonId:'another-paper'}))});
    await p.locator('.s2-dialog [role=status]').filter({hasText:'未能匯入'}).waitFor();
    assert.deepEqual((await slot()),dump.state);
    await p.selectOption('.s2-dialog select','3');
    await click('#s2-save');
    await p.setInputFiles('.s2-dialog input[type=file]',await file.path());
    await p.locator('.s2-dialog').waitFor({state:'hidden'});
    await at(11); assert.equal(await count(),14);
    await click('#s2-save'); await p.selectOption('.s2-dialog select','1');
    await click('#s2-search'); await p.fill('.s2-dialog input[type="search"]','online today');
    await click('.s2-results button'); await at(4);
    await p.setViewportSize({width:1405,height:865});
    for(let i=0;i<14;i++){ await jump(i); await inspect(i); }
    await jump(2); await screenshot('reference-size');
    await p.setViewportSize({width:1280,height:800});
    for(let i=0;i<14;i++){ await jump(i); await inspect(i); }
    await p.setViewportSize(viewport);
    const restored = await get(key+':slot:1');
    restored.sequenceVersion = 0;
    restored.state = {currentStepId:ids[4],completed:[ids[0],'retired'],categories:{[ids[4]]:['A','C','X']}};
    await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key+':slot:1',restored]);
    await p.reload(); await at(4);
    assert.equal(await selected(),'AC'); assert.equal(await count(),1);
    await p.evaluate(k=>localStorage.setItem(k,'{'),key+':slot:1');
    await p.reload(); await at(0); assert.equal(await count(),0);
    assert.deepEqual(await get(key1),before);
    await p.goto(base+'../../paper3/native-facsimile.css');
    await p.evaluate(()=>localStorage.clear());
    await p.goto(base+'?curation=1&stage=2');
    await at(0);
    await jump(6); await p.reload(); await at(6);
    await click('[data-stage="instruction"]');
    assert.equal((await get(key1)).state.completedIds.length,0);
    await click('[data-stage="categorize"]'); await at(6);
    assert.deepEqual(errors,[]);
    console.log(engine+': PASS · 74 Stage 1 transitions, 14 forward / 13 back, 14 reference-width checks, reload, changes, re-entry, slots, migration, original notes and zero later answers');
  } finally { await browser.close(); }
}
if (preview) console.log(base+'?curation=1&stage=2');
else {
  try { for (const engine of (process.env.BROWSERS || 'chromium,firefox').split(',')) await run(engine); }
  finally { server.close(); }
}
