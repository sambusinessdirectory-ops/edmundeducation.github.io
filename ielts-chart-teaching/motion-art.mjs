import {guideArt} from './pie-guide.mjs?v=1';
import {essay} from './pie-five-text.mjs?v=2';
// Writing Practice, essay-memory-lessons/model-essay-5-ielts-task1-pie-charts.js
// Same sentence order as the original essay. Only punctuation spacing is normalised.
export const chinese=[
  "這些圓餅圖比較了葉門和意大利在 2000 年的人口年齡結構，並展示了 2050 年的預測。",
  "整體而言，葉門在 2000 年的人口明顯比意大利年輕，而這種情況預計在 2050 年仍會維持。",
  "然而，兩國人口都預計會老化：兒童所佔比例將會下降，而較年長的群體會變得更突出，尤其是意大利 60 歲及以上的人口。",
  "在葉門，0 至 14 歲兒童在 2000 年佔人口略多於一半，為 50.1%，稍高於 15 至 59 歲人口的 46.3%。",
  "到 2050 年，這種模式預計會逆轉，工作年齡人口將上升至 57.3%，而兒童比例則下降至 37.0%。",
  "老年人口仍會相對較少，儘管預計會從 3.6% 上升至 5.7%。",
  "意大利則呈現出明顯更老化的人口結構。",
  "在 2000 年，15 至 59 歲人口佔最大比例，為 61.6%；60 歲以上人口佔 24.1%；兒童則只佔 14.3%。",
  "到 2050 年，60 歲以上人口預計會大幅上升至 42.3%，接近工作年齡人口的 46.2%；相反，最年輕組別將小幅下降至 11.5%。"
];
const translation=(start,end=start+1)=>`<div class="ml-zh" lang="zh-Hant">${chinese.slice(start,end).join('')}</div>`;
const palette=[['#35d59b','#008765','#005946'],['#8ab6ff','#406be1','#254694'],['#ffda70','#ed9427','#b96915'],
 ['#ccafff','#8455c3','#513681'],['#ffab99','#d85858','#923539'],['#81d9e2','#16899d','#0f5665']];
const ages=['0–14','15–59','60+'];
const pct=n=>n.toFixed(1)+'%';
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>t*t*(3-2*t);
const pop='cubic-bezier(.18,.82,.25,1.1)';
const glide='cubic-bezier(.2,.8,.24,1)';
const ageLabel=i=>`<span class="ml-age age${i}">${ages[i]} 歲</span>`;

// Keep the exact shared slice boundaries as percentages change.
function sector(start,end,r){
 const point=(radius,t)=>[radius*Math.sin(t*Math.PI/50),-radius*Math.cos(t*Math.PI/50)].join(',');
 const large=end-start>50?1:0;
 return `M${point(r,start)}A${r} ${r} 0 ${large} 1 ${point(r,end)}L${point(64,end)}A64 64 0 ${large} 0 ${point(64,start)}Z`;
}
export function ring(panel,id,age,slot,options={}){
 const {keys=ages,caption,unit,focus=age===null?[]:[age],sum=false,previous}=options;
 const colors=palette.slice(0,panel.values.length);
 const percent=caption?n=>n+'%':pct;
 const active=i=>focus.includes(i);
 const total=options.tied?panel.values[focus[0]]:focus.length===1||sum?focus.reduce((n,i)=>n+panel.values[i],0):100;
 const [country,year]=panel.title.split(' · ');
 const label=panel.values.map((v,i)=>keys[i]+(caption?' ':' 歲 ')+percent(v)).join('，');
 const key='ml-'+slot+'-';
 const group=options.leader===undefined?'':active(options.leader)?' ml-leader age'+options.leader:' ml-muted';
 return `<figure class="ml-disc${group}" data-panel="${id}" data-country="${caption||country}" data-focus="${focus.join(',')}" data-from="${previous??''}">
 <figcaption>${caption||`${country} <b>${year}</b>${year==='2050'?'<small>預測</small>':''}`}</figcaption>
 <svg viewBox="-122 -122 244 250" role="img" aria-label="${panel.title}，${label}">
 <defs>${colors.map(([hi,mid],i)=>`<linearGradient id="${key+i}" x2=".55" y2="1"><stop stop-color="${hi}"/><stop offset="1" stop-color="${mid}"/></linearGradient>`).join('')}</defs>
 <circle r="112" fill="#fff" opacity=".88"/>
 <circle r="116" fill="none" stroke="#305b4936" stroke-width=".9" stroke-dasharray="1 5.074"/>
 <g class="ml-parts">${[true,false].map(base=>colors.map((colors,i)=>`<path transform="translate(0 ${base?3:0})" fill="${base?colors[2]:'url(#'+key+i+')'}" stroke="${base?'none':'#ffffff'}" stroke-width="1.6" stroke-linejoin="round"/>`).join('')).join('')}</g>
 <text text-anchor="middle" y="7" class="ml-digit">${percent(total)}</text>
 <text text-anchor="middle" y="31" class="ml-unit">${unit??(age===null?'總人口':ages[age]+' 歲')}</text>
 </svg>
 <div class="ml-labels">${panel.values.map((n,i)=>`<span class="age${i} ${active(i)?'emph':''}"><b>${keys[i]}</b><i data-key="${id}-${i}">${percent(n)}</i></span>`).join('')}</div>
 </figure>`;
}

