import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const base=process.env.PAPER3_BASE_URL||'http://127.0.0.1:8771';
const url=`${base}/paper3/2015-b2/?curation=1&stage=writing`;
const shots=path.join(root,'tmp/stage5-screens');
const canonical=fs.readFileSync(path.join(root,'docs/paper3/2015_B2_Full_Marks_Target_Model_Essays.md'),'utf8');
fs.mkdirSync(shots,{recursive:true});

const normalizeModel=value=>String(value).replace(/\*\*/g,'').replace(/\*/g,'').replace(/^\s*#{1,6}\s*/gm,'').replace(/[ \t]+$/gm,'').replace(/\s+/g,' ').trim();
const canonicalSection=marker=>{
  const start=canonical.indexOf(marker);
  assert.ok(start>=0,`canonical source is missing ${marker}`);
  const end=canonical.indexOf('\n---',start);
  return canonical.slice(start,end<0?canonical.length:end);
};

const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:1});
const consoleErrors=[];
page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text());});
page.on('pageerror',error=>consoleErrors.push(String(error)));

await page.goto(url,{waitUntil:'networkidle'});
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG?.getState().active===true);
await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.reset());

const initial=await page.evaluate(()=>({
  stage5:window.EDMUND_2015_B2_STAGE5_DEBUG.getState(),
  authority:window.EDMUND_2015_B2_STAGE5.modelAuthority,
  preparation:window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.kind==='preparation').length,
  modelUnits:window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.kind==='model').length,
  sourceVisits:window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.kind==='source-visit').length,
  sourceReturns:window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.kind==='source-return').length,
  models:Object.fromEntries(Object.entries(window.EDMUND_2015_B2_STAGE5.models).map(([task,model])=>[task,{title:model.title,units:model.units.map(unit=>unit[0])}])),
  stage1:window.EDMUND_2015_B2_CURATION_DEBUG.steps.length,
  stage2:window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps.length,
  stage3:window.EDMUND_2015_B2_STAGE3_DEBUG.getState().total,
  stage4:window.EDMUND_2015_B2_STAGE4_DEBUG.getState().total,
  writingButtons:document.querySelectorAll('.paper3-submit-from-source').length,
  rail:[...document.querySelectorAll('.curation-stage-item')].map(button=>({id:button.dataset.stage,disabled:button.disabled}))
}));
assert.equal(initial.authority.approved,true,'supplied canonical models are approved');
assert.equal(initial.authority.status,'canonical-full-marks-target-v1-approved');
assert.equal(initial.preparation,6,'only plan and draft-check remain; the unsolicited task-brief steps are removed');
assert.equal(initial.modelUnits,Object.values(initial.models).reduce((sum,model)=>sum+model.units.length,0));
assert.equal(initial.sourceVisits,initial.sourceReturns);
assert.equal(initial.stage5.total,initial.preparation+initial.modelUnits+initial.sourceVisits+initial.sourceReturns);
assert.equal(initial.stage1,54);
assert.equal(initial.stage2,12);
assert.equal(initial.stage4,219);
assert.equal(initial.writingButtons,3,'three explicit answer-book submission bridges');
assert.ok(initial.rail.every(item=>item.disabled===false),'all five stages are freely accessible');
assert.equal(await page.locator('#stage5-task-brief').count(),0,'the unsolicited task-brief panel is removed');
const bodyText=await page.locator('body').innerText();
for(const removed of ['任務簡報 · writer / reader / purpose / content / sources','Writer / role','必須內容','指定來源','限制／風險','建議組織'])assert.equal(bodyText.includes(removed),false,`${removed} is absent from the learner UI`);
assert.equal(await page.locator('#stage5-workspace').count(),0,'Stage 5 does not create a separate writing workspace');
assert.equal(await page.locator('.answer-book > .stage5-model-disclosure').count(),3,'all three models are mounted inside the original answer-book task cards');
assert.equal(await page.locator('.answer-book > .stage5-model-disclosure[open]').count(),0,'the mounted models begin collapsed');
assert.equal(normalizeModel([initial.models.A.title,...initial.models.A.units].join('\n\n')),normalizeModel(canonicalSection('**Subject: Quotation for Bubblegum Asian Tour Merchandise**')),'Task 8 model matches the supplied canonical wording');
assert.equal(normalizeModel([initial.models.B.title,...initial.models.B.units].join('\n\n')),normalizeModel(canonicalSection('**Subject: Bubblegum filming at the Peak Sky Deck on 19 May**')),'Task 9 model matches the supplied canonical wording');
assert.equal(normalizeModel([initial.models.C.title,...initial.models.C.units].join('\n\n')),normalizeModel(canonicalSection('## What Happened in Notting Hill? The Claims and Mark’s Account')),'Task 10 model matches the supplied canonical wording');
await page.screenshot({path:path.join(shots,'01-stage5-task-a.png'),fullPage:false});

