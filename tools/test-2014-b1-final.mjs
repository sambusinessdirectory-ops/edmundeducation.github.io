// npm Playwright or NODE_PATH to a Playwright installation. No login or remote submissions.
import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {serve} from './serve-2014-b1.mjs';

const require=createRequire(import.meta.url);
const server=process.env.BASE_URL?null:await serve(0);
const url=process.env.BASE_URL||'http://127.0.0.1:'+server.address().port+'/paper3/2014-b1/';
const dir=process.env.SCREENSHOT_DIR||'docs/paper3/screenshots/2014-b1-final';
await mkdir(dir,{recursive:true});
const browser=await require('playwright')[process.env.BROWSER||'chromium'].launch({headless:true});
const p=await browser.newPage({viewport:{width:1800,height:1080},reducedMotion:'reduce'});
const errors=[];
p.on('pageerror',e=>errors.push(e.stack.slice(0,330)));
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180));});
p.setDefaultTimeout(4500);
const click=s=>p.locator(s).click();
const next='#curation-next',prev='#curation-prev',picker='#curation-step-jump';
const jump=i=>p.selectOption(picker,{index:i});
const key='edmund-paper3-2014-b1-reading:slot:1';
const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const step=()=>p.locator('.curation-dock').getAttribute('data-step');
const shot=async name=>{
  if(process.env.NO_SHOTS)return;
  await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:dir+'/'+name+'.png',animations:'disabled'});
};
const enter=async n=>{
  await p.goto(url+'?curation=1&stage='+n);
  await p.waitForSelector('.curation-stage-item.active');
  assert.deepEqual(errors,[]);
};
async function start(){
  if(!process.env.FROM_START)return enter(4);
  await enter(1);
  await p.evaluate(()=>{
    const lesson=window.EDMUND_2014_B1_CURATION_DEBUG;
    for(let i=0;i<74;i++)lesson.next();
    if(!lesson.getState().stageComplete)throw Error('Instruction incomplete');
    for(let i=0;i<16;i++)document.querySelector('#curation-next').click();
  });
  await p.waitForSelector('#s3-play');
  for(let i=1;i<=21;i++){
    await click(i===1?'#s3-play':next);
    await p.waitForFunction(()=>!document.querySelector('audio').paused,null,{timeout:15000});
    await p.locator('audio').evaluate(a=>a.playbackRate=8);
    await p.waitForFunction(i=>{
      const s=JSON.parse(localStorage.getItem('edmund-paper3-2014-b1-podcast:v7:slot:1'));
      return s?.completedThrough===i && s.done && document.querySelector('audio').paused;
    },i,{timeout:30000});
  }
  await p.getByText('進入逐句取證 →',{exact:true}).click();
  console.log('Completed 74 instructions, 14 category steps and 21 recording intervals.');
}
async function restore(){
  const v=await state(),id=await step();
  await p.reload();
  await p.waitForSelector('.curation-dock[data-step]');
  assert.equal(await step(),id);
  const r=await state();
  for(const k of ['completed','bookmarks','evidence','used','stamps','detour','cursor','source','spotlight','questions'])
    assert.deepEqual(r[k],v[k],'Restore '+id+' '+k);
}
async function walk(stage,reverse=false){
  const writing=stage==='writing',n=writing?219:276;
  const shots=writing?[0,1,4,57,58,72,86,99,111,137,138,152,181,205,218]:[0,9,24,44,60,61,62,73,90,93,94,107,111,125,130,144,160,165,191,218,234,235,250,257,264,275];
  const reload=writing?[0,99,109,218]:[0,61,125,138,275];
  const trace=[];
  for(let j=0;j<n;j++){
    const i=reverse?n-j-1:j;
    if(j)await p.evaluate(s=>document.querySelector(s).click(),reverse?prev:next);
    await p.evaluate(({stage,i,key})=>{
      const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
      const facts=window.EDMUND_2014_B1_FACTS, models=window.EDMUND_2014_B1_MODELS;
      const plan=window.buildB1ReadingPlan({facts,models,routes:window.EDMUND_2014_B1_ROUTES,podcast:window.EDMUND_2014_B1_PODCAST});
      const s=plan[stage][i],actual=$('.curation-dock').dataset.step;
      const is=(ok,msg)=>{if(!ok)throw Error(s.id+' vs '+actual+' · '+msg);};
      const st=JSON.parse(localStorage.getItem(key));
      is(actual===s.id && $('#curation-step-jump').value===s.id && st.cursor[stage]===s.id,'cursor');
      is($('.curation-stage-item.active').dataset.stage===stage,'rail');
      is($('#curation-step-count').textContent.startsWith((i+1)+' / '+plan[stage].length+' '),'count');
      const current=$('.b1-focus');
      is(current?.getClientRects().length,'hidden target');
      const r=current.getBoundingClientRect();
      is(r.bottom>$('.curation-stage').getBoundingClientRect().bottom && r.top<innerHeight,'outside viewport '+r.top);
      is(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+document.documentElement.scrollWidth);
      const popup=$('.b1-preview');
      is(popup.hidden===(s.kind!=='check'),'source visibility');
      if(stage==='data'){
        is(!$('.b1-models:not([hidden])'),'model leak');
        const done=plan.data.slice(0,i+1).filter(x=>x.kind==='fact').map(x=>x.ref);
        const shown=$$('.b1-reached').flatMap(e=>e.dataset.fact.split(/\s+/));
        is(shown.every(x=>done.includes(x))&&done.every(x=>shown.includes(x)),'future or missing ink');
        const expected=plan.visibleBank(i);
        const rows=$$('.b1-point').map(el=>el.dataset.pointId);
        is(new Set(rows).size===expected.length&&rows.length===expected.length&&expected.every(x=>rows.includes(x.id)),'bank');
        if(s.ref)is(current.matches('[data-fact~="'+s.ref+'"]'),'wrong fact');
        if(s.kind==='fact'){
          const f=plan.factMap.get(s.ref);
          const parts=$$('.curation-dock [data-analysis]');
          is(parts.length===4&&parts.every((el,n)=>el.textContent.includes(f.analysis[n].replace(/\*([^*\n]+)\*/g,'$1'))),'analysis');
          is(current.dataset.ink===String(f.type),'type');
          is(current.closest('.paper-page').id==='page-'+f.page,'page');
        }
        if(s.kind==='note')is(current.dataset.note===s.note.field,'wrong note');
        for(const stamp of st.stamps)for(const c of plan.stamps.filter(c=>c.source===stamp.source))
          is(stamp.confirmed.includes(c.task)===(i>=c.index),'stamp '+stamp.source);
      }else{
        is(current.dataset.unit===s.unit.id&&current.textContent===s.unit.text,'model');
        const units=$$('.b1-essay:not([hidden]) .b1-unit');
        is(units.length===models.filter(m=>m.task===s.task).length && units.every(el=>el.getClientRects().length&&getComputedStyle(el).opacity==='1'),'incomplete essay');
        is($('#curation-explanation').textContent.includes(s.unit.formula),'formula');
        is(st.reached.length===262 && st.evidence.length===33,'carry');
        is(!$('.b1-bank-group:not([data-task="'+s.task+'"])'),'task filter');
        if(s.kind==='check'){
          const target=$('.b1-preview-focus');
          is(popup.dataset.ref===s.ref&&target?.getClientRects().length,'source target');
          is(target.getBoundingClientRect().bottom>$('.b1-preview-body').getBoundingClientRect().top && target.getBoundingClientRect().top<popup.getBoundingClientRect().bottom,'offscreen source');
          is(st.used.includes(s.task+'|'+s.ref),'missing used flag');
        }
        if(s.kind==='resume')is(plan.writing[i-1].unit===s.unit,'wrong return');
      }
    },{stage,i,key});
    if(!reverse && reload.includes(i))await restore();
    if(!reverse && shots.includes(i))await shot(stage+'-'+String(i+1).padStart(3,'0'));
    trace.push(await step());
    if(errors.length)throw Error(errors[0]);
  }
  assert.equal(new Set(trace).size,n);
  console.log(stage,reverse?'reverse':'forward',n,'OK');
}
try{
  await start();
  assert.deepEqual((await p.locator('.curation-stage-count').allTextContents()).slice(0,3),['74/74','14/14','21/21']);
  await walk('data');
  await click(next);
  assert.equal((await state()).completed.length,276);
  await click(next);
  await walk('writing');
  await click(next);
  assert.equal((await state()).completed.length,495);
  await restore();
  await shot('complete');
  await walk('writing',true);
  await click(prev);
  await walk('data',true);
  await p.keyboard.press('ArrowRight');
  assert.equal(await step(),'2014-data-D7-02');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await step(),'2014-data-D7-01');
  for(const chapter of ['data','writing']){
    await click('[data-stage="'+chapter+'"]');
    await jump(chapter==='data'?141:77);
    const origin=await step();
    await click('#curation-bookmark');
    await click('#curation-spotlight');
    assert.equal(await p.locator('.curation-mask:not([hidden])').count(),4);
    await shot(chapter+'-spotlight');
    await click('#curation-spotlight');
    await click('#toggle-zh');await click('#toggle-zh');
    await click('[data-filter-task="all"]');
    assert.equal(await p.locator('.b1-point').count(),(await state()).evidence.length);
    for(const task of ['A','B','C']){
      await click('[data-filter-task="'+task+'"]');
      assert.equal(await p.locator('.b1-bank-group[data-task="'+task+'"]').count(),1);
    }
    await click('[data-filter-task="A"]');
    await p.locator('.b1-point-text').first().click();
    await restore();
    await shot(chapter+'-bank');
    await click(next);
    assert.equal(await step(),origin);
    assert.equal(await p.locator('.b1-preview').isVisible(),false);
    await jump(0);
    await p.selectOption('#curation-bookmark-jump',origin);
    assert.equal(await step(),origin);
    await click('#curation-help');
    await p.getByLabel('問題草稿').fill('測試');
    await p.keyboard.press('Escape');
    await restore();
    assert.equal((await state()).questions[origin],'測試');
    await click('[data-stage="instruction"]');
    assert.equal(await p.locator('.b1-reached,.b1-used,.b1-focus,.b1-preview').count(),0);
    await click('[data-stage="categorize"]');
    await click('[data-stage="podcast"]');
    await click('[data-stage="'+chapter+'"]');
    assert.equal(await step(),origin);
  }
  await p.getByText('我的答案',{exact:true}).click();
  await p.locator('[data-note="12-task6"]').fill('Personal answer');
  await p.waitForTimeout(300);
  await shot('personal-answer');
  if(server){
    await click('#b1-transfer-open');
    await p.waitForSelector('#b1-transfer input');
    assert.equal(await p.locator('#b1-transfer').count(),1);
    await shot('transfer-preview');
    await p.getByRole('button',{name:'返回原卷',exact:true}).click();
    assert.equal(await p.locator('[data-note="12-task6"]').inputValue(),'Personal answer');
  }
  await p.getByText('返回範文',{exact:true}).click();
  await restore();
  assert.equal(await p.locator('[data-note="12-task6"]').inputValue(),'Personal answer');
  for(const width of [1440,1280,1024,390]){
    await p.setViewportSize({width,height:900});
    for(const chapter of ['data','writing']){
      await click('[data-stage="'+chapter+'"]');
      await jump(1);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'layout '+width+' '+chapter);
      if(width<1200){
        await click('#b1-bank-open');
        assert.ok(await p.locator('.b1-bank').isVisible());
        await click('#b1-bank-close');
      }
      await shot(chapter+'-width-'+width);
    }
  }
  await p.evaluate(()=>sessionStorage.setItem('seed-bad','yes'));
  // Seed the new document after the outgoing page has saved its legitimate cursor.
  await p.addInitScript(k=>{
    if(sessionStorage.getItem('seed-bad')){
      sessionStorage.removeItem('seed-bad');
      localStorage.setItem(k,'{');
    }
  },key);
  await p.reload();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'{');
  assert.match(await p.textContent('#s2-status'),/保留/);
  await p.evaluate(k=>localStorage.removeItem(k),key);
  await p.addInitScript(()=>{const save=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
    if(k.includes('b1-reading'))throw new DOMException('unavailable','QuotaExceededError');
    save.call(this,k,v);
  };});
  await p.reload();
  await jump(1);
  assert.match(await p.textContent('#s2-status'),/未能儲存/);
  assert.deepEqual(errors,[]);
  console.log('PASS · full route, reload, filters, bookmarks, keyboard, re-entry, answer isolation, layout, storage');
}finally{
  if(errors.length)console.error(errors.slice(0,2));
  await browser.close();server?.close();
}
