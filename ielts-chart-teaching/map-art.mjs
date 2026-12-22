import {barCompose} from './bar-art.mjs?v=20';
import {compose} from './motion-art.mjs?v=20';

const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>1-(1-clamp(t))**3;
const svgNS='http://www.w3.org/2000/svg';
export function operations(d,program,side='*'){
 return program.split(' ').map(key=>{
  const marks=d.sites[key]?.map((m,k)=>side==='*'||side==='AB'[k]?m:null);
  if(!marks||!marks.some(Boolean))throw Error('Unmapped site '+key);
  const labels=marks.map(m=>m?.[0]||'');
  const anchor=d.anchors.split(' ').includes(key);
  const route=marks.some(m=>m&&/^[~!]/.test(m[1]));
  const gates=key==='countA'||key==='countB'?marks.find(Boolean)[1].match(/M/g).length:0;
  return {key,marks,labels,anchor,route,gates,en:labels.join(' / '),duration:gates?gates*325+940:route?2600:anchor?1450:2050};
 });
}

// Only the overlay changes. Reuse the original plan with its own crop, scale
// and margins. A route (~ solid, ! broken) is never inferred from two labels.
function mark(beat,k,i){
 const item=beat.marks[k];
 if(!item)return '';
 const [label,shape]=item,path=shape.replace(/^[~!]/,''),route=path!==shape;
 const colour=beat.anchor?'#31659e':k?'#007358':'#9a5009';
 const dash=shape[0]==='!'?'13 8':beat.anchor?'4 6':'';
 // SVG restarts the dash pattern at every move command. Give each
 // disconnected stroke its own mask so the count and drawing agree.
 const strokes=path.match(/M[^M]+/g);
 const id='mp-'+k+'-'+i;
 return `<g data-key="${beat.key}" data-index="${i}" class="mp-mark" opacity="0">
  <title>${label}</title>
  <defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="2000">
   ${strokes.map(d=>`<path d="${d}" fill="none" stroke="white" stroke-width="28" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join('')}
  </mask></defs>
  ${route||beat.gates?'':'<path d="'+path+'" stroke="none" fill="'+colour+'" fill-opacity=".14"/>'}
  <g mask="url(#${id})">
   <path d="${path}" stroke="#fff" stroke-width="${route?11:8}"/>
   <path d="${path}" stroke="${colour}" stroke-width="${route?7:5}" ${dash?'stroke-dasharray="'+dash+'"':''}/>
  </g>
  <circle r="8" stroke="#664317" stroke-width="2" fill="#ffdc80" opacity="0"/>
 </g>`;
}
function plan(d,g,k){
 // A second fixed viewport keeps the small airport symbols readable
 // without changing the scale of either original plan.
 const inset=d.number===5&&g.beats.length?(g.beats.some(b=>['left','right','pier','fork','countA','countB','train','totals'].includes(b.key))?
   (k?'554 169 431 319':'82 169 431 319'):(k?'554 470 431 310':'82 470 431 310')):'';
 const letter=k?'B':'A',crop=d.crops[k];
 return `<section class="mp-plan${inset?' mp-detail':''}" data-panel="${letter}"><div class="mp-date"><b>${letter}</b> ${d.dates[k]}</div>
  <div class="mp-window" tabindex="0" role="group" aria-label="${letter} · ${d.dates[k]}，放大後可用方向鍵平移">
   <svg viewBox="${crop.join(' ')}" role="img" aria-label="${d.site} · ${d.dates[k]}" preserveAspectRatio="xMidYMid meet" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs><clipPath id="plan-${k}"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}"/></clipPath></defs>
    <g id="mp-drawing-${k}" clip-path="url(#plan-${k})"><image width="${d.size[0]}" height="${d.size[1]}" href="${d.reference}"/>
     ${g.beats.map((b,i)=>mark(b,k,i)).join('')}<g class="mp-pins"></g>
    </g>
   </svg>
  </div>${inset?`<div class="mp-inset" aria-hidden="true"><small>局部放大</small><svg viewBox="${inset}" fill="none"><use href="#mp-drawing-${k}"/></svg></div>`:''}</section>`;
}
export function figure(d,g){
 const active=g.beats.length>0,first=g.phase==='observe';
 const key=d.number===9&&active&&!['reveal','locate'].includes(g.phase)?
  '<div class="mp-filter" role="group" aria-label="活動分類"><button data-filter="all" aria-pressed="true">全部</button><button data-filter="kept" aria-pressed="false">用途延續</button><button data-filter="new" aria-pressed="false">新增用途</button></div>':'';
 const strip=active?`<button data-do="earlier" aria-label="上一組標記">‹</button>
  <div class="mp-read" aria-live="polite" aria-atomic="true"><span></span><small></small><span></span></div>
  <button data-do="later" aria-label="下一組標記">›</button>`:
  `<div class="mp-task">${first?d.question:'先說出判斷準則，再點圖標記證據。'}</div><button data-clear>清除</button>`;
 return `<div class="mp-root" data-phase="${g.phase}" data-side="${g.side}" data-view="both">
  <div class="mp-controls">${key||'<strong>'+d.site+'</strong>'}<div role="group" aria-label="選擇圖幅">
  <button data-viewmode="both" aria-pressed="true">並排</button><button data-viewmode="A" aria-label="A · ${d.dates[0]}" aria-pressed="false">A　${d.dates[0]}</button><button data-viewmode="B" aria-label="B · ${d.dates[1]}" aria-pressed="false">B　${d.dates[1]}</button></div>
  <div role="group" aria-label="查看原圖"><button data-zoom="-1" aria-label="縮小">−</button><button data-zoom="0" aria-label="重設視野">1×</button><button data-zoom="1" aria-label="放大">＋</button><button data-do="source">原圖</button></div></div>
  <div class="mp-pair">${plan(d,g,0)}${plan(d,g,1)}</div>
  <div class="mp-strip">${strip}</div>
  ${active?'<table class="mp-text"><caption>按次序讀圖</caption><thead><tr><th>'+d.dates[0]+'</th><th>'+d.dates[1]+'</th></tr></thead><tbody>'+g.beats.map(b=>'<tr>'+b.labels.map(l=>'<td>'+(l||'本步略過')+'</td>').join('')+'</tr>').join('')+'</tbody></table>':''}
 </div>`;
}

// Normalised pan preserves the inspected area when switching between A and B.
// The two images are never superimposed. The overlays always share the image CTM.
function inspection(root,svg,active){
 const crops=svg.map(el=>el.getAttribute('viewBox').split(' ').map(Number));
 let z=1,x=.5,y=.5,drag;
 function update(){
  const bound=a=>Math.min(1-.5/z,Math.max(.5/z,a));
  x=bound(x);y=bound(y);
  svg.forEach((s,i)=>{
   const [a,b,w,h]=crops[i];
   s.setAttribute('viewBox',[a+(x-.5/z)*w,b+(y-.5/z)*h,w/z,h/z].join(' '));
  });
  root.querySelector('[data-zoom="0"]').textContent=z+'×';
  root.querySelector('[data-zoom="-1"]').disabled=z===1;
  root.querySelector('[data-zoom="1"]').disabled=z===5;
  root.classList.toggle('mp-magnified',z>1);
 }
 const clear=root.querySelector('[data-clear]');
 if(clear)clear.onclick=()=>svg.forEach(s=>s.querySelector('.mp-pins').replaceChildren());
 for(const b of root.querySelectorAll('[data-viewmode]'))b.onclick=()=>{
  root.dataset.view=b.dataset.viewmode;
  for(const t of root.querySelectorAll('[data-viewmode]'))t.setAttribute('aria-pressed',t===b);
 };
 for(const b of root.querySelectorAll('[data-zoom]'))b.onclick=()=>{
  const v=Number(b.dataset.zoom);
  z=v?Math.min(5,Math.max(1,z+v)):1;
  update();
 };
 svg.forEach((s,i)=>{
  const [a,b,w,h]=crops[i];
  const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());
  function pin(p){
   if(active||p.x<a||p.x>a+w||p.y<b||p.y>b+h)return;
   const el=document.createElementNS(svgNS,'circle');
   for(const [k,v] of Object.entries({cx:p.x,cy:p.y,r:14,stroke:'#854900','stroke-width':4,fill:'#ffda5e77'}))el.setAttribute(k,v);
   s.querySelector('.mp-pins').append(el);
  }
  s.onpointerdown=e=>{
   if(!e.isPrimary)return;
   drag={id:e.pointerId,p:pt(e),cx:e.clientX,cy:e.clientY};s.setPointerCapture(e.pointerId);
  };
  s.onpointermove=e=>{
   if(drag?.id!==e.pointerId||z===1)return;
   const p=pt(e);
   x+=(drag.p.x-p.x)/w;y+=(drag.p.y-p.y)/h;update();
  };
  s.onpointerup=e=>{
   if(drag?.id===e.pointerId&&Math.hypot(drag.cx-e.clientX,drag.cy-e.clientY)<5)pin(pt(e));
   drag=null;
  };
  s.onpointercancel=()=>{drag=null};
  s.parentElement.onkeydown=e=>{
   if(['Enter',' '].includes(e.key)&&!active){e.preventDefault();pin({x:a+w*x,y:b+h*y});return}
   if(z===1||!e.key.startsWith('Arrow'))return;
   e.preventDefault();
   x+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*.15/z;
   y+=((e.key==='ArrowDown')-(e.key==='ArrowUp'))*.15/z;
   update();
  };
  s.querySelector('image').onerror=()=>{
   s.parentElement.textContent='未能載入地圖。請按「原圖」重試，或開啟「完整分析」。';
  };
 });
 update();
}

export function mapCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(g.type==='scopeCard'||g.type==='testCard')return barCompose(stage,scene,panels,reduced,replay,backwards,render);
 if(g.type!=='map')return compose(stage,scene,panels,reduced,replay,backwards,render);
 const previous=stage.querySelector('.mp-root');
 stage.dataset.scene='map';
 stage.innerHTML=render(g);stage.scrollTop=0;
 const root=stage.firstElementChild,svg=[...root.querySelectorAll('.mp-window svg')],beats=g.beats;
 inspection(root,svg,beats.length>0);
 if(!beats.length)return {duration:0,seek(){},stop(){}};
 // Preserve the previous focus through a forward cut while registering the
 // next outline. Never carry a selection back to a prediction or replay.
 const ghosts=[];
 // The function key is a separate inspection layer. Give each new service
 // its own pin. Sharing an address alone does not imply continuity of use.
 const functions={kept:[[[131,213],[73,120],[30,358],[339,103],[340,433]],[[109,776],[78,653],[361,713],[346,630],[348,941]]],new:[[],[[540,650],[683,637],[851,925]]]};
 for(const btn of root.querySelectorAll('[data-filter]'))btn.onclick=()=>{
  const choice=btn.dataset.filter;
  root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  svg.forEach((s,i)=>{
   const pins=s.querySelector('.mp-pins');pins.replaceChildren();
   for(const [x,y] of functions[choice]?.[i]||[]){
    const pin=document.createElementNS(svgNS,'path');
    pin.setAttribute('d',choice==='kept'?'M'+(x-9)+' '+y+'a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z':'M'+x+' '+(y-11)+'l11 11 -11 11 -11 -11Z');
    pin.setAttribute('stroke','#fff');pin.setAttribute('stroke-width','3');
    pin.setAttribute('fill',choice==='kept'?'#23559b':'#9a5009');pins.append(pin);
   }
  });
 };
 if(previous&&!reduced&&!backwards&&!replay&&g.phase!=='locate'&&previous.dataset.view==='both'&&!previous.classList.contains('mp-magnified')){
  previous.querySelectorAll('.mp-window svg').forEach((s,k)=>{
   for(const el of s.querySelectorAll('.mp-mark[opacity="1"]')){
    if(el.dataset.key===beats[0].key)continue;
    const ghost=el.querySelector('g[mask]').cloneNode(true);
    ghost.removeAttribute('mask');svg[k].querySelector('.mp-pins').before(ghost);ghosts.push(ghost);
   }
  });
 }
 let active=-1,duration=0;
 const starts=beats.map(b=>{const start=duration;duration+=b.duration;return start});
 const rows=beats.map((b,i)=>svg.map(s=>{
  const el=s.querySelector('[data-index="'+i+'"]');
  if(!el)return null;
  const paths=Array.from(el.querySelectorAll('mask path'));
  const lengths=paths.map(path=>path.getTotalLength());
  const total=lengths.reduce((a,b)=>a+b,0);
  const dot=el.querySelector('circle');
  function reveal(progress,follow=false){
   let remaining=progress*(beats[i].gates?paths.length:total);
   paths.forEach((path,j)=>{
    const span=beats[i].gates?1:lengths[j];
    const fraction=progress>=1?1:clamp(remaining/span);
    path.setAttribute('opacity',fraction>0?'1':'0');
    path.setAttribute('stroke-dashoffset',1-fraction);
    if(follow&&remaining>0&&remaining<=span){
     const point=path.getPointAtLength(fraction*lengths[j]);
     dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y);
    }
    remaining-=span;
   });
  }
  return {el,reveal,dot};
 }));
 const labels=root.querySelectorAll('.mp-read span'),index=root.querySelector('.mp-read small');
 const prev=root.querySelector('[data-do=earlier]'),next=root.querySelector('[data-do=later]');
 function paint(n,t){
  const b=beats[n];
  if(ghosts.length){
   const f=ease((starts[n]+t)/520);
   for(const el of ghosts)el.setAttribute('opacity',.58*(1-f));
   if(f===1)ghosts.splice(0).forEach(el=>el.remove());
  }
  if(active!==n){
   index.classList.remove('mp-difference');
   active=n;
   root.dataset.active=b.key;index.textContent=(n+1)+' / '+beats.length;
   prev.disabled=n===0;next.disabled=n===beats.length-1;
   labels.forEach((el,k)=>{el.textContent=b.labels[k]?(k?'B  ':'A  ')+b.labels[k]:''});
   rows.forEach((row,j)=>row.forEach(cell=>{
    if(!cell)return;
    const past=j<n;
    cell.el.setAttribute('opacity',past?'.4':'0');
    cell.dot.setAttribute('opacity','0');
    cell.reveal(past?1:0);
   }));
  }
  rows[n].forEach((cell,k)=>{
   if(!cell)return;
   const {el,reveal,dot}=cell;
   const local=t-(k&&b.marks[0]?(b.route?760:365):0);
   if(b.gates){
    const count=Math.min(b.gates,1+Math.floor(local/325));
    const progress=clamp((local%325)/210);
    el.setAttribute('opacity','1');
    reveal(local>=325*b.gates?1:(count-1+progress)/b.gates);
    const text=(k?'B':'A')+' · '+(local>=b.gates*325?b.labels[k]:'閘口 '+count);
    if(labels[k].textContent!==text)labels[k].textContent=text;
    labels[k].style.opacity='1';
    return;
   }
   if(b.key==='totals'&&k===1){
    const result=local>920;
    const formula=result?'18 − 8 ＝ 10':(n+1)+' / '+beats.length;
    if(index.textContent!==formula)index.textContent=formula;
    index.classList.toggle('mp-difference',result);
   }else if(b.key!=='totals')index.classList.remove('mp-difference');
   const f=clamp(local/(b.route?700:b.anchor?350:440));
   const u=f*f*(3-2*f);
   el.setAttribute('opacity',ease(local/210));
   reveal(u,b.route);
   dot.setAttribute('opacity',b.route&&u>0&&u<1?'1':'0');
   labels[k].style.opacity=ease((local-230)/330);
  });
 }
 function seek(t){
  const i=reduced?beats.length-1:Math.max(0,starts.findLastIndex(x=>t>=x));
  paint(i,reduced?beats[i].duration:t-starts[i]);
 }
 seek(0);
 return {duration:reduced?0:duration,seek,stop(){},stepBy(delta){
  const i=Math.max(0,Math.min(beats.length-1,active+delta));
  paint(i,beats[i].duration-1);
  return reduced?0:starts[i]+beats[i].duration-1;
 }};
}
