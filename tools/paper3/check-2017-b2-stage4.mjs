#!/usr/bin/env node

import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const authorityPath = 'docs/paper3/sources/2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md';
const authorityText = read(authorityPath);
const dataText = read('paper3/2017-b2/super-curation-stage4-data.js');
const controller = read('paper3/2017-b2/super-curation.js');
const builder = read('paper3/2017-b2/super-curation-stage4.js');
const styles = read('paper3/2017-b2/super-curation.css');
const html = read('paper3/2017-b2/index.html');
const context = {window:{}};
vm.createContext(context);
vm.runInContext(dataText,context,{filename:'super-curation-stage4-data.js'});
const data = context.window.EDMUND_2017_B2_SUPER_CURATION_PART4;

assert.ok(data);
assert.equal(data.version,'2017-b2-stage4-v2');
assert.equal(data.analysisSource.sha256,crypto.createHash('sha256').update(authorityText).digest('hex'));
assert.equal(data.analysisSource.sha256,'beabdbceff8015f8c4095984de083a13eb9da4d042a5f407f689f2ddc0182d6b');
assert.equal(data.analysisRecords.length,424);
assert.equal(data.dataRecords.length,278);
assert.equal(data.analysisRecords.filter(item=>item.scope==='qab').length,11);
assert.equal(data.analysisRecords.filter(item=>item.scope==='recording').length,135);
assert.equal(data.editorialRecords.length,23);
assert.equal(data.sources.length,17);
assert.equal(data.routes.length,6);
assert.equal(data.reviews.length,2);
assert.equal(new Set(data.analysisRecords.map(item=>item.id)).size,424);
assert.equal(new Set(data.sources.map(item=>item.id)).size,17);
assert.equal(new Set(data.routes.map(item=>item.id)).size,6);
assert.equal(new Set(data.reviews.map(item=>item.id)).size,2);
assert.equal(data.sources.filter(item=>Number.isFinite(item.stage4Order)).length,12);
assert.deepEqual(Array.from(data.sources.filter(item=>Number.isFinite(item.stage4Order)).sort((a,b)=>a.stage4Order-b.stage4Order),item=>item.id),[
  'df-concept-email','df-concept-plan','df-mari-email','df-ripple-email','df-norman-query','df-alison-reply','df-forwarding-email','df-skype-chat','df-real-estate-article','df-flora-extract','df-team-minutes','df-mariana-profile'
]);
assert.deepEqual(Array.from(data.sources.filter(item=>item.page===8),item=>item.id),['df-norman-query','df-alison-reply','df-forwarding-email']);
for(const record of data.analysisRecords){
  assert.ok(record.heading && record.quote && record.type >= 1 && record.type <= 6,`${record.id}: core authority fields`);
  assert.ok(record.translation,`${record.id}: Chinese translation/explanation`);
  assert.equal(record.analysis.length,4,`${record.id}: all four authored analysis lines`);
  assert.ok(record.analysis.every(item=>item.label && item.text),`${record.id}: populated analysis`);
  assert.ok(record.decision,`${record.id}: answer decision`);
}
for(const source of data.sources){
  for(const key of ['id','page','printedPage','dom','title','type','writer','audience','date','chronology']) assert.notEqual(source[key],undefined,`${source.id}: ${key}`);
  assert.ok(Array.isArray(source.provisionalTasks) && Array.isArray(source.revisedTasks));
}
for(const route of data.routes) for(const key of ['id','origin','trigger','destination','reason']) assert.ok(route[key],`${route.id}: ${key}`);

const ordered = ['super-curation-stage1-data.js','super-curation-stage2-data.js','super-curation-stage3-data.js','super-curation-stage4-data.js','super-curation-stage4.js','super-curation.js'].map(name=>html.indexOf(name));
assert.ok(ordered.every(index=>index>=0));
assert.deepEqual(ordered,[...ordered].sort((a,b)=>a-b));
for(const token of ['const STORAGE_SCHEMA = 6','dataStepId','dataCompletedIds','dataVisitedIds','dataClassificationRevisions','stage4Complete','stage4PrerequisitesRecovered','function renderData','function syncDataAnnotations','function installDataInlineMarks','curation-data-inline','podcast-reading','function writingStageStatus','Stage 5 已實作','completeStagesOneToFourForWriting','edmund:2017-b2-stage5-open','remainingBeforeFinal']) assert.ok(controller.includes(token),`controller missing ${token}`);
assert.doesNotMatch(controller,/尚未實作|尚未開放/,'implemented Stage 5 must never be labelled unavailable');
for(const token of ['exact-normalized','exact-authored-range','contextual-authority','visual-authority','authoredRanges','ranges:group.ranges','activeSources','stage4Order','podcastReadingStep','podcastReadingSteps','reviewSteps','activeRecordUnits','unresolved','ambiguous','routePairs','originStage4StepId']) assert.ok(builder.includes(token),`builder missing ${token}`);
for(const token of ['2017 Part 4','.curation-data-inline','box-decoration-break:clone','curation-data-inline-focus','.curation-analysis-lines','.curation-data-source-stamps','@media(prefers-reduced-motion:reduce)','@media print']) assert.ok(styles.includes(token),`styles missing ${token}`);
assert.match(html,/recording-transcript-source\.js\?v=2017-partb-source-v2/);
assert.match(html,/super-curation-stage3-data\.js\?v=2017-part3-v4/);
assert.match(html,/super-curation-stage4-data\.js\?v=2017-part4-v13/);
assert.match(html,/super-curation-stage4\.js\?v=2017-part4-v14/);
assert.match(html,/super-curation\.js\?v=2017-part4-v20/);
assert.match(html,/super-curation\.css\?v=2017-part4-v12/);
assert.match(builder,/type6AuthorityUnits:type6AuthorityRecords\.length/);
assert.match(controller,/curation-type6-diagnostics/);
assert.match(controller,/dataType6Units/);
assert.match(controller,/recordingType6Units/);
assert.doesNotMatch(controller,/stamp\.append\(el\('b',[^\n]+(?:已確認|已更新|已修訂)/);
assert.doesNotMatch(styles,/curation-data-source-stamps b/);
for(const forbidden of ['Nico Lin','Wellness Month','Teen NetChef TV','William Puddle']) assert.ok(!dataText.includes(forbidden),`2025/2018 content leaked: ${forbidden}`);
assert.match(html,/Sources of materials will be acknowledged at a later stage\./);

console.log(JSON.stringify({ok:true,authorityUnits:424,dataUnits:278,editorialUnits:23,sources:17,routes:6,reviews:2,sha256:data.analysisSource.sha256},null,2));
