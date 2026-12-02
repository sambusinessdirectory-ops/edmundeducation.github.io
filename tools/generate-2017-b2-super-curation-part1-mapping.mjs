import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname,'..');
const dataRelative = 'paper3/2017-b2/super-curation-stage1-data.js';
const htmlRelative = 'paper3/2017-b2/index.html';
const outputRelative = 'docs/paper3/2017_B2_PART1_SOURCE_MAPPING.md';
const data = fs.readFileSync(path.join(root,dataRelative),'utf8');
const html = fs.readFileSync(path.join(root,htmlRelative),'utf8');
const context = {window:{}};
vm.createContext(context);
vm.runInContext(data,context,{filename:dataRelative});
const lesson = context.window.EDMUND_2017_B2_SUPER_CURATION_PART1;

const destinationPhrases = {
  'p1-route-task-a-staff-comments':'Email from Mari Nakamura to Gehry Zhang, 28 March',
  'p1-route-task-a-recording':'Listening note-taking sheet for the radio panel show Business Matters',
  'p1-route-task-b-achievements':'Article from Hong Kong Real Estate Monthly',
  'p1-route-task-b-flora':'Extract from Flora and Fauna of South China by J.R. Hartley',
  'p1-route-task-c-meeting':'Minutes from Golden Flower Adventure Mall team meeting',
  'p1-route-task-c-profile':'PlinyPedia entry for Mariana Tse'
};
const dataLines = data.split(/\r?\n/);
const htmlLines = html.split(/\r?\n/);
const lineForId = id => dataLines.findIndex(line => line.includes(`id:'${id}'`)) + 1;
const anchorFor = selector => selector.match(/#([a-z0-9-]+)/i)?.[1];
const htmlLineFor = selector => {
  const anchor = anchorFor(selector);
  return anchor ? htmlLines.findIndex(line => line.includes(`id="${anchor}"`)) + 1 : 0;
};
const sourceLabel = page => page <= 11 ? `Data File p.${page}` : `Question-Answer Book p.${page - 11} (reader p.${page})`;
const escape = value => String(value).replace(/\|/g,'\\|').replace(/\r?\n/g,' ');

const rows = lesson.steps.map(step => {
  const phrase = step.final
    ? '(Stage-completion synthesis; no new source phrase)'
    : destinationPhrases[step.id] || step.phrase || step.quote;
  return `| \`${step.id}\` | ${sourceLabel(step.sourcePage)} | ${escape(phrase)} | \`${dataRelative}:${lineForId(step.id)}\`; \`${htmlRelative}:${htmlLineFor(step.selector)}\` |`;
});

const document = `# 2017 B2 Super Curation Part 1 source mapping

Version: \`${lesson.version}\`  
Scope: Stage 1 only. Route rows identify document headings without exposing evidence from those documents.

| Stable step ID | 2017 source page | Exact source phrase or route target | Implementation location |
| --- | --- | --- | --- |
${rows.join('\n')}

## Boundary

This ledger maps all ${lesson.steps.length} Part 1 steps. Stages 2–5 are intentionally absent. The final row is a completion synthesis and introduces no new source claim.
`;

fs.mkdirSync(path.dirname(path.join(root,outputRelative)),{recursive:true});
fs.writeFileSync(path.join(root,outputRelative),document);
console.log(`Wrote ${outputRelative} with ${lesson.steps.length} mapped steps.`);
