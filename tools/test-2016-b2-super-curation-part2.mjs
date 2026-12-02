import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'paper3/2016-b2/super-curation-data.js');
const controllerPath = path.join(root, 'paper3/2016-b2/super-curation-stage2.js');
const cssPath = path.join(root, 'paper3/2016-b2/super-curation.css');
const htmlPath = path.join(root, 'paper3/2016-b2/index.html');
const inventoryPath = path.join(root, 'docs/paper3/2016_B2_PART2_SOURCE_INVENTORY.md');
const mappingPath = path.join(root, 'docs/paper3/2016_B2_PART2_SOURCE_MAPPING.md');

const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2016_B2_CURATION;
const categories = lesson.categories;
const html = fs.readFileSync(htmlPath, 'utf8');
const controller = fs.readFileSync(controllerPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');

assert.equal(lesson.stage2Version, '2016-b2-super-curation-stage2-v1');
assert.equal(categories.length, 13, 'every source document, note-sheet title and native note heading needs one step');
assert.equal(new Set(categories.map(step => step.id)).size, categories.length, 'Stage 2 IDs must be unique');
assert.deepEqual(Array.from(categories, step => step.page), [4,5,6,7,8,9,9,10,3,3,3,3,3]);
assert.deepEqual(Array.from(categories, step => step.id), [
  'p2-category-staff-manual',
  'p2-category-staff-minutes',
  'p2-category-ip-email',
  'p2-category-whatsapp',
  'p2-category-resident-interview',
  'p2-category-news-article',
  'p2-category-visitor-survey',
  'p2-category-oconnor-email',
  'p2-category-note-sheet',
  'p2-category-note-museum-directions',
  'p2-category-note-farmhouse-village',
  'p2-category-note-dr-jones-talk',
  'p2-category-note-plough'
]);

for (const step of categories) {
  assert.match(step.id, /^p2-category-[a-z0-9-]+$/);
  assert.ok(step.sourcePage && step.selector && step.title && step.quote);
  assert.ok(step.documentType && step.writer && step.reader && step.date);
  assert.ok(step.explanation && step.revision && step.help);
  assert.ok(Array.isArray(step.initialTasks) && Array.isArray(step.possibleFinalTasks));
  assert.equal(step.initialTasks.every(task => 'ABC'.includes(task)), true);
  assert.equal(step.possibleFinalTasks.every(task => 'ABC'.includes(task)), true);
}

const byId = new Map(categories.map(step => [step.id, step]));
assert.deepEqual(Array.from(byId.get('p2-category-staff-minutes').initialTasks), ['C']);
assert.deepEqual(Array.from(byId.get('p2-category-staff-minutes').possibleFinalTasks), ['A','C']);
assert.deepEqual(Array.from(byId.get('p2-category-whatsapp').initialTasks), ['B']);
assert.deepEqual(Array.from(byId.get('p2-category-whatsapp').possibleFinalTasks), ['B','C']);
assert.equal(byId.get('p2-category-note-sheet').uncertain, true);
assert.equal(byId.get('p2-category-note-museum-directions').noTask, true);
assert.equal(byId.get('p2-category-note-dr-jones-talk').noTask, true);
assert.notEqual(byId.get('p2-category-news-article').selector, byId.get('p2-category-visitor-survey').selector);

assert.match(controller, /storageKey.*stage2-v1/);
assert.match(controller, /migratedFrom: lesson\.version/);
assert.match(controller, /categoryCompletedIds|completedIds/);
assert.match(controller, /revisionShown/);
assert.match(controller, /data-category-task/);
assert.match(controller, /data-category-status/);
assert.match(controller, /curation-stage2-file-stamps/);
assert.match(controller, /curation-category-icons/);
assert.doesNotMatch(controller, /你會先標哪個任務/, 'the redundant classification prompt must be removed');
assert.match(controller, /pageNumber === 4/, 'the boss-letter page must not receive a Stage 2 page stamp');
assert.match(controller, /p2-category-note-sheet.*selection\.status === 'uncertain'/s, 'the podcast heading must suppress its uncertain question-mark icon');
assert.match(controller, /Stage 3 可直接進入/);
assert.match(controller, /Stage 4–5 保持未開放/);
assert.doesNotMatch(controller, /markPhrase\(/, 'Stage 2 must not blanket-highlight source words');
assert.doesNotMatch(controller, /maxUnlocked|option\.disabled/, 'all Stage 2 jump options must remain freely accessible');
assert.doesNotMatch(controller, /if \(!stage1Complete\(\)\) return/, 'Stage 2 must open before Stage 1 completion');
assert.match(css, /curation-category-panel/);
assert.match(css, /curation-target-stage2/);
assert.match(css, /curation-source-task-neutral/);
assert.match(html, /super-curation-stage2\.js\?v=20261130-cumulative-v1/);
assert.equal(fs.existsSync(inventoryPath), true);
assert.equal(fs.existsSync(mappingPath), true);

console.log('2016 B2 Super Curation Part 2 static contract: PASS');
console.log(`steps=${categories.length} stableIds=${new Set(categories.map(step => step.id)).size} exclusions=${categories.filter(step => step.noTask).length}`);
