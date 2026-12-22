import {barCompose} from './bar-art.mjs?v=20';
import {compose} from './motion-art.mjs?v=20';

const ease=x=>1-(1-Math.max(0,Math.min(1,x)))**3;
const sums={
 '8:J+K+L':'4 + 5 + (5–6) ÷ 12 ≈ 9½ 年',
 '8:H+I':'70 − 15 = 55 cm',
 '9:K+J+I+L':'50 + 25 + 15 + 10 = 100%',
 '9:K+J':'½ + ¼ = ¾',
 '9:I+L':'15% + 10% = 25%'
};

// A, A+B and AB mean locate, compare, and follow an authored route.
// Two adjacent labels alone never imply a path, direction or duration.
export function operations(d,program){
 let group='',time=0;
 return program.split(' ').map(code=>{
  const edge=code.length===2;
  const keys=edge?[...code]:code.split('+');
  const cards=keys.map(k=>d.nodes[k]);
  if(cards.some(c=>!c)||(edge&&!d.edges[code]))throw Error('Missing diagram evidence '+d.number+' '+code);
  const [path,en,zh,tag]=d.edges[code]||[null,cards.map(c=>c[4]).join('  ·  '),cards.map(c=>c[5]).join('　／　')];
  const slot=d.number===6?(tag?.slice(0,2)||({H:'日間',I:'夜間',O:'夜間',N:'日間',J:'日間',K:'夜間'})[code]):null;
  if(slot&&slot!==group){time++;group=slot}
  const formula=sums[d.number+':'+code]||'';
  // Route timing controls reading pace only. Opposite flows never accumulate.
  const change=code==='CB'&&d.number===6||code==='MB'&&d.number===2||code==='AC'&&d.number===3;
  const delay=change?900:0;
  const duration=delay+(path?2600:keys.length>1?1650+keys.length*450:1600);
  return {code,keys,cards,tag,path,en,zh,time,formula,duration,delay};
 });
}

function focus(d,beat){
 const {path,cards,code}=beat;
 const boxes=cards.map(([x,y,w,h],j)=>{
  const stroke=path&&j===0?'#b85f00':'#008061';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" stroke="${stroke}" fill="${stroke}" fill-opacity=".09" stroke-width="5"/>`;
 });
 const second=d.number===9&&code==='AB'?'<path d="M361 215L303 262" stroke="#00775c" stroke-width="8" pathLength="1"/>':'';
 const track=path?`<g class="pc-track"><path d="${path}" pathLength="1" stroke="white" stroke-width="13"/>
  <path d="${path}" pathLength="1" stroke="#00775c" stroke-width="8"/>${second}<circle r="10" stroke="#6c4114" stroke-width="2.5" fill="#ffd15d"/></g>`:'';
 return `<g class="pc-step" data-code="${code}" opacity="0">${boxes.join('')}${track}</g>`;
}

