import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = new URL('../',import.meta.url);
const dataSource = fs.readFileSync(new URL('paper3/2024-b2/super-curation-stage2-data.js',root),'utf8');
const indexSource = fs.readFileSync(new URL('paper3/2024-b2/index.html',root),'utf8');
const controllerSource = fs.readFileSync(new URL('paper3/2024-b2/super-curation.js',root),'utf8');
const sandbox = {window:{}};
vm.runInNewContext(dataSource,sandbox);
const lesson = sandbox.window.EDMUND_2024_B2_SUPER_CURATION_PART2;

assert.ok(lesson,'Part 2 data must publish its paper-specific global');
assert.equal(lesson.version,'2024-b2-part2-v6');
assert.equal(lesson.exactStepCount,17,'Part 2 must classify source documents plus every Zoom note-sheet topic');
assert.equal(lesson.documents.length,17);
assert.equal(new Set(lesson.documents.map(doc=>doc.id)).size,17,'document and podcast-topic IDs must be stable and unique');
assert.deepEqual(Array.from(lesson.documents,doc=>doc.printedPage),[3,3,3,3,3,3,3,3,5,6,7,8,8,9,10,11,11]);
assert.deepEqual(Array.from(lesson.documents).filter(doc=>doc.sourceStatus==='missing').map(doc=>doc.id),[],'all Stage 2 source documents must now be present');
for(const doc of lesson.documents){
  for(const field of ['id','printedPage','domSection','targetSelector','title','documentType','writerSpeaker','reader','date','part1SourceRefs','initialTasks','possibleRevisedTasks','stage1Known','decisionPrompt','reason','initial','revision','sourceStatus'])assert.ok(Object.hasOwn(doc,field),`${doc.id} missing ${field}`);
  assert.ok(doc.part1SourceRefs.length,`${doc.id} must map back to Part 1`);
  assert.ok(doc.initial.length<190 && doc.revision.length<220,`${doc.id} guidance must remain short`);
  assert.ok(doc.initialTasks.every(task=>['A','B','C'].includes(task)));
  assert.ok(doc.possibleRevisedTasks.every(task=>['A','B','C'].includes(task)));
  const rootId=doc.targetSelector.match(/^#([\w-]+)/)?.[1];
  assert.ok(rootId&&indexSource.includes(`id="${rootId}"`),`${doc.id} target root should be represented in index source`);
}
const decisionIds=Array.from(lesson.documents.filter(doc=>doc.requiresDecision),doc=>doc.id);
assert.deepEqual(decisionIds,[
  'p2-podcast-guided','p2-podcast-bird','p2-podcast-catamaran','p2-podcast-findings','p2-podcast-compensation','p2-podcast-exhibition','p2-podcast-fishing','p2-doc-yacht-brochure','p2-doc-david-biography'
],'every podcast subsection and every Data File page not explicitly classified in Stage 1 must have its own decision gate');
for(const doc of lesson.documents.filter(doc=>doc.requiresDecision)){
  assert.deepEqual(Array.from(doc.initialTasks),[],`${doc.id} must begin undecided rather than reveal the answer`);
  assert.notEqual(doc.initiallyExcluded,true,`${doc.id} must not preload its rejection mark`);
  assert.ok(doc.possibleRevisedTasks.length||doc.possibleRevisedExcluded===true,`${doc.id} must provide a checked outcome`);
}
const forbidden2025PaperTerms=['Wellness Month','Melissa Henley','WhatsApp 完整對話','Sports Day at the Beach'];
for(const term of forbidden2025PaperTerms)assert.equal(dataSource.includes(term),false,`2025 paper content leaked into 2024 data: ${term}`);
assert.match(indexSource,/super-curation-stage2-data\.js/);
assert.match(indexSource,/id="df11"/,'DF11 must be a native reader page');
assert.match(indexSource,/source-df11\.webp/,'DF11 must retain a scan-verification surface');
assert.doesNotMatch(indexSource,/Status here|Not supplied/,'the contents table must have exactly the original three columns');
assert.match(controllerSource,/STORAGE_SCHEMA = 6/);
assert.match(controllerSource,/\[1,2,3,4,5,STORAGE_SCHEMA\]\.includes\(stored\.schema\)/,'schema 1–5 state must migrate');
assert.match(controllerSource,/categoryStageComplete/);
assert.match(controllerSource,/categorySequenceMatches/,'a changed Stage 2 lesson must invalidate stale saved classifications');
assert.match(controllerSource,/originalTasks/,'original provisional choice must be retained');
assert.match(controllerSource,/currentExcluded/,'irrelevant podcast topics must have an explicit excluded state');
assert.doesNotMatch(controllerSource,/curation-category-stamp task-uncertain/,'Stage 2 must not render mystery question-mark stamps');
assert.match(controllerSource,/activateStage\('categorize'\)/,'Stage 1 completion must activate Stage 2');
assert.match(controllerSource,/stageTwo\.disabled = false/,'Stage 2 must remain directly accessible before Stage 1 completion');
assert.doesNotMatch(controllerSource,/stageId === 'categorize' && !state\.stageComplete/,'Stage 2 must not be gated by Stage 1 completion');
assert.match(controllerSource,/stageProjectionCutoff\('instruction',steps/,'Stage 2–5 must project all Stage 1 annotations without changing Stage 1 state');
assert.match(controllerSource,/stageProjectionCutoff\('categorize',categorySteps/,'Stage 3–5 must project all Stage 2 annotations without changing Stage 2 state');
assert.match(controllerSource,/if \(step\.index > cutoff\) continue/,'rewind must hide future Stage 2 stamps while Stage 2 itself is active');
assert.match(controllerSource,/const isPodcastHeading = step\.id\.startsWith\('p2-podcast-'\)/,'podcast headings must use authored local reveals instead of page-choice controls');
assert.doesNotMatch(controllerSource,/document\.createTextNode\(' 不屬 A–C'\)/,'the invented excluded checkbox must not appear');
assert.doesNotMatch(controllerSource,/data-category-task/,'Stage 2 must not present classification checkboxes anywhere');
assert.doesNotMatch(controllerSource,/data-category-task|curation-category-choices/,'Stage 2 navigation must not depend on a classification choice');
assert.match(controllerSource,/activateStage\('podcast'\)/,'Part 2 completion must hand off to the separately authorized Part 3');

console.log('2024 B2 Super Curation Part 2 static regression valid: 17 clean document/topic labels, free Part 2 navigation, schema migration, and Stage 3 handoff.');
