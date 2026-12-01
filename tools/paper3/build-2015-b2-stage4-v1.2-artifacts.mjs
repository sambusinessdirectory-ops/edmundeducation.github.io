import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const projectRoot=process.argv[2];
const outputRoot=process.argv[3];
if(!projectRoot||!outputRoot)throw new Error('usage: node builder.mjs <project-root> <output-root>');

const read=relative=>fs.readFileSync(path.join(projectRoot,relative),'utf8');
const digestFile=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const digestRelative=relative=>digestFile(path.join(projectRoot,relative));
const esc=value=>String(value??'—').replace(/\|/g,'\\|').replace(/\r?\n/g,'<br>');
const table=(headers,rows)=>[
  `| ${headers.join(' | ')} |`,
  `|${headers.map(()=> '---').join('|')}|`,
  ...rows.map(row=>`| ${row.map(esc).join(' | ')} |`)
].join('\n');

const context={window:{},console};vm.createContext(context);
for(const file of ['super-curation-data.js','super-curation-stage2-data.js','super-curation-stage3-data.js']){
  vm.runInContext(read(`paper3/2015-b2/${file}`),context,{filename:file});
}
const stage1=context.window.EDMUND_2015_B2_CURATION;
const stage2=context.window.EDMUND_2015_B2_CATEGORIZATION;
const stage3=context.window.EDMUND_2015_B2_STAGE3;
const ledger=JSON.parse(read('paper3/2015-b2/stage4-evidence-ledger.json'));
const sourceById=new Map(ledger.sources.map(source=>[source.id,source]));
const unitById=new Map(ledger.units.map(unit=>[unit.id,unit]));
const stage1ById=new Map(stage1.steps.map(step=>[step.id,step]));
const stage2ById=new Map(stage2.documents.map(document=>[document.id,document]));

const analysisPath='/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2015_B2_Fact_Line_Deep_Analysis.md';
const manualPath="/Volumes/(Pro-G) Sam's Data/Golden Manuals/Paper 3/Step Arragement - 2012_B2_STAGE4_GOLDEN_MANUAL_v1.2.md";

const stage2SourceIds={
  'ultimatum-information':'p2-doc-ultimatum-information',
  'bubblegum-myface':'p2-doc-myface',
  'anca-email':'p2-doc-anca-email',
  'hket-article':'p2-doc-hket-article',
  'equipment-email':'p2-doc-equipment-email',
  'skype-chat':'p2-doc-skype-chat',
  'gossip-week':'p2-doc-gossip-week',
  'uk-news-transcript':'p2-doc-news-transcript'
};

const dependency={
  'ultimatum-information':'None; it independently defines the manufacturer enquiry fields.',
  'bubblegum-myface':'Stage 3 merchandise decisions confirm which candidate fan suggestions survive.',
  'anca-email':'Its quoted 2 April enquiry is earlier context; the 10 April reply defines the unanswered concerns.',
  'hket-article':'Anca’s benefit/location concern establishes why its tourism-recognition evidence matters.',
  'equipment-email':'Anca’s over-40kg concern makes the weight table directly relevant; Stage 2 already identifies it as B.',
  'skype-chat':'Continues the Anca/equipment logistics chain, then progressively discovers Task C character evidence.',
  'gossip-week':'Boss-named Task C claims source; later evidence must retain attribution and rebut it.',
  'uk-news-transcript':'Boss-named Task C similar-incidents source and Mark’s competing account; read after the claims it answers.',
  'data-file-footer':'Administrative furniture only; no substantive dependency.'
};

const permittedPhase={
  'ultimatum-information':'A','bubblegum-myface':'A','anca-email':'B','hket-article':'B',
  'equipment-email':'B','skype-chat':'B','gossip-week':'C','uk-news-transcript':'C','data-file-footer':'final'
};

const sourceReason={
  'ultimatum-information':'Boss Letter explicitly names this A source; it defines what the supplier enquiry must include.',
  'bubblegum-myface':'Boss Letter explicitly names this A source for popularity and design suggestions.',
  'anca-email':'Boss Letter explicitly instructs Starsky to answer Ms Ma’s questions and concerns.',
  'hket-article':'Stage 2 confirms B; it answers the tourism/location-benefit branch opened by Anca.',
  'equipment-email':'Stage 2 confirms B; it directly answers Anca’s over-40kg equipment question and must precede later backward comparisons from the chat.',
  'skype-chat':'Stage 2 provisionally classifies it B; it completes the logistics chain before progressively adding C at its exact trigger.',
  'gossip-week':'Boss Letter explicitly names the C claims source; it begins the C reading line after B is complete.',
  'uk-news-transcript':'Boss Letter explicitly routes the learner to similar incidents; it also provides Mark’s competing account after the claims source.',
  'data-file-footer':'Grouped administrative ending; it is processed once after every substantive source.'
};

