import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const context={window:{}};vm.createContext(context);
for(const file of ['paper3/2024-b2/super-curation-stage4-analysis.js','paper3/2024-b2/super-curation-stage4-data.js'])vm.runInContext(read(file),context,{filename:file});
const authority=context.window.EDMUND_2024_B2_STAGE4_ANALYSIS,stage4=context.window.EDMUND_2024_B2_STAGE4;
assert.ok(authority&&stage4,'Stage 4 authority and lesson must load');
assert.equal(authority.recordCount,301,'every direct-source analysis unit must be present');
assert.equal(authority.records.length,301);
assert.equal(stage4.sources.length,10,'nine substantive sources plus the ending-notice source');
assert.equal(stage4.evidence.length,301,'one evidence record per authored analysis unit');
assert.equal(stage4.steps.length,329,'orientation, source intros, 301 decisions, three Podcast reviews, five progressive revisions, detours/returns, audit and terminal step');
assert.equal(stage4.steps.filter(step=>step.kind==='routeVisit').length,3);
assert.equal(stage4.steps.filter(step=>step.kind==='routeReturn').length,3);
assert.equal(stage4.steps.filter(step=>step.kind==='classificationRevision').length,5);
assert.equal(stage4.steps.filter(step=>step.kind==='podcastReview').length,3);
const evidenceSteps=stage4.steps.filter(step=>step.kind==='evidence');
assert.equal(evidenceSteps.length,301,'each analysis unit appears once in the source-continuous sequence');
assert.ok(stage4.evidence.every(item=>item.groupTask===item.task),'context units must not inherit a fake task from neighbouring sentences');
const expectedRoute=['2024-source-company-handbook','2024-source-radio-transcript','2024-source-sms','2024-source-staff-minutes','2024-source-shane-email','2024-source-booking-calendar','2024-source-david-biography','2024-source-sydney-times','2024-source-yacht-brochure','2024-source-data-file-ending'];
assert.deepEqual(Array.from(stage4.sourceRoute,item=>item.sourceId),expectedRoute,'declared source route must match the approved 2024 arrangement');
assert.deepEqual(Array.from(stage4.sourceRoute,item=>item.phase),['A','A','A','A','B','B','B','C','C','final'],'route phase must remain separate from sentence task');
const evidenceRuns=[];
for(const step of evidenceSteps)if(evidenceRuns.at(-1)!==step.sourceId)evidenceRuns.push(step.sourceId);
assert.deepEqual(evidenceRuns,expectedRoute,'each opened source must be completed in one uninterrupted evidence run');
for(const source of stage4.sources){
  const semantic=Array.from(evidenceSteps.filter(step=>step.sourceId===source.id),step=>step.semantic);
  assert.deepEqual(semantic,[...semantic].sort((a,b)=>a-b),`original source-line order must be preserved for ${source.id}`);
}
assert.match(stage4.steps[0].title,/完整讀完一份來源/,'orientation must explain source continuity');
const reviews=stage4.steps.filter(step=>step.kind==='podcastReview');
assert.deepEqual(Array.from(reviews,step=>step.podcastField),['review-findings','compensation','fishing-tour']);
for(const [sourceId,reviewId] of [['2024-source-staff-minutes','2024-data-podcast-review-task-a'],['2024-source-david-biography','2024-data-podcast-review-task-b'],['2024-source-sydney-times','2024-data-podcast-review-task-c']]){
  const sourceLast=Math.max(...stage4.steps.map((step,index)=>step.kind==='evidence'&&step.sourceId===sourceId?index:-1));
  assert.equal(stage4.steps[sourceLast+1].id,reviewId,`${reviewId} must immediately follow its complete starting source`);
}
const firstSourceIndex=new Map(expectedRoute.map((id,index)=>[id,index]));
for(const step of stage4.steps.filter(item=>item.kind==='routeVisit')){
  const triggerSource=stage4.evidence.find(item=>item.id===step.routeFrom)?.sourceId;
  assert.ok(firstSourceIndex.get(step.routeTo)<firstSourceIndex.get(triggerSource),`${step.id} may only detour to an already-read source`);
  assert.equal(stage4.steps[stage4.steps.indexOf(step)+1].kind,'routeReturn',`${step.id} must return immediately to its stable trigger`);
}
const revisionQuotes=Array.from(stage4.steps.filter(step=>step.kind==='classificationRevision'),step=>step.quote);
assert.deepEqual(revisionQuotes,['A → A + B','A + B → A + B + C','B → B + C','C → A + C','A + C → A + B + C'],'document classifications must revise only at the exact first cross-task evidence');
assert.equal(stage4.version,'2024-b2-stage4-v4-task-lines');
assert.ok(stage4.migratesFrom.includes('2024-b2-stage4-v2-task-first'),'v2 Stage 4 state must remain migratable');
assert.ok(stage4.migratesFrom.includes('2024-b2-stage4-v3-source-continuous'),'v3 Stage 4 state must migrate by stable ID into the corrected route');
assert.equal(new Set(stage4.sources.map(item=>item.id)).size,stage4.sources.length,'source IDs must be unique');
assert.equal(new Set(stage4.evidence.map(item=>item.id)).size,stage4.evidence.length,'evidence IDs must be unique');
assert.equal(new Set(stage4.steps.map(item=>item.id)).size,stage4.steps.length,'step IDs must be unique');
for(const record of authority.records){
  for(const key of ['id','evidenceId','sourceId','heading','originalType','answerDecision','whatItSays','whyUseful','whyDecision','answerHandling','rawMarkdown','rawSha256'])assert.ok(record[key],`${record.id} missing ${key}`);
  assert.ok(record.excerpt||record.visualObservation,`${record.id} missing source unit`);
  assert.equal(crypto.createHash('sha256').update(record.rawMarkdown).digest('hex'),record.rawSha256,`${record.id} raw hash mismatch`);
}
const external=authority.sourcePath;
assert.ok(fs.existsSync(external),'authority source file must remain available for audit');
const externalText=fs.readFileSync(external,'utf8');
assert.equal(crypto.createHash('sha256').update(externalText).digest('hex'),authority.authoritySha256,'authority file changed without regeneration');
const lines=externalText.split(/\r?\n/);
for(const record of authority.records)assert.equal(lines.slice(record.authorityLine-1,record.authorityEndLine).join('\n'),record.rawMarkdown,`${record.id} is not a byte-for-byte authority block`);
assert.equal(JSON.stringify([...new Set(Array.from(authority.records,item=>item.sourceId))].sort()),JSON.stringify(Array.from(stage4.sources,item=>item.id).sort()),'source inventory and authority coverage differ');
assert.ok(stage4.evidence.every(item=>item.type>=1&&item.type<=6),'semantic type must be stored independently');
assert.equal(stage4.evidence.filter(item=>item.addToBank).length,65,'the curated bank must exclude the 42 provisional, obsolete or not-for-writing raw sentences');
assert.ok(stage4.evidence.filter(item=>item.addToBank).every(item=>item.type<=3&&item.task),'only Task A/B/C direct evidence can enter the bank');
const authorityById=new Map(Array.from(authority.records,record=>[record.id,record]));
assert.ok(stage4.evidence.filter(item=>item.addToBank).every(item=>!/只用來判斷證據狀態|不寫入|完全省略|只作指路|只供理解|只控制語氣|不要寫入|排除/.test(authorityById.get(item.analysisId).answerDecision)),'bank entries must agree with the authored answer decision');
const html=read('paper3/2024-b2/index.html');
assert.match(html,/super-curation-stage4-analysis\.js/);assert.match(html,/super-curation-stage4-data\.js/);assert.match(html,/Sources of materials used in this paper will be acknowledged/);
const controller=read('paper3/2024-b2/super-curation.js');
assert.match(controller,/\['instruction','categorize','podcast','data','writing'\]/,'all five implemented stages must be freely accessible');
assert.match(controller,/activateStage\('writing'\)/,'the terminal Stage 4 action must open implemented Stage 5');
assert.match(controller,/const dataCutoff = \(\) => stageProjectionCutoff\('data',dataSteps/,'Stage 5 must project all Stage 4 annotations without changing Stage 4 state');
console.log('2024 B2 Part 4 static authority, inventory, ledger and controller regression passed');
