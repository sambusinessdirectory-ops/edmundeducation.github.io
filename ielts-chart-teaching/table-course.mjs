import {artwork,mapEvidence,scene,word,line,read} from './pie-course.mjs?v=20';
import {chapterIntro} from './bar-chapter.mjs?v=1';
import {draw} from './bar-art.mjs?v=20';
import {compile,matrix} from './table-data.mjs?v=1';
import {tableCompose,figure} from './table-art.mjs?v=20';

const sections=['Introduction','Overview','Body 1','Body 2','Essay'];
const names=['引言','概述','正文一','正文二','範文'];
const stop=s=>({...s,predict:true});
const modes={s:'（靜態分析）',d:'（動態分析）'};
const list=beats=>beats.map(b=>[b.title,b.action,'（'+b.scale+'）',...b.entries.map(e=>
 e.label+'　'+(e.calc?e.calc+' → ':'')+e.result+(e.rank?'　第 '+e.rank+' 位':''))].join('\n')).join('\n');
export function tableLesson(number,material,source,reference){
 const {paragraphs,scope,phrases,goals,decisions,transfer,check,question,editorial}=material;
 const data=matrix(number,source);
 const paired=paragraphs.flat(),chapters=[],steps=[],scenes=[],analysis=[],sources=[];
 if(paired.length!==decisions.length+1||paragraphs[0].length!==1)throw Error('Check table sentences '+number);
 function chapter(k){chapters.push([steps.length,sections[k],names[k]])}
 function add(name,frames,notes){
  const step=steps.length,chapter=chapters.length-1;
  const pages=notes?[analysis.length]:analysis.map((_,i)=>i);
  if(notes){
   sources.push(349+number);
   analysis.push([...notes,'','Table '+number+'　·　Golden Manual V3.0　'+(349+number)+' 頁'].join('\n'));
  }
  steps.push([name,pages,frames]);
  frames.forEach((s,part)=>scenes.push({...s,step,name,chapter,part,count:frames.length,pages}));
 }
 const table=(phase,program='')=>({type:'table',phase,beats:program?compile(data,program):[]});
 chapter(0);
 add('讀題',[
  stop(scene('表格比較哪些資料？',table('observe'),scope[0])),
  scene('沿表頭確認單位和範圍',table('headers'),scope[1],0),
  scene('把比較對象連回題目',{type:'scopeCard',items:scope[2]},scope[3])
 ],[question,...scope.slice(0,2),...scope[2].map(a=>a.join('　·　')),scope[3],check]);
 add('改寫題目',[
  ...phrases.map(([from,to,zh,how],k)=>scene(['改寫圖表動詞','交代比較對象','補上範圍或單位'][k],word(from,to,to,zh),how)),
  scene('組合引言',line(0,phrases[0][1]),scope[3])
 ],['改寫方法',...phrases.map(([a,b,c,h])=>a+' → '+b+'\n'+c+'\n'+h),paired[0][0]]);
 let i=1;
 for(let p=1;p<=3;p++){
  chapter(p);
  for(const [en] of paragraphs[p]){
   const [mode,topic,prompt,rule,method,operation,finding,verify,second,why,accent,gloss,writing,link]=decisions[i-1];
   if(!en.includes(accent)||!modes[mode[0]]||!modes[mode.at(-1)]||!writing)throw Error('Check table '+number+'/'+i+' '+accent);
   const sweep=table('trace',operation),proof=table('proof',second);
   const marked=(s,k)=>s+modes[k];
   const frames=[
    stop(scene(marked(prompt,mode[0]),table('predict'),rule)),
    scene(marked(method,mode[0]),sweep,finding,i),
    scene(marked(verify,mode.at(-1)),proof,why,link?[i,link]:undefined),
    scene('從數據選用字',word(why,accent,accent,gloss),writing),
    scene('把觀察寫成一句',line(i,accent),writing)
   ];
   add(topic,frames,['選材準則',prompt,rule,method,list(sweep.beats),finding,verify,list(proof.beats),why,
    '範文原句',en,'用字與句式',accent+'　·　'+gloss,writing,...(editorial?.[i]?[editorial[i]]:[])]);
   i++;
  }
 }
 chapter(4);
 add('回看範文',[
  ...['交代資料範圍',...goals].map((text,k)=>scene(names[k]+' · '+sections[k],read(k),text+'。點選英文重看證據。')),
  stop(scene('換一項條件，再試一次',{type:'testCard',task:transfer[0]},'先說出比較方法，再按下一步核對。')),
  scene('核對推論',{type:'testCard',task:transfer[0],answer:transfer[1]},transfer[2]),
  scene('完整範文',read(0,1,2,3),'點選英文片段重看圖解。按「返回範文」回到原句。')
 ]);
 const linked=mapEvidence(paired.map(pair=>pair[0]),scenes);
 return {kind:'Table',number,chapters,steps,scenes,paired,analysis,sources,chapterIntro,reference,
  goals:['讀清表頭與單位',...goals,'從範文找回每項證據'],startOf:step=>scenes.findIndex(s=>s.step===step),
  compose:tableCompose,artwork:g=>g.type==='table'?figure(data,g):draw(data,g)??artwork(g,{paragraphs,paired,linked})};
}
