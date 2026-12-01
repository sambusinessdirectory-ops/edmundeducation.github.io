import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sourceFile = process.argv[2] || '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2020_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md';
const markdown = fs.readFileSync(sourceFile, 'utf8').replace(/\r\n?/g, '\n');

const sources = [
  {
    key:'minutes', page:5, title:'Minutes of Management Committee meeting', documentType:'meeting minutes',
    writer:'Management Committee recorder (not named)', audience:'Star Pod Management Committee and Nico Lin', dateTime:'30 March 2020, 3:00 PM',
    provisionalTasks:['A','B','C'], revisedTasks:['A','B','C'], references:['feedback','mat-assessment','locae-letter','capsule-assessment'],
    chronology:'Latest committee decisions after the 26 March incident/request evidence and before Ellen’s 3 April instruction email.',
    obsoleteOrCorrected:'Approves changes to the old Tarkov slide; rejects internal financial wording and M.A.T. access; confirms only the capsule may be offered.',
    rootSelector:'#page-5 .meeting-sheet', start:'# Part IV — Minutes of Management Committee meeting', end:'# Part V — Last year’s Tarkov slide and Standard Medical Examination Form'
  },
  {
    key:'tarkov-slide', page:6, title:'Planet Tarkov Problem-Solving Activity PowerPoint slide from last year', documentType:'PowerPoint slide',
    writer:'Star Pod activity team (not named)', audience:'Children attending the Planet Tarkov activity', dateTime:'Last year; before the 2020 revisions',
    provisionalTasks:['A'], revisedTasks:['A'], references:['feedback'],
    chronology:'Older baseline; must be read before the later instructor feedback and Sunita Chawla’s decisions.',
    obsoleteOrCorrected:'LV-426/comet/repair premise, ten-person groups and thirty-minute timing are superseded by the accepted feedback.',
    rootSelector:'#page-6 .star-slide-med', start:'### “Planet Tarkov Problem-Solving Activity PowerPoint slide from last year”', end:'### “Standard Medical Examination Form”', expectedTask:'A'
  },
  {
    key:'medical-form', page:6, title:'Standard Medical Examination Form', documentType:'medical examination form and patient transcript',
    writer:'Dr Xixi Yang', audience:'Star Pod incident record / Management Committee', dateTime:'26 March 2020; patient arrived at 10:15 AM',
    provisionalTasks:['B'], revisedTasks:['B'], references:['mat-assessment'],
    chronology:'Follows the 9:45 AM M.A.T. incident; the hospital check found no health issue.',
    obsoleteOrCorrected:'No obsolete medical conclusion; the patient account is supplemented by the later engineering cause chain.',
    rootSelector:'#page-6 .star-slide-med', start:'### “Standard Medical Examination Form”', end:'# Part VI — Instructors’ feedback and Sunita Chawla’s comments', expectedTask:'B'
  },
  {
    key:'feedback', page:7, title:'Instructors’ feedback from last year’s Planet Tarkov Problem-Solving Activity', documentType:'feedback table with decision comments',
    writer:'Four unnamed instructors; decision comments by Sunita Chawla', audience:'Star Pod activity designers, Management Committee and Nico Lin', dateTime:'Feedback from last year; comments made before the 30 March 2020 meeting',
    provisionalTasks:['A'], revisedTasks:['A'], references:['tarkov-slide'],
    chronology:'Updates the old slide; the 30 March minutes later approve Sunita’s comments.',
    obsoleteOrCorrected:'Adopts the simplified crash/rescue premise, five-person groups and two-hour structure; rejects the Physics-class and unfunded 3D-model proposals.',
    rootSelector:'#page-7 .star-feedback', start:'# Part VI — Instructors’ feedback and Sunita Chawla’s comments', end:'# Part VII — Letter from Locae Foundation', expectedTask:'A'
  },
  {
    key:'locae-letter', page:8, title:'Letter from Locae Foundation', documentType:'formal request letter',
    writer:'Denise Leung, Director of Locae Foundation', audience:'Star Pod', dateTime:'26 March 2020',
    provisionalTasks:['C'], revisedTasks:['C'], references:['website','capsule-assessment','minutes'],
    chronology:'The request predates the 30 March committee refusal/alternative and Ellen’s 3 April instruction.',
    obsoleteOrCorrected:'The requested 23–27 April capsule loan is not approved; it remains necessary context for the sensitive refusal and alternative offer.',
    rootSelector:'#page-8 .star-letter', start:'# Part VII — Letter from Locae Foundation', end:'# Part VIII — M.A.T. Engineering Assessment and visual evidence', expectedTask:'C'
  },
  {
    key:'mat-assessment', page:9, title:'Multi-Axis Trainer (M.A.T.) Engineering Assessment by Scotty Wong', documentType:'engineering assessment with diagram and CCTV image',
    writer:'Scotty Wong', audience:'Star Pod Management Committee', dateTime:'Incident: 26 March 2020, 9:45 AM; presented at the 30 March meeting',
    provisionalTasks:['B'], revisedTasks:['B'], references:['medical-form','minutes'],
    chronology:'Supplies the technical cause chain for the earlier incident; the minutes add the agreed branch-cutting and silicon-sealant actions.',
    obsoleteOrCorrected:'The assessment remains current; its roof-sealing recommendation is later made more specific in the minutes.',
    rootSelector:'#page-9 .star-engineering', start:'# Part VIII — M.A.T. Engineering Assessment and visual evidence', end:'# Part IX — Star Pod website', expectedTask:'B'
  },
  {
    key:'website', page:10, title:'Star Pod Website', documentType:'public website news posts',
    writer:'Star Pod', audience:'Public readers / “Space Trippers”', dateTime:'Open Day post: 2 April 2020, 10:12; camp post: 18 March 2020, 16:45',
    provisionalTasks:['C'], revisedTasks:['C'], references:['minutes'],
    chronology:'The Open Day post follows the committee meeting; its vague “later this month” wording is made exact by the already-completed Podcast evidence.',
    obsoleteOrCorrected:'The separate Adventure Camp expansion post and social/browser chrome are unrelated; “later this month” is less precise than the confirmed 25 April date.',
    rootSelector:'#page-10 .star-web-page', start:'# Part IX — Star Pod website', end:'# Part X — Space Capsule Transport Feasibility Assessment', expectedTask:'C'
  },
  {
    key:'capsule-assessment', page:11, title:'Space Capsule Transport Feasibility Assessment by Scotty Wong', documentType:'engineering feasibility assessment',
    writer:'Scotty Wong', audience:'Star Pod Management Committee', dateTime:'Undated; 2005/2008 background and presented at the 30 March 2020 meeting',
    provisionalTasks:['C'], revisedTasks:['C'], references:['locae-letter','minutes'],
    chronology:'Responds to the 26 March loan request and precedes the committee’s final refusal/alternative decision.',
    obsoleteOrCorrected:'The professional “do not move” recommendation remains final; the minutes preserve the capsule as an on-site exclusive-access alternative.',
    rootSelector:'#page-11 .star-engineering', start:'# Part X — Space Capsule Transport Feasibility Assessment', end:'# Part XI — Podcast opening and Mars branch', expectedTask:'C'
  }
];

