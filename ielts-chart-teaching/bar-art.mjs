// A row represents a printed group, a column a series. IDs stay attached to the
// source marks even when the comparison changes direction or the layout stacks.
import {compose} from './motion-art.mjs?v=7';
import {format} from './data.mjs';

const colour=c=>'bc-'+c;
const row=(d,r)=>d.labels[r];
const delta=v=>Math.round(v*1000)/1000;
const signed=v=>v>0?'+'+format(v):v<0?'−'+format(-v):'0';
const indexes=values=>values.map((_,i)=>i);
const unit=d=>d.percent?'個百分點':d.unit;
function amount(d,r,c){
 if(d.number===3&&r===3&&c===2)return '略低於 50%';
 return format(d.values[r][c])+(d.percent?'%':'');
}
function scale(d,c){
 return (d.panels?.[c].max||d.max);
}
function shortKey(d,v){
 if(d.number!==1)return v;
 return v.replace('低於 $25,000','&lt;25').replace('$100,000 或以上','≥100').replace(/\$(\d+),000–(\d+),999/,(_,a,b)=>a+'–&lt;'+(Number(b)+1));
}
const legend=d=>'<div class="bc-legend">'+d.keys.map((v,i)=>'<span class="'+colour(i)+'"><i></i>'+v+'</span>').join('')+'</div>';
function source(d,g){
 const {values,labels,keys}=d;
 const {rows=[],columns=[],after,baseline}=g.guide||{};
 const band=r=>rows.includes(r)?' bc-focus':r===after?' bc-break':'';
 const reference=baseline?100*values[baseline[0]][baseline[1]]/d.max:null;
 const cells=values.flatMap((a,r)=>a.map((n,c)=>({r,c,n})));
 const selected=({r,c})=>g.pick?.some(([rows,cols])=>(!rows||rows.includes(r))&&(!cols||cols.includes(c)));
 function mark(cell,compact=false){
  const {r,c,n}=cell;
  const tone=g.pick?(selected(cell)?' hit':' dim'):'';
  return `<div class="bc-mark ${colour(c)}${tone}${columns.includes(c)?' bc-frame':''}" style="--pct:${100*n/(compact?d.max:scale(d,c))}%" data-cell="${r}:${c}" data-delay="${g.axis==='keys'?c:r}">
   <i class="bc-fill"></i><b>${amount(d,r,c)}</b></div>`;
 }
 const vertical=(a,c=0)=>{
  const groups=labels.map((v,r)=>`<div class="bc-group${band(r)}"><div class="bc-cluster">${a.filter(x=>x.r===r).map(x=>mark(x)).join('')}</div><strong>${v}</strong></div>`);
  const max=scale(d,c),ticks=d.ticks||5;
  return `<div class="bc-vertical" style="--ticks:${ticks};--groups:${labels.length}">
   <div class="bc-scale">${Array.from({length:ticks+1},(_,i)=>`<span style="bottom:${i*100/ticks}%">${format(max*i/ticks)}</span>`).join('')}</div>
   ${groups.join('')}${baseline?`<i class="bc-baseline" style="bottom:${reference}%"></i>`:''}</div>`;
 };
 const horizontal=()=>`<div class="bc-horizontal">${labels.map((v,r)=>`<div class="bc-row${band(r)}"><strong>${v}</strong><div>${cells.filter(x=>x.r===r).map(x=>mark(x)).join('')}</div></div>`).join('')}
 <div class="bc-axis">${Array.from({length:5},(_,i)=>'<span>'+format(d.max*i/4)+'</span>').join('')}</div></div>`;
 const desktop=d.panels?d.panels.map((p,c)=>`<div class="bc-panel"><div class="bc-caption ${colour(c)}">${keys[c]} · 0–${format(p.max)}</div>${vertical(cells.filter(x=>x.c===c),c)}</div>`).join(''):
  d.horizontal?horizontal():vertical(cells);
 // Each compact cell has a labelled, zero-based bar. Both graduate groups share
 // a 30,000 scale in this view. The full graph above retains each native scale.
 const compact=`<table class="bc-table"><thead><tr><th>${d.number===7?'同尺 30,000':d.number===1?'千美元':d.group}</th>${keys.map((v,c)=>`<th class="${colour(c)}">${shortKey(d,v)}</th>`).join('')}</tr></thead>
 <tbody>${values.map((a,r)=>`<tr class="${band(r)}"><th scope="row">${row(d,r)}</th>${a.map((n,c)=>`<td>${mark({n,r,c},true)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 return `<div class="bc-board" data-scan="${g.axis||''}">
  <div class="bc-meta"><strong>${d.unit}</strong><span>${d.approximate?'約數 · 依刻度估讀':'圖中標示值'}</span></div>
  <div class="bc-wide" aria-hidden="true">${desktop}</div>${compact}
  <div class="bc-key">${d.panels?'':legend(d)}</div>
 </div>`;
}
function matrix(d,g){
 const {keys,labels,values}=d;
 const cols=indexes(keys);
 const rows=indexes(values);
 const rank=(a,x)=>1+a.filter(y=>y>x).length;
 const byColumn=c=>values.map(a=>a[c]);
 const S=(r,c)=>amount(d,r,c);
 const differences=(c,r)=>delta(values[r][c]-values[r-1][c]);
 const diff=(r,c1,c2)=>delta(values[r][c1]-values[r][c2]);
 const entry=(label,fields,change)=>({label,fields,change});
 const rate=(d.approximate?'約數 · ':'')+unit(d);
 let head,body,tag;
 switch(g.mode){
 case 'rank':case 'across':{
  const across=g.mode==='across';
  head=keys;tag=across?'逐欄排名 · 1 代表最高':'逐行排名 · 1 代表最高';
  body=rows.map(r=>entry(row(d,r),cols.map(c=>{
   const a=across?byColumn(c):values[r],value=values[r][c];
   const order=rank(a,value);
   return `<span class="bc-place ${order===1?'first':order===a.length?'last':''}">${order}</span> ${S(r,c)}`;
  })));break;
 }
 case 'gap':case 'reverse':{
  const a=g.mode==='gap'?0:1,b=1-a;
  tag=keys[a]+' − '+keys[b]+'　·　'+rate;
  head=[keys[a],keys[b]];
  body=rows.map(r=>entry(row(d,r),[S(r,a),S(r,b)],diff(r,a,b)));break;
 }
 case 'drop':{
  tag='相鄰兩國 · 上一行減下一行　／　'+d.unit;
  head=keys;
  body=rows.slice(1).map(r=>entry(row(d,r-1)+' → '+row(d,r),cols.map(c=>signed(-differences(c,r)))));break;
 }
 case 'range':case 'span':{
  const span=g.mode==='span';
  if(d.number===1)tag='收入以千美元計　·　'+tag;
  head=span?[labels[0],labels.at(-1)]:['最低','最高'];
  tag=(span?'末期 − 首期':'最高 − 最低')+'　·　'+rate;
  body=cols.map(c=>{
   const a=byColumn(c),x=span?0:a.indexOf(Math.min(...a)),y=span?a.length-1:a.indexOf(Math.max(...a));
   return entry(shortKey(d,keys[c]),[S(x,c),S(y,c)],delta(a[y]-a[x]));
  });break;
 }
 case 'steps':{
  head=keys;tag='後一期減前一期　·　'+rate;
  body=rows.slice(1).map(r=>entry(row(d,r-1)+' → '+row(d,r),cols.map(c=>signed(differences(c,r)))));break;
 }
 case 'distance':{
  head=[keys[0],keys[1]];tag='兩者相差　·　'+rate;
  body=rows.map(r=>entry(row(d,r),[S(r,0),S(r,1)],Math.abs(diff(r,0,1))));break;
 }
 default:throw Error('Unknown calculation '+g.mode);
 }
 const gaps=body.every(a=>a.change!==undefined);
 const size=Math.max(...body.map(a=>Math.abs(a.change||0)),1);
 const kind=gaps?' data-gap="yes"':'';
 return `<div class="bc-audit"${kind}><div class="bc-caption">${tag}</div>
 <table><thead><tr><th>${['span','range'].includes(g.mode)?'組別':d.number===1?'千美元':d.group}</th>${head.map(v=>'<th>'+shortKey(d,v)+'</th>').join('')}${gaps?'<th>差值</th>':''}</tr></thead>
 <tbody>${body.map(({label,fields,change},i)=>`<tr class="bc-stripe" data-delay="${i}"><th scope="row">${label}</th>
 ${fields.map(f=>'<td>'+f+'</td>').join('')}${gaps?`<td><div class="bc-signed ${change<0?'negative':''}"><i style="width:${Math.abs(change)*50/size}%"></i><b>${g.mode==='distance'||g.mode==='range'?format(change):signed(change)}</b></div></td>`:''}</tr>`).join('')}</tbody></table></div>`;
}
function detail(d,g){
 const items=g.cells.map(([r,c])=>({name:row(d,r)+' · '+d.keys[c],n:d.values[r][c],text:amount(d,r,c),c}));
 const ceiling=d.max;
 const widths=items.map(({n})=>n*100/ceiling);
 const [a,b]=widths;
 const gap=items.length===2;
 return `<div class="bc-detail">
  <div class="bc-caption">${d.approximate?'約數　·　':''}${d.unit}　 /　0–${format(ceiling)}</div>
  ${items.map(({name,text,c},i)=>`<div class="bc-measure ${colour(c)}" data-delay="${i}">
   <div><strong>${name}</strong><b>${text}</b></div><div class="bc-rail"><i style="width:${widths[i]}%"></i></div></div>`).join('')}
  ${gap?`<div class="bc-ruler"><i style="left:${Math.min(a,b)}%;width:${Math.abs(a-b)}%"></i></div>`:''}
  <div class="bc-proof">${g.fact}</div>
 </div>`;
}
export function draw(d,g){
 switch(g.type){
 case 'plot':return source(d,g);
 case 'audit':return matrix(d,g);
 case 'detail':return detail(d,g);
 case 'scopeCard':return `<div class="bc-scope">${g.items.map(([h,v],i)=>`<div class="bc-stripe" data-delay="${i}"><small>${h}</small><strong>${v}</strong></div>`).join('')}</div>`;
 case 'testCard':return `<div class="bc-transfer"><div class="bc-caption">遷移練習　 /　假設情境</div><p>${g.task}</p>${g.answer?`<strong class="bc-proof">${g.answer}</strong>`:''}</div>`;
 }
}

// All animation clocks are driven by the player. No setTimeout, free-running
// transitions, layout interpolation or movement of the plot container.
export function barCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(!['plot','audit','detail','scopeCard','testCard'].includes(g.type))
  return compose(stage,scene,panels,reduced,replay,backwards,render);
 const previous=new Map();
 if(!replay&&!reduced)for(const mark of stage.querySelectorAll('[data-cell]')){
  previous.set(mark.dataset.cell,mark.classList.contains('dim')?.22:1);
 }
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g);
 stage.scrollTop=0;
 const motion=[];
 let duration=0;
 function animate(el,frames,start,ms){
  if(reduced||!el)return;
  const a=el.animate(frames,{delay:start,duration:ms,fill:'both',easing:'cubic-bezier(.2,.78,.22,1)'});
  a.pause();a.currentTime=0;
  motion.push(a);duration=Math.max(duration,start+ms);
 }
 const reveal=(el,delay,ms=460)=>animate(el,[{opacity:0},{opacity:1}],delay,ms);
 const expand=(el,y,delay,ms)=>animate(el,[{transform:y?'scaleY(0)':'scaleX(0)'},{transform:'none'}],delay,ms);
 const each=(q,f)=>stage.querySelectorAll(q).forEach(f);
 each('.bc-mark',el=>{
  const delay=Number(el.dataset.delay)*85;
  const fill=el.firstElementChild;
  if(!previous.has(el.dataset.cell)){
   expand(fill,el.closest('.bc-vertical'),delay,800);
   reveal(el.lastElementChild,delay+380);
  }else{
   const start=previous.get(el.dataset.cell),end=el.classList.contains('dim')?.22:1;
   animate(fill,[{opacity:start},{opacity:end}],delay*.5,540);
  }
  if(g.axis)animate(fill,[{filter:'brightness(1)'},{filter:'brightness(1.14) saturate(1.3)',offset:.42},{filter:'brightness(1)'}],140+delay*1.55,570);
 });
 // Guides appear after the marks have reached their values.
 const settled=duration;
 each('.bc-focus,.bc-break,.bc-frame',el=>animate(el,
  [{boxShadow:'none',offset:0}],settled,440));
 each('.bc-baseline',el=>expand(el,false,settled,670));
 each('.bc-stripe',el=>{
  const delay=Number(el.dataset.delay)*110;
  reveal(el,delay);
  expand(el.querySelector('.bc-signed i'),false,delay+180,650);
 });
 each('.bc-measure',el=>{
  const delay=Number(el.dataset.delay)*165;
  expand(el.querySelector('i'),false,delay,780);
  reveal(el.querySelector('b'),delay+340);
 });
 each('.bc-ruler i',el=>expand(el,false,860,530));
 each('.bc-proof',el=>reveal(el,Math.max(240,duration-80),470));
 each('.bc-transfer p',el=>reveal(el,0));
 if(!duration&&!reduced)reveal(stage.firstElementChild,0);
 return {duration,seek(t){for(const a of motion)a.currentTime=t;},stop(){for(const a of motion)a.cancel();}};
}
