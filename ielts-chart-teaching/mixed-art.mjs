import {compose} from './motion-art.mjs?v=21';
import {barCompose} from './bar-art.mjs?v=20';

function wheel(d,p){
 let offset=0;
 const arcs=p.rows.map(({ids:[id]})=>{
  const {value,color}=d.cells[id];
  // The thin seam is centred on the real boundary of each sector.
  const part=`<circle class="mx-color-${color}" data-arc="${id}" cx="60" cy="60" r="47" fill="none" stroke="var(--tone)" stroke-width="23" pathLength="100" stroke-dasharray="${value-.45} ${100.45-value}" stroke-dashoffset="${-.225-offset}" transform="rotate(-90 60 60)"/>`;
  offset+=value;return part;
 }).join('');
 return `<div class="mx-wheel" aria-hidden="true"><svg viewBox="0 0 120 120">${arcs}
 <path class="mx-half" d="M60 0V120" stroke="#16392e" stroke-width="1" stroke-dasharray="2 2"/></svg><strong>100%</strong></div>`;
}

function panel(d,p,k,pick){
 const bars=p.kind==='bar';
 const labels=p.series.length>1?`<div class="mx-series">${p.series.map((key,i)=>`<span class="mx-color-${i}">${key}</span>`).join('')}</div>`:'';
 return `<section class="mx-panel mx-${p.kind}" data-panel="${k}" aria-label="${p.title} · ${p.unit}">
 <div class="mx-head"><strong>${p.title}</strong><small>${p.unit}</small></div>
 ${labels}${p.kind==='pie'?wheel(d,p):''}
 <div class="mx-list" style="--lines:${p.rows.length}">${p.rows.map(({label,ids})=>`<div class="mx-row">
  <span class="mx-label">${label}</span>
  ${ids.map(id=>{
   const c=d.cells[id],tag=pick?'button':'span';
   const description=p.title+' · '+c.key+' · '+label+' · '+c.text+' '+(c.scale==='%'?'':c.scale);
   return `<${tag} ${pick?'type="button" aria-pressed="false"':''} aria-label="${description}" class="mx-cell mx-color-${c.color}" data-cell="${id}">
    ${bars?`<i><u style="width:${c.value/p.max*100}%"></u></i>`:''}<b>${c.text}</b><small></small>
   </${tag}>`;
  }).join('')}</div>`).join('')}</div>
 </section>`;
}

export function figure(d,g){
 const pick=['predict','observe'].includes(g.phase);
 const controls=g.beats.length?`<div class="mx-nav">${g.beats.map((beat,i)=>`<button type="button" data-review="${i}" aria-label="重看第 ${i+1} 組 · ${beat.caption}" disabled>${i+1}</button>`).join('')}</div>
 <div class="mx-steps" aria-live="polite">${g.beats.map(b=>`<div class="mx-pass"><div><small>${b.title}</small><strong>${b.caption}</strong></div><span>${b.formula}</span><b>${b.result}</b></div>`).join('')}</div>`:
 pick?'<span>點選數字，標記你的觀察。</span><button type="button" data-reset>清除</button>':
 `<span>${d.panels.map(p=>p.title+' · '+p.unit).join('　 /　 ')}</span>`;
 return `<div class="mx-board" data-profile="${d.profile}" data-phase="${g.phase}">
 <div class="mx-panels">${d.panels.map((p,k)=>panel(d,p,k,pick)).join('')}</div>
 <div class="mx-band ${g.beats.length?'mx-work':''}">${controls}<button type="button" data-do="source" aria-label="放大查看原題圖">原圖</button></div></div>`;
}

