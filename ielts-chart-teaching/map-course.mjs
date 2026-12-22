import {artwork,mapEvidence,scene,word,line,read} from './pie-course.mjs?v=20';
import {chapterIntro} from './bar-chapter.mjs?v=1';
import {draw} from './bar-art.mjs?v=20';
import {figure,mapCompose,operations} from './map-art.mjs?v=20';

const sections=['Introduction','Overview','Body 1','Body 2','Essay'];
const names=['引言','概述','正文一','正文二','範文'];
const stop=frame=>({...frame,predict:true});

export function mapLesson(number,material,reference){
 const {paragraphs,scope,goals,transfer:[transfer,answer],phrases,decisions,anchors,dates,site}=material;
 const d={...material,number,reference:reference||'/assets/writing-practice/questions/ielts-task1/model-essay-'+number+'-ielts-task1-maps.webp'};
 const paired=paragraphs.flat(),chapters=[],steps=[],scenes=[],analysis=[],sources=[];
 if(paired.length!==decisions.length+1)throw Error('Missing decision for map '+number);
 function chapter(k){chapters.push([steps.length,sections[k],names[k]])}
 function add(name,frames,notes){
  const step=steps.length,chapter=chapters.length-1;
  const pages=notes?[analysis.length]:analysis.map((_,i)=>i);
  if(notes){
   const first=377+(number-1)*4;
   sources.push(first+'–'+(first+3));
   analysis.push([...notes,'','參照　·　Map '+number+'　／　Golden Manual V3.0　'+sources.at(-1)+' 頁'].join('\n'));
  }
  steps.push([name,pages,frames]);
  frames.forEach((s,part)=>scenes.push({...s,step,name,chapter,part,count:frames.length,pages}));
 }
 const graph=(phase,program='',side='*')=>({type:'map',phase,program,side,beats:program?operations(d,program,side):[]});
 const anchorNames=operations(d,anchors).map(b=>b.labels[0]).join('、');
 const inventory=Object.values(d.sites).map(pair=>pair.map(mark=>mark?.[0]||'—').join('　／　'));
 chapter(0);
 add('讀題',[
  stop(scene('比較哪個地點的哪兩個時期？',graph('observe'),'讀出地名和兩圖的時間，判斷第二幅圖描述現況、過去還是計劃。')),
  stop(scene('哪些位置可用來對照兩圖？',graph('predict'),'先看全圖，找兩處相隔較遠、位置相符的地標或邊界。')),
  scene('對準兩圖的參照點（靜態分析）',graph('reveal',anchors),'以'+anchorNames+'定位，逐區核對兩圖標籤。',0),
  scene('組合地點與時間',{type:'scopeCard',items:scope},'寫出圖示和場地，保留兩個時間標記。')
 ],[d.question,site,...scope.map(pair=>pair.join('　·　')),'圖上對照　'+dates.join('　／　'),...new Set(inventory),'橫線代表本次只讀另一幅圖。']);
 add('改寫題目',[
  ...phrases.map(([from,to,zh,how],k)=>scene(['改寫圖表動詞','寫出地點','區分兩個時間'][k],word(from,to,to,zh),how)),
  scene('把引言寫成一句',line(0,phrases[0][1]),'核對地名、比較時間和計劃狀態。')
 ],['引言的寫法',...phrases.map(([a,b,c,h])=>a+' → '+b+'\n'+c+'\n'+h),...paired[0]]);
 let i=1;
 for(let p=1;p<=3;p++){
  chapter(p);
  for(const [english,chinese] of paragraphs[p]){
   const [topic,question,criterion,scan,finding,verify,detail,accent,writing,link]=decisions[i-1];
   if(!english.includes(accent)||(link&&!english.includes(' '+link)))throw Error('Check expression '+number+'/'+i);
   const [before,after]=scan.split('/');
   const [area,how]=material.windows[i-1],side=area[0];
   const locate=graph('locate',area.slice(2),side);
   const walk=graph('trace',after||before,side),check=graph('proof',verify,side);
   const places=[...new Set([...walk.beats,...check.beats].flatMap(b=>b.labels).filter(Boolean))];
   const references=[places[0],places.at(-1)].filter((v,k,a)=>a.indexOf(v)===k);
   const title=(base,g)=>base+(new Set(g.beats.flatMap(b=>b.marks.map((m,i)=>m?i:null).filter(v=>v!==null))).size===2?'（動態分析）':'（靜態分析）');
   const start=after?graph('trace',before):null;
   const frames=[
    stop(scene(question,graph('predict'),criterion)),
    scene('定位 · '+topic+'（靜態分析）',locate,how),
    ...(start?[scene(number===4?'比較道路的延伸位置（動態分析）':'沿線讀至分岔處（動態分析）',start,material.fork[0]),
     stop(scene(material.fork[1],graph('predict'),material.fork[2]))]:[]),
    scene(title('逐項查看 · '+topic,walk),walk,finding,i),
    scene(title('核對證據 · '+topic,check),check,detail,link?[i,link]:undefined),
    scene('用 '+accent+' 寫出觀察',{...line(i,accent),places:references},writing)
   ];
   const evidence=[...(start?.beats||[]),...walk.beats,...check.beats].map(b=>b.labels.map((x,k)=>x?dates[k]+' · '+x:'').filter(Boolean).join('　／　'));
   add(topic,frames,['選材準則',question,criterion,'定位方法',how,'讀圖順序',...[...new Set(evidence)],'圖上證據',finding,detail,
    '範文原句',english,chinese,'用字與句式',writing]);
   i++;
  }
 }
 chapter(4);
 add('回看範文',[
  ...['指出場地和兩個時間',...goals].map((text,k)=>scene(names[k]+' · '+sections[k],read(k),text+'。點選英文可返回圖解。')),
  stop(scene('換一個條件，再試一次',{type:'testCard',task:transfer},'說出判斷準則，按下一步核對。')),
  scene('核對你的推論',{type:'testCard',task:transfer,answer},'解釋這個條件如何影響用字。'),
  scene('完整範文',read(0,1,2,3),'點選英文重看圖解，按「返回範文」回到剛才的位置。')
 ]);
 const linked=mapEvidence(paired.map(pair=>pair[0]),scenes);
 const ctx={paired,paragraphs,linked};
 function render(g){
  if(g.type==='map')return figure(d,g);
  const html=draw(d,g)??artwork(g,ctx);
  return g.places?html.replace('MODEL SENTENCE',g.places.join(' ／ ')):html;
 }
 return {kind:'Map',number,chapters,steps,scenes,paired,analysis,sources,chapterIntro,
  goals:['先找場地與時間',...goals,'把每項觀察連回範文'],reference:d.reference,
  startOf:step=>scenes.findIndex(s=>s.step===step),compose:mapCompose,artwork:render};
}
