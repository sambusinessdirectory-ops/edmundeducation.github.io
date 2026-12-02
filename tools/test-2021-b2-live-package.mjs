import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const route = path.join(root, 'paper3/2021-b2');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const exists = relative => fs.existsSync(path.join(root, relative));

const required = [
  'dse-listening-2021-transcript-zh.js',
  'dse-listening-2021-transcript.js',
  'stage4-evidence-ledger.json',
  'stage5-content-ledger.json',
  'super-curation-category-data.js',
  'super-curation-category.css',
  'super-curation-data.js',
  'super-curation-podcast-data.js',
  'super-curation-podcast.css',
  'super-curation-stage4-data.js',
  'super-curation-stage4.css',
  'super-curation-stage5-data.js',
  'super-curation-stage5-flow.js',
  'super-curation-stage5.css',
  'super-curation.css',
  'super-curation.js'
];

for (const file of required) assert.ok(fs.existsSync(path.join(route, file)), `missing ${file}`);

const loader = read('paper3/native-facsimile.js');
assert.match(loader, /id\s*===\s*['"]2021-b2['"]/);
assert.match(loader, /20261201-stage4-podcast-boundaries-v10/);
for (const file of required.filter(file => /\.(?:css|js)$/.test(file))) {
  assert.ok(loader.includes(file), `loader does not reference ${file}`);
}

const context = vm.createContext({window:{}, console});
for (const file of [
  'super-curation-data.js',
  'super-curation-category-data.js',
  'super-curation-podcast-data.js',
  'super-curation-stage4-data.js',
  'super-curation-stage5-data.js',
  'super-curation-stage5-flow.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(route, file), 'utf8'), context, {filename:file});
}

const w = context.window;
assert.ok(w.EDMUND_2021_B2_SUPER_CURATION_PART1);
assert.equal(w.EDMUND_2021_B2_SUPER_CURATION_PART2.documents.length, 13);
assert.equal(w.EDMUND_2021_B2_SUPER_CURATION_PART3.steps.length, 166);
assert.equal(w.EDMUND_2021_B2_SUPER_CURATION_PART4.records.length, 221);
assert.equal(w.EDMUND_2021_B2_SUPER_CURATION_PART5_FLOW.steps.length, 142);

const stage4 = w.EDMUND_2021_B2_SUPER_CURATION_PART4.records;
const expectedReviews = new Map([
  [90, '2021-review-podcast-charities'],
  [146, '2021-review-podcast-concerns'],
  [147, '2021-review-podcast-tickets'],
  [218, '2021-review-podcast-advertising']
]);
for (const [position, id] of expectedReviews) {
  assert.equal(stage4[position - 1].id, id, `Stage 4 step ${position}`);
}

const controller = read('paper3/2021-b2/super-curation.js');
assert.match(controller, /instruction:52,categorize:14,podcast:185,data:dataSteps\.length,writing:writingSteps\.length/);

for (const file of ['paper3/2016-b2/index.html', 'paper3/2016-b2/super-curation.js']) {
  assert.ok(exists(file), `existing 2016 production file is missing: ${file}`);
}

console.log('2021 B2 live package valid: 52/14/185/221/142 with Podcast reviews at 90/146/147/218.');
