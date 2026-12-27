/* 2018 B1. Independent DF transcription and route oracle.
 * Run with the normal static preview server and Playwright's Chromium.
 * Optional B1_URL points to the same lesson on a separately tested deployment. */
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const source = require('../../paper3/2018-b1/source-text.json');
const lines = p => source[p-1].text.trim().split('\n');
const folio = p => '2018-DSE-ENG LANG 3-B1-DF–' + p + '　' + p;
const sentences = text => text.split(/(?<=[.!?])\s+/);
const readings = {
  7: 79, 8: 45, 5: 78, 6: 31, 9: 33
};
const visualIds = [
  'p7-011','p7-075','p8-002','p5-005','p5-051','p5-052','p5-053','p5-054','p5-055','p5-056',
  'p6-002','p6-003','p6-004','p6-009','p6-030','p6-031','p9-003','p9-027','p9-040','p9-041'
];
const groupBoundaries = {
  5:'8-9 11-12 15-16 33-34 37-38 45-46 47-48 49-50 57-58 61-63 64-66 67-68 71-72 77-79',
  6:'21-22',
  7:'13-14 21-22 29-30 34-36 44-45 51-53 56-57 60-61 68-70 73-74 78-79 81-84',
  8:'9-10 11-13 23-24 33-34 35-38 40-41',
  9:'5-8 9-12 13-14 18-19 31-32 35-36 37-38 43-46'
};
function original(page) {
  const rows = lines(page);
  const out = [rows.shift()];
  if (page === 7) {
    out.push('Angel Fu', ...rows.shift().split(/\s+/));
    out.push(...rows.shift().split(/(?<=:)\s+|　/));
    out.push(...rows.shift().split(/\s(?=\d\d:\d\dPM)/));
    for (const row of rows) {
      const [speaker, message] = row.split(/(?<=:)/);
      out.push(speaker, ...sentences(message));
    }
  }
  if (page === 8) {
    out.push('File','Message','Junk','Delete','Reply','Reply All','Forward','Move','Mark Unread','Follow up');
    // Printed latest on top; read from first sender as instructed by Angel.
    assert.equal(rows.length,27);
    for (const i of [18,9,0])
      out.push(...rows.slice(i,i+6),...sentences(rows[i+6]),...rows.slice(i+7,i+9));
  }
  if (page === 5) {
    out.push(...rows.shift().split(/\s+/),rows.shift().split('　').pop(),'Go',rows.shift());
    out.push(...rows.shift().split('　│　'));
    const footer = rows.pop();
    for (const row of rows) {
      if (row.includes('Posted:')) out.push(...row.split(/ (?=\(creator\))|(?=Posted:)/));
      else out.push(...sentences(row));
    }
    out.push(footer.split(' Add reply')[0],'ADD REPLY','NEW TOPIC');
  }
  if (page === 6) {
    while (rows.length) {
      const line = rows.shift();
      out.push(line);
      if (/^\d\. /.test(line)) {
        const key = rows.splice(0,3).map(v => v.replace(' — ',' ').replace('’',"'"));
        out.push(...(line.startsWith('1.') ? key : key.reverse()));
      }
    }
  }
  if (page === 9) {
    assert.equal(rows.shift(),'Escape to Hong Kong IslandAngel, Tommy, Mabel, Alex');
    for (const row of rows) {
      const speaker = row.match(/^(Angel|Mabel|Tommy|Alex)/);
      if (speaker) out.push(speaker[0], ...sentences(row.slice(speaker[0].length)));
      else out.push(row);
    }
    out.push('Sources of materials used in this paper will be acknowledged in the booklet HKDSE Question Papers published by the Hong Kong Examinations and Assessment Authority at a later stage.');
  }
  out.push(folio(page));
  if (page === 5 || page === 7) out.push('Go on to the next page');
  return out;
}
const phaseEntries = {
  A:'p7-038 p7-054 p7-059 p7-061 p7-066 p8-010 p8-013 audio-070 audio-093 audio-080 audio-183 audio-187 audio-196',
  B:'p5-004 p5-024 p5-033 p5-048 p5-073 p5-079 p4-020 audio-221 audio-238',
  C:'p6-001 p6-006 p6-013 p6-015 p6-019 p6-022 p6-026 p6-028 p6-029 p9-019 p9-024 p9-036 p9-038'
};
// One-based independent register from docs/paper3/2018-b1-stage4.md.
const visits = [
  [206,64,'p5-079','p7-066'], [240,196,'p6-022','p5-062'], [263,249,'p9-019','p6-029'],
  [270,234,'p9-024','p6-015'], [282,186,'p9-036','p5-050'], [285,268,'p9-038','p9-022']
];
function independentOracle() {
  const route = ['intro'];
  for (const [p,phase] of [[7,'A'],[8,'A'],[5,'B'],[6,'C'],[9,'C']]) {
    let rows = Array.from({length:[0,0,0,0,0,81,31,88,43,46][p]}, (_,i)=>i+1);
    if (p===8) rows=[1,2,...rows.slice(26),...rows.slice(16,26),...rows.slice(2,16)];
    const limits = groupBoundaries[p].split(' ').map(str=>str.split('-').map(Number));
    for (const n of rows) {
      if (limits.some(([s,e])=>s<n && n<=e)) continue;
      const section = p===9 && n>=42 ? 'final' : phase;
      const id = k=>'p'+p+'-'+String(k).padStart(3,'0');
      if (p===7&&n===88 || p===5&&n===81) route.push(phase+':editorial');
      const end = limits.find(([s])=>s===n)?.[1] || n;
      route.push(section+':'+Array.from({length:end-n+1},(_,j)=>id(n+j)).join(','));
      const ui=({5:{2:7,3:1,4:3,80:2},7:{2:7},8:{1:10}})[p]?.[n]||0;
      for(let i=0;i<ui;i++) route.push(phase+':editorial');
      if(p===5 && n===11) route.push('revision:B-BA');
      if(p===5 && n===15) route.push('revision:BA-BAC');
      if(visits.some(([i])=>i===route.length)) route.push('visit','return');
    }
    if(p!==5&&p!==7) route.push((p===9?'final':phase)+':editorial');
    if(p===8) route.push(...'founders:1 year:1 members:1 published:3 debut:3 kungfu:3'.split(' ').map(v=>'A:'+v));
    if(p===5) route.push(...'debut:3 latest:4 setting:4 route:4 team:4 audience:5'.split(' ').map(v=>'B:'+v));
  }
  route.push('audit','finish');
  return route;
}
function event(s) {
  if(s.kind==='read') return s.phase+':'+(s.editorial?'editorial':s.records.join(','));
  if(s.kind==='podcast') return s.phase+':'+s.key+':'+s.field.split('-')[1];
  if(s.kind==='revision') return 'revision:'+s.from+'-'+s.to;
  return s.kind;
}

