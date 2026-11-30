import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname,'..');
const read = relative => fs.readFileSync(path.join(root,relative),'utf8');
const dataPath = 'paper3/2024-b2/super-curation-stage1-data.js';
const controllerPath = 'paper3/2024-b2/super-curation.js';
const mappingPath = 'docs/paper3/2024_B2_PART1_SOURCE_MAPPING.md';

const context = {window:{}};
vm.createContext(context);
vm.runInContext(read(dataPath),context,{filename:dataPath});
const lesson = context.window.EDMUND_2024_B2_SUPER_CURATION_PART1;
assert.ok(lesson,'Part 1 lesson data must be exported');
assert.equal(lesson.version,'2024-b2-part1-v1');
assert.equal(lesson.steps.length,40,'Part 1 must contain the audited 40-step sequence');
assert.equal(lesson.steps.filter(step => step.sourceJump).length,6,'Part 1 must contain six source routes');
assert.deepEqual(
  Array.from(lesson.steps.filter(step => step.point),step => `${step.task}${step.point}`),
  ['A1','B1','C1','C2','C3'],
  'Boss letter requirement numbering must follow the audited 2024 task requirements'
);

const ids = lesson.steps.map(step => step.id);
assert.equal(new Set(ids).size,ids.length,'step IDs must be unique');
assert.ok(ids.every(id => /^p1-[a-z0-9-]+$/.test(id)),'step IDs must use stable p1-* names');
assert.equal(ids.at(-1),'p1-stage-complete');
assert.equal(lesson.steps.at(-1).final,true);
assert.equal(lesson.steps.filter(step => step.final).length,1);
assert.deepEqual(Array.from(lesson.stages,stage => stage.enabled),[true,false,false,false,false],'only Stage 1 may be enabled');

for (const step of lesson.steps) {
  assert.ok(Number.isInteger(step.page) && step.page >= 2 && step.page <= 11,`${step.id} has an invalid reader page`);
  assert.ok(Number.isInteger(step.sourcePage) && step.sourcePage >= 2 && step.sourcePage <= 11,`${step.id} has an invalid source page`);
  assert.ok(step.selector,`${step.id} has no stable DOM selector`);
  assert.ok(step.phrase || step.quote,`${step.id} has no exact source phrase or completion quote`);
  assert.ok(Array.isArray(step.explanation) && step.explanation.length,`${step.id} has no Traditional Chinese explanation`);
  assert.ok(step.help,`${step.id} has no help text`);
}

assert.ok(lesson.steps.some(step => step.kind === 'noise'),'non-usable wording must be taught');
assert.ok(lesson.steps.some(step => step.id === 'p1-route-task-a-handbook-missing' && step.sourceStatus === 'available' && step.page === 11),'restored handbook route must point to the available DF11 source');
for (const task of ['A','B','C']) assert.ok(lesson.steps.some(step => step.task === task && step.contract?.length),`Task ${task} has no progressive contract`);

const html = read('paper3/2024-b2/index.html');
for (const asset of ['super-curation.css','super-curation-stage1-data.js','super-curation.js']) assert.ok(html.includes(asset),`2024 reader must load ${asset}`);
for (const id of ['p1-situation-identity','p1-letter-task-a','p1-letter-task-b','p1-letter-task-c','p1-letter-cross-sources','p1-source-handbook','p2-source-biography']) assert.ok(html.includes(`id="${id}"`),`2024 reader is missing stable target ${id}`);
assert.doesNotMatch(html,/Status here|Not supplied/,'restored contents table must not retain the status column or missing-source labels');

const controller = read(controllerPath);
for (const token of [
  "const STORAGE = 'edmund-paper3-2024-b2-curation'",
  'STORAGE_SCHEMA',
  'currentStepId',
  'completedIds',
  'bookmarks',
  'spotlight',
  "history.scrollRestoration = 'manual'",
  "window.addEventListener('pageshow'",
  "document.addEventListener('keydown'"
]) assert.ok(controller.includes(token),`controller is missing ${token}`);

const styles = read('paper3/2024-b2/super-curation.css');
assert.ok(styles.includes('.curation-mark.is-revealed[data-point]::before'),'numbered requirement bubbles must reveal with their task phrase');
assert.ok(styles.includes('.page-head .curation-source-stamp{width:48px;height:48px'),'source task stamps must use the square reference treatment');

const mapping = read(mappingPath);
for (const id of ids) assert.ok(mapping.includes(`\`${id}\``),`source mapping is missing ${id}`);

const forbidden2025 = ['Wellness Month','Teen NetChef TV','William Puddle','Sports Day at the Beach'];
const source = read(dataPath);
for (const phrase of forbidden2025) assert.ok(!source.includes(phrase),`2024 data leaked 2025 content: ${phrase}`);

console.log(`2024 B2 Super Curation Part 1 static regression valid: ${ids.length} stable steps and six routes.`);