function closeup(d,[x,y,w,h,en,zh,stage]){
 const [W,H]=d.size;
 // This is a window onto the very same image, including its original labels.
 return `<div class="pc-card"><div class="pc-window"><div style="aspect-ratio:${w}/${h};width:min(100cqw,${100*w/h}cqh)">
  <img alt="" draggable="false" src="${d.reference}" style="width:${100*W/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></div></div>
  <strong lang="en">${en}</strong><small>${stage?'第 '+stage+' 步　':''}${zh}</small></div>`;
}
function detail(d,b){
 const {cards,tag,path,en,zh,formula}=b;
 const title=(d.number===3&&['AB','AC'].includes(b.code)?tag+' · 兩者擇一':tag)||(path?'沿圖追蹤':cards.length>1?'並列核對':'定位標示');
 const join=path&&b.code!=='OO'?'<span class="pc-arrow">→</span>':'';
 const images=(b.code==='OO'?cards.slice(0,1):cards).map(c=>closeup(d,c)).join(join);
 return `<div class="pc-tag">${title}</div><div class="pc-pair" data-count="${cards.length}">${images}</div>
  <div class="pc-explain">${path?`<strong lang="en">${en}</strong><span>${zh}</span>`:''}${formula?`<b>${formula}</b>`:''}</div>`;
}
export function figure(d,g){
 const [w,h]=d.size,active=g.beats.length>0;
 const first=g.phase==='observe';
 const flour=d.number===5&&g.beats.some(b=>['IB','J+G'].includes(b.code));
 const production=flour?['AB','BC','CD','DE','EF','FG','GH'].map(k=>
  `<path d="${d.edges[k][0]}" stroke="#20775f" stroke-opacity=".42" stroke-width="4"/>`).join(''):'';
 const key=d.number===9&&g.beats.some(b=>b.code.includes('+')&&b.keys.every(k=>'IJKL'.includes(k)))?
  '<b class="pc-key">水泥 15%　沙 25%　碎石 50%　水 10%</b>':'';
 const action=active?`<div class="pc-reading" aria-live="polite" aria-atomic="true"></div>
  <div class="pc-keys"><button data-do="earlier" aria-label="上一個圖示">‹</button>
   <div><span></span><progress max="${g.beats.length}" value="1"></progress></div>
   <button data-do="later" aria-label="下一個圖示">›</button></div>`:
  `<div class="pc-task"><small>${first?'TASK 1　 /　 讀題':'YOUR TURN　 /　 先試一試'}</small>
   <strong lang="${first?'en':'zh-Hant'}">${first?d.question:'先在圖中找出證據'}</strong>
   <p>${first?'讀出主題，在圖上點出相關位置。':'點按原圖可標記位置。說出選擇的理由，再按下一步。'}</p>
   <button data-do="clear-pins" hidden>清除標記</button></div>`;
 return `<div class="pc-root" data-phase="${g.phase}">
   <div class="pc-paper">
    <div class="pc-sheet" style="aspect-ratio:${w}/${h};width:min(100cqw,${100*w/h}cqh)">
     <img src="${d.reference}" alt="${d.question}" draggable="false">
     <svg viewBox="0 0 ${w} ${h}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${production}${g.beats.map(b=>focus(d,b)).join('')}</svg>
    </div>
   </div>
   <section class="pc-side"><div class="pc-toolbar"><span>${key||(active?'讀圖順序':'觀察原圖')}</span><button data-do="source">放大原圖 ↗</button></div>
    ${action}</section>
  </div>`;
}

function annotate(root,sheet){
 const svg=sheet.querySelector('svg'),clear=root.querySelector('[data-do=clear-pins]');
 sheet.onclick=event=>{
  const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const pin=document.createElementNS(svg.namespaceURI,'circle');
  for(const [k,v] of Object.entries({cx:point.x,cy:point.y,r:24,fill:'#ffd36d55',stroke:'#a35c06','stroke-width':6}))pin.setAttribute(k,v);
  svg.append(pin);clear.hidden=false;
 };
 clear.onclick=()=>{svg.replaceChildren();clear.hidden=true};
}