const sourceEntryAuthority={
  'ultimatum-information':'Boss Letter explicit reference',
  'bubblegum-myface':'Boss Letter explicit reference',
  'anca-email':'Boss Letter explicit reference',
  'hket-article':'Stage 2 confirmed task classification',
  'equipment-email':'Stage 2 confirmed task classification',
  'skype-chat':'Stage 2 provisional classification',
  'gossip-week':'Boss Letter explicit reference',
  'uk-news-transcript':'Boss Letter explicit reference',
  'data-file-footer':'Administrative ending'
};

const sourceRuns=['ultimatum-information','bubblegum-myface','anca-email','hket-article','equipment-email','skype-chat','gossip-week','uk-news-transcript','data-file-footer'];
const reviews=[
  {
    id:'2015-stage4-review-podcast-merchandise',fieldId:'3-4',field:'Merchandise / Souvenirs for Asian Tour',phase:'A',
    afterSource:'bubblegum-myface',
    precedingSourceSet:['ultimatum-information','bubblegum-myface'],
    followingSourceSet:['anca-email','hket-article','equipment-email','skype-chat','gossip-week','uk-news-transcript','data-file-footer'],
    boundaryKind:'complete Task A reading line',
    why:'Both currently known A documents are complete; the saved/heard merchandise field now resolves quantity, deadline and final product decisions before the learner leaves Task A.',
    projectionRule:'Project only Stage 3 cue material already heard/saved in field 3-4. Do not replay audio, move the Stage 3 cursor, or infer unheard cues.',
    ownerApproval:'APPROVED — user authorized implementation on 2026-12-01'
  },
  {
    id:'2015-stage4-review-podcast-video',fieldId:'3-2',field:'Music Video (May 19)',phase:'B',
    afterSource:'skype-chat',
    precedingSourceSet:['anca-email','hket-article','equipment-email','skype-chat'],
    followingSourceSet:['gossip-week','uk-news-transcript','data-file-footer'],
    boundaryKind:'complete Task B reading line',
    why:'Every source known as B before close reading is complete, including the provisionally B Skype chat; the saved/heard video field can now be integrated before the C line begins.',
    projectionRule:'Project only Stage 3 cue material already heard/saved in field 3-2. Do not replay audio, move the Stage 3 cursor, or infer unheard cues.',
    ownerApproval:'APPROVED — user authorized implementation on 2026-12-01'
  }
];
const reviewAfter=new Map(reviews.map(review=>[review.afterSource,review]));

const detours=[
  {origin:'2015-data-skype-chat-did-starsky-get-in-touch',destinationSource:'anca-email',destinationEvidence:null,reason:'Return to Anca’s reply to verify the still-unresolved venue questions.'},
  {origin:'2015-data-skype-chat-wants-to-know-weight',destinationSource:'equipment-email',destinationEvidence:null,reason:'Return to the already-read equipment table for the exact over-40kg items.'},
  {origin:'2015-data-skype-chat-i-ll-send-you-an-email-now',destinationSource:'equipment-email',destinationEvidence:null,reason:'Return to the already-read email produced by this promise and continue with its exact table evidence.'},
  {origin:'2015-data-gossip-week-mad-mark',destinationSource:'skype-chat',destinationEvidence:'2015-data-skype-chat-mark-s-a-good-kid',reason:'Compare the magazine’s violent framing with Malcolm’s already-read attributed character evidence.'},
  {origin:'2015-data-uk-news-transcript-he-falls-over',destinationSource:'gossip-week',destinationEvidence:'2015-data-gossip-week-pushed-me-over',reason:'Compare Mark’s account with the already-read attributed Gossip Week allegation.'}
];
const detourByOrigin=new Map(detours.map(detour=>[detour.origin,detour]));

