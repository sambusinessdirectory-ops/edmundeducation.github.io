// Authoring primitives. A cell is [panel, category] in the chart catalogue.
// Wording and page numbers are local to each booklet. All geometry comes from the chart.
import {ring,kinetic} from './motion-art.mjs?v=20';
import {guideArt} from './pie-guide.mjs?v=1';

export const scene=(title,graphic,note,evidence)=>({title,graphic,note,evidence});
export const look=(title,...rest)=>scene(title+'（靜態分析）',...rest);
export const trend=(title,...rest)=>scene(title+'（動態分析）',...rest);
export const pies=(ids,focus=null,move=false)=>({type:'wheels',ids,focus,move});
export const word=(before,words,accent,zh)=>({type:'type',before,words,accent,zh});
export const phrase=(id,category,words,accent,zh)=>({type:'phrase',id,category,words,accent,zh,cue:1080});
export const line=(id,...accents)=>({type:'line',id,accents});
export const read=(...parts)=>({type:'read',parts});
export const bars=(cells,mode='list',words,zh)=>({type:'bars',cells,mode,words,zh,cue:Math.max(1450,800+cells.length*155)});
export const sum=(id,indices,words,zh)=>({type:'sum',id,indices,words,zh,cue:1620});
export const complement=id=>({type:'complement',id});
export const series=(indices,words,zh)=>({type:'series',indices,words,zh,cue:1650});
export const across=(ids,category)=>ids.map(id=>[id,category]);
export const within=(id,...indices)=>indices.map(index=>[id,index]);
const names=['Introduction','Overview','Body 1','Body 2','Essay'];
const list=value=>Array.isArray(value)?value:[value];
const key=(i,label)=>`<span class="ml-age age${i}">${label}</span>`;
const keyword=({words,accent=words,zh})=>words?`<div class="ml-keyword" lang="en">${kinetic(words,accent,zh)}</div>`:'';
const gloss=text=>`<div class="ml-zh" lang="zh-Hant">${text}</div>`;

// Match the exact beginning of each clickable clause. The essay remains a single source.
export function mapEvidence(essay,scenes){
 const links=essay.map(()=>[]);
 for(const {step,part,evidence} of scenes){
  if(evidence===undefined)continue;
  const [id,prefix]=list(evidence);
  const pos=prefix?essay[id].indexOf(prefix):0;
  if(pos<0||links[id].some(l=>l.pos===pos))throw Error('Check excerpt '+id+' '+prefix);
  links[id].push({pos,address:step+','+part});
 }
 return links.map((targets,id)=>{
  targets.sort((a,b)=>a.pos-b.pos);
  if(targets[0]?.pos!==0)throw Error('Missing sentence link '+id);
  return targets.map(({pos,address},i)=>{
   const text=essay[id].slice(pos,targets[i+1]?.pos).trim();
   return `<button data-evidence="${address}">${text}</button>`;
  }).join(' ');
 });
}

function model(text,accents){
 // Guard the marked span while grouping the rest into readable clauses.
 for(const accent of accents)text=text.replace(accent,'<mark>'+accent.replaceAll(' ','\u00a0')+'</mark>');
 return text.split(/(?<=[,:;]) | (?=while |whereas |although |with |and |but |in 19|in 20|at \d|before |followed |representing |accounting |according |rising |reducing |making |producing )/)
  .map(piece=>`<span class="ml-chunk">${piece.replaceAll('\u00a0',' ')}</span>`).join(' ');
}

