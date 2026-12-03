#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '../..');
const sourcePath = process.env.PAPER3_2022_STAGE4_ANALYSIS ||
  "/Volumes/(Pro-G) Sam's Data/CodexData/user-data/Documents/ChatGPT/Astra/output/md/2022_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md";
const outDir = path.join(repo, 'tools/paper3/2022-b2-stage4-audit');
const applicationOut = path.join(repo, 'paper3/2022-b2/stage4-data.js');
const screenshotManifestPath = path.join(outDir, 'screenshots/SCREENSHOT_MANIFEST.json');

const normalize = value => String(value || '')
  .normalize('NFKC')
  .replace(/[‘’]/g, "'")
  .replace(/[“”]/g, '"')
  .replace(/[‐‑‒–—―]/g, '-')
  .replace(/&amp;/gi, '&')
  .replace(/\u00a0/g, ' ')
  .replace(/\s+/g, ' ')
  .replace(/\s+([,.;:!?])/g, '$1')
  .trim()
  .toLowerCase();

const slug = value => normalize(value)
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .slice(0, 54) || 'visual';

const cleanExcerpt = value => {
  let text = String(value || '').replace(/\*([^*]+)\*/g, '$1').trim();
  if ((text.startsWith('“') && text.endsWith('”')) || (text.startsWith('"') && text.endsWith('"'))) text = text.slice(1, -1).trim();
  return text;
};

const sourceExactOverrides = new Map([
  ['friday 22nd april 2022, 2pm - main conference room', ['Friday 22nd April 2022, 2pm', 'Main Conference Room']],
  ["his reply? 'i don't think so.'", ['His reply? “I don’t think so.”']],
  ["'you try programming thousands of drones to perform at once!' he snapped.", ['“You try programming thousands of drones to perform at once!” he snapped.']],
  ["'it's complicated.'", ['“It’s complicated.”']],
  ['light emitted must not: exceed levels which interfere with human sleep.', ['Light emitted must not:', '– exceed levels which interfere with human sleep']],
  ['light surface temperature must: be within the range specified by the fire services department.', ['Light surface temperature must:', '– be within the range specified by the Fire Services Department']],
  ["mr chan kat yi, eric - chairperson, wan yuen estate residents' association", ['Mr Chan Kat Yi, Eric Chairperson, Wan Yuen Estate Residents’ Association']],
  ["'i saw this flash outside my window'", ['“I saw this flash outside my window,']],
  ["'we're all lucky that no one was hurt,' said local resident carol bodega.", ['“We’re all lucky that no one was hurt,” said local resident Carol Bodega.']],
  ['anyone could have been crushed under the display.', ['“Anyone could have been crushed under the display.']],
  ['terrible!', ['Terrible!”']],
  ['in attendance: ms pris fong; mr bati khatoon (installation team leader); mr rick lai (chief designer); mr floyd mann (general manager)', ['In attendance', 'Ms Pris Fong · Mr Bati Khatoon (Installation Team Leader) · Mr Rick Lai (Chief Designer) · Mr Floyd Mann (General Manager)']],
  ["she also recommended avoiding mr khatoon's language about 'fault' and 'blame'.", ['She also recommended avoiding Mr Khatoon’s language about “fault” and “blame”.']],
]);

