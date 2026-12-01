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
const output=path.join(root,'tmp/stage5-model-preview-screens');
fs.mkdirSync(output,{recursive:true});

const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:1});
const errors=[];
page.on('pageerror',error=>errors.push(String(error)));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});

await page.goto(url,{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG?.getState().active===true);

const manifest=await page.evaluate(()=>{
  const data=window.EDMUND_2015_B2_STAGE5;
  const pedagogy=window.EDMUND_2015_B2_STAGE5_ANALYSES;
  const steps=window.EDMUND_2015_B2_STAGE5_DEBUG.steps;
  return {
    approved:data.modelAuthority.approved,
    total:steps.length,
    preparation:steps.filter(step=>step.kind==='preparation').length,
    model:steps.filter(step=>step.kind==='model').length,
    visits:steps.filter(step=>step.kind==='source-visit').length,
    returns:steps.filter(step=>step.kind==='source-return').length,
    expectedModels:Object.values(data.models).reduce((sum,model)=>sum+model.units.length,0),
    expectedSources:Object.values(data.models).reduce((sum,model)=>sum+model.units.reduce((n,unit)=>n+unit[3].length,0),0),
    analysisAuthority:pedagogy?.authority,
    analysisFramework:pedagogy?.framework,
    analysisCounts:Object.fromEntries(Object.entries(pedagogy?.analyses||{}).map(([task,units])=>[task,units.length])),
    analysesValid:Object.values(pedagogy?.analyses||{}).flat().every(unit=>
      unit.title&&unit.focus&&unit.formMeaning&&unit.contextEffect&&unit.transfer?.pattern&&unit.transfer?.example&&unit.limits&&unit.prompt&&unit.parts?.length>=2
    )
  };
});
assert.equal(manifest.approved,true);
assert.equal(manifest.preparation,6,'only the requested plan/draft preparation steps remain');
assert.equal(manifest.model,manifest.expectedModels);
assert.equal(manifest.visits,manifest.expectedSources);
assert.equal(manifest.returns,manifest.expectedSources);
assert.equal(manifest.total,6+manifest.expectedModels+manifest.expectedSources*2);
assert.equal(manifest.analysisAuthority,'English_Sentence_Structures_Pedagogical_Analysis_TC.pdf');
assert.deepEqual(manifest.analysisFramework,['focus','form-meaning','context-effect','transfer','limits','prompt']);
assert.deepEqual(manifest.analysisCounts,{A:9,B:12,C:7},'all 28 canonical model units have a dedicated analysis');
assert.equal(manifest.analysesValid,true,'every analysis contains chunks, form/meaning, effect, transfer, limits, and a teaching prompt');

const firstModelId=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.steps.find(step=>step.task==='A'&&step.kind==='model').id);
await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.setDraft('A',''));
await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),firstModelId);
const directState=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
assert.equal(directState.stepId,firstModelId,'direct model navigation is available without a draft');
assert.equal(directState.modelReveal.A,true,'direct model navigation opens the continuous model paper');
assert.equal(directState.drafts.A,'','direct model access leaves the empty draft untouched');
assert.equal(await page.locator('#stage5-workspace').count(),0,'Stage 5 does not create a separate writing workspace');
assert.equal(await page.locator('.answer-book > .stage5-model-disclosure').count(),3,'one model is mounted in each original answer-book task card');
assert.equal(await page.locator('#curation-model-A[open] .stage5-model-paper').count(),1,'Task A renders as one continuous paper inside its answer-book card');
assert.equal(await page.locator('#stage5-step-jump option').count(),manifest.total,'every Stage 5 step is freely selectable before any draft is written');

