import {artwork,mapEvidence,scene,word,line,read} from './pie-course.mjs?v=20';
import {chapterIntro} from './bar-chapter.mjs?v=1';
import {draw} from './bar-art.mjs?v=20';
import {lineData,operations} from './line-analysis.mjs?v=1';
import {figure,lineCompose} from './line-art.mjs?v=20';

const sections=['Introduction','Overview','Body 1','Body 2','Essay'];
const names=['引言','概述','正文一','正文二','範文'];
const caption={r:'在同一刻度排位',d:'分別量度首尾差值',t:'沿時間軸核對讀數',v:'逐線量度高低差',s:'比較相鄰兩點的變化',g:'逐期量度兩線差距',a:'將兩個分項相加',p:'量度分項佔比',x:'用起點量度倍數'};
const instructions={r:'按高度排序，相同讀數並列',d:'用較後的數值減去較早的數值',t:'按標示的日期核對高度',v:'用最高值減去最低值',s:'逐段用後一點減去前一點',g:'以上列減下列，保留正負號',a:'把兩組相加，再核對總數',p:'把分項除以總數，再乘以 100%',x:'用較後的數值除以起點'};
const stop=frame=>({...frame,predict:true});
const method=program=>[...new Set(program.split(' ').map(x=>instructions[x[0]]))].join('，再')+'。';
const scopeLabels=[
 ['活動','量度','地點','時間'],['地區','量度','實績','預測'],['金屬','量度','單位','時間'],
 ['地點','事件','量度','時間'],['對象','上圖','下圖','時間'],['地點','量度','分項','時間'],
 ['地區','量度','單位','時間'],['對象','量度','時間','資料來源'],['量度','運輸方式','單位','時間']
];
const clarifications={
 '9.1':['原句的增幅排名待核實。建議寫法','Road consistently carried the most goods, and both road and water transport rose substantially.','公路的貨運量一直最高，公路與水路的運量都大幅上升。'],
 '5.2':['末點按圖估讀，宜保留約數','Weekly housework fell from 50 hours to just over 10.','每週家務時間由 50 小時降至略多於 10 小時。'],
 '5.9':['末點略高於 10 小時','It fell further to just over 10 hours in 2019.','2019 年再降至略多於 10 小時。'],
 '9.7':['限定比較區間','From 1994 to 2002, water transport rose less than road transport.','1994 至 2002 年，水路的增幅較公路小。']
};
function editorial(number,paired,paragraphs,g,html){
 if(!['line','read'].includes(g.type))return html;
 const ids=g.type==='line'?[g.id]:g.parts.flatMap(p=>paragraphs[p].map(pair=>paired.indexOf(pair)));
 for(const i of ids){
  const note=clarifications[number+'.'+i];
  if(!note)continue;
  const [warning,en,zh]=note;
  const content=`<aside class="lg-editor"><b>核圖提示　·　${warning}</b><div lang="en">${en}</div><div class="ml-zh" lang="zh-Hant">${zh}</div></aside>`;
  if(g.type==='line')html=html.replace(/<\/div>$/,content+'</div>');
  else {
   const section=g.parts.indexOf(paragraphs.findIndex(p=>p.includes(paired[i])));
   const pieces=html.split('</section>');
   pieces[section]+=content;
   html=pieces.join('</section>');
  }
 }
 return html;
}
export function lineLesson(number,material,reference){
 const {paragraphs,labels,scope,goals,refs,transfer,answer,intro,phrases,decisions}=material;
 const d=lineData(number,material),paired=paragraphs.flat();
 d.reference=reference||'/assets/writing-practice/questions/ielts-task1/model-essay-'+number+'-ielts-task1-line-graph.webp';
 const chapters=[],steps=[],scenes=[],analysis=[],sources=[];
 if(paired.length!==decisions.length+1)throw Error('Missing line decisions '+number);
 function chapter(k){chapters.push([steps.length,sections[k],names[k]])}
 function add(name,frames,notes){
  const step=steps.length,chapter=chapters.length-1;
  const pages=notes?[analysis.length]:analysis.map((_,i)=>i);
  if(notes){
   sources.push(refs[chapter]);
   analysis.push([...notes,'','參照　·　Line Graph '+number+'　PDF '+refs[chapter]+' 頁'].join('\n'));
  }
  steps.push([name,pages,frames]);
  frames.forEach((s,part)=>scenes.push({...s,step,name,chapter,part,count:frames.length,pages}));
 }
 const graph=(phase,program)=>({type:'trace',phase,program,beats:program?operations(d,program):[]});
 const scopeItems=scope.map((x,i)=>[scopeLabels[number-1][i],x]);
 chapter(0);
 add('讀題',[
  ...intro.map(([title,note],k)=>scene(title,graph(['legend','dates','units'][k],k===1?'t*:*':''),note)),
  scene('引言要交代哪些資料？',{type:'scopeCard',items:scopeItems},d.forecast?'交代量度對象和年份，再用一個短語說明預測部分。':'把圖表類型、量度內容和時段連成一句。',0)
 ],['先界定範圍',...intro.flat(),...scope,'圖例',...d.series.map((s,i)=>s.name+' · '+labels[i])]);
 add('改寫題目',[
  ...phrases.map(([from,to,zh,how],k)=>scene(['改寫圖表動詞','精確寫出量度對象','補全比較範圍'][k],word(from,to,to,zh),how)),
  scene('把引言寫成一句',line(0,phrases[0][1]),'核對原題和改寫句，保留比較對象、量度內容和時段。')
 ],['引言的寫法',...phrases.map(([a,b,c,h])=>a+' → '+b+'\n'+c+'\n'+h),paired[0][0]]);
 let i=1;
 for(let p=1;p<=3;p++){
  chapter(p);
  for(const [english] of paragraphs[p]){
   const [topic,question,criterion,audit,trace,finding,detail,proof,accent,writing,link]=decisions[i-1];
   if(!english.includes(accent))throw Error('Missing expression in '+number+'/'+i);
   const title=(t,program)=>{
    const at=program.split(' ').map(x=>x.split(':')[1]).join('');
    return t+(new Set(at).size===1?'（靜態分析）':'（動態分析）');
   };
   const extra=clarifications[number+'.'+i]||[];
   const frames=[
    stop(scene(title(question,audit),graph('predict',''),criterion)),
    scene(title(caption[audit[0]],audit),graph('check',audit),method(audit),i),
    scene(title('回到圖上核對'+topic,trace),graph('trace',trace),finding),
    scene(title(caption[detail[0]]+' · '+topic,detail),graph('proof',detail),proof,link?[i,link]:undefined),
    scene('用 '+accent+' 寫出觀察',line(i,accent),writing)
   ];
   add(topic,frames,['選材準則',question,criterion,'核對方法',method(audit),'圖上證據',finding,proof,
    '範文原句',english,...extra,'用字與句式',writing]);
   i++;
  }
 }
 chapter(4);
 add('回看範文',[
  ...['找出圖表、對象與時間',...goals].map((text,k)=>scene(names[k]+' · '+sections[k],read(k),text+'。點選英文可返回圖解。')),
  stop(scene('換一個條件，再試一次',{type:'testCard',task:transfer},'先說出判斷準則，按下一步核對。')),
  scene('核對你的推論',{type:'testCard',task:transfer,answer},'說明哪一項條件改變了你的判斷。'),
  scene('完整範文',read(0,1,2,3),'點選英文片段重看圖解，再按「返回範文」回到同一位置。')
 ]);
 const linked=mapEvidence(paired.map(pair=>pair[0]),scenes);
 const ctx={paired,paragraphs,linked};
 return {kind:'Line',number,chapters,steps,scenes,paired,analysis,sources,chapterIntro,
  goals:['界定量度內容與時段',...goals,'把每個判斷連回範文'],
  reference:d.reference,
  startOf:step=>scenes.findIndex(s=>s.step===step),compose:lineCompose,
  artwork:g=>g.type==='trace'?figure(d,g):editorial(number,paired,paragraphs,g,draw(d,g)??artwork(g,ctx))};
}
