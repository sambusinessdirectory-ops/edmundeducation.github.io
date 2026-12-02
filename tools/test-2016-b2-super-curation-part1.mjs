import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'paper3/2016-b2/super-curation-data.js');
const controllerPath = path.join(root, 'paper3/2016-b2/super-curation.js');
const cssPath = path.join(root, 'paper3/2016-b2/super-curation.css');
const htmlPath = path.join(root, 'paper3/2016-b2/index.html');

const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2016_B2_CURATION;
const html = fs.readFileSync(htmlPath, 'utf8');
const controller = fs.readFileSync(controllerPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
const canonical = value => String(value).normalize('NFKC')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
const readerText = canonical(html.replace(/<[^>]+>/g, ' '));

assert.equal(lesson.version, '2016-b2-super-curation-stage1-v2');
assert.equal(lesson.steps.length, 57, 'Stage 1 must retain all 57 atomic source units');
assert.equal(new Set(lesson.steps.map(step => step.id)).size, lesson.steps.length, 'stable IDs must be unique');
assert.equal(
  JSON.stringify(Array.from(lesson.stages, stage => stage.enabled)),
  JSON.stringify([true, true, true, false, false]),
  'Stages 1–3 must be enabled while Stages 4–5 remain unavailable'
);

const allowedKinds = new Set(['A', 'B', 'C', 'hint', 'noise']);
for (const [index, step] of lesson.steps.entries()) {
  assert.match(step.id, /^p1-[a-z0-9-]+$/, `invalid stable ID at step ${index + 1}`);
  assert.ok(Number.isInteger(step.page) && step.page >= 2 && step.page <= 15, `${step.id}: invalid page`);
  assert.ok(step.sourcePage, `${step.id}: missing source page`);
  assert.ok(step.selector, `${step.id}: missing exact selector`);
  assert.ok(step.phrase, `${step.id}: missing exact source phrase`);
  assert.ok(step.title && step.translation && step.explanation && step.help, `${step.id}: incomplete teaching copy`);
  assert.ok(allowedKinds.has(step.kind), `${step.id}: invalid highlight kind`);
  assert.ok(readerText.includes(canonical(step.phrase)), `${step.id}: phrase not present verbatim in the 2016 native reader`);
}

assert.equal(lesson.steps.at(-1).id, 'p1-stage-complete');
assert.equal(lesson.steps.at(-1).final, true);
assert.equal(
  JSON.stringify(Array.from(lesson.steps.filter(step => step.sourceJump), step => step.id)),
  JSON.stringify([
    'p1-route-note-sheet-visit',
    'p1-route-ms-ip-email-visit',
    'p1-route-whatsapp-visit',
    'p1-route-ms-oconner-visit',
    'p1-route-staff-minutes-visit'
  ])
);
assert.equal(
  JSON.stringify([...new Set(Array.from(lesson.steps, step => step.task).filter(Boolean))]),
  JSON.stringify(['A', 'B', 'C']),
  'all three task contracts must be covered'
);

assert.match(html, /super-curation-data\.js\?v=20261117-part1-v3/);
assert.match(html, /super-curation\.js\?v=20261130-cumulative-v1/);
assert.match(html, /super-curation-stage2\.js\?v=20261130-cumulative-v1/);
assert.match(html, /super-curation\.css\?v=20261201-stage5-v3-unified-20261202-stage4-v4\.1-no-preview/);
assert.match(controller, /localStorage\.setItem/);
assert.match(controller, /targetAudit/);
assert.match(controller, /goById/);
assert.match(controller, /setSpotlight/);
assert.match(controller, /helpDrafts/);
assert.doesNotMatch(controller, /maxUnlocked|option\.disabled/, 'all Stage 1 jump options must remain freely accessible');
assert.match(css, /@media \(min-width:1200px\)/);
assert.match(css, /\.curation-mask/);
assert.match(css, /\.curation-route-callout/);
assert.match(controller, /sourceTaskMarkers/);
assert.match(controller, /fileStampGroups/);
assert.match(controller, /customHighlights/);
assert.match(css, /right:2px/);
assert.match(css, /curation-task-badge-A/);
assert.match(css, /border-radius:50%/);
assert.match(css, /curation-source-task\.is-revealed/);
assert.match(css, /curation-file-stamp-A/);
assert.match(css, /width:46px;height:50px/);
assert.match(css, /is-revealed\[data-point\]::before/);

console.log('2016 B2 Super Curation Part 1 static contract: PASS');
console.log(`steps=${lesson.steps.length} stableIds=${new Set(lesson.steps.map(step => step.id)).size} routes=${lesson.steps.filter(step => step.sourceJump).length}`);

