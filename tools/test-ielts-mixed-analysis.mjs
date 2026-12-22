import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reconstructions} from '../ielts-chart-teaching/reconstructions.mjs';
import {matrix,compile} from '../ielts-chart-teaching/mixed-data.mjs';
import {mixedLesson} from '../ielts-chart-teaching/mixed-course.mjs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const questions=JSON.parse(read('ielts-writing-preview/task1-diagrams.json'));
// Bar readings use the same rounding as the source essays. Rates are
// printed independently and must never be inferred from the bar readings.
const exportsByYear=[[61,58,43,31,26],[63,62,41,31,31],[3,8.5,-5.18,.81,15.24]];
const museum=[[74000,92000],[15,30,40,10,5],[35,40,15,5,5]];
const values=[
 [[22,15,51,12],[38,6,1,2,38,13,2],[15600,18900,19000,20600,21000,20700,19500,20700,21300,21500]],
 [[48,24,10,18],[600,450,300],[300,420,520]],
 [[175.5,91.2,38,304.7],[177.8,102.3,38.5,318.6],[75,8,17],[69,14,17]],
 exportsByYear,exportsByYear,museum,museum
];
const stats={lessons:0,figures:0,values:0,pairs:0,links:0,scenes:0,decisions:0,passes:0};
const courses=[];
for(let n=1;n<=7;n++){
 const id='T1-0'+(53+n),q=questions.find(r=>r.id===id);
 const raw=reconstructions[id],data=matrix(n,raw);
 const memory=read('essay-memory-lessons/'+q.sourceId+'.js');
 const ref=JSON.parse(memory.slice(memory.indexOf(']={')+2,memory.lastIndexOf('}')+1));
 assert.equal(q.type,'Mixed Charts');
 assert.equal(q.image,ref.questionImages[0].src);
 assert.equal(Object.keys(data.cells).length,values[n-1].flat().length);
 values[n-1].forEach((series,j)=>series.forEach((value,i)=>{
  const c=data.cells['abcd'[j]+(i+1)];
  assert.equal(Number(c.text.replace(/[%,]/g,'').replace('−','-')),value,id+' '+c.id);
  assert.equal(c.value,value);
  stats.values++;
 }));
 const material=await import('../ielts-chart-teaching/mixed-'+n+'.mjs');
 const course=mixedLesson(n,material,raw,'/'+q.image);
 const {chapters,paired,steps,scenes}=course;
 courses.push({data,material,scenes});
 assert.deepEqual(chapters.map(c=>c[1]),['Introduction','Overview','Body 1','Body 2','Essay']);
 assert.equal(steps[0][2][0].graphic.phase,'observe');
 assert.equal(steps[0][2][0].predict,true);
 assert.equal(steps[1][2].length,4);
 assert.deepEqual(paired,ref.sentences.map(({paragraph,english,chinese},i)=>{
  if(n===4&&i===5)chinese=chinese.replace('跌幅為。','跌幅為 5.18%。');
  assert(material.paragraphs[paragraph].includes(paired[i]));
  return [english,chinese];
 }));
 assert(!/不是[^。]*而是/.test(JSON.stringify(material)));
 assert.deepEqual(scenes.filter(s=>s.graphic.type==='line').map(s=>s.graphic.id),paired.map((_,i)=>i));
 for(const s of scenes)assert(course.artwork(s.graphic).length>0);
 const essay=course.artwork(scenes.at(-1).graphic);
 const links=[...essay.matchAll(/data-evidence="(\d+),(\d+)">([^<]+)</g)];
 assert.equal(links.map(m=>m[3]).join(' '),paired.map(p=>p[0]).join(' '));
 for(const [,step,part] of links)assert(['headers','trace','proof'].includes(steps[step][2][part].graphic.phase));
 for(const [j,row] of material.decisions.entries()){
  const frames=steps[j+2][2],first=frames[0];
  assert.equal(frames.length,5);
  assert(first.predict&&first.graphic.phase==='predict'&&!first.graphic.beats.length);
  assert(!course.artwork(first.graphic).includes('data-state='));
  assert.equal(frames[3].graphic.words,row[10]);
  assert.equal(frames[4].graphic.id,j+1);
  for(const f of frames.slice(1,3)){
   assert.match(f.title,/（[動靜]態分析）$/);
   assert(f.graphic.beats.length);
   for(const beat of f.graphic.beats){
    assert(beat.ids.length&&beat.ids.every(id=>data.cells[id]));
    assert(beat.result&&beat.formula);
    assert(!/NaN|undefined|Infinity/.test(JSON.stringify(beat)));
    stats.passes++;
   }
  }
  stats.decisions++;
 }
 stats.lessons++;stats.figures+=raw.panels.length;stats.links+=links.length;
 stats.scenes+=scenes.length;stats.pairs+=paired.length;
}
const run=(n,op)=>compile(courses[n-1].data,op)[0];
assert.deepEqual(run(1,'rank b*').focus,['b1','b5']);
assert.equal(run(1,'sum b1 b5').number,76);
assert.equal(run(2,'above a1 50').number,-2);
assert.equal(run(3,'cost a4 c3').result,'約 51.8 百萬英鎊');
assert.equal(run(3,'cost b4 d3').result,'約 54.2 百萬英鎊');
assert.throws(()=>run(3,'cost b4 c3'));
assert.throws(()=>run(1,'sum a1 b1'));
assert.throws(()=>run(2,'diff b1 a1'));
assert.throws(()=>run(4,'join a1 b2 c1'));
assert.equal(run(4,'count c*').number,4);
assert.deepEqual(run(4,'low c*').focus,['c3']);
assert.deepEqual(run(5,'rank c*').focus,['c5']);
assert.deepEqual(run(5,'rank b*').focus,['b1']);
assert.equal(run(6,'diff a2 a1').number,18000);
assert.equal(run(6,'sum c1 c2').number,75);
assert.equal(run(7,'balance b1 b2 b3 b4').number,-5);
assert.equal(run(7,'balance c1 c2 c3 c4').number,55);
for(const [i,j] of [[3,4],[5,6]]){
 assert.notDeepEqual(courses[i].material.decisions,courses[j].material.decisions);
 assert.notDeepEqual(courses[i].material.transfer,courses[j].material.transfer);
}
assert.equal(stats.scenes,408);
assert.equal(stats.links,117);
console.log(JSON.stringify(stats));