for(const task of 'ABC'){
  await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.switchTask(task),task);
  const firstModel=await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.steps.find(step=>step.task===task&&step.kind==='model').id,task);
  const lastPreparation=await page.evaluate(task=>[...window.EDMUND_2015_B2_STAGE5_DEBUG.steps].reverse().find(step=>step.task===task&&step.kind==='preparation').id,task);
  await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),lastPreparation);
  await page.evaluate(()=>scrollTo(0,0));
  await page.locator('#stage5-next').click();
  await page.waitForFunction(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState().stepId===id,firstModel);
  await page.waitForTimeout(900);
  const modelBoundary=await page.locator(`#curation-model-${task}`).evaluate(node=>{const rect=node.getBoundingClientRect();return {top:rect.top,bottom:rect.bottom,scrollY,visible:rect.bottom>0&&rect.top<innerHeight,open:node.open};});
  assert.equal(modelBoundary.open,true,`Task ${task} opens its model essay after preparation finishes`);
  assert.equal(modelBoundary.visible,true,`Task ${task} scrolls to its model essay after preparation finishes`);
  assert.ok(modelBoundary.scrollY>0,`Task ${task} boundary performs an intentional outer-page scroll`);
  assert.ok(modelBoundary.top>=130&&modelBoundary.top<=240,`Task ${task} model starts below the fixed progress rail (top ${modelBoundary.top})`);
  await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),firstModel);
  if(task!=='B')await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.setDraft(task,`Independent Task ${task} draft remains unchanged.`),task);
  const originalDraft=(await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).drafts[task];
  const state=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
  assert.equal(state.modelReveal[task],true,`Task ${task} model opens directly from the model tab`);
  assert.equal(state.drafts[task],originalDraft,`Task ${task} model access never overwrites the learner draft`);
  const expectedUnits=await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5.models[task].units.length,task);
  assert.equal(await page.locator(`.stage5-model-${task} .stage5-model-text-unit`).count(),expectedUnits,`Task ${task} renders every sentence unit inline`);
  assert.equal(await page.locator(`#curation-model-${task}[open] .stage5-model-paper`).count(),1,`Task ${task} is one continuous essay inside the original answer-book card`);
  assert.equal(await page.locator(`.stage5-model-${task} .stage5-model-guide`).count(),0,`Task ${task} has no stacked explanation cards inside the essay`);
  const taskSteps=await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.steps.filter(step=>step.task===task),task);
  assert.equal(await page.locator('#stage5-step-jump option').count(),manifest.total,`Task ${task} exposes every Stage 5 step without a draft gate`);
  for(const step of taskSteps.filter(step=>step.kind!=='preparation')){
    const outerScrollBefore=await page.evaluate(()=>scrollY);
    await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),step.id);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
    assert.equal(await page.evaluate(()=>scrollY),outerScrollBefore,`${step.id} preserves the learner's outer reader position`);
    assert.equal((await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState())).stepId,step.id);
    assert.equal(await page.locator('#stage5-guidance > .stage5-analysis').count(),1,`${step.id} renders one polished analysis panel in the left notes window`);
    assert.equal(await page.locator('#stage5-guidance .curation-warning').count(),0,`${step.id} never falls back to missing analysis copy`);
    assert.ok((await page.locator('#stage5-guidance .stage5-analysis-title').textContent())?.trim(),`${step.id} has a pedagogical title`);
    for(const section of ['purpose','focus','parts','transfer']){
      assert.equal(await page.locator(`#stage5-guidance [data-analysis-section="${section}"]`).count(),1,`${step.id} includes ${section}`);
    }
    assert.ok(await page.locator('#stage5-guidance .stage5-analysis-part').count()>=2,`${step.id} breaks the sentence into reusable chunks`);
    assert.ok((await page.locator('#stage5-guidance .stage5-analysis-example').textContent())?.trim(),`${step.id} includes a new-context example`);
    assert.equal(await page.locator('#stage5-guidance [data-analysis-section="form-meaning"],#stage5-guidance [data-analysis-section="context-effect"],#stage5-guidance [data-analysis-section="prompt"],#stage5-guidance [data-analysis-section="limits"]').count(),0,`${step.id} omits repetitive long-form and caution blocks`);
    assert.equal((await page.locator('#stage5-guidance').innerText()).includes('注意'),false,`${step.id} has no 注意 section`);
    assert.ok((await page.locator('#stage5-guidance').innerText()).length<900,`${step.id} keeps the visible teaching note concise`);
    if(step.kind==='source-visit'){
      assert.equal(await page.locator('.stage5-source-preview').isVisible(),true,`${step.id} opens its exact source preview`);
      assert.equal(await page.locator('.stage5-source-preview').getAttribute('data-evidence-id'),step.evidenceId);
      assert.ok(await page.locator('#stage5-source-preview-body .stage5-preview-source-ink').count(),`${step.id} displays blue ink on its specific original-source content point`);
      if(step.evidenceId.startsWith('cue:'))assert.equal(await page.locator('#stage5-source-preview-body .stage5-preview-transcript').count(),1,`${step.id} uses the official listening transcript as its original source`);
    }
    if(step.kind==='source-return')assert.equal(await page.locator('.stage5-source-preview').isHidden(),true,`${step.id} returns to the model`);
  }
  for(const step of [...taskSteps.filter(step=>step.kind!=='preparation')].reverse()){
    await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),step.id);
  }
  const lastModelStep=[...taskSteps].reverse().find(step=>step.kind!=='preparation');
  await page.evaluate(id=>window.EDMUND_2015_B2_STAGE5_DEBUG.select(id),lastModelStep.id);
  await page.locator('#stage5-evidence-filter').selectOption('used');
  const expectedUsed=await page.evaluate(task=>new Set(window.EDMUND_2015_B2_STAGE5.models[task].units.flatMap(unit=>unit[3])).size,task);
  assert.equal(await page.locator('#stage5-evidence-list > li:not(.stage5-empty)').count(),expectedUsed,`Task ${task} used-evidence filter reflects the complete revealed model`);
  await page.screenshot({path:path.join(output,`task-${task.toLowerCase()}-approved-model-preview.png`),fullPage:false});
}

const beforeReload=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
await page.reload({waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG?.getState().active===true);
const afterReload=await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.getState());
assert.deepEqual(afterReload.modelReveal,beforeReload.modelReveal,'all three reveal states survive reload');
assert.deepEqual(afterReload.drafts,beforeReload.drafts,'all drafts survive model-path reload');
assert.equal(await page.locator('.answer-book > .stage5-model-disclosure').count(),3,'all three answer-book-mounted models remain after reload');

const unexpected=errors.filter(message=>!/(favicon|Writing Submission|登入|ERR_CONNECTION|Failed to load resource)/i.test(message));
assert.deepEqual(unexpected,[],`unexpected browser errors: ${unexpected.join('\n')}`);
await browser.close();

const result={ok:true,authority:'production-canonical-full-marks-target-v1',pedagogy:'English_Sentence_Structures_Pedagogical_Analysis_TC.pdf',...manifest,screenshots:3,errors};
fs.writeFileSync(path.join(root,'tmp/stage5-model-preview-result.json'),`${JSON.stringify(result,null,2)}\n`);
console.log(JSON.stringify(result,null,2));
