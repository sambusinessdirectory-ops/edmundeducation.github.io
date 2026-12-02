import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '../..');
const auditPath = path.join(root, 'tools/paper3/2016-b2/audit/stage4-factline-records.json');
const stage3Path = path.join(root, 'tools/paper3/2016-b2/source/super-curation-stage3-data.js');
const outputDir = path.join(root, 'tools/paper3/2016-b2/route');
const audit = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const records = audit.records;
const byId = new Map(records.map(record => [record.id, record]));

const stage3Context = {window:{EDMUND_DSE_LISTENING_2016_TRANSCRIPT:{partB:[]}}};
vm.createContext(stage3Context);
vm.runInContext(fs.readFileSync(stage3Path, 'utf8'), stage3Context, {filename:stage3Path});
const stage3 = stage3Context.window.EDMUND_2016_B2_STAGE3;
const stage3StepById = new Map(Array.from(stage3.steps, step => [step.id, step]));

const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const recordPayloadSha256 = sha256(JSON.stringify(records));
const write = (name, value) => {
  fs.mkdirSync(outputDir, {recursive:true});
  fs.writeFileSync(path.join(outputDir, name), `${JSON.stringify(value, null, 2)}\n`);
};

const logicalSources = [
  {id:'2016-source-ip-email', sourceKey:'ip-email', title:'Email from Ip Lai Ping', phase:'A', page:6, ordinalStart:1, ordinalEnd:22, headingSelector:'#page-6 .museum-email > h2', initialTasks:['A'], finalTasks:['A'], entryAuthority:'Boss Letter explicit reference + Stage 2 A', dependency:'Defines the questions Task A must answer.'},
  {id:'2016-source-manual', sourceKey:'manual', title:'Staff manual on borrowing of items', phase:'A', page:4, ordinalStart:1, ordinalEnd:22, headingSelector:'#page-4 .museum-email > h2:nth-of-type(2)', initialTasks:['A'], finalTasks:['A'], entryAuthority:'Stage 2 confirmed A', dependency:'Answers the already-read safety, transport, cost and damage questions.'},
  {id:'2016-source-whatsapp', sourceKey:'whatsapp', title:'WhatsApp messages from the Social History Museum group', phase:'B', page:7, ordinalStart:1, ordinalEnd:28, headingSelector:'#page-7 .museum-whatsapp > h2', initialTasks:['B'], finalTasks:['B','C'], entryAuthority:'Boss Letter explicit reference + Stage 2 B', dependency:'Provides the resident-interview and flood-story routes; later changes subject to the smoking report.'},
  {id:'2016-source-resident-interview', sourceKey:'resident-interview', title:'Transcript of interview with Wang Chung Village resident', phase:'B', page:8, ordinalStart:1, ordinalEnd:53, headingSelector:'#page-8 .museum-interview > h2', initialTasks:['B'], finalTasks:['B'], entryAuthority:'Stage 2 confirmed B + already-read WhatsApp link', dependency:'Confirms village and cupboard facts and corrects the door detail.'},
  {id:'2016-source-news-article', sourceKey:'news-survey', title:'Article from Hong Kong News, August 30, 1983', phase:'B', page:9, ordinalStart:1, ordinalEnd:18, headingSelector:'#page-9 .museum-news-survey > h2:nth-of-type(1)', initialTasks:['B'], finalTasks:['B'], entryAuthority:'Stage 2 confirmed B + already-read flood/cupboard dependencies', dependency:'Corroborates the cupboard survival narrative.'},
  {id:'2016-source-oconnor-email', sourceKey:'oconnor-email', title:'Email from Ms O’Conner', phase:'C', page:10, ordinalStart:1, ordinalEnd:32, headingSelector:'#page-10 .museum-email > h2', initialTasks:['C'], finalTasks:['C'], entryAuthority:'Boss Letter explicit reference + Stage 2 C', dependency:'Defines the problems, incidents and requested improvements.'},
  {id:'2016-source-minutes', sourceKey:'minutes', title:'Minutes from museum staff meeting', phase:'C', page:5, ordinalStart:1, ordinalEnd:44, headingSelector:'#page-5 .museum-minutes > h2', initialTasks:['C'], finalTasks:['A','C'], entryAuthority:'Boss Letter explicit reference + Stage 2 C', dependency:'Adds formal decisions and directs the learner to the survey.'},
  {id:'2016-source-visitor-survey', sourceKey:'news-survey', title:'Question Wizard online survey results of museum visitors', phase:'C', page:9, ordinalStart:19, ordinalEnd:34, headingSelector:'#page-9 .museum-news-survey > h2:nth-of-type(2)', initialTasks:['C'], finalTasks:['C'], entryAuthority:'Stage 2 confirmed C + minutes referral', dependency:'Quantifies the signage complaint.'}
];

