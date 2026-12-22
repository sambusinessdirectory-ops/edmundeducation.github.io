import {compose} from './motion-art.mjs?v=20';
import {barCompose} from './bar-art.mjs?v=20';

function panel(d,table,pick){
 const head=table.rows[0].ids.map(id=>d.cells[id]);
 const label=table.name||d.stub;
 return `<table aria-label="${d.title} ${label} · ${d.unit}">
 <thead><tr><th scope="col">${label}</th>${head.map(c=>`<th scope="col" data-col="${c.c}">${c.col}</th>`).join('')}</tr></thead>
 <tbody>${table.rows.map(({row,ids})=>`<tr><th scope="row">${row}</th>${ids.map(id=>{
  const {key,text,unit,col}=d.cells[id],description=label+' · '+row+' · '+col+' · '+text+(unit==='%'?'':unit);
  return `<td data-cell="${key}">${pick?`<button type="button" aria-pressed="false" aria-label="${description}">${text}</button>`:`<span>${text}</span>`}<i></i></td>`;
 }).join('')}</tr>`).join('')}</tbody></table>`;
}

function ledger(pass){
 const {entries,sorted}=pass;
 const max=Math.max(...entries.map(e=>Math.abs(e.number)));
 const signed=pass.growth||['gain','diff','rate','path','above'].includes(pass.op);
 const rails=!['read','match'].includes(pass.op)&&pass.scale!=='年'&&entries.length>1;
 return `<section class="tc-pass" aria-label="${pass.title} · ${pass.action}">
 <div class="tc-axis">${pass.title}<small>${pass.action}　·　${pass.scale}</small></div>
 <div class="tc-list ${signed?'tc-signed':''}" data-size="${entries.length}" style="--count:${entries.length}">
 ${entries.map((e,i)=>{
  const ratio=rails&&max?Math.abs(e.number)/(pass.scale==='%'&&!signed?100:max):0;
  const place=e.place??i;
  return `<div class="tc-item" data-inspect="${i}" style="--col-shift:${i%3-place%3};--row-shift:${Math.floor(i/3)-Math.floor(place/3)};--old:${i};--new:${place};order:${place};--length:${ratio*(signed?50:100)}%" data-sign="${Math.sign(e.number)}">
  <div>${sorted?`<small>${e.rank}</small>`:''}<span>${e.label}</span></div>
  <strong>${e.result}</strong>${rails?'<i></i>':''}</div>`;
 }).join('')}</div>
 <div class="tc-formula" aria-live="polite"></div></section>`;
}

export function figure(d,g){
 const pick=g.phase==='predict';
 const steps=g.beats.length;
 return `<div class="tc-board" data-phase="${g.phase}">
  <div class="tc-title"><b>${d.title}</b><span>${d.unit}</span><button data-do="source" aria-label="查看原題表格">原圖</button></div>
  <div class="tc-field">
   <div class="tc-panels">${d.tables.map(p=>panel(d,p,pick)).join('')}</div>
   ${steps?`<div class="tc-ledger">
    <div class="tc-tabs">${g.beats.map((p,i)=>`<button data-review="${i}" aria-label="重看第 ${i+1} 組　${p.title}　${p.action}" disabled>${i+1}</button>`).join('')}
    <span>比較過程</span></div>
    <div class="tc-stack">${g.beats.map(ledger).join('')}</div></div>`:
   `<div class="tc-intent"><span>${pick?'點選數字，標記你的判斷':'先讀表頭，再沿行和欄找出每個數字所屬的項目。'}</span>${pick?'<button data-reset>清除</button>':''}</div>`}
  </div></div>`;
}

// A pass keeps all candidates in source order until the last operand is
// visible. Only then may the comparison list move into rank order.
function schedule(pass,start){
 let time=start+200;
 const entries=pass.entries.map(e=>{
  const stride=e.keys.length>2?280:235;
  const ready=time+(e.keys.length-1)*stride+245;
  const at=time;
  time=ready+(e.calc?430:155);
  return {at,ready,stride,...e};
 });
 const sort=time+70;
 const end=sort+(pass.sorted?1480:650);
 return {entries,start,sort,end};
}

