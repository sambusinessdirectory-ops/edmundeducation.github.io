// Run from the project root. Keep these source and counterexample checks
// independent of Playwright and of the on-screen timeline.
import assert from 'node:assert/strict';
import {lineData,operations,describe} from '../ielts-chart-teaching/line-analysis.mjs?v=1';
import {lineLesson} from '../ielts-chart-teaching/line-course.mjs?v=1';

const data={},courses={};
let decisions=0,frames=0,checks=0,links=0;
for(let n=1;n<=9;n++){
 const material=await import('../ielts-chart-teaching/line-'+n+'.mjs');
 const d=data[n]=lineData(n,material);
 const course=courses[n]=lineLesson(n,material);
 const {scenes,chapters,paired}=course;
 const sources=JSON.stringify(material);
 assert(!/不是[^。]{0,150}而是/.test(sources));
 assert.equal(chapters.length,5);
 assert.equal(scenes.filter(s=>s.graphic.type==='line').length,paired.length);
 assert.equal(scenes.filter(s=>s.predict).length,paired.length);
 for(const [i,x] of d.positions.entries())assert(x>=0&&x<=100&&(!i||x>d.positions[i-1]));
 for(const row of d.series){
  const p=d.panels[row.panel];
  assert(row.values.every(v=>v>=p.min&&v<=p.max));
 }
 for(const s of scenes){
  frames++;
  const g=s.graphic;
  if(s.evidence!==undefined)links++;
  if(s.chapter>0&&s.chapter<4&&!s.part){
   decisions++;
   const group=scenes.slice(course.startOf(s.step),course.startOf(s.step)+5);
   assert.deepEqual(group.map(x=>x.graphic.phase||x.graphic.type),['predict','check','trace','proof','line']);
   assert(!g.beats.length&&s.predict);
   assert(group[1].evidence!==undefined);
   assert(group.slice(1,4).every(x=>x.graphic.beats.length>0));
  }
  for(const m of g.beats||[]){
   checks++;
   assert(m.duration>0);
   const values=m.coords.map(([r,c])=>d.series[r].values[c]);
   assert(values.every(Number.isFinite));
   if(m.op==='r')assert.deepEqual(values,values.slice().sort((a,b)=>b-a));
   if(m.op==='v')assert(values[0]<=values[1]);
   if(m.op==='a')assert.equal(values[0]+values[1],values[2]);
   if(m.op==='s')assert.equal(m.coords[0][1]+1,m.coords[1][1]);
   if(m.op==='d')assert(m.coords[0][1]<m.coords[1][1]);
   if(m.op==='recap')assert(m.parts.every(x=>x.formula.includes(x.result)));
   if('dsvx'.includes(m.op))assert.equal(m.coords[0][0],m.coords[1][0]);
   if('rgap'.includes(m.op))assert(m.coords.every(c=>c[1]===m.coords[0][1]));
  }
 }
}
const run=(n,program)=>operations(data[n],program);
const recap=(n,program)=>run(n,program).at(-1).parts.map(p=>p.result);
const signs=(n,program)=>run(n,program).map(m=>Math.sign(m.coords.reduce((v,[s,t])=>data[n].series[s].values[t]-v,0)));
assert(run(1,'r*:0-4').every(m=>m.coords[0][0]===0));
assert.deepEqual(recap(1,'d*:04'),['+2','0','−20','+38','+18']);
assert.throws(()=>run(1,'x4:04'),/Zero divisor/);
assert.deepEqual(data[2].dates.filter((_,i)=>data[2].future[i]),['2030','2040']);
assert.deepEqual(describe(data[2],run(2,'r*:4')[0]).map(r=>r.rank),[1,2,2,4]);
assert.deepEqual(recap(3,'v*:0-b'),['2.5','9','4']);
assert.equal(run(3,'d1:56')[0].formula,'−1 − (−3) = +2 百分點');
assert.deepEqual(signs(4,'g10:0-7'),[-1,1,1,1,-1,1,1,1]);
assert.throws(()=>run(5,'r03:0'),/Mixed scales/);
assert.throws(()=>run(5,'g03:5'),/Mixed scales/);
assert.equal(data[5].dates.at(-1),'2019');
assert(data[5].positions[4]>80);
assert.equal(run(6,'x2:07')[0].formula,'3.5 ÷ 1 ≈ 3.5 倍');
assert.deepEqual(recap(6,'d01:56'),['+0.25','−0.25']);
assert(run(7,'r*:0-4').every(m=>m.coords[0][0]===0));
assert.deepEqual(data[8].dates.filter((_,i)=>data[8].future[i]),['2010','2015','2020','2025','2030']);
assert.deepEqual(recap(9,'d01:07'),['+28','+29']);
for(const s of courses[9].scenes.filter(s=>s.graphic.id===1||s.graphic.parts?.includes(1))){
 assert.match(courses[9].artwork(s.graphic),/增幅排名待核實/);
}
// Counterexamples operate on local copies and never rewrite source data.
data[9].series[0].values[7]=100;
data[9].series[1].values[7]=65;
assert.deepEqual(recap(9,'d01:07'),['+30','+27']);
data[6].series[2].values[5]=3;
assert.throws(()=>run(6,'a01:5'),/Total mismatch/);
assert.throws(()=>run(1,'r*:b'),/Invalid operation/);
console.log({decisions,frames,checks,links});
