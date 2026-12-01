#!/usr/bin/env node

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const url=process.env.CURATION_URL||'http://127.0.0.1:8789/paper3/2017-b2/?curation=1';
const output=path.resolve(__dirname,'../../tmp/2017-b2-stage5-screenshots');
fs.mkdirSync(output,{recursive:true});
for(const name of fs.readdirSync(output))if(name.endsWith('.png'))fs.unlinkSync(path.join(output,name));
const screenshots=[],checks=[];

async function shot(page,name){const file=path.join(output,`${String(screenshots.length+1).padStart(2,'0')}-${name}.png`);await page.screenshot({path:file,fullPage:false});screenshots.push(file);return file;}
function pass(name){checks.push(name);}
async function jump(page,id){await page.locator('#curation-writing-jump').selectOption(id,{force:true});await page.waitForTimeout(30);assert.equal(await page.locator('#curation-writing-jump').inputValue(),id);}
async function hasStep(page,id){return await page.locator(`#curation-writing-jump option[value="${id}"]`).count()>0;}
async function prepare(page,task){const slug=task.toLowerCase(),plan=`2017-writing-${slug}-evidence-plan`,draft=`2017-writing-${slug}-draft`,check=`2017-writing-${slug}-fact-tone-check`;if(await hasStep(page,plan)){await jump(page,plan);await page.locator(`[data-writing-plan="${task}"]`).fill(`${task} evidence plan`);}await jump(page,draft);await page.locator(`[data-writing-draft="${task}"]`).fill(`Independent Task ${task} draft with verified facts and appropriate tone.`);if(await hasStep(page,check)){await jump(page,check);const boxes=page.locator(`[data-writing-check^="${task}:"]`);for(let index=0;index<await boxes.count();index++)await boxes.nth(index).check();}}