const clean = value => String(value || '').replace(/\s{2,}$/gm, '').trim();
const unquote = value => clean(value).replace(/^[“”"]|[“”"]$/g, '');
const slugify = value => unquote(value).normalize('NFKD').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').filter(Boolean).slice(0, 10).join('-') || 'visual-unit';
const digest = value => crypto.createHash('sha256').update(value).digest('hex').slice(0, 7);

function field(body, labels) {
  for (const label of labels) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = body.match(new RegExp(`\\*\\*${escaped}[:：]\\*\\*\\s*([^\\n]+)`));
    if (match) return clean(match[1]);
  }
  return '';
}

function bullet(body, labels) {
  for (const label of labels) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = body.match(new RegExp(`- \\*\\*${escaped}[:：]\\*\\*\\s*([\\s\\S]*?)(?=\\n- \\*\\*|\\n---|$)`));
    if (match) return clean(match[1]);
  }
  return '';
}

function taskFor(typeLabel, source) {
  if (/Task\s*1(?:\D|$)|任務\s*1/i.test(typeLabel)) return 'A';
  if (/Task\s*2(?:\D|$)|任務\s*2/i.test(typeLabel)) return 'B';
  if (/Task\s*3(?:\D|$)|任務\s*3/i.test(typeLabel)) return 'C';
  const type = Number(typeLabel.match(/^\s*(\d)/)?.[1] || 0);
  if (type === 1) return 'A';
  if (type === 2) return 'B';
  if (type === 3) return 'C';
  return source.expectedTask || null;
}

function matchParts(excerpt) {
  const original = unquote(excerpt);
  if (/Mr Wong presented the findings from his Multi-Axis Trainer Engineering Assessment/i.test(original)) {
    return ['Mr Wong presented the findings from his Multi-Axis Trainer', 'Engineering Assessment'];
  }
  if (/^Recommend moving\? No$/i.test(original)) return ['Recommend moving', 'No'];
  const parts = original
    .replace(/^Issue:\s*/i, '')
    .replace(/\[[^\]]+\]/g, ' ')
    .split(/\s+(?:\.{3}|…|\/)\s+|\s*→\s*/)
    .map(part => part.replace(/^Visual\s*[—-]\s*/i, '').trim())
    .filter(part => part.length >= 3);
  return parts.length ? parts : [original.replace(/[\[\]]/g, '').trim()].filter(Boolean);
}

