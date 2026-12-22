// A row represents a printed group, a column a series. IDs stay attached to the
// source marks even when the comparison changes direction or the layout stacks.
import {compose} from './motion-art.mjs?v=20';
import {format} from './data.mjs';

const colour=c=>'bc-'+c;
const row=(d,r)=>d.labels[r];
const delta=v=>Math.round(v*1000)/1000;
const signed=v=>v>0?'+'+format(v):v<0?'−'+format(-v):'0';
const indexes=values=>values.map((_,i)=>i);
const unit=d=>d.percent?'個百分點':d.unit;
function amount(d,r,c){
 if(d.number===6)return d.values[r][c].toFixed(1)+'%';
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
 const band=r=>r===first-1?' bc-break':rows.includes(r)?' bc-focus':r===after?' bc-break':'';
 const reference=baseline?100*values[baseline[0]][baseline[1]]/d.max:null;
 // Keep the previously discussed groups in view but separate the search set.
 const first=d.number===5&&g.scan?({5:2,6:4,7:4,8:5}[g.index]||0):0;
 const cells=values.flatMap((a,r)=>a.map((n,c)=>({r,c,n})));
 const selected=({r,c})=>g.pick?.some(([rows,cols])=>(!rows||rows.includes(r))&&(!cols||cols.includes(c)));
 function mark(cell,compact=false){
  const {r,c,n}=cell;
  const tone=r<first?' past':g.pick?(selected(cell)?' hit':' dim'):'';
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

  head=span?[labels[0],labels.at(-1)]:['最低','最高'];
  tag=(span?'末期 − 首期':'最高 − 最低')+'　·　'+rate;
  if(d.number===1)tag='收入以千美元計　·　'+tag;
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
 // Draw comparable lengths only where the quantities share a scale.
 const limit=d.number===5&&g.index===6;
 const drop=g.mode==='drop';
 if(limit)tag='第五行起　｜　右端刻度 = 1,000 十億千瓦時';
 const ceiling=drop?Math.max(...body.flatMap(a=>a.fields.map(v=>Math.abs(Number(v.replace(/[,−]/g,'')))))):1000;
 const cell=(f,i,c)=>{
  let meter='';
  if(drop||limit&&i>=4){
   const n=drop?Number(f.replace(/,/g,'').replace('−','-')):values[i][c];
   if(n>=0)meter=`<i class="bc-meter${limit?' limit':''}"><i style="width:${100*n/ceiling}%"></i></i>`;
  }
  return '<td>'+meter+f+'</td>';
 };
 const kind=gaps?' data-gap="yes"':'';
 return `<div class="bc-audit"${kind}><div class="bc-caption">${tag}</div>
 <table><thead><tr><th>${['span','range'].includes(g.mode)?'組別':d.number===1?'千美元':d.group}</th>${head.map(v=>'<th>'+shortKey(d,v)+'</th>').join('')}${gaps?'<th>差值</th>':''}</tr></thead>
 <tbody>${body.map(({label,fields,change},i)=>`<tr class="bc-stripe" data-delay="${i}"><th scope="row">${label}</th>
 ${fields.map((f,c)=>cell(f,i,c)).join('')}${gaps?`<td><div class="bc-signed ${change<0?'negative':''}"><i style="width:${Math.abs(change)*50/size}%"></i><b>${g.mode==='distance'||g.mode==='range'?format(change):signed(change)}</b></div></td>`:''}</tr>`).join('')}</tbody></table>
 <div class="bc-steps">${g.beats.map(([mask,text],i)=>`<span data-mask="${mask}"><small>${i+1} / ${g.beats.length}</small>${text}</span>`).join('')}</div></div>`;
}
function detail(d,g){
 const items=g.cells.map(([r,c])=>({name:row(d,r)+' · '+d.keys[c],n:d.values[r][c],text:amount(d,r,c),c}));
 const ceiling=d.max;
 const widths=items.map(({n})=>n*100/ceiling);
 const [a,b]=widths;
 const gap=items.length===2;
 return `<div class="bc-detail">
  <div class="bc-caption">${d.approximate?'約數　·　':''}${d.unit}　 /　0–${format(ceiling)}</div>
  ${items.map(({name,text,c},i)=>`<div class="bc-measure ${colour(c)}" data-delay="${i}" data-source="${g.cells[i].join(':')}">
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
 const previous=new Map(),origins=new Map();
 const transfer=!replay&&!reduced&&g.type==='detail'&&stage.dataset.scene==='plot';
 const board=transfer&&stage.querySelector('.bc-board');
 if(board){
  const wide=board.querySelector('.bc-wide').offsetWidth;
  for(const m of board.querySelectorAll((wide?'.bc-wide':'.bc-table')+' .bc-mark')){
   origins.set(m.dataset.cell,[m.querySelector('i'),m.querySelector('b')].map(el=>el.getBoundingClientRect()));
  }
 }
 if(!replay&&!reduced)for(const mark of stage.querySelectorAll('[data-cell]')){
  previous.set(mark.dataset.cell,mark.matches('.dim,.past')?.22:1);
 }
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g);
 stage.scrollTop=0;
 const motion=[];
 let ghost;
 if(board){
  ghost=document.createElement('div');
  ghost.className='bc-ghost';
  ghost.setAttribute('aria-hidden','true');
  ghost.append(board);
  stage.append(ghost);
 }
 let duration=0;
 function animate(el,frames,start,ms,fill='both',easing='cubic-bezier(.2,.78,.22,1)'){
  if(reduced||!el)return;
  const a=el.animate(frames,{delay:start,duration:ms,fill,easing});
  a.pause();a.currentTime=0;
  motion.push(a);duration=Math.max(duration,start+ms);
 }
 const reveal=(el,delay,ms=460)=>animate(el,[{opacity:0},{opacity:1}],delay,ms);
 const expand=(el,y,delay,ms)=>animate(el,[{transform:y?'scaleY(0)':'scaleX(0)'},{transform:'none'}],delay,ms);
 const each=(q,f)=>stage.querySelectorAll(q).forEach(f);
 if(ghost){
  for(const mark of board.querySelectorAll('[data-cell]'))
   if(g.cells.some(c=>c.join(':')===mark.dataset.cell))mark.style.visibility='hidden';
  animate(ghost,[{opacity:1},{opacity:0}],0,520,'both','linear');
 }
 const matches=(mask,r,c)=>mask.split(' ').some(([a,b])=>(a==='*'||+a===r)&&(b==='*'||+b===c));
 if(!ghost)each('.bc-mark',el=>{
  const delay=Number(el.dataset.delay)*85;
  const fill=el.firstElementChild;
  if(!previous.has(el.dataset.cell)){
   expand(fill,el.closest('.bc-vertical'),delay,800);
   reveal(el.lastElementChild,delay+380);
  }else{
   const start=previous.get(el.dataset.cell),end=el.matches('.dim,.past')?.22:1;
   animate(fill,[{opacity:start},{opacity:end}],delay*.5,540);
  }
  if(g.axis)animate(fill,[{filter:'brightness(1)'},{filter:'brightness(1.14) saturate(1.3)',offset:.42},{filter:'brightness(1)'}],140+delay*1.55,570);
 });
 // Guides appear after the marks have reached their values.
 if(g.scan&&!reduced){
  // Trace the search region first. The answer comes only after Next.
  const start=duration,groups=g.scan.split(',');
  const lag=Math.min(850,Math.max(520,4100/groups.length));
  each('.bc-mark',el=>{
   const rc=el.dataset.cell.split(':').map(Number);
   groups.forEach((mask,j)=>{
    if(!matches(mask,...rc))return;
    const clear={boxShadow:'inset 0 0 0 0 transparent',backgroundColor:'transparent'};
    const active={boxShadow:'inset 0 0 0 2px #be7912',backgroundColor:'#ffd76846'};
    animate(el,[clear,{...active,offset:.28},{...active,offset:.74},clear],start+j*lag,lag+190,'none','linear');
    const b=el.querySelector('b');
    animate(b,[{background:'transparent'},{background:'#ffdf83',offset:.28},{background:'#ffdf83',offset:.74},{background:'transparent'}],start+j*lag,lag+190,'none','linear');
   });
  });
 }
 const settled=duration;
 each('.bc-focus,.bc-break,.bc-frame',el=>animate(el,
  [{boxShadow:'none',offset:0}],settled,440));
 each('.bc-baseline',el=>expand(el,false,settled,670));
 each('.bc-stripe',el=>{
  const delay=Number(el.dataset.delay)*(g.beats?50:110);
  reveal(el,delay);
  expand(el.querySelector('.bc-signed i'),false,delay+180,650);
 });
 if(g.beats){
  const rows=stage.querySelectorAll('tbody tr');
  const stops=stage.querySelectorAll('.bc-steps span');
  const start=duration+80;
  // Animate a sequence of comparisons within the existing table. Keep the
  // concluding evidence on screen, including with reduced motion.
  let at=start;
  stops.forEach((el,j)=>{
   const last=j===stops.length-1;
   // Longer equations need more reading time before the focus moves.
   const beat=Math.max(1880,960+el.lastChild.textContent.length*76);
   if(!last)el.setAttribute('aria-hidden','true');
   const on={opacity:1,transform:'none'};
   animate(el,[{opacity:0,transform:'translateY(5px)'},{...on,offset:.2},{...on,offset:.91},last?on:{opacity:0}],at,beat,'both','linear');
   rows.forEach((tr,r)=>{
    const cells=[...tr.querySelectorAll('td')];
    const selected=cells.filter((td,c)=>matches(el.dataset.mask,r,c));
    if(!selected.length)return;
    const first=selected.length===cells.length;
    const parts=first?[tr.firstElementChild,...selected]:selected;
    parts.forEach((td,k)=>{
     if(last)td.classList.add('bc-answer');
     const delay=k*92;
     const base={backgroundColor:td.tagName==='TH'?'#e7f5ef':'#ffffff00',boxShadow:'inset 0 0 0 transparent'};
     const hit={backgroundColor:'#ffe399',boxShadow:'inset 0 -1px #bd7b16'};
     const final={backgroundColor:'#c6f1de',boxShadow:'inset 0 -1px #85bea9'};
     // Avoid future cues taking effect before their time.
     animate(td,[base,{...hit,offset:.18},{...hit,offset:.8},last?final:base],
      at+delay,beat-delay,last?'forwards':'none','linear');
     const meter=td.querySelector('.bc-meter');
     if(meter&&!meter.hasAttribute('data-start')){
      meter.dataset.start=at;
      expand(meter.firstElementChild||meter,false,at+delay,670);
     }
    });
   });
   at+=beat;
  });
 }
 if(ghost)reveal(stage.querySelector('.bc-caption'),460);
 each('.bc-measure',el=>{
  const delay=Number(el.dataset.delay)*165;
  const boxes=origins.get(el.dataset.source);
  if(!boxes){
   expand(el.querySelector('i'),false,delay,780);
   reveal(el.querySelector('b'),delay+340);
   return;
  }
  // Carry the original bar and its number to the enlarged comparison.
  reveal(el.querySelector('strong'),875,330);
  const rail=el.querySelector('.bc-rail');
  animate(rail,[{backgroundColor:'transparent'},{backgroundColor:'#dbe8e36b'}],600,470);
  [el.querySelector('i'),el.querySelector('b')].forEach((node,k)=>{
   const src=boxes[k],dest=node.getBoundingClientRect();
   if(!dest.width||!src.width)return;
   const dx=src.x-dest.x,dy=src.y-dest.y;
   node.style.transformOrigin='0 0';
   animate(node,[{transform:`translate(${dx}px,${dy}px) scale(${src.width/dest.width},${src.height/dest.height})`},{transform:'none'}],110,1020,'both','cubic-bezier(.48,.04,.22,1)');
  });
 });
 each('.bc-ruler i',el=>expand(el,false,ghost?1330:860,530));
 each('.bc-proof',el=>reveal(el,Math.max(240,duration-80),470));
 each('.bc-transfer p',el=>reveal(el,0));
 if(!duration&&!reduced)reveal(stage.firstElementChild,0);
 return {duration,seek(t){for(const a of motion)a.currentTime=t;},stop(){for(const a of motion)a.cancel();ghost?.remove();}};
}