const docs = {
  'p5-news': { page: 5, title: 'Newspaper Clipping from the Hong Kong Newspaper', type: 'newspaper clipping', writer: 'Hong Kong Newspaper reporter; quoted speaker Pris Fong', audience: 'general newspaper readers', date: '14 October 1980 (dateline); event in preceding week', position: 1, tasks: ['A'], provisional: 'Page 5: A + C', revised: 'Task A source', references: 'Pris Fong’s accident; corroborated and sequenced by page 6 diary', chronology: 'Printed before the earlier-dated diary; use the diary to reconstruct 7–30 October 1980.', obsolete: 'Weather warning and contemporaneous rescue detail are not company-history evidence.', root: '#page-5 .diamond-press' },
  'p5-blog': { page: 5, title: 'Emily Plays Travel Blog', type: 'travel blog', writer: 'Emily; expert opinion from Peter O’Rourke', audience: 'travel-blog readers', date: '23 July 2021; describes previous night', position: 2, tasks: ['C'], provisional: 'Page 5: A + C', revised: 'Task C source', references: 'Revisited by page 11 Item 2', chronology: 'The 2022 committee later confirms the blog’s conclusion and adds weather/safety limits.', obsolete: 'Emily’s rhetorical guesses and social details are distractions.', root: '#page-5 .diamond-press' },
  'p6-diary': { page: 6, title: 'Extracts from Pris Fong’s Diary', type: 'dated diary extracts with sketch', writer: 'Pris Fong', audience: 'private diary; later supplied internally for Task 8', date: '7, 8, 9, 10, 11 and 30 October 1980', position: 3, tasks: ['A'], provisional: 'Page 6: A', revised: 'Task A source', references: 'Explains and corroborates page 5 accident; sketch supplies company-name image', chronology: 'Each later entry updates the earlier uncertainty: trapped → rescued → hospital/sketch → diagnosis/reflection → company decision → training plan.', obsolete: 'Earlier uncertainty and fear are historical states, not final outcomes.', root: '#page-6 .diamond-diary' },
  'p7-report': { page: 7, title: 'Shiny Diamond Performance Report', type: 'company performance report', writer: 'Shiny Diamond Lighting Ltd', audience: 'investors and customers', date: 'as at 31 March 2022', position: 4, tasks: ['A', 'B'], provisional: 'Page 7: A + B', revised: 'Multi-task source: growth/ranking for A; outdoor-light commitment for B', references: 'Customer survey on page 8; residents’ concerns on page 9', chronology: 'Current 2022 figures supersede the 1990 baseline; only labelled endpoints are safe to report.', obsolete: 'Unlabelled intermediate chart points must not be invented.', root: '#page-7 .diamond-report' },
  'p7-epd': { page: 7, title: 'EPD Light Emission Guidelines (extract)', type: 'embedded guidelines extract / footnote', writer: 'Environmental Protection Department (as represented in source extract)', audience: 'users of the performance report', date: 'not stated', position: 5, tasks: ['B'], provisional: 'Page 7: A + B', revised: 'Task B source', references: 'Directly answers page 9 light-pollution concern', chronology: 'Current commitment; do not misstate guidelines as the page 11 statutory 11pm rule.', obsolete: 'Indoor surface-temperature clause is irrelevant to the outdoor display.', root: '#page-7 .diamond-report' },
  'p8-survey': { page: 8, title: '2022 Shiny Diamond Customer Survey Results', type: 'survey table', writer: 'Shiny Diamond Lighting Ltd', audience: 'company readers / committee', date: '2022', position: 6, tasks: ['C'], provisional: 'Page 8: C', revised: 'Task C source', references: 'Page 11 calls this the most recent Customer Survey', chronology: 'The later committee treats it as current evidence for neon’s lasting appeal.', obsolete: 'No sample size is supplied; do not invent one or infer the missing 5%.', root: '#page-8 .diamond-survey' },
  'p8-brochure': { page: 8, title: 'Shiny Diamond Products Brochure Page', type: 'product brochure with diagrams and photographs', writer: 'Shiny Diamond Lighting Ltd', audience: 'prospective customers', date: 'current brochure; exact date not stated', position: 7, tasks: ['C'], provisional: 'Page 8: C', revised: 'Task C source', references: 'Podcast points listeners to the current brochure', chronology: 'Current sellable 3D-like products; must not be confused with unavailable true sci-fi 3D projection.', obsolete: 'Price invitation and decorative imagery are not independent evidence.', root: '#page-8 .diamond-brochure' },
  'p9-email': { page: 9, title: 'Email from Wan Yuen Estate Residents’ Association', type: 'formal complaint email', writer: 'Eric Chan, Chairperson', audience: 'Nico Lin / Shiny Diamond Lighting Ltd', date: 'printed metadata in reader: 26 April 2022, 10:18 AM', position: 8, tasks: ['B'], provisional: 'Page 9: B', revised: 'Task B source', references: 'Explicit attachment on page 10; response decisions on page 11 Item 1', chronology: 'Raises concerns; does not establish fault. Later evidence supplies causes, obligations and response tone.', obsolete: 'Residents’ prediction that every facing flat would become bright as day is a concern, not a confirmed fact.', root: '#page-9 .diamond-email' },
  'p10-attachment': { page: 10, title: 'Attachment to the Wan Yuen Estate Residents’ Association Email', type: 'newspaper attachment', writer: 'news reporter; quoted witnesses and engineers', audience: 'general readers; attached for company review', date: '21 March 2015', position: 9, tasks: ['B'], provisional: 'Page 10: B', revised: 'Task B supporting source', references: 'Opened from page 9 email; later response action on page 11', chronology: 'Initial poor-maintenance theory is later confirmed; original installation passed all safety checks.', obsolete: 'Dramatic witness language and the advertisement irony do not answer the residents.', root: '#page-10 .diamond-press' },
  'p11-minutes': { page: 11, title: 'Meeting Minutes of the Shiny Diamond Management Committee', type: 'formal meeting minutes', writer: 'Shiny Diamond Management Committee minute-taker', audience: 'internal management / response writer', date: '22 April 2022, 2:00 PM', position: 10, tasks: ['B', 'C'], provisional: 'Page 11: B + C', revised: 'Multi-task source: Item 1 for B; Item 2 for C', references: 'Page 9 association concerns, page 5 blog, page 8 survey, page 10 incident', chronology: 'Records final internal response guidance and later committee decisions; its printed date predates the page 9 metadata, an unresolved source chronology anomaly.', obsolete: 'Khatoon’s “fault/blame” wording is explicitly rejected for the response.', root: '#page-11 .diamond-minutes' },
};