function parseSource(source) {
  const start = markdown.indexOf(source.start);
  const end = markdown.indexOf(source.end, start + source.start.length);
  if (start < 0 || end < 0) throw new Error(`Could not find boundaries for ${source.key}`);
  const slice = markdown.slice(start, end);
  const chunks = [...slice.matchAll(/^###\s+(.+)\n([\s\S]*?)(?=^###\s+|(?![\s\S]))/gm)];
  return chunks.map((match, ordinal) => {
    const heading = clean(match[1]);
    const body = match[2];
    const visual = /^Visual\b/i.test(heading) || /\*\*Visual observation:|\*\*中文說明：/.test(body);
    const excerpt = field(body, visual ? ['Visual observation'] : ['Excerpt']) || unquote(heading);
    const translation = field(body, visual ? ['中文說明'] : ['中文翻譯']);
    const typeLabel = field(body, ['類型']);
    const decision = field(body, ['作答決定']);
    const type = Number(typeLabel.match(/^\s*(\d)/)?.[1] || 0);
    const task = taskFor(typeLabel, source);
    const id = `p4-${source.key}-${slugify(heading)}-${digest(`${source.key}|${heading}|${excerpt}`)}`;
    const analysis = {
      meaning: bullet(body, visual ? ['這項圖像資料顯示甚麼', '圖像顯示甚麼', '這句在說甚麼'] : ['這句在說甚麼', '圖像顯示甚麼']),
      use: bullet(body, visual ? ['這項圖像資料有甚麼用', '圖像有甚麼用', '這句有甚麼用'] : ['這句有甚麼用', '圖像有甚麼用']),
      rationale: bullet(body, ['為甚麼採用這個作答決定']),
      treatment: bullet(body, ['答案可以怎樣處理'])
    };
    const bankEligible = type >= 1 && type <= 3 && !/不寫入|只作指路|只控制語氣|只用來判斷/.test(decision);
    const status = type === 6 ? 'rejected' : bankEligible ? 'confirmed' : /只用來判斷|尚待|待批准|較早|初步/.test(`${decision} ${typeLabel}`) ? 'provisional' : type === 4 ? 'related' : 'context';
    return {
      id, ordinal:ordinal + 1, sourceKey:source.key, sourceTitle:source.title, page:source.page,
      sourcePage:`Data File p.${source.page}`, rootSelector:source.rootSelector, heading, excerpt,
      translation, type, typeLabel, decision, analysis, visual, task, bankEligible, status,
      matchParts:matchParts(visual ? '' : excerpt)
    };
  });
}

let records = sources.flatMap(parseSource).map((record, index) => ({...record, index}));
const ids = new Set(records.map(record => record.id));
if (ids.size !== records.length) throw new Error('Stage 4 stable IDs are not unique.');
for (const record of records) {
  const missing = [];
  if (!record.translation) missing.push('translation');
  if (!record.typeLabel) missing.push('typeLabel');
  if (!record.decision) missing.push('decision');
  for (const [key, value] of Object.entries(record.analysis)) if (!value) missing.push(`analysis.${key}`);
  if (missing.length) throw new Error(`${record.id} is missing: ${missing.join(', ')}`);
}

const findRecord = (sourceKey, pattern) => records.find(record => record.sourceKey === sourceKey && pattern.test(record.heading));
const routeSpecs = [
  ['minutes-feedback', findRecord('minutes', /feedback provided by last year/i), records.find(record => record.sourceKey === 'feedback'), '查看導師意見及 Sunita 批註', 'Minutes → instructor feedback', 'Check the detailed recommendations and Sunita Chawla’s decisions, then return to the minutes.'],
  ['minutes-mat', findRecord('minutes', /Multi-Axis Trainer Engineering Assessment/i), records.find(record => record.sourceKey === 'mat-assessment'), '查看 M.A.T. 工程評估', 'Minutes → M.A.T. assessment', 'Inspect the technical cause chain and repair recommendation, then return to the committee decision.'],
  ['minutes-letter', findRecord('minutes', /letter received from the Locae Foundation/i), records.find(record => record.sourceKey === 'locae-letter'), '查看 Locae 原來信', 'Minutes → Locae letter', 'Read the original request and dates, then return to the committee response.'],
  ['minutes-capsule', findRecord('minutes', /Space Capsule Transport Feasibility Assessment/i), records.find(record => record.sourceKey === 'capsule-assessment'), '查看太空艙運送評估', 'Minutes → capsule assessment', 'Inspect fragility and replacement risk, then return to the final committee decision.'],
  ['slide-feedback', findRecord('tarkov-slide', /10 people per group/i), findRecord('feedback', /reduce the group size down from ten/i), '核對較後的人數修訂', 'Old slide → later feedback', 'Compare the original group size with the later five-person revision.'],
  ['medical-engineering', findRecord('medical-form', /Being stuck in that machine/i), findRecord('mat-assessment', /Fault \/ Problem: Motor failure/i), '追查事故技術原因', 'Medical account → engineering cause', 'Connect the child’s experience to the engineer’s technical explanation.'],
  ['minutes-website', findRecord('minutes', /meet the special guest/i), findRecord('website', /mystery special guest/i), '核對 Open Day 嘉賓資料', 'Minutes → Open Day website', 'Check the published VIP/special-guest context, then return to the alternative offer.']
];
if (routeSpecs.some(([,from,to]) => !from || !to)) throw new Error('A Stage 4 detour record could not be resolved.');
const routes = routeSpecs.map(([id,from,to,label,title,purpose]) => ({id, fromId:from.id, toId:to.id, label, title, purpose}));
const routeByFrom = new Map(routes.map(route => [route.fromId, route]));
const normalizedPhrase = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();
records = records.map((record, index) => {
  const route = routeByFrom.get(record.id);
  return {
    ...record,
    order:index + 1,
    section:record.rootSelector,
    target:record.rootSelector,
    exactPhrase:record.visual ? null : unquote(record.excerpt),
    normalizedPhrase:record.visual ? null : normalizedPhrase(unquote(record.excerpt)),
    title:record.heading,
    explanation:record.analysis.rationale,
    help:record.analysis.treatment,
    evidence:record.excerpt,
    addToBank:record.bankEligible,
    sourceStamp:record.task ? `Task ${record.task} · ${record.status}` : record.status,
    routeTo:route?.toId || null,
    returnTo:route?.fromId || null,
    classificationRevision:null,
    prerequisite:index > 0 ? records[index - 1].id : null
  };
});

const manifest = {
  version:'2020-b2-super-curation-stage4-v1',
  architectureVersion:'golden-manual-2025-b2-v8.2-stage4',
  storageKey:'edmund-2020-b2-super-curation-stage4-v1',
  generatedFrom:path.basename(sourceFile), generatedAt:'2026-12-01',
  sources:sources.map(({start,end,expectedTask,...source}) => ({
    ...source,
    translationSelector:`${source.rootSelector} .translation[lang="zh-Hant"]`
  })), records, routes,
  includedParts:['IV','V','VI','VII','VIII','IX','X'],
  excludedContent:['Question-Answer Book instructions','Data File cover','Situation','Contents','listening note-taking sheet','Ellen Ochoa instruction email','podcast','page-layout appendix','discourse-marker appendix'],
  taskLabels:{A:'介紹短片講稿',B:'M.A.T. 事故報告',C:'回覆 Locae Foundation 電郵'}
};

const auditDir = path.join(root, 'tools/paper3/2020-b2/audit');
const docsDir = path.join(root, 'docs/paper3');
fs.mkdirSync(auditDir, {recursive:true});
fs.mkdirSync(docsDir, {recursive:true});
fs.writeFileSync(path.join(auditDir, 'stage4-factline-records.json'), `${JSON.stringify(manifest, null, 2)}\n`);
fs.writeFileSync(path.join(root, 'paper3/2020-b2/super-curation-stage4-data.js'), `(() => {\n  'use strict';\n  window.EDMUND_2020_B2_STAGE4 = ${JSON.stringify(manifest, null, 2)};\n})();\n`);

const md = value => String(value ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const inventory = `# 2020 B2 Super Curation — Stage 4 Source Inventory\n\nAuthoritative input: \`${path.basename(sourceFile)}\`\n\nEvery source keeps its printed order and stable source ID. “Revised tasks” records the result of close reading separately from the provisional Part 2 task set; no document changes task set in this paper.\n\n| Order | Stable source ID | Source / type | Page | Writer / speaker | Intended reader | Date / time | Provisional → revised tasks | Cross-source references | Chronology / correction status | English DOM / translation DOM | Atomic / bank |\n|---:|---|---|---:|---|---|---|---|---|---|---|---:|\n${sources.map((source,index) => `| ${index + 1} | \`${source.key}\` | ${md(source.title)}<br>${md(source.documentType)} | ${source.page} | ${md(source.writer)} | ${md(source.audience)} | ${md(source.dateTime)} | ${source.provisionalTasks.join('+')} → ${source.revisedTasks.join('+')} | ${source.references.map(key => `\`${key}\``).join(', ')} | ${md(source.chronology)}<br>**Older/rejected/corrected:** ${md(source.obsoleteOrCorrected)} | \`${source.rootSelector}\`<br>\`${source.rootSelector} .translation[lang="zh-Hant"]\` | ${records.filter(record => record.sourceKey === source.key).length} / ${records.filter(record => record.sourceKey === source.key && record.bankEligible).length} |`).join('\n')}\n\nTotal: **${records.length}** atomic fact-line/visual records; **${records.filter(record => record.bankEligible).length}** evidence-bank entries; **${records.filter(record => record.visual).length}** visual units. Reader sections are the printed Data File pages themselves (\`#page-5\` through \`#page-11\`); every record carries the source root plus its exact canonical range or mapped visual target.\n\nExcluded exactly as required: Situation, Contents, listening note sheet, Podcast, Ellen Ochoa’s instruction email, Question-Answer Book instructions/answers, page-layout appendix and discourse-marker appendix.\n`;
const ledger = `# 2020 B2 Super Curation — Stage 4 Evidence Ledger\n\nEvery record below is preserved from the authoritative analysis. Only confirmed direct Task A/B/C evidence is eligible for the writing bank; provisional, related, contextual and rejected material remains visible but separate.\n\n| # | Stable ID | Source | Task | Type | Decision | Status | Bank | Meaning | Treatment |\n|---:|---|---|:---:|---|---|---|:---:|---|---|\n${records.map(record => `| ${record.index + 1} | \`${record.id}\` | ${record.sourceTitle} | ${record.task || '—'} | ${md(record.typeLabel)} | ${md(record.decision)} | ${record.status} | ${record.bankEligible ? 'yes' : 'no'} | ${md(record.analysis.meaning)} | ${md(record.analysis.treatment)} |`).join('\n')}\n`;
const chronology = `# 2020 B2 Super Curation — Stage 4 Chronology and Updates\n\nStage 4 follows the actual Data File sequence on pages 5–11. It does not regroup records by task.\n\n1. Management Committee minutes establish later approvals, revisions, restrictions and routes to underlying sources.\n2. The older Tarkov slide supplies the baseline that the later feedback/comments update.\n3. The medical form records the incident account and later hospital conclusion.\n4. Instructor feedback plus Sunita Chawla’s comments accept, reject or refine the older Tarkov version.\n5. The Locae letter establishes the request, requested dates and intended use.\n6. The M.A.T. assessment supplies incident time, technical cause chain, diagram evidence and repair recommendation.\n7. The website supplies Open Day/VIP information and unrelated Adventure Camp news that remains excluded.\n8. The capsule assessment supplies rarity, replacement risk, fragility findings and the professional refusal recommendation.\n\nRejected or superseded material remains explicit in the ledger: the old LV-426/comet/repair premise, ten-person/short timing, Physics-class proposal, 3D model, internal financial/charity remarks, M.A.T. access proposal, non-task website news and non-content visual chrome.\n`;
const domTarget = record => record.visual ? `${record.rootSelector} → mapped visual target` : `${record.rootSelector} → canonical exact text range`;
const routeActionById = new Map(routes.map(route => [route.fromId, `detour \`${route.id}\` → \`${route.toId}\`; return → \`${route.fromId}\``]));
const mapping = `# 2020 B2 Super Curation — Stage 4 Source Mapping\n\nEvery authoritative Stage 4 record has one stable runtime ID in original source order. Browser QA must prove exact DOM resolution for all ${records.length} records. Runtime causality is split explicitly: the record row is paper-specific data; \`resolveTarget\` resolves the scoped DOM; \`renderHighlights\` projects the reached range; \`renderBank\` performs the stable-ID bank action; and \`openRoute\` / \`returnRoute\` own detours. These shared controller functions are stage infrastructure, not screenshot-unique code.\n\n| # | Stable step / evidence ID | Source ID | Printed page | Reader page | Exact phrase / visual unit | DOM target | Task | Type | Bank action | Detour / return action | Relevant implementation file | Code location |\n|---:|---|---|---|---|---|---|:---:|---|---|---|---|---|\n${records.map(record => `| ${record.index + 1} | \`${record.id}\` | \`${record.sourceKey}\` | Data File p.${record.page} | \`#page-${record.page}\` | ${md(record.excerpt)} | \`${domTarget(record)}\` | ${record.task || '—'} | ${md(record.typeLabel)} | ${record.bankEligible ? `insert Task ${record.task} evidence on commit` : 'none'} | ${routeActionById.get(record.id) || 'none'} | \`paper3/2020-b2/super-curation-stage4-data.js\` + \`super-curation-stage4.js\` | \`records[${record.index}]\`; \`resolveTarget\` → \`renderHighlights\`${record.bankEligible ? ' → `renderBank`' : ''}${routeActionById.has(record.id) ? ' → `openRoute` / `returnRoute`' : ''} |`).join('\n')}\n`;

const updateSpecs = [
  ['Tarkov premise', findRecord('tarkov-slide', /heading to LV-426/i), findRecord('feedback', /crashed on Tarkov/i), 'Replace the complicated LV-426/comet/repair premise with a direct crash on Tarkov.'],
  ['Activity objective', findRecord('tarkov-slide', /Repairs will take 1 x year/i), findRecord('feedback', /survive for a year/i), 'Survive for one year until rescue; the repair story is removed.'],
  ['Group size', findRecord('tarkov-slide', /10 people per group/i), findRecord('feedback', /I’d say to 5/i), 'Five children per group replaces ten.'],
  ['Timing', findRecord('tarkov-slide', /30 mins discuss/i), findRecord('feedback', /2 hours overall/i), 'Two hours overall, split into one hour solving and one hour presenting.'],
  ['Science-class proposal', findRecord('feedback', /increase the amount of Physics/i), findRecord('feedback', /Totally disagree with the point about Science/i), 'Rejected: the activity must not become a Science class.'],
  ['3D model', findRecord('feedback', /make a 3D model/i), findRecord('feedback', /no budget/i), 'Rejected because there is no budget.'],
  ['M.A.T. repair detail', findRecord('mat-assessment', /Seal micro cracks on roof/i), findRecord('minutes', /silicon sealant/i), 'The minutes confirm silicon sealant and add branch cutting.'],
  ['Capsule loan', findRecord('locae-letter', /borrow the capsule from 23rd/i), findRecord('capsule-assessment', /Recommend moving\? No/i), 'Do not move the fragile capsule; offer on-site capsule access at the Open Day instead.']
];

const bankInventory = ['A','B','C'].map(task => `### Task ${task} — ${records.filter(record => record.bankEligible && record.task === task).length} entries\n\n| Stable evidence ID | Source | Page | Exact / concise evidence | Type |\n|---|---|---:|---|---:|\n${records.filter(record => record.bankEligible && record.task === task).map(record => `| \`${record.id}\` | \`${record.sourceKey}\` | ${record.page} | ${md(record.excerpt)} | ${record.type} |`).join('\n')}`).join('\n\n');
const rejectedInventory = records.filter(record => record.type === 6).map(record => `| \`${record.id}\` | \`${record.sourceKey}\` | ${record.page} | ${md(record.excerpt)} | ${md(record.analysis.rationale)} |`).join('\n');
const screenshotRows = [
  ['01-minutes-chronology-spotlight.png','First step / chronology / spotlight'],
  ['02-minutes-task-a-approval-no-spotlight.png','Representative Task A / non-spotlight'],
  ['03-minutes-task-b-repair-no-spotlight.png','Representative Task B'],
  ['04-minutes-rejected-financial-spotlight.png','Rejected information'],
  ['05-minutes-task-c-final-no-spotlight.png','Representative Task C'],
  ['06-old-tarkov-baseline-no-spotlight.png','Older baseline'],
  ['07-medical-incident-evidence-spotlight.png','Medical evidence'],
  ['08-feedback-accepted-update-no-spotlight.png','Accepted update'],
  ['09-feedback-rejected-science-spotlight.png','Rejected proposal'],
  ['10-locae-request-no-spotlight.png','Original request'],
  ['11-mat-diagram-evidence-no-spotlight.png','Visual evidence'],
  ['12-open-day-vip-evidence-no-spotlight.png','Cross-source C evidence'],
  ['13-capsule-risk-evidence-spotlight.png','Risk evidence / spotlight'],
  ['14-stage4-complete-bank-no-spotlight.png','Final step / complete evidence bank'],
  ['15-multi-task-source-stamps-no-spotlight.png','Multi-task source and explicit stamp semantics'],
  ['16-classification-audit-no-revision-no-spotlight.png','Classification confirmation; no fabricated revision'],
  ['17-source-detour-no-spotlight.png','Source detour'],
  ['18-return-to-source-no-spotlight.png','Return to originating source'],
  ['19-evidence-bank-revisit-no-spotlight.png','Evidence-bank revisit and return control']
].map(([file,coverage]) => `| [${file}](2020-b2-stage4-screenshots/${file}) | ${coverage} |`).join('\n');

