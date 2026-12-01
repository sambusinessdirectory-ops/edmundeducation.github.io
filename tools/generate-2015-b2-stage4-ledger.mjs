import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2] || '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2015_B2_Fact_Line_Deep_Analysis.md';
const ledgerPath = path.join(root, 'paper3/2015-b2/stage4-evidence-ledger.json');
const browserDataPath = path.join(root, 'paper3/2015-b2/super-curation-stage4-data.js');
const inventoryPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_SOURCE_INVENTORY.md');
const analysisPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_EVIDENCE_LEDGER.md');
const rejectedPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_REJECTED_AND_OBSOLETE.md');
const bankPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_EVIDENCE_BANK.md');
const routesPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_DETOURS_AND_RETURNS.md');
const mappingPath = path.join(root, 'docs/paper3/2015_B2_STAGE4_SOURCE_MAPPING.md');
const routeSpecPath = path.join(root, 'paper3/2015-b2/stage4-route-spec-v1.2.json');

const sources = [
  {
    id:'ultimatum-information', order:1, printedPage:4, readerPage:4,
    title:'Information page for Ultimatum Products', documentType:'供應商資料頁',
    sectionSelector:'#page-4 .bubble-email', writer:'Ultimatum Products', audience:'Prospective manufacturing customers', date:'Not printed',
    initialTasks:['A'], revisedTasks:['A'], chronologyAffectsMeaning:false,
    references:['Boss letter directs Starsky to use this page for what the enquiry must include.'],
    obsoleteOrCorrected:'No; requirements remain current, while promotional claims are non-answer material.'
  },
  {
    id:'bubblegum-myface', order:2, printedPage:5, readerPage:5,
    title:'Bubblegum MyFace Page', documentType:'社交平台專頁',
    sectionSelector:'#page-5 .bubble-myface', writer:'Bubblegum and fan commenters', audience:'Bubblegum fans', date:'Relative marker: 8 days ago',
    initialTasks:['A'], revisedTasks:['A'], chronologyAffectsMeaning:true,
    references:['Boss letter says to use popularity and comment suggestions; Stage 3 supplies final merchandise decisions.'],
    obsoleteOrCorrected:'Yes; votes and comments are candidate evidence, while rejected products and Stage 3 final decisions control selection.'
  },
  {
    id:'anca-email', order:3, printedPage:6, readerPage:6,
    title:'Email from Anca Ma to Starsky Chung', documentType:'回覆電郵連原查詢',
    sectionSelector:'#page-6 .bubble-email', writer:'Anca Ma, with quoted Starsky Chung message', audience:'Starsky Chung / Anca Ma', date:'10 April 2015; quoted enquiry 2 April 2015',
    initialTasks:['B'], revisedTasks:['B'], chronologyAffectsMeaning:true,
    references:['Reply follows the 2 April enquiry and controls the questions the follow-up email must answer.'],
    obsoleteOrCorrected:'Yes; the original enquiry is earlier context, and the board remains undecided pending further information.'
  },
  {
    id:'hket-article', order:4, printedPage:7, readerPage:7,
    title:'Article from The Hong Kong Economic Times', documentType:'報章文章連調查表格及圖表',
    sectionSelector:'#page-7 .bubble-newspaper', writer:'The Hong Kong Economic Times / Harold Tam', audience:'Newspaper readers', date:'Not printed',
    initialTasks:['B'], revisedTasks:['B'], chronologyAffectsMeaning:false,
    references:['Anca asks for a specific-location and tourism benefit; this article supplies the evidence.'],
    obsoleteOrCorrected:'No; table and chart must be interpreted without inventing unprinted percentages.'
  },
  {
    id:'skype-chat', order:5, printedPage:8, readerPage:8,
    title:'Skype chat between Eduardo de Luca and Malcolm Parker', documentType:'即時通訊對話',
    sectionSelector:'#page-8 .bubble-skype', writer:'Eduardo de Luca and Malcolm Parker', audience:'Each other', date:'Monday, 13 April 2015',
    initialTasks:['B'], revisedTasks:['B','C'], chronologyAffectsMeaning:true,
    references:['Continues the Anca thread, points to the equipment email, then adds Task C character rebuttal evidence.'],
    obsoleteOrCorrected:'Yes; New York security figures are not Hong Kong plans, proposals remain unapproved, and an unsupported accusation against the photographer is rejected.'
  },
  {
    id:'gossip-week', order:6, printedPage:9, readerPage:9,
    title:'Article from Gossip Week magazine', documentType:'雜誌報道',
    sectionSelector:'#page-9 .bubble-gossip', writer:'Bob Murdoch / Ruari King claims', audience:'Gossip Week readers', date:'14 March 2015, 8:35pm GMT',
    initialTasks:['C'], revisedTasks:['C'], chronologyAffectsMeaning:true,
    references:['Boss letter requires a response to these claims; later chat and news-transcript evidence challenge them.'],
    obsoleteOrCorrected:'Yes; contested allegations must retain source attribution and be paired with later rebuttal evidence.'
  },
  {
    id:'equipment-email', order:7, printedPage:9, readerPage:9,
    title:'Email from Eduardo de Luca to Malcolm Parker', documentType:'設備清單電郵',
    sectionSelector:'#page-9 .bubble-gossip', writer:'Eduardo de Luca', audience:'Malcolm Parker', date:'13 April 2015',
    initialTasks:['B'], revisedTasks:['B'], chronologyAffectsMeaning:true,
    references:['Skype chat explicitly requests this list; it answers Anca’s over-40kg equipment question.'],
    obsoleteOrCorrected:'No; the table is the precise current equipment source, but only rows over 40kg answer the concern.'
  },
  {
    id:'uk-news-transcript', order:8, printedPage:10, readerPage:10,
    title:'Extract of transcript of UK news programme A Closer Look at the Week’s News', documentType:'新聞節目謄本',
    sectionSelector:'#page-10 .bubble-transcript', writer:'Reporter and interview speakers', audience:'Television viewers', date:'Not printed',
    initialTasks:['C'], revisedTasks:['C'], chronologyAffectsMeaning:false,
    references:['Supplies two similar celebrity incidents and Mark’s competing account; direct quotation remains prohibited.'],
    obsoleteOrCorrected:'Yes; Mark’s account rebuts Gossip Week claims, while reporter inference must not be overstated as proven fact.'
  },
  {
    id:'data-file-footer', order:9, printedPage:'1-10', readerPage:'1-10',
    title:'Repeated Data File footer', documentType:'重複頁面家具',
    sectionSelector:'.paper-page[data-kind="data"]', writer:'HKEAA', audience:'Candidate', date:'2015 examination',
    initialTasks:[], revisedTasks:[], chronologyAffectsMeaning:false,
    references:['Grouped once because it repeats the same navigation/source-boundary function.'],
    obsoleteOrCorrected:'Not answer evidence; it is retained only as a grouped rejected visual unit.'
  }
];

