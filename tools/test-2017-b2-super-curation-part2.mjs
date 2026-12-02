import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname,'..');
const read = relative => fs.readFileSync(path.join(root,relative),'utf8');
const dataPath = 'paper3/2017-b2/super-curation-stage2-data.js';
const controllerPath = 'paper3/2017-b2/super-curation.js';
const mappingPath = 'docs/paper3/2017_B2_PART2_SOURCE_MAPPING.md';

const context = {window:{}};
vm.createContext(context);
vm.runInContext(read(dataPath),context,{filename:dataPath});
const lesson = context.window.EDMUND_2017_B2_SUPER_CURATION_PART2;
assert.ok(lesson,'Part 2 lesson data must be exported');
assert.equal(lesson.version,'2017-b2-part2-v1');
assert.equal(lesson.steps.length,16,'Part 2 must contain 15 classification decisions plus completion');
assert.equal(lesson.steps.filter(step => !step.final).length,15);
assert.equal(lesson.steps.filter(step => step.final).length,1);
assert.equal(lesson.steps.at(-1).id,'2017-category-complete');

const ids = lesson.steps.map(step => step.id);
assert.equal(new Set(ids).size,ids.length,'Part 2 IDs must be unique');
assert.ok(ids.every(id => /^2017-category-[a-z0-9-]+$/.test(id)),'Part 2 must use stable 2017-category-* IDs');
assert.deepEqual(Array.from(lesson.steps,step => step.order),Array.from({length:16},(_,index) => index+1),'presentation order must be explicit');

const html = read('paper3/2017-b2/index.html');
for (const step of lesson.steps) {
  assert.ok(Number.isInteger(step.page) && step.page >= 3 && step.page <= 11,`${step.id} has an invalid Data File page`);
  assert.ok(Number.isInteger(step.sourcePage) && step.sourcePage >= 25 && step.sourcePage <= 33,`${step.id} has an invalid printed source page`);
  assert.ok(step.selector,`${step.id} has no DOM target`);
  assert.ok(step.title && step.documentTitle && step.documentType,`${step.id} has incomplete document identity`);
  assert.ok(step.writer && step.intendedReader && step.date,`${step.id} has incomplete source metadata`);
  assert.ok(step.sourceReference,`${step.id} has no Part 1 provenance route`);
  assert.ok(Array.isArray(step.initialTasks) && Array.isArray(step.possibleFinalTasks),`${step.id} has invalid task arrays`);
  assert.ok(step.initialExplanation && step.verificationReminder && step.revisionGuidance && step.risk,`${step.id} has incomplete provisional teaching copy`);
}

assert.ok(lesson.steps.some(step => step.initialTasks.includes('A')),'Task A must be represented');
assert.ok(lesson.steps.some(step => step.initialTasks.includes('B')),'Task B must be represented');
assert.ok(lesson.steps.some(step => step.initialTasks.includes('C')),'Task C must be represented');
assert.ok(lesson.steps.some(step => step.initialTasks.length > 1),'multi-task classification must be represented');
assert.equal(lesson.steps.filter(step => step.uncertain).length,2,'two Jade Islands note headings must start unconfirmed');
assert.equal(lesson.steps.filter(step => step.page === 3 && !step.final).length,5,'the note sheet and four authentic headings must each be planned');

for (const fragment of [
  'super-curation-stage1-data.js?v=2017-part1-v1',
  'super-curation-stage2-data.js?v=2017-part2-v1',
  'super-curation-stage3-data.js?v=2017-part3-v4',
  'super-curation-stage4-data.js?v=2017-part4-v13',
  'super-curation-stage4.js?v=2017-part4-v14',
  'super-curation-stage5-data.js?v=2017-part5-v10',
  'super-curation.js?v=2017-part4-v20',
  'super-curation-stage5.js?v=2017-part5-v16'
]) assert.ok(html.includes(fragment),`reader boot order is missing ${fragment}`);
assert.ok(html.indexOf('super-curation-stage1-data.js') < html.indexOf('super-curation-stage2-data.js'));
assert.ok(html.indexOf('super-curation-stage2-data.js') < html.indexOf('super-curation-stage3-data.js'));
assert.ok(html.indexOf('super-curation-stage3-data.js') < html.indexOf('super-curation-stage4-data.js'));
assert.ok(html.indexOf('super-curation-stage4-data.js') < html.indexOf('super-curation-stage4.js'));
assert.ok(html.indexOf('super-curation-stage4.js') < html.indexOf('super-curation-stage5-data.js'));
assert.ok(html.indexOf('super-curation-stage5-data.js') < html.indexOf('super-curation.js?v=2017-part4-v20'));
assert.ok(html.indexOf('super-curation.js?v=2017-part4-v20') < html.indexOf('super-curation-stage5.js'));

const controller = read(controllerPath);
for (const token of [
  'const STORAGE_SCHEMA = 6',
  "categorySequenceVersion:categorization.version",
  "currentStage:'instruction'",
  'categoryStepId',
  'categoryCompletedIds',
  'categorySelections',
  'originalTasks:[...step.initialTasks]',
  'stage2Complete',
  '[1,2,3,4,5,STORAGE_SCHEMA].includes(stored.schema)',
  "state.currentStage = 'categorize'",
  'Stage 3 尚未進入'
]) assert.ok(controller.includes(token),`controller is missing ${token}`);
assert.ok(controller.includes('button.disabled = index > 4'),'base controller keeps all five stage buttons reachable; the isolated Stage 5 runtime owns the writing-stage prerequisite gate');
assert.ok(!controller.includes('完成 Part 1 後開始'),'Stage 2 must not carry an unauthorized Part 1 completion restriction');

const styles = read('paper3/2017-b2/super-curation.css');
for (const selector of ['.curation-document-meta','.curation-task-controls','.curation-category-stamp.task-A','.curation-category-stamp.task-B','.curation-category-stamp.task-C','.curation-category-stamp.is-uncertain']) assert.ok(styles.includes(selector),`styles are missing ${selector}`);

const mapping = read(mappingPath);
for (const id of ids) assert.ok(mapping.includes(`\`${id}\``),`Part 2 source mapping is missing ${id}`);

const combined = [read(dataPath),controller,styles].join('\n');
for (const phrase of ['Wellness Month','Sports Day at the Beach','Nico Lin','Mr John Duncan']) assert.ok(!combined.includes(phrase),`2017 Part 2 leaked 2025 content: ${phrase}`);

assert.equal(read('paper3/2017-b2/super-curation-stage1-data.js').includes('2017-b2-part1-v1'),true,'Part 1 teaching data must remain intact');
console.log('2017 B2 Super Curation Part 2 static regression valid: 15 classifications plus completion.');
