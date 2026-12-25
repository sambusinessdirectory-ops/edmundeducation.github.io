/* The shelf is optional. The library owns catalogue, access checks and routing. */
(() => {
  'use strict';
  const root = document.querySelector('[data-vinyl]');
  if (!root) return;
  const $ = selector => root.querySelector(selector);
  const stage = $('.vs-stage'), track = $('.vs-track'), toggle = $('.vs-toggle');
  const title = $('.vs-title'), artist = $('.vs-artist'), count = $('.vs-count');
  const decades = $('.vs-years'), open = $('.vs-open'), panel = $('.vs-panel');
  const listen = $('.vs-listen'), jump = $('.vs-jump');
  let previewId=null, shelfPreview=false, rolling=false, skipRoll=false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const year = song => Number(window.SONG_DIFFICULTY_DATA?.[song.slug]?.year) || 0;
  const era = song => Math.floor(year(song)/10)*10;
  const mod = (n,m) => ((n%m)+m)%m;
  const clamp = (n,min,max) => Math.min(max, Math.max(min,n));
  const pad = n => String(n).padStart(2,'0');
  const nodes = new Map();
  let pool = [], songs = [], decade = 0, api, selected, generation = 0;
  let position = 0, target = 0, size = 0, pitch = 0, radius = 0;
  let peek = 0, want = 0, frame = 0, then = 0, drag, busy = false;
  let previewTimer;
  function cancelDwell(){
    clearTimeout(previewTimer);previewTimer=undefined;
  }
  function schedulePreview(){
    if(previewTimer || previewId!==null || listen.hidden || busy || drag)return;
    const song=songs[mod(target,songs.length)];
    if(!song)return;
    previewTimer=setTimeout(()=>{
      previewTimer=undefined;
      if(busy || drag || previewId!==null || selected!==song.id || panel.hidden ||
         document.hidden || !stage.matches(':hover') || !stage.clientWidth)return;
      api.listen(song,false);
    },650);
  }
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){cancelDwell();clearTimeout(hoverTimer);}});
  document.addEventListener('visibilitychange',cancelDwell);
  let hoverTimer, wheelTimer, wheel = 0, blockClick = false, lastHoverX, lastHoverY, hoverSlot;
  let restore = false, savedY = 0;
  const palette = [
    ['#242626','#fff2d5'],['#83302c','#ffedcf'],['#ead9b7','#3d261a'],
    ['#193e54','#ebdbb7'],['#ebc0b8','#501e27'],['#284f40','#eee3bc'],
    ['#c38c38','#2b1906'],['#45384e','#ffe8d3'],['#e9e4d9','#24222a']
  ];
  function collapse(value) {
    if(value)cancelDwell();
    if(value && shelfPreview)window.SongPreview?.stop();
    panel.hidden = value;
    toggle.setAttribute('aria-expanded',String(!value));
    toggle.textContent = value ? '展開唱片架 ＋' : '收起唱片架 −';
    if (!value) measure();
    else if(decade && api){decade=0;api.refresh();}
  }
  let folded;
  try { folded = localStorage.getItem('ee.vinyl.folded'); } catch {}
  collapse(folded === null || folded === undefined ? reduce.matches : folded === '1');
  toggle.onclick = () => {
    collapse(!panel.hidden);
    try { localStorage.setItem('ee.vinyl.folded',panel.hidden?'1':'0'); } catch {}
  };
  $('.vs-skip').onclick = () => {
    const grid = document.querySelector('[data-song-grid]');
    (grid.querySelector('[tabindex]') || grid).focus({preventScroll:true});
    grid.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
  };
  function measure() {
    const w = stage.clientWidth;
    if (!w) return;
    size = Math.round(Math.min(304,w*.48,205+w*.085));
    pitch = Math.round(clamp(size*.136,25,42));
    radius = Math.ceil(w/(2*pitch))+2;
    stage.style.setProperty('--vs-size',size+'px');
    stage.style.setProperty('--vs-pitch',pitch+'px');
    draw();
  }
  new ResizeObserver(measure).observe(stage);
  function build(i) {
    const index = mod(i,songs.length), song = songs[index];
    const node = document.createElement('div');
    node.className = 'vs-case';
    node.dataset.slot = i;
    const [bg,fg] = palette[mod(index*5+3,palette.length)];
    node.style.setProperty('--vs-bg',bg);
    node.style.setProperty('--vs-fg',fg);
    node.innerHTML = '<div class="vs-spine"><b>◉</b><strong></strong><em></em><small></small></div>'+
      '<div class="vs-face"><div class="vs-pull"><div class="vs-disc"><span></span></div></div><div class="vs-jacket"><strong></strong></div></div>';
    const spine = node.firstChild, face = node.lastChild;
    spine.children[1].textContent = song.title;
    spine.children[2].textContent = song.singer;
    spine.lastChild.textContent = year(song) || pad(index+1);
    face.lastChild.firstChild.textContent = song.title;
    const src = api.cover(song);
    if (src) {
      const img = new Image();
      img.alt = ''; img.referrerPolicy = 'no-referrer'; img.decoding = 'async';
      img.onerror = () => img.remove();
      img.src = src;
      face.lastChild.append(img);
      const stamp = img.cloneNode();
      stamp.onerror = () => stamp.remove();
      spine.firstChild.append(stamp);
      const label = img.cloneNode();
      label.onerror = () => label.remove();
      face.querySelector(".vs-disc span").append(label);
    }
    track.append(node);
    nodes.set(i,node);
    return node;
  }
  // The two turning jackets share one extra jacket-width between them.
  // All other sleeves move as a rigid row, including at the wrap point.
  function draw() {
    if (!size || !songs.length || panel.hidden) return;
    const n = songs.length, center = Math.round(position);
    const left = n>=8 ? center-radius : 0;
    const right = n>=8 ? center+radius : n-1;
    for (const [i,node] of nodes) {
      if(i<left || i>right){node.remove();nodes.delete(i);}
    }
    for(let i=left;i<=right;i++){
      const d = i-position, a = Math.min(1,Math.abs(d)), f = 1-a;
      const node = nodes.get(i) || build(i);
      const spine = node.firstChild, face = node.lastChild;
      const extra = size-pitch + peek*size*.48;
      const x = d*pitch + clamp(d,-1,1)*extra/2 - f*peek*size*.24;
      const width = pitch + f*(size-pitch);
      node.classList.toggle('vs-current',i===Math.round(target));
      node.style.width = width+'px';
      node.style.transform = 'translate3d('+(x-width/2)+'px,'+(-f*size*.024)+'px,0) rotate('+(-3*f)+'deg)';
      node.style.zIndex = Math.round(100+f*100-Math.abs(d));
      face.hidden = !f;
      spine.hidden = !a;
      if (a) spine.style.transform = a===1 ? 'none' : 'rotateY('+Math.acos(a)+'rad)';
      if(f){
        face.style.transform = 'translateX('+(pitch*a)+'px) rotateY('+(-Math.acos(f))+'rad)';
        face.firstChild.style.transform = 'translateX('+(peek*52)+'%) rotate('+(peek*105)+'deg)';
      }
    }
  }
  function tick(now) {
    frame = 0;
    const dt = Math.min(48,now-then || 16);
    then = now;
    const ease = (from,to,tau) => reduce.matches || Math.abs(to-from)<.001 ? to : from+(to-from)*(1-Math.exp(-dt/tau));
    position = ease(position,target,drag ? 30:80);
    peek = ease(peek,Math.abs(position-target)>.35 ? 0 : want,105);
    draw();
    if (position!==target || peek!==want) animate();
  }
  function animate() {
    if(frame)return;
    if(performance.now()-then>80)then=performance.now();
    frame=requestAnimationFrame(tick);
  }
  function label() {
    const index = mod(Math.round(target),songs.length);
    const song = songs[index];
    if(!song || (drag && selected===song.id))return;
    if(previewId!==null && previewId!==song.id)window.SongPreview?.stop();
    selected = song.id;
    listen.hidden = !api.listen || !window.SONG_PREVIEW_HOOKS?.[song.slug];
    const data = window.SONG_DIFFICULTY_DATA?.[song.slug];
    if(title.textContent!==song.title && !reduce.matches && title.animate){
      title.animate([{opacity:.38,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
    }
    title.textContent = song.title;
    artist.textContent = [song.singer,data?.year,data?.genre].filter(Boolean).join('  ·  ');
    count.textContent = pad(index+1)+' / '+pad(songs.length);
    stage.setAttribute('aria-label',song.title+' · '+song.singer+'，左右方向鍵選歌，Enter 開始賞析');
  }
  function choose(i,preview=0) {
    if(busy || !songs.length)return;
    cancelDwell();clearTimeout(hoverTimer);hoverSlot=undefined;
    target = songs.length>=8 ? i : mod(i,songs.length);
    want = preview;
    label();animate();
  }
  function advance(dir){choose(Math.round(target)+dir);}
  $('.vs-prev').onclick = () => advance(-1);
  $('.vs-next').onclick = () => advance(1);
  function clearMotion() {
    cancelDwell();clearTimeout(hoverTimer);clearTimeout(wheelTimer);hoverSlot=undefined;
    cancelAnimationFrame(frame);frame=0;wheel=0;drag=null;
    stage.classList.remove('vs-drag');
    busy=false;open.disabled=false;
    rolling=false;jump.hidden=true;listen.disabled=false;
    toggle.disabled=false;decades.inert=false;$('.vs-skip').disabled=false;
    root.classList.remove('vs-rolling');
    open.firstChild.nodeValue='開始賞析 ';root.removeAttribute('aria-busy');
  }
  async function extract(i=Math.round(target)) {
    if(busy || !songs.length)return;
    if(previewId!==null)window.SongPreview?.stop();
    choose(i, i===target ? want : 0);
    const id = selected, token = ++generation;
    busy=true;open.disabled=true;listen.disabled=true;root.setAttribute('aria-busy','true');
    savedY = root.getBoundingClientRect().top;
    try {
      if(!reduce.matches) {
        // Finish centering before pulling the disc past the sleeve edge.
        if(Math.abs(position-target)>.02)await new Promise(r=>setTimeout(r,290));
        if(token!==generation)return;
        position=target;want=1.99;animate();
        await new Promise(r=>setTimeout(r,580));
      }
      if(token!==generation)return;
      open.firstChild.nodeValue='載入中… ';
      restore=true;
      const success = await api.open(id);
      if(token!==generation)return;
      if(!success){restore=false;want=0;animate();}
    } finally {
      if(token===generation)clearMotion();
    }
  }
  open.onclick=()=>extract();
  listen.onclick=()=>{
    cancelDwell();
    if(root.classList.contains('vs-blocked')){
      document.querySelector('.song-hook-play')?.click();return;
    }
    if(previewId!==null){window.SongPreview?.stop();return;}
    if(!busy && songs.length)api.listen(songs[mod(Math.round(target),songs.length)]);
  };
  function playback(id,status,fromShelf){
    if(status==='blocked' && id===previewId){
      root.classList.add('vs-blocked');listen.textContent='▶ 播放試聽';return;
    }
    if(status==='playing' && id===previewId){
      root.classList.remove('vs-blocked');listen.textContent='■ 停止試聽';
    }
    if(status==='stop'){
      previewId=null;shelfPreview=false;
      root.classList.remove('vs-playing','vs-listening','vs-blocked');
      listen.textContent='▶ 試聽';listen.setAttribute('aria-pressed','false');
      if(!busy){want=0;animate();}
      return;
    }
    if(busy || panel.hidden || root.hidden)return;
    if(status==='loading'){
      const index=songs.findIndex(song=>song.id===id);
      if(index<0)return;
      cancelDwell();clearTimeout(hoverTimer);
      if(selected!==id)choose(index,1);
      previewId=id;shelfPreview=fromShelf;
      root.classList.add('vs-listening');
      if(fromShelf && innerWidth<=900){
        const box=stage.getBoundingClientRect();
        const top=Math.max(60,(innerHeight*.57-box.height)/2);
        window.scrollBy({top:box.top-top,behavior:reduce.matches?'instant':'smooth'});
      }
      listen.textContent='■ 停止試聽';listen.setAttribute('aria-pressed','true');
      want=1;animate();
    }
    if(id===previewId)root.classList.toggle('vs-playing',status==='playing');
  }
  // Roll only the last few records, even when the assignment is near the end.
  // Keep the same authorised open callback and original selection on return.
  jump.onclick=()=>{skipRoll=true;};
  async function assigned(id){
    const index=songs.findIndex(s=>s.id===id);
    if(index<0 || root.hidden || panel.hidden || reduce.matches || !stage.clientWidth)return false;
    window.SongPreview?.stop();
    clearMotion();
    const token=++generation;
    busy=rolling=true;skipRoll=false;
    jump.hidden=false;listen.disabled=open.disabled=toggle.disabled=true;
    decades.inert=true;$('.vs-skip').disabled=true;
    root.classList.add('vs-rolling');
    root.setAttribute('aria-busy','true');
    const start=songs.length>=8 ? index-6 : (index===0?songs.length-1:0);
    position=target=start;peek=want=0;label();draw();
    root.scrollIntoView({block:'center',behavior:'instant'});
    jump.focus({preventScroll:true});
    const time=performance.now();
    // A timer also completes the route when animation frames are suspended.
    await new Promise(resolve=>{
      let raf;
      const timer=setTimeout(finish,2000);
      function finish(){
        clearTimeout(timer);cancelAnimationFrame(raf);resolve();
      }
      function paint(){
        const elapsed=performance.now()-time;
        if(token!==generation || skipRoll || reduce.matches || elapsed>=1900){
          finish();return;
        }
        const t=clamp((elapsed-100)/1020,0,1);
        position=start+(index-start)*(1-Math.pow(1-t,2.4));
        const next=Math.round(position);
        if(target!==next){target=next;label();}
        const pull=clamp((elapsed-1180)/610,0,1);
        peek=1.99*pull*pull*(3-2*pull);
        draw();
        raf=requestAnimationFrame(paint);
      }
      raf=requestAnimationFrame(paint);
    });
    if(token!==generation)return true;
    position=target=index;peek=want=1.99;label();draw();
    savedY=root.getBoundingClientRect().top;restore=true;
    root.classList.remove('vs-rolling');
    jump.hidden=true;open.firstChild.nodeValue='載入中… ';
    try{
      const success=await api.open(id);
      if(token===generation && !success){restore=false;want=0;animate();}
    }finally{if(token===generation)clearMotion();}
    return true;
  }
  stage.onkeydown=e=>{
    if(rolling){skipRoll=true;return;}
    if(e.key==='ArrowLeft')advance(-1);
    else if(e.key==='ArrowRight')advance(1);
    else if(e.key==='Home')choose(0);
    else if(e.key==='End')choose(songs.length-1);
    else if(e.key==='Enter'||e.key===' ')extract();
    else if(e.key==='Escape')choose(Math.round(target));
    else return;
    e.preventDefault();
  };
  const slot = el => el?.closest?.('.vs-case')?.dataset.slot;
  stage.onpointerdown=e=>{
    if(busy || !e.isPrimary || e.button!==0)return;
    if(previewId!==null && !shelfPreview)window.SongPreview?.stop();
    cancelDwell();clearTimeout(hoverTimer);
    drag={x:e.clientX,at:target,start:performance.now(),i:hoverSlot ?? slot(e.target),moving:false};
    blockClick=false;
    stage.setPointerCapture(e.pointerId);
  };
  // WebKit can dispatch pointermove at the same screen point after scrolling.
  // Keep a keyboard selection stable as the shelf scrolls under the pointer.
  document.addEventListener('pointermove', e=>{
    if(e.pointerType==='mouse' && !stage.contains(e.target)){
      lastHoverX=e.clientX;lastHoverY=e.clientY;
    }
  },{passive:true});
  stage.onpointermove=e=>{
    if(busy || !songs.length)return;
    if(drag){
      const dx = drag.x-e.clientX;
      if(!drag.moving && Math.abs(dx)<7)return;
      drag.moving=true;stage.classList.add('vs-drag');
      target=drag.at+dx/(pitch*1.9);
      if(songs.length<8)target=clamp(target,0,songs.length-1);
      want=0;label();animate();return;
    }
    if(previewId!==null && !window.SongPreview?.hoveringShelf?.())return;
    if(e.pointerType!=='mouse' || Math.hypot(e.clientX-lastHoverX,e.clientY-lastHoverY)<3)return;
    lastHoverX=e.clientX;lastHoverY=e.clientY;hoverSlot=undefined;
    const item=slot(e.target);
    clearTimeout(hoverTimer);
    // Allow time to cross the spines on the way to the floating lyrics.
    if(previewId!==null){
      if(item!==undefined && +item!==target){
        hoverTimer=setTimeout(()=>{
          if(busy || drag || !window.SongPreview?.hoveringShelf?.())return;
          window.SongPreview.stop();
          choose(+item,1);hoverSlot=item;
          if(!listen.hidden)api.listen(songs[mod(target,songs.length)],false);
        },650);
      }
      return;
    }
    if(item===undefined){cancelDwell();want=0;animate();return;}
    if(+item===target){want=1;animate();schedulePreview();}
    else {
      cancelDwell();
      hoverTimer=setTimeout(()=>{if(!busy&&!drag){choose(+item,1);hoverSlot=item;schedulePreview();}},135);
    }
  };
  stage.onpointerleave=e=>{
    if(e.pointerType!=='mouse')return;
    cancelDwell();hoverSlot=undefined;clearTimeout(hoverTimer);
    if(!busy&&!drag&&previewId===null){want=0;animate();}
  };
  stage.onpointerup=e=>{
    if(!drag)return;
    const {moving,at,start,i}=drag;drag=null;
    stage.classList.remove('vs-drag');
    if(moving){
      const momentum=clamp((target-at)*95/Math.max(45,performance.now()-start),-3,3);
      let next=Math.round(target+momentum);
      if(songs.length<8)next=clamp(next,0,songs.length-1);
      choose(next);blockClick=true;
    } else if(i!==undefined){
      if(e.pointerType!=='mouse' && (+i!==target || !want))choose(+i,1);
      else extract(+i);
    }
  };
  stage.onpointercancel=()=>{
    if(!drag)return;
    drag=null;stage.classList.remove('vs-drag');choose(Math.round(target));
  };
  stage.onclick=e=>{if(e.detail===0&&!blockClick)extract();};
  stage.addEventListener('wheel',e=>{
    if(busy||e.ctrlKey||songs.length<2)return;
    const dx=e.shiftKey?e.deltaY:e.deltaX;
    if(!dx || (!e.shiftKey && Math.abs(dx)<Math.abs(e.deltaY)))return;
    e.preventDefault();wheel+=dx*(e.deltaMode?16:1);
    if(Math.abs(wheel)>=60){advance(Math.sign(wheel));wheel=0;}
    clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>wheel=0,160);
  },{passive:false});
  function filter(list) {
    return decade ? list.filter(s=>era(s)===decade) : list;
  }
  function sync(list,callbacks) {
    api=callbacks;
    pool=list;
    const available=[...new Set(pool.map(era).filter(Boolean))].sort((a,b)=>a-b);
    if(!available.includes(decade))decade=0;
    const next=filter(pool);
    root.hidden=!pool.length;
    const active=decades.contains(document.activeElement);
    decades.replaceChildren();
    for(const value of [0,...available]){
      const button=document.createElement('button');
      button.type='button';button.textContent=value?value+'s':'全部';
      button.setAttribute('aria-pressed',String(value===decade));
      button.onclick=()=>{decade=value;api.refresh();};
      decades.append(button);
      if(active && value===decade)button.focus({preventScroll:true});
    }
    for(const b of root.querySelectorAll('.vs-prev,.vs-next'))b.disabled=next.length<2;
    const changed=next.length!==songs.length || next.some((s,i)=>s!==songs[i]);
    if(changed){
      generation++;clearMotion();nodes.clear();track.replaceChildren();
      songs=next;position=target=Math.max(0,songs.findIndex(s=>s.id===selected));
      peek=want=0;label();
    }
    if(!root.hidden)measure();
    return next;
  }
  function back(){
    if(!restore || root.hidden || panel.hidden){restore=false;return false;}
    restore=false;
    measure();
    window.scrollBy({top:root.getBoundingClientRect().top-savedY,behavior:'instant'});
    stage.focus({preventScroll:true});
    peek=reduce.matches?0:1.99;want=0;draw();animate();
    return true;
  }
  function reset(){
    generation++;clearMotion();restore=false;decade=0;selected=undefined;
    nodes.clear();track.replaceChildren();pool=songs=[];root.hidden=true;
    title.textContent=artist.textContent=count.textContent='';
    stage.removeAttribute('aria-label');
  }
  function leave(route){
    if(route!=='song' || !restore){
      generation++;clearMotion();restore=false;
      position=target=Math.round(target);want=peek=0;
    }
  }
  window.SongVinyl={assigned,playback,sync,filter,back,reset,leave,opening:()=>restore && busy};
})();
