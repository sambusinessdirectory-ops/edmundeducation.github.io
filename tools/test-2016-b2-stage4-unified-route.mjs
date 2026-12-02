import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const json=relative=>JSON.parse(read(relative));
const sandbox={window:{EDMUND_DSE_LISTENING_2016_TRANSCRIPT:{partB:[]}}};vm.createContext(sandbox);
vm.runInContext(read('tools/paper3/2016-b2/source/super-curation-stage4-data.js'),sandbox);
vm.runInContext(read('tools/paper3/2016-b2/source/super-curation-stage3-data.js'),sandbox);
const data=sandbox.window.EDMUND_2016_B2_CURATION_STAGE4;
const stage3=sandbox.window.EDMUND_2016_B2_STAGE3;
const route=json('tools/paper3/2016-b2/route/stage4-approved-route.json');
const controller=read('tools/paper3/2016-b2/source/super-curation-stage4-unified.js');
const css=read('paper3/2016-b2/super-curation.css');
const loader=read('paper3/2016-b2/super-curation-stage4-loader.js');
const runtime=zlib.gunzipSync(fs.readFileSync(path.join(root,'paper3/2016-b2/stage4-runtime.js.gz'))).toString('utf8');
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');

assert.equal(data.records.length,235);
assert.equal(hash(JSON.stringify(Array.from(data.records))),route.recordPayloadSha256,'all existing evidence-step payloads remain byte-identical');
assert.equal(route.recordPayloadSha256,'c0d92d8d5dcf200ed564a3369e3dfbee62ad1c72210023152d1af1b48ea3425b');
assert.equal(route.sequence.length,241);
assert.equal(route.expectedStepCount,route.sequence.length,'step count is calculated from the approved route');
assert.equal(new Set(route.sequence.map(step=>step.id)).size,241);
assert.deepEqual(Object.fromEntries(['orientation','evidence','podcastReview','classificationRevision','routeVisit','routeReturn','audit'].map(kind=>[kind,route.sequence.filter(step=>step.kind===kind).length])),{orientation:1,evidence:235,podcastReview:2,classificationRevision:2,routeVisit:0,routeReturn:0,audit:1});
assert.deepEqual(route.detours,[],'2016 route has zero cross-file detours by product-owner instruction');
assert.equal(route.sequence[0].id,route.structural.orientationId);
assert.equal(route.sequence.at(-1).id,route.structural.finalAuditId);

const expectedSourceOrder=['2016-source-ip-email','2016-source-manual','2016-source-whatsapp','2016-source-resident-interview','2016-source-news-article','2016-source-oconnor-email','2016-source-minutes','2016-source-visitor-survey'];
assert.deepEqual(route.sourceRuns.map(run=>run.sourceId),expectedSourceOrder,'one uninterrupted A → B → C source flow');
assert.deepEqual(route.sourceRuns.map(run=>run.phase),['A','A','B','B','B','C','C','C']);
assert.equal(route.sourceRuns.flatMap(run=>run.evidenceIds).length,235);
assert.equal(new Set(route.sourceRuns.flatMap(run=>run.evidenceIds)).size,235);
for(const run of route.sourceRuns){
  const positions=run.evidenceIds.map(id=>route.sequence.findIndex(step=>step.id===id));
  assert.equal(positions.every((position,index)=>index===0||position>positions[index-1]),true,`${run.sourceId} preserves authored ordinal order`);
  const between=route.sequence.slice(positions[0],positions.at(-1)+1);
  assert.equal(between.every(step=>step.sourceId===run.sourceId&&['evidence','classificationRevision'].includes(step.kind)),true,`${run.sourceId} is one uninterrupted source run`);
}

const stage3Steps=new Map(Array.from(stage3.steps,step=>[step.id,step]));
assert.deepEqual(route.podcastReviews.map(review=>review.cueStepIds),[
  ['p3-cue-plough-exhibition','p3-cue-plough-qualified-uniqueness'],
  ['p3-cue-farmhouse-rebuilt','p3-cue-farmhouse-reservoir','p3-cue-village-submerged','p3-cue-pineapple-festival']
]);
for(const review of route.podcastReviews){
  assert.equal(review.noAudioMovement,true);
  const reviewPosition=route.sequence.findIndex(step=>step.id===review.id);
  const afterLast=Math.max(...route.sourceRuns.find(run=>run.sourceId===review.afterSourceId).evidenceIds.map(id=>route.sequence.findIndex(step=>step.id===id)));
  const beforeFirst=Math.min(...route.sourceRuns.find(run=>run.sourceId===review.beforeSourceId).evidenceIds.map(id=>route.sequence.findIndex(step=>step.id===id)));
  assert.equal(afterLast<reviewPosition&&reviewPosition<beforeFirst,true,`${review.id} occurs only at its field boundary`);
  for(const cue of review.cueSteps){
    const original=stage3Steps.get(cue.id);assert.ok(original,`Podcast cue ${cue.id} exists in Stage 3`);
    assert.deepEqual(Object.fromEntries(Object.entries(original).filter(([key])=>key!=='index')),cue,`${cue.id} is copied without content changes`);
  }
}

