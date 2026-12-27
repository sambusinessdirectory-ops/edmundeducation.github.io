// Regressions across all five stages, using the original reader and production scripts.
'use strict';
const assert=require('node:assert/strict');
const url=new URL(process.argv[2]||'http://127.0.0.1:8878/paper3/2018-b1/');
(async()=>{
  const browser=await require('playwright')[process.env.B1_BROWSER||'chromium'].launch();
  try{
    const page=await browser.newPage({viewport:{width:1670,height:1020},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url.href,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#curation-launch');
    const values=await page.evaluate(()=>{
      const $=s=>document.querySelector(s),input=$('#page-3 textarea');
      function type(value){input.value=value;input.dispatchEvent(new Event('input'));input.dispatchEvent(new Event('blur'));}
      type('Native copy');$('[data-read="1"]').click();$('#curation-launch').click();
      B1.go(5,0);const lines=input.value.split('\n');
      $('[data-read="2"]').click();
      type(['My own observation',...lines.slice(1)].join('\n'));
      const after=input.value;
      type('My preface\n'+after);
      const more=input.value;
      B1.go(3,0);const rewind=input.value;
      $('#b1-files').click();$('[data-slot="1"]').click();
      const fresh=input.value,blank=document.querySelectorAll('[data-read]:checked').length;
      $('#b1-files').click();$('[data-slot="0"]').click();
      return {lines,after,more,rewind,fresh,blank};
    });
    assert.equal(values.lines.length,4);
    assert.equal(values.after,[...values.lines.slice(0,3),'My own observation','Native copy'].join('\n'));
    assert.equal(values.more,[...values.lines.slice(0,3),'My preface','My own observation','Native copy'].join('\n'));
    assert.equal(values.rewind,'My preface\nMy own observation\nNative copy');
    assert.equal(values.fresh,'');assert.equal(values.blank,0);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector('#b1-jump');
    assert.equal(await page.locator('[data-read]:checked').count(),2);
    assert.equal(await page.locator('#page-3 textarea').first().inputValue(),values.rewind);
    await page.click('#b1-close');
    assert.equal(await page.locator('#progress').textContent(),'1 / 13');
    assert.equal(await page.locator('#page-3 textarea').first().inputValue(),'Native copy');
    await page.goto(url.href+'?curation=1&step=2018-b1-listening-verify',{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#b1-jump');
    assert.equal(await page.evaluate(()=>B1.current().id),'2018-b1-listening-verify');
    await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#b1-jump');
    for(const [n,idx] of [[1,0],[1,34],[1,68],[2,0],[2,6],[2,11],[3,20],[3,167],[3,314],[4,0],[4,146],[4,294],[5,0],[5,89],[5,178]]){
      const id=await page.evaluate(([n,idx])=>B1.stages[n].steps[idx].id,[n,idx]);
      await page.locator('#b1-rail [data-stage="'+n+'"]').click();
      await page.selectOption('#b1-jump',id);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('#b1-jump');
      const state=await page.evaluate(()=>[B1.state.stage,B1.current().id,document.querySelector('#b1-jump').value,
        document.querySelector('#b1-lesson').innerText.length>8,document.querySelector('audio').paused]);
      assert.deepEqual(state,[n,id,id,true,true]);
    }
    const result=await page.evaluate(()=>{
      const $=s=>document.querySelector(s);
      const problems=[];
      const inspect=(n,start,end,direction)=>{
        const steps=B1.stages[n].steps;
        B1.go(n,start);
        for(let i=start;;i+=direction){
          const s=steps[i],bad=why=>problems.push([n,i,s.id,why]);
          if(B1.current().id!==s.id || $('#b1-jump').value!==s.id)bad('identity');
          if(n===1){
            for(const [k,u] of steps.entries()){
              if(u.mark&&u.target().querySelector('.b1-ink').classList.contains('b1-show')!==(k<=i))bad('ink');
            }
          }
          if(n===3){
            const target=B1.stages[3].source(s.record),row=target.closest('.b1s3-turn');
            const box=$('#b1s3-list').getBoundingClientRect(), line=target.getBoundingClientRect();
            if(row.hidden||!row.classList.contains('is-current')||!target.classList.contains('is-answer')||
                !s.target().classList.contains('b1-focus')||!line.width||line.bottom<box.top||line.top>box.bottom)bad('turn targeting');
            if($('#b1-lesson .b1-analysis')?.dataset.analysis!==s.record||$('#b1-lesson .b1-analysis .b1-zh')?.textContent!==B1.records[s.record].zh)bad('analysis');
            const tr=row.querySelector('.b1s3-zh');
            if(tr.textContent!==s.turn.records.map(r=>r.zh).join(''))bad('translation alignment');
            if((tr.offsetHeight>0)!==(direction<0))bad('language control');
          }
          if(i===end)break;
          $(direction<0?'#b1-prev':'#b1-next').click();
        }
      };
      inspect(2,11,0,-1);inspect(1,68,0,-1);
      inspect(3,20,314,1);
      $('#b1s3-lang').click();
      inspect(3,314,20,-1);
      inspect(4,294,0,-1);inspect(5,178,0,-1);
      return {count:problems.length,first:problems.slice(0,8)};
    });
    assert.deepEqual(result,{count:0,first:[]});assert.deepEqual(errors,[]);
    console.log('PASS · native and slot isolation, note edits, direct entry, 15 reloads, reverse navigation and all 295 review targets in English and Chinese');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