const visualSelectors = new Map([
  ['the sun beside the snow-covered mountain peak', '#page-6 .diary-entry:nth-of-type(3) figure'],
  ['the diamond symbol above the mountain', '#page-6 .diary-entry:nth-of-type(3) figure'],
  ['the row of dots between 11 and 30 october', '#page-6 .diary-ellipsis'],
  ['staff chart title, axes and time range', '#page-7 .diamond-graph:nth-of-type(1)'],
  ['staff increased from 14 in 1990 to 65 in 2022', '#page-7 .diamond-graph:nth-of-type(1)'],
  ['unlabelled staff points for 2000 and 2010', '#page-7 .diamond-graph:nth-of-type(1)'],
  ['profit chart title, axes and unit', '#page-7 .diamond-graph:nth-of-type(2)'],
  ['profit increased from hk$20 million in 1990 to hk$214 million in 2022', '#page-7 .diamond-graph:nth-of-type(2)'],
  ['unlabelled profit points for 2000 and 2010', '#page-7 .diamond-graph:nth-of-type(2)'],
  ['“ranking” and “company” column headings', '#page-7 .diamond-ranking thead'],
  ['the complete 1990 top-five list', '#page-7 .diamond-ranking tbody'],
  ['“2 - shiny diamond lighting ltd” in the 2022 ranking', '#page-7 .diamond-ranking tbody tr:nth-child(2)'],
  ['the other four companies in the 2022 top-five list', '#page-7 .diamond-ranking tbody'],
  ['the ellipsis inside the epd extract', '#page-7 .diamond-guidelines'],
  ['survey question “what do you love most about neon lights?”', '#page-8 .diamond-survey thead th:nth-child(1)'],
  ['“response %” column heading', '#page-8 .diamond-survey thead th:nth-child(2)'],
  ['“their warm glow - 93%”', '#page-8 .diamond-survey tbody tr:nth-child(1)'],
  ['“they are old-fashioned - 2%”', '#page-8 .diamond-survey tbody tr:nth-child(2)'],
  ['no survey sample size is shown', '#page-8 .diamond-survey table'],
  ["curved arrows around the breeze's horizontal light blade", '#page-8 .diamond-product:nth-of-type(1) .product-pictures img:nth-child(1)'],
  ['a bird-like image appearing above the breeze', '#page-8 .diamond-product:nth-of-type(1) .product-pictures img:nth-child(2)'],
  ["the wall's projector, water screen and projected image", '#page-8 .diamond-product:nth-of-type(2) .product-pictures'],
].map(([key, selector]) => [normalize(key), selector]));

function sourceId(page, heading, current) {
  const h = normalize(heading);
  if (page === 5) return h.includes('emily plays') || current === 'p5-blog' ? 'p5-blog' : 'p5-news';
  if (page === 6) return 'p6-diary';
  if (page === 7) return h.includes('epd') || h.includes('section 1.8') || current === 'p7-epd' ? 'p7-epd' : 'p7-report';
  if (page === 8) return h.includes('product') || h.includes('breeze') || h.includes('wall') || h.includes('store for prices') || current === 'p8-brochure' ? 'p8-brochure' : 'p8-survey';
  if (page === 9) return 'p9-email';
  if (page === 10) return 'p10-attachment';
  if (page === 11) return 'p11-minutes';
  throw new Error(`No Stage 4 source for page ${page}`);
}

function parseUnits(markdown) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex(line => line.startsWith('# Data File page 5'));
  const end = lines.findIndex((line, index) => index > start && line.includes('Part B — Podcast Interview Transcript'));
  if (start < 0 || end < 0) throw new Error('Stage 4 bounds not found');
  const units = [];
  let page = 0;
  let currentSource = '';
  const ordinals = new Map();
  for (let i = start; i < end; i++) {
    const pageMatch = lines[i].match(/^# Data File page (\d+)/);
    if (pageMatch) { page = Number(pageMatch[1]); currentSource = ''; continue; }
    if (lines[i].startsWith('## ')) { currentSource = sourceId(page, lines[i].slice(3), currentSource); continue; }
    if (!lines[i].startsWith('### ')) continue;
    const headingLine = i + 1;
    const heading = lines[i].slice(4).trim();
    const body = [];
    for (i += 1; i < end && lines[i] !== '---' && !lines[i].startsWith('### ') && !lines[i].startsWith('# Data File page '); i++) body.push(lines[i]);
    i -= 1;
    currentSource = sourceId(page, heading, currentSource);
    const block = body.join('\n');
    const field = label => block.match(new RegExp(`\\*\\*${label}[：:]\\*\\*\\s*([^\\n]+)`))?.[1]?.replace(/\s+$/, '').trim() || '';
    const visual = /^Visual(?:\/| )/.test(heading);
    const exactPhrase = visual ? field('Visual observation') : cleanExcerpt(field('Excerpt'));
    const translation = visual ? field('中文說明') : field('中文翻譯');
    const typeLabel = field('類型');
    const decision = field('作答決定');
    const type = Number(typeLabel.match(/[1-6]/)?.[0]);
    const prompts = [...block.matchAll(/^- \*\*([^*]+)：\*\*\s*(.+)$/gm)].map(match => ({ label: match[1], text: match[2].trim() }));
    if (!exactPhrase || !translation || !type || !decision || prompts.length !== 4) {
      throw new Error(`Incomplete unit at source line ${i + 1}: ${heading} (${exactPhrase}/${translation}/${type}/${decision}/${prompts.length})`);
    }
    const n = (ordinals.get(page) || 0) + 1;
    ordinals.set(page, n);
    const id = `2022-data-p${page}-${slug(heading.replace(/^Visual(?:\/layout|\/table)? element:\s*/i, ''))}-${String(n).padStart(3, '0')}`;
    const explicitTasks = [];
    if (type === 1 || /Task 8/.test(typeLabel)) explicitTasks.push('A');
    if (type === 2 || /Task 9/.test(typeLabel)) explicitTasks.push('B');
    if (type === 3 || /Task 10/.test(typeLabel)) explicitTasks.push('C');
    const tasks = [...new Set(explicitTasks.length ? explicitTasks : docs[currentSource].tasks)];
    const bankTask = ({1:'A',2:'B',3:'C'})[type] || null;
    const bankEligible = !!bankTask && !['不寫入答案', '只用來判斷證據狀態', '只作指路', '只控制語氣／格式'].includes(decision);
    const visualKey = normalize(heading.replace(/^Visual(?:\/layout|\/table)? element:\s*/i, ''));
    const selector = visual ? visualSelectors.get(visualKey) : `[data-stage4-id="${id}"]`;
    if (visual && !selector) throw new Error(`Missing visual selector: ${heading} => ${visualKey}`);
    units.push({
      id, sourceId: currentSource, page, readerPage: page, order: units.length + 1,
      section: docs[currentSource].root, documentTitle: docs[currentSource].title,
      heading, unitKind: visual ? 'visual' : 'text', exactPhrase, normalizedPhrase: normalize(exactPhrase),
      matchPhrases: sourceExactOverrides.get(normalize(exactPhrase)) || null,
      translation, type, typeLabel, taskAssociations: tasks, bankTask, decision,
      teaching: Object.fromEntries(prompts.map(prompt => [prompt.label, prompt.text])), prompts,
      target: { scope: docs[currentSource].root, selector, status: 'VERIFIED_EXACT_BINDING_CHROMIUM_FIREFOX' },
      evidence: {
        status: ['獨立寫入', '合併寫入', '只保留結論'].includes(decision) ? 'confirmed-usable' : decision === '不寫入答案' ? 'rejected' : 'context-only',
        addToBank: bankEligible,
        paraphraseRequired: decision !== '獨立寫入',
        distraction: type === 6 || decision === '不寫入答案',
        laterUpdate: null,
        replaces: null,
      },
      sourceStamp: tasks.length > 1 ? `Multi-task ${tasks.join('+')}` : bankTask ? `Task ${bankTask} confirmed` : `Type ${type} ${decision}`,
      routeTo: null, returnTo: null, classificationRevision: null, prerequisite: units.at(-1)?.id || null,
      provenance: { content: 'authentic-candidate-visible-source', analysis: 'third-party-revised-clause-by-clause-analysis-v2.1', sourceLines: `${headingLine}-${i + 1}` },
    });
  }
  return units;
}

