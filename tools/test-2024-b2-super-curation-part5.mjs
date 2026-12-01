import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const context={window:{}};vm.createContext(context);
for(const file of [
  'paper3/2024-b2/super-curation-stage1-data.js',
  'paper3/2024-b2/super-curation-stage3-data.js',
  'paper3/2024-b2/super-curation-stage4-analysis.js',
  'paper3/2024-b2/super-curation-stage4-data.js',
  'paper3/2024-b2/super-curation-stage5-data.js'
])vm.runInContext(read(file),context,{filename:file});

const stage3=context.window.EDMUND_2024_B2_SUPER_CURATION_PART3;
const stage4=context.window.EDMUND_2024_B2_STAGE4;
const stage5=context.window.EDMUND_2024_B2_STAGE5;
assert.ok(stage5,'Stage 5 data must load');
assert.equal(stage5.version,'2024-b2-stage5-v3-full-essay');
assert.equal(stage5.authority,'2024_B2_Full_Marks_Target_Model_Essays.md');
assert.equal(Object.hasOwn(stage5,'authorityLabel'),false,'the removed teacher-authority label must not be published in Stage 5 data');
assert.equal(stage5.steps.length,127,'derived Stage 5 sequence count changed');
assert.equal(new Set(stage5.steps.map(step=>step.id)).size,127,'every Stage 5 step ID must be stable and unique');
assert.equal(stage5.steps.at(-1).id,'2024-writing-stage-complete');
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,spec])=>[task,spec.ledger.length])),{A:8,B:9,C:9});
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,spec])=>[task,spec.units.length])),{A:8,B:11,C:8});

const briefFields=['taskNumber','title','writer','role','reader','purpose','genre','tone','requiredContent','sourceRequirements','evidenceCategories','structure','openingRequirements','closingRequirements','formattingRequirements','prohibitedContent','commonErrors'];
const promptFields=['id','type','promptTitle','mainInstruction','additionalGuidance','requiredEvidence','prohibitedEvidence','suggestedStructure','relevantChecklist','draftTarget','modelDependency','sourceReferenceAction','completionRule'];
const evidenceIds=new Set(stage4.evidence.map(item=>item.id));
const cueIds=new Set(stage3.cues.map(item=>item.id));
const sourceSteps=stage5.steps.filter(step=>step.type==='source');
for(const [task,spec] of Object.entries(stage5.tasks)){
  for(const field of briefFields)assert.ok(spec[field]!==undefined&&spec[field]!==null&&spec[field]!=='' ,`Task ${task} brief missing ${field}`);
  assert.equal(spec.requiredContent.length,spec.ledger.length,`Task ${task} content brief and ledger differ`);
  assert.equal(spec.contentLedger.length,spec.ledger.length,`Task ${task} structured content ledger differs`);
  assert.deepEqual(Object.keys(spec.checklist),[],`Task ${task} must not expose an unsolicited writing checklist`);
  const modelIds=new Set(spec.units.map(unit=>unit.id));
  for(const row of spec.ledger){
    assert.match(row[0],new RegExp(`^2024-${task}-`),`${row[0]} is not a stable task content ID`);
    assert.ok(row[1]&&row[2]&&row[3]&&row[4]&&row[5],`${row[0]} lacks purpose/source/page/phrase`);
    assert.equal(row[10],true,`${row[0]} must be marked mandatory`);
    assert.ok(modelIds.has(row[12]),`${row[0]} maps to missing model unit ${row[12]}`);
  }
  for(const row of spec.contentLedger)for(const field of ['contentId','task','purpose','sourceEvidenceId','sourceTitle','sourcePage','exactSourcePhrase','confirmed','replacesEarlierInformation','mustBeParaphrased','mandatory','suggestedLocation','modelUnitId','modelText','overstatementRisk'])assert.ok(Object.hasOwn(row,field),`${row.contentId} structured ledger missing ${field}`);
  for(const unit of spec.units){
    for(const field of ['communicativePurpose','taskRelationship','structuralPosition','toneRationale','transformation','languageFeature','commonMistakeAvoided','reasonableAlternative'])assert.ok(unit[field],`${unit.id} guide missing ${field}`);
    for(const phrase of unit.structurePhrases)assert.ok(unit.text.includes(phrase),`${unit.id} structure phrase must be exact model text: ${phrase}`);
    for(const keyword of unit.keywords)assert.ok(unit.text.includes(keyword),`${unit.id} keyword must be exact model text: ${keyword}`);
    for(const id of unit.evidenceIds)assert.ok(evidenceIds.has(id),`${unit.id} references missing evidence ${id}`);
    for(const id of unit.cueIds)assert.ok(cueIds.has(id),`${unit.id} references missing cue ${id}`);
    for(const field of ['function','form','transfer','limit'])assert.ok(unit.guideTc?.[field],`${unit.id} Traditional Chinese guide missing ${field}`);
  }
}
for(const step of stage5.steps){for(const field of promptFields)assert.ok(Object.hasOwn(step,field),`${step.id} prompt missing ${field}`);}
for(const step of sourceSteps){
  const reference=step.sourceReferenceAction;
  assert.ok(reference,`${step.id} has no source-reference record`);
  assert.ok(reference.phrase&&reference.sourceTitle&&reference.page,`${step.id} source route is incomplete`);
  if(reference.kind==='evidence')assert.ok(evidenceIds.has(reference.evidenceId),`${step.id} routes to missing Stage 4 evidence`);
  else assert.ok(cueIds.has(reference.evidenceId.replace(/^cue-/,'')),`${step.id} routes to missing Stage 3 cue`);
}
const forbidden2025=['Wellness Month','Melissa Henley','John Duncan','Dr Chan','Sports Day at the Beach'];
const serialized=JSON.stringify(stage5);
for(const text of forbidden2025)assert.equal(serialized.includes(text),false,`2025 reference content leaked into 2024 Stage 5: ${text}`);