const podcastReviews = [
  {
    id:'2016-p4-review-a-plough', phase:'A', field:'3-4', afterSourceId:'2016-source-manual', beforeSourceId:'2016-source-whatsapp',
    headingSelector:'#page-3 .notes-form-body > h3:nth-of-type(4)', fieldSelector:'textarea[data-note="3-4"]',
    cueStepIds:['p3-cue-plough-exhibition','p3-cue-plough-qualified-uniqueness'],
    rationale:'All currently known A print sources are complete. Review only the saved/heard plough notes before entering B.',
    noAudioMovement:true
  },
  {
    id:'2016-p4-review-b-farmhouse', phase:'B', field:'3-2', afterSourceId:'2016-source-news-article', beforeSourceId:'2016-source-oconnor-email',
    headingSelector:'#page-3 .notes-form-body > h3:nth-of-type(2)', fieldSelector:'textarea[data-note="3-2"]',
    cueStepIds:['p3-cue-farmhouse-rebuilt','p3-cue-farmhouse-reservoir','p3-cue-village-submerged','p3-cue-pineapple-festival'],
    rationale:'Every source currently known as B is complete. Review only the saved/heard farmhouse/village notes before entering C.',
    noAudioMovement:true
  }
].map(review => ({...review, cueSteps:review.cueStepIds.map(id => {
  const step = stage3StepById.get(id);
  if (!step) throw new Error(`Missing Stage 3 Podcast step ${id}`);
  return Object.fromEntries(Object.entries(step).filter(([key]) => key !== 'index'));
})}));

const revisions = [
  {id:'2016-p4-revision-whatsapp-b-c', sourceId:'2016-source-whatsapp', triggerId:'p4-whatsapp-i-was-thinking-about-the-report-about-the-smoking-problems-03027b2', from:['B'], add:'C', to:['B','C'], rewind:['B']},
  {id:'2016-p4-revision-minutes-c-a', sourceId:'2016-source-minutes', triggerId:'p4-minutes-according-to-policy-a-glass-cover-must-be-placed-over-a9a1303', from:['C'], add:'A', to:['A','C'], rewind:['C']}
];

// Product-owner ruling for the 2016 case: Stage 4 must model the candidate's
// uninterrupted reading, not an all-knowing comparison graph. Cross-file
// visit/return steps are therefore prohibited even when the destination was
// already read. Relationships remain in the unchanged evidence analysis and
// final bank; they do not become navigation steps.
const detours = [];
const obsoleteStructuralToEvidence = {
  '2016-p4-detour-b-left-door-visit':'p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f',
  '2016-p4-detour-b-left-door-return':'p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f',
  '2016-p4-detour-b-prayer-visit':'p4-news-survey-they-asked-guanyin-to-save-them-0b46eb9',
  '2016-p4-detour-b-prayer-return':'p4-news-survey-they-asked-guanyin-to-save-them-0b46eb9',
  '2016-p4-detour-a-cover-visit':'p4-minutes-according-to-policy-a-glass-cover-must-be-placed-over-a9a1303',
  '2016-p4-detour-a-cover-return':'p4-minutes-according-to-policy-a-glass-cover-must-be-placed-over-a9a1303',
  '2016-p4-detour-c-smoking-visit':'p4-minutes-13-visitors-were-caught-smoking-in-the-toilets-at-different-7546716',
  '2016-p4-detour-c-smoking-return':'p4-minutes-13-visitors-were-caught-smoking-in-the-toilets-at-different-7546716',
  '2016-p4-detour-c-staff-visit':'p4-minutes-he-recommended-that-in-response-to-the-complaint-all-members-5d7d35e',
  '2016-p4-detour-c-staff-return':'p4-minutes-he-recommended-that-in-response-to-the-complaint-all-members-5d7d35e',
  '2016-p4-detour-c-signage-visit':'p4-news-survey-not-eye-catching-401-579bf6c',
  '2016-p4-detour-c-signage-return':'p4-news-survey-not-eye-catching-401-579bf6c'
};