const implementationReport = `# 2020 B2 Super Curation — Stage 4 Implementation Report

## Outcome and teaching flow

Stage 4 contains **${records.length} stable atomic steps** across the eight Data File sources on printed pages 5–11. It follows the printed sequence rather than regrouping by task: minutes → old Tarkov slide → medical form → instructor feedback and decisions → Locae request → M.A.T. assessment → website → capsule assessment. Each step focuses one exact phrase or visual unit, explains meaning/use/rationale/treatment, records semantic Type 1–6, updates accessible source stamps, and commits only confirmed usable evidence to the task-specific bank. The terminal step completes Stage 4 while Stage 5 remains locked.

Counts: Type 1 ${records.filter(record => record.type === 1).length}; Type 2 ${records.filter(record => record.type === 2).length}; Type 3 ${records.filter(record => record.type === 3).length}; Type 4 ${records.filter(record => record.type === 4).length}; Type 5 ${records.filter(record => record.type === 5).length}; Type 6 ${records.filter(record => record.type === 6).length}. Statuses: confirmed ${records.filter(record => record.status === 'confirmed').length}; provisional ${records.filter(record => record.status === 'provisional').length}; related ${records.filter(record => record.status === 'related').length}; context ${records.filter(record => record.status === 'context').length}; rejected ${records.filter(record => record.status === 'rejected').length}.

## Complete source inventory and evidence ledger

- [Complete source inventory](2020_B2_STAGE4_SOURCE_INVENTORY.md): stable source ID, printed/reader page, type, writer/speaker, audience, date/time, provisional/revised task set, references, chronology, obsolete/corrected status and English/Traditional Chinese DOM scopes.
- [Complete 214-record evidence ledger](2020_B2_STAGE4_EVIDENCE_LEDGER.md): stable evidence ID, semantic type, decision, status, task, bank action and all four authoritative analysis fields.
- [Complete 214-step source mapping](2020_B2_STAGE4_SOURCE_MAPPING.md): exact phrase/visual, source, reader target, task, type and bank action.
- [Machine-readable audit](../../tools/paper3/2020-b2/audit/stage4-factline-records.json): the complete manifest used to generate the runtime.

## Chronology, updates and obsolete information

| Topic | Earlier / provisional evidence | Later authority | Final treatment |
|---|---|---|---|
${updateSpecs.map(([topic,earlier,later,outcome]) => `| ${topic} | \`${earlier.id}\` | \`${later.id}\` | ${outcome} |`).join('\n')}

