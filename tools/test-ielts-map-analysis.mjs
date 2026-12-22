// Data, route and evidence contracts. Browser geometry and paint are checked separately.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mapLesson} from '../ielts-chart-teaching/map-course.mjs';
import {operations} from '../ielts-chart-teaching/map-art.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const catalog=JSON.parse(read('ielts-writing-preview/task1-diagrams.json'));
const totals={scenes:0,decisions:0,models:0,links:0,readings:0};
const lessons=[];
for(let n=1;n<=10;n++){
 const id='T1-0'+(n+32),entry=catalog.find(q=>q.id===id);
 const d=await import('../ielts-chart-teaching/map-'+n+'.mjs');
 const l=mapLesson(n,d);
 lessons.push(l);
 const {scenes,paired,chapters,steps}=l;
 const source=read('essay-memory-lessons/'+entry.sourceId+'.js');
 const ref=JSON.parse(source.slice(source.indexOf(']={')+2,source.lastIndexOf('}')+1));
 assert.equal(entry.type,'Maps');
 assert.equal(entry.image,ref.questionImages[0].src);
 assert.equal(l.reference,'/'+entry.image);
 assert.equal(d.question.replace(/\s/g,''),ref.question[0].replace(/\s/g,''));
 assert.deepEqual(d.paragraphs,[0,1,2,3].map(k=>ref.sentences.filter(s=>s.paragraph===k).map(s=>[s.english,s.chinese])));
 assert.equal(d.windows.length,d.decisions.length);
 assert.deepEqual(chapters.map(c=>c[1]),['Introduction','Overview','Body 1','Body 2','Essay']);
 assert.equal(new Set(d.dates).size,2);
 for(const [x,y,w,h] of d.crops)assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=d.size[0]&&y+h<=d.size[1]);
 const anchors=operations(d,d.anchors);
 assert(anchors.length>=2&&anchors.every(b=>b.marks.every(Boolean)));
 assert.throws(()=>operations(d,'unmapped-point'),/Unmapped/);
 const readings=scenes.flatMap(s=>s.graphic.beats||[]);
 for(const b of readings){
  assert(b.duration>0&&b.marks.some(Boolean));
  b.marks.forEach((m,k)=>{
   if(m){assert(m[0].length&&/^[!~]?M/.test(m[1]));assert.deepEqual(m,d.sites[b.key][k]);}
  });
 }
 const links=[...l.artwork(scenes.at(-1).graphic).matchAll(/data-evidence="(\d+),(\d+)">([^<]+)</g)];
 assert.equal(links.map(m=>m[3]).join(' '),paired.map(p=>p[0]).join(' '));
 for(const [,step,part] of links){
  const g=steps[+step][2][+part].graphic;
  assert(['reveal','trace','proof'].includes(g.phase)&&g.beats.length);
 }
 for(const [i,r] of d.decisions.entries()){
  const frames=steps[i+2][2];
  assert(frames[0].predict&&frames[0].note===r[2]&&!frames[0].graphic.beats.length);
  assert.equal(frames[1].graphic.phase,'locate');
  if(r[3].includes('/'))assert(frames[3].predict&&!frames[3].graphic.beats.length);
  assert.equal(frames.at(-3).graphic.phase,'trace');
  assert.equal(frames.at(-2).graphic.phase,'proof');
  assert.equal(frames.at(-1).graphic.id,i+1);
  assert(paired[i+1][0].includes(r[7]));
  assert.equal(links.filter(m=>+m[1]===i+2).length,r[9]?2:1);
 }
 assert(scenes.at(-3).predict&&!scenes.at(-3).graphic.answer&&scenes.at(-2).graphic.answer===d.transfer[1]);
 if(n===5){
  const counts=readings.filter(b=>b.gates);
  assert.deepEqual([...new Set(counts.map(b=>b.gates))],[8,18]);
  assert(readings.some(b=>b.key==='totals'));
 }
 totals.scenes+=scenes.length;totals.decisions+=d.decisions.length;
 totals.models+=paired.length;totals.links+=links.length;totals.readings+=readings.length;
 console.log(id,d.site,scenes.length,'scenes',readings.length,'readings',links.length,'links');
}
// Maps 6 and 9 share the park and essay but teach different ways to organise evidence.
assert.deepEqual(lessons[5].paired,lessons[8].paired);
assert.notDeepEqual(lessons[5].goals,lessons[8].goals);
assert.deepEqual(totals,{scenes:614,decisions:92,models:102,links:180,readings:653});
console.log(totals);
