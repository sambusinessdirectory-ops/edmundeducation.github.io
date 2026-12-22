import {fmt,describe} from './line-analysis.mjs?v=1';
import {barCompose} from './bar-art.mjs?v=20';
import {compose} from './motion-art.mjs?v=20';

const symbols=['●','◆','▲','■','✚','✦'];
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>1-(1-clamp(x))**3;
const pin=(s,t)=>s+'-'+t;
const tone=s=>'lg-c'+s;
const phases={legend:'辨認各線',dates:'對齊刻度',units:'辨認單位',predict:'先自行判斷',check:'逐項核對',trace:'追蹤讀數',proof:'數據驗證'};
const dot=s=>`<i aria-hidden="true" class="${tone(s)}">${symbols[s]}</i>`;
function panel(d,index){
 const {min,max,tick,unit}=d.panels[index];
 const y=v=>100*(max-v)/(max-min);
 const px=d.positions;
 const rules=Array.from({length:Math.round((max-min)/tick)+1},(_,i)=>{
  const val=min+i*tick;
  return `<div class="lg-rule ${(i%2&&val!==max)?"lg-minor":""} ${val===0?'lg-zero':''}" style="top:${y(val)}%"><span>${fmt(val)}</span></div>`;
 }).join('');
 const lines=d.series.map(({panel,values},s)=>{
  if(index!==panel)return '';
  const path=values.map((v,t)=>px[t]*10+','+y(v)*5).join(' ');
  return `<div class="lg-series ${tone(s)}" data-series="${s}">
   <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
    <polyline points="${path}" vector-effect="non-scaling-stroke"/>
    <polyline class="lg-trail" points="${path}" vector-effect="non-scaling-stroke"/>
   </svg>${values.map((v,t)=>`<span class="lg-pin" data-point="${pin(s,t)}" style="left:${px[t]}%;top:${y(v)}%">${symbols[s]}</span>`).join('')}</div>`;
 }).join('');
 const axis=index===d.panels.length-1?d.dates.map((date,t)=>
  `<span class="lg-tick ${t%2?"lg-odd":""} ${d.future[t]?'lg-future':''}" style="left:${px[t]}%">${date}</span>`).join(''):'';
 return `<div class="lg-panel" aria-hidden="true"><b>${unit}</b><div class="lg-field">
  ${d.forecast?`<div class="lg-zone" style="left:${d.cut}%"><span>預測</span></div>`:''}
  ${rules}${axis}<div class="lg-span"></div><div class="lg-band"></div><div class="lg-cursor"></div>${lines}
 </div></div>`;
}
function accessible(d,g){
 return `<div class="lg-sr">
  <table><caption>原圖估讀</caption><thead><tr><th>項目</th>${d.dates.map((t,i)=>'<th>'+t+(d.future[i]?' 預測':'')+'</th>').join('')}</tr></thead>
  <tbody>${d.series.map(({values,panel},i)=>`<tr><th>${d.labels[i]} · ${d.panels[panel].unit}</th>${values.map(v=>'<td>'+fmt(v)+'</td>').join('')}</tr>`).join('')}</tbody></table>
  <ol>${g.beats.map(m=>`<li>${m.title} ${m.tag} ${describe(d,m).map(v=>v.key+' '+v.value+' '+v.unit).join('，')} ${m.formula??m.parts.map(a=>a.tag+a.formula).join('，')}</li>`).join('')}</ol>
 </div>`;
}
function reading(d,m){
 if(m.op==='recap'){
  const tags=m.parts.map(({s,tag,formula,result})=>
   `<div class="lg-row ${tone(s)}">${dot(s)}<span>${tag}</span><b>${result}</b><small>${formula}</small></div>`).join('');
  return `<div class="lg-read" data-op="recap">
   <div class="lg-tag"><small>${m.title}</small><strong>${m.tag}</strong></div>
   <div class="lg-rows">${tags}</div></div>`;
 }
 const rows=describe(d,m);
 return `<div class="lg-read" data-op="${m.op}">
  <div class="lg-tag"><small>${m.title}</small><strong>${m.tag}</strong></div>
  <div class="lg-rows">${rows.map(({s,t,key,rank,same,value,unit})=>
   `<div class="lg-row ${tone(s)}" data-cell="${pin(s,t)}">${rank?`<small>${same?'=':''}${rank}</small>`:''}${dot(s)}<span>${key}</span><b>${value}${unit.includes('%')?'%':''}</b></div>`).join('')}</div>
  ${m.formula?`<div class="lg-eq"><span>${m.formula}</span></div>`:''}
 </div>`;
}
export function figure(d,g){
 const key=d.labels.map((k,s)=>`<span class="${tone(s)}">${dot(s)}${k}</span>`).join('');
 const identity=`<div class="lg-list">${d.series.map(({name,panel},s)=>
  `<div class="${tone(s)}">${dot(s)}<span>${d.labels[s]}<small lang="en">${name}</small></span></div>`).join('')}</div>`;
 const {beats,phase}=g;
 const verify=d.number===9&&phase==='proof'&&g.program==='d0:07 d1:07';
 const source=verify?`<div class="lg-compare-original" hidden><div><img alt="英國貨運原圖，按原圖鍵可放大" src="${d.reference.replaceAll('&','&amp;').replaceAll('"','&quot;')}"></div></div>`:'';
 return `<div class="lg-root" data-phase="${phase}" data-count="${d.series.length}">
 <div class="lg-meta"><span>${phases[phase]}</span><span>${d.number===3?'2014 · ':''}${d.panels.map(p=>p.unit).join('　/　')}　·　圖上約數</span>
 <button data-do="source" aria-label="放大查看原題圖">原圖　↗</button></div>
 <div class="lg-body">
  <div class="lg-graphs" data-panels="${d.panels.length}">${d.panels.map((_,i)=>panel(d,i)).join('')}${source}</div>
  <div class="lg-ledger">${beats.length?beats.map(m=>reading(d,m)).join(''):identity}</div>
 </div>
 <div class="lg-key">${key}</div>
 ${beats.length>1?`<div class="lg-scrub"><button data-do="earlier" aria-label="重看上一個讀數">‹</button>
 <span></span><progress value="1" max="${beats.length}" aria-label="核對進度"></progress>
 <button data-do="later" aria-label="查看下一個讀數">›</button></div>`:'<div class="lg-scrub"></div>'}
 ${accessible(d,g)}</div>`;
}