const exact={
  A:{subject:'Merchandise quotation — Bubblegum Asian tour',plan:'A plan line 1\nA plan line 2',draft:'Dear Ms Wong,\n\nIndependent Task A draft.\n\nYours sincerely,\nStarsky Chung'},
  B:{subject:'Filming request for 19 May',plan:'B evidence plan\nmidnight to 6 a.m.',draft:'Dear Ms Ma,\n\nIndependent Task B draft.\n\nYours sincerely,\nStarsky Chung'},
  C:{subject:'',plan:'C factual plan\nno direct quotes',draft:'What Happened in Notting Hill?\n\nIndependent Task C article draft.'}
};
for(const task of 'ABC'){
  await page.evaluate(({task,value})=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.setSubject(task,value.subject);api.setPlan(task,value.plan);api.setDraft(task,value.draft);api.switchTask(task);},{task,value:exact[task]});
  const state=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
  assert.equal(state.subjects[task],exact[task].subject);
  assert.equal(state.plans[task],exact[task].plan);
  assert.equal(state.drafts[task],exact[task].draft);
}

await page.reload({waitUntil:'networkidle'});
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG?.getState().active===true);
const restored=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
for(const task of 'ABC'){
  assert.equal(restored.subjects[task],exact[task].subject,`${task} subject persisted`);
  assert.equal(restored.plans[task],exact[task].plan,`${task} plan persisted exactly`);
  assert.equal(restored.drafts[task],exact[task].draft,`${task} draft persisted exactly`);
}

for(const task of 'ABC'){
  await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.switchTask(task),task);
  const taskSteps=await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.task===task&&step.kind==='preparation').map(step=>step.id),task);
  for(const id of taskSteps)await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),id);
  for(const id of [...taskSteps].reverse())await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),id);
}

await page.evaluate(()=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.setDraft('A','');api.select('stage5-a-draft-check');});
assert.equal(await page.locator('#stage5-next').isDisabled(),false,'empty draft does not block progress or model access');
await page.evaluate(value=>window.EDMUND_2015_B2_STAGE5_DEBUG.setDraft('A',value),exact.A.draft);
assert.equal(await page.locator('#stage5-next').isDisabled(),false,'draft-check remains optional after text is entered');

await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.setChecklist('A','quote',true));
assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).checklist.A.quote,true);

await page.evaluate(()=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.setSubject('A','Quotation request');api.setPlan('A','SECRET PLANNING METADATA');api.setDraft('A','FINAL ANSWER ONLY');api.switchTask('A');api.writeAnswerBook();});
assert.equal(await page.locator('[data-note="11-subject"]').inputValue(),'Quotation request');
assert.equal(await page.locator('[id="2015-b2-11-response"]').inputValue(),'FINAL ANSWER ONLY');
assert.equal(await page.locator('[id="2015-b2-12-continuation"]').inputValue(),'');
assert.equal((await page.locator('[id="2015-b2-11-response"]').inputValue()).includes('SECRET PLANNING METADATA'),false,'planning metadata excluded');

await page.evaluate(()=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.setSubject('B','Peak approval request');api.setPlan('B','PRIVATE B PLAN');api.setDraft('B','FINAL TASK B ANSWER');api.switchTask('B');api.writeAnswerBook();});
assert.equal(await page.locator('[data-note="13-subject"]').inputValue(),'Peak approval request');
assert.equal(await page.locator('[id="2015-b2-13-response"]').inputValue(),'FINAL TASK B ANSWER');
assert.equal(await page.locator('[id="2015-b2-14-continuation"]').inputValue(),'');
assert.equal((await page.locator('[id="2015-b2-13-response"]').inputValue()).includes('PRIVATE B PLAN'),false,'Task B planning metadata excluded');

