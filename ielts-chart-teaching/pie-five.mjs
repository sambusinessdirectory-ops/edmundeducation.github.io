import {essay,analysis} from './pie-five-text.mjs';

const chapters = [[0,'Introduction'],[3,'Overview'],[9,'Body 1'],[12,'Body 2'],[15,'範文']];
const all = [0,1,2,3], yemen = [0,1], italy = [2,3], baseline = [0,2];
const ages = ['0–14','15–59','60+'];
const colors = ['#138367','#405f84','#dd9225'];
// Panel indices follow the source chart. Each frame is independently replayable.
const steps = [
 ['先認清四個圓餅圖',all,null,'橫看年份，直看國家','兩個國家各有兩張圖。2000 年是已有的數據，2050 年是預測。','先看圖例。三種顏色代表三個年齡組別，每張圖合計 100%。',0,'pie charts',[0,1]],
 ['把題目改寫成英文',all,null,'ages of the populations → age profiles','題目問的是兩地的人口年齡分布。','用 age profiles 概括三個年齡組別。動詞 compare 同時點出跨國、跨年比較。',0,'age profiles',[0,2]],
 ['組合 Introduction',all,null,'圖表類型 → 比較對象 → 時間','題目中的 projections for 2050 告訴我們，第二個年份屬預測。','先寫圖表類型和動詞，再交代比較對象、國家及年份。細節數字留給正文。',0,'show projections for 2050',[1,2]],
 ['哪一國的兒童比例較高？',baseline,0,'2000 年 · 兒童佔比相差 35.8 個百分點','葉門兒童佔超過一半，意大利只有 14.3%。','兩地差距很大，所以我用 markedly 加強 younger 的語氣。',1,'markedly younger',[3]],
 ['再看 60 歲以上人口',baseline,2,'2000 年 · 意大利的長者佔比高出 20.5 個百分點','葉門的長者只佔 3.6%，意大利卻佔 24.1%。','從年齡結構的另一端驗證，葉門的兒童佔比較高、長者佔比較低。兩項證據支持同一結論。',1,'younger population than Italy',[3]],
 ['到了 2050 年，結論仍成立嗎？',[1,3],0,'預測 · 葉門的兒童佔比仍較高，長者佔比仍較低','葉門兒童佔 37.0%，意大利佔 11.5%。長者的比例分別為 5.7% 和 42.3%。','葉門本身也會老化，但與意大利相比仍較年輕。this 指的就是這個相對關係。',1,'remain the case',[4]],
 ['兩國有甚麼共同變化？',all,0,'兒童佔比下降 · 葉門 −13.1，意大利 −2.8 個百分點','換個方向，沿每一行由左至右看。葉門由 50.1% 降至 37.0%，意大利由 14.3% 降至 11.5%。','兩地跌幅不同，方向一致。Overview 可以把它們合併成一個趨勢。',2,'the share of children will decline',[5]],
 ['哪一組的增長最突出？',all,2,'長者佔比上升 · 葉門 +2.1，意大利 +18.2 個百分點','葉門的增長主要集中於 15–59 歲組別。意大利的長者比例則由 24.1% 升至 42.3%。','兩國都會老化。用 especially 點出全題最明顯的變化，避免讓讀者誤以為每個較年長組別都上升。',2,'especially those aged 60 and above in Italy',[6]],
 ['把兩個方向寫成 Overview',all,null,'① 葉門相對年輕　② 兩國同時老化','先跨國比較，再看各國隨時間的變化。','用 However 把兩點接起來。葉門相對年輕，仍可同時出現人口老化。概述保留大方向，省去細節數字。',[1,2],'However',[3,4,5,6]],
 ['正文按國家分段',all,null,'第一段寫葉門，第二段寫意大利','每一行都顯示同一個國家在兩個年份的人口結構。','按國家分組，讀者可以在同一段內看到起點、變化和預測結果。',[3,6],'In Yemen',[7]],
 ['葉門：剛好超過一半',yemen,0,'2000 年 · 50.1% 比 46.3% 高 3.8 個百分點','2000 年，兒童是最大組別，僅略高於工作年齡人口。','50.1% 很接近一半，用 just over half。再以 slightly exceeding 比較第二大組別。',3,'just over half',[8]],
 ['葉門：最大組別逆轉',yemen,1,'排名交替 · 0–14 歲 → 15–59 歲','工作年齡人口由 46.3% 增至 57.3%，兒童比例則降至 37.0%。','reverse 指兩組排名互換。最後補充長者由 3.6% 增至 5.7%，整體佔比仍小。',[4,5],'forecast to reverse',[9]],
 ['意大利：先寫主題句',italy,1,'2000 年 · 61.6% ＞ 24.1% ＞ 14.3%','意大利的工作年齡人口最多，長者比例也高於兒童。回看葉門，兒童已佔 50.1%。','用 far older structure 接回上一段，再按比例由大至小報告三組數據。only 突出兒童佔比低。',[6,7],'far older structure',[10,11]],
 ['意大利：兩個比例有多接近？',italy,2,'2050 年 · 46.2% 與 42.3% 只差 3.9 個百分點','長者由 24.1% 增至 42.3%，工作年齡人口則由 61.6% 降至 46.2%。','surge 描述長者的大幅增長。close to 補充兩組在 2050 年的距離，工作年齡人口仍佔首位。',8,'close to',[12]],
 ['用 whereas 對比升跌幅度',italy,0,'長者 +18.2 個百分點　｜　兒童 −2.8 個百分點','意大利的兒童比例由 14.3% 降至 11.5%，跌幅遠小於長者的升幅。','surge 和 shrink slightly 分別表達變化方向及幅度。用 whereas 把兩者放在同一句，對比就更清楚。',8,'shrink slightly',[13]],
 ['回看完整 Band 9 範文',all,null,'點選英文句子，重看對應的圖表證據','從圖表找證據，再看每句英文如何表達比較。','',[], '',[]]
];