const controller=read('paper3/2024-b2/super-curation.js');
for(const token of ['STORAGE_SCHEMA = 6','writingTaskStepIds','writingReachedModelUnits','writingSourceOrigin','stage5SourceReferences','requestAnimationFrame(()=>scrollTo','寫作功能','形式與語意','可遷移句型','完整參考範文'])assert.ok(controller.includes(token),`Stage 5 controller missing ${token}`);
assert.match(controller,/\['instruction','categorize','podcast','data','writing'\]/,'all five stages must stay freely accessible');
assert.doesNotMatch(controller,/if\s*\(.*stage4Complete.*\)\s*return/,'Stage 5 must not be navigation-gated by Stage 4');
for(const text of ['Planning notes','Your independent draft','locally saved','Task fulfilment','Draft first','Reveal teacher-created draft model','Compare decisions, not wording','Transfer my Task'])assert.equal(controller.includes(text),false,`removed Stage 5 UI leaked into controller: ${text}`);
for(const text of ['精準度與限制','教師擬寫參考範文（高水平目標；非官方 HKEAA 答案）'])assert.equal(controller.includes(text),false,`removed Stage 5 label leaked into controller: ${text}`);
assert.equal(controller.includes('項已核實原文支援'),false,'redundant verified-source count must not be rendered');
assert.deepEqual([...new Set(stage5.steps.map(step=>step.type))],['overview','model','source','return','complete']);
assert.equal(sourceSteps.length,48);
const css=read('paper3/2024-b2/super-curation.css');
for(const token of ['.curation-writing-workspace','.curation-writing-model .curation-model-unit{display:block}','.curation-writing-structure{background:#e8dafa','.curation-writing-source-card header button','.curation-bank-entry.curation-bank-used .curation-bank-ink','.curation-writing-source-used.curation-navy-ink','@media(prefers-reduced-motion:reduce)'])assert.ok(css.includes(token),`Stage 5 CSS missing ${token}`);
const html=read('paper3/2024-b2/index.html');
assert.match(html,/super-curation-stage5-data\.js\?v=20261130-stage5-v5-no-support-count/);
assert.match(html,/super-curation\.js\?v=20261201-cumulative-stage-projection-v1/);
console.log(`2024 B2 Part 5 static audit passed · ${stage5.steps.length} steps · ${Object.values(stage5.tasks).reduce((sum,spec)=>sum+spec.units.length,0)} units · ${Object.values(stage5.tasks).reduce((sum,spec)=>sum+spec.ledger.length,0)}/26 content points · ${sourceSteps.length} exact source-reference routes`);