await page.evaluate(()=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.setPlan('C','PRIVATE C PLAN');api.setDraft('C','FINAL TASK C ANSWER');api.switchTask('C');api.writeAnswerBook();});
assert.equal(await page.locator('[id="2015-b2-15-response"]').inputValue(),'FINAL TASK C ANSWER');
assert.equal(await page.locator('[id="2015-b2-16-continuation"]').inputValue(),'');
assert.equal((await page.locator('[id="2015-b2-15-response"]').inputValue()).includes('PRIVATE C PLAN'),false,'Task C planning metadata excluded');

await page.evaluate(()=>{const api=window.EDMUND_2015_B2_STAGE5_DEBUG;api.switchTask('A');api.select('stage5-a-plan');});
await page.locator('body').press('ArrowRight');
assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).stepId,'stage5-a-draft-check','ArrowRight advances outside an editable control');
await page.locator('[id="2015-b2-11-response"]').focus();
await page.locator('[id="2015-b2-11-response"]').press('ArrowRight');
assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).stepId,'stage5-a-draft-check','ArrowRight inside planning text does not navigate');

await page.locator('#stage5-spotlight').uncheck();
assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).spotlight,false,'spotlight can be disabled');
await page.locator('#stage5-spotlight').check();
assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).spotlight,true,'spotlight can be enabled');

const submissionDetails=page.locator('#paper3-writing-submission details');
assert.equal(await submissionDetails.count(),3,'one shared Writing Submission panel per task');
for(let index=0;index<3;index+=1){
  const details=submissionDetails.nth(index);
  await details.evaluate(node=>{node.open=true;});
  await page.waitForFunction(position=>document.querySelectorAll('#paper3-writing-submission [role="status"]')[position]?.textContent.trim(),index);
  await details.locator('textarea').fill('');
  await details.locator('button',{hasText:'提交到 Writing Submission'}).evaluate(button=>button.click());
  assert.match(await details.locator('[role="status"]').innerText(),/請先輸入答案/,'empty external submission is blocked');
}

await page.locator('[data-stage="instruction"]').click();
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active===false);
await page.locator('[data-stage="writing"]').click();
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active===true);

// Rail handlers are installed in Stage 3 → Stage 4 → Stage 5 order. Verify
// lower-stage capture listeners defer to Stage 5 so only one runtime remains.
await page.locator('[data-stage="data"]').click();
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE4_DEBUG.getState().active===true
  && window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active===false);
let transition=await page.evaluate(()=>({
  stage3:window.EDMUND_2015_B2_STAGE3_DEBUG.getState().active,
  stage4:window.EDMUND_2015_B2_STAGE4_DEBUG.getState().active,
  stage5:window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active,
  stage5DockVisible:!document.querySelector('.stage5-dock').hidden,
  stage5BankVisible:!document.querySelector('.stage5-bank').hidden,
  bodyStage5:document.body.classList.contains('curation-stage5-active')
}));
assert.deepEqual(transition,{stage3:false,stage4:true,stage5:false,stage5DockVisible:false,stage5BankVisible:false,bodyStage5:false},'Stage 5 fully unmounts before Stage 4 activates');

await page.locator('[data-stage="podcast"]').click();
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE3_DEBUG.getState().active===true
  && window.EDMUND_2015_B2_STAGE4_DEBUG.getState().active===false
  && window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active===false);
transition=await page.evaluate(()=>({
  stage3:window.EDMUND_2015_B2_STAGE3_DEBUG.getState().active,
  stage4:window.EDMUND_2015_B2_STAGE4_DEBUG.getState().active,
  stage5:window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active,
  stage5DockVisible:!document.querySelector('.stage5-dock').hidden,
  stage5BankVisible:!document.querySelector('.stage5-bank').hidden,
  bodyStage5:document.body.classList.contains('curation-stage5-active')
}));
assert.deepEqual(transition,{stage3:true,stage4:false,stage5:false,stage5DockVisible:false,stage5BankVisible:false,bodyStage5:false},'Stage 3 is exclusive after Stage 5 → Stage 4 → Stage 3');

