// The only owner of the B1 lesson clock, transcript, worksheet and listening save.
window.createB1Podcast = function createB1Podcast(data,host) {
  'use strict';
  const {audio:media,transcript,cues,fields,spans} = data;
  const {segmentStart:start,segmentEnd:end} = media;
  const {rail,dock,taskMap,node,openPanel,panel,panelBody} = host;
  const $ = (s,p=document) => p.querySelector(s);
  const $$ = (s,p=document) => [...p.querySelectorAll(s)];
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const clock = t => {
    const sec = Math.floor(Math.max(0,t-start)+.00001);
    return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
  };
  const noteFields = fields.map((_,i) => $('[data-note="3-'+(i+1)+'"]'));
  const rows = new Map();
  const pieces = [];
  const labels = {A:'Task A · 網頁',B:'Task B · 回信',C:'Task C · 報告',N:'只作聆聽筆記'};
  const speeds = [.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3];
  const key = n => 'edmund-paper3-2014-b1-podcast:v7:slot:'+n;
  const cache = new Map();
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = () => reduce() ? 'instant' : 'smooth';
  const audio = document.createElement('audio');
  audio.preload = 'metadata';
  audio.id = 'b1-pet-club';
  const player = node('section','s3-player');
  player.setAttribute('aria-label','Pet Club 播放器');
  player.innerHTML = '<strong>Pet Club · Podcast</strong><button id="s3-play">▶</button>' +
    '<button id="s3-pins">顯示停頓點</button><div class="s3-track"><input type="range" min="0" max="445070" step="1" value="0" aria-label="錄音位置"><div class="s3-pins" hidden></div></div>'+
    '<output></output><label>速度<select aria-label="播放速度"></select></label><button id="s3-fit">重設視窗</button>';
  player.append(audio);
  const slider = $('input',player), pins = $('.s3-pins',player);
  slider.max = Math.round((end-start)*1000);
  for (const rate of speeds) $('select',player).add(new Option(rate+'×',String(rate)));
  const pane = node('section','s3-pane');
  pane.setAttribute('aria-label','Pet Club 錄音稿');
  pane.innerHTML = '<header><strong>錄音稿 · 拖動移位</strong><button id="s3-zh">中文對照</button>'+
    '<button id="s3-follow">跟隨播放</button><button id="s3-fold" aria-label="收起錄音稿">−</button></header>'+
    '<div class="s3-scroll" tabindex="0" aria-label="雙語錄音稿"></div>';
  const scroll = $('.s3-scroll',pane);
  const bank = node('div','s2-bank');
  const route = document.createElementNS('http://www.w3.org/2000/svg','svg');
  route.setAttribute('class','s3-route');
  route.setAttribute('aria-hidden','true');
  route.innerHTML = '<defs><marker id="s3-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#b0610a"/></marker></defs><path stroke="#b0610a" fill="none" stroke-width="3" marker-end="url(#s3-tip)"/>';
  const destination = node('div','s3-destination');
  const nodes = document.createDocumentFragment();
  // Stage 2 moved its template children into the dock. Keep a clean copy of
  // the common controls, with independent bindings for the listening phase.
  const controls = host.controlNodes.map(n => n.cloneNode(true));
  nodes.replaceChildren(...controls);
  $('#s2-controls',nodes).remove();
  $('.s2-description span',nodes).textContent = '聽到重點後自動暫停並寫入筆記。可自由選段或拖動時間軸。';
  $('.s2-key',nodes).innerHTML = '<span>Task A</span><span>Task B</span><span>Task C</span><span>聆聽筆記</span><del>非重點</del>';
  $('header span',nodes).textContent = 'SUPER CURATION · 2014 B1 · STAGE 3';
  $('#s2-done',nodes).remove();
  const content = [...nodes.childNodes];
  const inside = selector => $(selector,dock);
  const countAt = t => cues.filter(c => c.endpoint <= t).length;
  const cueAt = t => cues.find(c => c.endpoint > t) || cues.at(-1);
  const cueById = id => cues.find(c => c.id === id);
  const manual = new Map();
  const painted = new Map();
  const related = new Map();
  let slot, state, mounted=false, running=false, writing=false, resumeDrag=false;
  let frame, inkFrame, routeFrame, lastTurn, lastFocus, lastSave=0, lastCount=-1, runId=0;
  const cue = () => cueById(state.cueId);
  const review = () => pieces.find(p => p.id === state.reviewId);
  const current = () => review() || cue();
  const fieldOf = item => noteFields.find(el => el.dataset.note === item?.field);
  const targetField = () => fieldOf(current()) || (review()?null:noteFields.at(-1));
  const normalize = raw => {
    const v = raw?.version === 7 && raw.sequence === data.version ? raw : {};
    const t = Number.isFinite(v.playhead) ? clamp(v.playhead,start,end) : start;
    const doneCue = cueById(v.cueId);
    const selected = v.done && doneCue?.endpoint === t ? doneCue : cueAt(t);
    const valid = id => !!cueById(id) || pieces.some(p => p.id === id);
    return {
      version:7,sequence:data.version,cueId:selected.id,playhead:t,
      completedThrough:countAt(t),done:t === selected.endpoint,
      reviewId:t === end && pieces.some(p=>p.id===v.reviewId) ? v.reviewId : '',
      bookmarks:Array.isArray(v.bookmarks)?[...new Set(v.bookmarks.filter(valid))]:[],
      drafts:Object.fromEntries(Object.entries(v.drafts || {}).filter(([k,x])=>valid(k)&&typeof x==='string').map(([k,x])=>[k,x.slice(0,4000)])),
      speed:speeds.includes(v.speed)?v.speed:1,follow:v.follow!==false,
      ...Object.fromEntries(['pins','zh','spotlight','dialogue'].map(k=>[k,v[k]===true])),
      folded:v.folded ?? (innerWidth<=1199),
      rect:v.rect && ['x','y','w','h'].every(k=>Number.isFinite(v.rect[k])) ? v.rect:null
    };
  };
  function restore(n) {
    if (cache.has(n)) return cache.get(n);
    try { return normalize(JSON.parse(localStorage.getItem(key(n)))); }
    catch { return normalize(); }
  }
  function save() {
    cache.set(slot,state);
    try { localStorage.setItem(key(slot),JSON.stringify(state)); }
    catch { inside('#s2-status').textContent='無法儲存，請匯出進度。'; return false; }
    inside('#s2-status').textContent='存檔 '+slot+' · 已儲存';
    return true;
  }
  const button = (title,action,cls='s3-small') => {
    const b=node('button',cls,title); b.type='button'; b.onclick=action; return b;
  };
  function initTranscript() {
    for (const t of transcript) {
      const row=node('div','s3-turn'), copy=node('div','s3-copy');
      row.dataset.turn=t.sourceIndex;
      const words=Object.entries(spans[t.sourceIndex]||{}).flatMap(([task,phrases])=>phrases.map(text=>{
        const a=t.text.indexOf(text);
        if (a<0) throw Error('Unmapped Pet Club phrase '+t.sourceIndex);
        return {a,b:a+text.length,task};
      })).sort((x,y)=>x.a-y.a);
      const parts=t.text.split(/(?<!\bMr\.)(?<=[.?!])\s+(?=[A-Z])/);
      let offset=0;
      parts.forEach((sentence,index)=>{
        const segment=node('span','s3-sentence');
        const tags=[];
        const limit=offset+sentence.length;
        let pos=offset;
        function write(stop,task) {
          if (stop<=pos) return;
          const text=t.text.slice(pos,stop);
          if (!task && !/\w/.test(text)) segment.append(text);
          else {
            const span=node('span',task?'s3-point':'s3-cut',text);
            if (task) {span.dataset.kind=task; tags.push(task);}
            segment.append(span);
          }
          pos=stop;
        }
        for (const word of words) if (word.a>=offset && word.b<=limit) {
          write(word.a); write(word.b,word.task);
        }
        write(limit);
        const owner=cues.find(c=>c.turns.includes(t.sourceIndex)) ||
          (t.sourceIndex===44?cues[8]:null);
        const item={id:'2014-b1-review-'+t.sourceIndex+'-'+(index+1),t,segment,sentence,
          title:t.speaker+' · '+sentence, tasks:[...new Set(tags)],owner,
          field:tags.length ? owner?.field : null};
        pieces.push(item);
        if (index) copy.append(' ');
        copy.append(segment);
        offset=limit+1;
      });
      const lang=node('p','s3-translation',t.translation);
      lang.lang='zh-Hant';
      copy.lang='en';
      copy.append(lang);
      row.append(node('strong','s3-speaker',t.speaker+':'),copy);
      rows.set(t.sourceIndex,row);
      scroll.append(row);
    }
    for (const c of cues) {
      const pin=button('',()=>select(c,true),'s3-pin');
      pin.style.left=(c.endpoint-start)/(end-start)*100+'%';
      pin.title='重聽第 '+(cues.indexOf(c)+1)+' 段 · '+clock(c.playbackStart)+' 至 '+clock(c.endpoint);
      pin.setAttribute('aria-label',pin.title);
      pins.append(pin);
    }
  }
  initTranscript();

  function syncClock(t) {
    state.playhead=t;
    state.completedThrough=countAt(t);
    state.done=cue().endpoint===t;
    slider.value=Math.round((t-start)*1000);
    slider.setAttribute('aria-valuetext',clock(t));
    $('output',player).textContent=clock(t)+' / '+clock(end);
    const here=transcript.find(r=>r.start<=t && r.end>t);
    for (const turn of transcript) {
      const row=rows.get(turn.sourceIndex);
      const reached=turn.end<=t;
      if (reached!==row.classList.contains('heard')) {
        row.classList.toggle('heard',reached);
        for (const el of $$('.s3-point',row)) el.title=reached?labels[el.dataset.kind]:'';
      }
      row.classList.toggle('speaking',here===turn && !review() && !state.done && t>start);
    }
    if (lastTurn!==here && here && state.follow && !review()) follow(rows.get(here.sourceIndex));
    lastTurn=here;
  }
  function follow(el,instant=false) {
    if (!mounted || state.folded || !el) return;
    const a=el.getBoundingClientRect(), b=scroll.getBoundingClientRect();
    scroll.scrollTo({top:scroll.scrollTop+a.top-b.top-(b.height-a.height)*.4,behavior:instant?'instant':motion()});
  }
  function focusField(force=false) {
    const el=targetField();
    for (const field of noteFields) field.classList.toggle('s3-focus',field===el);
    if (!el) { host.hideSpotlight(); return; }
    if (el.closest('.paper-page').hidden) $('[data-filter="all"]').click();
    if (force || lastFocus!==el) {
      const top=player.getBoundingClientRect().bottom+15;
      const available=(innerWidth<=900?dock.getBoundingClientRect().top:innerHeight)-top;
      const heading=$$('#page-3 .notes-form-body h3')[noteFields.indexOf(el)];
      const anchor=heading || el;
      const span=el.getBoundingClientRect().bottom-anchor.getBoundingClientRect().top;
      window.scrollBy({top:anchor.getBoundingClientRect().top-top-Math.max(0,(available-span)*.3),behavior:'instant'});
      lastFocus=el;
    }
    spotlight();
  }
  function spotlight() {
    host.hideSpotlight();
    if (!mounted || !state.spotlight || !targetField()) return;
    const b=targetField().getBoundingClientRect();
    const x=clamp(b.left-8,0,innerWidth),y=clamp(b.top-8,0,innerHeight);
    const w=clamp(b.right+8,x,innerWidth),h=clamp(b.bottom+8,y,innerHeight);
    if (w<=x || h<=y) return;
    [[0,0,innerWidth,y],[0,h,innerWidth,innerHeight-h],[0,y,x,h-y],[w,y,innerWidth-w,h-y]].forEach(([left,top,width,height],i)=>{
      const mask=host.masks[i];
      Object.assign(mask.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
      mask.hidden=false;
    });
  }
  function syncRoute() {
    cancelAnimationFrame(routeFrame);
    routeFrame=requestAnimationFrame(()=>{
      const src=review()?.segment || $('.s3-turn.s3-source:last-of-type',scroll) || $$('.s3-source',scroll).at(-1);
      const dest=targetField();
      route.style.display='none';
      if (!mounted || !src || !dest || state.folded || !current().field) return;
      const a=src.getBoundingClientRect(), b=dest.getBoundingClientRect(), v=scroll.getBoundingClientRect();
      const y=clamp(a.top+a.height/2,v.top+4,v.bottom-4), h=clamp(b.top+24,0,innerHeight);
      if (a.bottom<v.top || a.top>v.bottom || b.top<player.getBoundingClientRect().bottom ||
          b.bottom<0 || b.top>innerHeight || a.left<b.right+8) return;
      const x=a.left-2, z=b.right+3;
      $(':scope > path',route).setAttribute('d','M'+x+' '+y+' C'+(x-36)+' '+y+' '+(z+36)+' '+h+' '+z+' '+h);
      route.style.display='block';
    });
  }
  // Native persistence sees only learner text. Generated lines are a projection
  // of the clock. Keep unchanged lines out of the learner's next draft.
  function edited(e) {
    const el=e.target, prior=painted.get(el)||[];
    const lines=el.value.split('\n');
    for (const generated of [...prior].reverse()) {
      const i=lines.lastIndexOf(generated);
      if (i>=0) lines.splice(i,1);
    }
    const value=lines.join('\n');
    manual.set(el,value);
    el.dataset.curationManual=value;
  }
  function paint(el,notes) {
    const own=manual.get(el);
    const value=[own,...notes].filter(Boolean).join('\n');
    if (el.value!==value) {
      const [a,b]=[el.selectionStart,el.selectionEnd];
      el.value=value;
      if (document.activeElement===el) el.setSelectionRange(a,b);
      else el.scrollTop=el.scrollHeight;
    }
    painted.set(el,notes);
  }
  function project(type=false) {
    cancelAnimationFrame(inkFrame);
    writing=false;
    const heard=cues.slice(0,state.completedThrough);
    const now=cue();
    noteFields.forEach((el,i)=>{
      const entries=heard.filter(c=>fieldOf(c)===el);
      const notes=entries.map(c=>c.note);
      const detail=related.get(el);
      detail.hidden=!entries.length;
      const list=$('div',detail);
      list.replaceChildren(...entries.map(c=>button(clock(c.sourceStart)+' · '+c.note,()=>select(c,true))));
      const tags=[...new Set(entries.flatMap(c=>c.tasks))];
      host.stampField(i+1,!entries.length?null:tags.length?tags:['notes']);
      if (type && now.field===el.dataset.note && !reduce() && document.activeElement!==el) {
        const text=notes.pop(), then=performance.now();
        writing=true;
        const step=ms=>{
          const n=Math.min(text.length,Math.ceil((ms-then)/11));
          paint(el,[...notes,text.slice(0,n)]);
          if (n<text.length) inkFrame=requestAnimationFrame(step);
          else {writing=false; syncButtons();}
        };
        inkFrame=requestAnimationFrame(step);
      } else paint(el,notes);
    });
    bank.replaceChildren(node('h2','','三項寫作證據庫'),node('p','','只列已聽到的寫作用途。灰綠色重點只作聆聽筆記。'));
    for (const task of ['A','B','C']) {
      const list=heard.filter(c=>c.tasks.includes(task));
      const entry=node('details','s3-bank-'+task);
      entry.append(node('summary','',labels[task]+' · '+list.length));
      for (const c of list) {
        const note=c===cues[8] ? (task==='A'?'sugar gliders':'need lots of space; HK flats too small') : c.note;
        entry.append(button(note,()=>select(c,true)));
      }
      bank.append(entry);
    }
    lastCount=state.completedThrough;
  }

  function syncButtons() {
    const next=inside('#curation-next'), r=review();
    next.disabled=writing || (!state.done && !r);
    next.textContent=r ? (r===pieces.at(-1)?'逐句取證 →':'下一句 →') :
      state.completedThrough===cues.length?'逐句重溫 →':'下一步 →';
    const play=$('#s3-play',player);
    play.textContent=running?'Ⅱ':'▶';
    play.setAttribute('aria-label',running?'暫停':'播放');
    player.dataset.running=String(running);
  }
  function describe() {
    const r=review(), item=current(), ready=r || state.done;
    const commentary=inside('#curation-explanation');
    inside('#curation-source').textContent=r?'逐句重溫 · '+r.t.speaker+' · '+clock(r.t.start):
      'Pet Club · '+clock(item.playbackStart)+' – '+clock(item.endpoint)+' · DF 3';
    inside('#curation-title').textContent=r?'第 '+(pieces.indexOf(r)+1)+' 句 · '+r.t.speaker:item.title;
    commentary.replaceChildren();
    if (ready) {
      const tags=r?r.tasks:item.tasks.length?item.tasks:item.note?['N']:[];
      for (const tag of tags) {
        const badge=node('span','s3-badge',labels[tag]);
        badge.dataset.kind=tag; commentary.append(badge);
      }
      if (r) {
        commentary.append(node('blockquote','',r.sentence),node('p','',r.t.translation));
        commentary.append(node('p','',tags.length?(r.owner?.why || '這是限制條件，不能當作香港可飼養的例子。'):
          '這句是提問、過場或重複說法，毋須另記。紅線只劃去不用摘錄的字句。'));
        commentary.append(button('返回聆聽筆記',()=>seek(end)));
      } else {
        if (item.note) commentary.append(node('blockquote','',item.note));
        commentary.append(node('p','',item.why));
      }
    } else commentary.append(node('p','','按 ▶ 收聽。留意講者的說法，停頓後核對錄音稿與原卷筆記。'));
    if (state.dialogue) commentary.append(node('p','s3-eddy','Eddy · '+(r?.owner?.help || item.help)));
    if (!r && state.completedThrough===cues.length) commentary.append(button('進入逐句取證 →',host.showData));
    if (!r) commentary.append(button('↺ 重聽本段',()=>select(item,true)));
    if (item.field) {
      const index=noteFields.indexOf(fieldOf(item));
      destination.textContent='DF 3 · '+fields[index]+(ready?' · '+clock(r?r.t.start:item.sourceStart):'');
      fieldOf(item).after(destination);
    } else destination.remove();
  }
  function draw(focus=true,type=false) {
    const r=review(), item=current();
    const picker=inside('#curation-step-jump'), bookmarks=inside('#curation-bookmark-jump');
    const all=state.completedThrough===cues.length?[...cues,...pieces]:cues;
    const label=it=>it.t?'重溫 '+(pieces.indexOf(it)+1)+' · '+it.title:(cues.indexOf(it)+1)+' / '+cues.length+' · '+it.title;
    if (picker.options.length!==all.length) picker.replaceChildren(...all.map(it=>new Option(label(it),it.id)));
    picker.value=item.id;
    bookmarks.replaceChildren(new Option('選擇書籤',''),...all.filter(it=>state.bookmarks.includes(it.id)).map(it=>new Option(label(it),it.id)));
    const marked=state.bookmarks.includes(item.id);
    inside('#curation-bookmark').textContent=marked?'★':'☆';
    inside('#curation-bookmark').setAttribute('aria-pressed',String(marked));
    inside('#curation-bookmark').setAttribute('aria-label',marked?'移除書籤':'加入書籤');
    const count=r?'逐句重溫 '+(pieces.indexOf(r)+1)+' / '+pieces.length+' · 聆聽已完成':
      '聆聽 '+(cues.indexOf(cue())+1)+' / '+cues.length+' · '+state.completedThrough+' 已完成';
    inside('#curation-step-count').textContent=count;
    inside('#curation-spotlight').checked=state.spotlight;
    inside('#s2-eddy').checked=state.dialogue;
    if (type || lastCount!==state.completedThrough) project(type);
    const sources=r?[r.t.sourceIndex]:state.done?item.turns.filter(i=>spans[i]):[];
    for (const [index,row] of rows) row.classList.toggle('s3-source',sources.includes(index));
    $('.s3-review',scroll)?.classList.remove('s3-review');
    r?.segment.classList.add('s3-review');
    syncClock(state.playhead);
    describe();
    syncButtons();
    host.updateRail();
    if (focus) {
      inside('.curation-content').scrollTop=0;
      dock.scrollTop=0;
      focusField(type || !!r);
      if (r) follow(r.segment,true);
      else if (state.follow && sources.length) follow(rows.get(sources.at(-1)),true);
      else if (state.follow && lastTurn) follow(rows.get(lastTurn),true);
    }
    syncRoute();
    save();
  }

  // Playback has a single stop transaction. A deliberate seek instead rebuilds
  // the reached prefix and selects the next interval at an exact boundary.
  function halt() {
    ++runId;
    running=false;
    cancelAnimationFrame(frame);
    audio.pause();
  }
  function tick() {
    if (!running) return;
    const t=audio.currentTime, c=cue();
    if (!audio.seeking && t>=c.endpoint) {
      halt();
      audio.currentTime=c.endpoint;
      syncClock(c.endpoint);
      draw(true,true);
      return;
    }
    if (!audio.seeking && t>=state.playhead) syncClock(t);
    if (performance.now()-lastSave>750) {lastSave=performance.now(); save();}
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(tick);
  }
  function play() {
    if (running) { halt(); syncButtons(); save(); return; }
    if (review() || state.done) return select(cue(),true);
    const id=++runId;
    running=true;
    audio.playbackRate=state.speed;
    audio.currentTime=state.playhead;
    syncButtons();
    audio.play().then(()=>{
      if (id===runId) tick();
    }).catch(()=>{
      if (id===runId) {
        halt(); syncButtons();
        inside('#s2-status').textContent='未能播放錄音，請檢查網絡後重試。';
      }
    });
  }
  function seek(t) {
    halt();
    if (writing) project();
    t=Math.round(clamp(t,start,end)*1000)/1000;
    state.reviewId='';
    state.cueId=cueAt(t).id;
    audio.currentTime=t;
    syncClock(t);
    draw();
  }
  function select(item,auto=false) {
    if (!item) return;
    if (item.t) {
      if (state.playhead!==end) return;
      halt(); state.reviewId=item.id;
      state.folded=false; view(); draw();
    } else {
      seek(item.playbackStart);
      if (auto) play();
    }
  }
  function jump(id) {select(cueById(id)||pieces.find(p=>p.id===id));}
  function previous() {
    const r=review();
    if (r) return r===pieces[0]?seek(end):select(pieces[pieces.indexOf(r)-1]);
    if (cue()===cues[0]) return host.showCategories();
    select(cues[cues.indexOf(cue())-1]);
  }
  function next() {
    if (inside('#curation-next').disabled) return;
    if (review()) return review()===pieces.at(-1) ? host.showData() : select(pieces[pieces.indexOf(review())+1]);
    if (cue()===cues.at(-1)) return select(pieces[0]);
    select(cues[cues.indexOf(cue())+1],true);
  }
  audio.ontimeupdate=()=>{ if (running && !audio.paused) tick(); };
  audio.onerror=()=>{ if (mounted) {halt();syncButtons();inside('#s2-status').textContent='未能載入錄音，請檢查網絡。';} };
  $('#s3-play',player).onclick=play;
  $('select',player).onchange=e=>{state.speed=audio.playbackRate=Number(e.target.value);save();};
  slider.oninput=()=>{ resumeDrag ||= running; seek(start+Number(slider.value)/1000); };
  slider.onchange=()=>{ if (resumeDrag && !state.done) play(); resumeDrag=false; };
  const pinToggle=$('#s3-pins',player);
  pinToggle.onclick=()=>{state.pins=!state.pins;view();save();};

  function fit() {
    if (!mounted) return;
    const small=innerWidth<=1199;
    const t=small?player.getBoundingClientRect().bottom+5:rail.getBoundingClientRect().bottom+95;
    const maxW=innerWidth-20,maxH=Math.max(115,innerHeight-t-12);
    const natural={w:small?Math.min(maxW,430):taskMap.offsetWidth,h:Math.min(maxH,610)};
    const box=state.rect || natural;
    const w=clamp(box.w,Math.min(322,maxW),maxW),h=clamp(box.h,Math.min(210,maxH),maxH);
    const x=clamp(box.x??(innerWidth-w-16),6,innerWidth-w-6);
    const y=clamp(box.y??t,Math.min(t,player.getBoundingClientRect().bottom+5),Math.max(t,innerHeight-h-8));
    Object.assign(pane.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
    syncRoute();
  }
  function view() {
    pins.hidden=!state.pins;
    pinToggle.setAttribute('aria-pressed',String(state.pins));
    pinToggle.textContent=state.pins?'隱藏停頓點':'顯示停頓點';
    player.classList.toggle('with-pins',state.pins);
    $('select',player).value=String(state.speed);
    pane.classList.toggle('translated',state.zh);
    pane.classList.toggle('folded',state.folded);
    $('#s3-zh',pane).setAttribute('aria-pressed',String(state.zh));
    $('#s3-follow',pane).setAttribute('aria-pressed',String(state.follow));
    $('#s3-fold',pane).textContent=state.folded?'＋':'−';
    $('#s3-fold',pane).setAttribute('aria-label',state.folded?'展開錄音稿':'收起錄音稿');
    fit();
  }
  $('#s3-fit',player).onclick=()=>{state.rect=null; state.folded=false;view();follow(review()?.segment||rows.get(lastTurn?.sourceIndex));save();};
  for (const k of ['zh','follow','fold']) $('#s3-'+k,pane).onclick=()=>{
    const prop=k==='fold'?'folded':k;
    state[prop]=!state[prop]; view();
    if (state.follow) follow(review()?.segment||$('.s3-source',scroll)||rows.get(lastTurn?.sourceIndex));
    save();
  };
  function unfollow() {
    if (!state.follow) return;
    state.follow=false;
    $('#s3-follow',pane).setAttribute('aria-pressed','false');
    save();
  }
  scroll.onwheel=scroll.ontouchstart=unfollow;
  scroll.onkeydown=e=>{if (/^(Arrow|Page|End|Home)/.test(e.key)) unfollow();};
  scroll.onscroll=syncRoute;
  function grip(el,corner='') {
    el.onpointerdown=e=>{
      if (e.target.closest('button') || e.button!==0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const b=pane.getBoundingClientRect(), x=e.clientX, y=e.clientY;
      el.onpointermove=p=>{
        const dx=p.clientX-x, dy=p.clientY-y;
        const l=corner.includes('w'), u=corner.includes('n');
        state.rect={x:b.x+(!corner||l?dx:0),y:b.y+(!corner||u?dy:0),
          w:b.width+(corner?(l?-dx:dx):0),h:state.folded?parseFloat(pane.style.height):b.height+(corner?(u?-dy:dy):0)};
        fit();
      };
      el.onlostpointercapture=()=>{el.onpointermove=null;save();};
    };
  }
  grip($('header',pane));
  for (const corner of ['nw','ne','sw','se']) {
    const handle=node('i','s3-grip '+corner);
    pane.append(handle); grip(handle,corner);
  }

  function ask() {
    const it=current();
    openPanel('需要更多協助 · 提問');
    const box=node('textarea');
    box.setAttribute('aria-label','你的問題');
    box.maxLength=4000; box.value=state.drafts[it.id]||'';
    panelBody.append(node('strong','','2014 B1 · Pet Club · '+clock(it.t?.start??it.playbackStart)),
      node('p','',it.help || it.owner?.help || '這一句有提供新的筆記內容嗎？'),box,node('small','','草稿只儲存在本機。'));
    box.oninput=()=>{state.drafts[it.id]=box.value;save();};
    box.focus();
  }
  function find() {
    openPanel('搜尋聆聽步驟及書籤');
    const input=node('input'),list=node('div');
    input.setAttribute('aria-label','搜尋');
    input.oninput=()=>{
      const options=[...inside('#curation-step-jump').options];
      list.replaceChildren(...options.filter(o=>o.text.toLowerCase().includes(input.value.trim().toLowerCase())).map(o=>
        button((state.bookmarks.includes(o.value)?'★ ':'')+o.text,()=>{panel.close(); jump(o.value);})));
    };
    panelBody.append(input,list);input.oninput();input.focus();
  }
  function manage() {
    openPanel('聆聽錄音 · 存檔 '+slot);
    const select=node('select'), input=node('input');
    select.setAttribute('aria-label','選擇存檔');
    for (let n=1;n<=5;n++) select.add(new Option('存檔 '+n,n,false,n===slot));
    select.onchange=()=>{panel.close();unmount();host.switchSlot(Number(select.value));};
    const info=node('p','','分類與聆聽共用存檔編號。匯出只包含聆聽進度、設定、書籤及提問。原卷手寫筆記獨立保留。');
    input.type='file'; input.accept='.json';
    input.onchange=async()=>{
      const file=input.files[0];
      if (!file) return;
      try {
        const raw=JSON.parse(await file.text());
        if (raw.sequence!==data.version || raw.version!==7 || !cueById(raw.cueId) || !Number.isFinite(raw.playhead)) throw Error();
        const nextState=normalize(raw);
        if (confirm('用匯入的聆聽進度取代目前存檔？')) {
          panel.close();halt();state=nextState;lastCount=-1;
          view();audio.currentTime=state.playhead;draw();
        }
      } catch {info.textContent='檔案不符。請選取 2014 B1 聆聽存檔。';}
    };
    panelBody.append(select,info,button('立即儲存',()=>{info.textContent=save()?'已儲存。':'請匯出存檔。';}),
      button('匯出',()=>{
        const a=node('a');
        a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));
        a.download='2014-b1-podcast-'+slot+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      }),input);
  }
  function keyboard(e) {
    if (panel.open || e.defaultPrevented || e.metaKey || e.altKey || e.ctrlKey ||
        e.target.closest('input,textarea,select,[contenteditable],.s3-scroll')) return;
    if (e.key==='Escape') host.close();
    if (e.key==='ArrowLeft') {e.preventDefault();previous();}
    if (e.key==='ArrowRight') {e.preventDefault();next();}
  }
  function bind() {
    inside('#curation-close').onclick=host.close;
    inside('#curation-prev').onclick=previous;
    inside('#curation-next').onclick=next;
    inside('#curation-help').onclick=inside('#s2-ask').onclick=ask;
    inside('#s2-search').onclick=find;
    inside('#s2-save').onclick=manage;
    inside('#curation-step-jump').onchange=e=>jump(e.target.value);
    inside('#curation-bookmark-jump').onchange=e=>jump(e.target.value);
    inside('#curation-bookmark').onclick=()=>{
      const id=current().id;
      state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(v=>v!==id):[...state.bookmarks,id];draw(false);
    };
    inside('#curation-spotlight').onchange=e=>{state.spotlight=e.target.checked;focusField(true);save();};
    inside('#s2-eddy').onchange=e=>{state.dialogue=e.target.checked;describe();save();};
  }
  function resize() {fit();focusField(true);}
  function pagehide() { halt();syncButtons();save(); }
  function mount(n) {
    if (mounted) {lastCount=-1;draw();return;}
    slot=n; state=restore(n); mounted=true;
    document.body.classList.add('podcast-active');
    dock.replaceChildren(...content);
    taskMap.replaceChildren(bank);
    document.body.append(player,pane,route);
    noteFields.forEach(el=>{
      manual.set(el,el.value); el.dataset.curationManual=el.value;
      el.addEventListener('input',edited);
      const detail=node('details','s3-related');
      detail.append(node('summary','','顯示相關錄音內容'),node('div'));
      el.before(detail); related.set(el,detail);
    });
    bind();
    if (!audio.src) audio.src=media.url;
    audio.currentTime=state.playhead;
    view();draw();focusField(true);
    window.addEventListener('resize',resize);
    window.addEventListener('pagehide',pagehide);
    window.addEventListener('scroll',syncRoute);
    document.addEventListener('keydown',keyboard);
  }
  function unmount() {
    if (!mounted) return;
    halt();save();mounted=false;
    cancelAnimationFrame(inkFrame);cancelAnimationFrame(routeFrame);
    window.removeEventListener('resize',resize);
    window.removeEventListener('pagehide',pagehide);
    window.removeEventListener('scroll',syncRoute);
    document.removeEventListener('keydown',keyboard);
    noteFields.forEach(el=>{
      el.value=manual.get(el);delete el.dataset.curationManual;
      el.removeEventListener('input',edited);
      el.classList.remove('s3-focus');related.get(el).remove();
    });
    for (const el of [player,pane,route,destination]) el.remove();
    document.body.classList.remove('podcast-active');
    host.hideSpotlight();
    lastCount=-1; lastTurn=lastFocus=null; writing=resumeDrag=false;
  }
  // Later chapters can inspect all six real fields. This projection never
  // seeks, plays, or changes the saved listening cursor or completion tuple.
  function noteView(open) {
    for (const el of noteFields) {
      if (open && !el.hasAttribute('data-curation-manual')) {
        manual.set(el,el.value);
        el.dataset.curationManual=el.value;
        paint(el,cues.filter(c=>c.field===el.dataset.note).map(c=>c.note));
        el.addEventListener('input',edited);
        el.scrollTop=0;
      } else if (!open && el.hasAttribute('data-curation-manual')) {
        el.removeEventListener('input',edited);
        el.value=manual.get(el);
        delete el.dataset.curationManual;
      }
    }
  }
  return {mount,unmount,spotlight,noteView,fullCount:cues.length+'/'+cues.length,counter:n=>{
    const saved=mounted?state:restore(n);
    return (mounted?cues.indexOf(cue())+1:saved.completedThrough)+'/'+cues.length;
  }};
};