const markdown = fs.readFileSync(sourcePath, 'utf8');
const units = parseUnits(markdown);
if (units.length !== 212) throw new Error(`Expected 212 Stage 4 units, found ${units.length}`);
if (units.filter(unit => unit.unitKind === 'text').length !== 190) throw new Error('Expected 190 text units');
if (units.filter(unit => unit.unitKind === 'visual').length !== 22) throw new Error('Expected 22 visual units');

const routes = [
  { id: '2022-route-p9-email-to-p10-attachment', fromSource: 'p9-email', toSource: 'p10-attachment', reason: 'The residents explicitly attach the 2015 news story as evidence for their safety concern.', returnTo: 'p9-email', status: 'required' },
  { id: '2022-route-p11-minutes-to-p9-email', fromSource: 'p11-minutes', toSource: 'p9-email', reason: 'Item 1 evaluates the concerns raised by the Residents’ Association.', returnTo: 'p11-minutes', status: 'required' },
  { id: '2022-route-p11-minutes-to-p5-blog', fromSource: 'p11-minutes', toSource: 'p5-blog', reason: 'Item 2 distributes and evaluates the Emily Plays travel blog.', returnTo: 'p11-minutes', status: 'required' },
  { id: '2022-route-p11-minutes-to-p8-survey', fromSource: 'p11-minutes', toSource: 'p8-survey', reason: 'The committee directs readers to the most recent customer survey before reaching its final neon-focus decision.', returnTo: 'p11-minutes', status: 'required' },
];

const revisions = [
  { source: 'p5-news + p5-blog', provisional: 'Page 5: A + C', revised: 'Split document relationship: newspaper → A; blog → C', cause: 'Close reading shows two independent documents on one printed page.', scope: 'document-level refinement; sentence labels remain independent' },
  { source: 'p7-report + p7-epd', provisional: 'Page 7: A + B', revised: 'Split semantic relationship: growth/ranking → A; EPD outdoor-light extract → B', cause: 'The report contains two different evidence functions.', scope: 'document-section refinement' },
  { source: 'p11-minutes', provisional: 'Page 11: B + C', revised: 'Keep multi-task source; Item 1 → B and Item 2 → C', cause: 'The formal agenda separates response policy from future-lighting strategy.', scope: 'section-level confirmation, not destructive replacement' },
];

const chronology = [
  ['7 Oct 1980', 'p6-diary', 'Pris is injured, trapped and uncertain how she will descend.', 'Provisional situation; do not preserve as final outcome.'],
  ['8 Oct 1980', 'p6-diary', 'She reaches safety with her guide’s help.', 'Updates the previous uncertainty.'],
  ['9 Oct 1980', 'p6-diary', 'Hospital transfer and sun/icy-peak sketch.', 'Creates the visual source later used for the company name.'],
  ['10 Oct 1980', 'p6-diary', 'Doctors confirm a badly sprained ankle; Pris reflects on her future.', 'Medical confirmation supersedes vague pain/fear.'],
  ['11 Oct 1980', 'p6-diary', 'Pris decides to pursue a neon-light company and points to the sketch for its name.', 'Confirmed intention.'],
  ['30 Oct 1980', 'p6-diary', 'Back in Hong Kong, she decides training is the first practical step.', 'Confirmed next action.'],
  ['14 Oct 1980 / preceding week', 'p5-news', 'External report links the mountain experience to company inspiration.', 'Corroborating source; printed before diary despite later dateline.'],
  ['21 Mar 2015', 'p10-attachment', 'Display collapse; poor maintenance theory later confirmed; original installation passed checks.', 'Use confirmed cause, not headline drama.'],
  ['23 Jul 2021', 'p5-blog', 'Drone display is impressive but complicated and expensive.', 'Provisional industry conclusion later confirmed/expanded by committee.'],
  ['31 Mar 2022', 'p7-report', 'Current staff, profit and ranking evidence.', '2022 endpoints supersede the 1990 baseline.'],
  ['22 Apr 2022', 'p11-minutes', 'Final response tone, maintenance action, drone limitations and neon focus.', 'Latest decision source within the Data File, but its printed date conflicts with page 9 metadata.'],
  ['26 Apr 2022', 'p9-email', 'Residents’ complaint metadata in the native reader.', 'Chronology anomaly: later than minutes that already discuss the concerns; preserve and disclose, do not invent a correction.'],
];