const routeDecisions=[
  {position:1,phase:'A',source:'ultimatum-information',whyNow:'Open the first Boss-named A source and establish the manufacturer’s enquiry requirements.',whyNotEarlier:'Nothing substantive precedes the first permitted A source.',whyNotLater:'The requirements frame how later product evidence must be selected and specified.',continuity:'Read all 13 units in original source order.'},
  {position:2,phase:'A',source:'bubblegum-myface',whyNow:'Complete the second currently known A source and apply the supplier context to fan product/design evidence.',whyNotEarlier:'The supplier requirements should be known before candidate product details are evaluated.',whyNotLater:'The A reading line must be complete before the A Podcast review or any B source.',continuity:'Read all 36 units in original source order.'},
  {position:3,phase:'A boundary',source:'2015-stage4-review-podcast-merchandise',whyNow:'The complete A reading line is known and the saved/heard A field can be integrated.',whyNotEarlier:'Reviewing after only the starting source would falsely imply the unfinished MyFace source was complete.',whyNotLater:'The A synthesis belongs before the first B source so task phases remain explicit.',continuity:'One boundary event; no source is split and no audio is replayed.'},
  {position:4,phase:'B',source:'anca-email',whyNow:'Open the Boss-named B starting source that defines the venue manager’s questions.',whyNotEarlier:'All A sources and the A review must finish first.',whyNotLater:'The remaining B sources answer concerns introduced here.',continuity:'Read all 21 units in original source order.'},
  {position:5,phase:'B',source:'hket-article',whyNow:'Use the confirmed B tourism source to answer the benefit/location branch after Anca defines it.',whyNotEarlier:'Its relevance depends on the questions established by Anca’s reply.',whyNotLater:'Printed/source order and conceptual benefit evidence precede the later logistics sources.',continuity:'Read all 29 units in original source order.'},
  {position:6,phase:'B',source:'equipment-email',whyNow:'Read the confirmed B weight table before the chat that points back to it.',whyNotEarlier:'Anca and the tourism-benefit branch establish the request before detailed logistics.',whyNotLater:'Reading it after the chat would make two comparisons forward and illegal under §36.5.',continuity:'Read all 13 units in original source order.'},
  {position:7,phase:'B',source:'skype-chat',whyNow:'Complete the remaining provisionally B source after every other currently known B document.',whyNotEarlier:'Anca, tourism evidence and the equipment email are already-classified B sources and must not remain unread at the B boundary.',whyNotLater:'The chat belongs to the B line under current knowledge; its later C discovery cannot retroactively move the document.',continuity:'Read all 32 units in original order; preserve one B→B+C revision and three backward comparison pairs.'},
  {position:8,phase:'B boundary',source:'2015-stage4-review-podcast-video',whyNow:'The complete B reading line is known and the saved/heard B field can be integrated.',whyNotEarlier:'A review before the Skype chat would omit a source already classified B before Stage 4.',whyNotLater:'The B synthesis must precede the first C source even though the chat has discovered C evidence.',continuity:'One boundary event; no source is split and no audio is replayed.'},
  {position:9,phase:'C',source:'gossip-week',whyNow:'Begin the C line with the Boss-named claims source after A and B are complete.',whyNotEarlier:'No C phase may begin while an approved A/B reading line remains incomplete.',whyNotLater:'The UK transcript responds to these claims, so the attributed allegation source must be known first.',continuity:'Read all 24 units in original order; add one backward comparison to earlier Skype evidence.'},
  {position:10,phase:'C',source:'uk-news-transcript',whyNow:'Complete the C line with Mark’s account and the requested similar incidents.',whyNotEarlier:'Its rebuttal relationship is clearest after the attributed Gossip Week claims are known.',whyNotLater:'It is the final substantive source and must precede only administrative ending/audit.',continuity:'Read all 37 units in original order; add one backward comparison to Gossip Week.'},
  {position:11,phase:'final',source:'data-file-footer',whyNow:'Process repeated administrative furniture once after all substantive evidence.',whyNotEarlier:'Administrative noise must not interrupt any task reading line.',whyNotLater:'It must be accounted for before the final coverage assertion.',continuity:'One grouped visual unit representing identical repeated furniture.'},
  {position:12,phase:'final',source:'2015-data-stage4-final-coverage-audit',whyNow:'Assert coverage only after every source, review, revision and detour invariant is satisfied.',whyNotEarlier:'Any earlier completion claim would be false while route events remain.',whyNotLater:'This is the terminal Stage 4 event.',continuity:'Terminal audit; no substantive source follows.'}
];