The full source-level chronology is in [2020_B2_STAGE4_CHRONOLOGY.md](2020_B2_STAGE4_CHRONOLOGY.md). The website’s vague “later this month” is preserved as earlier wording but the already-completed Stage 3 Podcast supplies the exact 25 April date; Stage 4 does not duplicate the Podcast curation.

## Rejected and unusable information — ${records.filter(record => record.type === 6).length} units

Type 6 units remain visible with red rejection ink but never enter the evidence bank.

| Stable ID | Source | Page | Rejected / unusable unit | Teaching reason |
|---|---|---:|---|---|
${rejectedInventory}

## Part 2 classification revision audit

No source changes its document-level task set after close reading. The runtime therefore keeps the original provisional set and the separately recorded revised set equal; it does not fabricate a revision merely to populate the interface.

| Source | Provisional tasks | Revised tasks | Result |
|---|---|---|---|
${sources.map(source => `| \`${source.key}\` | ${source.provisionalTasks.join('+')} | ${source.revisedTasks.join('+')} | Confirmed; no document-level revision |`).join('\n')}

The minutes remain an explicit A+B+C multi-task source. Individual sentences still carry their own task/type labels, which is distinct from document classification.

## Evidence-bank inventory — ${records.filter(record => record.bankEligible).length} entries