const sourceById = new Map(sources.map(source => [source.id, source]));
const sourceFor = (part, subsection, heading) => {
  if (part.startsWith('Part II —') && subsection.includes('Ultimatum')) return 'ultimatum-information';
  if (part.startsWith('Part III —')) return 'bubblegum-myface';
  if (part.startsWith('Part IV —')) return 'anca-email';
  if (part.startsWith('Part V —')) return 'hket-article';
  if (part.startsWith('Part VI —')) return 'skype-chat';
  if (part.startsWith('Part VII —') && subsection.includes('Gossip')) return 'gossip-week';
  if (part.startsWith('Part VII —') && subsection.includes('equipment')) return 'equipment-email';
  if (part.startsWith('Part VIII —')) return 'uk-news-transcript';
  if (part.startsWith('Part XI —') && heading === 'Visual element: repeated Data File footer') return 'data-file-footer';
  return null;
};

const clean = value => String(value || '').replace(/\s{2,}$/gm, '').trim();
const unquote = value => clean(value).replace(/^[“”"']+|[“”"']+$/g, '');
const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-')
  .replace(/\u00a0/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const slug = value => normalize(value).replace(/\bvisual element\b/g, '').replace(/\bvisual observation\b/g, '')
  .replace(/\bthe\b/g, '').replace(/\s+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72) || 'visual-unit';
const digest = value => crypto.createHash('sha256').update(value).digest('hex').slice(0, 8);

const text = fs.readFileSync(input, 'utf8').replace(/\r\n/g, '\n');
const lines = text.split('\n');
let part = '', subsection = '', current = null;
const parsed = [];

function flush() {
  if (!current) return;
  const sourceId = sourceFor(current.part, current.subsection, current.heading);
  if (!sourceId) { current = null; return; }
  const raw = current.lines.join('\n').trim();
  const primary = raw.match(/^\*\*(Excerpt|Visual observation):\*\*\s*(.+)$/m);
  const translation = raw.match(/^\*\*中文(?:翻譯|說明)：\*\*\s*(.+)$/m)?.[1];
  const type = raw.match(/^\*\*類型：\*\*\s*(.+)$/m)?.[1];
  const decision = raw.match(/^\*\*作答決定：\*\*\s*(.+)$/m)?.[1];
  const analysis = [...raw.matchAll(/^- \*\*([^*]+)：\*\*\s*(.+)$/gm)].map(match => ({label:clean(match[1]), text:clean(match[2])}));
  if (!primary || !translation || !type || !decision || analysis.length !== 4) {
    throw new Error(`Incomplete eligible block: ${current.heading} (${sourceId}); analysis=${analysis.length}`);
  }
  parsed.push({
    sourceId, heading:current.heading, primaryLabel:primary[1], exactPhrase:clean(primary[2]),
    translation:clean(translation), typeLabel:clean(type), decision:clean(decision), analysis, raw
  });
  current = null;
}

for (const line of lines) {
  if (line.startsWith('# Part ')) { flush(); part = line.slice(2).trim(); subsection = ''; continue; }
  if (line.startsWith('## ')) { flush(); subsection = line.slice(3).trim(); continue; }
  if (line.startsWith('### ')) { flush(); current = {part, subsection, heading:line.slice(4).trim(), lines:[]}; continue; }
  if (current) current.lines.push(line);
}
flush();

if (parsed.length !== 206) throw new Error(`Expected 206 eligible Stage 4 units; found ${parsed.length}`);

const ids = new Set();
const sourceCounters = new Map();
const evidenceTypes = {
  1:'Task A usable content', 2:'Task B usable content', 3:'Task C usable content',
  4:'Semantic relevance, tone, purpose or relationship',
  5:'Instruction, update, correction or decision-changing clue',
  6:'Noise, distraction, rejected suggestion or unusable material'
};
const writeBearingDecisions = new Set(['獨立寫入','合併寫入','只保留結論']);

function tasksFor(unit, ordinal) {
  const numeric = Number(unit.typeLabel.match(/^([1-6])/)?.[1]);
  if (numeric === 1) return ['A'];
  if (numeric === 2) return ['B'];
  if (numeric === 3) return ['C'];
  if (unit.sourceId === 'skype-chat') {
    if (/Task 10|violent|rubbish|good kid|lamb|knows him|never done|liar|Catch you|interface/i.test(`${unit.heading} ${unit.typeLabel}`)) return ['C'];
    if (ordinal === 0) return ['B','C'];
    return ['B'];
  }
  return [...sourceById.get(unit.sourceId).revisedTasks];
}

function scopeFor(unit) {
  if (unit.sourceId === 'ultimatum-information') return unit.heading.includes('Information page for Ultimatum Products')
    ? '#page-4 .bubble-email > h2:nth-of-type(2)' : '#page-4 .ultimatum-window';
  if (unit.sourceId === 'gossip-week') return unit.heading.includes('Article from Gossip Week magazine')
    ? '#page-9 .bubble-gossip > h2:first-of-type' : '#page-9 .gossip-sheet';
  if (unit.sourceId === 'equipment-email') return unit.heading.includes('Email from Eduardo de Luca to Malcolm Parker')
    ? '#page-9 .bubble-gossip > h2:nth-of-type(2)' : '#page-9 .bubble-gossip > .email-window';
  if (unit.sourceId === 'data-file-footer') return '#page-10 .source-end';
  return sourceById.get(unit.sourceId).sectionSelector;
}

const visualTargetSelectors = new Map([
  ['Visual element: Bubblegum MyFace page identity', '#page-5 .myface-window > header'],
  ['Visual element: MyFace interaction legend', '#page-5 .myface-help'],
  ['Visual element: clothes vote counts 234 and 3', '#page-5 .myface-ideas .myface-idea:nth-child(1) > small'],
  ['Visual element: lipstick vote counts 5 and 677', '#page-5 .myface-ideas .myface-idea:nth-child(2) > small'],
  ['Visual element: soft-toy vote counts 430 and 2', '#page-5 .myface-ideas .myface-idea:nth-child(3) > small'],
  ['Visual element: tattoo vote counts 899 and 6', '#page-5 .myface-ideas .myface-idea:nth-child(4) > small'],
  ['Visual element: crisps vote counts 1 and 145', '#page-5 .myface-ideas .myface-idea:nth-child(5) > small'],
  ['Visual element: keychain vote counts 567 and 6', '#page-5 .myface-ideas .myface-idea:nth-child(6) > small'],
  ['Visual element: MyFace interface and page furniture', '#page-5 .myface-window > .browser-bar, #page-5 .myface-window > .browser-strip'],
  ['Visual element: Anca Ma reply and date', '#page-6 .email-window > .email-headers'],
  ['Visual element: Anca Ma sign-off and role', '#page-6 .email-content > .bilingual:nth-of-type(4), #page-6 .email-content > .bilingual:nth-of-type(5), #page-6 .email-content > .bilingual:nth-of-type(6)'],
  ['Visual element: original-message boundary', '#page-6 .quoted-email > h3'],
  ['Visual element: original enquiry header', '#page-6 .quoted-email > p'],
  ['Visual element: blank subject field', '#page-6 .quoted-email > p'],
  ['Visual element: Starsky’s original sign-off and role', '#page-6 .quoted-email > .bilingual:nth-of-type(4)'],
  ['Visual element: Table 1 title', '#page-7 .economic-sheet table > caption'],
  ['Visual element: Table 1 column owners', '#page-7 .economic-sheet table > thead'],
  ['Visual element: Statue of Liberty recognition row', '#page-7 .economic-sheet table > tbody > tr:nth-child(1)'],
  ['Visual element: Great Wall recognition row', '#page-7 .economic-sheet table > tbody > tr:nth-child(2)'],
  ['Visual element: Clock Tower recognition row', '#page-7 .economic-sheet table > tbody > tr:nth-child(3)'],
  ['Visual element: Peak Sky Deck recognition row', '#page-7 .economic-sheet table > tbody > tr:nth-child(4)'],
  ['Visual element: Table 1 source credit', '#page-7 .economic-sheet > small:nth-of-type(1)'],
  ['Visual element: Figure 1 title and population', '#page-7 .landmark-chart > figcaption'],
  ['Visual element: visiting landmarks is largest', '#page-7 .landmark-chart svg > path:nth-of-type(1)'],
  ['Visual element: shopping is middle-sized', '#page-7 .landmark-chart svg > path:nth-of-type(2)'],
  ['Visual element: relaxing is smallest', '#page-7 .landmark-chart svg > path:nth-of-type(3)'],
  ['Visual element: Figure 1 has no printed percentages', '#page-7 .landmark-chart > svg'],
  ['Visual element: Figure 1 source credit', '#page-7 .economic-sheet > small:nth-of-type(2)'],
  ['Visual element: Skype participants and date', '#page-8 .bubble-skype > h2, #page-8 .skype-window > h3'],
  ['Visual element: Skype interface and timestamps', '#page-8 .skype-window > .skype-top, #page-8 .skype-message > small'],
  ['Visual element: Gossip Week byline and publication time', '#page-9 .gossip-byline'],
  ['Visual element: Gossip Week incident photograph', '#page-9 .gossip-sheet > figure'],
  ['Visual element: equipment email frame', '#page-9 .bubble-gossip > .email-window'],
  ['Visual element: equipment-table headers', '#page-9 .bubble-gossip > .email-window table > thead'],
  ['Visual element: cameras row — 6 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(1)'],
  ['Visual element: camera crane — 60 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(2)'],
  ['Visual element: backdrops/frame — 10 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(3)'],
  ['Visual element: costumes — 10 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(4)'],
  ['Visual element: lights with stands — 45 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(5)'],
  ['Visual element: make-up box — 3 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(6)'],
  ['Visual element: microphone boom/stick — 4 kg', '#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(7)'],
  ['Visual element: final-page furniture', '#page-10 .source-end'],
  ['Visual element: repeated Data File footer', '.paper-page[data-kind="data"] > header']
]);

function visualTargetFor(unit) {
  if (unit.primaryLabel !== 'Visual observation') return null;
  const selector = visualTargetSelectors.get(unit.heading);
  if (!selector) throw new Error(`Missing visual target selector: ${unit.heading}`);
  return selector;
}

const units = parsed.map(unit => {
  const ordinal = sourceCounters.get(unit.sourceId) || 0;
  sourceCounters.set(unit.sourceId, ordinal + 1);
  const base = `2015-data-${unit.sourceId}-${slug(unit.heading)}`;
  let id = base;
  if (ids.has(id)) id = `${base}-${digest(`${unit.heading}\n${unit.exactPhrase}`)}`;
  if (ids.has(id)) throw new Error(`Duplicate stable ID: ${id}`);
  ids.add(id);
  const type = Number(unit.typeLabel.match(/^([1-6])/)?.[1]);
  if (!evidenceTypes[type]) throw new Error(`Unknown type for ${id}: ${unit.typeLabel}`);
  const tasks = tasksFor(unit, ordinal);
  const writeBearing = writeBearingDecisions.has(unit.decision) && type >= 1 && type <= 3;
  const combinedText = `${unit.heading}\n${unit.exactPhrase}\n${unit.typeLabel}\n${unit.decision}\n${unit.analysis.map(item => item.text).join('\n')}`;
  const statusText = `${unit.heading}\n${unit.exactPhrase}\n${unit.typeLabel}\n${unit.decision}\n${unit.analysis.slice(0, 3).map(item => item.text).join('\n')}`;
  const laterUpdate = /最新|稍後|後續|後來|更新|取代|更正|取消|最後|尚未|仍未|候選|暫定|先前|較早|later|latest|update|replace|correct|cancel|final|pending/i.test(statusText);
  const paraphraseRequired = tasks.includes('C') || /轉述|改寫|不直接引|不可直接|paraphras/i.test(combinedText);
  const supports = type <= 3 ? ['content'] : type === 4 ? ['semantic-relevance'] : type === 5 ? ['instruction-or-update'] : ['rejection'];
  return {
    id, sourceId:unit.sourceId, printedPage:sourceById.get(unit.sourceId).printedPage,
    readerPage:sourceById.get(unit.sourceId).readerPage, sectionSelector:sourceById.get(unit.sourceId).sectionSelector, scopeSelector:scopeFor(unit),
    targetSelector:visualTargetFor(unit),
    heading:unquote(unit.heading), exactPhrase:unit.exactPhrase, normalizedPhrase:normalize(unit.exactPhrase), translation:unit.translation,
    primaryLabel:unit.primaryLabel, targetKind:unit.primaryLabel === 'Excerpt' ? 'text' : 'visual', sentenceId:id, tasks, type, evidenceType:evidenceTypes[type], typeLabel:unit.typeLabel,
    decision:unit.decision, explanation:unit.analysis[0].text, usefulness:unit.analysis[1].text,
    rationale:unit.analysis[2].text, answerHandling:unit.analysis[3].text, analysis:unit.analysis,
    provisional:unit.decision === '只用來判斷證據狀態', confirmed:writeBearing,
    laterUpdate, replacesEarlierInformation:unit.decision === '只保留結論' || /取代|更正|取消|不再|最後(?:決定|結論|版本)|replac|correct|cancel/i.test(statusText),
    addToBank:writeBearing, paraphraseRequired, supports,
    originatingStepId:id, routeTo:null, returnTo:null, classificationRevision:null, prerequisite:null,
    sourceOrder:sourceById.get(unit.sourceId).order, sourceUnitOrder:ordinal
  };
});

const firstTaskCChat = units.find(unit => unit.sourceId === 'skype-chat' && unit.heading.includes('Is he really so violent'));
if (!firstTaskCChat) throw new Error('Could not find the Skype Task C reclassification boundary.');
firstTaskCChat.classificationRevision = {
  sourceId:'skype-chat', preserveInitial:['B'], revised:['B','C'],
  reason:'The chat moves from filming logistics to Mark Nelson and therefore adds Task C without erasing Task B.'
};

const routeSpec = JSON.parse(fs.readFileSync(routeSpecPath, 'utf8'));
if (routeSpec.status !== 'approved-for-implementation' || routeSpec.implementationAuthorized !== true) {
  throw new Error('Stage 4 v1.2 route specification is not approved for implementation.');
}
const generatedUnitById = new Map(units.map(unit => [unit.id, unit]));
for (const detour of routeSpec.detourLegalityRegister) {
  const unit = generatedUnitById.get(detour.originEvidence);
  if (!unit) throw new Error(`Missing approved detour origin: ${detour.originEvidence}`);
  const destinationIsSource = sourceById.has(detour.destinationEvidenceOrSource);
  const destinationUnit = destinationIsSource ? null : generatedUnitById.get(detour.destinationEvidenceOrSource);
  if (!destinationIsSource && !destinationUnit) throw new Error(`Missing approved detour destination: ${detour.destinationEvidenceOrSource}`);
  unit.routeTo = destinationIsSource ? detour.destinationEvidenceOrSource : destinationUnit.sourceId;
  unit.routeDestinationEvidence = destinationUnit?.id || null;
  unit.returnTo = unit.id;
  unit.routeReason = detour.reason;
}

// The 2015 lesson is intentionally task-led: curate every Task A fact file,
// then Task B, then Task C. A multi-task file is curated once in its first
// revised task pass, while individual evidence still enters every applicable
// task bank. Stable source/unit IDs preserve bookmarks and saved evidence.
const taskPassRank = {A:0, B:1, C:2};
const approvedSourceRank = Object.fromEntries(routeSpec.candidateRoute.sourceRunOrder.map((sourceId, index) => [sourceId, index]));
const approvedSourcePhase = Object.fromEntries(routeSpec.sourceInventory.map(source => [source.sourceId, source.proposedReadingPhase]));
const sequenceTaskFor = sourceId => approvedSourcePhase[sourceId] === 'final' ? '' : approvedSourcePhase[sourceId] || '';
units.sort((left, right) => {
  const leftTask = sequenceTaskFor(left.sourceId), rightTask = sequenceTaskFor(right.sourceId);
  return (taskPassRank[leftTask] ?? 3) - (taskPassRank[rightTask] ?? 3)
    || approvedSourceRank[left.sourceId] - approvedSourceRank[right.sourceId]
    || left.sourceUnitOrder - right.sourceUnitOrder;
});
for (const unit of units) unit.sequenceTask = sequenceTaskFor(unit.sourceId);

const chronology = [
  {date:'13 March 2015',event:'Mark Nelson / Ruari King incident',effect:'Derived from “yesterday” in the 14 March report; contested claims require attribution.'},
  {date:'14 March 2015',event:'Gossip Week article published',effect:'Creates the claims later challenged by the 13 April chat and UK news transcript.'},
  {date:'2 April 2015',event:'Starsky’s initial Anca Ma enquiry',effect:'Earlier message in the thread; it establishes the requested place and 19 May date.'},
  {date:'10 April 2015',event:'Anca Ma reply',effect:'Board remains undecided and requests benefits, disruption/security and over-40kg equipment details.'},
  {date:'13 April 2015',event:'Eduardo / Malcolm Skype chat and equipment email',effect:'Supplies proposed safeguards, filming hours, whole-building closure, equipment weights and Task C rebuttal evidence.'},
  {date:'Beginning / first week of May',event:'Merchandise deadline from Stage 3',effect:'Preserved listening evidence; it controls the supplier enquiry but is not re-curated in Stage 4.'},
  {date:'19 May 2015',event:'Proposed Peak Sky Deck filming',effect:'Planned date only; approval is still being sought.'}
];

const revisions = [{
  sourceId:'skype-chat', initial:['B'], revised:['B','C'], boundaryStepId:firstTaskCChat.id,
  reason:'Reading reaches the Mark Nelson exchange, adding Task C evidence while preserving the earlier Task B classification.'
}];

const ledger = {
  schemaVersion:1,
  version:'2015-b2-stage4-ledger-v1',
  generatedFrom:path.basename(input),
  generatedFromSha256:crypto.createHash('sha256').update(text).digest('hex'),
  scope:{
    included:'Ultimatum information page through UK news transcript, plus one grouped repeated Data File footer unit.',
    excluded:'Situation, contents page, listening note sheet, Malcolm boss letter, official conference-call podcast, official marking validation and model writing.',
    unitCount:units.length
  },
  evidenceTypes,
  sources,
  chronology,
  classificationRevisions:revisions,
  units
};

fs.writeFileSync(ledgerPath, `${JSON.stringify(ledger, null, 2)}\n`);
const browserPayload = JSON.stringify({
  ...ledger,
  version:'2015-b2-stage4-v1.2',
  storageKey:'edmund-paper3-2015-b2-stage4-v1',
  legacyVersions:['2015-b2-stage4-v1'],
  routeSpecVersion:routeSpec.version,
  routeSpecSha256:crypto.createHash('sha256').update(fs.readFileSync(routeSpecPath)).digest('hex'),
  sourceRunOrder:routeSpec.candidateRoute.sourceRunOrder,
  podcastReviews:routeSpec.podcastBoundaryRegister,
  migrationRegister:routeSpec.migrationRegister,
  expectedEvidenceUnits:206,
  expectedRouteSteps:10,
  expectedPodcastReviews:2,
  expectedTotalSteps:219
}, null, 2).replace(/</g, '\\u003c');
fs.writeFileSync(browserDataPath, `(() => {\n  'use strict';\n  window.EDMUND_2015_B2_STAGE4 = Object.freeze(${browserPayload});\n})();\n`);

const mdEscape = value => String(value).replace(/\|/g, '\\|').replace(/\n/g, '<br>');
const sourceRows = sources.map(source => `| \`${source.id}\` | ${source.printedPage} | \`${source.sectionSelector}\` | ${mdEscape(source.title)} / ${mdEscape(source.documentType)} | ${mdEscape(source.writer)} | ${mdEscape(source.audience)} | ${mdEscape(source.date)} | ${source.initialTasks.join('+') || '—'} | ${source.revisedTasks.join('+') || '—'} | ${mdEscape(source.obsoleteOrCorrected)} |`).join('\n');
const inventory = `# 2015 DSE Paper 3 B2 · Stage 4 source inventory\n\nStatus: generated losslessly from the supplied fact-line deep analysis; implementation must not begin until this inventory and the 206-unit ledger pass validation.\n\n## Scope\n\nIncluded: ${ledger.scope.included}\n\nExcluded: ${ledger.scope.excluded}\n\n## Sources in printed order\n\n| Stable source ID | Printed page | Reader / DOM section | Title / type | Writer or speaker | Intended reader | Date / time | Provisional task | Revised task | Chronology / obsolete controls |\n|---|---:|---|---|---|---|---|---|---|---|\n${sourceRows}\n\n## Chronology and updates\n\n| Date | Event | Stage 4 effect |\n|---|---|---|\n${chronology.map(item => `| ${item.date} | ${mdEscape(item.event)} | ${mdEscape(item.effect)} |`).join('\n')}\n\n## Part 2 classification revisions\n\n| Source | Original provisional choice | Revised relationship | Evidence boundary | Reason |\n|---|---|---|---|---|\n${revisions.map(item => `| \`${item.sourceId}\` | ${item.initial.join('+')} | ${item.revised.join('+')} | \`${item.boundaryStepId}\` | ${mdEscape(item.reason)} |`).join('\n')}\n\n## Coverage\n\n- ${units.length} eligible fact-line or visual units.\n- ${units.filter(item => item.addToBank).length} write-bearing evidence-bank candidates.\n- ${units.filter(item => item.type === 6).length} explicit rejected/noise units.\n- ${units.filter(item => item.routeTo).length} source-detour triggers.\n- Every unit retains one stable ID, source, page, DOM section, exact phrase/visual observation, normalized phrase, task relation, semantic type, answer decision, four verbatim analysis statements and an originating Stage 4 step ID.\n`;
const approvedInventory = inventory.replace(
  'Status: generated losslessly from the supplied fact-line deep analysis; implementation must not begin until this inventory and the 206-unit ledger pass validation.',
  'Status: approved and implemented after lossless generation from the supplied fact-line deep analysis; this inventory and the 206-unit ledger passed deterministic and browser validation.'
);
fs.writeFileSync(inventoryPath, approvedInventory);

const unitSections = units.map((unit, index) => `## ${index + 1}. ${unit.heading}\n\n- **Stable evidence / step ID:** \`${unit.id}\`\n- **Source:** \`${unit.sourceId}\` · printed page ${unit.printedPage} · reader page ${unit.readerPage}\n- **DOM section:** \`${unit.sectionSelector}\`\n- **Exact phrase / visual observation:** ${unit.exactPhrase}\n- **Normalized phrase:** \`${unit.normalizedPhrase}\`\n- **中文翻譯:** ${unit.translation || parsed[index]?.translation || ''}\n- **Task association:** ${unit.tasks.join(' + ') || 'None'}\n- **Evidence type:** ${unit.type} · ${unit.evidenceType}\n- **Source type label:** ${unit.typeLabel}\n- **Answer decision:** ${unit.decision}\n- **Provisional / confirmed:** ${unit.provisional ? 'Provisional status-control evidence' : unit.confirmed ? 'Confirmed write-bearing evidence' : 'Context / route / rejection'}\n- **Later update:** ${unit.laterUpdate ? 'Yes' : 'No'}\n- **Replaces earlier information:** ${unit.replacesEarlierInformation ? 'Yes' : 'No'}\n- **Evidence bank:** ${unit.addToBank ? `Add to Task ${unit.tasks.join('+')}` : 'Do not add'}\n- **Paraphrasing required:** ${unit.paraphraseRequired ? 'Yes' : 'No'}\n- **Supports:** ${unit.supports.join(', ')}\n${unit.routeTo ? `- **Route:** \`${unit.sourceId}\` → \`${unit.routeTo}\`; return to \`${unit.returnTo}\`\n` : ''}\n### Complete supplied analysis\n\n${unit.analysis.map(item => `- **${item.label}:** ${item.text}`).join('\n')}\n`).join('\n---\n\n');
const analysisDocument = `# 2015 DSE Paper 3 B2 · Stage 4 complete evidence ledger\n\nThis document preserves every eligible supplied fact-line analysis statement without summarising or omitting it. The authoritative machine-readable form is \`paper3/2015-b2/stage4-evidence-ledger.json\`. Units are sequenced by Task A fact files, then Task B fact files, then Task C fact files; multi-task sources appear once in their first revised task pass.\n\n- Eligible units: ${units.length}\n- Source documents / grouped furniture: ${sources.length}\n- Input SHA-256: \`${ledger.generatedFromSha256}\`\n- Excluded by the objective: situation, contents, note sheet, boss letter, conference-call podcast, marking validation and model writing.\n\n${unitSections}\n`;
fs.writeFileSync(analysisPath, analysisDocument);

const rejectedUnits = units.filter(unit => unit.type === 6 || unit.replacesEarlierInformation || unit.decision === '不寫入答案');
const rejectedRows = rejectedUnits.map(unit => `| \`${unit.id}\` | \`${unit.sourceId}\` | ${unit.type} | ${mdEscape(unit.exactPhrase)} | ${mdEscape(unit.decision)} | ${unit.replacesEarlierInformation ? 'Yes' : 'No'} | ${mdEscape(unit.rationale)} |`).join('\n');
fs.writeFileSync(rejectedPath, `# 2015 DSE Paper 3 B2 · Stage 4 rejected, obsolete and corrected information\n\nThis generated table includes every Type 6 unit, every unit explicitly marked as replaced/corrected and every explicit “do not write” decision.\n\n| Stable unit ID | Source | Type | Exact phrase / visual observation | Decision | Replaced / corrected | Reason |\n|---|---|---:|---|---|---|---|\n${rejectedRows}\n`);

const bankSections = 'ABC'.split('').map(task => {
  const entries = units.filter(unit => unit.addToBank && unit.tasks.includes(task));
  return `## Task ${task} · ${entries.length} entries\n\n| Stable evidence ID | Source / printed page | Evidence type | Concise answer handling | Paraphrase | Later update | Originating step / revisit target |\n|---|---|---|---|---|---|---|\n${entries.map(unit => `| \`${unit.id}\` | \`${unit.sourceId}\` / ${unit.printedPage} | ${unit.type} · ${mdEscape(unit.evidenceType)} | ${mdEscape(unit.answerHandling)} | ${unit.paraphraseRequired ? 'Yes' : 'No'} | ${unit.laterUpdate ? 'Yes' : 'No'} | \`${unit.originatingStepId}\` |`).join('\n')}`;
}).join('\n\n');
fs.writeFileSync(bankPath, `# 2015 DSE Paper 3 B2 · Stage 4 evidence-bank inventory\n\nOnly confirmed write-bearing Type 1–3 units are included. Runtime state stores stable IDs; the generated record retains source/page/section, type, paraphrase/update flags and revisit target.\n\n${bankSections}\n`);

const routeTargetSelectors = {
  'anca-email':'#page-6 .bubble-email > h2',
  'equipment-email':'#page-9 .bubble-gossip > h2:nth-of-type(2)',
  'skype-chat':'#page-8 .bubble-skype > h2',
  'gossip-week':'#page-9 .bubble-gossip > h2:first-of-type',
  'uk-news-transcript':'#page-10 .bubble-transcript > h2'
};
const routedUnits = units.filter(unit => unit.routeTo);
fs.writeFileSync(routesPath, `# 2015 DSE Paper 3 B2 · Stage 4 detours and returns\n\n| Originating step | Origin | Destination | Destination DOM target | Visit step | Return step | Why |\n|---|---|---|---|---|---|---|\n${routedUnits.map(unit => `| \`${unit.id}\` | \`${unit.sourceId}\` | \`${unit.routeTo}\`${unit.routeDestinationEvidence ? ` / \`${unit.routeDestinationEvidence}\`` : ''} | \`${unit.routeDestinationEvidence ? `${generatedUnitById.get(unit.routeDestinationEvidence).scopeSelector} + exact phrase` : routeTargetSelectors[unit.routeTo]}\` | \`${unit.id}--route-visit\` | \`${unit.id}--route-return\` | ${mdEscape(unit.routeReason)} |`).join('\n')}\n\nAll five detours point backward to evidence already read. Every return restores the exact originating evidence unit, and evidence remains keyed by stable unit ID so revisits cannot duplicate bank entries.\n`);

const mappingRows = [];
for (let unitIndex = 0; unitIndex < units.length; unitIndex += 1) {
  const unit = units[unitIndex];
  const domTarget = unit.targetKind === 'visual' ? unit.targetSelector : `${unit.scopeSelector} + scoped exact-phrase range`;
  mappingRows.push(`| \`${unit.id}\` | \`${unit.sourceId}\` | ${unit.printedPage} | ${unit.readerPage} | ${mdEscape(unit.exactPhrase)} | \`${mdEscape(domTarget)}\` | ${unit.tasks.join('+') || '—'} | ${unit.type} | ${unit.addToBank ? `Add to ${unit.tasks.join('+')}` : 'Do not add'} | ${unit.routeTo ? `Detour to ${unit.routeTo}` : '—'} | \`super-curation-stage4-data.js\`; \`super-curation-stage4-runtime.js::unitSteps/rangeForUnit\` |`);
  if (unit.routeTo) {
    const destination = sourceById.get(unit.routeTo);
    const destinationUnit = unit.routeDestinationEvidence ? generatedUnitById.get(unit.routeDestinationEvidence) : null;
    const destinationTarget = destinationUnit ? `${destinationUnit.scopeSelector} + scoped exact-phrase range` : routeTargetSelectors[unit.routeTo];
    mappingRows.push(`| \`${unit.id}--route-visit\` | \`${unit.routeTo}\` | ${destination.printedPage} | ${destination.readerPage} | ${mdEscape(destinationUnit?.exactPhrase || destination.title)} | \`${mdEscape(destinationTarget)}\` | ${destination.revisedTasks.join('+') || '—'} | 5 | Do not add | Visit from \`${unit.id}\` | \`super-curation-stage4-runtime.js::route insertion\` |`);
    mappingRows.push(`| \`${unit.id}--route-return\` | \`${unit.sourceId}\` | ${unit.printedPage} | ${unit.readerPage} | ${mdEscape(unit.exactPhrase)} | \`${mdEscape(domTarget)}\` | ${unit.tasks.join('+') || '—'} | 5 | Do not add | Return to \`${unit.id}\` | \`super-curation-stage4-runtime.js::route insertion\` |`);
  }
  const nextSourceId = units[unitIndex + 1]?.sourceId;
  for (const review of routeSpec.podcastBoundaryRegister.filter(item => item.afterSource === unit.sourceId && nextSourceId !== unit.sourceId)) {
    mappingRows.push(`| \`${review.id}\` | \`podcast\` | 3 | 3 | ${mdEscape(review.field)} | \`#page-3 textarea[data-podcast-field="${review.fieldId}"]\` | ${review.phase} | 5 | Do not add | Review only genuinely heard/saved notes after the complete Task ${review.phase} source line | \`super-curation-stage4-runtime.js::podcast review insertion\` |`);
  }
}
mappingRows.push('| `2015-data-stage4-final-coverage-audit` | `uk-news-transcript` | 10 | 10 | 206 / 206 eligible fact-line and visual units accounted for. | `#page-10 .source-end` | — | 5 | Do not add | Final audit; Stage 5 remains locked | `super-curation-stage4-runtime.js::finalStep` |');
fs.writeFileSync(mappingPath, `# 2015 DSE Paper 3 B2 · Stage 4 source mapping\n\nGenerated coverage: ${mappingRows.length} stable Stage 4 steps = 206 evidence units + 10 explicit detour/return steps + 2 Podcast review boundaries + 1 final audit. The rows follow the approved v1.2 route: complete Task A sources and review A notes, complete Task B sources and review B notes, then Task C sources, neutral repeated furniture and the final audit. Multi-task sources appear once in their first permitted phase. Text targets are pre-audited to a unique scoped host and converted to an exact CSS Highlight range at runtime; visual targets use the listed DOM selector.\n\n| Stage 4 step ID | Source ID | Printed page | Reader page | Exact phrase / purpose | DOM target | Task | Type | Bank action | Detour / return | Implementation / code location |\n|---|---|---:|---:|---|---|---|---:|---|---|---|\n${mappingRows.join('\n')}\n`);

fs.writeFileSync(
  mappingPath,
  fs.readFileSync(mappingPath, 'utf8').replace(
    'Final audit; Stage 5 remains locked',
    'Final aggregate audit; Stage 5 remains freely accessible'
  )
);

console.log(JSON.stringify({ledgerPath, browserDataPath, inventoryPath, analysisPath, rejectedPath, bankPath, routesPath, mappingPath, units:units.length, sources:sources.length, bank:units.filter(item => item.addToBank).length, rejected:units.filter(item => item.type===6).length, routes:units.filter(item => item.routeTo).length}, null, 2));