const candidateSteps=[];
const sourceRanges={};
const firstReadIndex={};
for(const sourceId of sourceRuns){
  const units=ledger.units.filter(unit=>unit.sourceId===sourceId).sort((a,b)=>a.sourceUnitOrder-b.sourceUnitOrder);
  const start=candidateSteps.length+1;
  firstReadIndex[sourceId]=start;
  for(const unit of units){
    candidateSteps.push({id:unit.id,kind:'unit',phase:permittedPhase[sourceId],sourceId,unitOrder:unit.sourceUnitOrder,tasks:unit.tasks,type:unit.type});
    const detour=detourByOrigin.get(unit.id);
    if(detour){
      candidateSteps.push({id:`${unit.id}--route-visit`,kind:'route-visit',phase:permittedPhase[sourceId],sourceId,routeFrom:unit.id,destinationSource:detour.destinationSource,destinationEvidence:detour.destinationEvidence});
      candidateSteps.push({id:`${unit.id}--route-return`,kind:'route-return',phase:permittedPhase[sourceId],sourceId,routeFrom:unit.id,returnTo:unit.id});
    }
  }
  sourceRanges[sourceId]={first:start,last:candidateSteps.length,unitCount:units.length};
  const review=reviewAfter.get(sourceId);
  if(review)candidateSteps.push({id:review.id,kind:'podcast-review',phase:review.phase,fieldId:review.fieldId,field:review.field});
}
candidateSteps.push({id:'2015-data-stage4-final-coverage-audit',kind:'final-audit',phase:'final'});
candidateSteps.forEach((step,index)=>{step.index=index+1;});
const candidateById=new Map(candidateSteps.map(step=>[step.id,step]));

const detourRegister=detours.map(detour=>{
  const origin=candidateById.get(detour.origin);
  const destinationIndex=detour.destinationEvidence?candidateById.get(detour.destinationEvidence)?.index:firstReadIndex[detour.destinationSource];
  return {
    originEvidence:detour.origin,originIndex:origin.index,
    destinationEvidenceOrSource:detour.destinationEvidence||detour.destinationSource,
    destinationFirstReadIndex:destinationIndex,direction:'backward',
    exactReturn:`${detour.origin}--route-return → ${detour.origin}`,
    legal:destinationIndex<origin.index,reason:detour.reason
  };
});

const stage2ForSource=sourceId=>stage2ById.get(stage2SourceIds[sourceId]);
const bossReferences=sourceId=>{
  const document=stage2ForSource(sourceId);
  if(!document)return [];
  return (document.part1Refs||[]).map(id=>({id,phrase:stage1ById.get(id)?.phrase||'MISSING',title:stage1ById.get(id)?.title||'MISSING'}));
};
const knowledgeStateSnapshot=sourceRuns.map(sourceId=>{
  const source=sourceById.get(sourceId),document=stage2ForSource(sourceId);
  return {
    source:sourceId,bossReference:bossReferences(sourceId),
    stage2CurrentLabel:document?.initialTasks||source.initialTasks,
    provisional:sourceId==='skype-chat',knownDependency:dependency[sourceId],
    permittedFirstPhase:permittedPhase[sourceId],reason:sourceReason[sourceId]
  };
});
const finalDiscoveredTaskAudit=sourceRuns.map(sourceId=>({
  source:sourceId,finalDiscoveredTasks:sourceById.get(sourceId).revisedTasks,
  routeControl:'Audit only — this field must not retroactively control entry order.'
}));

const progressiveRevisionRegister=ledger.classificationRevisions.map(revision=>({
  source:revision.sourceId,originalTasks:revision.initial,triggerEvidenceId:revision.boundaryStepId,
  addedTask:revision.revised.filter(task=>!revision.initial.includes(task)),newCumulativeTasks:revision.revised,
  rewindResult:`Before ${revision.boundaryStepId}, restore Task ${revision.initial.join(' + ')} only; remove the later C stamp/revision effect and any unreached C bank projection.`
}));