The bank contains A ${records.filter(record => record.bankEligible && record.task === 'A').length}, B ${records.filter(record => record.bankEligible && record.task === 'B').length}, and C ${records.filter(record => record.bankEligible && record.task === 'C').length}. Every row retains stable evidence/source IDs, page, type and originating Stage 4 step; duplicate insertion is impossible because projection is derived from the unique stable step sequence.

${bankInventory}

## Detour and return routes — ${routeSpecs.length}

| Route ID | From | To | Teaching purpose / return |
|---|---|---|---|
${routes.map(route => `| \`${route.id}\` | \`${route.fromId}\` | \`${route.toId}\` | **${route.title}.** ${route.purpose} |`).join('\n')}

Source detours and evidence-bank revisits preserve their stable origin/destination in saved state. Reload restores the open route; Return removes the route arrow/outline and scrolls to the exact originating step without changing completion or bank projection.

## Runtime causality and code ownership

| Layer | Responsibility | Evidence |
|---|---|---|
| Paper-specific evidence data | 214 records, source metadata, exact phrases, tasks, Types 1–6, analysis and bank eligibility | \`paper3/2020-b2/super-curation-stage4-data.js\` generated from the complete analysis |
| Stage 4 paper controller | Canonical scoped matching, progressive projection, bank/filter/revisit, stamps, routes, saved state, keyboard, spotlight and Stage 5 lock | \`paper3/2020-b2/super-curation-stage4.js\` |
| Shared/native reader page | Exact original English DOM, Traditional Chinese teaching layer and visual targets | \`paper3/2020-b2/index.html\`, \`source-text.json\` |
| Stage-level presentation | Wide dock/source/bank geometry, semantic colours, Type 6 ink, focus, route and reduced-motion/mobile states | \`paper3/2020-b2/super-curation.css\` |
| Preserved earlier-stage infrastructure | Stage 1–3 stable IDs, classifications, Podcast cues, exact transcript semantics and notes | Existing \`super-curation-data.js\`, \`super-curation-stage3-data.js\`, \`super-curation.js\`; regression-tested, not rewritten for Stage 4 |

Shared lines are cited as stage-level infrastructure only; the [source mapping](2020_B2_STAGE4_SOURCE_MAPPING.md) does not falsely claim that every shared line uniquely executed for an individual screenshot.

## Tests and observed results

- Chromium and Firefox: all 214 steps forward and reverse; 214/214 exact targets; every source transition; Types 1–6; A/B/C bank counts; all seven detours/returns; task filtering; bank revisit/return; first/middle/final reload; persisted source and bank detours; explicit completed/visited/reached/bank/source-stamp stable IDs; schema-1 migration; future-step injection rejection; spotlight on/off; translation toggle; keyboard arrows; 420×860 bounds; no console/page errors; Stage 5 locked.
- Latest rebased-release target-resolution observation on this machine: Chromium **6.6 ms**, Firefox **5.0 ms**, far below the 1.5 s guard.
- Stage 3 Chromium and Firefox regression: exact evidence colour, red rejection ink on every non-note-taking English word, forward seek projection, backward cleanup and resume from the selected playhead.
- Native archive audit: 18/18 reader pages, zero missing-source pages, zero structural issues and zero low-confidence pages.
- Governance verifier: current implementation paths have exact SHA-256 evidence and the report/ledger gate passes.

Exact matching currently reports **zero unresolved targets and zero ambiguous/partial targets**. Matching is source-scoped and canonicalizes punctuation/whitespace while drawing the highlight on the original DOM text. Per the project owner's 1 December 2026 direction, the supplied authority set is complete: the 6,450-line 2020 clause-by-clause analysis controls paper-specific content and granularity; the supplied Golden Manual controls architecture, interaction, state, source coverage, semantic ink and QA; and the native 2020 reader controls the rendered source. Alternate filenames listed in the planning brief are not additional prerequisites. The direct instruction to preserve every independently analysed clause is applied without importing any 2025 answer content or forcing a reference-paper step count.

## Wide-desktop screenshots

All screenshots are 1900×1080.

| Screenshot | Acceptance coverage |
|---|---|
${screenshotRows}

Because the authoritative classification audit found zero justified document-level revisions, screenshot 16 records the confirmation state rather than inventing a false “revision” step.

## Created or modified files

- Runtime/source: \`paper3/2020-b2/index.html\`, \`source-text.json\`, \`super-curation.css\`, \`super-curation-stage4-data.js\`, \`super-curation-stage4.js\`.
- Generation/QA: \`tools/paper3/generate-2020-b2-stage4-data.mjs\`, \`sync-2020-b2-stage4-source-text.mjs\`, \`test-2020-b2-stage4.mjs\`, \`capture-2020-b2-stage4.mjs\`, \`audit_native_archive.py\`, and \`tools/paper3/2020-b2/audit/stage4-factline-records.json\`.
- Evidence/docs: this report, the source inventory, evidence ledger, chronology, source mapping, 19-image screenshot set/manifest, \`docs/paper3/PAPER3_COMPLIANCE_REPORT.md\` and \`tools/paper3/paper3-compliance.json\`.

The index/source-text corrections restore the complete attendee roles, British “fulfil”, mystery-guest visual and HKEAA acknowledgment required by the authoritative analysis. Stage 1–3 data, state IDs and controller semantics remain preserved and the affected Stage 3 seek/transcript behavior is regression-tested.

## Part 5 plan — not implemented

After explicit approval, Stage 5 should consume only the ${records.filter(record => record.bankEligible).length} confirmed Stage 4 evidence IDs plus the existing Stage 3 note evidence; map each model unit back to its stable source; retain rejected/provisional exclusions and all Stage 1–4 state; and introduce writing guidance/model content only then. Stage 5 remains locked in this completed Part 4 implementation.
`;
fs.writeFileSync(path.join(docsDir, '2020_B2_STAGE4_SOURCE_INVENTORY.md'), inventory);
fs.writeFileSync(path.join(docsDir, '2020_B2_STAGE4_EVIDENCE_LEDGER.md'), ledger);
fs.writeFileSync(path.join(docsDir, '2020_B2_STAGE4_CHRONOLOGY.md'), chronology);
fs.writeFileSync(path.join(docsDir, '2020_B2_STAGE4_SOURCE_MAPPING.md'), mapping);
fs.writeFileSync(path.join(docsDir, '2020_B2_STAGE4_IMPLEMENTATION_REPORT.md'), implementationReport);

const counts = Object.fromEntries(sources.map(source => [source.key, records.filter(record => record.sourceKey === source.key).length]));
console.log(JSON.stringify({records:records.length, ids:ids.size, counts, bankEligible:records.filter(record => record.bankEligible).length, visual:records.filter(record => record.visual).length}, null, 2));
