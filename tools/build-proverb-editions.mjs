// Reproducible single-source build for 30-question editions. This module
// writes neither the live answer registry nor any remote storage.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {escapeHtml} from '../proverb-curation-core.mjs';
import {studentSearchRows} from '../proverb-editions.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const svg=fs.readFileSync(path.join(root,'assets/proverb-system/absence-makes-the-heart-grow-fonder.svg'),'utf8');
const digest=text=>createHash('sha256').update(text).digest('hex');
// The original public URLs must remain usable by a tab on the 22-lesson release.
// All subsequent lesson and search JSON travels with the Proverb Worker.
const library='workers/proverb-system/materials/content/proverb-editions/';
const emblems=Object.freeze({
 'proverb-13':'⚗','proverb-14':'⚑','proverb-15':'⚖','proverb-16':'♫',
 'proverb-17':'✓','proverb-18':'◑','proverb-19':'⚖','proverb-20':'⇄',
 'proverb-21':'♢','proverb-22':'£','proverb-23':'☾','proverb-24':'⚒',
 'proverb-25':'○','proverb-26':'⚘','proverb-27':'♪','proverb-28':'✿',
 'proverb-29':'♨','proverb-30':'⚓','proverb-31':'⇒','proverb-32':'↻',
 'proverb-33':'⚘','proverb-34':'≋','proverb-35':'↺','proverb-36':'⚒',
 'proverb-37':'◴','proverb-38':'◎','proverb-39':'◒','proverb-40':'☼',
 'proverb-41':'✧','proverb-42':'虎','proverb-43':'⚙','proverb-44':'♜',
 'proverb-45':'◔','proverb-46':'?','proverb-47':'↝','proverb-48':'≋',
 'proverb-49':'☾','proverb-50':'↻','proverb-51':'☍','proverb-52':'✝',
 'proverb-53':'◑','proverb-54':'♡','proverb-55':'♦','proverb-56':'◓',
 'proverb-57':'✦','proverb-58':'☾','proverb-59':'卵','proverb-60':'↘',
 'proverb-61':'猴','proverb-62':'犬','proverb-63':'↑','proverb-64':'△',
 'proverb-65':'羊','proverb-66':'♨','proverb-67':'☁','proverb-68':'☼',
 'proverb-69':'⇄','proverb-70':'犬','proverb-71':'犬','proverb-72':'◎',
 'proverb-73':'鏡','proverb-74':'木','proverb-75':'♡','proverb-76':'❀',
 'proverb-77':'匙','proverb-78':'果','proverb-79':'猿','proverb-80':'◇',
 'proverb-81':'✧','proverb-82':'書','proverb-83':'燭','proverb-84':'衣'
});
export function illustration(lesson,symbol=emblems[lesson.id]) {
 assert(symbol&&[...symbol].length===1);
 const width=Math.min(34,Math.floor(1730/lesson.titleEn.length));
 return svg.replace('>♡<',()=> '>'+escapeHtml(symbol)+'<')
  .replace('font-size="34"', 'font-size="'+width+'"')
  .replace('>Absence Makes the Heart Grow Fonder<',()=> '>'+escapeHtml(lesson.titleEn)+'<')
  .replace('>小別勝新婚<',()=> '>'+escapeHtml(lesson.titleZh)+'<');
}
export function editions(lessons,{allowDraft=false,cardSymbols={}}={}){
 const server={},index={},files=new Map(),search=[],batch=[];
 function finishSearch(){
  if(!batch.length)return;
  const body=JSON.stringify(batch)+'\n',sha=digest(body),file=library+'search-'+sha.slice(0,16)+'.json';
  files.set(file,body);search.push({file,sha});batch.length=0;
 }
 for (const lesson of [...lessons].sort((a,b)=>Number(a.id.slice(8))-Number(b.id.slice(8)))){
  const {id,version,titleZh,titleEn,items,guide,kokoro}=lesson;
  const order=Number(id.slice(8)),scoredCount=lesson.scoredCount??50;
  assert(Number.isInteger(order)&&order>=1&&order<=9999&&id==='proverb-'+String(order).padStart(2,'0'));
  assert(!index[id]&&titleZh.trim()&&titleEn.trim(),id);
  assert.equal(scoredCount,order<=3?50:30);
  assert.equal(items.length,order<=3?60:30);
  assert.match(version,/^\d{4}-\d\d-\d\d\.\d+$/);
  assert.equal(Object.keys(guide.choices).sort().join(','),'2,3,5,6');
  for(const task of Object.values(guide.choices)){
   assert.equal(task.options.length,3);assert.equal(task.options.filter(o=>o.correct).length,1);
   assert(task.options.every(o=>o.zh&&o.en&&o.reasonZh));
  }
  const answers=[];
  const lines={model:guide.model.en,readAloud:guide.readAloud.en};
  items.forEach((q,i)=>{
   const extension=i>=scoredCount;
   const key=id+'-'+(extension?'x':'q')+String(i+1-(extension?scoredCount:0)).padStart(2,'0');
   assert.equal(q.id,key);assert.equal(q.number,i+1);assert(q.promptEn&&q.promptZh);
   assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.text)).size,4);
   assert.equal(q.options.filter(o=>o.correct===true).length,1);
   assert(q.options.every(o=>o.reasonZh&&o.text&&typeof o.correct==='boolean'));
   if(!extension)answers.push(q.options.find(o=>o.correct).text);
   lines[key]=q.promptEn;
  });
  if(!allowDraft){
   assert.deepEqual(Object.keys(kokoro||{}).sort(),Object.keys(lines).sort());
   for(const [name,text] of Object.entries(lines)){
    assert.equal(kokoro[name].text,text);
    assert.match(kokoro[name].file,/^[a-f0-9]{24}\.mp3$/);
   }
  }
  if(order>3||version!=='2026-10-28.1')server[id]={version,answers};
  if(order>12)files.set('content/proverb-editions/'+id+'.svg',illustration(lesson,cardSymbols[id]));
  const body=JSON.stringify({...lesson,items:items.map(({source,...q})=>q)})+'\n';
  const legacy=order<=22&&(order>3||version==='2026-10-28.1');
  const sha=digest(body),file=(legacy?'content/proverb-editions/':library)+id+'-'+sha.slice(0,16)+'.json';
  files.set(file,body);
  index[id]={id,order,version,titleZh,titleEn,scoredCount,visibleCount:items.length,sha,file};
  batch.push([id,sha,studentSearchRows(lesson)]);
  if(batch.length===48)finishSearch();
 }
 finishSearch();
 assert(Object.keys(index).length);
 const moduleStr=(name,data)=>'// Generated by build-proverb-editions.mjs\nexport const '+name+' = Object.freeze('+JSON.stringify(data)+');\n';
 files.set('workers/proverb-system/src/expanded-catalog.js',moduleStr('EXPANDED_EDITIONS',server));
 files.set('proverb-edition-index.mjs',moduleStr('PROVERB_EDITIONS',index)+moduleStr('PROVERB_SEARCH',search));
 return {files,server,index,search};
}
export function writeEditionFiles(files,dir,{check=false}={}){
 for(const [relative,body] of files){
  const target=path.join(dir,relative);
  if(!check){
   fs.mkdirSync(path.dirname(target),{recursive:true});
   fs.writeFileSync(target,body);
  }
  assert.equal(digest(fs.readFileSync(target)),digest(body),relative+' needs rebuilding');
 }
}
