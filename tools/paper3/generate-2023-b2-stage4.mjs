#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';

const sourcePath=process.argv[2];
const outputPath=process.argv[3]||'paper3/2023-b2/curation/source-units.js';
const boundaryPath='tools/paper3/2023-b2-stage4-reviewed-boundaries.json';
const ledgerPath='paper3/2023-b2/stage4-evidence-ledger.json';
const mappingPath='docs/paper3/2023_B2_STAGE4_SOURCE_MAPPING.md';
const layoutPath='paper3/2023-b2/curation/reference/layout.js';
if(!sourcePath)throw Error('Usage: generate-2023-b2-stage4.mjs <authority.md> [output.js]');
const markdown=fs.readFileSync(sourcePath,'utf8');
const boundaryManifest=JSON.parse(fs.readFileSync(boundaryPath,'utf8'));
const start=markdown.indexOf('## Data File page 5'),end=markdown.indexOf('## Question-Answer Book',start);
if(start<0||end<0)throw Error('Could not locate the Data File page 5–10 authority boundary');

const stripWrapper=value=>{
 const text=value.trim().replace(/\s{2,}$/,'');
 for(const [open,close] of [['“','”'],['「','」']])if(text.startsWith(open)&&text.endsWith(close))return text.slice(open.length,-close.length);
 return text;
};
const slug=value=>value.normalize('NFKD').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,72)||'visual';
const field=(body,label)=>body.match(new RegExp(`^\\*\\*${label}[:：]?\\*\\*\\s*(.+)$`,'m'))?.[1]?.trim();
const promptLabels=['這句在說甚麼','這句有甚麼用','這項圖像資料顯示甚麼','這項圖像資料有甚麼用','為甚麼採用這個作答決定','答案可以怎樣處理'];
const standardPrompts=['這句在說甚麼','這句有甚麼用','為甚麼採用這個作答決定','答案可以怎樣處理'];
const visualSelectors=new Map([
 ['Photograph of William cleaning the flooded floor','.gossip-sheet figure'],
 ['Article hierarchy, flood photograph and tabloid layout','.gossip-sheet'],
 ['Chef’s hat in Frame 2','.story-frame:nth-child(2) .story-art'],
 ['Fruit selection in Frame 3','.story-frame:nth-child(3) .story-art'],
 ['Pie in Frame 6','.story-frame:nth-child(6) .story-art'],
 ['Scooter in Frame 8','.story-frame:nth-child(8) .story-art'],
 ['Eight-frame sequence, arrows and comment links','.chef-storyboard'],
 ['Alternating chat bubbles, speaker labels and message order','.chef-chat-shell'],
 ['Email hierarchy, numbered sections and update labels','.email-window'],
 ['Fire extinguisher, fire-exit and chicken icons','.course-symbols'],
 ['Three-provider comparison layout and course hierarchy','.chef-courses'],
 ['Smiling face after “Life’s so much easier now!”','.review-emoticon-smile'],
 ['Winking face after “You’re welcome!”','.review-emoticon-wink'],
 ['Review rows, course-title tabs, emoticons and page boundary','.chef-reviews']
]);
const visualAnchors=new Map([
 ['Photograph of William cleaning the flooded floor','p5-u16'],['Article hierarchy, flood photograph and tabloid layout','p5-u1'],
 ['Chef’s hat in Frame 2','p6-u5'],['Fruit selection in Frame 3','p6-u6'],['Pie in Frame 6','p6-u12'],['Scooter in Frame 8','p6-u16'],
 ['Eight-frame sequence, arrows and comment links','p6-u21'],['Alternating chat bubbles, speaker labels and message order','p7-u46'],
 ['Email hierarchy, numbered sections and update labels','p8-u27'],['Fire extinguisher, fire-exit and chicken icons','p9-u5'],
 ['Three-provider comparison layout and course hierarchy','p9-u47'],['Smiling face after “Life’s so much easier now!”','p10-u39'],
 ['Winking face after “You’re welcome!”','p10-u45'],['Review rows, course-title tabs, emoticons and page boundary','p10-u50']
]);
const textAnchors=new Map([
 ['df-p6-frame-1','p6-u18'],
 ['df-p6-frame-3','p6-u19'],
 ['df-p6-frame-4','p6-u20'],
 ['df-p6-frame-8','p6-u21']
]);