export function tableCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(g.type!=='table')return (['scopeCard','testCard'].includes(g.type)?barCompose:compose)(stage,scene,panels,reduced,replay,backwards,render);
 const old=stage.querySelector('.tc-board');
 const previous=old&&!replay&&!reduced&&g.phase!=='predict'&&g.phase!=='observe'?
  [...old.querySelectorAll('td:has([aria-pressed=true]),td[data-hit]')].map(c=>c.dataset.cell):[];
 stage.dataset.scene='table';
 stage.innerHTML=render(g);
 stage.scrollTop=0;
 const root=stage.firstElementChild;
 const all=s=>[...root.querySelectorAll(s)];
 const cells=Object.fromEntries(all('td').map(c=>[c.dataset.cell,c]));
 const animation=[];
 function animate(node,frames,delay,duration){
  if(reduced)return;
  const a=node.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.22,.72,.23,1)'});
  a.pause();a.currentTime=0;animation.push(a);
 }
 for(const id of previous)animate(cells[id].lastElementChild,[{opacity:.85},{opacity:0}],0,470);
 let total=0;
 const tabs=all('[data-review]'),passes=all('.tc-pass');
 const plan=g.beats.map((pass,k)=>{
  const t=schedule(pass,total);
  total=t.end;
  const panel=passes[k],items=[...panel.querySelectorAll('.tc-item')];
  for(const [i,e] of t.entries.entries()){
   const item=items[i];
   animate(item,[{opacity:0},{opacity:1}],e.at,245);
   animate(item.querySelector('strong'),[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],e.ready,270);
   const fill=item.querySelector('i');
   if(fill)animate(fill,[{transform:'scaleX(0)'},{transform:'none'}],e.ready,455);
   if(pass.sorted){
    animate(item.querySelector('small'),[{opacity:0},{opacity:1}],t.sort+590,220);
    // The offsets are properties of the grid slot, so a resize during a
    // reorder still maps each country to its own source position.
    animate(item,[{transform:'translate(var(--dx),var(--dy))'},{transform:'none'}],t.sort,830);
   }
  }
  return {...t,items,panel,formula:panel.querySelector('.tc-formula')};
 });
 if(g.phase==='headers'){
  const headings=all('thead th');
  headings.forEach((h,i)=>animate(h,[{background:'#164b40'},{background:'#97600c',offset:.38},{background:'#164b40'}],i*265,710));
  total=headings.length*265+710;
 }
 if(g.phase==='observe'){
  all('table').forEach((el,i)=>animate(el,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],100*i,480));
  total=600;
 }
 const buttons=all('td button');
 let active=-1,lastKey='',finished=false;
 function inspect(k,i){
  const p=plan[k],e=p.entries[i];
  if(!e?.calc)return;
  for(const [key,c] of Object.entries(cells))c.toggleAttribute('data-inspected',e.keys.includes(key));
  p.items.forEach((item,j)=>item.toggleAttribute('data-current',i===j));
  p.formula.textContent=e.calc+(e.result.startsWith('≈')?' ':' = ')+e.result;
 }
 function paint(k,t){
  const pass=g.beats[k],p=plan[k];
  const index=p.entries.findLastIndex(e=>e.at<=t);
  const entry=p.entries[index];
  const taken=entry?Math.min(entry.keys.length,1+Math.floor((t-entry.at)/entry.stride)):0;
  const ready=entry&&t>=entry.ready,settled=t>=p.sort+(pass.sorted?690:0);
  const key=[k,index,taken,ready,settled].join('/');
  if(lastKey===key)return;
  lastKey=key;
  if(k!==active){
   passes.forEach((el,i)=>{
    el.hidden=i!==k;tabs[i].setAttribute('aria-pressed',i===k);
   });
   active=k;
  }
  const done=p.entries.slice(0,Math.max(0,index)).flatMap(e=>e.keys);
  const live=entry?.keys.slice(0,taken)||[];
  // Keep previous columns for cross-checks, but let the current calculation
  // take precedence if it reuses one of the winners as an operand.
  const operands=new Set(p.entries.flatMap(e=>e.keys));
  const keep=new Set(g.beats.slice(0,k).flatMap(b=>b.winners).filter(id=>!operands.has(id)));
  if(settled)for(const id of pass.winners)keep.add(id);
  const selected=settled?(pass.sorted?pass.winners:pass.entries.flatMap(e=>e.keys)):live;
  for(const [id,node] of Object.entries(cells)){
   const state=keep.has(id)?'leader':selected.includes(id)&&!(pass.sorted&&settled)?'focus':done.includes(id)||live.includes(id)?'seen':'';
   node.removeAttribute('data-inspected');
   if(state)node.dataset.hit=state;else delete node.dataset.hit;
  }
  const targets=settled?selected:live;
  all('thead th[data-col]').forEach(h=>h.toggleAttribute('data-lit',targets.some(s=>s.charCodeAt(0)-65===+h.dataset.col)));
  all('tbody tr').forEach(r=>r.firstElementChild.toggleAttribute('data-lit',!!r.querySelector('td[data-hit=focus],td[data-hit=leader]')));
  p.items.forEach((item,i)=>{
   const e=p.entries[i];
   item.toggleAttribute('data-current',!settled&&index===i);
   item.toggleAttribute('data-first',settled&&e.rank===1);
   const badge=item.querySelector('small');
   if(badge)badge.setAttribute('aria-hidden',!settled);
   item.setAttribute('aria-hidden',i>index||i===index&&!ready);
  });
  const focus=settled&&pass.sorted?p.entries.find(e=>e.rank===1):entry;
  const equation=focus?.calc;
  const result=focus?.result;
  const tie=settled&&pass.sorted?p.entries.filter(e=>e.rank===1):[];
  p.formula.textContent=!focus?'':equation&&ready?
   equation+(result.startsWith('≈')?' ':' = ')+result:
   tie.length>1?'並列首位　'+tie.map(e=>e.label).join('、'):
   settled&&pass.sorted?'第 1 位　'+focus.label+'　'+result:
   ready?focus.label+'　'+result:'';
 }
 function seek(t){
  for(const a of animation)a.currentTime=t;
  if(!plan.length)return;
  const i=Math.max(0,plan.findLastIndex(p=>t>=p.start));
  paint(i,t);
  if(t>=total&&!finished){
   finished=true;
   tabs.forEach(b=>b.disabled=false);
   plan.forEach(q=>q.items.forEach((row,i)=>{
    if(!q.entries[i].calc)return;
    row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label',q.entries[i].label+'　'+q.entries[i].result+'　查看算式');
   }));
   root.querySelector('.tc-tabs span').textContent=tabs.length>1?'點選重看各組':'比較結果';
  }
 }
 root.onclick=e=>{
  const item=e.target.closest('[data-inspect]');
  if(finished&&item)return inspect(active,Number(item.dataset.inspect));
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-reset'))buttons.forEach(el=>el.setAttribute('aria-pressed','false'));
  if(b.closest('td'))b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  if(b.hasAttribute('data-review')&&finished){
   const k=Number(b.dataset.review);
   lastKey='';paint(k,plan[k].end);
  }
 };
 root.onkeydown=e=>{
  if(e.target.hasAttribute('data-inspect')&&['Enter',' '].includes(e.key)){
   e.preventDefault();e.target.click();
  }
 };
 seek(reduced?total:0);
 return {duration:reduced?0:total,seek,stop(){root.onclick=root.onkeydown=null;animation.forEach(a=>a.cancel())}};
}
