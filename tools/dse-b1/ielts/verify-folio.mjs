// Run from the site root with node tools/dse-b1/ielts/verify-folio.mjs
// No external services or accounts are used. Check the rendered text, not just
// the lesson model. Each block must survive in its original section and order.
import { pathToFileURL } from 'node:url';
import { folioSteps, folioContent } from '../../../reading-motion/ielts-folio.mjs';

function decode(value) {
  return value.replace(/&(amp|lt|gt|quot|#39);/g, (s,c) =>
    ({amp:'&', lt:'<', gt:'>', quot:'"', '#39':"'"})[c]);
}
export function verifyFolio(article, analysis) {
  const tally = {groups:0, sections:0, blocks:0, steps:0, characters:0, citations:0};
  for (const group of analysis.questions) {
    tally.groups++;
    const issue = message => {
      throw new Error(`${article.id || analysis.id} Q${group.number} • ${message}`);
    };
    const actual = [];
    const expected = [];
    for (const [si,section] of group.sections.entries()) {
      tally.sections++;
      for (const [bi,block] of section.blocks.entries()) {
        tally.blocks++;
        const props = Object.keys(block).filter(k => k !== 'kind').sort();
        if (props.join() !== (block.kind === 'comparison' ? 'from,to' : 'text')) issue(`Unknown source fields at ${si}/${bi}`);
        for (const key of props) {
          expected.push({id:`${si}/${bi}:${key}`,text:block[key]});
          tally.characters += block[key].length;
        }
      }
    }
    const q = article.questions?.find(item => item.number === group.number);
    const steps = folioSteps(group);
    const units = new Map();
    let prev = -1;
    for (const step of steps) {
      tally.steps++;
      const si = step.sectionIndex;
      const section = group.sections[si];
      if (si < prev || si > prev+1 || !step.title || step.sectionId !== section.id || step.section !== section.title)
        issue(`Section mismatch at ${si}`);
      prev = si;
      const unit = units.get(si) || {seen:0,total:step.count};
      if (++unit.seen !== step.unit || step.count !== unit.total) issue(`Wrong page order at ${si}`);
      units.set(si, unit);
      const output = folioContent({article,analysis,q,group,pins:[]},step);
      const title = output.match(/<strong>([^<]*)<\/strong>/);
      if (!title || decode(title[1]) !== section.title) issue(`Section title at ${si}`);
      for (const [,p,txt] of output.matchAll(/data-passage="(\d+)" data-terms="([^"]+)"/g)) {
        if (!article.paragraphs[p-1]?.text.includes(decode(txt))) issue(`Citation to ${p} at ${si}`);
        tally.citations++;
      }
      let spans = 0;
      for (const [,key,value] of output.matchAll(/<span [^>]*data-folio-source="([^"]+)">([\s\S]*?)<\/span>/g)) {
        const id = `${si}/${key}`;
        const text = decode(value.replace(/<[^>]*>/g,''));
        if (actual.at(-1)?.id === id) actual.at(-1).text += text;
        else actual.push({id,text});
        spans++;
      }
      if (!spans) issue(`No source text at ${si}, step ${step.unit}`);
    }
    if (units.size !== group.sections.length || [...units.values()].some(unit => unit.seen !== unit.total))
      issue('A section or page is missing');
    if (actual.length !== expected.length) issue(`${actual.length} fields displayed of ${expected.length}`);
    for (const [index,field] of expected.entries()) {
      if (field.id !== actual[index].id || field.text !== actual[index].text)
        issue(`Source mismatch at ${field.id}`);
    }
  }
  return tally;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const {catalogue, sources} = await import('./sources.mjs');
  const total = {entries:catalogue.length};
  for (const item of catalogue) {
    const {article,analysis} = sources(item);
    const counts = verifyFolio(article,analysis);
    for (const [key,n] of Object.entries(counts)) total[key] = (total[key] || 0) + n;
  }
  console.log(JSON.stringify(total));
}
