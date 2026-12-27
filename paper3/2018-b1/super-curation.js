/* Navigation, reversible projections and five independent learner workspaces. */
(() => {
  'use strict';
  const B=window.B1, {stages,records}=B;
  const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)];
  const root=document.body, launch=$('#curation-launch'), zh=$('#toggle-zh');
  const headings=['','任務指示','資料分類','聆聽錄音','逐句取證','三項寫作'];
  const info=['','找出每項工作的讀者、文體、內容和指定來源。','先按標題分類，逐句閱讀時再核實。','按欄記下要點，再逐句核對訪問。','按任務追查原文，區分提問、建議和最後決定。','先用原答題簿練習，再對照範例與原文。'];
  const NS='edmund-paper3-2018-b1-curation-v1', version=1;
  const fields=all('[data-note]:not([data-note^="3-"]), [data-read]');
  const fieldId=f=>f.dataset.note??'read-'+f.dataset.read;
  const checkedField=f=>f.type==='radio'||f.type==='checkbox';
  const entry=new URL(location.href);
  let isOpen=false, writable=true, active=0, activeTarget, statusTimer, lastFocus, nextLock=false;
  let bankFilter='', bankSig='', historyBack=null;
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich=str=>esc(str).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em lang="en">$1</em>');
  const badge=t=>`<span class="b1-tag" data-task="${t}">Task ${t} · 第 ${5+'ABC'.indexOf(t)} 題</span>`;
  const recordRef=id=>{
    const r=records[id];
    if(!r)return '';
    return r.time?`${esc(r.speaker)} · 原錄音 ${r.time}`:r.page>9?`答題簿第 ${r.page-9} 頁`:`資料簿第 ${r.page} 頁`;
  };
  function analysis(id){
    const r=typeof id==='string'?records[id]:id;
    if(!r)return '';
    return `<article class="b1-analysis" data-analysis="${r.id}"><small>${recordRef(r.id)}</small>
      ${r.excerpt?`<blockquote lang="en">${esc(r.excerpt)}</blockquote>`:''}
      ${r.visual?`<p class="b1-visual" lang="en">${esc(r.visualDescription)}</p>`:''}
      <p class="b1-zh">${esc(r.zh)}</p><p class="b1-type" data-type="${r.type}">${esc(r.typeLabel)}</p>
      <p><b>作答決定</b>　${esc(r.decision)}</p>
      ${r.analysis.map((v,i)=>`<h3>${esc(r.prompts[i])}</h3><p>${rich(v)}</p>`).join('')}</article>`;
  }
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box=document.createElement('div');
  box.id='b1-shell';
  box.hidden=true;
  box.innerHTML=`
    <nav id="b1-rail" aria-label="五個學習階段">
    ${headings.slice(1).map((word,n)=>`<button type="button" data-stage="${n+1}"><strong>${n+1}</strong><b>${word}</b><small></small></button>`).join('')}</nav>
    <section id="b1-dock" aria-label="Super Curation 教學">
      <div class="b1-head"><b>SUPER CURATION · 2018 B1 · <span id="b1-part"></span></b>
        <button id="b1-fold" aria-label="收合或展開教學" aria-expanded="true">收合</button><button id="b1-close" aria-label="關閉 Super Curation">×</button></div>
      <div class="b1-actions"><button id="b1-prev">← 上一步</button><button id="b1-help">需要更多協助</button><button id="b1-next">下一步 →</button></div>
      <div class="b1-dock-tools">
        <div class="b1-intro"><span></span><button id="b1-star" aria-label="加入書籤" title="加入書籤">☆</button></div>
        <div class="b1-picks"><label>跳至步驟<select id="b1-jump"></select></label><label>書籤<select id="b1-marks"></select></label></div>
        <div id="b1-tasks"></div>
        <div class="b1-legend"><span data-task="A">Task A</span><span data-task="B">Task B</span><span data-task="C">Task C</span><span data-task="route">來源 / 提示</span><s>不作答案</s></div>
        <div id="b1-count"></div><progress id="b1-progress" aria-label="階段進度"></progress>
        <div class="b1-options"><label><input id="b1-light" type="checkbox"> 聚光燈</label><label><input id="b1-chinese" type="checkbox"> 中文對照</label><button id="b1-bank-open">證據庫</button><button id="b1-files"></button></div>
      </div>
      <div id="b1-lesson" tabindex="0" aria-label="本步講解"></div>
      <div id="b1-status" role="status" aria-live="polite"></div>
    </section>
    <section id="b1-bank" aria-label="寫作證據庫">
      <div><b>三項寫作證據庫</b><button id="b1-bank-close" aria-label="收起證據庫">×</button></div>
      <p id="b1-bank-hint"></p>
      <div id="b1-filters">${['','A','B','C'].map(t=>`<button data-filter-task="${t}">${t?'Task '+t:'全部'}</button>`).join('')}</div>
      <div id="b1-entries"></div>
    </section>
    <div id="b1-mask" hidden aria-hidden="true"></div>
    <section id="b1-preview" role="region" aria-label="查看原文" hidden>
      <div class="b1-head"><strong>原文對照</strong><button id="b1-fit">重設位置</button><button id="b1-dismiss" aria-label="關閉原文對照">×</button></div>
      <div class="b1-excerpt" tabindex="0"></div>
      ${['nw','ne','sw','se'].map(c=>`<span data-grip="${c}" aria-hidden="true"></span>`).join('')}
    </section>
    <dialog id="b1-dialog" aria-labelledby="b1-title"><div class="b1-head"><strong id="b1-title"></strong><button aria-label="關閉" id="b1-cancel">×</button></div><div id="b1-dialog-body"></div></dialog>`;
  root.append(box);
  const nav=$('#b1-rail'), dock=$('#b1-dock'), lesson=$('#b1-lesson'), jump=$('#b1-jump'), marks=$('#b1-marks');
  const bank=$('#b1-bank'), panel=$('#b1-preview'), dialog=$('#b1-dialog'), mask=$('#b1-mask');

  const getFields=()=>Object.fromEntries(fields.map(f=>[fieldId(f),checkedField(f)?f.checked:f.value]));
  function setFields(values){
    for(const f of fields){
      const val=values[fieldId(f)];
      if(checkedField(f))f.checked=val===true;
      else f.value=typeof val==='string'?val:'';
    }
    const checked=all('[data-read]');
    $('#progress').textContent=checked.filter(f=>f.checked).length+' / '+checked.length;
    all('[data-count-for]').forEach(c=>{const f=document.getElementById(c.dataset.countFor);if(f)c.textContent=(f.value.trim().match(/\S+/g)||[]).length+' words';});
  }
  const blank=()=>({version,stage:1,positions:{},data:{1:{},2:{},3:{},4:{},5:{}},complete:[],visited:[],bookmarks:[],spotlight:false,zh:zh.checked,fields:{},updated:0});
  const slots=Array(5).fill(null);
  const stepMap=new Map();
  const sequence=n=>stages[n]?.steps||[];
  const index=n=>Math.max(0,sequence(n).findIndex(s=>s.id===B.state.positions[n]));
  const current=()=>sequence(B.state.stage)[index(B.state.stage)];
  function validated(s){
    const object=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
    if(!object(s)||s.version!==version||!Number.isInteger(s.stage)||!stages[s.stage]||!object(s.positions)||!object(s.data)||!object(s.fields))throw Error('版本或內容不符');
    for(const key of ['visited','complete','bookmarks']){
      if(!Array.isArray(s[key])||s[key].some(id=>typeof id!=='string'))throw Error('步驟資料不完整');
      s[key]=[...new Set(s[key].filter(id=>stepMap.has(id)))];
    }
    for(const key of [1,2,3,4,5]){
      if(stepMap.get(s.positions[key])?.stage!==key)delete s.positions[key];
      if(!s.data[key]||typeof s.data[key]!=='object'||Array.isArray(s.data[key]))throw Error('階段資料不完整');
    }
    for(const [id,answer] of Object.entries(s.data[2])){
      if(!Array.isArray(answer)||!answer.every(t=>['A','B','C'].includes(t)))delete s.data[2][id];
    }
    const sound=s.data[3];
    if(sound.version===7&&(!object(sound.learner)||!object(sound.generated)||!object(sound.prefs)||
        !Array.isArray(sound.heard)||sound.heard.some(id=>typeof id!=='string')||
        (sound.clock&&(!Number.isFinite(sound.clock.playhead)||typeof sound.clock.id!=='string'))||
        ![.75,1,1.25,1.5].includes(sound.prefs.speed)))throw Error('錄音進度不完整');
    if(s.data[5].positions&&!object(s.data[5].positions))throw Error('寫作進度不完整');
    if(JSON.stringify(s).includes('"__proto__":'))throw Error('無法還原');
    return s;
  }
  function message(value){
    clearTimeout(statusTimer);
    const bar=$('#b1-status');
    bar.textContent=writable?value:'瀏覽器未能儲存。請匯出進度，離開前保留副本。';
    if(writable)statusTimer=setTimeout(()=>{bar.textContent=`進度已儲存 · 存檔 ${active+1}`;},3600);
  }
  function save(){
    if(!isOpen)return;
    B.state.fields=getFields();B.state.zh=zh.checked;B.state.updated=Date.now();
    slots[active]=B.state;
    try{
      localStorage.setItem(NS+'-slot-'+active,JSON.stringify(B.state));
      localStorage.setItem(NS,String(active));
      writable=true;
    }catch{writable=false;message('');}
  }
  function remember(list,id){if(!list.includes(id))list.push(id);}
  function done(id){
    if(stepMap.has(id))remember(B.state.complete,id);
    controls();save();
  }
  Object.assign(B,{state:blank(),index,current,esc,rich,badge,recordRef,analysis,go,refresh:()=>render('refresh'),controls,save,done,focus,message,preview,dismiss});
  for(const n of [3,4,5,1,2])stages[n]?.init?.();
  for(let n=1;n<=5;n++)sequence(n).forEach((step,i)=>{
    if(!step.id||stepMap.has(step.id))throw Error('Duplicate lesson step '+step.id);
    stepMap.set(step.id,{stage:n,i,step});
  });
  let restoreWarning=false;
  try{
    active=Math.max(0,Math.min(4,parseInt(localStorage.getItem(NS),10)||0));
    slots.forEach((_,i)=>{
      const raw=localStorage.getItem(NS+'-slot-'+i);
      if(raw)try{slots[i]=validated(JSON.parse(raw));}catch{
        restoreWarning=true;
        localStorage.setItem(NS+'-recovery-'+i,raw);
      }
    });
  }catch{writable=false;}
  if(!slots[active]){slots[active]=blank();slots[active].fields=getFields();}
  B.state=slots[active];
  function controls(){
    if(!isOpen)return;
    const state=B.state, n=state.stage, i=index(n), step=current(), mod=stages[n];
    const completed=new Set(state.complete);
    const count=sequence(n).filter(s=>completed.has(s.id)).length;
    const pos=mod.counter?.(step,i)||`${i+1} / ${sequence(n).length}`;
    $('#b1-part').textContent='PART '+n;
    $('#b1-count').textContent=`${pos} · ${count} 已完成`;
    $('#b1-progress').max=sequence(n).length;
    $('#b1-progress').value=i+1;
    $('#b1-prev').disabled=n===1&&i===0;
    const last=i===sequence(n).length-1;
    $('#b1-next').disabled=mod.canNext?.(step,i)===false;
    $('#b1-next').textContent=mod.nextLabel?.(step,i)||(last?(n===5?'完成學習':'下一階段 →'):'下一步 →');
    for(const btn of all('[data-stage]',nav)){
      const k=+btn.dataset.stage, seq=sequence(k);
      const complete=seq.length>0&&seq.every(s=>completed.has(s.id));
      btn.classList.toggle('b1-complete',complete);
      btn.setAttribute('aria-current',n===k?'step':'false');
      $('strong',btn).textContent=complete?'✓':k;
      $('small',btn).textContent= n===k?pos:complete?'完成':state.positions[k]?`${index(k)+1} / ${seq.length}`:'可前往';
    }
    const bookmarked=state.bookmarks.includes(step.id);
    const star=$('#b1-star');
    star.textContent=bookmarked?'★':'☆';
    star.title=bookmarked?'移除書籤':'加入書籤';
    star.setAttribute('aria-label',star.title);
    star.setAttribute('aria-pressed',String(bookmarked));
    $('#b1-light').checked=!!state.spotlight;
    $('#b1-chinese').checked=zh.checked;
    $('#b1-files').textContent=`存檔 ${active+1}`;
    $('#b1-bank-open').hidden=n===3;
    jump.value=step.id;
  }
  function bookmarkMenu(){
    marks.replaceChildren(new Option(B.state.bookmarks.length?'選擇書籤':'尚無書籤',''));
    for(const id of B.state.bookmarks){
      const item=stepMap.get(id);
      if(item)marks.add(new Option(`${headings[item.stage]} · ${item.step.title}`,id));
    }
  }

  const struck=new Set();
  function sourceMarks(ids=[]){
    const next=new Set(ids.flatMap(id=>src(id)||[]).filter(node=>node?.classList));
    for(const el of struck)if(!next.has(el)){el.classList.remove('b1-used-ink');struck.delete(el);}
    for(const el of next)if(!struck.has(el)){el.classList.add('b1-used-ink');struck.add(el);}
  }
  function renderBank(){
    const n=B.state.stage;
    const items={A:new Map(),B:new Map(),C:new Map()};
    const frontier=n<4?0:n===4?index(4):sequence(4).length;
    for(const s of sequence(4).slice(0,frontier)){
      for(const b of s.bank||[])items[b.task].set(b.id,b);
    }
    const used=Object.fromEntries([...'ABC'].map(t=>[t,new Set(n===5?stages[5].used?.(index(5),t)||[]:[])]));
    sourceMarks(Object.values(used).flatMap(set=>[...set]));
    const sig=JSON.stringify([bankFilter,n,...Object.keys(items).map(t=>[[...items[t].keys()],[...used[t]]])]);
    if(sig===bankSig)return;
    bankSig=sig;
    $('#b1-bank-hint').textContent=n===5?'紅線代表範例已使用的內容。按一下查看原文。':'逐句讀完才收錄已確定的資料。按一下回看原文。';
    for(const b of all('[data-filter-task]',bank))b.setAttribute('aria-pressed',String(b.dataset.filterTask===bankFilter));
    const prior=new Set(all('[data-evidence]:has(s)',bank).map(node=>node.closest('[data-task]').dataset.task+node.dataset.evidence));
    const positions=all('.b1-group ol',bank).map(e=>e.scrollTop);
    $('#b1-entries').innerHTML=Object.keys(items).map(t=>`
      <section class="b1-group" data-task="${t}" ${bankFilter&&bankFilter!==t?'hidden':''}>
      <h3>Task ${t} · 第 ${5+'ABC'.indexOf(t)} 題 <small>${items[t].size} 項</small></h3>
      <ol>${[...items[t].values()].map(item=>`<li><button data-evidence="${esc(item.id)}">
        ${used[t].has(item.id)?`<s>${esc(item.text)}</s><small>範例已採用</small>`:esc(item.text)}
        <small>${recordRef(item.id)}</small></button></li>`).join('')}</ol></section>`).join('');
    all('.b1-group ol',bank).forEach((e,i)=>e.scrollTop=positions[i]||0);
    const last=n===4?sequence(4)[frontier-1]?.bank?.at(-1):
      n===5&&current().type==='source'?{id:current().record}:null;
    if(last){
      const task=n===5?current().task:last.task;
      const group=$('.b1-group[data-task="'+task+'"]',bank)||bank;
      const node=$(`[data-evidence="${CSS.escape(last.id)}"]`,group);
      if(node?.offsetWidth){
        if(n===5&&!prior.has(task+last.id))$('s',node)?.classList.add('b1-just-used');
        for(const pane of [node.closest('ol'),bank]){
          const bounds=pane.getBoundingClientRect(), row=node.getBoundingClientRect();
          if(row.bottom>bounds.bottom||row.top<bounds.top)pane.scrollTop+=row.top-bounds.top-(bounds.height-row.height)/2;
        }
        if(motion())node.animate([{background:'#ffebb4'},{background:'transparent'}],{duration:650});
      }
    }
  }
  function clearTarget(){
    if(activeTarget){
      activeTarget.classList.remove('b1-focus');
      activeTarget.removeAttribute('aria-current');
    }
    activeTarget=null;
    mask.hidden=true;
  }
  const route=document.createElement('div');
  route.id='b1-route';
  route.hidden=true;
  route.innerHTML=`<svg aria-hidden="true" width="100%" height="100%"><defs>
    <marker id="b1-arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L10 5 L0 10 L2 5Z" fill="#d0282d"/></marker>
    </defs><path class="b1-curve" stroke="#d0282d" stroke-width="2.5" fill="none" marker-end="url(#b1-arrowhead)" pathLength="1"/></svg>
    <div><b></b><span></span></div>`;
  box.append(route);
  const routeNames={3:'聆聽筆記',5:'BoardGameFan 討論區',6:'試玩問卷',7:'Skype 對話',8:'電郵往來',9:'WhatsApp 群組訊息'};
  function positionRoute(){
    const n=B.state.stage;
    if(!isOpen||!activeTarget||![1,4].includes(n)||!panel.hidden){route.hidden=true;return;}
    const list=sequence(n), i=index(n);
    const link=list[i+1]?.kind==='visit'?list[i+1]:list[i]?.kind==='visit'?list[i]:
      list[i]?.kind==='return'?list[i-1]:null;
    if(!link){route.hidden=true;return;}
    const page=link.page||records[link.destination].page;
    const target=activeTarget, visible=target.getBoundingClientRect();
    const upper=nav.getBoundingClientRect().bottom+9, lower=innerWidth<=1000?dock.getBoundingClientRect().top-8:innerHeight-8;
    if(visible.top>lower||visible.bottom<upper){route.hidden=true;return;}
    const anchor=[...target.getClientRects()].findLast(r=>r.top<lower&&r.bottom>upper)||visible;
    const label=$('div',route), line=$('.b1-curve',route);
    const key=link.id+':'+i;
    const fresh=route.dataset.key!==key;
    if(fresh){
      route.dataset.key=key;
      $('b',label).textContent='第 '+page+' 頁';
      $('span',label).textContent=routeNames[page];
      route.classList.toggle('b1-faded',list[i].kind==='return');
    }
    route.hidden=false;
    const col=$('#reader').getBoundingClientRect(), w=label.offsetWidth, h=label.offsetHeight;
    const x=Math.min(col.right-10-w,Math.max(col.left+8,anchor.right+48));
    const below=anchor.bottom+66+h<=lower;
    const y=below?anchor.bottom+66:Math.max(upper,anchor.top-66-h);
    label.style.left=x+'px';label.style.top=y+'px';
    const ax=Math.max(anchor.left,Math.min(anchor.right-1,x+w*.32)), ay=below?anchor.bottom+4:anchor.top-4;
    const bx=x+w*.6, by=below?y-4:y+h+4, mid=(ay+by)/2;
    const path=(a,b,c,d)=>`M${a} ${b} C${a} ${mid}, ${c} ${mid}, ${c} ${d}`;
    line.setAttribute('d',list[i]===link?path(bx,by,ax,ay):path(ax,ay,bx,by));
    if(fresh&&motion()&&list[i].kind!=='return')
      line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:900,easing:'cubic-bezier(.22,.8,.2,1)'});
  }
  function spotlight(){
    positionRoute();
    const rect=activeTarget?.getBoundingClientRect();
    if(!isOpen||!B.state.spotlight||!rect?.width||rect.bottom<0||rect.top>innerHeight||!panel.hidden){
      mask.hidden=true;return;
    }
    const left=Math.max(0,rect.left-8),top=Math.max(0,rect.top-7);
    Object.assign(mask.style,{top:top+'px',left:left+'px',width:(Math.min(innerWidth,rect.right+8)-left)+'px',height:(Math.min(innerHeight,rect.bottom+7)-top)+'px'});
    mask.hidden=false;
  }
  function focus(node,force=false){
    if(!isOpen||!node?.getBoundingClientRect)return;
    if(activeTarget!==node){
      clearTarget();activeTarget=node;
      node.classList.add('b1-focus');node.setAttribute('aria-current','true');
    }
    const b=node.getBoundingClientRect();
    // Hold a page while the current line is comfortably visible. Never add a fixed offset per step.
    if(b.width&&!current()?.noScroll&&node.closest('#reader')){
      const player=B.state.stage===3?(parseFloat(getComputedStyle(root).getPropertyValue('--b1s3-clearance'))||0):0;
      const top=nav.getBoundingClientRect().bottom+30+player;
      const bottom=innerWidth<=1000?dock.getBoundingClientRect().top-16:innerHeight-26;
      if(force||b.top<top||b.top>bottom-28||(b.bottom>bottom&&b.height<bottom-top)){
        const page=node.closest('.paper-page');
        const pageY=page?.getBoundingClientRect().top||b.top;
        const targetY=Math.min(b.top,Math.max(pageY,b.bottom-(bottom-top)*.7));
        scrollTo({top:Math.max(0,scrollY+targetY-top),behavior:'instant'});
      }
    }
    spotlight();
  }
  function src(id){
    return [1,2,4,3,5].map(n=>stages[n]).find(m=>m?.source&&(
      (m===stages[1]&&/^p[24]-/.test(id))||(m===stages[2]&&/^p3-/.test(id))||
      (m===stages[4]&&/^p[5-9]-/.test(id))||(m===stages[3]&&/^audio-/.test(id))||
      (m===stages[5]&&id.startsWith('q'))))?.source(id);
  }
  function fit(){
    const width=Math.min(640,innerWidth-20,Math.max(330,innerWidth-dock.offsetWidth-55));
    const height=Math.min(560,innerHeight-nav.offsetHeight-44);
    const left=innerWidth<=1000?(innerWidth-width)/2:Math.max(dock.getBoundingClientRect().right+14,(innerWidth-width)/2);
    Object.assign(panel.style,{width:width+'px',height:height+'px',top:Math.max(nav.getBoundingClientRect().bottom+12,(innerHeight-height)/2)+'px',left:Math.min(innerWidth-width-10,left)+'px'});
  }
  function dismiss(restoreFocus=false){
    panel.hidden=true;
    all('.b1-navy').forEach(n=>n.classList.remove('b1-navy'));
    $('.b1-excerpt',panel).replaceChildren();
    if(restoreFocus&&lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
    lastFocus=null;
    spotlight();
  }
  function preview(input){
    const ids=(Array.isArray(input)?input:[input]).filter(id=>Object.hasOwn(records,id));
    if(!ids.length)return;
    lastFocus=document.activeElement;
    const body=$('.b1-excerpt',panel);
    body.replaceChildren();
    const seen=new Set();
    for(const id of ids){
      const r=records[id];
      const target=src(id);
      const nodes=Array.isArray(target)?target:[target];
      const context=nodes[0]?.closest?.('.b1s3-turn,.survey-item,.forum-post,.skype-row,.email-headers,.bilingual,p,.email-content li,.whatsapp-row')||nodes[0];
      for(const node of nodes)node?.classList?.add('b1-navy');
      if(context?.textContent&&(r.time||context.textContent.length<1500)&&!seen.has(context)){
        seen.add(context);
        const h=document.createElement('h3');
        h.textContent=r.section.split('｜').at(-1);
        body.append(h);
        const clone=context.cloneNode(true);
        clone.classList.remove('b1-focus');clone.removeAttribute('id');clone.removeAttribute('hidden');
        all('button,textarea,script,input,.b1-round,.b1-page-stamp',clone).forEach(el=>el.remove());
        all('[id]',clone).forEach(el=>el.removeAttribute('id'));
        all('.b1-focus',clone).forEach(el=>el.classList.remove('b1-focus'));
        clone.classList.add('b1-context');
        if(r.time){
          clone.classList.remove('b1s3-turn');
          $('.b1s3-zh',clone)?.remove();
          $('.b1s3-speaker',clone)?.remove();
          $('.b1s3-copy',clone)?.removeAttribute('class');
          h.textContent=r.speaker+' · '+r.time;
        }
        body.append(clone);
      }
      body.insertAdjacentHTML('beforeend',analysis(id));
    }
    $('.b1-head strong',panel).textContent='原文對照 · '+recordRef(ids[0]);
    panel.hidden=false;mask.hidden=true;route.hidden=true;
    if(!panel.style.width||panel.offsetLeft+panel.offsetWidth>innerWidth||panel.offsetTop+panel.offsetHeight>innerHeight||panel.offsetLeft<0||panel.offsetTop<0)fit();
    body.scrollTop=0;
  }
  let drag;
  panel.addEventListener('pointerdown',e=>{
    if(e.target.closest('button')||!e.target.closest('[data-grip],.b1-head'))return;
    drag={p:e.pointerId,x:e.clientX,y:e.clientY,box:panel.getBoundingClientRect(),grip:e.target.dataset.grip||''};
    panel.setPointerCapture(e.pointerId);e.preventDefault();
  });
  panel.addEventListener('pointermove',e=>{
    if(!drag||drag.p!==e.pointerId)return;
    const {x,y,box:b,grip:g}=drag,dx=e.clientX-x,dy=e.clientY-y;
    const clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
    const minW=Math.min(285,innerWidth-16),minH=Math.min(170,innerHeight-16);
    const l=g?g.includes('w')?clamp(b.left+dx,6,b.right-minW):b.left:clamp(b.left+dx,6,innerWidth-b.width-6);
    const t=g?g.includes('n')?clamp(b.top+dy,6,b.bottom-minH):b.top:clamp(b.top+dy,6,innerHeight-b.height-6);
    const w=g?clamp(b.right-l+(g.includes('e')?dx:0),minW,innerWidth-l-6):b.width;
    const h=g?clamp(b.bottom-t+(g.includes('s')?dy:0),minH,innerHeight-t-6):b.height;
    Object.assign(panel.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
  });
  panel.addEventListener('lostpointercapture',()=>drag=null);
  $('#b1-dismiss').onclick=()=>dismiss(true);
  $('#b1-fit').onclick=fit;

  let lastEssay=null;
  function render(reason){
    if(!isOpen)return;
    const n=B.state.stage, i=index(n), s=current(), mod=stages[n];
    if(!s)throw Error('No step for '+n);
    B.state.positions[n]=s.id;
    remember(B.state.visited,s.id);
    if(jump.dataset.stageNo!==String(n)){
      jump.dataset.stageNo=n;
      jump.replaceChildren(...sequence(n).map((st,k)=>new Option(`${k+1}. ${st.title}`,st.id)));
      $('.b1-intro span').textContent=info[n];
      $('#b1-tasks').innerHTML=n>=4?[...'ABC'].map(t=>`<button data-goto="${t}">Task ${t}</button>`).join(''):'';
    }
    const entering=root.dataset.b1Stage!==String(n)||['open','restore','slot'].includes(reason);
    root.dataset.b1Stage=n;
    if(entering){
      bankFilter=n===5?s.task||'':'';
      root.classList.remove('b1-show-bank');
      if(n!==3)stages[3]?.project(n>3?'full':'prior');
      if(n!==4)stages[4]?.project(n===5?sequence(4).length-1:-1);
      if(n!==5)stages[5]?.project?.(-1);
    }
    if(!entering&&n===5&&s.task!==lastEssay)bankFilter=s.task||'';
    lastEssay=n===5?s.task:null;
    if(entering||n<3)stages[1].project(n>1?sequence(1).length-1:i,n<2?-1:n===2?i:sequence(2).length-1);
    clearTarget();
    lesson.innerHTML=mod.render(s,i,reason)||'';
    lesson.scrollTop=0;
    controls();renderBank();
    const target=typeof s.target==='function'?s.target():s.target;
    if(target)focus(target);
    mod.afterRender?.(s,i,reason);
    save();
    if(entering){
      message('已開啟'+headings[n]+'。可隨時切換階段。');
      requestAnimationFrame(()=>{if(isOpen&&current()===s&&activeTarget===target)focus(target);});
    }
  }
  let letterAnchor=null;
  function go(n,to,reason='jump'){
    n=Number(n);
    if(!sequence(n).length)return;
    const i=typeof to==='string'?sequence(n).findIndex(s=>s.id===to):to;
    if(!Number.isInteger(i)||!sequence(n)[i])return;
    const from=B.state.stage===1&&current(), toStep=sequence(n)[i];
    const onLetter=n===1&&from&&activeTarget;
    const anchor=onLetter&&from.kind==='visit'&&letterAnchor?.via===from.id&&
      (toStep.id===from.origin||toStep.origin===from.origin)?letterAnchor:null;
    letterAnchor=onLetter&&toStep.kind==='visit'&&(from.id===toStep.origin||from.origin===toStep.origin)?
      {via:toStep.id,top:activeTarget.getBoundingClientRect().top,width:innerWidth,height:innerHeight}:null;
    dismiss();
    if(n!==B.state.stage)stages[B.state.stage]?.leave?.();
    B.state.stage=n;B.state.positions[n]=sequence(n)[i].id;
    render(reason);
    // A newly inserted worksheet badge can change the letter's document Y.
    // Recover the trigger's screen position rather than the old scroll offset.
    if(anchor&&activeTarget&&innerWidth===anchor.width&&innerHeight===anchor.height&&
        anchor.top>=nav.getBoundingClientRect().bottom&&anchor.top<(innerWidth<=1000?dock.getBoundingClientRect().top:innerHeight)-30){
      scrollBy({top:activeTarget.getBoundingClientRect().top-anchor.top,behavior:'instant'});
      spotlight();
    }
  }
  function next(){
    const n=B.state.stage,i=index(n),step=current();
    if(nextLock||stages[n].canNext?.(step,i)===false)return;
    done(step.id);
    const start=activeTarget?.getBoundingClientRect();
    if(i+1<sequence(n).length)go(n,i+1,'next');
    else if(n<5)go(n+1,index(n+1),'stage');
    else{
      const missing=[...stepMap.keys()].filter(id=>!B.state.complete.includes(id));
      showDialog('三項寫作 · 學習回顧',`<p>已走到最後一步。你的草稿和書籤已保留。</p><p>已完成 ${stepMap.size-missing.length} / ${stepMap.size} 步。</p>
         ${missing.length?'<button id="b1-review-missing">回到第一個尚未完成的步驟</button>':'<p>五個階段全部完成。</p>'}`);
      if(missing.length)$('#b1-review-missing').onclick=()=>{dialog.close();go(stepMap.get(missing[0]).stage,missing[0]);};
    }
    if(n===4&&step.bank?.length&&start&&motion()){
      const dest=$(`[data-evidence="${CSS.escape(step.bank[0].id)}"]`,bank)?.getBoundingClientRect();
      if(dest?.width){
        const fly=document.createElement('span');fly.className='b1-fly';fly.textContent='✓';
        fly.style.left=start.x+'px';fly.style.top=start.y+'px';box.append(fly);
        fly.animate([{opacity:1},{transform:`translate(${dest.x-start.x}px,${dest.y-start.y}px) scale(.3)`,opacity:0}],{duration:620,easing:'cubic-bezier(.2,.85,.15,1)'}).finished.then(()=>fly.remove());
      }
    }
  }
  function previous(){
    const n=B.state.stage,i=index(n);
    if(i>0)go(n,i-1,'prev');
    else if(n>1)go(n-1,sequence(n-1).length-1,'prev');
  }
  function showDialog(title,html){
    $('#b1-title').textContent=title;
    $('#b1-dialog-body').innerHTML=html;
    if(!dialog.open)dialog.showModal();
  }
  function switchSlot(k){
    const old=B.state.stage;
    stages[old].leave?.();save();dismiss();
    stages[3]?.project('closed');
    active=k;
    B.state=slots[k] ||= blank();
    setFields(B.state.fields);
    zh.checked=B.state.zh!==false;root.classList.toggle('hide-zh',!zh.checked);
    dialog.close();bookmarkMenu();
    bankSig='';render('slot');
  }
  function files(){
    save();
    showDialog('我的學習進度',`<p>瀏覽器內有五個獨立存檔。切換前會自動儲存。匯入只會使用空白位置。</p>
      ${slots.map((slot,n)=>`<button class="b1-slot" data-slot="${n}" ${n===active?'disabled':''}>存檔 ${n+1} · ${slot?headings[slot.stage]+' · 已完成 '+slot.complete.length+' 步':'開始新進度'}${active===n?'（使用中）':''}</button>`).join('')}
      <p><button id="b1-export">匯出此存檔</button></p>
      <label>匯入 2018 B1 存檔 <input type="file" id="b1-import" accept=".json,application/json"></label>
      <output role="status" id="b1-result"></output>`);
    all('[data-slot]',dialog).forEach(b=>b.onclick=()=>switchSlot(+b.dataset.slot));
    $('#b1-export').onclick=()=>{
      const a=document.createElement('a');
      a.download=`2018-B1-${active+1}.json`;
      a.href=URL.createObjectURL(new Blob([JSON.stringify({paper:'2018-b1',state:B.state})],{type:'application/json'}));
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    };
    $('#b1-import').onchange=async e=>{
      const f=e.target.files[0];if(!f)return;
      const free=slots.indexOf(null);
      if(free===-1){$('#b1-result').textContent='沒有空白位置，已保留全部現有存檔。';return;}
      try{
        if(f.size>3000000)throw Error();
        const pack=JSON.parse(await f.text());
        if(pack.paper!=='2018-b1')throw Error();
        slots[free]=validated(pack.state);
        switchSlot(free);
      }catch{$('#b1-result').textContent='無法匯入，請核對試卷、版本和檔案格式。';}
    };
  }
  // Source analysis remains accessible, including cover and administrative clauses.
  // Restrict the catalogue to materials available in the current stage.
  function catalogue(){
    const stage=B.state.stage;
    const items=Object.values(records).filter(r=>{
      if(stage===5)return true;
      if(r.time)return stage===4;
      if(r.page>9)return false;
      if(stage===4)return r.page<5||stages[4].source(r.id)?.classList.contains('b1s4-read');
      if(r.page===4)return stage>1||sequence(1).slice(0,index(1)+1).some(s=>s.record===r.id);
      return r.page<=2||stage>=2&&r.page===3;
    });
    const pages=[...new Set(items.map(r=>r.time?'audio':String(r.page)))];
    const currentRecord=records[current().record];
    const initial=currentRecord?.time?'audio':String(currentRecord?.page||'');
    showDialog('原卷逐句分析',`<label>原卷位置<select id="b1-volume"></select></label>
      <label>原文或圖像<select id="b1-entry"></select></label><div id="b1-detail"></div>`);
    const volume=$('#b1-volume'), entry=$('#b1-entry');
    for(const page of pages)volume.add(new Option(page==='audio'?'聆聽錄音稿':page>9?'答題簿第 '+(page-9)+' 頁':'資料簿第 '+page+' 頁',page));
    if(pages.includes(initial))volume.value=initial;
    entry.onchange=()=>{$('#b1-detail').innerHTML=analysis(entry.value);dialog.scrollTop=0;};
    volume.onchange=()=>{
      const group=items.filter(r=>(r.time?'audio':String(r.page))===volume.value);
      entry.replaceChildren(...group.map((r,i)=>new Option((i+1)+'. '+r.title.slice(0,110),r.id)));
      if(group.includes(currentRecord))entry.value=currentRecord.id;
      entry.onchange();
    };
    volume.onchange();
  }
  function help(){
    const step=current(),n=B.state.stage;
    const tip=typeof step.help==='string'?step.help:[
      '', '先辨認誰寫給誰。把每段的文體、要做的事、要查的文件分開。只有短語會上色，周圍的字保留原樣。',
      '按標題先猜哪一項工作需要這份資料，然後比較建議分類。沒有選任何一題也會保留你的選擇。',
      '按播放繼續原來的位置。重播會回到本段開頭。聽完後核對原句和筆記欄目，再按下一步。',
      '先讀框內的原文。這句是在提問、作建議，還是確定做法？按下一步後，可用的資料會進入右方證據庫。',
      '先在原答題簿寫下自己的版本。比較範例時，分清內容和句式。按證據庫任何一項可回看出處。'
    ][n];
    showDialog('需要更多協助',`<h2>${esc(step.title)}</h2><p>${rich(tip)}</p>
      <p>藍色、黃色、粉紅色分別對應任務 A、B、C。綠色是指路或核實提示。原文紅線表示不作答案，證據庫紅線和原文深藍線表示範例已採用。</p>
      <p>點選星號加入書籤。用「存檔」切換或匯出進度。關閉後可從原卷工具列重開。</p>
      <button id="b1-find">定位目前原文</button> <button id="b1-catalogue">查看原卷逐句分析</button>`);
    $('#b1-catalogue').onclick=catalogue;
    $('#b1-find').onclick=()=>{dialog.close();focus(activeTarget,true);};
  }

  function open(fromLink=false){
    if(isOpen)return;
    historyBack={page:scrollY,fields:getFields(),zh:zh.checked,filter:$('[data-filter][aria-pressed="true"]')?.dataset.filter||'all'};
    if(!B.state.updated&&active===0){
      B.state.fields=getFields();
      B.state.data[3].learner=Object.fromEntries(all('#page-3 textarea[data-note]').map(f=>[f.dataset.note,f.value]));
    }
    setFields(B.state.fields);
    zh.checked=B.state.zh!==false;
    root.classList.toggle('hide-zh',!zh.checked);
    root.classList.add('b1-open');
    root.classList.toggle('b1-folded',false);
    $('#b1-fold').setAttribute('aria-expanded','true');$('#b1-fold').textContent='收合';
    for(const el of all('.paper-page'))el.hidden=false;
    box.hidden=false;isOpen=true;bankSig='';bookmarkMenu();
    const url=new URL(location.href);
    url.searchParams.set('curation','1');
    url.searchParams.delete('step');url.searchParams.delete('stage');url.hash='';
    history.replaceState(history.state,'',url);
    const direct=fromLink&&entry.searchParams.get('step');
    const n=stepMap.get(direct)?.stage||(fromLink&&+entry.searchParams.get('stage'));
    if(sequence(n).length)go(n,direct&&stepMap.has(direct)?direct:index(n),'jump');
    else render(B.state.updated?'restore':'open');
    if(restoreWarning)message('舊存檔無法讀取，已保留原始備份。');
  }
  function close(){
    if(!isOpen)return;
    stages[B.state.stage].leave?.();save();dismiss();clearTarget();
    isOpen=false;box.hidden=true;route.hidden=true;sourceMarks();
    stages[3]?.project('closed');stages[4]?.project(-1);stages[1].project(-1,-1);
    root.classList.remove('b1-open','b1-show-bank','b1-folded');
    delete root.dataset.b1Stage;
    setFields(historyBack.fields);
    zh.checked=historyBack.zh;root.classList.toggle('hide-zh',!zh.checked);
    for(const el of all('.paper-page'))el.hidden=historyBack.filter!=='all'&&el.dataset.kind!==historyBack.filter;
    const url=new URL(location.href);
    url.searchParams.delete('curation');url.hash='';
    history.replaceState(history.state,'',url);
    launch.focus({preventScroll:true});scrollTo({top:historyBack.page,behavior:'instant'});
  }
  launch.onclick=()=>open();
  $('#b1-close').onclick=close;
  $('#b1-cancel').onclick=()=>dialog.close();
  $('#b1-prev').onclick=previous;
  $('#b1-next').onclick=next;
  $('#b1-help').onclick=help;
  $('#b1-files').onclick=files;
  $('#b1-star').onclick=()=>{
    const s=current(), list=B.state.bookmarks, idx=list.indexOf(s.id);
    if(idx>=0)list.splice(idx,1);else list.push(s.id);
    controls();bookmarkMenu();save();message(idx>=0?'已移除書籤。':'已加入書籤。');
  };
  $('#b1-light').onchange=e=>{B.state.spotlight=e.target.checked;spotlight();save();};
  $('#b1-chinese').onchange=e=>{
    zh.checked=e.target.checked;root.classList.toggle('hide-zh',!zh.checked);save();
    requestAnimationFrame(()=>focus(activeTarget));
  };
  $('#b1-bank-open').onclick=()=>root.classList.toggle('b1-show-bank');
  $('#b1-bank-close').onclick=()=>root.classList.remove('b1-show-bank');
  $('#b1-fold').onclick=e=>{
    const folded=root.classList.toggle('b1-folded');
    e.currentTarget.textContent=folded?'展開':'收合';
    e.currentTarget.setAttribute('aria-expanded',String(!folded));
    focus(activeTarget);
  };
  jump.onchange=()=>go(B.state.stage,jump.value);
  marks.onchange=()=>{
    if(!stepMap.has(marks.value))return;
    go(stepMap.get(marks.value).stage,marks.value);marks.value='';
  };
  for(const b of all('[data-stage]',nav))b.onclick=()=>go(+b.dataset.stage,index(+b.dataset.stage),'stage');
  $('#b1-tasks').onclick=e=>{
    const t=e.target.dataset.goto;if(!t)return;
    const n=B.state.stage;
    const dest=stages[n].resume?.(t)??sequence(n).find(s=>(s.phase||s.task)===t)?.id;
    if(dest!=null)go(n,dest);
  };
  bank.onclick=e=>{
    const pick=e.target.closest('[data-filter-task]'), rec=e.target.closest('[data-evidence]');
    if(pick){bankFilter=pick.dataset.filterTask;renderBank();}
    if(rec){dismiss();preview(rec.dataset.evidence);}
  };
  document.addEventListener('keydown',e=>{
    if(!isOpen||dialog.open||e.key!=='Escape')return;
    if(!panel.hidden)dismiss(true);
    else if(root.classList.contains('b1-show-bank'))root.classList.remove('b1-show-bank');
    else close();
  });
  for(const f of fields)f.addEventListener('input',save);
  window.addEventListener('pagehide',save);
  window.addEventListener('scroll',spotlight,{passive:true});
  window.addEventListener('resize',()=>{if(!panel.hidden)fit();spotlight();});
  new ResizeObserver(()=>{if(isOpen)spotlight();}).observe($('#reader'));
  if(entry.searchParams.get('curation')==='1')open(true);
})();