const evidenceBankEligibilityRegister=ledger.units.map(unit=>({
  evidenceId:unit.id,type:unit.type,task:unit.tasks.join('+')||'—',authoredAnswerDecision:unit.decision,
  bankAction:unit.addToBank?`Add to Task ${unit.tasks.join('+')} bank`:'Do not add',
  finalUsableFact:unit.addToBank?unit.answerHandling:`No — ${unit.answerHandling}`,
  supersededBy:'—'
}));

const oldDetourOrigins=[
  '2015-data-skype-chat-did-starsky-get-in-touch',
  '2015-data-skype-chat-wants-to-know-weight',
  '2015-data-skype-chat-i-ll-send-you-an-email-now',
  '2015-data-skype-chat-is-he-really-so-violent',
  '2015-data-gossip-week-according-to-ruari-king'
];
const preservedDetourOrigins=new Set(oldDetourOrigins.slice(0,3));
const migrationRegister=ledger.units.map(unit=>({
  oldVersion:'2015-b2-stage4-v1',oldStableId:unit.id,newStableIds:[unit.id],
  stateFieldsAffected:'stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId',
  semanticEquivalence:'Exact same authored evidence unit',
  completedStateHandling:'Preserve by stable ID; its new display index is derived from the candidate route.'
}));
for(const origin of oldDetourOrigins){
  for(const suffix of ['--route-visit','--route-return']){
    const preserved=preservedDetourOrigins.has(origin);
    migrationRegister.push({
      oldVersion:'2015-b2-stage4-v1',oldStableId:`${origin}${suffix}`,
      newStableIds:preserved?[`${origin}${suffix}`]:[],
      stateFieldsAffected:'stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId',
      semanticEquivalence:preserved?'Exact same backward comparison':'None; the old step was a forward visit to unread evidence and is prohibited.',
      completedStateHandling:preserved?'Preserve by stable ID.':'Do not mark a replacement detour complete. Drop completed/visited structural ID; map current position/bookmark to the stable origin evidence unit.'
    });
  }
}
for(const detour of detours.slice(3))for(const suffix of ['--route-visit','--route-return'])migrationRegister.push({
  oldVersion:'—',oldStableId:'—',newStableIds:[`${detour.origin}${suffix}`],
  stateFieldsAffected:'completed, visited, bookmarks',semanticEquivalence:'New legal backward comparison; no old learner action is equivalent.',
  completedStateHandling:'Begin incomplete. Do not infer completion from the removed forward route.'
});
for(const review of reviews)migrationRegister.push({
  oldVersion:'—',oldStableId:'—',newStableIds:[review.id],
  stateFieldsAffected:'completed, visited, complete',semanticEquivalence:'New cumulative review boundary.',
  completedStateHandling:'For an old fully complete Stage 4 save only, grant migration credit when every preceding source unit is complete and the matching Stage 3 field is already heard/saved; otherwise leave incomplete.'
});
migrationRegister.push({
  oldVersion:'2015-b2-stage4-v1',oldStableId:'2015-data-stage4-final-coverage-audit',newStableIds:['2015-data-stage4-final-coverage-audit'],
  stateFieldsAffected:'stepId, completed, visited, bookmarks, complete',semanticEquivalence:'Same terminal audit ID, but stronger aggregate prerequisites.',
  completedStateHandling:'Preserve ID; set complete=true only after all 219 candidate steps and aggregate route/review/revision/detour/bank gates pass.'
});

const sourceInventory=sourceRuns.map(sourceId=>{
  const source=sourceById.get(sourceId),document=stage2ForSource(sourceId);
  return {
    sourceId,printedPage:source.printedPage,nativeRoot:source.sectionSelector,documentType:source.documentType,
    writerOrSpeaker:source.writer,intendedAudience:source.audience,dateTime:source.date,
    bossLetterReference:bossReferences(sourceId),stage2KnownClassification:document?.initialTasks||source.initialTasks,
    provisionalStatus:sourceId==='skype-chat',dependency:dependency[sourceId],proposedReadingPhase:permittedPhase[sourceId],
    finalDiscoveredTasksAuditOnly:source.revisedTasks
  };
});

