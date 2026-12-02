#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const sourcePath = process.argv[2];
const outputPath = process.argv[3] || 'paper3/2023-b2/curation/source-units.js';
const ledgerPath = 'paper3/2023-b2/stage4-evidence-ledger.json';
const mappingPath = 'docs/paper3/2023_B2_STAGE4_SOURCE_MAPPING.md';
if (!sourcePath) throw new Error('Usage: generate-2023-b2-stage4.mjs <authority.md> [output.js]');

const markdown = fs.readFileSync(sourcePath, 'utf8');
const start = markdown.indexOf('## Data File page 5');
const end = markdown.indexOf('## Question-Answer Book', start);
if (start < 0 || end < 0) throw new Error('Could not locate the Data File page 5–10 authority boundary');

const stripWrapper = value => {
  const text = value.trim().replace(/\s{2,}$/, '');
  const pairs = [['“','”'], ['「','」']];
  for (const [open, close] of pairs) if (text.startsWith(open) && text.endsWith(close)) return text.slice(open.length, -close.length);
  return text;
};
const slug = value => value
  .normalize('NFKD').toLowerCase().replace(/[’']/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 72) || 'visual';
const field = (body, label) => body.match(new RegExp(`^\\*\\*${label}[:：]?\\*\\*\\s*(.+)$`, 'm'))?.[1]?.trim();
const promptLabels = [
  '這句在說甚麼', '這句有甚麼用', '這項圖像資料顯示甚麼', '這項圖像資料有甚麼用',
  '為甚麼採用這個作答決定', '答案可以怎樣處理'
];
const visualSelectors = new Map([
  ['Photograph of William cleaning the flooded floor', '.gossip-sheet figure'],
  ['Article hierarchy, flood photograph and tabloid layout', '.gossip-sheet'],
  ['Chef’s hat in Frame 2', '.story-frame:nth-child(2) .story-art'],
  ['Fruit selection in Frame 3', '.story-frame:nth-child(3) .story-art'],
  ['Pie in Frame 6', '.story-frame:nth-child(6) .story-art'],
  ['Scooter in Frame 8', '.story-frame:nth-child(8) .story-art'],
  ['Eight-frame sequence, arrows and comment links', '.chef-storyboard'],
  ['Alternating chat bubbles, speaker labels and message order', '.chef-chat-shell'],
  ['Email hierarchy, numbered sections and update labels', '.email-window'],
  ['Fire extinguisher, fire-exit and chicken icons', '.course-symbols'],
  ['Three-provider comparison layout and course hierarchy', '.chef-courses'],
  ['Smiling face after “Life’s so much easier now!”', '.review-emoticon-smile'],
  ['Winking face after “You’re welcome!”', '.review-emoticon-wink'],
  ['Review rows, course-title tabs, emoticons and page boundary', '.chef-reviews']
]);
const pageParts = markdown.slice(start, end).split(/^## Data File page (\d+).*$/m);
const units = [];
const seenIds = new Map();
for (let p = 1; p < pageParts.length; p += 2) {
  const page = Number(pageParts[p]);
  const blocks = pageParts[p + 1].split(/^### /m).slice(1);
  for (const block of blocks) {
    const heading = block.split('\n', 1)[0].trim();
    const visual = heading.startsWith('Visual unit — ');
    const excerptRaw = visual ? field(block, 'Visual observation') : field(block, 'Excerpt');
    const zhRaw = visual ? field(block, '中文說明') : field(block, '中文翻譯');
    const typeRaw = field(block, '類型');
    const status = field(block, '作答決定');
    const prompts = [];
    for (const label of promptLabels) {
      const match = block.match(new RegExp(`^- \\*\\*${label}：\\*\\*\\s*(.+)$`, 'm'));
      if (match) prompts.push({label, text: match[1].trim()});
    }
    if (!excerptRaw || !zhRaw || !typeRaw || !status || prompts.length !== 4) {
      throw new Error(`Incomplete authority record on page ${page}: ${heading}`);
    }
    const title = visual ? heading.slice('Visual unit — '.length) : stripWrapper(heading);
    const base = `df-p${page}-${visual ? 'visual-' : ''}${slug(title)}`;
    const occurrence = (seenIds.get(base) || 0) + 1;
    seenIds.set(base, occurrence);
    const id = occurrence === 1 ? base : `${base}-${occurrence}`;
    const type = Number(typeRaw.match(/^[1-6]/)?.[0]);
    if (!type) throw new Error(`Invalid type on ${id}: ${typeRaw}`);
    const excerpt = stripWrapper(excerptRaw);
    const translation = stripWrapper(zhRaw);
    const visualSelector = visual ? visualSelectors.get(title) : undefined;
    if (visual && !visualSelector) throw new Error(`Missing visual selector on page ${page}: ${title}`);
    units.push({
      id, p: page, kind: visual ? 'visual' : 'text', q: visual ? title : excerpt,
      excerpt, translation, t: type, typeLabel: typeRaw, status,
      prompts, a: prompts.map(prompt => `${prompt.label}：${prompt.text}`).join('\n'),
      authorityHeading: heading, ...(visualSelector ? {visualSelector} : {})
    });
  }
}

const expected = {5:62, 6:40, 7:71, 8:61, 9:90, 10:104};
const byPage = Object.fromEntries(Object.keys(expected).map(page => [page, units.filter(unit => unit.p === Number(page)).length]));
if (units.length !== 428 || Object.entries(expected).some(([page,count]) => byPage[page] !== count)) {
  throw new Error(`Authority count mismatch: ${units.length} ${JSON.stringify(byPage)}`);
}
const types = Object.fromEntries([1,2,3,4,5,6].map(type => [type, units.filter(unit => unit.t === type).length]));
const statuses = Object.fromEntries([...new Set(units.map(unit => unit.status))].sort().map(status => [status, units.filter(unit => unit.status === status).length]));
const sourceHash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(markdown));
const hash = [...new Uint8Array(sourceHash)].map(byte => byte.toString(16).padStart(2,'0')).join('');
const sourceTitles = {
  5: 'Big Cheese Celebrity Food Gossip article',
  6: 'Draft storyboard for the promotional video, with Dante Cruz’s comments',
  7: 'Chat between William Puddle and Archie Li',
  8: 'All staff weekly email from Dante Cruz',
  9: 'Corporate Training Intranet page',
  10: 'Corporate Training: reviews from previous participants'
};
const tasks = {1:'Task A', 2:'Task B', 3:'Task C', 4:'Semantic / relationship', 5:'Instruction / update / evidence-state', 6:'Rejected / unusable'};
const ledger = units.map((unit, index) => ({
  id: unit.id,
  sourceId: `data-file-page-${unit.p}`,
  sourceTitle: sourceTitles[unit.p],
  printedPage: unit.p,
  readerPage: unit.p,
  section: unit.authorityHeading,
  kind: unit.kind,
  exactPhrase: unit.excerpt,
  normalizedPhrase: atomicLedgerNormalize(unit.excerpt),
  domTarget: unit.visualSelector || `page ${unit.p} text match scoped by source order`,
  translation: unit.translation,
  task: tasks[unit.t],
  type: unit.t,
  typeLabel: unit.typeLabel,
  answerStatus: unit.status,
  evidenceBankAction: unit.status,
  prompts: unit.prompts,
  order: index + 1,
  originatingStage4StepId: unit.id,
  authoritySha256: hash,
  certification: 'UNCERTIFIED'
}));
fs.writeFileSync(ledgerPath, JSON.stringify({
  schemaVersion: 1,
  authority: path.basename(sourcePath),
  authoritySha256: hash,
  certification: 'UNCERTIFIED',
  reviewStatus: {nativeReader:'NOT RUN', studentWithoutMarkingScheme:'NOT RUN', projectOwner:'NOT RUN'},
  total: ledger.length,
  byPage,
  types,
  statuses,
  units: ledger
}, null, 2) + '\n');
const escapeCell = value => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
const mappingRows = ledger.map(unit => `| ${unit.order} | \`${unit.id}\` | \`${unit.sourceId}\` | ${unit.printedPage} | ${escapeCell(unit.exactPhrase)} | \`${escapeCell(unit.domTarget)}\` | ${unit.task} | ${unit.typeLabel} | ${unit.answerStatus} | — | \`paper3/2023-b2/curation/source-units.js\` (generated record \`${unit.id}\`) |`).join('\n');
fs.writeFileSync(mappingPath, `# 2023 B2 Stage 4 source mapping\n\nStatus: **UNCERTIFIED**. Native-reader review: **NOT RUN**. Student-without-marking-scheme review: **NOT RUN**. Project-owner approval: **NOT RUN**.\n\nAuthority: \`${path.basename(sourcePath)}\`  \nAuthority SHA-256: \`${hash}\`\n\nThis is the complete generated mapping for all ${ledger.length} Stage 4 learner-facing units. Text targets are matched inside the stated reader page in source order; visual targets use the exact selector shown. “—” means the approved authority defines no cross-document detour or return action for that unit. Runtime causality is shared by \`lesson.js\`, \`reference-shell.js\`, \`reference/source-focus.js\` and \`reference/interactions.js\`; paper-specific evidence data is in \`source-units.js\`.\n\n| # | Stable step ID | Source ID | Printed / reader page | Exact phrase or visual observation | DOM target | Task / meaning | Evidence type | Evidence-bank / answer action | Detour / return | Relevant implementation |\n| ---: | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- |\n${mappingRows}\n`);
const preamble = `// Generated from the user-approved 2023 B2 clause-by-clause authority.\n// Do not edit by hand; run tools/paper3/generate-2023-b2-stage4.mjs.\nconst sourceUnits23Meta = ${JSON.stringify({version:'1.0',date:'2026-12-02',source:path.basename(sourcePath),sha256:hash,total:units.length,byPage,types,statuses,certification:'UNCERTIFIED'}, null, 2)};\nconst sourceUnits23 = `;
const postamble = `;
const archivedDataRows23=rows.filter(r=>r.stage===3);
const atomicNormalize23=text=>text.toLowerCase().replace(/[^\\p{L}\\p{N}]/gu,'');
const priorAtomicKey23=savedEntry23||key23(rows[i]);
const oldUsageAtomic23=stableUsage();
const atomicRows23=sourceUnits23.map(unit=>({...unit,stage:3,leaf:unit.p,origin:'authority',state:'CURRENT',sourceUnitId:unit.id}));
// Locate text occurrences in source order. Visual records bind to explicit source elements.
for(let page=5;page<=10;page++){
 const doc=new DOMParser().parseFromString(nativePages23[page-1],'text/html');
 const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let source='';
 while(walker.nextNode()){const node=walker.currentNode;if(!node.parentElement.closest('.translation,details,header,textarea'))source+=atomicNormalize23(node.data);}
 let cursor=0;
 for(const row of atomicRows23.filter(r=>r.p===page)){
  if(row.kind==='visual'){row.sourceStart=cursor;continue;}
  const needle=atomicNormalize23(row.excerpt),start=source.indexOf(needle,cursor);
  if(start<0)throw Error('Source unit not found in reading order: '+row.id+' '+row.excerpt);
  row.sourceStart=start;cursor=start+needle.length;
 }
}
// Preserve historical positions and bookmarks as aliases; new keys are descriptive IDs.
for(const old of archivedDataRows23){
 const oldQuote=(old.legacyQuote||old.q).replace(/^(Archie|William):\\s*/,'');
 const oldNeedle=atomicNormalize23(oldQuote);
 const match=atomicRows23.find(r=>r.p===old.p&&r.kind==='text'&&(oldNeedle.includes(atomicNormalize23(r.excerpt))||atomicNormalize23(r.excerpt).includes(oldNeedle)));
 if(match){(match.legacyKeys??=[]).push(key23(old),...(old.legacyKeys||[]));}
}
for(const row of atomicRows23){
 row.referenceNotes=manualBaseRows23.filter(old=>old.p===row.p&&atomicNormalize23(old.manualQuote||old.q).includes(atomicNormalize23(row.excerpt||row.q)));
}
const atomicStart23=rows.findIndex(r=>r.stage===3);
rows.splice(atomicStart23,archivedDataRows23.length,...atomicRows23);
const atomicResume23=entry23(priorAtomicKey23);if(atomicResume23>=0)i=atomicResume23;else i=Math.min(i,rows.length-1);
for(const [task,state] of Object.entries(oldUsageAtomic23)){const at=entry23(state.key);if(at>=0){shownByTask[task]={i:at,n:state.n};positions[task]=at;}}
E('jump23').replaceChildren(...rows.map((r,j)=>new Option((j+1)+' · '+(r.q||r.a).slice(0,48),j)));
`;
fs.writeFileSync(outputPath, preamble + JSON.stringify(units, null, 2) + postamble);
console.log(JSON.stringify(sourceUnits23MetaForLog(), null, 2));

function sourceUnits23MetaForLog() { return {total:units.length, byPage, types, statuses, sha256:hash}; }
function atomicLedgerNormalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
}