await page.locator('[data-stage="writing"]').click();
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState().active===true
  && window.EDMUND_2015_B2_STAGE3_DEBUG.getState().active===false);

await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.openSource('2015-data-bubblegum-myface-metal'));
assert.equal(await page.locator('.stage5-source-preview').isVisible(),true);
assert.match(await page.locator('#stage5-source-preview-body').innerText(),/metal/i);
await page.locator('#stage5-source-return').click();
assert.equal(await page.locator('.stage5-source-preview').isHidden(),true);

await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.switchTask('B'));
const firstTaskBModel=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.steps.find(step=>step.task==='B'&&step.kind==='model').id);
await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),firstTaskBModel);
assert.match(await page.locator('#curation-model-B').innerText(),/Subject: Bubblegum filming at the Peak Sky Deck on 19 May/);
assert.match(await page.locator('#curation-model-B').innerText(),/Only 27% of international travellers surveyed while transiting through Hong Kong airport recognised the Peak/);
assert.equal(await page.locator('#curation-model-B[open] .stage5-model-paper').count(),1,'model is one continuous paper inside the original answer-book card');
assert.equal(await page.locator('.stage5-model-guide').count(),0,'sentence explanations stay in the left guide, not inside the essay');
await page.screenshot({path:path.join(shots,'02-stage5-canonical-model.png'),fullPage:false});

const authenticatedPayloads=[];
for(const task of [8,9,10]){
  const submitPage=await browser.newPage({viewport:{width:1280,height:900}});
  await submitPage.addInitScript(()=>{
    window.EdmundSystemNav={getStudentSession:()=>({id:'stage5-acceptance-user',token:'stage5-acceptance-token'})};
  });
  await submitPage.route('https://edmund-writing-submission.edmundeducation.workers.dev/**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({submission:null})}));
  await submitPage.route('https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/writing-submission-proxy**',async route=>{
    const payload=route.request().postDataJSON();
    authenticatedPayloads.push({task,payload});
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({submission:{id:`stage5-mock-${task}`,answer:payload.answer,submittedAt:'2026-11-30T00:00:00.000Z'}})});
  });
  await submitPage.goto(url,{waitUntil:'domcontentloaded'});
  const details=submitPage.locator(`#paper3-task-${task}`);
  await details.waitFor();
  await details.evaluate(node=>{node.open=true;});
  const answer=`AUTHENTICATED TASK ${task} FINAL ANSWER`;
  await details.locator('textarea').fill(answer);
  const requestPromise=submitPage.waitForRequest(request=>request.url().includes('writing-submission-proxy'));
  await details.locator('button',{hasText:'提交到 Writing Submission'}).evaluate(button=>button.click());
  const request=await requestPromise;
  const payload=request.postDataJSON();
  assert.deepEqual(Object.keys(payload).sort(),['answer','durationSeconds','topic','topicResource'],'submission payload has only the approved fields');
  assert.equal(payload.answer,answer,`Task ${task} authenticated payload uses only the final answer`);
  assert.equal(payload.durationSeconds,0);
  assert.equal(JSON.stringify(payload).includes('PRIVATE'),false,'planning metadata is absent from the authenticated payload');
  await request.response();
  await submitPage.close();
}
assert.equal(authenticatedPayloads.length,3,'all three authenticated task submissions reached the intercepted bridge endpoint');

const unexpected=consoleErrors.filter(message=>!/(favicon|Writing Submission|登入|ERR_CONNECTION|Failed to load resource)/i.test(message));
assert.deepEqual(unexpected,[],`unexpected console errors: ${unexpected.join('\n')}`);
await browser.close();
const result={ok:true,steps:initial.stage5.total,stageCounts:{stage1:initial.stage1,stage2:initial.stage2,stage3:initial.stage3,stage4:initial.stage4,stage5:initial.stage5.total},screenshots:2,consoleErrors};
fs.writeFileSync(path.join(root,'tmp/stage5-test-result.json'),`${JSON.stringify(result,null,2)}\n`);
console.log(JSON.stringify(result,null,2));
process.exit(0);