const invariants={
  evidenceUnitCount:ledger.units.length,sourceCount:sourceRuns.length,substantiveSourceCount:sourceRuns.length-1,
  detourCount:detourRegister.length,reviewCount:reviews.length,revisionCount:progressiveRevisionRegister.length,
  finalAuditCount:1,displayedStepCount:candidateSteps.length,
  bankEligibleCount:evidenceBankEligibilityRegister.filter(row=>row.bankAction!=='Do not add').length,
  bankByTask:Object.fromEntries(['A','B','C'].map(task=>[task,ledger.units.filter(unit=>unit.addToBank&&unit.tasks.includes(task)).length])),
  nonBankableType1To3Count:ledger.units.filter(unit=>unit.type<=3&&!unit.addToBank).length,
  allDetoursBackward:detourRegister.every(row=>row.legal),
  allEvidenceIdsUnique:new Set(ledger.units.map(unit=>unit.id)).size===ledger.units.length,
  everyEvidenceUnitExactlyOnce:ledger.units.every(unit=>candidateSteps.filter(step=>step.id===unit.id).length===1),
  reviewsAfterCompleteLines:reviews.every(review=>candidateById.get(review.id).index===sourceRanges[review.afterSource].last+1)
};
if(!invariants.allDetoursBackward||!invariants.allEvidenceIdsUnique||!invariants.everyEvidenceUnitExactlyOnce||!invariants.reviewsAfterCompleteLines)throw new Error(`candidate invariant failed: ${JSON.stringify(invariants)}`);
if(candidateSteps.length!==219)throw new Error(`candidate count ${candidateSteps.length} != 219`);

const routeSpec={
  schemaVersion:1,documentId:'P3-SC-2015-B2-S4-ROUTE-V1.2',version:'1.2.0',
  status:'approved-for-implementation',implementationAuthorized:true,
  paper:'2015 DSE Paper 3 B2',stage:'Stage 4 — Data File / Fact File / 逐句取證',
  manual:{path:manualPath,sha256:digestFile(manualPath),authority:'principles transfer only; the 2012 route array is not reused'},
  authorityHashes:{
    authoredAnalysis:{path:analysisPath,sha256:digestFile(analysisPath)},
    stage1:{path:'paper3/2015-b2/super-curation-data.js',sha256:digestRelative('paper3/2015-b2/super-curation-data.js')},
    stage2:{path:'paper3/2015-b2/super-curation-stage2-data.js',sha256:digestRelative('paper3/2015-b2/super-curation-stage2-data.js')},
    stage3:{path:'paper3/2015-b2/super-curation-stage3-data.js',sha256:digestRelative('paper3/2015-b2/super-curation-stage3-data.js')},
    stage3CueLedger:{path:'paper3/2015-b2/stage3-cue-ledger.json',sha256:digestRelative('paper3/2015-b2/stage3-cue-ledger.json')},
    evidenceLedger:{path:'paper3/2015-b2/stage4-evidence-ledger.json',sha256:digestRelative('paper3/2015-b2/stage4-evidence-ledger.json')}
  },
  unresolvedAuthorityConflicts:[],
  approvedAuthorityDecisions:[
    'Place the Task A Podcast review after the two complete Task A source runs.',
    'Place the Task B Podcast review after all four complete Task B source runs.',
    'Replace the two old forward detours with backward comparisons to already-read evidence.',
    'Use the derived 219-step count because §35.5 defines count as an output, not a target.'
  ],
  sourceInventory,knowledgeStateSnapshot,finalDiscoveredTaskAudit,routeDecisions,
  podcastBoundaryRegister:reviews,progressiveRevisionRegister,detourLegalityRegister:detourRegister,
  evidenceBankEligibilityRegister,migrationRegister,
  candidateRoute:{sourceRunOrder:sourceRuns,sourceRanges,steps:candidateSteps},invariants,
  ownerApproval:{
    routeOwner:'APPROVED',podcastBoundaryOwner:'APPROVED',approvedAt:'2026-12-01',
    approvalNote:'User instructed Codex to implement the complete proposed route and review the finished result afterward.'
  }
};