const routes = [[2],[3,5],[6,7],[10],[11],[11],[12],[12],[13,14]];
function essayLinks(ids) {
 return ids.map(i=>{
  const cut = [null,', and this',', while older',null,null,null,null,null,', whereas'][i];
  const at = cut ? essay[i].indexOf(cut)+2 : essay[i].length;
  return [essay[i].slice(0,at),essay[i].slice(at)].map((part,j)=>part?
   `<button class="pf-link" data-go="${routes[i][j]}">${part.trim()}</button>`:'').join(' ').trim();
 }).join(' ');
}

function chartCard(panel) {
 const [country,year]=panel.title.split(' · ');
 return `<section class="pf-card"><div>${country} <b>${year}</b>${year==='2050'?' <small>預測</small>':''}</div>
 <svg viewBox="-102 -102 204 204" role="img" aria-label="${panel.title} · ${panel.values.map((v,i)=>ages[i]+' '+v+'%').join(', ')}">
 ${colors.map(()=>'<path stroke="#fffef7" stroke-width="2.2"/>').join('')}
 <text text-anchor="middle" y="2"></text><text text-anchor="middle" y="24"></text></svg>
 <div class="pf-values">${panel.values.map((v,i)=>`<span style="--tone:${colors[i]}">${v.toFixed(1)}%</span>`).join('')}</div></section>`;
}

function draw(card,values,focus,progress) {
 let angle=-Math.PI/2;
 const point=(r,a)=>[r*Math.cos(a),r*Math.sin(a)].join(',');
 card.querySelectorAll('path').forEach((path,i)=>{
  const end=angle+values[i]*Math.PI/50;
  const large=values[i]>50?1:0;
  const r=i===focus?91+6*progress:91;
  path.setAttribute('d',`M${point(r,angle)} A${r} ${r} 0 ${large} 1 ${point(r,end)} L${point(53,end)} A53 53 0 ${large} 0 ${point(53,angle)} Z`);
  path.setAttribute('fill',colors[i]);
  path.style.opacity=focus===null||focus===i?1:1-progress*.75;
  angle=end;
 });
 const [value,label]=card.querySelectorAll('text');
 value.textContent=focus===null?'':values[focus].toFixed(1)+'%';
 label.textContent=focus===null?'':ages[focus]+' 歲';
}

