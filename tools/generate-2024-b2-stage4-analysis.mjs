import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const defaultSource = '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2024_B2_Fact_Line_Deep_Analysis_v2.2_2026-11-13.md';
const sourcePath = process.argv[2] ? path.resolve(process.argv[2]) : defaultSource;
const outputPath = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(root, 'paper3/2024-b2/super-curation-stage4-analysis.js');

const source = fs.readFileSync(sourcePath, 'utf8');
const lines = source.split(/\r?\n/);
const start = lines.findIndex(line => line === '# Data File — Radio Communication Transcript');
const end = lines.findIndex(line => line.startsWith('# Zoom transcript — supplied compilation'));
if (start < 0 || end < 0 || end <= start) throw new Error('Could not locate the exact 2024 Stage 4 authority range.');

const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const stripMarkdown = value => value.replace(/\s{2}$/u, '').replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
const field = (blockLines, label) => {
  const prefix = `**${label}**`;
  const line = blockLines.find(item => item.startsWith(prefix));
  return line ? stripMarkdown(line.slice(prefix.length).replace(/^\s*/, '')) : '';
};
const bullet = (blockLines, label) => {
  const prefix = `- **${label}**`;
  const line = blockLines.find(item => item.startsWith(prefix));
  return line ? stripMarkdown(line.slice(prefix.length).replace(/^\s*/, '')) : '';
};
const slug = value => value.normalize('NFKD').toLowerCase()
  .replace(/[’‘“”"']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0,72) || 'unit';

const sourceConfig = [
  [/Radio Communication Transcript/, 'radio', '2024-source-radio-transcript'],
  [/News article from the Sydney Times/, 'sydney-times', '2024-source-sydney-times'],
  [/SMS messages between David Atkinson and Captain Moby/, 'sms', '2024-source-sms'],
  [/Email from Shane Lee to Avery Goh/, 'shane-email', '2024-source-shane-email'],
  [/World City Travel cruise booking calendar/, 'booking-calendar', '2024-source-booking-calendar'],
  [/Extract from Luxury Yachts sales brochure/, 'yacht-brochure', '2024-source-yacht-brochure'],
  [/Minutes of World City Travel Staff Meeting/, 'staff-minutes', '2024-source-staff-minutes'],
  [/Extract from World City Travel company handbook/, 'company-handbook', '2024-source-company-handbook'],
  [/Biography of David Atkinson/, 'david-biography', '2024-source-david-biography']
];

const records = [];
const idCounts = new Map();
let part = '';
let section = '';
let sourceKey = '';
let sourceId = '';
for (let index = start; index < end; index += 1) {
  const line = lines[index];
  if (line.startsWith('# ')) {
    part = line.slice(2);
    const match = sourceConfig.find(([pattern]) => pattern.test(part));
    if (match) [,sourceKey,sourceId] = match;
  } else if (line.startsWith('## ')) {
    section = line.slice(3);
    if (section === 'Data File ending notices') {
      sourceKey = 'data-file-ending';
      sourceId = '2024-source-data-file-ending';
    }
  }
  else if (line.startsWith('### ')) {
    let blockEnd = index + 1;
    while (blockEnd < end && lines[blockEnd] !== '---' && !/^#{1,3} /.test(lines[blockEnd])) blockEnd += 1;
    const blockLines = lines.slice(index, blockEnd);
    while (blockLines.at(-1) === '') blockLines.pop();
    const rawMarkdown = blockLines.join('\n');
    const heading = line.slice(4);
    const base = `${sourceKey}-${slug(heading)}`;
    const count = (idCounts.get(base) || 0) + 1;
    idCounts.set(base, count);
    const id = `2024-analysis-${base}${count > 1 ? `-${count}` : ''}`;
    records.push({
      id,
      evidenceId:id.replace('2024-analysis-', '2024-evidence-'),
      sourceId,
      sourceKey,
      authorityLine:index + 1,
      authorityEndLine:index + blockLines.length,
      part,
      section,
      heading,
      mode:blockLines.some(item => item.startsWith('**Visual observation:**')) ? 'visual' : 'quotation',
      excerpt:field(blockLines, 'Excerpt:'),
      visualObservation:field(blockLines, 'Visual observation:'),
      chineseTranslation:field(blockLines, '中文翻譯：'),
      chineseDescription:field(blockLines, '中文描述：') || field(blockLines, '中文說明：'),
      originalType:field(blockLines, '類型：'),
      answerDecision:field(blockLines, '作答決定：'),
      whatItSays:bullet(blockLines, '這句在說甚麼：'),
      whyUseful:bullet(blockLines, '這句有甚麼用：'),
      whyDecision:bullet(blockLines, '為甚麼採用這個作答決定：'),
      answerHandling:bullet(blockLines, '答案可以怎樣處理：'),
      rawMarkdown,
      rawSha256:sha256(rawMarkdown)
    });
    index = blockEnd - 1;
  }
}

if (records.length !== 301) throw new Error(`Expected 301 direct-source records; found ${records.length}.`);
for (const record of records) {
  for (const key of ['sourceId','heading','originalType','answerDecision','whatItSays','whyUseful','whyDecision','answerHandling','rawMarkdown']) {
    if (!record[key]) throw new Error(`${record.id} is missing ${key}.`);
  }
  if (!record.excerpt && !record.visualObservation) throw new Error(`${record.id} has no excerpt or visual observation.`);
}

const selected = lines.slice(start, end).join('\n');
const payload = {
  version:'2024-b2-stage4-authority-v1',
  sourcePath,
  authoritySha256:sha256(source),
  selectedAuthoritySha256:sha256(selected),
  authorityStartLine:start + 1,
  authorityEndLine:end,
  recordCount:records.length,
  records
};
const output = `/* Generated by tools/generate-2024-b2-stage4-analysis.mjs. Do not hand-edit. */\nwindow.EDMUND_2024_B2_STAGE4_ANALYSIS = Object.freeze(${JSON.stringify(payload, null, 2)});\n`;
fs.writeFileSync(outputPath, output);
console.log(`Wrote ${records.length} exact authority records to ${path.relative(root, outputPath)}`);
console.log(`Authority SHA-256: ${payload.authoritySha256}`);
console.log(`Selected range SHA-256: ${payload.selectedAuthoritySha256}`);