const knowledgeRows=knowledgeStateSnapshot.map(row=>[
  `\`${row.source}\``,row.bossReference.map(ref=>`\`${ref.id}\`: “${ref.phrase}”`).join('<br>')||'None',
  row.stage2CurrentLabel.join('+')||'—',row.knownDependency,row.permittedFirstPhase,row.reason
]);
const finalTaskRows=finalDiscoveredTaskAudit.map(row=>[`\`${row.source}\``,row.finalDiscoveredTasks.join('+')||'—',row.routeControl]);
const inventoryRows=sourceInventory.map(row=>[
  `\`${row.sourceId}\``,row.printedPage,`\`${row.nativeRoot}\``,row.documentType,row.writerOrSpeaker,row.intendedAudience,row.dateTime,
  row.bossLetterReference.map(ref=>ref.phrase).join('<br>')||'None',row.stage2KnownClassification.join('+')||'—',row.provisionalStatus?'Yes':'No',row.dependency,row.proposedReadingPhase,row.finalDiscoveredTasksAuditOnly.join('+')||'—'
]);
const routeRows=routeDecisions.map(row=>[
  row.position,row.phase,`\`${row.source}\``,row.source in sourceEntryAuthority?sourceEntryAuthority[row.source]:(row.source.startsWith('2015-stage4-review')?'Approved cumulative boundary event':'Administrative ending'),
  row.whyNow,row.whyNotEarlier,row.whyNotLater,row.continuity
]);
const podcastRows=reviews.map(row=>[
  `\`${row.id}\``,row.fieldId,row.precedingSourceSet.map(id=>`\`${id}\``).join(', '),row.followingSourceSet.map(id=>`\`${id}\``).join(', '),
  `${row.boundaryKind}: ${row.why}`,row.projectionRule,row.ownerApproval
]);
const revisionRows=progressiveRevisionRegister.map(row=>[
  `\`${row.source}\``,row.originalTasks.join('+'),`\`${row.triggerEvidenceId}\``,row.addedTask.join('+'),row.newCumulativeTasks.join('+'),row.rewindResult
]);
const detourRows=detourRegister.map(row=>[
  `\`${row.originEvidence}\``,row.originIndex,`\`${row.destinationEvidenceOrSource}\``,row.destinationFirstReadIndex,row.direction,`\`${row.exactReturn}\``,row.legal?'YES':'NO'
]);
const bankRows=evidenceBankEligibilityRegister.map(row=>[
  `\`${row.evidenceId}\``,row.type,row.task,row.authoredAnswerDecision,row.bankAction,row.finalUsableFact,row.supersededBy
]);
const migrationRows=migrationRegister.map(row=>[
  row.oldVersion,`\`${row.oldStableId}\``,row.newStableIds.length?row.newStableIds.map(id=>`\`${id}\``).join('<br>'):'DROP',row.stateFieldsAffected,row.semanticEquivalence,row.completedStateHandling
]);

const markdown=`# 2015 B2 Stage 4 · v1.2 mandatory pre-implementation artifacts

Status: **approved for implementation on 2026-12-01**  
Document ID: \`${routeSpec.documentId}\`  
Candidate result: **${candidateSteps.length} steps** = ${ledger.units.length} evidence units + ${detourRegister.length*2} detour/return steps + ${reviews.length} Podcast reviews + 1 final audit.

This document implements §35–38 of \`Step Arragement - 2012_B2_STAGE4_GOLDEN_MANUAL_v1.2.md\` for **2015 B2**. It transfers principles only. It does not copy the 2012 route array, and the machine route below was derived without importing \`super-curation-stage4-runtime.js\`.

## Phase 0 · authority intake

${table(['Authority','Path','SHA-256'],[
  ['v1.2 manual',manualPath,routeSpec.manual.sha256],
  ['Authored line analysis',analysisPath,routeSpec.authorityHashes.authoredAnalysis.sha256],
  ['Stage 1','paper3/2015-b2/super-curation-data.js',routeSpec.authorityHashes.stage1.sha256],
  ['Stage 2','paper3/2015-b2/super-curation-stage2-data.js',routeSpec.authorityHashes.stage2.sha256],
  ['Stage 3','paper3/2015-b2/super-curation-stage3-data.js',routeSpec.authorityHashes.stage3.sha256],
  ['Stage 3 cue ledger','paper3/2015-b2/stage3-cue-ledger.json',routeSpec.authorityHashes.stage3CueLedger.sha256],
  ['Stage 4 authored evidence ledger','paper3/2015-b2/stage4-evidence-ledger.json',routeSpec.authorityHashes.evidenceLedger.sha256]
])}

Approved mandatory authority decisions:

${routeSpec.approvedAuthorityDecisions.map(item=>`- ${item}`).join('\n')}

## Required source inventory (§35.2)

${table(['sourceId','Printed page','Native root','Document type','Writer/speaker','Audience','Date/time','Boss reference','Stage 2 known label','Provisional?','Dependency','Proposed phase','Final tasks (audit only)'],inventoryRows)}

## Artifact 1 · knowledge-state snapshot (§36.1)

${table(['Source','Boss reference','Stage 2 current label','Known dependency','Permitted first phase','Reason'],knowledgeRows)}

Final discovered tasks are deliberately separated so they cannot control entry order:

${table(['Source','Final discovered tasks','Route-control rule'],finalTaskRows)}

## Artifact 2 · route decision table (§36.2)

${table(['Route position','Phase','Source / event','Entry authority','Why now','Why not earlier','Why not later','Continuity rule'],routeRows)}

### Candidate source runs and displayed ranges

${table(['Source','First displayed index','Last displayed index','Atomic units'],sourceRuns.map(id=>[`\`${id}\``,sourceRanges[id].first,sourceRanges[id].last,sourceRanges[id].unitCount]))}

