import {artwork,mapEvidence,scene,word,line,read} from './pie-course.mjs?v=20';
import {chapterIntro} from './bar-chapter.mjs?v=1';
import {draw} from './bar-art.mjs?v=20';
import {figure,processCompose,operations} from './process-art.mjs?v=20';

const sections=['Introduction','Overview','Body 1','Body 2','Essay'];
const names=['引言','概述','正文一','正文二','範文'];
const stop=frame=>({...frame,predict:true});

// The source stays unmarked until the learner has a criterion. A program
// lists readings, never elapsed process time or an inferred physical path.
export function processLesson(number,material,reference){
 const {paragraphs,scope,goals,transfer:[transfer,answer],intro,phrases,decisions}=material;
 const d={...material,number,reference:reference||'/assets/writing-practice/questions/ielts-task1/model-essay-'+number+'-ielts-task1-process-diagram.webp'};
 const paired=paragraphs.flat(),chapters=[],steps=[],scenes=[],analysis=[],sources=[];
 if(paired.length!==decisions.length+1)throw Error('Missing decision for process '+number);
 function chapter(k){chapters.push([steps.length,sections[k],names[k]])}
 function add(name,frames,notes){
  const step=steps.length,chapter=chapters.length-1;
  const pages=notes?[analysis.length]:analysis.map((_,i)=>i);
  if(notes){
   const first=426+(number-1)*4;
   sources.push(first+'–'+(first+3));
   analysis.push([...notes,'','參照　·　Process Diagram '+number+'　／　Golden Manual V3.0　'+sources.at(-1)+' 頁'].join('\n'));
  }
  steps.push([name,pages,frames]);
  frames.forEach((s,part)=>scenes.push({...s,step,name,chapter,part,count:frames.length,pages}));
 }
 const graph=(phase,program='')=>({type:'process',phase,program,beats:program?operations(d,program):[]});
 const [ask,rule,scan,reveal,scopeNote]=intro;
 chapter(0);
 add('讀題',[
  stop(scene(ask,graph('observe'),rule)),
  ...(number===2?[
   scene('先追到交通工具',graph('reveal','B I IJ IK IL'),'三種交通工具並列，箭嘴從乙醇分別指向它們。'),
   stop(scene('外圈的箭嘴運送甚麼？',graph('predict'),'先找交通工具旁的物質名稱，再沿曲線讀出另一端的標籤。'))
  ]:[]),
  scene(reveal,graph('reveal',scan),scopeNote,0),
  scene('用四項資料界定引言範圍',{type:'scopeCard',items:scope},'先寫圖示主題，再補上界定範圍的資料。')
 ],[d.question,ask,rule,scopeNote,...scope.map(pair=>pair.join('　·　'))]);
 add('改寫題目',[
  ...phrases.map(([from,to,zh,how],k)=>scene(['改寫圖表動詞','寫出流程主題','補全引言範圍'][k],word(from,to,to,zh),how)),
  scene('把引言寫成一句',line(0,phrases[0][1]),'對照原題與圖示，核對主題、動作和範圍。')
 ],['引言的寫法',...phrases.map(([a,b,c,h])=>a+' → '+b+'\n'+c+'\n'+h),paired[0][0]]);
 let i=1;
 for(let p=1;p<=3;p++){
  chapter(p);
  for(const [english] of paragraphs[p]){
   const [topic,question,criterion,locate,trace,finding,proof,detail,accent,writing,link]=decisions[i-1];
   if(!english.includes(accent)||(link&&!english.includes(' '+link)))throw Error('Check expression '+number+'/'+i);
   const walk=graph('trace',trace),check=graph('proof',proof);
   const title=(base,g)=>base+(g.beats.some(b=>b.path)?'（動態分析）':'（靜態分析）');
   // Keep the day run and the night run on opposite sides of a real
   // learner stop. Only the water returns, never the power line.
   const changeover=number===6&&i===1;
   const frames=[
    stop(scene(question,graph('predict'),criterion)),
    scene('在原圖定位 · '+topic,graph('locate',locate),criterion,i),
    ...(changeover?[
     scene('日間 · 水流到哪裏？（動態分析）',graph('trace','H AB BC'),'進水口開啟，水由高位水庫經渦輪機流入低位水庫。'),
     stop(scene('換到夜間，哪一條線會逆轉？',graph('predict'),'固定兩個水庫的位置。先讀 Night 旁的箭嘴，再核對輸電線的方向。'))
    ]:[]),
    scene(title(walk.beats.some(b=>b.path)?'沿圖追蹤 · '+topic:'對照標示 · '+topic,walk),walk,finding),
    scene(title('核對證據 · '+topic,check),check,detail,link?[i,link]:undefined),
    scene('用 '+accent+' 寫出觀察',line(i,accent),writing)
   ];
   const evidence=[...walk.beats,...check.beats].map(b=>b.en+'　'+b.zh);
   add(topic,frames,['選材準則',question,criterion,'讀圖順序',...[...new Set(evidence)],'圖上證據',finding,detail,
    '範文原句',english,'用字與句式',writing]);
   i++;
  }
 }
 chapter(4);
 add('回看範文',[
  ...['指出流程主題和範圍',...goals].map((text,k)=>scene(names[k]+' · '+sections[k],read(k),text+'。點選英文可返回圖解。')),
  stop(scene('換一個條件，再試一次',{type:'testCard',task:transfer},'先說出判斷準則，按下一步核對。')),
  scene('核對你的推論',{type:'testCard',task:transfer,answer},'說明哪一項條件改變了你的判斷。'),
  scene('完整範文',read(0,1,2,3),'點選英文片段重看圖解，再按「返回範文」回到同一位置。')
 ]);
 const linked=mapEvidence(paired.map(pair=>pair[0]),scenes);
 const ctx={paired,paragraphs,linked};
 return {kind:'Process',number,chapters,steps,scenes,paired,analysis,sources,chapterIntro,
  goals:['界定圖示主題與範圍',...goals,'把每個判斷連回範文'],reference:d.reference,
  startOf:step=>scenes.findIndex(s=>s.step===step),compose:processCompose,
  artwork:g=>g.type==='process'?figure(d,g):draw(d,g)??artwork(g,ctx)};
}