for (const id of revisions.map(item => item.triggerId)) {
  if (!byId.has(id)) throw new Error(`Route artifact references missing evidence ${id}`);
}

const sourceRuns = logicalSources.map(source => ({
  sourceId:source.id,
  phase:source.phase,
  entryAuthority:source.entryAuthority,
  evidenceIds:records.filter(record => record.sourceKey === source.sourceKey && record.ordinal >= source.ordinalStart && record.ordinal <= source.ordinalEnd).map(record => record.id)
}));
if (sourceRuns.reduce((total, run) => total + run.evidenceIds.length, 0) !== records.length) throw new Error('Approved source runs do not cover all evidence records exactly once.');
const routeEvidenceIds = sourceRuns.flatMap(run => run.evidenceIds);
if (new Set(routeEvidenceIds).size !== records.length) throw new Error('Approved source runs duplicate evidence IDs.');

const route = {
  version:'2016-b2-stage4-route-v2-continuous-source-runs',
  sequenceVersion:2,
  dataVersion:audit.version,
  storageKey:'edmund-2016-b2-super-curation-stage4-v4-continuous-source-runs',
  migratesFrom:['edmund-2016-b2-super-curation-stage4-v3-unified-route', audit.storageKey],
  authoritySha256:audit.sourceSha256,
  recordPayloadSha256,
  expectedEvidenceCount:235,
  expectedStepCount:null,
  structural:{
    orientationId:'2016-p4-orientation-unified-route',
    finalAuditId:'2016-p4-final-audit'
  },
  logicalSources,
  sourceRuns,
  podcastReviews,
  revisions,
  detours,
  migration:{obsoleteStructuralToEvidence}
};

const sequence = [{id:route.structural.orientationId, kind:'orientation'}];
for (const run of sourceRuns) {
  for (const evidenceId of run.evidenceIds) {
    sequence.push({id:evidenceId, kind:'evidence', evidenceId, sourceId:run.sourceId, phase:run.phase});
    for (const revision of revisions.filter(item => item.triggerId === evidenceId)) sequence.push({id:revision.id, kind:'classificationRevision', triggerId:evidenceId, sourceId:revision.sourceId, phase:run.phase});
  }
  for (const review of podcastReviews.filter(item => item.afterSourceId === run.sourceId)) sequence.push({id:review.id, kind:'podcastReview', podcastField:review.field, phase:review.phase});
}
sequence.push({id:route.structural.finalAuditId, kind:'audit', phase:'final'});
route.expectedStepCount = sequence.length;
if (new Set(sequence.map(step => step.id)).size !== sequence.length) throw new Error('Unified route contains duplicate step IDs.');
route.sequence = sequence;

const detourLegality = [];

const knowledgeState = {
  version:'2016-b2-stage4-knowledge-state-v2',
  frozenBeforeStage4:true,
  sources:logicalSources.map(source => ({sourceId:source.id, bossReference:/Boss Letter/.test(source.entryAuthority)?source.entryAuthority:'none', stage2CurrentTasks:source.initialTasks, knownDependency:source.dependency, permittedFirstPhase:source.phase, finalDiscoveredTasksAuditOnly:source.finalTasks})),
  stage3Fields:[
    {id:'3-1', currentTasks:[], status:'listening-only'},
    {id:'3-2', currentTasks:['B'], status:'task-bearing'},
    {id:'3-3', currentTasks:[], status:'listening-only'},
    {id:'3-4', currentTasks:['A'], status:'task-bearing'}
  ]
};

