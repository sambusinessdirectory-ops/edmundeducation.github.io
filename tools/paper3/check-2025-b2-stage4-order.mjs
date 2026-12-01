#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'../..');
const route=JSON.parse(fs.readFileSync(path.join(here,'2025-b2-stage4-approved-route.json'),'utf8'));

let JSDOM;
try {
  const require=createRequire(import.meta.url);
  ({JSDOM}=require('jsdom'));
} catch {
  throw new Error('jsdom 26.1.0 is required. Run npm ci --prefix tools/email-qa before this check.');
}

function validateRouteSpec(spec){
  const phases=spec.sources.map(source=>'ABC'.indexOf(source.phase));
  assert.ok(phases.every(phase=>phase>=0),'every source has an A/B/C route phase');
  assert.deepEqual(phases,phases.slice().sort((a,b)=>a-b),'route phases never move backward');
  assert.deepEqual(spec.sources.map(source=>source.position),spec.sources.map((_,index)=>index+1),'route positions are contiguous');
  assert.equal(new Set(spec.sources.map(source=>source.sourceId)).size,spec.sources.length,'source IDs are unique');
  for(const revision of spec.progressiveRevisions){
    assert.equal(revision.add.length,1,'one revision adds one task');
    assert.deepEqual([...new Set([...revision.from,revision.add])].sort(),revision.to.slice().sort(),'revision adds only its exact newly discovered task');
  }
  for(const detour of spec.detours){
    assert.equal(detour.destinationAlreadyRead,true,'every detour destination is already read');
    assert.equal(detour.exactReturn,true,'every detour has an exact return');
  }
  assert.equal(spec.podcastBoundary.reviews.length,spec.podcastBoundary.stage4ReviewCount,'Podcast review register matches its count');
  for(const review of spec.podcastBoundary.reviews){
    const completePhase=spec.sources.filter(source=>source.phase===review.task).map(source=>source.sourceId);
    assert.deepEqual(review.precedingSourceSet,completePhase,`Podcast review ${review.id} follows the complete ${review.task} reading line`);
    assert.ok(review.cueIds.length>0,`Podcast review ${review.id} has content points`);
    assert.ok(review.bankableCueIds.every(id=>review.cueIds.includes(id)),`Podcast review ${review.id} bankable points belong to the reviewed field`);
  }
}

validateRouteSpec(route);
assert.throws(()=>validateRouteSpec({...route,sources:[route.sources[0],route.sources[6],...route.sources.slice(1,6),route.sources[7]].map((source,index)=>({...source,position:index+1}))}),/route phases never move backward/,'counterfactual early-C route must fail');
assert.throws(()=>validateRouteSpec({...route,detours:[{...route.detours[0],destinationAlreadyRead:false}]}),/already read/,'counterfactual forward detour must fail');
assert.throws(()=>validateRouteSpec({...route,progressiveRevisions:[{sourceId:'invalid',from:['A'],triggerRecordId:'invalid',add:'B',to:['A','B','C']}]}),/exact newly discovered task/,'counterfactual final-state jump must fail');
assert.throws(()=>validateRouteSpec({...route,podcastBoundary:{...route.podcastBoundary,reviews:route.podcastBoundary.reviews.map((review,index)=>index?review:{...review,precedingSourceSet:['duncan-henley-emails']})}}),/complete A reading line/,'counterfactual Podcast review after only the Boss-named starting source must fail');

const lessonDir=path.join(root,'paper3/2025-b2');
const dom=new JSDOM(fs.readFileSync(path.join(lessonDir,'index.html'),'utf8'),{
  url:'https://example.test/paper3/2025-b2/',
  runScripts:'outside-only',
  pretendToBeVisual:true
});
const {window}=dom;
window.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
window.scrollTo=()=>{};
window.HTMLElement.prototype.scrollIntoView=function(){};
window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
window.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new window.Event('close'));};
window.ResizeObserver=class {observe(){} disconnect(){}};

for(const file of [
  'sentence-analysis-core.js',
  'sentence-analysis-data.js',
  'sentence-analysis.js',
  'listening-notes.js',
  'super-curation-highlights.js',
  'model-essays.js',
  'model-essay-guides.js'
]) window.eval(fs.readFileSync(path.join(lessonDir,file),'utf8'));