(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
    const pageErrors=[],consoleErrors=[],submissionRequests=[];
    page.on('pageerror',error=>pageErrors.push(error.message));
    page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text());});
    page.on('request',request=>{if(request.method()!=='GET'&&/writing-submission|submission-proxy/.test(request.url()))submissionRequests.push(request.url());});
    await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    await page.evaluate(()=>{localStorage.removeItem('edmund-paper3-2017-b2-curation');localStorage.removeItem('edmund-paper3-2017-b2-writing-v1');});
    await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    await page.locator('[data-stage-id="writing"]').click();await page.locator('#curation-writing-dock').waitFor({state:'visible'});

    assert.equal(await page.locator('#curation-writing-step-count').innerText(),'1 / 151');
    for(const stage of ['instruction','categorize','podcast','data'])assert.equal(await page.locator(`[data-stage-id="${stage}"] .curation-stage-status`).innerText(),'完成');
    const promoted=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.deepEqual([promoted.completedIds.length,promoted.categoryCompletedIds.length,promoted.podcastCompletedIds.length,promoted.dataCompletedIds.length],[44,16,20,231]);
    pass('opening Stage 5 completes Stages 1–4 and starts the 151-step flow');await shot(page,'first-stage5-step');

    await page.locator('#curation-writing-jump').selectOption('2017-writing-a-model-a-s1');await page.waitForTimeout(30);assert.equal(await page.locator('#curation-writing-jump').inputValue(),'2017-writing-a-model-a-s1');pass('all Stage 5 steps remain directly accessible without completion gates');
    for(const task of ['a','b','c'])for(const suffix of ['task-analysis','evidence-plan','fact-tone-check'])assert.equal(await hasStep(page,`2017-writing-${task}-${suffix}`),false);pass('Task A, B and C task-brief, content-plan and fact/tone-check screens are absent');await prepare(page,'A');

    await jump(page,'2017-writing-a-draft');assert.equal(await page.locator('#curation-writing-next').isDisabled(),false);await shot(page,'task-a-draft');
    await jump(page,'2017-writing-a-model-reveal');assert.equal(await page.locator('.curation-model-unit').count(),14);assert.equal(await page.locator('.curation-writing-model-authority').count(),0);assert.equal(await page.locator('.curation-writing-model-body').evaluate(node=>getComputedStyle(node).textAlign),'left');
    pass('Task A full essay opens after preparation');await shot(page,'task-a-full-essay');

    await jump(page,'2017-writing-a-model-a-s1');assert.equal(await page.locator('.curation-model-unit').count(),14);assert.equal(await page.locator('.curation-model-unit.is-current').getAttribute('data-model-unit'),'A-S1');assert.equal(await page.locator('.curation-writing-guide').count(),0);assert.equal(await page.locator('#curation-writing-quote').isVisible(),true);assert.equal(await page.locator('.curation-writing-lesson-mission').count(),1);assert.equal(await page.locator('.curation-writing-pattern').count(),1);assert.equal(await page.locator('.curation-writing-lesson-card').count(),3);assert.equal(await page.locator('#curation-writing-explanation').getByText('可遷移',{exact:true}).count(),0);assert.equal(await page.locator('#curation-writing-explanation').getByText('限制',{exact:true}).count(),0);assert.equal(await page.locator('#curation-writing-explanation').getByText('寫作提示',{exact:true}).count(),0);assert((await page.locator('.curation-model-keyword.task-A').count())>0);assert((await page.locator('.curation-model-structure').count())>0);
    pass('Task A keeps the full essay visible while the dock owns sentence teaching');await shot(page,'task-a-sentence-analysis');

    await page.locator('#curation-writing-next').click();await page.locator('#curation-writing-source-preview').waitFor({state:'visible'});assert.equal(await page.locator('#curation-writing-jump').inputValue(),'2017-writing-a-source-a-s1-1');assert.equal(await page.locator('#curation-writing-workspace').isVisible(),true);assert((await page.locator('#curation-writing-source-preview .curation-writing-navy-ink').count())>0);pass('Next enters an explicit source step and automatically opens the floating preview');await shot(page,'source-reference-visit');
    await page.locator('#curation-writing-next').click();assert.equal(await page.locator('#curation-writing-source-preview').isHidden(),true);assert.equal(await page.locator('#curation-writing-jump').inputValue(),'2017-writing-a-return-a-s1-1');assert.equal(await page.locator('.curation-model-unit.is-current').getAttribute('data-model-unit'),'A-S1');pass('Next closes the preview and returns to the exact model sentence');await shot(page,'return-from-source');

    await prepare(page,'B');await jump(page,'2017-writing-b-draft');await shot(page,'task-b-draft');await jump(page,'2017-writing-b-model-reveal');assert.equal(await page.locator('.curation-model-unit').count(),9);pass('Task B full essay appears');await shot(page,'task-b-full-essay');
    await jump(page,'2017-writing-b-model-b-s5');assert.equal(await page.locator('.curation-model-unit').count(),9);assert.equal(await page.locator('.curation-model-unit.is-current').getAttribute('data-model-unit'),'B-S5');await shot(page,'task-b-sentence-analysis');

    await prepare(page,'C');await jump(page,'2017-writing-c-draft');await shot(page,'task-c-draft');await jump(page,'2017-writing-c-model-reveal');assert.equal(await page.locator('.curation-model-unit').count(),8);pass('Task C full essay appears');await shot(page,'task-c-full-essay');
    await jump(page,'2017-writing-c-model-c-h2');assert.equal(await page.locator('.curation-model-unit').count(),8);assert.equal(await page.locator('.curation-model-unit.is-current').getAttribute('data-model-unit'),'C-H2');assert.equal(await page.locator('.curation-writing-bank-group').count(),3);assert.equal(await page.locator('.curation-writing-bank-group.task-C').getAttribute('open'),'');await shot(page,'task-c-format-analysis');

    const modelSteps=await page.evaluate(()=>window.EDMUND_2017_B2_STAGE5.steps.filter(step=>step.type==='model').map(step=>step.id));let sourceRoutes=0;
    for(const stepId of modelSteps){await jump(page,stepId);const count=await page.locator('#curation-writing-explanation [data-source-evidence]').count();for(let index=0;index<count;index++){await page.locator('#curation-writing-explanation [data-source-evidence]').nth(index).click();assert.equal(await page.locator('#curation-writing-source-preview').isVisible(),true,`${stepId} evidence ${index+1}`);assert((await page.locator('#curation-writing-source-preview .curation-writing-navy-ink').count())>0);await page.locator('.curation-writing-source-preview-head button').click();sourceRoutes++;assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepId);}}
    assert(sourceRoutes>=35);pass(`every model evidence source/return route (${sourceRoutes})`);

    await jump(page,'2017-writing-a-source-a-s5-1');assert((await page.locator('.curation-writing-bank-group.task-A .curation-writing-bank-entry.is-used').count())>0);await page.locator('#curation-writing-next').click();const usedA=await page.locator('.curation-writing-bank-group.task-A .curation-writing-bank-entry.is-used').count();await jump(page,'2017-writing-b-source-b-s1-1');assert.equal(await page.locator('.curation-writing-bank-group.task-A .curation-writing-bank-entry.is-used').count(),usedA);assert((await page.locator('.curation-writing-bank-group.task-B .curation-writing-bank-entry.is-used').count())>0);pass('completed red evidence state persists independently for Tasks A and B');
    await jump(page,'2017-writing-a-model-a-s1');await page.locator('#curation-writing-explanation [data-source-evidence]').first().click();const previewBefore=await page.locator('#curation-writing-source-preview').boundingBox();await page.locator('.curation-writing-source-preview-head').focus();await page.keyboard.press('ArrowRight');const previewMoved=await page.locator('#curation-writing-source-preview').boundingBox();assert(previewMoved.x>previewBefore.x);await page.locator('.curation-writing-resize-handle.resize-se').focus();await page.keyboard.press('ArrowRight');const previewResized=await page.locator('#curation-writing-source-preview').boundingBox();assert(previewResized.width>previewMoved.width);await page.locator('.curation-writing-source-preview-head button').click();pass('source preview supports keyboard moving and four-corner resizing');

    await jump(page,'2017-writing-a-model-a-s4');await page.locator('#curation-writing-spotlight').check();await page.waitForTimeout(100);assert.equal(await page.locator('.curation-writing-mask:not([hidden])').count(),4);assert.equal(await page.locator('.curation-model-unit.is-current').evaluate(node=>getComputedStyle(node).zIndex),'41');pass('spotlight focuses the selected sentence while retaining the full essay');await shot(page,'spotlight');
    await page.locator('#curation-writing-spotlight').uncheck();await page.waitForTimeout(50);assert.equal(await page.locator('.curation-writing-mask:not([hidden])').count(),0);assert.equal(await page.locator('.curation-model-unit').count(),14);pass('non-spotlight preserves the full essay and navigation');await shot(page,'non-spotlight');

    for(const [task,stepId] of [['A','2017-writing-a-model-a-s1'],['B','2017-writing-b-model-b-s5'],['C','2017-writing-c-model-c-h2']]){await jump(page,stepId);await page.waitForTimeout(220);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-writing-dock').waitFor({state:'visible'});assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepId,`Task ${task} reload`);}
    pass('reload restores first, middle and final model positions');

    await page.evaluate(()=>{document.getElementById('2017-b2-12-response').value='Learner Task A answer.\nSecond line.';document.getElementById('2017-b2-14-response').value='Learner Task B answer.';document.getElementById('2017-b2-16-response').value='Learner Task C answer.';});
    for(const [task,number,expected] of [['a',8,'Learner Task A answer.\nSecond line.'],['b',9,'Learner Task B answer.'],['c',10,'Learner Task C answer.']]){await jump(page,`2017-writing-${task}-submit`);const panel=page.locator(`#paper3-task-${number}`);await panel.getByRole('button',{name:'使用答題簿的內容'}).click();assert.equal(await panel.locator('textarea').inputValue(),expected);}
    assert.deepEqual(submissionRequests,[]);pass('submission bridge reads three separate answer-book fields and never auto-submits');await shot(page,'submission-bridge');

    await page.evaluate(()=>{document.getElementById('2017-b2-14-response').value='';});await jump(page,'2017-writing-b-submit');const task9=page.locator('#paper3-task-9');await task9.getByRole('button',{name:'使用答題簿的內容'}).click();await task9.getByRole('button',{name:'提交到 Writing Submission'}).click();assert.match(await task9.locator('[role="status"]').innerText(),/請先輸入答案/);assert.equal(submissionRequests.length,0);pass('empty submission is rejected without a request');

    await page.evaluate(()=>{const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-writing-v1'));saved.state.currentStepId='2017-writing-a-draft';saved.state.taskStepIds.B='2017-writing-b-transfer';saved.state.plans.A='Legacy plan stays preserved';saved.state.drafts.A='Legacy draft stays preserved';localStorage.setItem('edmund-paper3-2017-b2-writing-v1',JSON.stringify(saved));Storage.prototype.setItem=()=>{};});
    await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-writing-dock').waitFor({state:'visible'});assert.equal(await page.locator('#curation-writing-jump').inputValue(),'2017-writing-a-draft');const migrated=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-writing-v1')).state);assert.equal(migrated.taskStepIds.B,'2017-writing-b-submit');assert.equal(migrated.plans.A,'Legacy plan stays preserved');assert.equal(migrated.drafts.A,'Legacy draft stays preserved');pass('legacy state migration preserves learner plan and draft');

    await page.evaluate(()=>{window.__stage5SetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('quota','QuotaExceededError');};});await jump(page,'2017-writing-a-model-a-s1');await page.waitForTimeout(260);assert.match(await page.locator('#curation-writing-status').innerText(),/儲存空間不足/);await page.evaluate(()=>{Storage.prototype.setItem=window.__stage5SetItem;delete window.__stage5SetItem;});pass('storage failure is detected and reported');

    const stepIds=await page.evaluate(()=>window.EDMUND_2017_B2_STAGE5.steps.map(step=>step.id));for(let index=0;index<stepIds.length-1;index++){await jump(page,stepIds[index]);await page.locator('#curation-writing-next').click();assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepIds[index+1]);}pass('all 151 Stage 5 steps traverse in order');
    for(const task of ['A','B','C']){const group=page.locator(`.curation-writing-bank-group.task-${task}`),total=await group.locator('.curation-writing-bank-entry').count(),used=await group.locator('.curation-writing-bank-entry.is-used').count();assert.equal(used,total,`Task ${task} evidence bank must be fully red after its source route is complete`);}pass('completed Task A, B and C evidence banks are fully red');
    for(let index=stepIds.length-1;index>0;index--){assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepIds[index]);await page.locator('#curation-writing-prev').click();}assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepIds[0]);pass('all 151 Stage 5 steps traverse in reverse');
    for(const task of ['A','B','C']){const group=page.locator(`.curation-writing-bank-group.task-${task}`);assert.equal(await group.locator('.curation-writing-bank-entry.is-used').count(),await group.locator('.curation-writing-bank-entry').count(),`Task ${task} red evidence state must survive rewind`);}pass('full red evidence state survives rewind for Tasks A, B and C');
    await page.keyboard.press('Alt+ArrowRight');assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepIds[1]);await page.keyboard.press('Alt+ArrowLeft');assert.equal(await page.locator('#curation-writing-jump').inputValue(),stepIds[0]);pass('keyboard previous/next navigation');

    await jump(page,'2017-writing-stage-complete');assert.equal(await page.locator('#curation-writing-step-count').innerText(),'151 / 151');await shot(page,'final-stage5-step');await page.locator('#curation-writing-next').click();assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),'完成');pass('final step marks the complete five-stage sequence');
    const geometry=await page.locator('#curation-writing-workspace').evaluate(node=>{const rect=node.getBoundingClientRect();return {left:rect.left,right:innerWidth-rect.right,width:rect.width};});assert(geometry.left>350&&geometry.right>300&&geometry.width>700);assert.equal(await page.locator('.curation-writing-task-nav button').count(),3);assert.equal(await page.locator('.curation-writing-task-nav button').first().getAttribute('type'),'button');pass('wide desktop layout and keyboard-accessible task buttons');
    await jump(page,'2017-writing-a-model-a-s4');
    for(const [width,height,name] of [[1100,900,'responsive-1100'],[768,900,'responsive-768'],[390,844,'responsive-390'],[720,900,'zoom-200-equivalent']]){
      await page.setViewportSize({width,height});await jump(page,'2017-writing-a-model-a-s5');await jump(page,'2017-writing-a-model-a-s4');await page.waitForTimeout(120);
      assert.equal(await page.locator('#curation-writing-workspace').isVisible(),true);assert.equal(await page.locator('#curation-writing-dock').isVisible(),true);assert.equal(await page.locator('#curation-writing-bank').isVisible(),true);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      if(overflow>4)console.error(name,await page.evaluate(()=>[...document.querySelectorAll('body *')].map(node=>{const r=node.getBoundingClientRect();return {tag:node.tagName,id:node.id,cls:String(node.className).slice(0,90),left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)};}).filter(item=>item.right>innerWidth+4||item.left<-4).slice(0,20)));
      assert(overflow<=4,`${name} horizontal overflow ${overflow}px`);
      if(width<1100){
        const rects=await page.evaluate(()=>{const node=document.querySelector('.curation-model-unit.is-current'),target=node.getBoundingClientRect(),dock=document.querySelector('#curation-writing-dock').getBoundingClientRect(),bank=document.querySelector('#curation-writing-bank').getBoundingClientRect(),workspace=document.querySelector('#curation-writing-workspace'),workspaceStyle=getComputedStyle(workspace);const ancestors=[];for(let parent=node.parentElement;parent;parent=parent.parentElement){const style=getComputedStyle(parent);if(/auto|scroll|hidden/.test(style.overflowY))ancestors.push({tag:parent.tagName,id:parent.id,cls:String(parent.className).slice(0,60),overflowY:style.overflowY,scrollTop:parent.scrollTop,scrollHeight:parent.scrollHeight,clientHeight:parent.clientHeight});}return {target:{top:target.top,bottom:target.bottom},dockTop:dock.top,bankBottom:bank.bottom,scrollY,rootScroll:document.scrollingElement.scrollTop,rootHeight:document.scrollingElement.scrollHeight,workspacePaddingBottom:workspaceStyle.paddingBottom,workspaceMarginTop:workspaceStyle.marginTop,ancestors};});
        assert(rects.target.top>=rects.bankBottom-4,`${name} current sentence is behind the evidence bank ${JSON.stringify(rects)}`);
        assert(rects.target.bottom<=rects.dockTop+4,`${name} current sentence is behind the dock ${JSON.stringify(rects)}`);
      }
      await shot(page,name);
    }
    pass('responsive layouts keep the current sentence visible at 1100, 768, 390 and 200% zoom-equivalent width');
    await page.setViewportSize({width:1680,height:1050});
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleErrors.filter(message=>!/favicon|Failed to load resource/.test(message)),[]);pass('browser console has no Stage 5 state, bridge or rendering errors');

    const summary={ok:true,url,steps:151,modelUnits:31,sourceVisits:53,sourceReturns:53,contentPoints:27,sourceRoutes,checks:checks.length,checkNames:checks,screenshots:screenshots.length,output};fs.writeFileSync(path.join(output,'test-summary.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