function tracks(g,ctx){
 const {panels,keys,titles}=ctx;
 const rows=g.cells.map(([p,c])=>({p,c,value:panels[p].values[c]}));
 const [a,b]=rows.map(r=>r.value);
 const pair=rows.length===2;
 const delta=b-a;
 const benchmark=g.mode==='double'?a*2:a;
 const gap=pair&&['gap','change','double','half'].includes(g.mode);
 let result='';
 if(g.mode==='gap')result=delta?`相差 <strong>${Math.abs(delta)}</strong> 個百分點`:`兩者同佔 <strong>${a}%</strong>`;
 if(g.mode==='change')result=delta?`${delta>0?'上升':'下降'} <strong>${Math.abs(delta)}</strong> 個百分點`:`維持在 <strong>${a}%</strong>`;
 if(g.mode==='double')result=`${a}% × 2 = <strong>${a*2}%</strong>${a*2!==b?'　相差 '+Math.abs(a*2-b)+' 個百分點':''}`;
 if(g.mode==='half')result=`${a}% ÷ 2 = <strong>${b}%</strong>`;
 const bracket=gap?`<div class="ml-bracket" style="left:${Math.min(benchmark,b)}%;width:${Math.abs(benchmark-b)}%"></div>`:'';
 return `<div class="ml-comparison ml-list ${pair?'is-pair':''}" data-rows="${rows.length}">
 <div class="ml-bars">${rows.map(({p,c,value},i)=>`<div class="ml-bar age${c}">
 <div><strong>${titles[p]}</strong> ${key(c,keys[c])}<b data-key="${p}-${c}">${value}%</b></div>
 <div class="ml-track"><i style="width:${value}%"></i>${!i&&g.mode==='double'?`<span class="ml-multiple" style="left:${a}%;width:${a}%"></span>`:''}</div></div>`).join('')}${bracket}</div>
 ${result?`<div class="ml-difference">${result}</div>`:''}${keyword(g)}</div>`;
}

// Separate scales for separate questions. Every series has a labelled zero and a common maximum.
// The straight segments connect observations only. The source gives no intervening values.
function history(g,{keys,panels,titles}){
 const lines=g.indices.map(c=>panels.map(p=>p.values[c]));
 const ceiling=Math.max(10,Math.ceil(Math.max(...lines.flat())/10)*10);
 const x=i=>60+240*i, y=v=>225-170*v/ceiling;
 const label=lines.map((values,i)=>keys[g.indices[i]]+' '+values.map((v,j)=>titles[j]+' '+v+'%').join('，')).join('；');
 return `<div class="ml-series">
 <div class="ml-source">${g.indices.map(c=>key(c,keys[c])).join('　')}</div>
 <svg viewBox="0 0 610 294" role="img" aria-label="${label}">
 ${[0,ceiling/2,ceiling].map(v=>`<line x1="52" x2="570" y1="${y(v)}" y2="${y(v)}" stroke="#bdcec8" stroke-dasharray="4 5"/><text x="43" y="${y(v)+6}" text-anchor="end" font-size="17">${v}%</text>`).join('')}
 ${titles.map((t,i)=>`<text text-anchor="middle" x="${x(i)}" y="283" font-size="22">${t}</text>`).join('')}
 ${lines.map((values,i)=>`<g class="age${g.indices[i]}">
 <path d="M${values.map((v,j)=>x(j)+','+y(v)).join(' L')}" stroke="var(--tone)" fill="none" stroke-width="5" pathLength="1" stroke-dasharray="1"/>
 ${values.map((v,j)=>`<g class="ml-point" data-stop="${j}">
 <circle cx="${x(j)}" cy="${y(v)}" r="8" fill="var(--tone)" stroke="white" stroke-width="3"/>
 <text text-anchor="middle" x="${x(j)+(j===0?18:0)}" y="${y(v)+(lines.length>1&&(v<lines[1-i][j]||(i===1&&v===lines[0][j]))?31:-16)}" fill="var(--tone)" font-size="26">${v}%</text></g>`).join('')}</g>`).join('')}</svg>${keyword(g)}</div>`;
}

