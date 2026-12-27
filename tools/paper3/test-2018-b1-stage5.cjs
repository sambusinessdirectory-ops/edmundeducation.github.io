/* Usage: node tools/paper3/test-2018-b1-stage5.cjs [URL] [proof-directory]
   Set B1_BROWSER=firefox or webkit to repeat with a different rendering engine. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const {createHash}=require('node:crypto');
const browserName=process.env.B1_BROWSER||'chromium';
const engine=require('playwright')[browserName];
const url=new URL(process.argv[2]||'http://127.0.0.1:8878/paper3/2018-b1/');
url.searchParams.set('curation','1');
url.searchParams.set('stage','5');
url.searchParams.delete('step');
const proof=process.argv[3];
const digest=s=>createHash('sha256').update(s.replace(/\s+/g,' ').trim()).digest('hex');
// Supplied 2018 B1 models v1.0, independently normalized from the Markdown.
// Exclude the explanatory legend, Markdown decoration, and the table column header "Entry".
// Include every printed form question, checkbox, heading, subject, closing and signature.
const expectedModels=[
  "522d508ac925389e79e6c0891126ec5bf8c34cf15097d781984dc82003e501d5",
  "233848a80c7ece2c2c478d6b8264ffc22da11d5e20425e95613d8822f57105e1",
  "97ec84cf484fb516bc1a0b249c8817e4933523c1b244cb07c1d401bb89ec1a53"
];
const expectedFields=[
  '10-1','10-2','10-3','10-4','10-demo-yes','10-demo-no','10-6','10-7','10-company',
  '10-games','11-subject','11-email','12-email-cont','12-report','13-report-cont'
];
const expectedBank={
  A:'p7-038 p7-054 p7-059 p7-061 p7-066 p8-010 p8-013 audio-070 audio-093 audio-080 audio-183 audio-187 audio-196',
  B:'p5-004 p5-024 p5-033 p5-048 p5-073 p5-079 p4-020 audio-221 audio-238',
  C:'p6-001 p6-006 p6-013 p6-015 p6-019 p6-022 p6-026 p6-028 p6-029 p9-019 p9-024 p9-036 p9-038'
};
async function main(){
  const browser=await engine.launch({headless:true});
  try {
    const page=await browser.newPage({viewport:{width:1760,height:1080},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.location().url+" "+m.text());});
    const query=s=>page.locator(s);
    const current=()=>page.evaluate(()=>B1.current().id);
    const latest=()=>page.evaluate(()=>scrollY);
    const button=s=>query(s).click();
    const visible=()=>query('#b1-preview').isVisible();
    const jump=key=>query('#b1-jump').selectOption({value:'2018-b1-writing-'+key});
    const field=key=>query('[data-note="'+key+'"]');
    const read=()=>page.evaluate(()=>Array.from(document.querySelectorAll('[data-kind="qab"] [data-note]'),el=>
      el.type==='radio'?el.checked:el.value));
    const marked=async task=>query('.b1-group[data-task="'+task+'"] [data-evidence]:has(s)').evaluateAll(
      items=>items.map(n=>n.dataset.evidence).sort());
    const snap=async name=>{
      if(!proof)return;
      fs.mkdirSync(proof,{recursive:true});
      await page.screenshot({path:path.join(proof,browserName+'-'+name+'.png')});
    };
    await page.goto(url.href,{waitUntil:'load'});
    await query('#b1-lesson .b1s5-origins').waitFor();
    assert.equal(await current(),'2018-b1-writing-a-draft-application');
    const init=await page.evaluate(()=>{
      const {steps}=B1.stages[5];
      const models=Array.from(document.querySelectorAll('#reader .b1s5-sheet'));
      return {
        ids:steps.map(s=>s.id),
        pages:models.map(n=>n.closest('.paper-page').id),
        follow:models.map(n=>n.previousElementSibling.className),
        texts:models.map(n=>n.querySelector('.b1s5-copy').innerText),
        fields:[...document.querySelectorAll('[data-kind="qab"] [data-note]')].map(n=>n.dataset.note),
        targets:steps.filter(s=>!s.target?.()?.isConnected).map(s=>s.id),
        book:steps.flatMap(s=>s.records||[]).sort(),
        origin:Object.keys(B1.records).filter(id=>id.startsWith('q')).sort(),
        roman:steps.filter(s=>s.type==='source').flatMap(s=>s.ref.ids).filter(id=>!B1.records[id]),
        bank:Object.fromEntries([...'ABC'].map(task=>[task,
          [...new Set(B1.stages[4].steps.flatMap(s=>s.bank||[]).filter(b=>b.task===task).map(b=>b.id))].sort()])),
        initial:document.querySelectorAll('.b1s5-reached').length,
        forbidden:['STEP ID','語域與準確度提醒'].filter(s=>document.body.innerText.includes(s))
      };
    });
    assert.equal(init.ids.length,179);
    assert.equal(new Set(init.ids).size,179);
    assert.equal(init.initial,0);
    assert.deepEqual(init.forbidden,[]);
    assert.deepEqual(init.pages,['page-10','page-12','page-13']);
    assert.ok(init.follow.every(s=>s.includes('answer-end')));
    init.texts.forEach((text,i)=>assert.equal(digest(text),expectedModels[i],'Model mismatch '+text));
    assert.deepEqual(init.fields,expectedFields);
    assert.deepEqual(init.targets,[]);
    assert.deepEqual(init.roman,[]);
    assert.equal(init.book.length,69);
    assert.deepEqual(init.book,init.origin);
    for(const t of 'ABC')assert.deepEqual(init.bank[t],expectedBank[t].split(' ').sort());
    await snap('01-draft');
    await button('.b1s5-plan:not([open]) > summary');
    await query('[data-b1s5-check="A-attendance"]').check();
    await button('.b1s5-origins > summary');
    await button('[data-b1s5-origin="q1-001"] > summary');
    await query('.b1s5-origins [data-analysis="q1-001"]').waitFor();
    // Native learner fields must survive visits, rewinds, saves and independent slots.
    for(const key of expectedFields) {
      if (key.includes('demo'))continue;
      await field(key).fill('My draft for '+key);
    }
    await field('10-demo-yes').check();
    await field('10-demo-no').check();
    assert.equal(await field('10-demo-yes').isChecked(),false);
    const drafts=await read();
    assert.equal(drafts[4],false);
    assert.equal(drafts[5],true);
    await jump('a-draft-application');
    // Traverse the normal Next path. Check every source, model and return at its actual target.
    const walk=await page.evaluate(()=>{
      const {steps}=B1.stages[5], errors=[], counts={};
      const q=s=>document.querySelector(s);
      const ck=(test,id,why)=>{if(!test)errors.push([id,why]);};
      const dock=q('#b1-dock'), bank=q('#b1-bank'), panel=q('#b1-preview');
      const left=dock.getBoundingClientRect().right, right=bank.getBoundingClientRect().left;
      const floor=q('#b1-rail').getBoundingClientRect().bottom;
      const targets=id=>[B1.stages[id.startsWith('audio')?3:/^p[24]/.test(id)?1:4].source(id)].flat().filter(Boolean);
      const byTask={A:0,B:0,C:0}, allColours={A:'rgb(145, 231, 235)',B:'rgb(255, 229, 119)',C:'rgb(247, 178, 191)'};
      let sourceY=null, beforeY=scrollY, syntaxCount=0, layers=0, mirror=0;
      for (const [index,s] of steps.entries()) {
        const {id,type,task}=s;
        counts[type]=(counts[type]||0)+1;
        ck(B1.current().id===id,id,'wrong position');
        ck(q('#b1-jump').value===id,id,'step picker');
        ck(q('#b1-progress').value===index+1,id,'counter');
        ck((type==='source')===!panel.hidden,id,'preview lifecycle');
        const node=s.target(), rect=node.getBoundingClientRect();
        ck(rect.width>0&&rect.height>0,id,'hidden target');
        ck(rect.left>=left-1&&rect.right<=right+1,id,'target under side dock');
        ck(rect.top>=floor-1&&rect.top<innerHeight-10,id,'target outside visible document '+rect.top);
        if(type==='draft'){
          ck(document.querySelectorAll('#b1-lesson [data-b1s5-check]').length===4,id,'proofreading checklist');
          ck(document.querySelectorAll('#b1-lesson .b1s5-plan li').length>=3,id,'task plan');
          ck(s.records.every(k=>q('#b1-lesson [data-analysis="'+k+'"]')),id,'answer book annotations');
        }
        if(type==='model') {
          byTask[task]++;
          ck(node.classList.contains('b1s5-current'),id,'current sentence');
          ck(node.textContent===q('#b1-lesson blockquote').textContent,id,'dock text');
          ck(q('#b1-lesson .b1s5-example')?.textContent.length>5,id,'practice example');
          const syntax=Array.from(node.querySelectorAll('.b1s5-syntax'));
          const tips=Array.from(document.querySelectorAll('#b1-lesson dt'));
          syntaxCount+=syntax.length;
          ck(syntax.length===tips.length,id,'syntax count');
          syntax.forEach((span,j)=>{
            ck(getComputedStyle(span).backgroundColor==='rgb(232, 218, 250)',id,'purple layer');
            ck(span.textContent===tips[j]?.textContent,id,'syntax explanation');
          });
          if(syntax.length&&getComputedStyle(node).backgroundColor===allColours[task]) layers++;
          for(const kw of node.querySelectorAll('.b1s5-key'))
            ck(getComputedStyle(kw).backgroundColor===allColours[task],id,'task colour');
          ck(document.querySelectorAll('.b1s5-sheet[data-task="'+task+'"] .b1s5-reached').length===byTask[task],id,'future highlight');
        }
        if(type==='source') {
          ck(steps[index-1].target()===node,id,'model target lost');
          ck(Math.abs(scrollY-beforeY)<2,id,'reader moved to source');
          sourceY=scrollY;
          const r=panel.getBoundingClientRect();
          ck(r.width>=300&&r.height>=170&&r.left>=left&&r.right<=innerWidth&&r.top>=floor&&r.bottom<=innerHeight,id,'preview geometry');
          for (const rid of s.ref.ids){
            ck(q('#b1-preview [data-analysis="'+rid+'"]'),id,'missing source '+rid);
            const ns=targets(rid);
            ck(ns.length>0&&ns.every(n=>n.classList.contains('b1-used-ink')),id,'missing original mark '+rid);
          }
          const item=q('.b1-group[data-task="'+task+'"] [data-evidence="'+s.record+'"]');
          if(item){
            ck(item.querySelector('s'),id,'bank strike');
            const bounds=item.getBoundingClientRect(),list=item.closest('ol').getBoundingClientRect();
            ck(bounds.bottom>=Math.max(list.top,bank.getBoundingClientRect().top)&&bounds.top<=Math.min(list.bottom,
              bank.getBoundingClientRect().bottom),id,'source not visible in bank');
          }
          ck(B1.stages[5].used(index,task).includes(s.record),id,'source not consumed');
          if(s.record.startsWith('audio-')) {
            ck(q('.b1s5-note-used'),id,'missing note mirror');
            mirror++;
          }
        }
        if(type==='return') {
          ck(Math.abs(scrollY-sourceY)<2,id,'reader moved on return');
          ck(steps[index-1].target()===node,id,'target changed on return');
          ck(targets(s.record).every(n=>n.classList.contains('b1-used-ink')),id,'source mark lost on return');
          ck(steps[index-1].type==='source'&&steps[index-1].record===s.record,id,'source mismatch');
        }
        if(type==='complete')break;
        beforeY=scrollY;
        q('#b1-next').click();
      }
      return {counts,byTask,syntaxCount,layers,mirror,errors};
    });
    assert.deepEqual(walk.errors,[]);
    assert.deepEqual(walk.counts,{draft:19,model:39,source:60,return:60,complete:1});
    assert.deepEqual(walk.byTask,{A:11,B:12,C:16});
    assert.equal(walk.layers,3);
    for(const t of 'ABC')assert.deepEqual(await marked(t),expectedBank[t].split(' ').sort());
    assert.deepEqual(await read(),drafts);
    await snap('02-complete');
    // Verify rewind and task-local evidence. Directly used audio must never alter any text input.
    await jump('a-model-days');
    assert.deepEqual(await marked('A'),[]);
    assert.equal(await page.evaluate(()=>B1.stages[4].source('p7-054').classList.contains('b1-used-ink')),false);
    await query('#b1-next').press('Enter');
    assert.equal(await visible(),true);
    assert.deepEqual(await marked('A'),['p7-054']);
    await button('#b1-dismiss');
    assert.equal(await visible(),false);
    await button('[data-b1s5-reopen]');
    assert.equal(await visible(),true);
    await button('#b1-next');
    assert.equal(await visible(),false);
    await button('#b1-prev');
    assert.equal(await visible(),true);
    await button('#b1-prev');
    assert.deepEqual(await marked('A'),[]);
    await jump('a-source-members-audio-080');
    const note=await page.evaluate(()=>{
      const n=B1.stages[3].note('members');
      const line=getComputedStyle(n,'::after');
      return {active:n.classList.contains('b1s5-note-used'),ink:line.backgroundImage,
        width:parseFloat(line.width),expected:n.getBoundingClientRect().width,animation:line.animationName};
    });
    assert.equal(note.active,true);
    assert.match(note.ink,/36, 111, 189/);
    assert.ok(Math.abs(note.width-note.expected)<1&&note.width>1);
    assert.equal(note.animation,'none');
    await snap('03-interview');
    await button('#b1-next');
    assert.equal(await visible(),false);
    const noteEntry=field('3-1');
    const originalNotes=await noteEntry.inputValue();
    await noteEntry.focus();
    assert.equal(await query('[data-note-key="members"].b1s5-note-used').isVisible(),false);
    await noteEntry.fill(originalNotes+'\nMy separate line');
    await noteEntry.blur();
    assert.equal(await query('[data-note-key="members"].b1s5-note-used').isVisible(),true);
    assert.equal(await noteEntry.inputValue(),originalNotes+'\nMy separate line');
    const aPosition=await current();
    const aInventory=await marked('A');
    await button('[data-goto="B"]');
    await jump('b-model-audience');
    const bPosition=await current();
    assert.deepEqual(await marked('A'),aInventory);
    await snap('04-email');
    await button('#b1-star');
    await button('[data-goto="A"]');
    assert.equal(await current(),aPosition);
    await button('[data-goto="B"]');
    assert.equal(await current(),bPosition);
    await jump('c-model-delivery');
    await snap('05-report');
    await jump('c-source-delivery-p9-038');
    const cPosition=await current();
    assert.equal(await visible(),true);
    await snap('06-whatsapp');
    await page.reload({waitUntil:'load'});
    await query('#b1-preview').waitFor();
    assert.equal(await current(),cPosition);
    assert.deepEqual(await read(),drafts);
    assert.deepEqual(await marked('A'),aInventory);
    await button('#b1-next');
    await jump('a-draft-application');
    assert.equal(await query('[data-b1s5-check="A-attendance"]').isChecked(),true);
    await query('#b1-marks').selectOption(bPosition);
    assert.equal(await current(),bPosition);
    await button('#b1-files');
    await button('[data-slot="1"]');
    assert.equal((await read()).some(Boolean),false);
    await button('#b1-files');
    await button('[data-slot="0"]');
    assert.deepEqual(await read(),drafts);
    assert.equal(await current(),bPosition);
    await button('[data-stage="4"]');
    assert.equal(await query('.b1s5-sheet:visible').count(),0);
    assert.equal(await query('.b1s5-note-used').count(),0);
    await button('[data-stage="5"]');
    assert.equal(await current(),bPosition);
    assert.deepEqual(await read(),drafts);

    // Real-motion path and geometry on narrower desktops and touch-size layouts.
    await page.emulateMedia({reducedMotion:'no-preference'});
    await jump('a-model-members');
    const y0=await latest();
    await button('#b1-next');
    assert.equal(await visible(),true);
    const anim=await page.evaluate(()=>{
      const node=B1.stages[3].note('members');
      const unit=B1.current().target();
      return {
        sentence:getComputedStyle(unit).transitionDuration,
        syntax:getComputedStyle(unit.querySelector('.b1s5-syntax')).transitionDuration,
        mirror:getComputedStyle(node,'::after').animationDuration
      };
    });
    assert.match(anim.sentence,/0.25s/);
    assert.equal(anim.syntax,'0.35s');
    assert.equal(anim.mirror,'0.9s');
    await button('#b1-next');
    assert.ok(Math.abs((await latest())-y0)<2);
    await page.emulateMedia({reducedMotion:'reduce'});
    for (const [width,height] of [[1366,768],[1024,840],[390,844]]) {
      await page.setViewportSize({width,height});
      await jump('a-model-diet');
      await page.waitForFunction(()=>B1.current()?.unitId==='a-diet');
      const geom=await page.evaluate(()=>{
        const n=B1.current().target().getBoundingClientRect();
        const r=sel=>document.querySelector(sel).getBoundingClientRect();
        const sheet=r('.b1s5-sheet');
        return {left:sheet.left,right:sheet.right,top:n.top,bottom:n.bottom,
          low:r('#b1-rail').bottom,high:innerWidth>1000?innerHeight:r('#b1-dock').top,
          min:innerWidth>1000?r('#b1-dock').right:0,max:r('#b1-bank').width>0?r('#b1-bank').left:innerWidth,
          scroll:document.documentElement.scrollWidth};
      });
      assert.ok(geom.left>=geom.min-1&&geom.right<=geom.max+1,JSON.stringify(geom));
      assert.ok(geom.top>=geom.low-1&&geom.top<geom.high,JSON.stringify(geom));
      assert.ok(geom.scroll<=width+1,JSON.stringify(geom));
      await snap('07-form-'+width);
      await button('#b1-next');
      const rect=await query('#b1-preview').boundingBox();
      assert.ok(rect.x>=0&&rect.y>=0&&rect.x+rect.width<=width+1&&rect.y+rect.height<=height+1,JSON.stringify(rect));
      await button('#b1-dismiss');
    }
    await page.setViewportSize({width:1760,height:1080});
    await button('#b1-close');
    assert.equal(await query('.b1s5-sheet:visible').count(),0);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({browserName,steps:init.ids.length,models:init.texts.length,drafts:init.fields.length,
      qab:init.book.length,counts:walk.counts,syntax:walk.syntaxCount,nestedLayers:walk.layers,
      podcast:walk.mirror,bank:Object.fromEntries(Object.entries(init.bank).map(([t,ids])=>[t,ids.length]))}));
  } finally {await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