export function mixedCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(g.type!=='mixed'){
  const player=['scopeCard','testCard'].includes(g.type)?barCompose:compose;
  return player(stage,scene,panels,reduced,replay,backwards,render);
 }
 const continuing=stage.dataset.scene==='mixed'&&!replay;
 const previous=continuing&&g.beats.length?
  [...stage.querySelectorAll('.mx-cell:is([aria-pressed=true],[data-state=now])')].map(el=>el.dataset.cell):[];
 stage.scrollTop=0;
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g);
 const root=stage.firstElementChild,all=s=>Array.from(root.querySelectorAll(s));
 const cells=new Map(all('[data-cell]').map(x=>[x.dataset.cell,x]));
 const arcs=new Map(all('[data-arc]').map(x=>[x.dataset.arc,x]));
 const passes=all('.mx-pass'),tabs=all('[data-review]'),animations=[];
 let duration=0,finished=false;
 function tween(el,frames,start,length){
  if(reduced||!el)return;
  const a=el.animate(frames,{duration:length,delay:start,fill:'both',easing:'cubic-bezier(.22,.7,.28,1)'});
  a.pause();a.currentTime=0;animations.push(a);
 }
 if(!continuing&&g.phase==='observe'){
  all('.mx-panel').forEach((p,i)=>tween(p,[{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],i*120,440));
  duration=440+120*(all('.mx-panel').length-1);
 }
 if(g.phase==='headers'){
  all('.mx-head').forEach((el,i)=>tween(el,[{background:'#edf7f1'},{background:'#ffe49b',offset:.4},{background:'#edf7f1'}],i*580,880));
  duration=all('.mx-head').length*580+320;
 }
 for(const id of previous)tween(cells.get(id),[{outline:'2px solid #047555'},{outline:'2px solid transparent'}],0,540);
 // Lift a printed operand from its own cell. Only the chip moves. The
 // plotted quantities, denominator, row labels and result rail stay put.
 const carries=[];
 function carry(origin,goal,text,at,ms){
  const chip=document.createElement('span');
  chip.className='mx-carry';
  chip.setAttribute('aria-hidden','true');
  chip.textContent=text;
  root.append(chip);
  carries.push({chip,origin,goal});
  const from='translate(calc(-50% + var(--x0)),calc(-50% + var(--y0)))';
  const to='translate(calc(-50% + var(--x1)),calc(-50% + var(--y1)))';
  tween(chip,[{opacity:0,transform:from},{opacity:1,transform:from,offset:.12},
   {opacity:1,transform:to,offset:.85},{opacity:0,transform:to}],at,ms);
 }
 function measure(){
  const r=root.getBoundingClientRect();
  for(const {chip,origin,goal} of carries){
   [origin,goal].forEach((el,i)=>{
    const a=el.getBoundingClientRect();
    const edge=chip.offsetWidth/2+3;
    const center=Math.min(r.width-edge,Math.max(edge,a.left+a.width/2-r.left));
    chip.style.setProperty('--x'+i,(center-r.width/2)+'px');
    chip.style.setProperty('--y'+i,(a.top+a.height/2-r.top-r.height/2)+'px');
   });
  }
 }
 const plan=g.beats.map((beat,i)=>{
  const start=duration,interval=beat.ids.length>5?235:400;
  const reveal=start+beat.ids.length*interval+100;
  const pass=passes[i];
  if(!reduced){
   beat.ids.forEach((id,j)=>{
    const cell=cells.get(id),at=start+j*interval;
    const bar=cell.querySelector('u');
    tween(bar||cell.querySelector('b'),[{opacity:.58,transform:'scale(.96)'},{opacity:1,transform:'scale(1.06)',offset:.6},{opacity:1,transform:'none'}],at,interval);
    if(arcs.has(id))tween(arcs.get(id),[{strokeWidth:'23px'},{strokeWidth:'27px',offset:.55},{strokeWidth:'23px'}],at,interval);
    if(['join','cost'].includes(beat.op)&&j<beat.ids.length-1){
     const target=cells.get(beat.ids[j+1]);
     carry(cell,target,beat.op==='cost'?beat.caption.split(' · ')[0]+' · '+cell.querySelector('b').textContent:beat.caption,at+35,interval);
    }else if(['sum','check','diff','fold','rate','above','cost','balance','join'].includes(beat.op)){
     carry(cell,pass.querySelector('span'),cell.querySelector('b').textContent,at+35,interval);
    }
   });
  }
  tween(pass.querySelector('div'),[{opacity:.2,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],start,340);
  tween(pass.querySelector('span'),[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],reveal-270,340);
  tween(pass.querySelector('b'),[{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],reveal,340);
  duration=reveal+(i===g.beats.length-1?640:1240);
  return {start,reveal,end:duration,interval};
 });
 const observer=carries.length?new ResizeObserver(measure):null;
 if(observer){measure();observer.observe(root)}
 let last='';
 function paint(k,t){
  const b=g.beats[k],{start,reveal,interval}=plan[k];
  const count=Math.min(b.ids.length,Math.floor((t-start)/interval)+1);
  const done=t>=reveal,key=k+'/'+count+'/'+done;
  if(key===last)return;
  last=key;
  passes.forEach((el,i)=>{
   el.style.visibility=k===i?'visible':'hidden';
   tabs[i].setAttribute('aria-pressed',k===i);
  });
  const seen=b.ids.slice(0,count);
  const half=b.threshold===50;
  root.toggleAttribute('data-half',half);
  for(const [id,el] of cells){
   const visited=seen.includes(id),current=done?(b.focus.length?b.focus.includes(id):visited):id===seen.at(-1);
   const mode=current?'now':visited?'seen':'rest';
   el.dataset.state=mode;
   const row=el.closest('.mx-row');
   const group=root.dataset.profile==='5'&&id[0]!=='a'&&b.ids.length>=2&&b.ids.length<=4&&['sum','balance'].includes(b.op);
   const index=Number(id.slice(1));
   row.dataset.brace=visited&&group?(index<=2?'plus':'minus'):'';
   const arc=arcs.get(id);
   if(arc){
    arc.style.opacity=mode==='rest'?.29:mode==='seen'?.67:1;
    el.closest('.mx-pie').querySelector('.mx-wheel strong').textContent=half&&visited?'50%':'100%';
   }
   const badge=el.querySelector('small');
   badge.textContent=done&&b.marks[id]?'#'+b.marks[id]:'';
   if(b.op==='count'&&visited)badge.textContent=el.querySelector('b').textContent.startsWith('−')?'↓':'↑';
  }
 }
 function seek(t){
  const time=reduced?duration:Math.min(t,duration);
  for(const a of animations)a.currentTime=time;
  if(plan.length)paint(Math.max(0,plan.findLastIndex(p=>p.start<=time)),time);
  if(finished!==(time>=duration)){
   finished=time>=duration;
   tabs.forEach(b=>b.disabled=!finished);
  }
 }
 function mark(el,v){
  el.setAttribute('aria-pressed',String(v));
  const arc=arcs.get(el.dataset.cell);
  if(arc)arc.classList.toggle('mx-picked',v);
 }
 root.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.hasAttribute('data-reset'))for(const el of cells.values())mark(el,false);
  if(btn.hasAttribute('data-cell'))mark(btn,btn.getAttribute('aria-pressed')!=='true');
  if(finished&&btn.hasAttribute('data-review')){
   const k=Number(btn.dataset.review);
   paint(k,plan[k].end);
  }
 };
 seek(0);
 return {duration:reduced?0:duration,seek,stop(){observer?.disconnect();root.onclick=null;animations.forEach(a=>a.cancel())}};
}