export function artwork(g,ctx){
 const {keys,titles,panels,paired,paragraphs,linked}=ctx;
 const wheel=(id,slot,selection,previous,add=false)=>{
  const values=panels[id].values;
  const focus=selection===null?[]:selection==='max'||selection==='min'?
   values.flatMap((n,c)=>n===Math[selection](...values)?[c]:[]):list(selection);
  // A tie has one value per highlighted slice. Keep those values separate.
  const tied=focus.length>1&&(selection==='min'||selection==='max');
  const unit=tied?(selection==='min'?'並列最低':'並列最高'):add?(g.type==='complement'?'至少一種':'合計'):focus.length===1?keys[focus[0]]:'合計';
  return ring(panels[id],id,null,slot,{keys,caption:titles[id],unit,focus,sum:add,previous,tied,leader:g.leader});
 };
 switch(g.type){
 case 'brief':case 'scan':return guideArt(g,panels,keys);
 case 'scope':return `<div class="ml-scope">
  ${[['營養素',titles],['餐次',ctx.categories],['地點',[g.place]]].map(([label,items])=>
    `<div class="ml-term"><div class="ml-caption">${label}</div><div lang="en">${items.map(x=>`<span>${x}</span>`).join(' ')}</div></div>`).join('')}</div>`;
 case 'wheels':{
  const {ids,focus,move}=g;
  return `<div class="ml-collection count-${ids.length} keys-${keys.length}"${g.group?` data-group="${g.group}"`:''}>
   ${ids.map((id,i)=>wheel(id,i,focus,move&&i?ids[i-1]:undefined)).join('')}</div>`;
 }
 case 'phrase':return `<div class="ml-pair ml-focused">${wheel(g.id,0,g.category)}<div class="ml-type"><div class="ml-source">${key(g.category,keys[g.category])}</div>${keyword(g)}</div></div>`;
 case 'complement':{
  const other=keys.map((_,i)=>i).slice(1);
  const excluded=panels[g.id].values[0];
  return `<div class="ml-pair ml-focused">${wheel(g.id,0,other,undefined,true)}
   <div class="ml-type"><div class="ml-source">至少會一種其他語言</div>
   <div class="ml-equation"><span class="ml-term">100%</span> − <span class="ml-term age0">${excluded}%</span>
    <strong class="ml-proof">= ${100-excluded}%</strong></div></div></div>`;
 }
 case 'sum':{
  const values=g.indices.map(c=>panels[g.id].values[c]);
  return `<div class="ml-pair ml-focused">${wheel(g.id,0,g.indices,undefined,true)}<div class="ml-type">
   <div class="ml-equation">${values.map((v,i)=>`<span class="ml-term age${g.indices[i]}">${v}%</span>`).join(' + ')}
   <strong class="ml-proof">= ${values.reduce((a,b)=>a+b)}%</strong></div>${keyword(g)}</div></div>`;
 }
 case 'type':return `<div class="ml-type"><div class="ml-source">${g.before}</div><div class="ml-stem"></div>${keyword(g)}</div>`;
 case 'series':return history(g,ctx);
 case 'bars':return tracks(g,ctx);
 case 'line':return `<div class="ml-line"><div class="ml-caption">MODEL SENTENCE　 /　${String(g.id+1).padStart(2,'0')}</div>
 <p lang="en">${model(paired[g.id][0],g.accents)}</p>${gloss(paired[g.id][1])}</div>`;
 case 'read':return `<div class="ml-reading">${g.parts.map(i=>`<section><small>${names[i]}</small><p lang="en">${paragraphs[i].map(pair=>linked[paired.indexOf(pair)]).join(' ')}</p>${gloss(paragraphs[i].map(pair=>pair[1]).join(''))}</section>`).join('')}</div>`;
 }
}

export function course({number,keys,titles,paragraphs,analysis,blocks,review}){
 const paired=paragraphs.flat(), essay=paired.map(pair=>pair[0]);
 const steps=[],chapters=[],scenes=[];
 const recap=review.slice(0,4).map(([title,note],i)=>scene(title,read(i),note));
 const ending=['回看範文',analysis.map((_,i)=>i+8),...recap,reviewCheck(),
  scene('Band 9 完整範文',read(0,1,2,3),'點選英文片段重看圖解。按「返回範文」回到剛才的位置。')];
 function reviewCheck(){
  return scene('試試自己說出兩個重點',pies(titles.map((_,i)=>i)),review[4][1]);
 }
 [...blocks,[ending]].forEach((block,chapter)=>{
  chapters.push([steps.length,names[chapter],['引言','概述',review[2][0],review[3][0],'範文'][chapter]]);
  for(const [name,source,...frames] of block){
   const pages=list(source).map(n=>n-8);
   const step=steps.length;
   steps.push([name,pages,frames]);
   frames.forEach((frame,part)=>scenes.push({...frame,name,pages,chapter,step,part,count:frames.length}));
  }
 });
 const linked=mapEvidence(essay,scenes);
 return ({panels,categories})=>{
  const ctx={panels,categories,keys,titles,paired,paragraphs,linked};
  return {number,chapters,steps,scenes,analysis,keys,paired,titles,artwork:g=>artwork(g,ctx),
   startOf:step=>scenes.findIndex(s=>s.step===step)};
 };
}