export function processCompose(stage,scene,panels,reduced,replay,backwards,render){
 const g=scene.graphic;
 if(g.type==='scopeCard'||g.type==='testCard')return barCompose(stage,scene,panels,reduced,replay,backwards,render);
 if(g.type!=='process')return compose(stage,scene,panels,reduced,replay,backwards,render);
 // Retain the decoded source and fade the last reading only on adjacent
 // evidence views. No stale cues on an unmarked prediction or replay.
 const old=stage.querySelector('.pc-sheet');
 stage.dataset.scene=g.type;
 stage.innerHTML=render(g);stage.scrollTop=0;
 const root=stage.firstElementChild,sheet=root.querySelector('.pc-sheet'),img=sheet.querySelector('img');
 const svg=sheet.querySelector('svg'),{beats}=g;
 if(old)img.replaceWith(old.querySelector('img'));
 const source=sheet.querySelector('img');
 function unavailable(){
  root.classList.add('pc-failed');
  root.querySelector('.pc-paper').textContent='原圖未能載入。請檢查網絡，或開啟「完整分析」閱讀步驟。';
 }
 source.onerror=unavailable;
 if(source.complete&&!source.naturalWidth)unavailable();
 if(!beats.length){
  annotate(root,sheet);
  return {duration:reduced?0:350,seek(){},stop(){}};
 }
 const d={number:Number(root.closest('[data-process]')?.dataset.process),reference:source.getAttribute('src'),size:[svg.viewBox.baseVal.width,svg.viewBox.baseVal.height]};
 const groups=[...svg.querySelectorAll('.pc-step')].map(el=>({
  el,boxes:[...el.querySelectorAll('rect')],track:el.querySelector('.pc-track'),path:el.querySelector('path'),dot:el.querySelector('circle')
 }));
 const readout=root.querySelector('.pc-reading'),counter=root.querySelector('.pc-keys span'),meter=root.querySelector('progress');
 const prev=root.querySelector('[data-do=earlier]'),next=root.querySelector('[data-do=later]');
 let trail;
 if(old&&!replay&&!backwards&&!reduced&&g.phase!=='locate'&&!root.closest('[data-process="6"]')){
  trail=old.querySelector('svg:last-child');
  if(trail){trail.querySelectorAll('circle').forEach(c=>c.remove());sheet.insertBefore(trail,svg)}
 }
 let duration=0,active=-1,panes,arrow,caption;
 const starts=beats.map(b=>{const pos=duration;duration+=b.duration;return pos});
 function paint(index,t){
  const b=beats[index];
  if(trail){
   const blend=ease((t+starts[index])/520);
   if(blend===1){trail.remove();trail=null}
   else trail.style.opacity=String(1-blend);
  }
  if(active!==index){
   active=index;
   root.dataset.active=b.code;
   readout.innerHTML=detail(d,b);
   panes=readout.querySelectorAll('.pc-card');
   arrow=readout.querySelector('.pc-arrow');caption=readout.querySelector('.pc-explain');
   counter.textContent='讀圖 '+(index+1)+' / '+beats.length;
   prev.disabled=index===0;next.disabled=index===beats.length-1;
   for(const [j,{el,track,boxes,dot}] of groups.entries()){
    const keep=j<index&&beats[j].time===b.time;
    el.setAttribute('opacity',j===index?'1':keep?'.46':'0');
    if(!keep)continue;
    // Keep completed routes, including the first arm of a fork, without
    // retaining a moving marker or suggesting both flows are simultaneous.
    boxes.forEach(box=>box.setAttribute('opacity',track?'.38':'.75'));
    if(track){track.style.strokeDashoffset='0';dot.style.opacity='0'}
   }
  }
  const {boxes,track,path,dot}=groups[index];
  const elapsed=t;
  t=Math.max(0,t-b.delay);
  const progress=ease((t-385)/775);
  if(path){
   track.style.strokeDasharray='1 1';track.style.strokeDashoffset=String(1-progress);
   const point=path.getPointAtLength(progress*path.getTotalLength());
   dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y);
   dot.style.opacity=String(ease((t-300)/180)*(1-ease((t-1090)/190)));
   if(arrow)arrow.style.opacity=String(progress);
  }
  boxes.forEach((box,j)=>{
   const f=ease((t-(path?j*900:j*280))/365);
   box.setAttribute('opacity',f);
   if(panes[j]){
    panes[j].style.opacity=String(f);
    panes[j].style.transform='translateY('+(1-f)*7+'px)';
   }
  });
  const finish=ease((t-(path?1050:boxes.length*270))/370);
  caption.style.opacity=String(finish);
  meter.value=index+Math.min(1,elapsed/b.duration);
 }
 function seek(time){
  const i=reduced?0:Math.max(0,starts.findLastIndex(x=>time>=x));
  paint(i,reduced?beats[i].duration:time-starts[i]);
 }
 seek(0);
 return {duration:reduced?0:duration,seek,stop(){},
  stepBy(delta){
   const i=Math.max(0,Math.min(beats.length-1,active+delta));
   paint(i,beats[i].duration-1);
   return reduced?0:starts[i]+beats[i].duration-1;
  }};
}
