// Independent column transcription from the 11 question images (including
// the corrected overnight-stays SVG). Compare by the printed row identity.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tableLesson} from '../ielts-chart-teaching/table-course.mjs';
import {matrix,compile} from '../ielts-chart-teaching/table-data.mjs';
import {reconstructions} from '../ielts-chart-teaching/reconstructions.mjs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const question=JSON.parse(read('ielts-writing-preview/task1-diagrams.json'));
const figures=[
 ['全市人口|曼哈頓人數|曼哈頓佔比|其餘四區人數|其餘四區佔比',[79216,60515,76,18701,24],[3437202,1850093,54,1587109,46],[8009185,1538096,19,6471089,81]],
 ['UK|Switzerland|Denmark|Belgium|Sweden',[1.5,3,1.8,1,.8],[20,6,2,1.7,1],[15,1,.6,1.8,2],[47,5.5,4,1,.9]],
 ['London|Paris|Tokyo|Washington DC|Kyoto|Los Angeles',[1863,1890,1904,1921,1980,2001],[1100,594,149,114,11,14],[548,850,1434,70,11,90]],
 ['2016|2017|2018|2019|2020|2021|2022',[366.4,375.6,390.3,405.7,270.3,279.23,382.62],[80.8,83.9,87.7,89.9,32,31.01,68.09]],
 ['Nokia|Motorola|Samsung|Sony Ericsson|L.G|BenQ Mobile|Others|Total',[32.5,17.7,12.7,6.3,6.7,4.9,19.2,100],[35,21.1,11.8,7.4,6.3,2.4,16.2,100]],
 ['Economics|Law|Commerce',[55,72,95],[95,67,95],[92,79,93],[59,70,81],[62,80,85]],
 ['France|US|Spain|UK|Italy|Turkey|China|Germany|Hong Kong',[76,66,55,55,44,33,22,11,10],[76,67,56,57,45,45,34,23,9],[0,1.5,1.8,3.6,2.3,33,55,109,-11]],
 ['Managers|Executives|CEOs',[16.39,4.58,1.98],[9,1.98,1.21],[16.04,12.82,6.58],[33.14,19.9,20.6]],
 ['Cambodia|Poland|Egypt|Mexico',[1445,19,501,57],[18,865,1095,275],[103,0,578,1083]],
 ['Specialist schools|Grammar schools|Voluntary-controlled schools|Community schools',[12,24,52,12],[11,19,38,32],[10,12,20,58]],
 ['Tanzania|Uganda|Pakistan|UK|US',[6.4,4.1,1.76,1.3,.85],[5.7,3.2,1.1,.013,.006]]
];
const corrected={'1/7':'下降至 1,538,096 人。','8/7':'僅佔 1.98%。','10/9':'降至 10%。'};
const stats={lessons:0,values:0,models:0,scenes:0,links:0,decisions:0,passes:0,entries:0};
const all=[];
for(let n=1;n<=11;n++){
 const id='T1-0'+(42+n),q=question.find(row=>row.id===id);
 const source=read('essay-memory-lessons/'+q.sourceId+'.js');
 const ref=JSON.parse(source.slice(source.indexOf(']={')+2,source.lastIndexOf('}')+1));
 assert.equal(q.type,'Tables');assert.equal(q.image,ref.questionImages[0].src);
 const metadata=await import('../ielts-chart-teaching/table-'+n+'.mjs');
 const d=matrix(n,reconstructions[id]),l=tableLesson(n,metadata,reconstructions[id],'/'+q.image);
 all.push(d);
 const [rows,...columns]=figures[n-1];
 assert.equal(Object.keys(d.cells).length,columns.flat().length);
 columns.forEach((col,j)=>col.forEach((val,i)=>{
  const short='ABCDE'[j]+(i+1),c=d.cells[short];
  const names=n===2&&j>1?'Switzerland|UK|Belgium|Sweden|Denmark':rows;
  assert.equal(c.label,names.split('|')[i],id+' '+short);
  assert.equal(c.num,val,id+' '+short);
  assert.equal(+c.text.replace(/[%,]/g,'').replace('−','-'),val);
  stats.values++;
 }));
 stats.lessons++;
 assert.deepEqual(l.chapters.map(c=>c[1]),['Introduction','Overview','Body 1','Body 2','Essay']);
 const {paired,scenes,steps}=l;
 const text=ref.sentences.map(({english,chinese,paragraph},i)=>{
  const adjustment=corrected[n+'/'+i];
  if(adjustment)chinese=chinese.replace(/(下降至|僅佔|降至)。$/,adjustment);
  assert(metadata.paragraphs[paragraph].includes(paired[i]));
  return [english,chinese];
 });
 assert.deepEqual(paired,text,id);
 assert.deepEqual(scenes.filter(s=>s.graphic.type==='line').map(s=>s.graphic.id),text.map((_,k)=>k));
 for(const parts of metadata.phrases)assert(text[0][0].includes(parts[1]),parts[1]);
 assert(!/不是[^。！？]{0,120}而是/.test(JSON.stringify(metadata)));
 const html=l.artwork(scenes.at(-1).graphic);
 const links=[...html.matchAll(/data-evidence="(\d+),(\d+)">([^<]+)</g)];
 assert.equal(links.map(m=>m[3]).join(' '),text.map(x=>x[0]).join(' '));
 for(const [,step,part] of links)assert(['headers','trace','proof'].includes(steps[step][2][part].graphic.phase));
 for(const [i,decision] of metadata.decisions.entries()){
  const frames=steps[2+i][2],start=frames[0];
  assert(start.predict&&start.graphic.phase==='predict'&&!start.graphic.beats.length);
  assert.equal(start.note,decision[3]);
  assert(!l.artwork(start.graphic).includes('data-hit'));
  assert.equal(frames.at(-1).graphic.id,i+1);
  assert.equal(frames[3].graphic.words,decision[10]);
  assert(text[i+1][0].includes(decision[10]));
  assert(frames[1].graphic.beats.length&&frames[2].graphic.beats.length);
  stats.decisions++;
 }
 for(const s of scenes){
  const g=s.graphic;assert(s.note&&s.title&&l.artwork(g));
  if(g.type==='line')assert.equal(l.artwork(g).match(/<p lang="en">(.+?)<\/p>/s)[1].replace(/<[^>]*>/g,''),text[g.id][0]);
  for(const b of g.beats||[]){
   stats.passes++;
   for(const item of b.entries){
    ++stats.entries;
    const operands=item.keys.map(k=>d.cells[k]);
    assert(operands.length&&operands.every(c=>c.unit===operands[0].unit));
    const values=operands.map(c=>c.num),[x,y]=values;
    const expected={diff:y-x,path:y-x,gain:y-x,sum:x+y,ratio:x/y,rate:(y/x-1)*100,share:x/y*100,
     range:Math.max(...values)-Math.min(...values),total:values.reduce((s,v)=>s+v,0),above:x-Number(b.expr.split(' ')[2])}[b.op]??x;
    assert(Math.abs(expected-item.number)<1e-7);
    if(b.op==='match')assert.equal(operands[0].label,operands[1].label);
    if(b.sorted){
     const stronger=b.entries.filter(e=>b.op==='low'?e.number<item.number:e.number>item.number);
     assert.equal(item.rank,stronger.length+1);
     assert.equal(b.winners.includes(item.keys[0]),!stronger.length);
    }
   }
  }
 }
 stats.links+=links.length;stats.models+=paired.length;stats.scenes+=scenes.length;
}
const run=(n,expr)=>compile(all[n-1],expr)[0];
const values=(n,expr)=>run(n,expr).entries.map(e=>e.number);
assert.deepEqual(values(1,'sum ABC2 ABC4'),values(1,'read ABC1'));
assert.deepEqual(values(1,'sum ABC3 ABC5'),[100,100,100]);
assert.deepEqual(run(2,'match A* C*').entries.map(e=>e.keys[1]),['C2','C1','C5','C3','C4']);
assert.deepEqual(run(3,'rank C*').winners,['C3']);
assert.deepEqual(values(4,'diff B4 B7'),[-21.81]);
assert.deepEqual(values(5,'gain A123456 B123456'),[2.5,3.4,-.9,1.1,-.4,-2.5]);
assert.deepEqual(run(6,'rank B*').winners,['B1','B3']);
assert.deepEqual(values(7,'diff A678 B678'),[12,12,12]);
assert.deepEqual(values(7,'read C69'),[33,-11]);
assert.deepEqual(values(8,'diff ABCD2 ABCD3'),[-2.6,-.77,-6.24,.7]);
assert.throws(()=>run(9,'ratio C4 C2'),/Zero base/);
assert.deepEqual(run(10,'low A*').winners,['A1','A4']);
assert.deepEqual(values(11,'ratio B1 B5'),[950]);
assert.throws(()=>run(11,'diff A1 B1'),/Incompatible/);
assert.throws(()=>run(11,'rank A9'),/Missing/);
const altered=structuredClone(all[5]);altered.cells.B3.num=94;
assert.deepEqual(compile(altered,'rank B*')[0].winners,['B1']);
console.log(stats);