const meanings={
 'The pie charts':'這些圓餅圖',compare:'比較','age profiles':'年齡結構',
 'show projections for 2050':'展示 2050 年的預測',markedly:'明顯地',younger:'較年輕',
 'markedly younger population':'明顯較年輕的人口','the share of children will decline':'兒童所佔比例將會下降',
 especially:'尤其是','just over half':'略多於一半','slightly exceeding':'稍高於',reverse:'逆轉',
 'surge to 42.3%':'大幅上升至 42.3%','close to':'接近','shrink slightly':'小幅下降',whereas:'相反'
};
export function kinetic(words,accent,gloss=meanings[words]){
 const pos=words.indexOf(accent);
 const bits=[words.slice(0,pos),accent,words.slice(pos+accent.length)];
 const english=bits.map((bit,i)=>bit?`<span class="ml-mask"><span class="ml-word ${i===1?'ml-ink':''}">${bit.trim()}</span></span>`:'').join(' ');
 return english+`<span class="ml-zh" lang="zh-Hant">${gloss}</span>`;
}
const evidence=[
 [['',2,1]],
 [['and this',3,5],['',5,2]],
 [['while older',6,5],['especially',7,1],['',7,4]],
 [['slightly exceeding',10,2],['',10,4]],
 [['',11,1]],[['',11,3]],[['',12,1]],
 [['while those',12,4],['',12,5]],
 [['close to',13,2],['whereas',13,4],['',14,0]]
];
function linked(i){
 let rest=essay[i];
 return evidence[i].map(([cut,step,part])=>{
  const n=cut?rest.indexOf(cut):rest.length;
  const words=rest.slice(0,n).trim();
  rest=rest.slice(n);
  return `<button data-evidence="${step},${part}">${words}</button>`;
 }).join(' ');
}
function assemble(id,accent){
 const text=essay[id];
 const fragments=text.split(/(?<=,|:|;) | (?=and show|the age profiles|just over half|will become|with the working|though it|in 2000 and)/);
 const highlights=id===3?[accent,'slightly exceeding']:[accent];
 return fragments.map(chunk=>{
  for(const word of highlights)chunk=chunk.replace(word,`<mark>${word}</mark>`);
  return `<span class="ml-chunk">${chunk}</span>`;
 }).join(' ');
}