const routeDecision = {
  version:'2016-b2-stage4-route-decision-v2',
  approvedCandidate:true,
  ownerApproval:{date:'2026-12-02', authority:'product owner', instruction:'Rebuild 2016 with no cross-file jumping; a candidate reads through a Data File without knowing where to jump.'},
  governingRule:'Complete each Data File/source in authored order. A task-colour change or relationship to earlier evidence does not create a navigation step.',
  prohibitedStepKinds:['routeVisit','routeReturn'],
  sourceOrder:sourceRuns.map(run => run.sourceId),
  sourceRuns:sourceRuns.map((run, index) => {
    const source=logicalSources.find(item => item.id === run.sourceId);
    const previous=index ? logicalSources[index - 1] : null;
    const next=logicalSources[index + 1] || null;
    return {position:index + 1, ...run, whyNow:source.dependency, whyNotEarlier:previous ? `The candidate must finish ${previous.title} and any boundary review before entering this source.` : 'This is the first source explicitly required by Task A and already known before Stage 4.', whyNotLater:next ? `Its facts establish the knowledge needed before ${next.title}; delaying it would reverse the known dependency.` : 'This is the final unread source and closes the C evidence run.', continuityRule:'Complete every listed evidence ID in authored ordinal order before entering another source; do not insert cross-file visits.'};
  }),
  stepCountDerivedLast:sequence.length
};

const bankEligibility = {
  version:'2016-b2-stage4-bank-eligibility-v1',
  rawEvidence:records.map(record => ({evidenceId:record.id, type:record.type, task:record.task, authoredAnswerDecision:record.decision, bankAction:record.bankEligible && record.task ? 'raw-candidate' : record.decision === '合併寫入' ? 'derived-review' : 'exclude-raw', finalUsableFact:record.bankEligible ? record.analysis.treatment : null, supersededBy:null})),
  podcastFacts:podcastReviews.flatMap(review => review.cueSteps.map(step => ({evidenceId:`podcast:${step.cueId}`, sourceStepId:step.id, task:review.phase, bankAction:'add-saved-note-verbatim', finalUsableFact:step.translation}))),
  derivedFacts:[{
    evidenceId:'derived:c-no-smoking-announcement', type:3, task:'C', authoredAnswerDecision:'Combine proposal with director approval', bankAction:'add-derived-after-approval', finalUsableFact:'A no-smoking announcement should play whenever a toilet door is opened.', provenance:['p4-whatsapp-when-the-person-opens-the-toilet-door-play-no-smoking-c1ad568','p4-whatsapp-i-like-it-yes-eaba539'], supersededBy:null
  }]
};

const migration = {
  version:'2016-b2-stage4-migration-v2',
  obsoleteStructuralToEvidence,
  from:[{
    oldVersion:'2016-b2-stage4-route-v1',
    oldStorageKey:'edmund-2016-b2-super-curation-stage4-v3-unified-route',
    evidenceRule:'Preserve every stable evidence ID, Podcast-review ID and classification-revision ID that still exists.',
    currentRule:'Map an obsolete visit/return current step to its origin evidence; never keep a removed structural ID.',
    incompleteRule:'Keep only completed IDs present in the rebuilt route; do not turn cursor position into completion.',
    completeRule:'Treat the rebuilt route as complete only when every retained rebuilt step was actually completed in the old state.',
    bankRule:'Recompute the bank from the migrated cursor; never copy a future projected entry.'
  },{
    oldVersion:audit.version,
    oldStorageKey:audit.storageKey,
    evidenceRule:'Preserve stable record IDs byte-for-byte.',
    currentRule:'Map currentId to the same evidence ID in the new global sequence.',
    incompleteRule:'Preserve current ID, bookmarks and drafts; do not fabricate completed prefix IDs.',
    completeRule:'Preserve all 235 evidence IDs as completed, clear stageComplete, and require the new structural events/final audit.',
    bankRule:'Re-filter raw saved bank IDs and add Podcast/derived entries only when their new boundary has been reached.'
  }]
};

write('stage4-approved-route.json', route);
write('stage4-knowledge-state.json', knowledgeState);
write('stage4-route-decision-table.json', routeDecision);
write('stage4-podcast-boundaries.json', {version:'2016-b2-stage4-podcast-boundaries-v2', reviews:podcastReviews});
write('stage4-progressive-revisions.json', {version:'2016-b2-stage4-progressive-revisions-v2', revisions});
write('stage4-detour-legality.json', {version:'2016-b2-stage4-detour-legality-v2', policy:'zero cross-file detours by explicit product-owner instruction', prohibitedStepKinds:['routeVisit','routeReturn'], detours:detourLegality});
write('stage4-bank-eligibility.json', bankEligibility);
write('stage4-migration-register.json', migration);

console.log(`2016 B2 Stage 4 route artifacts: ${records.length} unchanged evidence records -> ${sequence.length} unified steps`);
console.log(`Record payload SHA-256: ${recordPayloadSha256}`);