const pageParts=markdown.slice(start,end).split(/^## Data File page (\d+).*$/m);
const clauseUnits=[],seenIds=new Map();
for(let part=1;part<pageParts.length;part+=2){
 const page=Number(pageParts[part]),blocks=pageParts[part+1].split(/^### /m).slice(1);
 for(const block of blocks){
  const heading=block.split('\n',1)[0].trim(),visual=heading.startsWith('Visual unit — ');
  const excerptRaw=visual?field(block,'Visual observation'):field(block,'Excerpt');
  const zhRaw=visual?field(block,'中文說明'):field(block,'中文翻譯');
  const typeRaw=field(block,'類型'),status=field(block,'作答決定'),prompts=[];
  for(const label of promptLabels){const match=block.match(new RegExp(`^- \\*\\*${label}：\\*\\*\\s*(.+)$`,'m'));if(match)prompts.push({label,text:match[1].trim()});}
  if(!excerptRaw||!zhRaw||!typeRaw||!status||prompts.length!==4)throw Error(`Incomplete authority record on page ${page}: ${heading}`);
  const title=visual?heading.slice('Visual unit — '.length):stripWrapper(heading);
  const base=`df-p${page}-${visual?'visual-':''}${slug(title)}`,occurrence=(seenIds.get(base)||0)+1;
  seenIds.set(base,occurrence);
  const id=occurrence===1?base:`${base}-${occurrence}`,type=Number(typeRaw.match(/^[1-6]/)?.[0]),visualSelector=visual?visualSelectors.get(title):undefined;
  if(!type||(visual&&!visualSelector))throw Error(`Invalid authority record: ${id}`);
  clauseUnits.push({id,p:page,kind:visual?'visual':'text',q:visual?title:stripWrapper(excerptRaw),excerpt:stripWrapper(excerptRaw),translation:stripWrapper(zhRaw),t:type,typeLabel:typeRaw,status,prompts,authorityHeading:heading,...(visualSelector?{visualSelector}:{})});
 }
}
const expectedClause={5:62,6:40,7:71,8:61,9:90,10:104},clauseByPage=countsByPage(clauseUnits);
if(clauseUnits.length!==428||!sameCounts(clauseByPage,expectedClause))throw Error(`Clause-analysis count mismatch: ${clauseUnits.length} ${JSON.stringify(clauseByPage)}`);
const boundaries=boundaryManifest.units,expectedSource={5:28,6:21,7:46,8:27,9:47,10:50},sourceByPage=countsByPage(boundaries);
if(boundaries.length!==219||boundaryManifest.total!==219||!sameCounts(sourceByPage,expectedSource))throw Error(`Reviewed source-boundary mismatch: ${boundaries.length} ${JSON.stringify(sourceByPage)}`);

const sandbox={};vm.runInNewContext(fs.readFileSync(layoutPath,'utf8')+';this.__nativePages23=nativePages23;',sandbox);
const nativePages=sandbox.__nativePages23,boundaryRanges=new Map(),componentRanges=new Map();
for(let page=5;page<=10;page++){
 const source=sourceNormalize(htmlToText(nativePages[page-1]));let cursor=0;
 for(const boundary of boundaries.filter(unit=>unit.p===page)){
  const needle=sourceNormalize(boundary.q),at=source.indexOf(needle,cursor);
  if(at<0)throw Error(`Reviewed source boundary not found: ${boundary.id} ${boundary.q}`);
  boundaryRanges.set(boundary.id,{start:at,end:at+needle.length});cursor=at+needle.length;
 }
 cursor=0;
 for(const component of clauseUnits.filter(unit=>unit.p===page&&unit.kind==='text')){
  const needle=sourceNormalize(component.excerpt),at=source.indexOf(needle,cursor);
  if(at<0)throw Error(`Clause analysis not found in source order: ${component.id} ${component.excerpt}`);
  componentRanges.set(component.id,{start:at,end:at+needle.length});cursor=at+needle.length;
 }
}
const componentsByBoundary=new Map(boundaries.map(unit=>[unit.id,[]]));
const exclusionsByBoundary=new Map(boundaries.map(unit=>[unit.id,[]]));
for(const component of clauseUnits){
 if(component.kind==='visual'){
  const anchor=visualAnchors.get(component.q);if(!anchor)throw Error(`Visual has no reviewed anchor: ${component.q}`);
  componentsByBoundary.get(anchor).push(component);continue;
 }
 const explicitAnchor=textAnchors.get(component.id);
 if(explicitAnchor){componentsByBoundary.get(explicitAnchor).push(component);continue;}
 const range=componentRanges.get(component.id);
 const boundary=boundaries.find(unit=>{if(unit.p!==component.p)return false;const candidate=boundaryRanges.get(unit.id);return range.start>=candidate.start&&range.end<=candidate.end;});
 if(boundary){componentsByBoundary.get(boundary.id).push(component);continue;}
 if(component.p===10&&range.start>=boundaryRanges.get('p10-u50').end){exclusionsByBoundary.get('p10-u50').push(component);continue;}
 throw Error(`Clause analysis crosses or misses reviewed boundaries: ${component.id}`);
}

const approvedStatuses=new Set(['不寫入答案','合併寫入','只作指路','只用來判斷證據狀態','只保留結論','只控制語氣／格式','獨立寫入']);
const statusPriority={1:['獨立寫入','合併寫入','只保留結論'],2:['合併寫入','獨立寫入','只保留結論'],3:['只保留結論','合併寫入','獨立寫入'],4:['只控制語氣／格式','合併寫入'],5:['只作指路','只用來判斷證據狀態','只控制語氣／格式','不寫入答案'],6:['不寫入答案']};
const primaryTypeLabels={1:'1 Task A 直接可用',2:'2 Task B 直接可用',3:'3 Task C 直接可用',4:'4 語義相關／可轉述',5:'5 提示／指路／證據狀態',6:'6 無關／行政／不採用'};
const units=boundaries.map(boundary=>{
 const components=componentsByBoundary.get(boundary.id);
 if(!components.some(component=>component.kind==='text'))throw Error(`Reviewed source unit has no text analysis: ${boundary.id}`);
 const textComponents=components.filter(component=>component.kind==='text');
 const taskTypes=[...new Set(textComponents.map(component=>component.t).filter(type=>type>=1&&type<=3))];
 if(taskTypes.length>1)throw Error(`Source unit mixes task-specific types and must be split: ${boundary.id} ${taskTypes.join(',')}`);
 // Sentence boundaries control learner navigation; the approved clause
 // analysis controls the primary task and every source mark. Otherwise a
 // Task A/B/C clue is flattened into generic green merely because its
 // sentence also contains context or an aside.
 const primaryType=taskTypes[0]||boundary.t;
 const statuses=components.map(component=>component.status),status=statusPriority[primaryType].find(value=>statuses.includes(value))||statuses[0];
 if(!approvedStatuses.has(status))throw Error(`Unapproved primary status on ${boundary.id}: ${status}`);
 const translations=textComponents.map(component=>component.translation);
 const translation=translations.length===1?translations[0]:translations.map((value,index)=>`（${index+1}）${value}`).join(' ');
 const prompts=standardPrompts.map((label,index)=>{
  const detail=components.map(component=>`${component.kind==='visual'?`視覺「${component.q}」`:`「${component.excerpt}」`}：${component.prompts[index].text}`);
  if(index===1)detail.unshift(`整句判斷：${boundary.a}`);return{label,text:detail.join(' ')};
 });
 const documentedExclusions=exclusionsByBoundary.get(boundary.id).map(component=>({analysisId:component.id,exactPhrase:component.excerpt,reason:'出版來源聲明屬頁底行政資料；Golden Manual v8.2 的已審核第 10 頁 50 個 learner-facing source units 明確不另設一步。'}));
 const componentMarks=textComponents.map(component=>({id:component.id,q:component.excerpt,t:component.t,typeLabel:component.typeLabel,status:component.status,sourceStart:componentRanges.get(component.id).start}));
 return{id:boundary.id,p:boundary.p,kind:'text',q:boundary.q,excerpt:boundary.q,translation,t:primaryType,typeLabel:primaryTypeLabels[primaryType],status,prompts,a:prompts.map(prompt=>`${prompt.label}：${prompt.text}`).join('\\n'),authorityHeading:boundary.q,componentIds:components.map(component=>component.id),componentCount:components.length,componentMarks,legacyKeys:components.map(component=>component.id),relatedVisualSelectors:components.filter(component=>component.kind==='visual').map(component=>component.visualSelector),documentedExclusions};
});
const mappedIds=units.flatMap(unit=>unit.componentIds),excludedIds=units.flatMap(unit=>unit.documentedExclusions.map(item=>item.analysisId)),accounted=[...mappedIds,...excludedIds];
if(accounted.length!==428||new Set(accounted).size!==428||clauseUnits.some(component=>!accounted.includes(component.id)))throw Error(`Clause reconciliation failed: mapped ${mappedIds.length}, excluded ${excludedIds.length}`);

const sourceHash=sha256(markdown),boundaryHash=sha256(fs.readFileSync(boundaryPath,'utf8'));
const types=countValues(units.map(unit=>unit.t)),statuses=countValues(units.map(unit=>unit.status));
const sourceTitles={5:'Big Cheese Celebrity Food Gossip article',6:'Draft storyboard for the promotional video, with Dante Cruz’s comments',7:'Chat between William Puddle and Archie Li',8:'All staff weekly email from Dante Cruz',9:'Corporate Training Intranet page',10:'Corporate Training: reviews from previous participants'};
const taskLabels={1:'Task A',2:'Task B',3:'Task C',4:'Semantic / relationship',5:'Instruction / update / evidence-state',6:'Rejected / unusable'};
const ledgerUnits=units.map((unit,index)=>({id:unit.id,sourceId:`data-file-page-${unit.p}`,sourceTitle:sourceTitles[unit.p],printedPage:unit.p,readerPage:unit.p,section:unit.q,kind:unit.kind,exactPhrase:unit.excerpt,normalizedPhrase:ledgerNormalize(unit.excerpt),domTarget:`page ${unit.p} whole-source text match scoped by source order`,translation:unit.translation,task:taskLabels[unit.t],type:unit.t,typeLabel:unit.typeLabel,answerStatus:unit.status,evidenceBankAction:unit.status,prompts:unit.prompts,order:index+1,originatingStage4StepId:unit.id,clauseAnalysisIds:unit.componentIds,clauseAnalysisCount:unit.componentCount,relatedVisualSelectors:unit.relatedVisualSelectors,documentedExclusions:unit.documentedExclusions,authoritySha256:sourceHash,boundaryManifestSha256:boundaryHash,certification:'UNCERTIFIED'}));
const componentOwner=new Map();
for(const unit of units){for(const id of unit.componentIds)componentOwner.set(id,{sourceUnitId:unit.id,disposition:'learner-facing analysis'});for(const item of unit.documentedExclusions)componentOwner.set(item.analysisId,{sourceUnitId:unit.id,disposition:'documented administrative exclusion'});}
const clauseAnalysisInventory=clauseUnits.map(component=>({...component,...componentOwner.get(component.id)}));
fs.writeFileSync(ledgerPath,JSON.stringify({schemaVersion:2,authority:path.basename(sourcePath),authoritySha256:sourceHash,boundaryAuthority:path.basename(boundaryPath),boundaryManifestSha256:boundaryHash,certification:'UNCERTIFIED',reviewStatus:{nativeReader:'NOT RUN',studentWithoutMarkingScheme:'NOT RUN',projectOwner:'NOT RUN'},total:ledgerUnits.length,byPage:sourceByPage,clauseAnalysisTotal:clauseUnits.length,clauseAnalysisByPage:clauseByPage,types,statuses,units:ledgerUnits,clauseAnalysisInventory},null,2)+'\n');

const escapeCell=value=>String(value??'').replace(/\|/g,'\\|').replace(/\r?\n/g,'<br>');
const mappingRows=ledgerUnits.map(unit=>`| ${unit.order} | \`${unit.id}\` | \`${unit.sourceId}\` | ${unit.printedPage} | ${escapeCell(unit.exactPhrase)} | ${unit.clauseAnalysisCount} | ${escapeCell(unit.relatedVisualSelectors.join(', ')||'—')} | ${unit.task} | ${unit.typeLabel} | ${unit.answerStatus} | ${unit.documentedExclusions.length?escapeCell(unit.documentedExclusions.map(item=>item.exactPhrase).join('; ')):'—'} | \`paper3/2023-b2/curation/source-units.js\` (generated record \`${unit.id}\`) |`).join('\n');
fs.writeFileSync(mappingPath,`# 2023 B2 Stage 4 source mapping\n\nStatus: **UNCERTIFIED**. Native-reader review: **NOT RUN**. Student-without-marking-scheme review: **NOT RUN**. Project-owner approval: **NOT RUN**.\n\nClause/visual-analysis authority: \`${path.basename(sourcePath)}\`\n\nAuthority SHA-256: \`${sourceHash}\`\n\nReviewed whole-source boundary authority: \`${path.basename(boundaryPath)}\`\n\nBoundary SHA-256: \`${boundaryHash}\`\n\nThis is the complete mapping for the Golden Manual v8.2 total of 219 learner-facing Stage 4 source units. All 428 clause/fragment/visual analyses are reconciled exactly once: 424 are displayed inside their whole-source unit and four page-footer publication fragments are documented administrative exclusions under the final reviewed unit.\n\n| # | Stable step ID | Source ID | Page | Exact whole-source unit | Preserved analyses | Visual selectors | Task / meaning | Primary type | One answer status | Documented exclusion | Implementation |\n| ---: | --- | --- | ---: | --- | ---: | --- | --- | --- | --- | --- | --- |\n${mappingRows}\n`);

const preamble=`// Generated from the approved 2023 B2 deep analysis and Golden Manual v8.2 source boundaries.\n// Do not edit by hand; run tools/paper3/generate-2023-b2-stage4.mjs.\nconst sourceUnits23Meta = ${JSON.stringify({version:'1.1',date:'2026-12-03',source:path.basename(sourcePath),sha256:sourceHash,boundaryManifest:path.basename(boundaryPath),boundarySha256:boundaryHash,total:units.length,byPage:sourceByPage,clauseAnalysisTotal:clauseUnits.length,clauseAnalysisByPage:clauseByPage,types,statuses,certification:'UNCERTIFIED'},null,2)};\nconst sourceUnits23 = `;
const postamble=`;
const archivedDataRows23=rows.filter(r=>r.stage===3);
const atomicNormalize23=text=>text.toLowerCase().replace(/[^\\p{L}\\p{N}]/gu,'');
const priorAtomicKey23=savedEntry23||key23(rows[i]);
const oldUsageAtomic23=stableUsage();
const atomicRows23=sourceUnits23.map(unit=>({...unit,stage:3,leaf:unit.p,origin:'authority',state:'CURRENT',sourceUnitId:unit.id}));
for(let page=5;page<=10;page++){
 const doc=new DOMParser().parseFromString(nativePages23[page-1],'text/html');
 const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let source='';
 while(walker.nextNode()){const node=walker.currentNode;if(!node.parentElement.closest('.translation,details,header,textarea'))source+=atomicNormalize23(node.data);}
 let cursor=0;
 for(const row of atomicRows23.filter(r=>r.p===page)){
  const needle=atomicNormalize23(row.excerpt),start=source.indexOf(needle,cursor);
  if(start<0)throw Error('Source unit not found in reading order: '+row.id+' '+row.excerpt);
  row.sourceStart=start;cursor=start+needle.length;
 }
}
for(const old of archivedDataRows23){
 const oldQuote=(old.legacyQuote||old.q).replace(/^(Archie|William):\\s*/,'');
 const oldNeedle=atomicNormalize23(oldQuote);
 const match=atomicRows23.find(r=>r.p===old.p&&(oldNeedle.includes(atomicNormalize23(r.excerpt))||atomicNormalize23(r.excerpt).includes(oldNeedle)));
 if(match)match.legacyKeys=[...new Set([...(match.legacyKeys||[]),key23(old),...(old.legacyKeys||[])])];
}
for(const row of atomicRows23)row.referenceNotes=manualBaseRows23.filter(old=>old.p===row.p&&atomicNormalize23(old.manualQuote||old.q).includes(atomicNormalize23(row.excerpt||row.q)));
const atomicStart23=rows.findIndex(r=>r.stage===3);
rows.splice(atomicStart23,archivedDataRows23.length,...atomicRows23);
const atomicResume23=entry23(priorAtomicKey23);if(atomicResume23>=0)i=atomicResume23;else i=Math.min(i,rows.length-1);
for(const [task,state] of Object.entries(oldUsageAtomic23)){const at=entry23(state.key);if(at>=0){shownByTask[task]={i:at,n:state.n};positions[task]=at;}}
E('jump23').replaceChildren(...rows.map((r,j)=>new Option((j+1)+' · '+(r.q||r.a).slice(0,48),j)));
`;
fs.writeFileSync(outputPath,preamble+JSON.stringify(units,null,2)+postamble);
console.log(JSON.stringify({total:units.length,byPage:sourceByPage,clauseAnalysisTotal:clauseUnits.length,clauseAnalysisByPage:clauseByPage,types,statuses,excluded:excludedIds.length,sha256:sourceHash},null,2));

function countsByPage(records){return Object.fromEntries([5,6,7,8,9,10].map(page=>[page,records.filter(record=>record.p===page).length]));}
function sameCounts(actual,expected){return Object.entries(expected).every(([key,value])=>actual[key]===value);}
function countValues(values){return Object.fromEntries([...new Set(values)].sort((a,b)=>String(a).localeCompare(String(b))).map(value=>[value,values.filter(item=>item===value).length]));}
function sha256(value){return crypto.createHash('sha256').update(value).digest('hex');}
function decodeEntities(value){const named={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(_,token)=>{if(token[0]==='#')return String.fromCodePoint(token[1].toLowerCase()==='x'?parseInt(token.slice(2),16):parseInt(token.slice(1),10));return named[token.toLowerCase()]??`&${token};`;});}
function htmlToText(html){return decodeEntities(html.replace(/<p class="translation"[^>]*>[\s\S]*?<\/p>/gi,' ').replace(/<details[\s\S]*?<\/details>/gi,' ').replace(/<header[\s\S]*?<\/header>/gi,' ').replace(/<textarea[\s\S]*?<\/textarea>/gi,' ').replace(/<[^>]+>/g,' '));}
function sourceNormalize(value){return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
function ledgerNormalize(value){return value.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();}