let controller=fs.readFileSync(path.join(lessonDir,'super-curation.js'),'utf8');
const exposure="window.__STAGE4_ORDER_AUDIT={steps,v4DataIds,sanitize,podcastCues,reachedPodcastReviewCues}; ";
const anchor="if(new URLSearchParams(location.search).get('curation')==='1')setOpen(true);";
assert.ok(controller.includes(anchor),'audit exposure anchor exists');
controller=controller.replace(anchor,exposure+anchor);
window.eval(controller);

const {steps,v4DataIds,sanitize,podcastCues,reachedPodcastReviewCues}=window.__STAGE4_ORDER_AUDIT;
const data=steps.data;
assert.equal(data.length,route.displayedStepCount,'displayed Stage 4 count');
assert.equal(data.filter(step=>step.section&&!step.confirmed).length,route.sourceUnitCount,'primary source-unit count');
assert.equal(data.filter(step=>step.confirmed).length,route.confirmedRevisitCount,'confirmation-revisit count');
assert.equal(data.filter(step=>step.podcastReview).length,route.podcastBoundary.stage4ReviewCount,'Podcast-review count');
assert.equal(data.filter(step=>step.routeVisit).length,route.detourCount,'detour count');
assert.equal(data.filter(step=>step.routeReturn).length,route.returnCount,'return count');
assert.equal(data.filter(step=>step.finalAudit).length,route.finalAuditCount,'final-audit count');
assert.equal(v4DataIds.length,235,'version-4 migration ledger retains all prior displayed steps');
assert.equal(new Set(data.map(step=>step.id)).size,data.length,'all Stage 4 step IDs are unique');

const primary=data.filter(step=>step.section&&!step.confirmed);
const sourceRuns=[];
for(const step of primary)if(sourceRuns.at(-1)!==step.section)sourceRuns.push(step.section);
assert.deepEqual(sourceRuns,route.sources.map(source=>source.sourceId),'runtime complete-source route equals independent approved route');
for(const source of route.sources){
  const sourceSteps=primary.filter(step=>step.section===source.sourceId);
  assert.ok(sourceSteps.length>0,`${source.sourceId} has source units`);
  assert.ok(sourceSteps.every(step=>step.routePhase===source.phase),`${source.sourceId} keeps its approved reading phase`);
}

const reviews=data.filter(step=>step.podcastReview);
assert.deepEqual(Array.from(reviews,step=>step.id),route.podcastBoundary.reviews.map(review=>review.id),'runtime Podcast reviews equal the independent boundary register');
for(const approved of route.podcastBoundary.reviews){
  const review=reviews.find(step=>step.id===approved.id);
  assert.equal(review.field,approved.field,`${approved.id} targets the approved Stage 3 field`);
  assert.equal(review.task,approved.task,`${approved.id} keeps the approved task`);
  assert.deepEqual(Array.from(review.cueIds),approved.cueIds,`${approved.id} reads every approved content point`);
  assert.deepEqual(Array.from(review.bankableCueIds),approved.bankableCueIds,`${approved.id} distinguishes direct arguments from context`);
  assert.ok(review.chapter==='data'&&!review.cue,`${approved.id} is a Stage 4 retrieval step, not an audio cue`);
  const precedingIndexes=approved.precedingSourceSet.map(sourceId=>Math.max(...primary.filter(step=>step.section===sourceId).map(step=>step.index)));
  const followingIndexes=approved.followingSourceSet.filter(sourceId=>sourceId!=='final-audit').map(sourceId=>Math.min(...primary.filter(step=>step.section===sourceId).map(step=>step.index)));
  assert.ok(precedingIndexes.every(index=>index<review.index),`${approved.id} follows its complete preceding source set`);
  assert.ok(followingIndexes.every(index=>review.index<index),`${approved.id} precedes its following source set`);
  if(approved.followingSourceSet.includes('final-audit'))assert.ok(review.index<data.at(-1).index,`${approved.id} precedes the final audit`);
  assert.deepEqual(Array.from(reachedPodcastReviewCues(review,[]),cue=>cue.id),[],`${approved.id} reveals no unheard generated notes`);
  const firstCue=approved.cueIds[0];
  assert.deepEqual(Array.from(reachedPodcastReviewCues(review,[`cue-${firstCue}`]),cue=>cue.id),[firstCue],`${approved.id} projects only the reached content point`);
  assert.ok(approved.cueIds.every(id=>podcastCues.some(cue=>cue.id===id&&cue.field===approved.field)),`${approved.id} references real cues in its exact field`);
}
const earlyA=data.findIndex(step=>step.id==='2025-data-review-podcast-wellness');
const lastA=Math.max(...primary.filter(step=>['duncan-henley-emails','wellness-poster','student-interview'].includes(step.section)).map(step=>step.index));
assert.ok(earlyA>lastA,'counterfactual early Task A Podcast review after only the Boss source is rejected by the approved runtime boundary');

