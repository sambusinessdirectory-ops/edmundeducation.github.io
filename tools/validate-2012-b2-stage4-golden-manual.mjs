#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const manualPath = path.join(root, 'docs/paper3/2012_B2_STAGE4_GOLDEN_MANUAL.md');
const dataPath = path.join(root, 'paper3/2012-b2/super-curation-stage4-data.js');
const analysisPath = path.join(root, 'paper3/2012-b2/super-curation-stage4-analysis.js');

const fail = message => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const pass = message => console.log(`PASS: ${message}`);
const assert = (condition, message) => condition ? pass(message) : fail(message);

const manual = fs.readFileSync(manualPath, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { filename: dataPath });
const lesson = sandbox.window.EDMUND_2012_B2_STAGE4;

assert(Boolean(lesson), 'Stage 4 data loads in an isolated runtime');
assert(lesson.version === '2012-b2-part4-v8', 'runtime data version is v8');
assert(lesson.sequenceVersion === 8, 'runtime sequence version is 8');
assert(lesson.units.length === 152, 'runtime has 152 atomic source units');
assert(Object.keys(lesson.sources).length === 6, 'runtime has six sources');
assert(lesson.podcastReviews.length === 3, 'runtime has three Podcast reviews');
assert(lesson.routes.length === 6, 'runtime has six route definitions');

const unitsById = new Map(lesson.units.map(unit => [unit.id, unit]));
const routeByAfter = new Map();
for (const route of lesson.routes) {
  const list = routeByAfter.get(route.afterId) || [];
  list.push(route);
  routeByAfter.set(route.afterId, list);
}
const reviewByAfter = new Map();
for (const review of lesson.podcastReviews) {
  const list = reviewByAfter.get(review.afterId) || [];
  list.push(review);
  reviewByAfter.set(review.afterId, list);
}

const sequence = [];
for (const group of lesson.taskSequenceGroups) {
  for (const id of group.unitIds) {
    assert(unitsById.has(id), `sequence source ID resolves: ${id}`);
    sequence.push(id);
    for (const route of routeByAfter.get(id) || []) {
      sequence.push(route.id, route.returnId);
    }
    for (const review of reviewByAfter.get(id) || []) sequence.push(review.id);
  }
}
sequence.push(lesson.finalStep.id);

assert(sequence.length === 168, 'derived executable sequence has 168 steps');
assert(new Set(sequence).size === 168, 'all 168 executable step IDs are unique');

for (const [index, id] of sequence.entries()) {
  const row = `| ${index + 1} | \`${id}\` |`;
  assert(manual.includes(row), `manual step register contains Step ${index + 1}: ${id}`);
}

const expectedBoundaries = new Map([
  [1, '2012-data-p7-newsletter-source-title'],
  [29, '2012-data-p7-newsletter-closing-thanks'],
  [30, '2012-review-podcast-communication-barriers'],
  [31, '2012-data-p6-research-source-title'],
  [45, '2012-data-p6-research-chart-layout'],
  [46, '2012-review-podcast-body-language'],
  [47, '2012-data-p8-statistics-source-title'],
  [63, '2012-review-podcast-practical-difficulties'],
  [64, '2012-data-p5-blog-source-title'],
  [108, '2012-data-p8-news-date-title'],
  [127, '2012-data-p9-web-source-title'],
  [168, '2012-data-stage4-evidence-audit-complete']
]);
for (const [step, id] of expectedBoundaries) {
  assert(sequence[step - 1] === id, `canonical boundary Step ${step} is ${id}`);
}

for (let number = 1; number <= 23; number += 1) {
  const id = `R-${String(number).padStart(2, '0')}`;
  assert(manual.includes(id), `manual includes requirement ${id}`);
}
for (let number = 1; number <= 21; number += 1) {
  const id = `F-${String(number).padStart(2, '0')}`;
  assert(manual.includes(id), `manual includes failure ${id}`);
}

for (const sourceId of Object.keys(lesson.sources)) {
  assert(manual.includes(`\`${sourceId}\``), `manual includes source ${sourceId}`);
}

const requiredPhrases = [
  'One source unit, one learner step',
  'Complete-source continuity',
  'No-hindsight rule',
  'Bilingual editorial standard',
  'Visual and graphic design system',
  'Generalized master principles for other Paper 3 textbooks',
  'Requirement traceability template',
  'http://127.0.0.1:8766/paper3/2012-b2/?curation=4&v=2012b2p5v16',
  '9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba',
  'Task A **10**',
  'Task B **10**',
  'Task C **15**'
];
for (const phrase of requiredPhrases) assert(manual.includes(phrase), `manual includes required phrase: ${phrase}`);

assert(!/Current verified entrypoint:\s*`http:\/\/127\.0\.0\.1:8785/i.test(manual), 'manual does not present stale port 8785 as current');
assert(!/current (?:verified )?entrypoint[^\n]*v13/i.test(manual), 'manual does not present stale cache v13 as current');
assert(!manual.includes('**原分析全文 · p9-15**'), 'manual does not prescribe the removed learner-facing internal header');

const analysisSource = fs.readFileSync(analysisPath, 'utf8');
const analysisRefs = [...analysisSource.matchAll(/["']ref["']:\s*["'](p[5-9]-\d+)["']/g)].map(match => match[1]);
assert(new Set(analysisRefs).size === 107, 'authored-analysis source contains 107 stable records');

const lineCount = manual.split(/\r?\n/).length;
const wordCount = manual.trim().split(/\s+/).length;
assert(lineCount >= 850, `manual is comprehensive (${lineCount} lines)`);
assert(wordCount >= 9000, `manual is comprehensive (${wordCount} whitespace-delimited words/tokens)`);

if (process.exitCode) {
  console.error('\n2012 B2 Stage 4 Golden Manual validation failed.');
} else {
  console.log(`\n2012 B2 Stage 4 Golden Manual validation passed: ${sequence.length} steps, ${lineCount} lines, ${wordCount} words/tokens.`);
}