function validate(steps, records, expected=independentOracle()) {
  assert.deepEqual(expected,independentOracle(),'independent route oracle replaced');
  assert.deepEqual(steps.map(event),expected,'source order, boundaries or event schedule');
  assert.equal(new Set(steps.map(s=>s.id)).size, steps.length);
  const read = steps.filter(s=>s.kind==='read');
  assert.equal(read.length,266);
  assert.equal(read.flatMap(s=>s.records).length,289);
  assert.deepEqual(read.filter(s=>s.observation).map(s=>s.record),visualIds);
  for (const [p,total] of Object.entries(readings)) {
    const units = read.filter(s=>s.page===Number(p));
    assert.equal(units.length,total);
    assert.deepEqual(units.filter(s=>!s.observation).map(s=>s.quote),original(+p),'原文／第 '+p+' 頁');
  }
  for (const s of read) {
    assert.equal(s.type,s.editorial ? 6 : records[s.record].type,s.key);
    assert.equal(s.task, ['','A','B','C'][s.type] || '',s.key);
    if (!s.editorial) assert.ok(s.records.includes(s.record),s.key);
    for(const id of s.records) assert.equal(records[id].analysis.length,4);
  }
  for(const [i,j,origin,destination] of visits) {
    const from=steps[i-1], dest=steps[j-1], visit=steps[i], back=steps[i+1];
    assert.ok(j<i && from.records.includes(origin) && dest.records.includes(destination),origin);
    for(const s of [visit,back]) {
      assert.equal(s.origin,origin);
      assert.equal(s.destination,destination);
      assert.equal(s.bank.length,0);
    }
  }
  const seen = new Set();
  for (const step of steps) {
    for(const id of step.records||[]) seen.add(id);
    for(const item of step.bank) {
      assert.equal(item.task,step.task,item.id);
      assert.ok(['獨立寫入','合併寫入','只保留結論'].includes(records[item.id].decision),item.id);
      assert.ok(item.sources.includes(item.id));
      if(step.kind==='read') assert.ok(step.records.includes(item.id));
      for (const id of item.sources)
        assert.ok(records[id] && (!/^p[5-9]-/.test(id)||seen.has(id)), 'forward or unknown evidence '+id);
    }
  }
  for (const [task, list] of Object.entries(phaseEntries))
    assert.deepEqual(steps.flatMap(s=>s.bank).filter(f=>f.task===task).map(f=>f.id),list.split(' '));
  return true;
}

