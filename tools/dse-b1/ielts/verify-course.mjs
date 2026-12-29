// node tools/dse-b1/ielts/verify-course.mjs /path/to/worker-assets
// Validate the final student-facing sequence against both source repositories.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {catalogue,sources} from './sources.mjs';
import {revisions} from '../../../reading-motion/ielts-revisions.mjs';
import {sourceText,digest,unpack} from '../../../reading-motion/ielts-data.mjs';
import {course,sceneContent,hint} from '../../../reading-motion/ielts-scenes.mjs';
import {e} from '../../../reading-motion/view.mjs';
const totals={},diagnostics=[];
let active=0,slots=0,documents=0;
for(const row of catalogue){
 const {article,analysis}=sources(row);
 const id=article.id;
 const body=readFileSync(join(process.argv[2],'ielts',revisions[id]+'.json'));
 assert.equal(await digest(body),revisions[id]);
 const data=JSON.parse(body.toString());
 assert.equal(await digest(sourceText(article,analysis)),data.source);
 const contexts=unpack(article,analysis,data);
 const {steps,first}=course(contexts);
 const assertHas=(html,t,desc)=>{if(t!=null&&t!=='')assert(html.includes(e(t)),id+' '+desc)};
 const render=(s,c=s.c)=>{
    const html=sceneContent(s,c,null);
    assert(html,id+' '+s.mode);
    assert(!/(\[object Object\]|>undefined<|<script\b| onerror=)/i.test(html+hint(s,c)),id+' '+s.mode+' '+c.q.number);
    totals[s.mode]=(totals[s.mode]||0)+1;
    return html;
 };
 assert.equal(first.length,article.questions.length);
 assert.deepEqual(steps.filter(s=>s.mode==='record').map(s=>s.c.group.number),analysis.questions.map(g=>g.number));
 const transcript=steps.filter(s=>s.mode==='folio');
 assert.equal(new Set(transcript.map(s=>s.c.group)).size,analysis.questions.length);
 for(const c of contexts){
    slots++;
    const n=c.q.number,desc=id+' Q'+n;
    assert.equal(steps[c.first].mode,'field',desc);
    assert.equal(steps[c.first].c,c);
    assert.equal(steps[c.record].c.group,c.group);
    assert.equal(steps[c.detail].c.group,c.group);
    assert.equal(steps[c.detail].mode,'folio',desc);
    if(c.lab.count)active++;
    else diagnostics.push([id,n,c.lab.kind]);
    if(c.review)assert(!c.lab.count,desc+' needs review');
    const html=render({mode:'original',c});
    for(const t of [c.q.prompt,c.q.translation,c.instructions,...(c.q.options||[]).flatMap(x=>typeof x==='string'?[x]:Object.values(x))])assertHas(html,t,desc);
    for(const src of article.questionPages||[])assertHas(html,src,desc);
    for(const pin of c.pins)assert(pin.terms.every(t=>article.paragraphs[pin.p-1].text.includes(t)));
 }
 for(let [index,p] of article.paragraphs.entries()){
    const html=render({mode:'paragraph',p:index+1,c:contexts[0]});
    assertHas(html.replace(/<\/?(?:mark|span)\b[^>]*>/g,''),p.text,'paragraph '+index);
    assertHas(html,p.translation,'inline translation '+index);
 }
 for(const s of steps){
    const html=render(s),g=s.c.group;
    const values={
     preface:[analysis.title,analysis.eyebrow,analysis.description,analysis.paragraphOverview?.title,analysis.paragraphOverview?.intro],
     outline:[s.row?.summary,s.row?.number,s.row?.label],record:[g.type,g.prompt,g.translation,g.answer,g.answerKey],
     note:[s.note],keys:analysis.answerKey,folio:[s.section]
    };
    for(const t of values[s.mode]||[])assertHas(html,t,s.mode+' '+s.c.q.number);
 }
 assert.equal(steps.filter(s=>s.mode==='note').length,analysis.sourceNotes?.length||0);
 assert.equal(steps.filter(s=>s.mode==='outline').length,analysis.paragraphOverview?.paragraphs?.length||0);
 documents++;
}
console.log({documents,slots,active,demos:diagnostics.length,totals,stream:Object.entries(totals).filter(([k])=>!['paragraph','original'].includes(k)).reduce((acc,[,v])=>acc+v,0)});