function artwork(g,panels){
 const wheel=(id,i=0)=>ring(panels[id],id,g.age,i);
 switch(g.type){
 case 'brief':case 'scan':return guideArt(g,panels,ages.map(a=>a+' 歲'),n=>n.toFixed(1));
 case 'pies':{
  const delta=g.change&&g.ids[1]%2===1&&g.ids[0]+1===g.ids[1]?
   panels[g.ids[1]].values[g.age]-panels[g.ids[0]].values[g.age]:null;
  const between=g.ids.length===2?`<div class="ml-between"><svg viewBox="0 0 100 24" aria-hidden="true"><path pathLength="1" d="M2 12H96 M84 2L96 12L84 22 ${delta===null?'M15 2L3 12L15 22':''}"/></svg>
   ${delta===null?'':`<b>${delta>0?'+':'−'}${Math.abs(delta).toFixed(1)}</b><small>百分點</small>`}</div>`:'';
  return `<div class="ml-wheels ml-n${g.ids.length}">${g.ids.map((id,i)=>wheel(id,i)+(i===0?between:'')).join('')}</div>`;
 }
 case 'type': return `<div class="ml-type"><div class="ml-source">${g.before}</div><div class="ml-stem"></div><div class="ml-keyword">${kinetic(g.after,g.accent)}</div></div>`;
 case 'phrase': return `<div class="ml-pair">${wheel(g.id)}<div class="ml-type"><div class="ml-source">${ageLabel(g.age)}</div><div class="ml-keyword">${kinetic(g.words,g.accent)}</div></div></div>`;
 case 'compare':{
  const inputs=[[g.id,g.age],g.other];
  const values=inputs.map(([i,j])=>panels[i].values[j]);
  const diff=values[0]-values[1];
  return `<div class="ml-comparison">
    <div class="ml-bars">${inputs.map(([id,age],i)=>`<div class="ml-bar age${age}">
    <div><strong>${panels[id].title}</strong> ${ageLabel(age)} <b>${pct(values[i])}</b></div>
    <div class="ml-track"><i style="width:${values[i]}%"></i></div></div>`).join('')}
    <div class="ml-bracket" style="left:${values[1]}%;width:${diff}%"></div></div>
    <div class="ml-difference">相差 <strong>${diff.toFixed(1)}</strong> 個百分點</div>
    ${g.phrase?`<div class="ml-keyword">${kinetic(g.phrase,g.phrase)}</div>`:''}</div>`;
 }
 case 'half':return `<div class="ml-pair ml-half">${ring(panels[0],0,0,0)}
  <div class="ml-type"><div class="ml-source">50% <em>+ 0.1 個百分點</em></div>
  <div class="ml-lens"><div>50.0%</div><b>50.1%</b><div>50.2%</div></div>
  <small>放大刻度 · 50.0% – 50.2%</small>
  <div class="ml-keyword">${kinetic('just over half','just over')}</div></div></div>`;
 case 'rank':return `<div class="ml-ranking">
   <div class="ml-years"><b>Yemen · 2000</b><b>2050 預測</b></div>
   <svg viewBox="0 0 600 210" role="img" aria-label="葉門兒童由首位跌至第二位，工作年齡人口升至首位">
   ${[0,1].map(i=>`<g class="age${i}"><path pathLength="1" d="M139 ${48+114*i} C300 ${48+114*i} 300 ${162-114*i} 461 ${162-114*i}" fill="none" stroke="var(--tone)" stroke-width="7" stroke-linecap="round"/>
   ${[0,1].map(j=>`<g transform="translate(${j?530:70} ${(i===j)?48:162})"><rect x="-67" y="-40" width="134" height="80" rx="18" fill="var(--tone)"/><text text-anchor="middle" y="-9" font-size="18" fill="white">${ages[i]} 歲</text><text text-anchor="middle" y="25" font-weight="700" font-size="30" fill="white">${pct(panels[j].values[i])}</text></g>`).join('')}</g>`).join('')}</svg>
   <div class="ml-keyword">${kinetic('reverse','reverse')}</div></div>`;
 case 'contrast':return `<div class="ml-contrast"><div class="age2">${ageLabel(2)}<strong>+18.2</strong>個百分點<b>surge</b></div>
 <div class="ml-keyword">${kinetic('whereas','whereas')}</div><div class="age0">${ageLabel(0)}<strong>−2.8</strong>個百分點<b>shrink slightly</b></div></div>`;
 case 'line':return `<div class="ml-line"><div class="ml-caption">MODEL SENTENCE　 /　${String(g.id+1).padStart(2,'0')}</div><p lang="en">${assemble(g.id,g.phrase)}</p>${translation(g.id)}</div>`;
 case 'read':return `<div class="ml-reading">${[[0,1,'Introduction'],[1,3,'Overview'],[3,6,'Body 1'],[6,9,'Body 2']].filter(([i])=>i>=g.start&&i<g.end).map(([a,b,name])=>`<section><small>${name}</small><p lang="en">${essay.slice(a,b).map((_,i)=>linked(a+i)).join(' ')}</p>${translation(a,b)}</section>`).join('')}</div>`;
 }
}

