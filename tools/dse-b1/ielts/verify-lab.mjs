// Run from repository root with node tools/dse-b1/ielts/verify-lab.mjs
import assert from 'node:assert/strict';
import {catalogue,sources} from './sources.mjs';
import {buildPins} from './pins.mjs';
import {makeContext} from '../../../reading-motion/ielts-context.mjs';
import {labPlan,labContent} from '../../../reading-motion/ielts-lab.mjs';
import {e} from '../../../reading-motion/view.mjs';
const counts={}, totals={papers:0,slots:0,interactive:0,multiple:0,readOnly:0,extracts:0};
function htmlChecks(ctx,html,tag,open){
  if(ctx.article.id==='p2-062' && ctx.q.number>=18 && ctx.q.number<=22)
    assert.equal(html.includes('答案表把 F 標上星號'), !open, tag+' shared evidence caution');
  assert.doesNotMatch(html,/<script|\bonclick=|(?:^|[>"\s])undefined(?:<|"|\s)|\[object Object\]/,tag);
  assert(html.includes(open?'field open':'field solved'),tag);
  assert(html.includes('data-action="paper"'),tag);
  for(const {p,text,term} of ctx.lab.quotes){
    const para=ctx.article.paragraphs[p-1].text;
    assert(para.includes(text),tag+' excerpt');
    assert(para.includes(term),tag+' phrase');
  }
  if(open){
    assert(html.includes('data-action="show-proof"'),tag);
    assert.doesNotMatch(html,/lab-(right|wrong|result|skip|land)|data-result|data-ink/,tag);
    const fields=Array.from(html.matchAll(/data-field="(\d+)"/g),x=>Number(x[1]));
    assert.deepEqual(fields,ctx.lab.choices.map((_,i)=>i),tag);
    if(ctx.lab.kind==='locate') assert.doesNotMatch(html,/lab-proof/,tag);
  }else{
    assert.doesNotMatch(html,/data-field=/,tag);
    assert(html.includes('data-action="detail"')&&html.includes('data-action="ref"'),tag);
    const shown=Array.from(html.matchAll(/class="lab-row lab-right" data-lab-row="(\d+)"/g),m=>Number(m[1]));
    assert.deepEqual(shown,[...ctx.lab.right].sort((a,b)=>a-b),tag);
  }
}
for(const row of catalogue){
  const {article,analysis}=sources(row);
  const source=JSON.stringify([article,analysis]);
  totals.papers++;
  for(const q of article.questions){
    const tag=article.id+'/'+q.number;
    const ctx=makeContext(article,analysis,q,[]);
    ctx.pins=buildPins(article,analysis,q,ctx.group);
    ctx.lab=labPlan(ctx);
    const {kind,choices,count,right,focus,quotes,coach}=ctx.lab;
    totals.slots++;
    counts[kind]=(counts[kind]||0)+1;
    assert(choices.length===0 || count>0 && count<choices.length,tag);
    assert.equal(count,new Set(right).size,tag);
    assert(right.every(i=>choices[i]),tag);
    if(coach)assert(ctx.group.sections.some(s=>s.blocks.some(b=>b.text?.includes(coach))),tag);
    if(ctx.review)assert.equal(count,0,tag);
    htmlChecks(ctx,labContent(ctx,null),tag,true);
    htmlChecks(ctx,labContent(ctx,[-1]),tag,false);
    if(count){
      totals.interactive++;
      if(count>1)totals.multiple++;
      assert(right.includes(focus),tag);
      const chosen=labContent(ctx,[...right].reverse());
      htmlChecks(ctx,chosen,tag,false);
      assert.doesNotMatch(chosen,/lab-wrong/,tag);
      const mismatch=[...right];
      mismatch[0]=choices.findIndex((_,i)=>!right.includes(i));
      const wrong=labContent(ctx,mismatch);
      htmlChecks(ctx,wrong,tag,false);
      assert(wrong.includes('lab-wrong'),tag);
      if(ctx.lab.extract){
        totals.extracts++;
        assert(quotes[0].text.includes(choices[focus].id),tag);
        const normalize=s=>s.trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ');
        assert.equal(normalize(choices[focus].id),normalize(ctx.answer),tag);
        for(const {id} of choices)assert(article.paragraphs[quotes[0].p-1].text.includes(id),tag);
      }else if(kind==='wordbox'){
        assert.equal(choices[focus].id,ctx.answer,tag);
        for(const {id} of choices)assert(ctx.instructions.includes(id),tag);
      }else{
        const ids=tag==='p3-158/28'?article.questions.find(s=>s.number===27).options :
          article.id==='p2-098' && q.number<=17 ? [...'ABCDEFGHI'] : q.options.map(x=>x.value||x);
        assert.deepEqual(choices.map(x=>x.id),ids,tag);
        if(ids.includes(ctx.answer))assert(right.some(i=>choices[i].id===ctx.answer),tag+' answer');
      }
    }else totals.readOnly++;
    if(tag==='p1-001/1'){
      assert.equal(choices[focus].id,'NOT GIVEN');
      assert.equal(quotes[0].p,2);
    }
    if(tag==='p1-149/4')assert.equal(choices[focus].label,'Subsequent research offering a clearer interpretation of Calhoun’s findings');
    if(tag==='p2-108/22'){
      assert.equal(ctx.lab.stem,'Tim Ambler');
      assert(choices[focus].label.startsWith('Neuromarketing could be used'));
    }
    if(tag==='p2-071/23')assert(!choices.some(c=>c.id==='Description'),tag);
    if(tag==='p3-009/35')assert.equal(kind,'flow',tag);
    if(tag==='p1-004/1')assert(ctx.lab.stem.includes('makes the author want'),tag);
    if(tag==='p2-094/23')assert.equal(count,0,tag);
    if(tag==='p3-086/27')assert(ctx.lab.stem.endsWith('fed up with?'),tag);
    if(tag==='p2-060/23')assert(ctx.lab.stem.startsWith('The government'),tag);
    if(tag==='p1-004/12')assert.equal(choices[focus].label,'is a famous character.');
    if(tag==='p1-059/11')assert(!ctx.lab.stem.includes('consumers’ demand'),tag+' completed sentence exposed');
    if(tag==='p1-015/6')assert.deepEqual(right.map(i=>choices[i].id),['C','E','G']);
    if(tag==='p1-023/8')assert.deepEqual(right.map(i=>choices[i].id),['D','G']);
    if(tag==='p2-167/22')assert.equal(count,1,tag);
    if(tag==='p2-119/22')assert.equal(count,0,tag);
    // No unsanitised source fields may become HTML markup.
    if(totals.slots===1){
      const stem='<img src=x onerror="click()"> &';
      const injected=labContent({...ctx,lab:{...ctx.lab,stem}},null);
      assert(!injected.includes('<img')&&injected.includes(e(stem)),tag);
    }
  }
  assert.equal(JSON.stringify([article,analysis]),source,row.id+' modified');
}
assert.equal(totals.papers,437);
assert.equal(totals.slots,5827);
console.log({totals,counts});
