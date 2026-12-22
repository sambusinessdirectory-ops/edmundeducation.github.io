import {data as electricity} from './data.mjs';
import {reconstructions} from './reconstructions.mjs?v=20261101-5';
import {artwork,mapEvidence,scene,word,line,read} from './pie-course.mjs?v=20';
import {draw,barCompose} from './bar-art.mjs?v=20';
import {chapterIntro} from './bar-chapter.mjs?v=1';


// Retain the data source used in the workspace, including its separate electricity route.
export function chartFor(number,spec){
 const source=reconstructions['T1-00'+number];
 const panels=source?.panels;
 const series=panels?panels.map(p=>p.series[0]):source?.series;
 const values=number===5?electricity.map(row=>row.slice(1)):
  spec.labels.map((_,r)=>series.map(s=>s.values[r]));
 // The rounded 50/50 reconstruction obscures the Adelaide result. The original
 // café bar ends just below the gridline. Draw an estimate, label it in words.
 if(number===3)values[3][2]=49.5;
 if(values.length!==spec.labels.length||values.some(a=>a.length!==spec.keys.length||!a.every(Number.isFinite)))
  throw Error('Invalid bar dimensions in '+number);
 return {...spec,number,panels,values,max:panels?.[0].max||source?.max||6000,
  approximate:!!source?.approximate,horizontal:source?.orientation==='horizontal'||number===5};
}

const chapters=['Introduction','Overview','Body 1','Body 2','Essay'];
const names=['引言','概述','正文一','正文二','範文'];
const plot=(axis='',pick)=>({type:'plot',axis,pick});
const stop=s=>({...s,predict:true});
const caption=(title,mode)=>title+(mode==='D'?'（動態分析）':'（靜態分析）');
const coords=ids=>ids.split(' ').map(id=>[Number(id[0]),Number(id[1])]);
const pick=ids=>ids.split(' ').map(x=>x.split('').map(c=>c==='*'?null:[Number(c)]));
const code={
 rank:'逐行比較每組的排名',across:'逐欄比較各組的排名',range:'比較最高與最低值',
 gap:'逐行檢查差值的正負',reverse:'逐行檢查差值的正負',span:'比較首尾兩期的差值',
 steps:'逐段檢查變化方向',distance:'逐組量度兩者的距離',drop:'逐對量度相鄰名次的差距'
};
export function barLesson(number,{paragraphs,spec,intro,decisions,review,objectives}){
 const d=chartFor(number,spec);

 const goals=['界定比較對象、單位和範圍',...objectives.split('|'),'把圖上證據連回完整範文'];
 if(goals.length!==chapters.length||paragraphs.flat().length!==decisions.length+1)throw Error('Missing bar guides '+number);
 const paired=paragraphs.flat();
 const [scope,groups,units,items,phrases,advice,refs]=intro;
 const scenes=[],steps=[],nav=[],analysis=[],sources=[];
 function chapter(id){nav.push([steps.length,chapters[id],names[id]]);}
 function add(name,page,notes,frames){
  const pages=Array.isArray(page)?page:[analysis.length];
  if(notes){analysis.push(notes);sources.push(page);}
  const step=steps.length;
  steps.push([name,pages,frames]);
  frames.forEach((s,part)=>scenes.push({...s,chapter:nav.length-1,step,part,count:frames.length,pages,name}));
 }
 chapter(0);
 const scopeText=[scope,groups,units];
 const notes=['讀題與範圍',...scopeText.map(a=>a[1]),...items.map(a=>a.join('　·　'))].join('\n');
 add('讀題',refs,notes,[
  ...scopeText.map(([title,note],i)=>scene(title,plot(['','keys','rows'][i]),note)),
  scene('引言要交代哪些資料？',{type:'scopeCard',items},'先用四項資料說明圖表的範圍，再把它們連成一句英文。',0)
 ]);
 add('改寫題目',refs,['引言的寫法',...phrases.map(p=>p[3]+'　·　'+p[2]+'\n'+p[4]),paired[0][0],advice].join('\n'),[
  ...phrases.map(([from,to,zh,title,how])=>scene(title,word(from,to,to,zh),how)),
  scene('把比較範圍寫成一句',line(0,phrases[0][1]),advice)
 ]);
 let i=1;
 for(let part=1;part<4;part++){
  chapter(part);
  for(const [en] of paragraphs[part]){
   // One row per sentence: prompt, check, evidence, language and motion.
   const [pages,mode,name,question,rule,
    operation,action,selection,observation,
    cells,fact,why,
    accent,writing,detailTitle,{link,targets,guide,auditTitle},
    route]=decisions[i-1];
   if(!en.includes(accent)||!code[operation])throw Error('Check bar '+number+' sentence '+(i+1));
   // rc = zero-based row/column. * matches all. Commas advance the
   // scan, spaces group marks. Audit cues address the working table.
   const [scan,...beats]=route.split('|');
   const label=t=>caption(t,mode);
   const points=coords(cells);
   if(points.some(([r,c])=>d.values[r]?.[c]===undefined))throw Error('Missing bar operand '+number+' '+cells);
   const detail={type:'detail',cells:points,fact};
   const [first,second]=targets||['plot','detail'];
   const evidence=view=>view===first?i:link&&view===second?[i,link]:undefined;
   const explanation=['選材準則',rule,'核對方法',action,'圖上證據',observation,fact,why,'範文',en,'用字與句式',writing].join('\n');
   add(name,pages,explanation,[
    stop(scene(label(question),{...plot(),scan,index:i},rule)),
    scene(label(auditTitle||code[operation]),{type:'audit',mode:operation,beats:beats.map(b=>b.split('/')),index:i},action,evidence('audit')),
    scene(label('回到圖上核對'+name),{...plot('',pick(selection)),guide},observation,evidence('plot')),
    scene(label(detailTitle),detail,why,evidence('detail')),
    scene('用 '+accent+' 寫出觀察',line(i,accent),writing)
   ]);
   i++;
  }
 }
 chapter(4);
 const [summaries,task,answer]=review;
 add('回看範文',analysis.map((_,j)=>j),null,[
  ...summaries.map((note,j)=>scene(names[j]+' · '+chapters[j],read(j),note+' 點選英文可重看圖解。')),
  stop(scene('換一個條件，再試一次',{type:'testCard',task},'先說出篩選準則和判斷，再按下一步核對。')),
  scene('核對你的推論',{type:'testCard',task,answer},'回到原圖，指出哪一個數字或條件改變了你的寫法。'),
  scene('Band 9 完整範文',read(0,1,2,3),'點選英文片段重看圖解。按「返回範文」回到剛才的位置。')
 ]);
 const linked=mapEvidence(paired.map(pair=>pair[0]),scenes);
 const ctx={paired,paragraphs,linked};
 return {kind:'Bar',goals,chapterIntro,number,chapters:nav,scenes,steps,paired,analysis,sources,compose:barCompose,
  artwork:g=>draw(d,g)??artwork(g,ctx),startOf:step=>scenes.findIndex(s=>s.step===step)};
}
