// Run from repository root. Use --stage /separate/path to write Cloudflare assets.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {prepareTranslation} from '../dse-reading-translations.mjs';
import {articleId,prepare,expand,normalize,blocks} from '../../reading-motion/course.mjs';
import {marked} from '../../reading-motion/view.mjs';
import {verifyEvidence} from './verify-evidence.mjs';
const raw=f=>fs.readFileSync(f,'utf8');
const json=f=>JSON.parse(raw(f));
const article=json('dse-reading-data/'+articleId+'.json');
const data=json('dse-reading-analysis/'+articleId+'/index.json');
const {content}=prepareTranslation(article,json('tools/dse-reading-translations/'+articleId+'.json'));
assert.equal(content.entries.length,151);
assert(DseReadingTranslations.apply(article,content));
const course={source:data.sourceSha256,questionsVersion:article.questionRevision,guide:[],lessons:{}};
const lines=name=>raw('tools/dse-b1/'+name+'.txt').trim().split(/\r?\n/).filter(Boolean);
const fields=(line,n)=>{
  const row=line.split('|');
  assert(row.length===n&&row.every(t=>t.trim()),line);
  assert(!/不是.+而是/.test(line),line);
  return row;
};
let p,i,ref,number;
for(const line of lines('passage')){
  if(line.startsWith('#')){
    const [id,title,page,note]=fields(line.slice(1),4);
    p=+id;i=0;ref=page;
    course.guide.push({mode:'map',p,title,note,page});
  }else{
    const [arg,title,note]=fields(line,3);
    const page=p===14&&i>=3?'20':p===17&&i===4?'23':p===21&&i===3?'26':ref.split('-')[0];
    course.guide.push({mode:'line',p,i:i++,title,note,arg,page});
  }
}
const kinds={};
for(const line of lines('lessons')){
  const [id,title,arg,note]=fields(line,4);
  let [page,mode]=id.split(' ');
  if(id.startsWith('#')){
    number=+id.slice(1);
    page=String(data.questions.find(x=>x.number===number).startPage);
    mode='task';course.lessons[number]=[];
  }
  kinds[mode]=(kinds[mode]||0)+1;
  assert(['task','part','look','row','seq','test','fill','morph','pic','swap','match','speech','result','skill','quiz','seek'].includes(mode),line);
  if(mode==='seek'){
    assert.equal(new Set(arg.split('~').slice(1)).size,3,line);
    assert.equal(note.split('~').length,3,line);
  }
  if(['row','test'].includes(mode))for(const r of arg.split(';')) assert.equal(r.split('>').length,2,line);
  if(mode==='seq'||mode==='skill')for(const r of arg.split(';'))assert.equal(r.split('~').length,2,line);
  if(mode==='fill')assert(arg.includes('__')&&arg.includes('~'),line);
  if(mode==='morph'){
    const [before,after,left,right]=arg.split('~');
    assert(before.includes(left)&&after.includes(right),line);
  }
  course.lessons[number].push({page,mode,title,arg,note});
}
let count=0,total=0;
const report=[];
for(const q of article.questions){
  const {number}=q;
  const {pages,scenes,lines,guide}=prepare({article,analysis:data,number,course});
  assert.equal(scenes[0].mode,'task');assert.equal(scenes.at(-1).mode,'skill');
  assert(scenes.some(s=>s.mode==='seek'));assert(scenes.some(s=>s.mode==='quiz'));
  assert.equal(scenes.filter(x=>x.mode==='result').length,1);
  assert.equal(scenes.filter(x=>x.mode==='part').length,q.parts?.length||0);
  count+=scenes.length;
  if(number===22){
    assert.equal(guide.filter(x=>x.mode==='line').length,lines.flat().length);
    for(const [i,para] of article.paragraphs.entries()){
      const rows=guide.filter(x=>x.p===i+1&&x.mode==='line');
      assert.equal(normalize(rows.map(x=>x.en).join(' ')),normalize(para.text));
      assert.equal(rows.map(x=>x.zh).join(''),para.translation.replace(/\n/g,''));
    }
  }
  for(const s of [...scenes,...guide]){
    for(const term of s.focus||[])assert(normalize(s.en).includes(term),number+' '+s.title+' '+term+' '+s.en);
    if(s.focus)assert.equal((marked(s.en,s.focus).match(/<mark /g)||[]).length,s.focus.length,s.title);
  }
  for(const s of scenes)assert(expand(s.page).every(n=>pages.includes(n)),s.title);
  const mapped=new Set(scenes.flatMap(s=>expand(s.page)));
  assert.deepEqual(pages.filter(page=>!mapped.has(page)),[],String(number));
  report.push({number,steps:scenes.length,source:[pages[0],pages.at(-1)],parts:q.parts?.length||1});
}
for(const page of data.pages){
  const groups=blocks(page);
  total+=groups.length;
  assert.deepEqual(groups.flat(),page.richBody,'preserve original typeset order on p.'+page.number);
  const glyphs=text=>[...text].filter(c=>c.trim()).sort().join('');
  assert.equal(glyphs(groups.flat().flatMap(row=>row.runs.map(r=>r.text)).join('')),glyphs(page.body.join('')),'p.'+page.number);
}
assert.equal(data.pages.length,210);assert.equal(article.questions.length,21);
const payload=JSON.stringify(course);
const hash=createHash('sha256').update(payload).digest('hex');
const evidence=verifyEvidence({article,analysis:data,course,hash});
if(process.argv[2]==='--stage'){
  const dir=path.resolve(process.argv[3]);
  fs.mkdirSync(path.join(dir,'v1'),{recursive:true});
  fs.writeFileSync(path.join(dir,'v1',hash+'.json'),payload);
  fs.writeFileSync(path.join(dir,'_headers'),'/v1/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=31536000, immutable\n  X-Content-Type-Options: nosniff\n');
  fs.writeFileSync('reading-motion/revision.mjs',`export const revision='${hash}';\n`);
  fs.writeFileSync(path.join(dir,'../checks.json'),JSON.stringify({hash,report,kinds,total},null,2));
}else{
  assert.equal((await import('../../reading-motion/revision.mjs')).revision,hash);
}
if(process.argv[2]==='--audit')fs.writeFileSync(process.argv[3],JSON.stringify(evidence,null,2)+'\n');
console.log({hash,count,guide:course.guide.length,originalBlocks:total,kinds,evidence:evidence.summary});

// The focused Pages check for Reading runs this entry point.
if(!process.argv[2])await import('./build-nine.mjs');
