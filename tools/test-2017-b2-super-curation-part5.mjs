import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import { paper3TopicRoute } from '../paper3-writing-topics.mjs';

const root=new URL('../',import.meta.url);
const context={window:{}};vm.createContext(context);
for(const file of [
  'paper3/2017-b2/recording-transcript-source.js',
  'paper3/2017-b2/super-curation-stage3-data.js',
  'paper3/2017-b2/super-curation-stage4-data.js',
  'paper3/2017-b2/super-curation-stage5-data.js'
])vm.runInContext(fs.readFileSync(new URL(file,root),'utf8'),context,{filename:file});

const stage3=context.window.EDMUND_2017_B2_SUPER_CURATION_PART3;
const stage4=context.window.EDMUND_2017_B2_SUPER_CURATION_PART4;
const stage5=context.window.EDMUND_2017_B2_STAGE5;
assert(stage3&&stage4&&stage5,'Stages 3–5 teaching data must load');
const modelAuthority=fs.readFileSync(new URL('docs/paper3/2017_B2_Full_Marks_Target_Model_Essays.md',root),'utf8').replace(/\r\n/g,'\n');
assert.equal(crypto.createHash('sha256').update(modelAuthority).digest('hex'),'4306a766e7996fda13b20386db5e2eae8a18dac8438a92a4d60e8af3fc5596ef','retained model authority must remain byte-exact');
function authorityModel(taskNumber,nextTaskNumber){
  const start=`## Task ${taskNumber}\n`,end=nextTaskNumber?`\n## Task ${nextTaskNumber}\n`:null;
  const section=modelAuthority.slice(modelAuthority.indexOf(start)+start.length,end?modelAuthority.indexOf(end):undefined).trim();
  return section.replace(/^### [^\n]+\n+/,'').replace(/\n+\*\*Word count:\*\*[\s\S]*$/,'').replace(/ {2}\n/g,'\n').trim();
}
assert.equal(stage5.version,'2017-b2-stage5-v10');
assert.equal(stage5.stateSchema,4);
assert.equal(stage5.steps.length,151);
assert.equal(new Set(stage5.steps.map(step=>step.id)).size,151,'Stage 5 step IDs must be stable and unique');
assert.equal(stage5.steps[0].id,'2017-writing-introduction');
assert.equal(stage5.steps.at(-1).id,'2017-writing-stage-complete');
assert.deepEqual([...new Set(stage5.steps.map(step=>step.type))].sort(),['complete','draft','introduction','model','model-reveal','model-source','model-return','revise','submit'].sort(),'Only the retained writing, model, source/return, revision and submission steps may appear');
assert.equal(stage5.steps.filter(step=>step.type==='model-source').length,53,'Every model evidence reference needs an explicit source visit');
assert.equal(stage5.steps.filter(step=>step.type==='model-return').length,53,'Every source visit needs an explicit return step');
for(const task of ['A','B','C'])for(const type of ['analysis','plan','check'])assert.equal(stage5.steps.some(step=>step.task===task&&step.type===type),false,`Task ${task} ${type} screen must remain removed`);
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,spec])=>[task,{
  taskNumber:spec.taskNumber,units:spec.model.units.length,content:spec.content.length,checks:spec.checks.content.length+spec.checks.genre.length,wordCount:spec.model.wordCount
}])),{
  A:{taskNumber:8,units:14,content:11,checks:8,wordCount:211},
  B:{taskNumber:9,units:9,content:8,checks:8,wordCount:145},
  C:{taskNumber:10,units:8,content:8,checks:8,wordCount:111}
});