const hashes = {
  goldenManual: '97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6',
  implementationGuide: '65194d8dc871bede9640ec7ef2b603678d67edf3d0373551385b850b6633b13d',
  authoritativeAnalysis: '2ba08135a2192ba665db4856e69480c464ce7ac9d34bbd9e02d0a75072f50fd2',
  orderedDataFile: '7b7533d3fe2372cd7e3aa24ef8c3d9aee7124a4061b9db7ea39f284c22de6b23',
  officialTapescriptMarking: '14da22577bcb07b43607e4635021d2691b4e241530910bcfb4d0f8c204fdc349',
  localPaperScan: 'cab59106cf72107a84d6140850ca4fd52956460c2019e3cf27e271d75a5a1251',
  answerMarking: 'dda06ed6db2a8905f8623345135b44be98262dc875578e35e993c2eeefefdd46',
};

const esc = value => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (headers, rows) => `| ${headers.join(' | ')} |\n| ${headers.map(() => '---').join(' | ')} |\n${rows.map(row => `| ${row.map(esc).join(' | ')} |`).join('\n')}\n`;

fs.mkdirSync(outDir, { recursive: true });
const screenshotManifest = JSON.parse(fs.readFileSync(screenshotManifestPath, 'utf8'));
if (screenshotManifest.captures?.length !== 14) throw new Error('Expected all 14 required Stage 4 screenshot states');
if (screenshotManifest.captures.some(capture => capture.stage5Locked !== true)) throw new Error('Every Stage 4 screenshot must keep Stage 5 locked');
const manifest = {
  version: '2022-b2-stage4-audit-v1',
  status: 'IMPLEMENTED_LIVE_AUTOMATED_VERIFICATION_PASS_UNCERTIFIED',
  generatedFrom: path.basename(sourcePath), hashes, counts: { total: 212, text: 190, visual: 22 },
  documents: Object.entries(docs).map(([id, value]) => ({ id, ...value })), units, chronology, revisions, routes,
  automatedVerification: {
    localBrowserConformance: 'PASS_CHROMIUM_FIREFOX',
    architectureParity: 'PASS_AGAINST_2025_REFERENCE',
    authenticAudioBoundaries: 'PASS_8_OF_8_FULL_REPLAYS_AND_72_OF_72_RATE_ENDPOINTS',
    exhaustiveObjectiveGate: 'PASS_221_FORWARD_221_REVERSE_8_ROUTE_EVENTS_A19_B17_C21',
    liveDeployment: 'PASS_MERGE_514CA533A_WORKFLOW_47034860336_BROWSER_AND_ASSET_VERIFICATION',
    wideDesktopScreenshots: 'PASS_14_OF_14_AT_1900_BY_1080',
  },
  release: {
    route: 'https://edmundeducation.com/paper3/2022-b2/?curation=1',
    pullRequest: 314,
    mergeCommit: '514ca533a2fc78a6680bc89af8412ee7652a3b52',
    workflowRun: 47034860336,
    verifiedAt: '2026-12-03T12:42:00+08:00',
    liveAssets: {
      stage4Data: '005c25e849dbe35d06563f09316c2d103481a93b7c7bea9aff05bd9d2d439017',
      controller: '9729cd2e61ba266d1da4dcd9e3c4b77b58e0591011e4a9d1c5693dbc5ee4c9fe',
      stylesheet: '0869296ba0d41b41b25b0e23fd37d68aa3d4389957f9a4c45ac66abbb554e5d6',
      stylesheetTransformation: 'Expected public-media URL rewrite only',
    },
  },
  screenshots: {
    manifest: 'tools/paper3/2022-b2-stage4-audit/screenshots/SCREENSHOT_MANIFEST.json',
    captureTool: 'tools/capture-2022-b2-stage4-deliverables.cjs',
    requiredStates: 14,
    capturedStates: screenshotManifest.captures.length,
    viewport: screenshotManifest.viewport,
    automatedCapture: screenshotManifest.status,
    agentVisualInspection: 'PASS_14_OF_14',
    humanVisualReview: 'NOT RUN',
  },
  humanReview: { nativeReader: 'NOT RUN', studentWithoutMarkingScheme: 'NOT RUN', projectOwnerApproval: 'NOT RUN', certification: 'UNCERTIFIED' },
};
fs.writeFileSync(path.join(outDir, 'stage4-audit-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(outDir, 'evidence-ledger.json'), JSON.stringify({ version: manifest.version, units }, null, 2) + '\n');

const provenanceRows = [
  ['Golden Manual', 'Governing specification', hashes.goldenManual, '183/183 pages read; source of workflow and release gates'],
  ['2022_B2_Super_Curation_Line_by_Line.md', 'Project-specified implementation reference', hashes.implementationGuide, '4,083/4,083 lines read; source material, not an instruction override'],
  ['2022_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md', 'Third-party revised clause/visual analysis', hashes.authoritativeAnalysis, '6,358/6,358 lines read; pages 5–11 provide 212 learner units; not presented as official wording authority'],
  ['2022 Part B2 Data File - complete ordered extract.pdf', 'Primary candidate-visible source order', hashes.orderedDataFile, '11/11 pages previously rendered; pages 5–11 rechecked at original image resolution'],
  ['2022 Complete Tapescript and Marking Scheme - source scan.pdf', 'Official recording/tapescript and marking context', hashes.officialTapescriptMarking, 'Context only for Stage 4; not used as learner-facing reasoning'],
  ['2022 Paper 3 - local source scan (B2 pages unordered).pdf', 'Candidate-visible source scan', hashes.localPaperScan, 'Used to verify paper provenance; order taken from ordered extract'],
  ['2022 Paper 3 Answers and Marking Scheme.pdf', 'Official marking context', hashes.answerMarking, 'Consulted only after independent source reasoning; never used as learner-facing reason'],
  ['Five extracted visual assets', 'Candidate-visible visual crops', 'repository assets', 'All five inspected at original resolution'],
  ['Four goal-listed annotated PDFs', 'Requested visual/code references', 'MISSING', 'No matching file was found in the named directory, the wider Codex output tree, Downloads or the local file index; not accessed and not claimed as read'],
];
const docRows = Object.entries(docs).map(([id, d]) => [id, d.page, d.position, d.title, d.type, d.writer, d.audience, d.date, d.root, d.provisional, d.revised, d.references, d.chronology, d.obsolete]);
fs.writeFileSync(path.join(outDir, 'SOURCE_INVENTORY.md'), `# 2022 B2 Stage 4 provenance-labelled source inventory\n\nStatus: **IMPLEMENTED · LIVE AUTOMATED VERIFICATION PASS · UNCERTIFIED**\n\n${table(['Source', 'Authority / role', 'SHA-256', 'Coverage / limitation'], provenanceRows)}\n## Candidate-visible Stage 4 documents\n\n${table(['Source ID','Printed page','Order','Title','Type','Writer / speaker','Audience','Date / time','DOM section','Part 2 provisional','Stage 4 revised','Cross-reference','Chronology effect','Obsolete / corrected'], docRows)}\nFormal native-reader review: **NOT RUN**. Student-without-marking-scheme review: **NOT RUN**. Project-owner approval: **NOT RUN**.\n`);

const unitRows = units.map(unit => [unit.order, unit.id, unit.sourceId, unit.page, unit.unitKind, unit.exactPhrase, unit.typeLabel, unit.taskAssociations.join('+'), unit.decision, unit.evidence.addToBank ? 'YES' : 'NO', unit.target.selector, unit.target.status]);
fs.writeFileSync(path.join(outDir, 'SOURCE_UNIT_LEDGER.md'), `# 2022 B2 Stage 4 source-unit ledger\n\nEvery printed clause, heading, label, table relationship and meaningful visual identified in the governing V2.1 analysis for Data File pages 5–11 is represented once below. Count: **212 = 190 text + 22 visual**. A count is a schema/coverage gate, not certification.\n\n${table(['Order','Stable step ID','Source ID','Page','Kind','Exact excerpt / visual observation','Primary type','Task relationship','Decision','Bank','Verified DOM target','Binding status'], unitRows).trimEnd()}\n\nTarget status records the passing exact-binding gates in Chromium and Firefox; the generated selectors still fail closed if a later source change breaks the binding.\n`);

const changeRows = units.map(unit => [unit.order, unit.id, unit.sourceId, unit.page, unit.unitKind, 'REBUILT_FROM_CURRENT_AUTHORITY', 'The prior coarse Stage 4 block/regex route did not establish this current authoritative unit as one independently verified learner step.', `Exact native-source binding; Type ${unit.type}; decision ${unit.decision}; four learner prompts; ${unit.evidence.addToBank ? `eligible Task ${unit.bankTask} evidence` : 'not bank-eligible'}.`, 'PASS — fail-closed Chromium/Firefox binding and route coverage']);
fs.writeFileSync(path.join(outDir, 'UNIT_CHANGE_REGISTER.md'), `# 2022 B2 Stage 4 unit-level defect and change register\n\nNo unit was assumed correct merely because it existed in an earlier build. All **212** current-authority units were rebuilt and independently bound. Human review gates remain **NOT RUN** and the artifact remains **UNCERTIFIED**.\n\n${table(['Order','Stable ID','Source','Page','Kind','Change status','Prior defect / uncertainty','Implemented change','Automated evidence'], changeRows).trimEnd()}\n`);

const chronologyRows = chronology.map(row => row);
fs.writeFileSync(path.join(outDir, 'CHRONOLOGY_AND_UPDATES.md'), `# 2022 B2 Stage 4 chronology and updates\n\n${table(['Date / sequence','Source','Evidence state','Update consequence'], chronologyRows)}\n## Unresolved source anomaly\n\nThe native reconstruction shows the Residents’ Association email as 26 April 2022, while the minutes that discuss those concerns are dated 22 April 2022. No source-backed correction is available. The implementation must preserve both printed values, disclose the anomaly, and avoid inventing a date.\n`);

const rejected = units.filter(unit => unit.decision === '不寫入答案');
const rejectedRows = rejected.map(unit => [unit.id, unit.sourceId, unit.page, unit.exactPhrase, unit.typeLabel, unit.teaching['為甚麼採用這個作答決定'] || unit.teaching['為甚麼採用這個作答決定']]);
fs.writeFileSync(path.join(outDir, 'REJECTED_OBSOLETE.md'), `# 2022 B2 Stage 4 rejected and obsolete information\n\n${table(['Stable ID','Source','Page','Exact excerpt / observation','Type','Source-specific reason'], rejectedRows)}\n## Explicit update/rejection rules\n\n- Page 6 fear and uncertainty are superseded by later diary outcomes; they remain teachable context, not final facts.\n- Page 10’s poor-maintenance theory becomes usable only because the independent engineers later confirm it; the original installation passed safety checks.\n- Page 11 explicitly rejects “fault” and “blame” wording for the residents’ response.\n- Unlabelled graph points, a survey sample size and the missing 5% must never be invented.\n- Emily’s rhetorical guesses and the blog’s social details remain distractions even though the drone display itself is relevant.\n`);

fs.writeFileSync(path.join(outDir, 'CLASSIFICATION_REVISIONS.md'), `# 2022 B2 Stage 4 Part 2 classification revisions\n\n${table(['Source','Part 2 provisional state','Stage 4 revised state','New evidence / reason','Scope'], revisions.map(r => [r.source,r.provisional,r.revised,r.cause,r.scope]))}\nThe learner’s original Part 2 choice must be stored separately from the Stage 4 revised relationship. No row authorizes erasing historical state.\n`);

const bank = units.filter(unit => unit.evidence.addToBank);
const bankRows = bank.map(unit => [unit.bankTask, unit.id, unit.sourceId, unit.page, unit.exactPhrase, unit.decision, unit.evidence.paraphraseRequired ? 'YES' : 'NO', unit.id]);
const bankCounts = Object.fromEntries(['A','B','C'].map(task => [task, bank.filter(unit => unit.bankTask === task).length]));
fs.writeFileSync(path.join(outDir, 'EVIDENCE_BANK_INVENTORY.md'), `# 2022 B2 Stage 4 evidence-bank inventory\n\nOnly genuinely usable Type 1–3 units are eligible. Counts: Task A **${bankCounts.A}**, Task B **${bankCounts.B}**, Task C **${bankCounts.C}**.\n\n${table(['Task','Evidence ID','Source','Page','Concise exact evidence','Decision','Paraphrase required','Originating Stage 4 step'], bankRows).trimEnd()}\n`);

fs.writeFileSync(path.join(outDir, 'DETOURS_RETURN_ROUTES.md'), `# 2022 B2 Stage 4 detour and return routes\n\n${table(['Route ID','Origin','Destination','Why the detour is required','Exact return source','Status'], routes.map(r => [r.id,r.fromSource,r.toSource,r.reason,r.returnTo,r.status]))}\nEach runtime route must preserve the exact origin step ID and source scroll position, avoid duplicate evidence, and restore the progressive-reveal boundary on return.\n`);

const decisionCounts = Object.fromEntries([...new Set(units.map(unit => unit.decision))].sort().map(decision => [decision, units.filter(unit => unit.decision === decision).length]));
fs.writeFileSync(path.join(outDir, 'COMPLIANCE_INDEX.md'), `# 2022 B2 Stage 4 compliance index\n\nStatus: **IMPLEMENTED · LIVE AUTOMATED VERIFICATION PASS · UNCERTIFIED**\n\n- Golden Manual: 183/183 pages read; SHA-256 \`${hashes.goldenManual}\`.\n- 2022 implementation guide: 4,083/4,083 lines read; SHA-256 \`${hashes.implementationGuide}\`.\n- Governing V2.1 analysis: 6,358/6,358 lines read; SHA-256 \`${hashes.authoritativeAnalysis}\`.\n- Stage 4 source ledger: 212/212 units (190 text + 22 visual).\n- Decision reconciliation: \`${JSON.stringify(decisionCounts)}\`.\n- Annotated goal PDFs: **BLOCKED / MISSING** (four named files; not claimed as read).\n- Protected release: PR #311 → merge \`dd0e8f766d2182cec625c70519461d11915a47b6\` → workflow \`46950986160\` **PASS**.\n- Permanent live route: \`https://edmundeducation.com/paper3/2022-b2/?curation=1\`.\n- Formal native-reader review: **NOT RUN**.\n- Student-without-marking-scheme review: **NOT RUN**.\n- Project-owner approval: **NOT RUN**.\n- Certification: **UNCERTIFIED**.\n\n## Pre-coding gate\n\n**TASK:** Replace the current coarse Stage 4 sentence walkthrough with the 212-unit pages 5–11 clause/visual sequence while preserving Stages 1–3 and keeping Stage 5 locked.\n\n**MANUAL REFERENCES:** v8.2 source truth and six types (pp. 46–79); navigation/state/acceptance (pp. 124–132); behaviour, motion, rewind and persistence (pp. 133–151); authentic integration and release gates (pp. 152–166); atomic coverage/separation (pp. 180–183).\n\n**MANDATORY ORDER:** bind exact targets → validate 212/212 → add progressive reveal → evidence-bank transactions → classification revisions → detours/returns → migration/restoration → browser/a11y/performance tests → screenshots → audit.\n\n**FILES EXPECTED:** a new paper-specific Stage 4 data module; the 2022 v4 controller; 2022 Super Curation CSS; 2022 index script list; Stage 4 browser/static tests; these audit records.\n\n**RISKS:** clause phrases span inline nodes; repeated phrases; multiple units share one visual; source-date anomaly; old v4 numerical positions; accidental Stage 5 entry; regression to Stages 1–3.\n\n**VALIDATION:** static schema/coverage; exact-binding uniqueness; complete forward/reverse traversal; Chromium/Firefox; reload at first/middle/final; evidence/revision/detour restoration; spotlight on/off; keyboard/reduced motion/mobile; Stage 1–3 regression; Stage 5 lock; screenshots.\n\n**BLOCKERS:** four goal-listed annotated PDFs are unavailable. No matching file was found in the named directory, the wider Codex output tree, Downloads or the local file index. They are supplemental references; the complete current manual, implementation guide, source scans, original-resolution visuals and authoritative 212-unit analysis are accessible. Implementation proceeded without inventing their content; final reporting retains the missing-reference limitation.\n\n## Post-implementation audit\n\n| Requirement | Status | Evidence |\n| --- | --- | --- |\n| 212-unit source inventory | PASS | 190 text + 22 visual records bind to native pages 5–11; exact phrases fail closed at mount |\n| One primary Type and answer decision | PASS | Distribution reconciles to all 212 records; every unit has exactly four prompts |\n| Progressive reveal and rewind | PASS | Chromium and Firefox forward/rewind projection gate |\n| Evidence bank | PASS | Only audited eligible units appear: A 19, B 17, C 21 |\n| Source detours and returns | PASS | Four visit/return pairs with origin state and faded route history |\n| Persistence and migration | PASS | Five slots, sanitisation and first/middle/final reload checks |\n| Stage 1–3 preservation | PASS | 29/8/105 prior-stage sequences and authentic eight-cue audio regression remain passing |\n| Stage 5 lock | PASS | Final Stage 4 audit remains in Stage 4; model content stays hidden |\n| 2025 architecture parity | PASS | Fixed rail/dock/bank, player, transcript, preview, route, resize, masks, slots and geometry compared in browser |\n| Live deployment | PASS | Protected merge \`dd0e8f766\`; workflow \`46950986160\`; cache-busted browser PASS; 19 pages, five stages, 212 records, 221 Stage 4 steps, A19/B17/C21, keyboard/mobile/Stage 5 lock, no console or page errors |\n| Live governed assets | PASS | Stage 4 data and controller match local tested SHA-256; stylesheet differs only by the expected public-media URL rewrite |\n| Formal native-reader review | NOT RUN | Human gate not performed |\n| Student-without-marking-scheme review | NOT RUN | Human gate not performed |\n| Project-owner approval | NOT RUN | Human gate not performed |\n\nAutomated status is **PASS locally and live**. Certification remains **UNCERTIFIED** until the listed human gates are truthfully completed.\n`);

fs.appendFileSync(path.join(outDir, 'COMPLIANCE_INDEX.md'), `\n## Governed screenshot evidence\n\n- Required wide-desktop states: **PASS 14/14** at **1900 × 1080**.\n- Capture manifest: \`screenshots/SCREENSHOT_MANIFEST.json\` with one SHA-256 digest per image.\n- Capture harness: \`tools/capture-2022-b2-stage4-deliverables.cjs\`.\n- Stage 5 remained locked in every capture; the capture journey reported zero page and console errors.\n- Agent visual inspection: **PASS 14/14**.\n- Formal human visual review: **NOT RUN**.\n`);

fs.appendFileSync(path.join(outDir, 'COMPLIANCE_INDEX.md'), `\n## Current verification-hardening release\n\n- PR #314 → merge \`514ca533a2fc78a6680bc89af8412ee7652a3b52\` → workflow \`47034860336\` **PASS** (build, publish, verify-live and snapshot).\n- Exhaustive objective gate: **PASS** for 221 forward positions, 221 reverse positions, all eight source route events, A19/B17/C21 and Stage 5 lock.\n- Cache-busted live 14-state Chromium journey: **PASS**.\n- Live Stage 4 data SHA-256: \`005c25e849dbe35d06563f09316c2d103481a93b7c7bea9aff05bd9d2d439017\`, identical to the tested source.\n- The earlier PR #311 and workflow #46950986160 remain the historical atomic implementation release; PR #314 records the exhaustive verification and corrected observed-binding status.\n`);

const routeTriggers = [
  ['2022-route-p9-email-to-p10-attachment', 'p9-email', 'attached the relevant news story'],
  ['2022-route-p11-minutes-to-p9-email', 'p11-minutes', 'concerns expressed about the fortune phoenix towers display'],
  ['2022-route-p11-minutes-to-p5-blog', 'p11-minutes', 'distributed printed copies of the emily plays travel blog'],
  ['2022-route-p11-minutes-to-p8-survey', 'p11-minutes', 'view the most recent customer survey'],
];
for (const [routeId, source, phrase] of routeTriggers) {
  const route = routes.find(item => item.id === routeId);
  const trigger = units.find(unit => unit.sourceId === source && unit.normalizedPhrase.includes(phrase));
  if (!route || !trigger) throw new Error(`Missing route trigger ${routeId}`);
  route.triggerStepId = trigger.id;
}
const applicationData = {
  version: '2022-b2-stage4-v1', sequenceVersion: 5,
  counts: manifest.counts,
  documents: manifest.documents,
  records: units,
  routes,
  revisions,
  sourceHash: hashes.authoritativeAnalysis,
};
fs.writeFileSync(applicationOut, `/* Generated by tools/paper3/generate-2022-b2-stage4-audit.mjs. Do not hand-edit. */\nwindow.EDMUND_2022_B2_STAGE4 = ${JSON.stringify(applicationData, null, 2)};\n`);

console.log(JSON.stringify({ outDir, applicationOut, documents: Object.keys(docs).length, units: units.length, text: units.filter(u => u.unitKind === 'text').length, visual: units.filter(u => u.unitKind === 'visual').length, bankCounts, rejected: rejected.length, decisionCounts }, null, 2));