// One clock drives the vector geometry, Web Animations and reading holds.
// A paused animation owns no timers and can be discarded on any navigation.
export function compose(stage,scene,panels,reduced,replay,backwards,render=artwork){
 const g=scene.graphic;
 // Hand the same number or phrase to its next position across a cut.
 const anchors=new Map();
 const identity=el=>render===artwork?el.textContent:el.dataset.key||el.textContent;
 if(!replay&&!reduced){
  for(const el of stage.querySelectorAll('.ml-digit,.ml-labels i,.ml-bar b,.ml-ink,mark')){
   const rect=el.getBoundingClientRect();
   const key=identity(el);
   if(rect.width&&!anchors.has(key))anchors.set(key,rect);
  }
 }
 // Keep each plot in its final layout. Carry the slice selection over without
 // measuring or animating the outer SVG, even on a rapid step change.
 const previous=new Map();
 if(!replay&&!reduced){
  for(const disc of stage.querySelectorAll('.ml-disc')){
   previous.set(disc.dataset.panel,{focus:disc.dataset.focus,
    opacity:getComputedStyle(disc.querySelector('.ml-parts')).opacity});
  }
 }
 const motion=[],updates=[];
 let duration=0;
 function animate(el,frames,delay=0,ms=600,easing=glide,fill='both'){
  if(!el||reduced)return;
  const a=el.animate(frames,{duration:ms,delay,fill,easing});
  a.pause();a.currentTime=0;
  motion.push(a);
  duration=Math.max(duration,delay+ms);
 }
 const each=(selector,fn)=>stage.querySelectorAll(selector).forEach(fn);
 const rise=(node,delay,ms=550)=>animate(node,[{transform:'translateY(17px)',opacity:0},{transform:'translateY(0)',opacity:1}],delay,ms);
 function transfer(node,delay){
  const old=anchors.get(identity(node));
  if(!old)return false;
  const box=node.getBoundingClientRect();
  const dx=old.x-box.x+(old.width-box.width)/2;
  const dy=old.y-box.y+(old.height-box.height)/2;
  const ratio=Math.max(.55,Math.min(2,old.width/Math.max(1,box.width)));
  animate(node,[
   {transform:`translate(${dx}px,${dy}px) scale(${ratio})`},
   {transform:'translate(0,-2px) scale(1.035)',offset:.78},
   {transform:'none'}],delay,720,glide);
  return true;
 }
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g,panels);
 stage.scrollTop=0;
 each('.ml-disc',(el,i)=>{
  const id=Number(el.dataset.panel),target=panels[id].values;
  const last=previous.get(el.dataset.panel);
  const svg=el.querySelector('svg'),parts=el.querySelector('.ml-parts');
  const fade=(node,delay,ms=460)=>animate(node,[{opacity:0},{opacity:1}],delay,ms);
  const labelTime=90+i*65;
  if(!last)fade(svg,i*65,650);
  if(!last||g.reveal==='titles')fade(el.querySelector('figcaption'),g.reveal==='titles'?100+i*390:labelTime);
  const legend=el.querySelector('.ml-labels');
  if(g.reveal==='keys'){
   [...legend.children].forEach((row,j)=>fade(row,140+j*370));
  }else if(!last)fade(legend,labelTime);
  if(g.reveal==='total'){
   for(const text of svg.querySelectorAll('text'))fade(text,330+i*240,520);
  }
  if(last){
   const opacity=getComputedStyle(parts).opacity;
   if(opacity!==last.opacity)animate(parts,[{opacity:last.opacity},{opacity}],0,620);
  }
  const paths=el.querySelectorAll('path'),digit=el.querySelector('.ml-digit');
  const labels=el.querySelectorAll('.ml-labels i');
  const focus=el.dataset.focus?el.dataset.focus.split(',').map(Number):[];
  const prior=last?.focus?last.focus.split(',').map(Number):[];
  const changed=last?.focus!==el.dataset.focus;
  const morph=el.dataset.from!==''||(g.change&&id%2===1);
  const origin=morph?panels[el.dataset.from!==''?Number(el.dataset.from):id-1].values:target;
  const percent=render===artwork?pct:n=>Math.round(n)+'%';
  const start=180+i*(g.stagger??85);
  duration=Math.max(duration,start+1250);
  const draw=t=>{
   const u=ease(clamp((t-start)/1200)),emphasis=ease(clamp((t-start-130)/640));
   let angle=0;
   for(let j=0;j<target.length;j++){
    const value=origin[j]+(target[j]-origin[j])*u;
    const selected=Number(focus.includes(j)),wasSelected=Number(prior.includes(j));
    const radius=104+6*(wasSelected+(selected-wasSelected)*emphasis);
    const before=prior.length&&!wasSelected ? .24 : 1;
    const after=focus.length&&!selected ? .24 : 1;
    const d=sector(angle,angle+value,radius);
    for(let k=j;k<paths.length;k+=target.length){
     paths[k].setAttribute('d',d);
     paths[k].style.opacity=before+(after-before)*emphasis;
    }
    if(morph)labels[j].textContent=percent(value);
    if(focus.length===1&&focus[0]===j)digit.textContent=percent(value);
    angle+=value;
   }
  };
  draw(reduced?Infinity:0);
  if(!reduced&&(morph||changed))updates.push(draw);
  if(changed&&focus.length)fade(digit,start,430);
  if(g.stagger){
   fade(el.querySelector('.ml-unit'),start,430);
   for(const row of legend.querySelectorAll('.emph')){
    animate(row,[{boxShadow:'0 0 transparent'},{boxShadow:'0 2px var(--tone)'}],start,500);
   }
  }
 });
 each('.ml-between path,.ml-ranking path',(node,i)=>animate(node,[{strokeDasharray:'1',strokeDashoffset:'1'},{strokeDasharray:'1',strokeDashoffset:'0'}],360+120*i,800));
 each('.ml-ranking g[transform^="translate(530"]',(node,i)=>animate(node,[{opacity:0},{opacity:1}],850+i*120,360));
 each('.ml-between b,.ml-between small',node=>rise(node,1020));
 each('.ml-source,.ml-years,.ml-caption',node=>rise(node,0));
 each('.ml-stem',node=>animate(node,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],300,490));
 each('.ml-series path',(node,i)=>animate(node,[{strokeDashoffset:'1'},{strokeDashoffset:'0'}],180+i*190,1230,'ease-in-out'));
 each('.ml-series .ml-point',node=>rise(node,200+Number(node.dataset.stop)*515,410));
 each('.ml-scan tbody tr',(row,i)=>{
  const start=100+i*140;
  animate(row,[{opacity:0},{opacity:1}],start,380);
  for(const bar of row.querySelectorAll('td i'))animate(bar,[{transform:'scaleX(0)'},{transform:'none'}],start,590);
  animate(row.querySelector('.ml-result'),[{opacity:0},{opacity:1}],start+450,340);
 });
 each('.ml-term', (node,i)=>rise(node,160+i*250,490));
 each('.ml-proof',node=>rise(node,Math.max(1020,duration-70)));
 each('.ml-word',(node,i)=>{
  if(transfer(node,0)){
   node.parentElement.style.overflow='visible';
   return;
  }
  const second=g.type==='half'||g.type==='compare'||g.type==='rank'||g.type==='contrast';
  const addQualifier=['slightly','markedly','just over'].includes(g.accent);
  const delay=g.cue?(g.cue+i*120):(second?1400:570)+(addQualifier&&node.classList.contains('ml-ink')?420:i*120);
  animate(node,[{transform:'translateY(108%) scale(.92)',opacity:0},{transform:'translateY(-3%) scale(1.015)',opacity:1,offset:.8},{transform:'none',opacity:1}],delay,720);
 });
 // A clip rectangle on a wrapping inline phrase hides later fragments.
 // Fade those phrases and release the animation layer after each reveal.
 const inline=stage.closest('[data-bar],[data-line],[data-process],[data-map],[data-table]');
 each('.ml-chunk',(node,i)=>{
  const delay=180+i*270;
  if(inline)animate(node,[{opacity:0},{opacity:1}],delay,690,glide,'backwards');
  else animate(node,[{clipPath:'inset(0 100% 0 0)',opacity:0},{clipPath:'inset(0 0 0 0)',opacity:1}],delay,690);
 });
 each('.ml-chunk',(chunk,i)=>{
  const mark=chunk.querySelector('mark');
  if(mark)animate(mark,[{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],640+i*270,630);
 });
 const glossTime=Math.max(0,duration-170);
 each('.ml-line .ml-zh,.ml-keyword .ml-zh',node=>rise(node,glossTime,400));
 each('.ml-reading section',(node,i)=>rise(node,i*115));
 each('.ml-track i',(node,i)=>animate(node,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],i*155,850));
 each('.ml-bar b',(node,i)=>{
  if(!transfer(node,i*90))rise(node,i*155+300);
 });
 each('.ml-multiple',node=>animate(node,[{transform:'scaleX(0)',opacity:0},{transform:'none',opacity:1}],900,540));
 each('.ml-bracket',node=>animate(node,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],900,450));
 each('.ml-difference',node=>rise(node,1090));
 each('.ml-lens',node=>animate(node,[{opacity:0,transform:'scaleX(.08)'},{opacity:1,transform:'scaleX(1)'}],340,700,pop));
 each('.ml-lens b',node=>rise(node,980));
 each('.ml-contrast>div:not(.ml-keyword)',(node,i)=>animate(node,[{opacity:0,transform:`translateY(${i?-40:40}px)`},{opacity:1,transform:'none'}],i*280,780,pop));
 return {
  duration:reduced?0:duration,
  seek(ms){for(const a of motion)a.currentTime=ms;for(const fn of updates)fn(ms);},
  stop(){motion.forEach(a=>a.cancel());}
 };
}