const authorityIds=new Set(stage4.analysisRecords.map(record=>record.id));
const cueIds=new Set(stage3.podcastCues.map(cue=>cue.id));
const requiredBriefFields=['task','taskNumber','title','writer','role','reader','purpose','genre','tone','sourceRequirements','evidenceCategories','structure','openingRequirements','closingRequirements','formattingRequirements','prohibitedContent','commonErrors','submissionTarget','nativeFields'];
for(const [task,spec] of Object.entries(stage5.tasks)){
  for(const field of requiredBriefFields)assert(field in spec,`Task ${task} brief missing ${field}`);
  assert.match(spec.exactTask,/Write (?:a summary|an overview|a letter)/);
  assert.equal(spec.model.authority,'teacher-created-draft');
  assert(spec.model.units.length>=8);
  const unitIds=new Set(spec.model.units.map(unit=>unit.id));
  for(const unit of spec.model.units){
    assert(unit.text.trim(),`${unit.id} model text is empty`);assert(['heading','sentence'].includes(unit.kind));assert(Number.isInteger(unit.paragraph));
    assert.deepEqual(Object.keys(unit.guide).sort(),['context','effect','formMeaning','pattern','purpose'].sort(),`${unit.id} guide fields`);
    for(const key of Object.keys(unit.guide))assert(unit.guide[key].trim(),`${unit.id} guide ${key} is empty`);
    for(const evidenceId of unit.evidence)assert(authorityIds.has(evidenceId)||cueIds.has(evidenceId),`${unit.id} has unknown evidence ${evidenceId}`);
  }
  for(const row of spec.content){
    assert.match(row.id,new RegExp(`^2017-${task}-`));
    assert(unitIds.has(row.modelUnit),`${row.id} maps to missing model unit`);
    assert(row.evidence.length,`${row.id} has no evidence`);
    for(const evidenceId of row.evidence)assert(authorityIds.has(evidenceId)||cueIds.has(evidenceId),`${row.id} has unknown evidence ${evidenceId}`);
  }
  for(const step of stage5.steps.filter(step=>step.task===task&&step.unitId))assert(unitIds.has(step.unitId),`${step.id} maps to a missing model unit`);
  assert.equal(new Set(spec.nativeFields).size,spec.nativeFields.length);
  assert.equal(spec.checks.content.length,4);
  assert.equal(spec.checks.genre.length,4);
  const taskNumber=spec.taskNumber,nextTaskNumber=taskNumber<10?taskNumber+1:null;
  const blocks=[];let paragraph=-1;
  for(const unit of spec.model.units){if(unit.kind==='heading'){if(!(task!=='C'&&unit.id.endsWith('H1')))blocks.push(unit.text);paragraph=-1;}else if(unit.paragraph!==paragraph){blocks.push(unit.text);paragraph=unit.paragraph;}else blocks[blocks.length-1]+=` ${unit.text}`;}
  if(task!=='C')assert.equal(spec.model.units[0].text,spec.model.title);
  assert.equal(blocks.join('\n\n'),authorityModel(taskNumber,nextTaskNumber),`Task ${task} runtime model must match the supplied 2017 model authority exactly`);
}

const controller=fs.readFileSync(new URL('paper3/2017-b2/super-curation-stage5.js',root),'utf8');
for(const required of [
  "const STORAGE='edmund-paper3-2017-b2-writing-v1'",
  'guardedStepId',
  'taskModelProgress',
  'curation-writing-bank-group',
  'curation-writing-bank-ink',
  'curation-model-keyword',
  'curation-model-structure',
  'curation-writing-source-preview',
  'preparePreviewInk',
  'applyPreviewGeometry',
  'mountPaper3Writing',
  '180',
  '儲存空間不足',
  "new CustomEvent('edmund:2017-b2-stage5-open')",
  'Stages 1–4 已標記完成',
  '完整範文保持可讀'
])assert(controller.includes(required),`Stage 5 controller missing ${required}`);
for(const forbiddenLabel of ['可遷移｜','限制｜','遷移及限制','寫作提示'])assert.equal(controller.includes(forbiddenLabel),false,`Removed sentence-analysis label remains: ${forbiddenLabel}`);
for(const unit of Object.values(stage5.tasks).flatMap(spec=>spec.model.units)){
  assert.equal('transfer' in unit.guide,false,`${unit.id} retains transfer field`);
  assert.equal('limits' in unit.guide,false,`${unit.id} retains limits field`);
}
assert.match(stage5.authority.pedagogy,/English_Sentence_Structures_Pedagogical_Analysis_TC\.pdf/);
const mainController=fs.readFileSync(new URL('paper3/2017-b2/super-curation.js',root),'utf8');
for(const required of ['completeStagesOneToFourForWriting','edmund:2017-b2-stage5-open','state.dataCompletedIds = dataSteps.map','state.stage4Complete = true'])assert(mainController.includes(required),`main controller missing Stage 5 promotion: ${required}`);
for(const forbidden of ['step.type===\'analysis\'','step.type===\'plan\'','step.type===\'check\''])assert.equal(controller.includes(forbidden),false,`Removed preparation screen was restored: ${forbidden}`);

const html=fs.readFileSync(new URL('paper3/2017-b2/index.html',root),'utf8');
for(const required of ['super-curation-stage5.css?v=2017-part5-v8','super-curation-stage5-data.js?v=2017-part5-v10','super-curation-stage5.js?v=2017-part5-v16','super-curation.js?v=2017-part4-v19'])assert(html.includes(required));
assert.equal(paper3TopicRoute('paper3-2017-b2-task-8'),'/paper3/2017-b2/?curation=1&stage=writing&task=A');
assert.equal(paper3TopicRoute('paper3-2017-b2-task-9'),'/paper3/2017-b2/?curation=1&stage=writing&task=B');
assert.equal(paper3TopicRoute('paper3-2017-b2-task-10'),'/paper3/2017-b2/?curation=1&stage=writing&task=C');
assert.equal(paper3TopicRoute('paper3-2018-b2-task-8'),'dse-paper3-analysis.html#2018-b2-task-8');

console.log('2017 B2 Super Curation Stage 5 static audit: PASS · 151 steps · 31 sentence/heading units · 53 automatic source visits/returns · 27 content points');
