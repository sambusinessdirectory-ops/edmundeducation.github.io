#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=process.cwd();
const files={
  p3:'paper3/2012-b2/super-curation-stage3-data.js',
  p4:'paper3/2012-b2/super-curation-stage4-data.js',
  p5:'paper3/2012-b2/super-curation-stage5-data.js',
  controller:'paper3/2012-b2/super-curation-stage5.js'
};
const sandbox={window:{},console};vm.createContext(sandbox);
for(const key of ['p3','p4','p5'])vm.runInContext(fs.readFileSync(path.join(root,files[key]),'utf8'),sandbox,{filename:files[key]});
const p3=sandbox.window.EDMUND_2012_B2_PODCAST,p4=sandbox.window.EDMUND_2012_B2_STAGE4,p5=sandbox.window.EDMUND_2012_B2_STAGE5;
const p3ById=new Map(p3.cues.map(item=>[item.id,item]));
const p4ById=new Map(p4.units.map(item=>[item.id,item]));
const p4ByEvidence=new Map(p4.units.filter(item=>item.evidenceId).map(item=>[item.evidenceId,item]));
const dataLines=fs.readFileSync(path.join(root,files.p5),'utf8').split('\n');
const controllerLines=fs.readFileSync(path.join(root,files.controller),'utf8').split('\n');
const lineOf=(lines,needle)=>Math.max(1,lines.findIndex(line=>line.includes(needle))+1);
const safe=value=>String(value).replace(/^2012-writing-[abc]-model-/,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase();
const resolve=ref=>{
  if(ref.kind==='podcast'){
    const cue=p3ById.get(ref.cueId);return {...ref,sourceId:`podcast:${ref.cueId}`,printedPage:3,readerPage:3,phrase:cue?.exactQuote||'',domTarget:`.p3-generated-note[data-cue-id="${ref.cueId}"]`,bankAction:cue?.task&&'ABC'.includes(cue.task)?'mark reached podcast note as used':'source check only'};
  }
  const unit=ref.kind==='data'?p4ByEvidence.get(ref.evidenceId):p4ById.get(ref.stepId);
  return {...ref,sourceId:ref.id,printedPage:unit?.page??null,readerPage:unit?.readerPage??null,phrase:unit?.exactPhrase||'',domTarget:`[data-p4-unit-id="${unit?.id||ref.stepId}"]`,bankAction:ref.kind==='data'?'mark reached evidence-bank row as used':'semantic source check only'};
};
const rows=[];
for(const task of 'ABC'){
  const brief=p5.taskBriefs[task];
  const printedPages=brief.printedPages.join('–'),readerPages=brief.readerPages.join('–');
  for(const step of p5.preparation[task])rows.push({id:step.id,kind:step.kind,task,sourceId:`qab-task-${brief.taskNumber}`,printedPage:printedPages,readerPage:readerPages,phrase:step.quote,domTarget:step.kind==='drafting'?brief.draftFieldIds.map(id=>`#${id}`).join(' + '):`.p5-workspace-${task}`,bankAction:step.kind==='inventory'?'display only reached Stage 3/4 evidence':'none',routeAction:'none',implementation:`${files.p5}:${lineOf(dataLines,'const preparation')}`});
  for(const unit of p5.units.filter(item=>item.task===task)){
    const implementation=`${files.p5}:${lineOf(dataLines,`'${unit.id}'`)}`;
    rows.push({id:unit.id,kind:'model',task,sourceId:`canonical-model-task-${task}`,printedPage:printedPages,readerPage:readerPages,phrase:unit.text,domTarget:`[data-unit-id="${unit.id}"]`,bankAction:'none until a source step is reached',routeAction:unit.sources.length?`${unit.sources.length} explicit source visit(s) follow`:'none',implementation});
    unit.sources.forEach((raw,index)=>{
      const source=resolve(raw),suffix=safe(source.id);
      rows.push({id:`${unit.id}-source-${index+1}-${suffix}`,kind:'source',task,sourceId:source.sourceId,printedPage:source.printedPage,readerPage:source.readerPage,phrase:source.phrase,domTarget:source.domTarget,bankAction:source.bankAction,routeAction:`model ${unit.id} → source ${source.sourceId}`,implementation:`${files.controller}:${lineOf(controllerLines,'unit.sources.forEach')}`});
      rows.push({id:`${unit.id}-return-${index+1}-${suffix}`,kind:'return',task,sourceId:`canonical-model-task-${task}`,printedPage:printedPages,readerPage:readerPages,phrase:unit.text,domTarget:`[data-unit-id="${unit.id}"]`,bankAction:'retain reached used-state',routeAction:`source ${source.sourceId} → model ${unit.id}`,implementation:`${files.controller}:${lineOf(controllerLines,"kind:'return'")}`});
    });
  }
}
rows.push({id:p5.finalStep.id,kind:'complete',task:'ALL',sourceId:'stage5-audit',printedPage:6,readerPage:15,phrase:p5.finalStep.quote,domTarget:'.p5-model-C',bankAction:'no new evidence',routeAction:'none',implementation:`${files.p5}:${lineOf(dataLines,"id:'2012-writing-stage5-complete'")}`});
rows.forEach((row,index)=>{row.order=index+1;});
if(rows.length!==147)throw new Error(`Expected 147 Stage 5 rows, found ${rows.length}`);

const escape=value=>String(value??'—').replaceAll('|','\\|').replaceAll('\n',' ');
const md=[
  '# 2012 B2 Super Curation · Part 5 Source Mapping','',
  'Generated from the paper-specific Stage 5 data and the resolved Stage 3/4 source ledgers. Stable IDs—not numerical indexes—control restoration.','',
  '## Runtime-causality boundary','',
  `- Paper-specific task contracts, canonical model units, explanations and source references: \`${files.p5}\`.`,
  `- Runtime step construction, progressive reveal, source-preview/return, bank-use projection and saved state: \`${files.controller}\`.`,
  '- Stage-level shared visual infrastructure: `paper3/2012-b2/super-curation.css` and the existing reader DOM.',
  '- A shared controller line is cited only where it constructs or projects a class of steps; the paper-specific data line is the unique educational cause for each model unit.',
  '',`## Exact inventory`,``,`- 147 Stage 5 steps: 18 preparation + 38 model units + 45 source visits + 45 returns + 1 final audit.`,`- Canonical model units: Task A 9, Task B 15, Task C 14.`,`- Source references: Task A 12, Task B 17, Task C 16.`,'',
  '| # | Stable step ID | Kind | Task | Source ID | Printed / reader page | Exact phrase | DOM target | Evidence-bank action | Detour / return | Implementation |','|---:|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map(row=>`| ${row.order} | \`${row.id}\` | ${row.kind} | ${row.task} | \`${row.sourceId}\` | ${escape(row.printedPage)} / ${escape(row.readerPage)} | ${escape(row.phrase)} | \`${escape(row.domTarget)}\` | ${escape(row.bankAction)} | ${escape(row.routeAction)} | \`${row.implementation}\` |`),''
];
fs.writeFileSync(path.join(root,'docs/paper3/2012_B2_PART5_SOURCE_MAPPING.md'),md.join('\n'));
fs.writeFileSync(path.join(root,'docs/paper3/2012_B2_PART5_SOURCE_MAPPING.json'),`${JSON.stringify({schema:'2012-b2-stage5-source-mapping-v1',rows},null,2)}\n`);
fs.writeFileSync(path.join(root,'docs/paper3/2012_B2_PART5_MODEL_GUIDES.json'),`${JSON.stringify({
  schema:'2012-b2-stage5-model-guides-v1',modelSource:p5.modelSource,taskBriefs:p5.taskBriefs,
  models:p5.models,units:p5.units,preparation:p5.preparation,finalStep:p5.finalStep
},null,2)}\n`);
console.log(JSON.stringify({rows:rows.length,markdown:'docs/paper3/2012_B2_PART5_SOURCE_MAPPING.md',json:'docs/paper3/2012_B2_PART5_SOURCE_MAPPING.json',modelGuides:'docs/paper3/2012_B2_PART5_MODEL_GUIDES.json'},null,2));