The A and B review events occur immediately after their complete reading lines. The final count is calculated after route events, never used as a design constraint.

## Artifact 3 · Podcast boundary register (§36.3)

${table(['Review ID','Field','Preceding source set','Following source set','Why this boundary','Heard/saved projection rule','Owner approval'],podcastRows)}

There is no Task C Podcast field in the 2015 note sheet, so this candidate invents no C review.

## Artifact 4 · progressive revision register (§36.4)

${table(['Source','Original tasks','Trigger evidence ID','Added task','New cumulative tasks','Rewind result'],revisionRows)}

## Artifact 5 · detour legality register (§36.5)

${table(['Origin evidence','Origin index','Destination evidence/source','Destination first-read index','Direction','Exact return','Legal?'],detourRows)}

The old Skype→Gossip and Gossip→UK-news visits were forward references. They are not preserved. Their pedagogical comparisons are re-expressed at later evidence points as legal backward comparisons.

## Artifact 6 · evidence-bank eligibility register (§36.6)

Summary: ${invariants.bankEligibleCount} eligible = A ${invariants.bankByTask.A}, B ${invariants.bankByTask.B}, C ${invariants.bankByTask.C}. Exactly ${invariants.nonBankableType1To3Count} Type 1–3 unit is non-bankable, proving type alone is not the bank rule.

${table(['Evidence ID','Type','Task','Authored answer decision','Bank action','Final usable fact','Superseded by'],bankRows)}

## Artifact 7 · migration register (§36.7)

${table(['Old version','Old stable ID','New stable ID(s)','State fields affected','Semantic equivalence','Completed-state handling'],migrationRows)}

## Independent candidate invariants

${table(['Invariant','Result'],Object.entries(invariants).map(([key,value])=>[key,typeof value==='object'?JSON.stringify(value):String(value)]))}

## Plain-language candidate rationale

1. Finish both A sources, then review only the A listening notes already heard or saved.
2. Start B with Anca’s questions, then read the tourism evidence and equipment table before the Skype chat that refers back to them.
3. Read the complete Skype chat in B because that is its Stage 2 entry label. At the first Mark Nelson line, add C progressively without moving the whole document to C.
4. Review only the B listening notes already heard or saved after every currently known B document is complete.
5. Read Gossip Week before the UK news transcript because the latter supplies a competing account and similar incidents in response to the claims.
6. Every comparison points backward to evidence already read. Returning restores the exact origin.
7. Process repeated footer furniture once, then complete only after every aggregate invariant passes.

## Approval gate

- Route owner: **APPROVED**
- Podcast boundary owner: **APPROVED**
- Approved at: **2026-12-01**
- Implementation authorized: **YES**
- Approval note: ${routeSpec.ownerApproval.approvalNote}
`;

fs.mkdirSync(outputRoot,{recursive:true});
fs.writeFileSync(path.join(outputRoot,'stage4-route-spec-v1.2.json'),`${JSON.stringify(routeSpec,null,2)}\n`);
fs.writeFileSync(path.join(outputRoot,'2015_B2_STAGE4_V1_2_PREIMPLEMENTATION.md'),markdown);
console.log(JSON.stringify({ok:true,outputRoot,invariants,hashes:{json:digestFile(path.join(outputRoot,'stage4-route-spec-v1.2.json')),markdown:digestFile(path.join(outputRoot,'2015_B2_STAGE4_V1_2_PREIMPLEMENTATION.md'))}},null,2));
