/* Exercise the student-facing reader, shared navigation, Stages 1 and 2 and
   cross-stage carryover. Pass the published 2018-b1 URL as the first argument. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium,firefox,webkit}=require('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:8878/paper3/2018-b1/');
const name=process.env.B1_BROWSER||'chromium';
(async()=>{
  const browser=await ({chromium,firefox,webkit})[name].launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1660,height:950},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('response',r=>{if(r.url().includes('/paper3/2018-b1/')&&r.status()>=400)errors.push(r.status()+' '+r.url());});
    page.setDefaultTimeout(25000);
    const q=s=>page.locator(s);
    const stage=n=>q('[data-stage="'+n+'"]').click();
    const step=()=>page.evaluate(()=>B1.current().id);
    const pick=id=>q('#b1-jump').selectOption(id);
    const count=s=>q(s).count();
    const selected=()=>page.evaluate(()=>B1.state.stage);
    const next=()=>q('#b1-next').click();
    const before=()=>q('#b1-prev').click();
    const native='[data-note="10-1"]';
    await page.goto(url.href,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.B1?.current);
    assert.equal(await count('#reader .paper-page'),13);
    assert.equal(await count('#reader .b1-show'),0);
    assert.equal(await count('#page-3 textarea'),5);
    assert.equal(await q('#b1-shell').isVisible(),false);
    await q(native).fill('original');
    await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await q('#curation-launch').click();
    assert.equal(await step(),'situation-writer');
    assert.equal(await q('#b1-prev').isDisabled(),true);
    const sizes=await page.evaluate(()=>{
      const steps=Object.values(B1.stages).flatMap(m=>m.steps);
      if(steps.length!==new Set(steps.map(s=>s.id)).size||steps.some(s=>!s.id||!s.title||/^\d+$/.test(s.id)))throw Error('step identity');
      if(Object.values(B1.records).some(r=>r.analysis.length!==4||r.prompts.length!==4))throw Error('record loss');
      return [Object.keys(B1.records).length,...[1,2,3,4,5].map(i=>B1.stages[i].steps.length)];
    });
    assert.equal(sizes[0],773);assert.equal(sizes[1],69);assert.equal(sizes[2],12);
    assert.equal(await count('#page-4 .b1-show'),0);
    await q('#b1-star').click();
    await q('#b1-help').click();
    assert.equal(await q('#b1-dialog').isVisible(),true);
    await q('#b1-find').click();
    await q('#b1-light').check();
    assert.equal(await q('#b1-mask').isVisible(),true);
    await q('#b1-light').uncheck();
    assert.equal(await q('#b1-mask').isVisible(),false);
    await q('#b1-chinese').uncheck();
    assert.equal(await page.evaluate(()=>document.body.classList.contains('hide-zh')),true);
    await q('#b1-chinese').check();
    await q('#b1-next').press('Enter');await before();
    assert.equal(await step(),'situation-writer');
    const checks=await page.evaluate(()=>{
      const issues=[];let pointerY;
      for(let n=1;n<=2;n++){
        const steps=B1.stages[n].steps;
        for(const [i,s] of steps.entries()){
          const el=s.target(),r=el.getBoundingClientRect();
          const issue=x=>issues.push(s.id+' '+x);
          if(B1.current()!==s||document.querySelector('#b1-jump').value!==s.id)issue('position');
          if(!el.classList.contains('b1-focus')||!r.width||r.bottom<92||r.top>innerHeight)issue('focus');
          if(n===1){
            const route=document.querySelector('#b1-route');
            const clue=s.kind==='return'||s.kind==='visit'||steps[i+1]?.kind==='visit';
            if(clue===route.hidden||clue&&route.classList.contains('b1-faded')!==(s.kind==='return'))issue('route arrow');
            for(const [j,u] of steps.entries()){
              if(!u.mark)continue;
              if(u.target().querySelector('.b1-ink').classList.contains('b1-show')!==(j<=i))issue(u.id+' ink');
            }
            if(steps[i+1]?.kind==='visit')pointerY=r.top;
            if(s.kind==='return'&&Math.abs(pointerY-r.top)>1)issue('scroll return '+pointerY+' → '+r.top);
            if(s.kind==='visit'&&(s.target().closest('.paper-page').id!=='page-'+s.page||steps[i+1].kind!=='return'))issue('route');
            if(!s.kind&&document.querySelectorAll('#b1-lesson .b1-analysis h3').length!==4)issue('explanation');
          }
          if(n===2){
            if(!el.nextElementSibling?.classList.contains('b1-page-stamp')||el.nextElementSibling.hidden)issue('page badge');
            if(!s.guess&&!getComputedStyle(el).textDecorationLine.includes('line-through'))issue('excluded');
            if(s.key==='company')document.querySelector('[data-classify="A"]').click();
          }
          if(n===1&&i===steps.length-1){
            const letter=document.querySelector('#page-4');
            const marked=[...letter.querySelectorAll('.b1-show')].map(x=>x.textContent).join(' ');
            if(marked.length>letter.querySelector('.email-content').textContent.length*.8||
                /Could you|following three/.test(marked))issue('whole-letter highlight');
            if(letter.querySelectorAll('[data-point]').length!==7||letter.querySelectorAll('.b1-round:not([hidden])').length!==3)issue('numbered prompts');
          }
          document.getElementById('b1-next').click();
        }
      }
      return issues;
    });
    assert.deepEqual(checks,[]);
    assert.equal(await selected(),3);
    assert.equal(await count('#b1-rail .b1-complete'),2);
    assert.equal(await count('#b1-bank [data-evidence]'),0);
    await stage(2);await pick('classify-company');
    assert.equal(await count('#b1-lesson [data-classify]:checked'),0);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector('#b1-jump');
    assert.equal(await step(),'classify-company');
    assert.equal(await count('#b1-lesson [data-classify]:checked'),0);
    await q('#b1-marks').selectOption('situation-writer');
    assert.equal(await count('#page-4 .b1-show'),0);
    await pick('boss-conference');
    const y=await page.evaluate(()=>scrollY);
    await next();await before();await next();await before();
    assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<=1,'Next/Previous drift');
    await stage(5);
    assert.equal(await count('#b1-bank [data-evidence]'),35);
    assert.equal(await count('#reader .b1-page-stamp:not([hidden])'),12);
    assert.equal(await count('#reader [data-note-key]'),await page.evaluate(()=>B1.listening.cues.filter(c=>c.note).length));
    assert.equal(await page.evaluate(()=>B1.state.data[3].heard.length),0);
    await q(native).fill('draft');
    await stage(3);assert.equal(await count('#reader [data-note-key]'),0);
    assert.equal(await q('#b1-next').isDisabled(),true);
    await stage(4);assert.equal(await count('#b1-bank [data-evidence]'),0);
    await stage(5);
    await q('#b1-help').click();await q('#b1-catalogue').click();
    const catalogue=await page.evaluate(()=>{
      let count=0;const volume=document.getElementById('b1-volume');
      for(const option of volume.options){volume.value=option.value;volume.onchange();count+=document.getElementById('b1-entry').length;}
      return count;
    });
    assert.equal(catalogue,773);await q('#b1-cancel').click();
    const source=await page.evaluate(()=>B1.stages[5].steps.find(s=>s.type==='source'&&s.record.startsWith('p7-')).id);
    await pick(source);
    assert.ok(await count('#reader .b1-used-ink'));
    assert.ok(await count('#b1-preview .b1-navy'));
    await next();assert.equal(await q('#b1-preview').isVisible(),false);
    await before();await before();assert.equal(await count('#reader .b1-used-ink'),0);
    await q('#b1-files').click();
    const pending=page.waitForEvent('download');
    await q('#b1-export').click();
    const file=await (await pending).path();
    const pack=JSON.parse(await fs.readFile(file,'utf8'));
    assert.equal(pack.state.fields['10-1'],'draft');
    await q('[data-slot="1"]').click();
    assert.equal(await selected(),1);
    assert.equal(await q(native).inputValue(),'');
    await q('#b1-files').click();
    const wrong={paper:'2018-b1',state:{...pack.state,version:-1}};
    await q('#b1-import').setInputFiles({name:'wrong.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(wrong))});
    await page.waitForFunction(()=>document.querySelector('#b1-result')?.textContent.includes('無法匯入'));
    await q('#b1-import').setInputFiles(file);
    await page.waitForFunction(()=>!document.querySelector('#b1-dialog').open);
    assert.equal(await selected(),5);
    assert.equal(await q(native).inputValue(),'draft');
    await q('#b1-close').click();
    assert.equal(await q(native).inputValue(),'original');
    assert.equal(await count('.b1-used-ink'),0);
    await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await q('#curation-launch').click();
    assert.equal(await selected(),5);
    assert.equal(await q(native).inputValue(),'draft');
    assert.equal(await count('audio'),1);
    for(const width of [2260,1660,1370,1150,860,390]){
      await page.setViewportSize({width,height:900});
      for(const n of [1,2,3,4,5]){
        await stage(n);
        const layout=await page.evaluate(()=>{
          const rail=document.querySelector('#b1-rail'), reader=document.querySelector('#reader');
          const sheet=document.querySelector('#page-4');
          return [rail.offsetWidth<=innerWidth,document.documentElement.scrollWidth<=innerWidth+1,
            innerWidth<1370||sheet.offsetWidth>=Math.min(1120,reader.offsetWidth-5),
            !document.querySelector('#b1-dock').innerText.match(/STEP ID|語域與準確度提醒/)];
        });
        assert.ok(layout.every(Boolean),name+' layout '+n+' × '+width+' '+layout);
      }
    }
    assert.deepEqual(errors,[]);
    console.log(name,url.href,sizes,'PASS · native, navigation, progressive ink, return, prior stages, notes, drafts, evidence, save slots and six widths');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