export function openLesson({panels}) {
 const dialog=document.createElement('dialog');
 dialog.id='pie-five';
 dialog.setAttribute('aria-label','Pie Chart 05 · Edmund Sir 動態拆解');
 dialog.innerHTML=`<header><strong>PIE CHART 05 <span>／ Edmund Sir 動態拆解</span></strong>
 <button data-expand aria-pressed="false" aria-label="全螢幕">⛶</button><button aria-label="關閉" data-exit>×</button></header>
 <nav>${chapters.map(([n,name])=>`<button data-go="${n}">${name}</button>`).join('')}</nav>
 <main><section class="pf-stage"><div class="pf-key">${ages.map((a,i)=>`<span style="--tone:${colors[i]}">${a} 歲</span>`).join('')}</div>
 <div class="pf-charts"></div><div class="pf-caption"></div></section>
 <article></article></main>
 <footer><button data-prev>← 上一步</button><button data-replay>↻ 重播動畫</button><span></span><button data-next></button></footer>`;
 document.body.append(dialog);
 const $=selector=>dialog.querySelector(selector);
 const charts=$('.pf-charts'), article=$('article');
 let step=0,frame,returnTo=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function show(index,replay=false) {
  cancelAnimationFrame(frame);
  dialog.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
  step=index;
  const [title,ids,focus,caption,obs,why,sentences,phrase,pages]=steps[index];
  const overview=index===8,summary=index===15;
  const chapter=chapters.filter(([start])=>index>=start).at(-1);
  for(const button of dialog.querySelectorAll('nav button'))button.setAttribute('aria-current',Number(button.dataset.go)===chapter[0]?'step':'false');
  const rects=new Map([...charts.querySelectorAll(".pf-card")].map(card=>[card.dataset.panel,card.getBoundingClientRect()]));
  charts.innerHTML=ids.map(n=>chartCard(panels[n])).join('');
  charts.classList.toggle('pf-four',ids.length===4);
  charts.classList.toggle('pf-group',index===9);
  charts.classList.toggle('pf-plain',overview);
  $('.pf-caption').textContent=caption;
  const modeled=[sentences].flat().map(id=>essay[id].replace(phrase,'<mark>'+phrase+'</mark>')).join(' ');
  const heading=`<small>${chapter[1]}　／　${String(index+1).padStart(2,'0')}</small><h2 aria-live="polite">${title}</h2>`;
  if(summary||overview){
   const groups=summary?[[0],[1,2],[3,4,5],[6,7,8]]:[[1,2]];
   article.innerHTML=heading+`<p>${obs} ${why}</p><small>點選句子重看圖解 ↗</small>`+
    groups.map(group=>`<p class="pf-essay">${essayLinks(group)}</p>`).join('');
  }else{
   article.innerHTML=heading+`<h3>我觀察到甚麼？</h3><p>${obs}</p><h3>為甚麼這樣寫？</h3><p>${why}</p>
   <h3>所以我寫……</h3><blockquote>${modeled}</blockquote>`;
  }
  if(pages.length)article.insertAdjacentHTML('beforeend',`<details><summary>查看完整分析</summary>${pages.map(i=>`<p>${analysis[i].replace(/ (所以我寫|我用|我先寫|然後我|這一句|因為|題目說|葉門：|意大利：|[123]\. )/g,'\n$1')}</p>`).join('')}</details>`);
  if(returnTo!==null)article.querySelector('small').insertAdjacentHTML('afterend','<button data-return>↩ 返回'+(returnTo===15?'範文':'概述')+'</button>');
  $('footer span').textContent=(index+1)+' / '+steps.length;
  $('[data-prev]').disabled=index===0;
  $('[data-next]').textContent=summary?'完成 ✓':'下一步 →';
  dialog.style.setProperty('--progress',((index+1)/steps.length*100)+'%');
  $('main').scrollTop=article.scrollTop=0;
  const cards=[...charts.children];
  if(index===2){
   const chunks=['The pie charts','compare','the age profiles of the populations of Yemen and Italy','in 2000','and show projections for 2050.'];
   $('blockquote').innerHTML=chunks.map(chunk=>`<span class="pf-piece">${chunk}</span>`).join(' ');
  }
  if(index===1){
   $('.pf-caption').innerHTML='ages of the populations　→　<strong class="pf-piece">age profiles</strong>';
  }
  if(index===11 || index===13){
   cards.forEach((card,i)=>{
    const label=index===11?['兒童佔比最高','工作年齡人口佔比最高'][i]:['相差 37.5 個百分點','只差 3.9 個百分點'][i];
    card.insertAdjacentHTML('beforeend',`<small class="pf-rank">${label}</small>`);
    card.classList.add('pf-ranked');
   });
  }
  if(focus!==null || index===9){
   cards.forEach((card,i)=>{
    if(i%2)return;
    const delta=focus===null?0:panels[ids[i+1]].values[focus]-panels[ids[i]].values[focus];
    const direction=index<=5?'↔':index===9?'→':delta>0?'↗':'↘';
    charts.insertAdjacentHTML('beforeend',`<i class="pf-arrow" style="top:${cards.length===2?50:i===0?25:75}%" aria-hidden="true">${direction}</i>`);
   });
  }
  const motion=!reduced.matches;
  const duration=motion?1200:0;
  cards.forEach((card,i)=>{
   const id=ids[i];
   card.dataset.panel=id;
   if(focus!==null)card.querySelectorAll('.pf-values span')[focus].classList.add('pf-active');
   if(!motion)return;
   const from=rects.get(String(id)),to=card.getBoundingClientRect();
   const move=from&&!replay?`translate(${from.x-to.x+(from.width-to.width)/2}px,${from.y-to.y+(from.height-to.height)/2}px) scale(${from.height/to.height})`:'translateY(12px) scale(.95)';
   card.animate([{opacity:from&&!replay?1:0,transform:move},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.22,.8,.25,1)'});
  });
  if(motion){
   dialog.querySelectorAll('.pf-arrow,.pf-rank,.pf-piece').forEach((el,i)=>{
    el.animate([{opacity:0,transform:'translateX(-14px)'},{opacity:1,transform:'translateX(0)'}],
     {duration:500,delay:650+i*190,fill:'backwards'});
   });
   for(const el of article.querySelectorAll('p,blockquote,.pf-essay')) el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:480,delay:el.matches('blockquote')?650:120,fill:'backwards'});
   $('.pf-caption').animate([{opacity:0},{opacity:1}],{duration:400,delay:600,fill:'backwards'});
  }
  const next=$('[data-next]');
  next.disabled=motion;
  const effects=motion?dialog.getAnimations({subtree:true}).filter(a=>a.effect.getComputedTiming().endTime<Infinity):[];
  const start=performance.now();
  function tick(now){
   const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
   const progress=t*t*(3-2*t);
   cards.forEach((card,i)=>{
    const id=ids[i],target=panels[id].values;
    const morph=index===5 || ([6,7,11,13,14].includes(index)&&id%2===1);
    const source=morph?panels[id-1].values:target;
    const values=target.map((v,j)=>source[j]+progress*(v-source[j]));
    draw(card,values,focus,progress);
    if(morph)card.querySelectorAll('.pf-values span').forEach((span,j)=>span.textContent=values[j].toFixed(1)+'%');
   });
   if(t<1||effects.some(a=>a.playState==='running'||a.pending))frame=requestAnimationFrame(tick);
   else next.disabled=false;
  }
  tick(start);
  if(document.activeElement===document.body)$('[data-next]').focus({preventScroll:true});
 }
 function advance(delta){
  if(delta>0&&$('[data-next]').disabled)return;
  if(step+delta>=steps.length)dialog.close();
  else if(step+delta>=0){returnTo=null;show(step+delta);}
 }
 dialog.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-exit'))dialog.close();
  if(b.hasAttribute('data-prev'))advance(-1);
  if(b.hasAttribute('data-next'))advance(1);
  if(b.hasAttribute('data-replay'))show(step,true);
  if(b.hasAttribute('data-expand'))b.setAttribute('aria-pressed',dialog.classList.toggle('pf-full'));
  if(b.hasAttribute('data-return')){const target=returnTo;returnTo=null;show(target);}
  if(b.dataset.go!==undefined){returnTo=b.classList.contains('pf-link')?step:null;show(Number(b.dataset.go));}
 };
 dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(e.key==='ArrowRight'&&e.repeat)return;advance(e.key==='ArrowLeft'?-1:1);}
 };
 dialog.onclose=()=>{cancelAnimationFrame(frame);dialog.remove();document.querySelector('#pie-launch')?.focus({preventScroll:true});};
 dialog.showModal();
 show(0);
}