// Coordinates and data use a single clock. Each cue moves the guide, reveals
// the operands in order, then adds the result. The scrubber also works when
// the user prefers reduced motion. No CSS timer or interpolated reading.
export function lineCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(g.type==='scopeCard'||g.type==='testCard')return barCompose(stage,scene,panels,reduced,replay,backwards,render);
 if(g.type!=='trace')return compose(stage,scene,panels,reduced,replay,backwards,render);
 const old=replay?null:stage.querySelector('.lg-root');
 const prev=old?Array.from(old.querySelectorAll('.lg-series'),el=>+el.style.opacity):[];
 const oldX=old?.querySelector('.lg-cursor')?.style.left;
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g);
 stage.scrollTop=0;
 const root=stage.firstElementChild;
 const get=s=>[...root.querySelectorAll(s)];
 const series=get('.lg-series').sort((a,b)=>a.dataset.series-b.dataset.series);
 const trails=series.map(s=>s.querySelector('.lg-trail'));
 const entries=get('.lg-read'),list=get('.lg-list div'),ticks=get('.lg-tick'),positions=ticks.map(el=>parseFloat(el.style.left));
 const brackets=get('.lg-span'),bands=get('.lg-band'),guides=get('.lg-cursor');
 const pins=new Map(get('.lg-pin').map(el=>[el.dataset.point,el]));
 const comparison=root.querySelector('.lg-compare-original');
 if(comparison){
  // Keep the reconstruction until the printed graph has actually decoded.
  const img=comparison.querySelector('img');
  const loaded=()=>{if(img.naturalWidth)comparison.classList.add('lg-ready')};
  if(img.complete)loaded();else img.addEventListener('load',loaded,{once:true});
 }
 const scrub=root.querySelector('.lg-scrub'),status=scrub.querySelector('span'),meter=scrub.querySelector('progress');
 const {beats}=g;
 let duration=0;
 const starts=beats.map(m=>{const start=duration;duration+=m.duration;return start});
 if(!beats.length)duration=g.phase==='legend'?1350:g.phase==='predict'?440:950;
 const end=i=>starts[i]+beats[i].duration-1;
 const units=get('.lg-panel>b');
 const rulers=get('.lg-rule');
 if(g.phase==='units')duration=1800;
 const x=i=>positions[beats[i].coords.at(-1)[1]];
 let active=-1,shown=-1,rows=[],equation,highlighted=[];
 function seek(time){
  const t=reduced?duration:time;
  let index=beats.findLastIndex((_,i)=>starts[i]<=t);
  if(!beats.length){ // No answer is singled out during question reading.
   if(g.phase==='units'){
    for(const [i,unit] of units.entries()){
     unit.style.backgroundSize=(100*ease((t-i*320)/610))+'% 100%';
    }
    for(const rule of rulers){
     const delay=100+(100-parseFloat(rule.style.top))*8;
     const emphasis=ease((t-delay)/390)*(1-ease((t-delay-490)/400));
     rule.style.boxShadow='0 1px 0 rgba(15,116,89,'+emphasis+')';
     rule.style.color=emphasis>.3?'#9c5700':'';
    }
   }
   for(const [i,s] of series.entries()){
    const v=g.phase==='legend'?ease((t-85*i)/740):ease(t/420);
    s.style.opacity=(prev[i]??.24)+(1-(prev[i]??.24))*v;
    if(!old&&g.phase==='legend')s.style.clipPath=v<1?'inset(-12px '+(100-v*100)+'% -12px -12px)':'none';
    list[i].style.opacity=.35+.65*v;
   }
   return;
  }
  paint(index,t-starts[index]);
 }
 function paint(index,delta){
  const m=beats[index];
  if(active!==index){
   if(active>=0)entries[active].hidden=true;
   active=index;shown=-1;
   root.dataset.moment=index;
   for(const b of brackets)b.hidden=true;
   if(['d','v','g','s'].includes(m.op)){
    const [a,b]=m.coords.map(c=>pins.get(pin(...c)));
    const span=a.closest('.lg-field').querySelector('.lg-span');
    const [low,high]=[a,b].map(el=>parseFloat(el.style.top)).sort((x,y)=>x-y);
    const xPos=Math.max(parseFloat(a.style.left),parseFloat(b.style.left));
    span.style.top=low+'%';
    span.style.height=(high-low)+'%';
    span.style.left=xPos>92?'calc('+xPos+'% - 1.8em)':'calc('+xPos+'% + .9em)';
    span.hidden=high===low;
   }
   const entry=entries[index];
   entry.hidden=false;
   rows=[...entry.querySelectorAll('.lg-row')];
   equation=entry.querySelector('.lg-eq');
   if(status){
    status.textContent=(index+1)+' / '+beats.length;
    meter.value=index+1;
    scrub.firstElementChild.disabled=!index;
    scrub.lastElementChild.disabled=index===beats.length-1;
   }
  }
  const recap=m.op==='recap';
  if(comparison){
   comparison.hidden=!recap;
   comparison.style.opacity=ease((delta-720)/490);
  }
  const v=reduced?1:ease(delta/450);
  const from=index?x(index-1):oldX?parseFloat(oldX):positions[m.coords[0][1]];
  const dest=x(index);
  const pos=from+(dest-from)*v;
  const focus=m.coords.map(c=>c[0]);
  const times=m.coords.map(c=>positions[c[1]]);
  const lo=Math.min(...times),hi=Math.max(...times);
  for(const guide of guides){
   guide.style.left=pos+'%'; guide.style.opacity=recap?0:1;
  }
  for(const b of bands){b.style.left=lo+'%';b.style.width=(hi-lo)*v+'%'}
  for(const [s,el] of series.entries()){
   const before=index?beats[index-1].coords.some(c=>c[0]===s)?1:.2:prev[s]??1;
   el.style.opacity=before+((focus.includes(s)?1:.2)-before)*v;
   const segment=m.trail.find(a=>a[0]===s);
   const trail=trails[s];
   if(segment){
    const [,a,b]=segment;
    const finish=positions[a]+(positions[b]-positions[a])*ease(delta/650);
    trail.style.clipPath='inset(-12px '+(100-finish)+'% -12px '+positions[a]+'%)';
    trail.style.opacity=1;
   }else trail.style.opacity=0;
  }
  const gap=recap?180:m.op==='r'?100:m.op==='t'?48:360;
  const k=Math.min(rows.length,Math.max(0,Math.floor((delta-115)/gap)+1));
  if(k!==shown){
   shown=k;
   for(const h of highlighted)h.classList.remove('lg-on');
   highlighted=m.coords.slice(0,recap?k*2:k).map(c=>pins.get(pin(...c)));
   for(const h of highlighted)h.classList.add('lg-on');
   ticks.forEach((el,t)=>el.classList.toggle('lg-chosen',m.coords.slice(0,recap?k*2:k).some(c=>c[1]===t)));
  }
  rows.forEach((r,j)=>{
   const a=ease((delta-115-gap*j)/265);
   r.style.opacity=a;
   r.style.transform='translateX('+(a-1)*9+'px)';
  });
  for(const b of brackets)if(!b.hidden){
   b.style.transform='scaleY('+ease((delta-580)/480)+')';
  }
  if(equation){
   const a=ease((delta-1050)/350);
   equation.style.opacity=a;equation.style.transform='translateY('+(1-a)*6+'px)';
  }
 }
 entries.forEach(el=>el.hidden=true);
 seek(0);
 return {duration:reduced?0:duration,seek,stop(){},
  stepBy(direction){
   const index=Math.max(0,Math.min(beats.length-1,active+direction));
   paint(index,beats[index].duration-1);
   return reduced?0:end(index);
  }};
}
