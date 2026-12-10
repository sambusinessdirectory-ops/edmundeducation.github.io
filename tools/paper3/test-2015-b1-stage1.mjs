import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const index = read('paper3/2015-b1/index.html');
const dataSource = read('paper3/2015-b1/super-curation-stage1-data.js');
const controller = read('paper3/2015-b1/super-curation.js');
const css = read('paper3/2015-b1/super-curation.css');

const context = { window: {} };
vm.runInNewContext(dataSource, context);
const data = context.window.PAPER3_2015_B1_STAGE1;

assert.equal(data.version, '2015-b1-stage1-v1');
assert.equal(data.stage, 1);
assert.equal(data.stageCount, 5);
assert.equal(data.steps.length, 36);
assert.equal(new Set(data.steps.map(step => step.id)).size, data.steps.length, 'step IDs must be unique');
assert.ok(data.steps.every(step => /^stage1-[a-z0-9-]+$/.test(step.id)), 'step IDs must be stable and descriptive');
assert.equal(data.steps.at(-1).id, 'stage1-complete');
assert.equal(data.steps.at(-1).complete, true);

for (const step of data.steps) {
  assert.ok(step.title && step.note && step.help, `${step.id} needs complete teaching copy`);
  assert.ok(Array.isArray(step.targets) && step.targets.length, `${step.id} needs an exact source target`);
  for (const target of step.targets) {
    assert.ok(index.includes(target.text), `${step.id} phrase is absent from the authentic 2015 B1 page: ${target.text}`);
    assert.equal(target.scope, '#page-4 section[aria-label="Malcolm Parker email to Starsky Chung"]');
  }
  if (step.route) {
    assert.ok(step.task, `${step.id} route must belong to a task`);
    assert.ok(step.route.pages.length, `${step.id} route needs at least one destination`);
    for (const page of step.route.pages) assert.ok(index.includes(`id="page-${page}"`), `${step.id} route page ${page} does not exist`);
  }
}

for (const task of ['A', 'B', 'C']) {
  assert.ok(data.steps.some(step => step.task === task), `Task ${task} must be taught`);
  assert.ok(data.steps.some(step => step.task === task && step.route), `Task ${task} must have a source route`);
}

assert.match(index, /id="curation-launch"/);
assert.match(index, /super-curation-stage1-data\.js/);
assert.match(index, /super-curation\.js/);
assert.match(index, /super-curation\.css/);
assert.match(controller, /localStorage\.getItem\(STORAGE_KEY\)/, 'saved re-entry must be implemented');
assert.match(controller, /renderAnnotations\(index\)/, 'annotations must be derived from the current step');
assert.match(controller, /stampsAt\(limit\)/, 'source stamps must be progress-bounded');
assert.match(controller, /ArrowLeft/);
assert.match(controller, /ArrowRight/);
assert.match(css, /\.curation-task-A/);
assert.match(css, /\.curation-task-B/);
assert.match(css, /\.curation-task-C/);
assert.match(css, /\.curation-route/);
assert.match(css, /prefers-reduced-motion/);

assert.ok(!dataSource.includes("chapter: 'categorize'"), 'Stage 2 must not be implemented');
assert.ok(!dataSource.includes("chapter: 'podcast'"), 'Stage 3 must not be implemented');
assert.ok(!dataSource.includes("chapter: 'data'"), 'Stage 4 must not be implemented');
assert.ok(!dataSource.includes("chapter: 'writing'"), 'Stage 5 must not be implemented');

console.log(`2015 B1 Stage 1 static conformance: PASS (${data.steps.length} steps, ${data.steps.filter(step => step.route).length} routes)`);