const structural=data.filter(step=>step.routeVisit||step.routeReturn);
assert.equal(structural.length,2,'only one route/return pair remains');
const visit=structural.find(step=>step.routeVisit);
const back=structural.find(step=>step.routeReturn);
const origin=data.find(step=>step.id===visit.routeFrom);
const destination=data.find(step=>step.id===visit.route.destinationId);
assert.ok(destination.index<origin.index,'detour destination was read before its origin');
assert.equal(visit.index,origin.index+1,'visit immediately follows origin');
assert.equal(back.index,visit.index+1,'return immediately follows visit');
assert.equal(back.target,origin.target,'return restores the exact origin target');

for(const prohibited of route.prohibitedForwardVisits){
  const originRecord=prohibited.split(' -> ')[0];
  const cue=data.find(step=>step.record?.id===originRecord&&!step.confirmed);
  assert.ok(cue,`prohibited origin remains as source evidence: ${originRecord}`);
  assert.ok(!cue.route,`prohibited forward visit is absent: ${prohibited}`);
}

for(const revision of route.progressiveRevisions){
  const trigger=data.find(step=>step.record?.id===revision.triggerRecordId&&!step.confirmed);
  assert.ok(trigger,`revision trigger exists: ${revision.triggerRecordId}`);
  const sourceStart=data.find(step=>step.section===revision.sourceId&&!step.confirmed);
  assert.ok(sourceStart.index<=trigger.index,`revision occurs inside its complete source: ${revision.sourceId}`);
  const firstNewTask=data.find(step=>step.section===revision.sourceId&&!step.confirmed&&step.task===revision.add);
  assert.equal(firstNewTask?.record?.id,revision.triggerRecordId,`the first direct Task ${revision.add} evidence is the registered revision trigger in ${revision.sourceId}`);
}

assert.equal(data.at(-1).id,'2025-data-stage4-evidence-audit-complete','final audit is the last Stage 4 step');
assert.equal(data.at(-1).finalAudit,true,'last step is explicitly an audit');
assert.equal(data.at(-1).target,primary.at(-1).target,'final audit remains anchored to the last Data File source rather than the Podcast review field');

for(let oldIndex=0;oldIndex<v4DataIds.length;oldIndex++){
  const migrated=sanitize({sequenceVersion:4,chapter:'data',positions:{data:oldIndex},completed:[],visited:[],bookmarks:[],evidence:{A:[],B:[],C:[]},heard:[],categories:{}});
  assert.ok(migrated.positions.data>=0&&migrated.positions.data<data.length,`v4 index ${oldIndex} migrates in range`);
  assert.equal(migrated.positionIds.data,data[migrated.positions.data].id,`v4 index ${oldIndex} restores a stable current ID`);
}

console.log(JSON.stringify({
  ok:true,
  sourceRuns,
  counts:{displayed:data.length,primary:primary.length,confirmed:data.filter(step=>step.confirmed).length,podcastReviews:reviews.length,detours:data.filter(step=>step.routeVisit).length,returns:data.filter(step=>step.routeReturn).length,audits:data.filter(step=>step.finalAudit).length},
  detour:{origin:origin.id,destination:destination.id,originStep:origin.index+1,destinationStep:destination.index+1},
  migration:{fromVersion:4,oldStepCount:v4DataIds.length,checkedPositions:v4DataIds.length}
},null,2));