function counterfactuals(steps,records) {
  // Each failure must prevent a pass, even with a false terminal claim.
  const relocate = (s,src,dest)=>s.splice(dest,0,s.splice(src,1)[0]);
  const changes = [
    s=>relocate(s,219,1),
    s=>relocate(s,125,80),
    s=>{s[206].destination='p6-001';},
    s=>{s[152].to='BAC';s.splice(156,1);},
    s=>{s.find(v=>v.type===5).task='A';},
    s=>{s.find(v=>v.records?.includes('p7-044')).bank=[{id:'p7-044',task:'A',sources:['p7-044']}];},
    s=>{s[294].stageComplete=true;s[1].quote='A fabricated heading';},
    s=>relocate(s,219,50)
  ];
  changes.forEach((edit,index)=>{
    const bad=structuredClone(steps);
    edit(bad);
    assert.throws(()=>validate(bad,records,index===7?bad.map(event):undefined),assert.AssertionError);
  });
}

async function run() {
  const url = new URL(process.env.B1_URL||'http://127.0.0.1:8878/paper3/2018-b1/');
  url.searchParams.set('curation','1');
  url.searchParams.set('stage','4');
  const browser = await chromium.launch();
  try {
    const page=await browser.newPage({viewport:{width:1680,height:1040},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(url.origin+url.pathname))errors.push(r.status()+' '+r.url());});
    await page.goto(url.href);
    const [steps,records]=await page.evaluate(()=>[
      JSON.parse(JSON.stringify(B1.stages[4].steps)),
      Object.fromEntries(Object.entries(B1.records).map(([id,r])=>[id,
        {analysis:r.analysis.map(()=>true),decision:r.decision,type:r.type}]))
    ]);
    validate(steps,records);
    counterfactuals(steps,records);
    console.log('Stage 4 route, independent source inventory and 8 negative fixtures passed.');
    const next=page.locator('#b1-next');
    for (let i=0;i<steps.length;i++) {
      const error = await page.evaluate(i=>{
        const M=B1.stages[4], s=B1.current();
        if(B1.state.stage!==4 || B1.index(4)!==i) return 'wrong position '+s.id;
        if (s.id!==document.querySelector('#b1-jump').value) return 'jump';
        const target=s.target();
        if(!target || !target.isConnected || !target.classList.contains('b1-focus') ||
           target.getAttribute('aria-current')!=='true') return 'target';
        const rect=target.getBoundingClientRect();
        const rail=document.querySelector('#b1-rail'), dock=document.querySelector('#b1-dock');
        if(!rect.width || !rect.height || rect.top<rail.getBoundingClientRect().bottom-2 ||
          rect.bottom>innerHeight || rect.left<dock.getBoundingClientRect().right ||
          rect.right>document.querySelector('#b1-bank').getBoundingClientRect().left+1)
          return 'off screen '+JSON.stringify(rect);
        const body=document.querySelector('#b1-lesson');
        const reached = M.steps.slice(0,i).flatMap(v=>v.bank).map(f=>f.id).sort();
        const visible = [...document.querySelectorAll('#b1-entries [data-evidence]')].map(n=>n.dataset.evidence).sort();
        if (reached.join()!==visible.join()) return 'bank';
        if (document.querySelectorAll('#reader .b1s4-read').length!==M.steps.slice(0,i+1).filter(v=>v.kind==='read').length)
          return 'projected units';
        const stamp=document.querySelector('.b1s4-check');
        const stampText = stamp.hidden ? '' : stamp.textContent;
        if (stampText !== (i<152?'':i<156?'另可核對 A':'另可核對 A、C')) return 'revision '+stampText;
        if (s.kind==='read') {
          if (!s.observation && target.textContent!==s.quote) return 'wording';
          if (!target.closest('#page-'+s.page) || target.dataset.b1s4!==s.key ||
              !target.classList.contains('b1s4-read') || +target.dataset.b1s4Type!==s.type)
            return 'scope';
          if(!body.textContent.includes(s.quote) || !body.textContent.includes('主類型 '+s.type)) return 'dock';
          if (!body.textContent.includes(s.bank.length?'下一步收錄':'不另收錄')) return 'bank action';
          if (s.editorial && !body.textContent.includes(s.editorial)) return 'editorial';
          for(const id of s.records) {
            const card=body.querySelector('[data-analysis="'+id+'"]'), r=B1.records[id];
            if (M.source(id)!==target || !card || ![r.zh,r.decision,r.typeLabel,...r.prompts,...r.analysis].every(str=>
              card.textContent.includes(str.replace(/\*([^*]+)\*/g,'$1')))) return 'analysis '+id;
          }
          if(s.type===6 && getComputedStyle(target).backgroundImage==='none') return 'missing strike';
        }
        if(s.kind==='podcast') {
          if(target!==B1.stages[3].note(s.key) || !target.textContent.trim())return 'wrong note';
          if([...document.querySelectorAll('audio')].some(a=>!a.paused||a.currentTime>0))return 'unexpected replay';
        }
        if(s.kind==='visit' && target!==M.source(s.destination)) return 'comparison';
        if(s.kind==='return' && target!==M.source(s.origin)) return 'return';
        if(document.querySelector('#b1-mask').hidden===false)return 'spotlight';
        return '';
      },i);
      assert.equal(error,'', 'step '+(i+1)+' '+steps[i].id+': '+error);
      await next.click();
    }
    assert.equal(await page.evaluate(()=>B1.state.stage),5);
    assert.equal(await page.evaluate(()=>B1.stages[4].steps.filter(s=>B1.state.complete.includes(s.id)).length),steps.length);

    const missing=await page.evaluate(()=>{
      const m=B1.stages[5];
      return B1.stages[4].steps.flatMap(s=>s.bank).filter(f=>!m.used(m.steps.length-1,f.task).includes(f.id));
    });
    assert.deepEqual(missing,[],'final essay primary citations');
    await page.locator('#b1-prev').click();
    assert.equal(await page.evaluate(()=>B1.index(4)),294);
    const noPreview = await page.evaluate(()=>{
      const bad=[];
      for(const el of document.querySelectorAll('#b1-entries [data-evidence]')){
        el.click();
        const panel=document.querySelector('#b1-preview');
        if(panel.hidden || !panel.querySelector('.b1-navy') ||
          !panel.querySelector('[data-analysis="'+el.dataset.evidence+'"]'))bad.push(el.dataset.evidence);
        B1.dismiss();
      }
      return bad;
    });
    assert.deepEqual(noPreview,[]);
    await page.locator('#b1-jump').selectOption(steps[156].id);
    await page.locator('#b1-light').check();
    await page.locator('#b1-star').click();
    const saved=await page.evaluate(()=>{
      const input=document.querySelector('#reader textarea[data-note]:not([data-note^="3-"])');
      input.value='2018 B1 stage 4 state test';
      input.dispatchEvent(new Event('input',{bubbles:true}));
      B1.save();
      return input.dataset.note;
    });
    await page.reload();
    assert.deepEqual(await page.evaluate(saved=>[
      B1.state.stage,B1.index(4),B1.state.bookmarks.includes(B1.current().id),
      document.querySelector('[data-note="'+saved+'"]').value,!document.querySelector('#b1-mask').hidden,
      document.querySelector('.b1s4-check').textContent],saved),
      [4,156,true,'2018 B1 stage 4 state test',true,'另可核對 A、C']);
    await page.locator('#b1-prev').click();
    assert.equal(await page.locator('.b1s4-check').textContent(),'另可核對 A');
    await page.locator('#b1-jump').selectOption(steps[151].id);
    assert.equal(await page.locator('.b1s4-check').isVisible(),false);
    await page.locator('#b1-jump').selectOption(steps[51].id);
    assert.equal(await page.locator('.b1s4-old').count(),0);
    await next.click();
    assert.equal(await page.locator('.b1s4-old').count(),2);
    await page.locator('#b1-jump').selectOption(steps[0].id);
    assert.equal(await page.locator('.b1s4-read').count(),0);
    assert.equal(await page.locator('#b1-entries [data-evidence]').count(),0);
    await page.locator('#b1-marks').selectOption(steps[156].id);
    assert.equal(await page.evaluate(()=>B1.index(4)),156);
    await page.locator('#b1-bank [data-filter-task="B"]').click();
    for(const [origin] of visits) {
      await page.locator('#b1-jump').selectOption(steps[origin-1].id);
      const before=await page.evaluate(()=>{
        const rect=B1.current().target().getBoundingClientRect();
        scrollBy({top:rect.bottom<innerHeight-70?-45:45,behavior:'instant'});
        return scrollY;
      });
      await next.click();
      await next.click();
      const [y,filtered,lit]=await page.evaluate(()=>[scrollY,
        document.querySelector('#b1-bank [data-filter-task="B"]').getAttribute('aria-pressed'),
        !document.querySelector('#b1-mask').hidden]);
      assert.ok(Math.abs(y-before)<2,'scroll changed at comparison '+origin);
      assert.equal(filtered,'true');
      assert.equal(lit,true);
    }
    await page.locator('#b1-light').uncheck();
    for (const [width,height] of [[2380,1430],[1280,800],[390,844]]) {
      await page.setViewportSize({width,height});
      const offscreen=await page.evaluate(()=>{
        const misses=[];
        for(const i of [0,52,63,91,107,125,154,188,206,207,217,231,239,264,288,294]) {
          B1.go(4,i);
          const rect=B1.current().target().getBoundingClientRect();
          const rail=document.querySelector('#b1-rail').getBoundingClientRect();
          const dock=document.querySelector('#b1-dock').getBoundingClientRect();
          const bank=document.querySelector('#b1-bank').getBoundingClientRect();
          if(rect.top<rail.bottom-1 || rect.bottom>(innerWidth<=1000?dock.top:innerHeight)+1 ||
             rect.left<(innerWidth<=1000?0:dock.right)-1 || rect.right>(bank.width?bank.left:innerWidth)+1 ||
             document.documentElement.scrollWidth>innerWidth+1) misses.push(i+1);
        }
        return misses;
      });
      assert.deepEqual(offscreen,[],'target bounds at '+width);
    }
    assert.deepEqual(errors,[]);
    console.log('Stage 4 walkthrough passed. 295 Next steps, 266 reading units, 289 original cards, 12 note reviews, 35 bank previews, six comparisons and returns. Restore, rewind, bookmark, spotlight, drafts and prior completion checked.');
  } finally {
    await browser.close();
  }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
