// Scene and topology contract. Run alongside test-ielts-process-lessons.cjs.
import assert from 'node:assert/strict';
import {operations} from '../ielts-chart-teaching/process-art.mjs';
import {processLesson} from '../ielts-chart-teaching/process-course.mjs';

const totals={lessons:0,scenes:0,decisions:0,models:0,links:0,readings:0,paths:0};
const routes=[
 'AB BC CD DE EF FG GH HI','AB BC CD DE EF FG GH HI IJ IK IL','I AB BD AC CD DE EF FG GH',
 'AB BC J+K J CD DE W WF G GH HI','AB BC CD DE EF FG GH HM','H AB BC',
 'AB BC CD DE EF FG GH','AB BC CD DE E+F FA','AB BC CD DE EF'
];
for(let number=1;number<=9;number++){
 const data=await import('../ielts-chart-teaching/process-'+number+'.mjs');
 const {size:[w,h],nodes,edges,paragraphs,decisions,phrases}=data;
 const lesson=processLesson(number,data);
 const {paired,chapters,scenes}=lesson;
 assert.equal(paragraphs.length,4);
 assert.equal(paragraphs[0].length,1);
 assert.deepEqual(chapters.map(c=>c[1]),['Introduction','Overview','Body 1','Body 2','Essay']);
 for(const [from,to] of phrases){
  assert(paired[0][0].includes(to));
  assert(data.question.toLowerCase().includes(from.toLowerCase()),number+' recheck paraphrase '+from);
 }
 for(const [x,y,a,b,en,zh] of Object.values(nodes)){
  assert(x>=0&&y>=0&&a>0&&b>0&&x+a<=w&&y+b<=h&&en&&zh);
 }
 const evidence=scenes.filter(s=>s.evidence!==undefined);
 const reads=scenes.flatMap(s=>s.graphic.beats||[]);
 const programs=scenes.map(s=>s.graphic.program).filter(Boolean);
 assert(programs.includes(routes[number-1]),'missing main route '+number);
 for(const [key,[path,en,zh]] of Object.entries(edges)){
  assert(path.startsWith('M')&&nodes[key[0]]&&nodes[key[1]]&&en&&zh);
  assert(reads.some(b=>b.code===key),'unshown route '+key);
 }
 for(const s of scenes){
  if(s.predict)assert(!s.graphic.beats?.length&&!s.graphic.answer);
  if(s.graphic.type==='line')assert(s.graphic.accents.every(x=>paired[s.graphic.id][0].includes(x)));
 }
 const links=[...lesson.artwork(scenes.at(-1).graphic).matchAll(/data-evidence="(\d+),(\d+)"/g)];
 assert.equal(links.length,evidence.length);
 for(const [,step,part] of links)assert(evidence.some(e=>e.step===+step&&e.part===+part));
 for(const [i,decision] of decisions.entries()){
  const frames=scenes.filter(s=>s.step===i+2);
  assert(frames[0].predict&&frames[0].note===decision[2]);
  assert.equal(frames[1].graphic.phase,'locate');
  assert.equal(frames.at(-3).graphic.phase,'trace');
  assert.equal(frames.at(-2).graphic.phase,'proof');
  assert.equal(frames.at(-1).graphic.id,i+1);
 }
 assert(scenes.at(-3).predict&&scenes.at(-2).graphic.answer);
 const remove=k=>{
  const copy={...edges};delete copy[k];
  assert.throws(()=>processLesson(number,{...data,edges:copy}),/Missing diagram evidence/);
 };
 if(number===2){remove('MB');assert(scenes[2].predict&&scenes[3].graphic.beats.at(-1).code==='MB')}
 if(number===3){remove('CD');assert(nodes.B[6]===nodes.C[6]&&nodes.B[6]==='2')}
 if(number===4){remove('IA');assert(!Object.keys(edges).some(k=>k[0]==='K'))}
 if(number===5)assert(programs.includes('AB IB')&&programs.some(p=>p.includes('J+G')));
 if(number===6){
  const day=scenes.findIndex(s=>s.graphic.program==='H AB BC');
  assert(scenes[day+1].predict&&scenes[day+2].graphic.program==='I CB BA');
  const [a,b]=operations({...data,number},'BC CB');
  assert(b.time>a.time);
  assert(!edges.FE&&!edges.EB);
 }
 if(number===7)assert(nodes.I[4].includes('4.5 km')&&nodes.F[6]===nodes.G[6]);
 if(number===8){remove('FA');assert(reads.some(b=>b.formula.includes('55 cm')))}
 if(number===9){
  const parts=['I','J','K','L'].map(key=>+nodes[key][4].match(/(\d+)%/)[1]);
  assert.deepEqual(parts,[15,25,50,10]);
  assert.equal(parts.reduce((s,a)=>s+a),100);
  assert(programs.some(p=>p.includes('G+I')));
 }
 totals.lessons++;totals.scenes+=scenes.length;totals.models+=paired.length;
 totals.decisions+=decisions.length;totals.links+=links.length;totals.readings+=reads.length;
 totals.paths+=reads.filter(b=>b.path).length;
}
console.log(totals);
