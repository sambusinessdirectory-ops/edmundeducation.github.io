// Run from root. Stage alongside build.mjs in the same isolated Cloudflare directory.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {prepareTranslation} from '../dse-reading-translations.mjs';
import {sectionLessons,bookPages,sourceContent,kinds} from '../../reading-motion/library.mjs';
import {stepContent,activity} from '../../reading-motion/studio.mjs';
import {normalize} from '../../reading-motion/course.mjs';
import {paragraph,paper,e} from '../../reading-motion/view.mjs';

const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const glyphs=s=>[...s].filter(c=>c.trim()).sort().join('');
const load=async name=>(await import('./lessons/'+name+'.mjs')).default;
const stage=process.argv[2]==='--stage'?process.argv[3]:null;
const hashes={},report=[],assets={};
for(const year of [2023,2024,2025])for(const set of ['a','b1','b2']){
  const name=year+'-'+set,id='dse-'+name;
  const article=read('dse-reading-data/'+id+'.json'),analysis=read('dse-reading-analysis/'+id+'/index.json');
  const {content}=prepareTranslation(article,read('tools/dse-reading-translations/'+id+'.json'));
  assert(DseReadingTranslations.apply(article,content),id);
  const entry={id,source:analysis.sourceSha256,translationEntries:content.entries.length,questions:[],pages:analysis.pages.length};
  const all=bookPages(analysis,[],true);
  const byPage=new Map();
  for(const s of all){
    if(!byPage.has(+s.page))byPage.set(+s.page,[]);
    byPage.get(+s.page).push(s);
  }
  assert.deepEqual([...byPage.keys()],analysis.pages.slice(1).map(p=>p.number));
  assert(analysis.pages[0].body.join('').trim().length<=1);
  for(const p of analysis.pages.slice(1)){
    const groups=byPage.get(p.number);
    const rows=groups.flatMap(s=>s.group).filter(r=>!r.figure);
    assert.deepEqual(rows,p.richBody,id+' p.'+p.number);
    assert.equal(glyphs(rows.flatMap(r=>r.runs.map(a=>a.text)).join('')),glyphs(p.body.join('')),id+' p.'+p.number);
    for(const s of groups)assert(!sourceContent({article,analysis},s).includes('>undefined<'));
  }
  entry.sourceSteps=all.length;
  entry.figures=all.filter(s=>s.group[0].figure).length;
  report.push(entry);
  if(name==='2025-b1'){
    entry.questions=analysis.questions.map(({number,pages})=>({number,pages}));
    entry.revision=(await import('../../reading-motion/revision.mjs')).revision;
    continue;
  }
  const lessons=await load(name),guide=await load(name+'-guide'),pairs=(await load(year+'-pairs'))[set];
  const course={id,questionsVersion:article.questionRevision,source:analysis.sourceSha256,lessons,...guide,pairs};
  const data=JSON.stringify(course);
  assert(!/不是[^"]+而是/.test(data),id);
  const hash=hashes[id]=entry.revision=createHash('sha256').update(data).digest('hex');
  assets[hash]=data;
  const get=sectionLessons({article,analysis,course:JSON.parse(data)});
  assert.deepEqual(Object.keys(lessons),article.questions.map(q=>String(q.number)));
  assert.equal(course.paragraphs.length,article.paragraphs.length);
  for(const [index,q] of article.questions.entries()){
    const ctx=get(q.number);
    assert(ctx.field.length>0);
    assert.equal(ctx.field.length,course.pages[q.number].length);
    const printed=paper(ctx);
    assert(!printed.includes('>undefined<'));
    for(const [k,v] of Object.entries(ctx.tr))assert(printed.includes(e(v)),id+' Q'+q.number+' '+k);
    if(!index){
      entry.readingSteps=ctx.guide.length;
      for(const [i,p] of article.paragraphs.entries()){
        assert.equal(normalize(ctx.lines[i].map(r=>r.en).join(' ')),normalize(p.text));
        assert.equal(ctx.lines[i].map(r=>r.zh).join('').replace(/\n/g,''),(p.translation||'').replace(/\n/g,''));
        assert(paragraph(ctx,i+1).length>0);
      }
      for(const s of ctx.guide)assert(stepContent(ctx,s)&&byPage.has(+s.page));
    }
    const activities=[];
    for(const s of ctx.field){
      assert(kinds[s.kind]&&s.answer&&s.why&&s.title&&s.groups.length);
      assert(ctx.pages.includes(+s.page),id+' Q'+q.number+' '+s.page);
      assert(s.keys.length&&new Set(s.keys).size===s.keys.length&&s.keys.every(i=>s.choices[i]));
      if(s.kind==='order')assert.equal(s.keys.length,s.choices.length);
      assert(!activity(ctx,s,null).includes('class="ink"'));
      assert(activity(ctx,s,s.keys).includes('判斷正確'));
      activities.push({kind:s.kind,title:s.title,page:+s.page,pins:s.pins});
    }
    for(const s of ctx.scenes)assert(stepContent(ctx,s)&&ctx.pages.includes(+s.page));
    entry.questions.push({number:q.number,pages:ctx.pages,steps:ctx.scenes.length,activities});
  }
  console.log(id,entry.questions.length,entry.questions.flatMap(q=>q.activities).length,entry.readingSteps,entry.sourceSteps);
}
assert.equal(report.flatMap(r=>r.questions).length,195);
assert.equal(report.reduce((n,r)=>n+r.pages,0),2075);
assert.equal(report.flatMap(r=>r.questions.flatMap(q=>q.activities||[])).length,348);
if(stage){
  fs.mkdirSync(stage+'/v1',{recursive:true});
  for(const [hash,data] of Object.entries(assets))fs.writeFileSync(stage+'/v1/'+hash+'.json',data);
  fs.writeFileSync('reading-motion/sections.mjs','export const revisions='+JSON.stringify(hashes,null,2)+';\n');
}else assert.deepEqual(hashes,(await import('../../reading-motion/sections.mjs')).revisions);
if(process.argv[2]==='--report')fs.writeFileSync(process.argv[3],JSON.stringify(report,null,2)+'\n');