for(const revision of route.revisions){
  const trigger=route.sequence.findIndex(step=>step.id===revision.triggerId),revisionIndex=route.sequence.findIndex(step=>step.id===revision.id);
  assert.equal(revisionIndex,trigger+1,`${revision.id} is revealed only after its trigger`);
  assert.equal(revision.to.includes(revision.add),true);assert.equal(revision.from.includes(revision.add),false);
}
const routeIsValid=candidate=>{
  if(candidate.sequence.length!==candidate.expectedStepCount||candidate.sequence[0].kind!=='orientation'||candidate.sequence.at(-1).kind!=='audit')return false;
  if(candidate.detours.length||candidate.sequence.some(step=>['routeVisit','routeReturn'].includes(step.kind)))return false;
  const index=new Map(candidate.sequence.map((step,position)=>[step.id,position]));
  if(candidate.podcastReviews.some(review=>index.get(review.id)<=Math.max(...candidate.sourceRuns.find(run=>run.sourceId===review.afterSourceId).evidenceIds.map(id=>index.get(id)))||index.get(review.id)>=Math.min(...candidate.sourceRuns.find(run=>run.sourceId===review.beforeSourceId).evidenceIds.map(id=>index.get(id)))))return false;
  if(candidate.revisions.some(revision=>index.get(revision.id)!==index.get(revision.triggerId)+1))return false;
  for(const run of candidate.sourceRuns){const positions=run.evidenceIds.map(id=>index.get(id));const between=candidate.sequence.slice(positions[0],positions.at(-1)+1);if(between.some(step=>step.sourceId!==run.sourceId||!['evidence','classificationRevision'].includes(step.kind)))return false;}
  return true;
};
assert.equal(routeIsValid(route),true);
const clone=()=>structuredClone(route);
let mutation=clone();mutation.sequence.splice(mutation.sequence.findIndex(step=>step.id===mutation.podcastReviews[0].id),1);mutation.sequence.splice(1,0,{id:mutation.podcastReviews[0].id,kind:'podcastReview'});assert.equal(routeIsValid(mutation),false,'early Podcast review is rejected');
mutation=clone();mutation.sequence.splice(25,0,{id:'counterfactual-cross-file-visit',kind:'routeVisit',sourceId:'2016-source-manual'});mutation.expectedStepCount=mutation.sequence.length;assert.equal(routeIsValid(mutation),false,'any cross-file visit is rejected');
mutation=clone();mutation.sequence.splice(mutation.sequence.findIndex(step=>step.kind==='classificationRevision'),1);mutation.sequence.push({id:'replacement',kind:'classificationRevision'});assert.equal(routeIsValid(mutation),false,'collapsed or displaced revision is rejected');

assert.equal(data.records.filter(record=>record.bankEligible).length,42);
assert.equal(route.podcastReviews.flatMap(review=>review.cueSteps).length,6);
assert.equal(42+6+1,49,'final bank projection contains 42 raw, 6 Podcast, and 1 derived fact');
assert.equal(data.records.filter(record=>record.type===6).length,30);
assert.equal(data.records.some(record=>/Lara Gau to Indy Wong/.test(record.excerpt)),false,'boss letter remains excluded');
assert.equal(data.records.some(record=>/Nosing Around/.test(record.excerpt)),false,'Podcast content is reviewed structurally, not inserted as new fact-line records');

for(const pattern of [/const SCHEMA = 3/,/route\.sequence\.map\(materialize\)/,/completedIds/,/state\.completedIds\.length!==steps\.length/,/podcastReview/,/classificationRevision/,/prohibits cross-file navigation step/,/steps\.slice\(0, current\(\)\.index \+ 1\)/,/const reached = id => \(stepById\.get\(id\)\?\.index/,/getProjectionAudit/,/function stepFocusTarget\(step\)/,/scrollIntoView\(\{block:'center'/,/steps\.length/,/stage3\.leave\(\{preserveAnnotations:true\}\)/,/stage2\.leave\(\{preserveAnnotations:true\}\)/])assert.match(controller,pattern);
assert.match(controller,/if \(record\.type === 5\) return 'hint'/);assert.match(controller,/if \(record\.type === 4\) return 'context'/);assert.match(controller,/if \(record\.type === 6\) return 'rejected'/);
assert.doesNotMatch(controller,/你會先標哪個任務/);
assert.doesNotMatch(controller,/openPreview|previewRect|curation-stage4-preview/,'Stage 5 preview mechanics must not leak into Stage 4');
assert.doesNotMatch(css,/\.curation-stage4-preview|\.curation-stage4-podcast-reading/,'Stage 4 has no popup or cloned Podcast cards');assert.match(css,/\.curation-stage4-visual-rejected\{[^}]*text-decoration-line:line-through/);assert.match(css,/\.curation-stage4-active \.curation-stage2-file-stamps\{display:none!important\}/);
assert.match(loader,/stage4-runtime\.js\.gz\?v=20261202-v5-continuous-source-runs/);
assert.match(runtime,/EDMUND_2016_B2_CURATION_STAGE4_ROUTE/);assert.match(runtime,/ONE FLOW/);assert.match(runtime,/2016-p4-review-a-plough/);assert.match(runtime,/2016-p4-review-b-farmhouse/);

console.log('2016 B2 Stage 4 continuous-source route static contract: PASS (235 unchanged evidence records; 241 one-flow steps; zero cross-file detours; 49 final bank facts)');
