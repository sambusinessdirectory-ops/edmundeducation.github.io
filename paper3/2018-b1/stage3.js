// Single owner of the B1 recording, notes, cue clock and transcript. See docs/paper3/2018-b1-stage3.md.
(() => {
  'use strict';
  const B=window.B1, {tracks,cues,turns,byRecord,fields}=B.listening;
  const $=s=>document.querySelector(s), el=tag=>document.createElement(tag);
  const source=id=>spans.get(id);
  const note=key=>ink.get(key);
  const sheet={}, spans=new Map(), rows=new Map(), ink=new Map();
  const speeds=[.75,1,1.25,1.5];
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  const clean=s=>s.trim().replace(/\s+/g,' ');
  const steps=cues.map(cue=>({
    id:cue.id,title:'聽寫 · '+cue.title,cue,task:cue.tasks[0],
    help:cue.question+'　按「重播本段」可從上一個停頓點再聽一次。',
    target:()=>sheet[cue.field].frame
  }));
  const lookup=new Map();
  for(const turn of turns){
    for(const r of turn.records){
      const step={id:'2018-b1-review-'+r.id,title:(turn.track==='directions'?'指示':'逐句')+' · '+r.typeLabel.split('／').at(-1),
        record:r.id,turn,task:'ABC'[r.type-1],help:r.analysis[2],target:()=>sheet[reviewField(r.id)].frame};
      steps.push(step);lookup.set(r.id,step);
    }
  }
  steps.push({id:'2018-b1-listening-verify',title:'核對五欄筆記',target:()=>$('#page-3 .conference-notes h2'),
    help:'把大會的公司資料、給 Paul 的遊戲介紹和只供聆聽的旁枝分開。'});
  let audio,player,panel,list,seek,pins,speed,time,playButton,replay,language,follow,pinButton,status,route,showText;
  let selected=null, track='', pos=0, finished=false, activeRow=null, serial=0, frame=0, timer=0, lastSave=0;
  let pending=null, jumping=null, routeTimer=0, previousBody=null, panelDrag=null;
  const state=()=>B.state.data[3];
  const preferences=()=>state().prefs;
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const active=()=>selected && B.state.stage===3 && B.current()===selected;

  // Values in the real textareas are the completed lines followed by the learner's own text.
  // The ink layer is visual only, so partial typewriter frames never enter storage.
  function reviewField(id){
    const n=Number(id.slice(6));
    return n<96?'3-1':n<176?'3-2':n<204?'3-3':n<240?'3-4':'3-5';
  }
  function initNotes(){
    for(const key of Object.keys(fields)){
      const field=$('#page-3 textarea[data-note="'+key+'"]');
      const frame=el('div'),mirror=el('div');
      frame.className='b1s3-sheet';
      mirror.className='b1s3-ink';
      mirror.setAttribute('aria-hidden','true');
      field.before(frame);frame.append(field,mirror);
      const entry=sheet[key]={field,frame,mirror,key,lines:[]};
      field.addEventListener('input',()=>{
        if(!previousBody)return;
        const value=field.value;
        // A learner can type above, between or over generated lines. Remove each
        // unchanged generated line once, keeping the order of the personal text.
        const expected=entry.lines.map(c=>clean(c.note)),personal=[];
        for(const line of value.split('\n')){
          const match=expected.indexOf(clean(line));
          if(match<0)personal.push(line);
          else expected.splice(match,1);
        }
        state().learner[key]=personal.join('\n');
        // Keep the caret and composition text in place until the field loses focus.
        frame.classList.add('is-editing');
        B.save();
      });
      field.addEventListener('blur',()=>{
        if(previousBody){frame.classList.remove('is-editing');paint(entry);}
      });
      field.addEventListener('scroll',()=>{mirror.scrollTop=field.scrollTop;});
    }
  }
  function setup(){
    if(!previousBody)previousBody=Object.fromEntries(Object.entries(sheet).map(([k,e])=>[k,e.field.value]));
    const s=state();
    if(s.version===7)return;
    // The old reader has independent notes and no podcast state. Never infer a heard
    // cue or playback position from a worksheet or a previous numerical step.
    s.version=7;
    s.learner=s.learner||{};
    s.heard=[];s.generated={};s.clock=null;
    s.prefs={speed:1,translation:false,follow:true,pins:false,text:innerWidth>700};
  }
  function paint(entry,animateKey){
    const {key,field,lines,mirror,frame}=entry;
    const user=state().learner[key]||'';
    const value=[...lines.map(c=>c.note),...(user?[user]:[])].join('\n');
    if(field.value!==value){
      const fromEnd=field.value.length-field.selectionStart;
      field.value=value;
      if(field===document.activeElement)field.setSelectionRange(value.length-fromEnd,value.length-fromEnd);
    }
    mirror.replaceChildren();
    for(const c of lines){
      const label=el('span');
      label.lang='en';label.dataset.noteKey=c.key;label.dataset.use=c.tasks||'listen';
      label.textContent=c.note;
      ink.set(c.key,label);
      mirror.append(label);
      if(c.key===animateKey)label.classList.add('b1s3-new');
    }
    if(user)mirror.append(document.createTextNode(user));
    frame.classList.toggle('has-ink',!!lines.length);
    if(animateKey && lines.some(c=>c.key===animateKey))field.scrollTop=0;
    mirror.scrollTop=field.scrollTop;
  }
  function fill(count,animateKey){
    ink.clear();
    for(const entry of Object.values(sheet)){
      entry.lines=cues.filter(c=>c.field===entry.key && c.note && c.number<=count);
      paint(entry,animateKey);
    }
  }
  function project(mode){
    if(mode==='closed'){
      if(!previousBody)return;
      for(const [k,e] of Object.entries(sheet)){
        e.field.value=previousBody[k];e.frame.classList.remove('has-ink','is-editing');e.mirror.replaceChildren();
        e.lines=[];
      }
      previousBody=null;ink.clear();return;
    }
    setup();fill(mode==='full'?cues.length:0);
  }
  function persist(){
    const c=selected?.cue;
    if(!c || !active())return;
    state().clock={id:c.id,playhead:pos,done:finished,through:finished?c.id:cues[c.number-2]?.id || null};
  }

  function initTranscript(){
    panel=el('aside');panel.id='b1s3-panel';panel.hidden=true;panel.setAttribute('aria-label','浮動錄音稿');
    panel.innerHTML='<header><strong>錄音稿</strong><button id="b1s3-lang">中文對照</button>'+
      '<button id="b1s3-follow">跟隨</button><button id="b1s3-fit" title="還原視窗位置及大小">還原</button></header>'+
      '<div id="b1s3-list" tabindex="0" role="region" aria-label="逐段錄音稿"></div>';
    document.body.append(panel);
    list=$('#b1s3-list');language=$('#b1s3-lang');follow=$('#b1s3-follow');
    for(const t of turns){
      const row=el('div'),speaker=el('div'),copy=el('div');
      row.className='b1s3-turn'; row.id=t.id;row.dataset.track=t.track;
      speaker.className='b1s3-speaker';speaker.textContent=t.speaker;
      const stamp=el('small');stamp.textContent=clock(t.start);speaker.append(stamp);
      copy.className='b1s3-copy';
      const zh=el('div');zh.className='b1s3-zh';zh.lang='zh-Hant';
      for(const r of t.records){
        const en=el('span');en.dataset.record=r.id;en.lang='en';en.textContent=r.quote;
        en.dataset.type=r.type;
        spans.set(r.id,en);
        if(copy.childNodes.length)copy.append(' ');
        copy.append(en);
        const tr=el('span');tr.textContent=r.zh;zh.append(tr);
      }
      copy.append(zh);row.append(speaker,copy);rows.set(t,row);list.append(row);
    }
    for(const corner of ['nw','ne','sw','se']){
      const handle=el('span');handle.dataset.resize=corner;handle.className='b1s3-handle';panel.append(handle);
    }
    function manual(){
      if(active() && preferences().follow){
        preferences().follow=false;syncPrefs();B.save();
      }
    }
    for(const e of ['wheel','touchstart'])list.addEventListener(e,manual,{passive:true});
    list.addEventListener('keydown',e=>{if(/Arrow|Page|Home|End/.test(e.key))manual();});
    list.addEventListener('pointerdown',e=>{if(e.target===list && e.offsetX>=list.clientWidth)manual();});
    language.onclick=()=>{preferences().translation=!preferences().translation;syncPrefs();align(false);B.save();};
    follow.onclick=()=>{preferences().follow=!preferences().follow;syncPrefs();align();B.save();};
    $('#b1s3-fit').onclick=()=>{delete preferences().rect;layout();align(false);B.save();};
    panel.addEventListener('pointerdown',e=>{
      if(e.target.closest('button') || (!e.target.closest('header') && !e.target.dataset.resize))return;
      if(innerWidth<=1000)return;
      e.preventDefault();panel.setPointerCapture(e.pointerId);
      const {left,top,width,height}=panel.getBoundingClientRect();
      panelDrag={left,top,width,height,x:e.clientX,y:e.clientY,corner:e.target.dataset.resize};
    });
    panel.addEventListener('pointermove',e=>{
      if(!panelDrag || !active())return;
      const d=panelDrag,dx=e.clientX-d.x,dy=e.clientY-d.y,c=d.corner;
      const w=c?.includes('w'),n=c?.includes('n');
      preferences().rect={left:d.left+(!c||w?dx:0),top:d.top+(!c||n?dy:0),
        width:d.width+(c?w?-dx:dx:0),height:d.height+(c?n?-dy:dy:0)};
      fitPanel();
    });
    panel.addEventListener('lostpointercapture',()=>{panelDrag=null;B.save();});
  }
  function fitPanel(){
    const r=preferences().rect;
    if(!r || innerWidth<=1000){panel.removeAttribute('style');return;}
    const maxW=innerWidth-12, hTop=player.getBoundingClientRect().bottom+6;
    const width=Math.min(maxW,Math.max(310,r.width)),height=Math.min(innerHeight-hTop-6,Math.max(160,r.height));
    const left=Math.max(6,Math.min(r.left,innerWidth-width-6)),top=Math.max(hTop,Math.min(r.top,innerHeight-height-6));
    Object.assign(panel.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px',right:'auto',bottom:'auto'});
  }
  function layout(){
    if(!active())return;
    const h=player.hidden?0:Math.ceil(player.offsetHeight+11);
    document.body.style.setProperty('--b1s3-player-height',h+'px');
    document.body.style.setProperty('--b1s3-clearance',(h+(innerWidth<=700&&!panel.hidden?panel.offsetHeight+8:0))+'px');
    document.body.classList.toggle('b1s3-reading',!panel.hidden);
    fitPanel();
  }
  function align(smooth=true,force=false){
    if(panel.hidden || !activeRow || (!preferences().follow&&!force))return;
    const row=rows.get(activeRow);
    const y=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if(force || y<6 || y+row.offsetHeight>list.clientHeight-8)
      list.scrollTo({top:list.scrollTop+y-Math.max(4,(list.clientHeight-row.offsetHeight)*.4),behavior:motion()&&smooth?'smooth':'instant'});
  }
  function transcript(reset=false){
    const cue=selected.cue,review=selected.turn;
    const row=review || (finished&&cue ? byRecord[cue.target] :
      turns.findLast(t=>t.track===track && t.start<=pos) || turns.find(t=>t.track===track));
    if(!reset && row===activeRow && rows.get(row).classList.contains('is-reached')===(pos>=row.end))return;
    activeRow=row;
    for(const t of turns){
      const node=rows.get(t);
      node.hidden=t.track!==track;
      node.classList.toggle('is-current',t===row);
      const reached=cue?pos>=t.end:!review || t.start<=review.start;
      node.classList.toggle('is-reached',reached);
      if(reset || t===review)for(const r of t.records){
        const span=source(r.id);
        span.classList.toggle('is-future',t===review && r.id>selected.record);
        span.classList.toggle('is-answer',selected.record===r.id || (finished && cue?.sources.includes(r.id)));
      }
    }
    align(!reset,!!review&&reset);
  }

  function toggle(button,on,yes,no){
    button.setAttribute('aria-pressed',String(on));button.textContent=on?yes:no;
  }
  function syncPrefs(){
    const p=preferences();
    speed.value=String(p.speed);audio.defaultPlaybackRate=p.speed;audio.playbackRate=p.speed;
    toggle(language,p.translation,'隱藏中文','中文對照');
    panel.classList.toggle('is-zh',p.translation);
    toggle(follow,p.follow,'跟隨中','恢復跟隨');
    toggle(showText,p.text,'收起錄音稿','開啟錄音稿');
    panel.hidden=!p.text;
    pins.hidden=!selected.cue || !p.pins;
    pinButton.hidden=!selected.cue;
    toggle(pinButton,!pins.hidden,'隱藏停頓點','顯示停頓點');
    layout();
  }
  function initPlayer(){
    audio=el('audio');audio.preload='metadata';
    player=el('aside');player.id='b1s3-player';player.hidden=true;player.setAttribute('aria-label','錄音控制');
    player.innerHTML='<strong id="b1s3-track"></strong><button id="b1s3-play">▶ 播放</button>'+
      '<button id="b1s3-replay">重播本段</button><button id="b1s3-pins-button" aria-controls="b1s3-pins"></button>'+
      '<div class="b1s3-timeline"><input id="b1s3-time" type="range" aria-label="錄音進度" min="0" step="0.01" value="0">'+
      '<div id="b1s3-pins" hidden></div></div><output id="b1s3-clock" aria-live="off"></output>'+
      '<select id="b1s3-rate" aria-label="播放速度"></select><button id="b1s3-text" aria-controls="b1s3-panel">錄音稿</button>'+
      '<span role="status" id="b1s3-status"></span>';
    player.append(audio);document.body.append(player);
    playButton=$('#b1s3-play'); replay=$('#b1s3-replay'); time=$('#b1s3-clock'); speed=$('#b1s3-rate');
    pinButton=$('#b1s3-pins-button'); pins=$('#b1s3-pins'); seek=$('#b1s3-time'); status=$('#b1s3-status');showText=$('#b1s3-text');
    for(const n of speeds)speed.append(new Option(n+'×',String(n)));
    for(const c of cues){
      const pin=el('button');pin.title='重播第 '+c.number+' 段 · '+c.title+' · '+clock(c.endpoint);
      pin.setAttribute('aria-label',pin.title);
      pin.style.left=(c.endpoint/tracks.interview.duration*100)+'%';
      pin.dataset.number=c.number;pin.onclick=()=>jump(c,c.playbackStart,true);
      pins.append(pin);
    }
    pinButton.onclick=()=>{preferences().pins=!preferences().pins;syncPrefs();B.save();};
    showText.onclick=()=>{preferences().text=!preferences().text;syncPrefs();align(false,true);if(selected.cue)B.focus(selected.target());B.save();};
    speed.onchange=()=>{preferences().speed=Number(speed.value);syncPrefs();B.save();};
    playButton.onclick=()=>{
      if(!audio.paused){stop(true);return;}
      const c=selected.cue;
      if(finished && c){
        const next=cues[c.number];
        if(next)jump(next,next.playbackStart,true);
        return;
      }
      if(finished && selected.turn)position(reviewStart(selected.turn));
      start();
    };
    replay.onclick=()=>{
      if(selected.cue)jump(selected.cue,selected.cue.playbackStart,true);
      else{stop();position(reviewStart(selected.turn));start();}
    };
    seek.oninput=()=>{
      const v=Number(seek.value);
      if(selected.cue){
        const c=cues.find(c=>c.endpoint>v)||cues.at(-1);
        jump(c,Math.min(c.endpoint-.01,v),false);
      }else if(selected.turn){
        const row=turns.find(t=>t.track===track && t.end>v)||turns.findLast(t=>t.track===track);
        jumping={pos:Math.min(row.end-.01,Math.max(reviewStart(row),v))};
        B.go(3,lookup.get(row.records[0].id).id);
      }
    };
    audio.addEventListener('loadedmetadata',()=>{
      if(!active())return;
      if(pending!==null){audio.currentTime=pending;pending=null;}
    });
    audio.addEventListener('error',()=>{
      if(active()) {stop();status.textContent='未能載入錄音。請檢查網絡再重試。';B.message(status.textContent);}
    });
    audio.addEventListener('timeupdate',()=>tick(serial));
    audio.addEventListener('ended',()=>tick(serial,true));
    audio.addEventListener('playing',()=>{if(active())display();});
    window.addEventListener('pagehide',()=>{if(active()&&(selected.cue||selected.turn))stop(true);});
    window.addEventListener('resize',()=>{if(active()){layout();align(false);if(selected.cue)B.focus(selected.target());}});
    new ResizeObserver(layout).observe(player);
    route=document.createElementNS('http://www.w3.org/2000/svg','svg');
    route.id='b1s3-route';route.setAttribute('aria-hidden','true');
    route.innerHTML='<defs><marker id="b1s3-tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1 L7 4 L1 7" fill="none" stroke="#b12426" stroke-width="1.5"/></marker></defs><path fill="none" stroke="#b12426" stroke-width="2.5" marker-end="url(#b1s3-tip)" pathLength="1"/>';
    document.body.append(route);
  }

  function display(){
    transcript();
    const c=selected.cue,duration=tracks[track].duration;
    seek.max=String(duration);seek.value=String(pos);
    seek.setAttribute('aria-valuetext',clock(pos)+' / '+clock(duration));
    time.textContent=clock(pos)+' / '+clock(duration);
    playButton.textContent=!audio.paused?'Ⅱ 暫停':finished&&c?(c.number===cues.length?'已播畢':'▶ 播下段'):'▶ 播放';
    playButton.disabled=finished&&c?.number===cues.length;
    const msg=finished?'本段已完':audio.paused?'已暫停':'播放中';
    if(status.textContent!==msg)status.textContent=msg;
    if(c)for(const pin of pins.children){
      const n=+pin.dataset.number;
      pin.classList.toggle('is-past',n<c.number||finished&&n===c.number);
      pin.classList.toggle('is-current',n===c.number);
    }
  }
  function jump(cue,value,play){
    jumping={pos:value};
    B.go(3,cue.id,'jump');
    if(play)start();
  }
  function position(t){
    pos=t;finished=false;
    if(audio.readyState>=1){audio.currentTime=t;pending=null;}
    else pending=t;
  }
  const reviewStart=t=>Math.max(0,t.start-.16);
  const endOfStep=()=>selected.cue?.endpoint ?? selected.turn.end;
  function stop(save=false){
    if(save && active() && !audio.paused && !audio.seeking && pending===null)
      pos=Math.max(pos,Math.min(audio.currentTime,endOfStep()-.001));
    serial++;clearTimeout(timer);cancelAnimationFrame(frame);audio.pause();
    if(save && active()){persist();display();B.save();}
  }
  function start(){
    if(!active() || !audio.paused)return;
    const serialAtStart=++serial;
    if(audio.error){pending=pos;audio.load();}
    if(audio.ended || Math.abs(audio.currentTime-pos)>.075)position(pos);
    finished=false;
    audio.play().then(()=>{
      if(serialAtStart===serial && active())poll(serialAtStart);
    }).catch(e=>{
      if(serialAtStart===serial && active() && e.name!=='AbortError'){
        stop();display();status.textContent='未能播放，請再按播放。';B.message(status.textContent);
      }
    });
    display();
  }
  function poll(token){
    tick(token);
    if(token!==serial || !active() || finished || audio.paused)return;
    if(document.hidden)timer=setTimeout(()=>poll(token),24);
    else frame=requestAnimationFrame(()=>poll(token));
  }
  function tick(token,ended=false){
    if(token!==serial || !active() || finished || audio.seeking || pending!==null || (audio.paused&&!ended))return;
    const end=endOfStep();
    if(ended && (!audio.ended || Math.abs(audio.currentTime-end)>.1))return;
    if(audio.currentTime<pos-.15)return;
    if(!ended && audio.currentTime<end){
      pos=audio.currentTime;
      transcript();
      if(performance.now()-lastSave>180){lastSave=performance.now();display();persist();B.save();}
      return;
    }
    stop();pos=end;finished=true;
    if(!ended)audio.currentTime=pos;
    const c=selected.cue;
    if(c){
      if(!state().heard.includes(c.id))state().heard.push(c.id);
      if(c.note)state().generated[c.id]={field:c.field,text:c.note};
      persist();fill(c.number,c.key);
      $('#b1-lesson').innerHTML=teaching(c);
      $('#b1-lesson').scrollTop=0;
      B.done(c.id);
      B.focus(note(c.key) || sheet[c.field].frame);
      B.message(c.note?'已停下 · 已記入「'+fields[c.field]+'」':'訪問已結束，接着逐句核對錄音稿。');
    }
    transcript(true);display();
    if(c?.note)connect(c);
  }
  function clearRoute(){
    clearTimeout(routeTimer);
    route?.classList.remove('is-drawn');
  }
  function connect(c){
    clearRoute();
    const run=serial;
    routeTimer=setTimeout(()=>{
      if(run!==serial || panel.hidden || !active() || !motion())return;
      const a=source(c.target).getBoundingClientRect(),b=note(c.key)?.getBoundingClientRect(),r=list.getBoundingClientRect();
      if(!b || a.top<r.top || a.bottom>r.bottom || b.top<0 || b.bottom>innerHeight)return;
      const x=a.left-3,y=a.top+a.height/2,u=b.right+5,v=b.top+b.height/2;
      route.lastElementChild.setAttribute('d','M'+x+' '+y+' C'+(x-70)+' '+y+' '+(u+65)+' '+v+' '+u+' '+v);
      route.classList.add('is-drawn');
      routeTimer=setTimeout(clearRoute,1700);
    },380);
  }

  function teaching(c){
    let html='<small>資料簿第 3 頁 · '+fields[c.field]+'</small><h2>'+c.title+'</h2>';
    if(!finished){
      html+='<p class="b1-hint">'+c.question+'</p><p>按「播放」由目前位置繼續。聽到重點後會自動停下，把筆記放入相應欄位。</p>';
      if(c.number===1)html+='<h3>先看筆記表</h3><p>記下公司背景與籌款方法。遊戲詳情分首款和新作兩處，最後一欄記下嘉賓建議。</p>'+
        '<p>按「重播本段」可由這段開頭重聽。「顯示停頓點」可選段。逐句核對時可另聽試場指示。</p>';
      return html;
    }
    html+='<blockquote lang="en">'+B.esc(c.quote)+'</blockquote><p>'+B.esc(c.speaker)+' · '+clock(c.endpoint)+'</p>';
    if(c.note)html+='<p>'+(c.tasks?[...c.tasks].map(B.badge).join(' '):'只供聆聽 · 不寫入答案')+'</p>'+
      '<p class="b1-hint" lang="en">'+B.esc(c.note)+'</p>';
    return html+'<p>'+c.why+'</p><h3>容易混淆的地方</h3><p>'+c.reject+'</p>';
  }
  function render(step,i,reason){
    const returning=!selected || reason==='refresh';
    stop();clearRoute();setup();
    selected=step;finished=false;
    const c=step.cue,t=step.turn,s=state();
    player.hidden=!c&&!t;
    if(player.hidden){
      panel.hidden=true;document.body.classList.remove('b1s3-reading');layout();fill(cues.length);
      return '<h2>核對聆聽筆記</h2><p>'+B.badge('A')+' 公司成立的目的、年份與現有人數齊全嗎？首款遊戲的出版狀態、名稱和種類是否放在一起？</p>'+
        '<p>'+B.badge('B')+' 新作的名稱、題材、地點、路線、勝出條件和適玩對象是否分清楚？</p>'+
        '<p>'+B.badge('C')+' 報告依據問卷和工作群組。不要把 Eric 的畫風建議當成試玩結果。</p>'+
        '<p class="b1-hint">籌款只用作聆聽筆記。逐句取證時，才把合用的訪問資料配回相應的工作。</p>';
    }
    const want=t?.track||'interview';
    if(want!==track){track=want;audio.src=tracks[track].src;audio.load();}
    $('#b1s3-track').textContent=tracks[track].label;
    const saved=s.clock;
    const restore=c && returning && !jumping && saved?.id===c.id &&
      Number.isFinite(saved.playhead) && saved.playhead>=c.playbackStart &&
      (saved.done ? saved.playhead===c.endpoint && s.heard.includes(c.id) && saved.through===c.id :
        saved.playhead<c.endpoint && saved.through===(cues[c.number-2]?.id||null));
    position(jumping?.pos ?? (restore?saved.playhead:c?c.playbackStart:reviewStart(t)));
    jumping=null; finished=!!(restore && saved.done);
    if(t)s.prefs.text=true;
    fill(c?c.number-(finished?0:1):cues.length);
    persist();syncPrefs();transcript(true);display();
    if(c)return teaching(c);
    return '<h2>'+step.title+'</h2><p>按「重播本段」聽完整發言。逐句標記沿用這一段的原錄音時間。</p>'+B.analysis(step.record);
  }
  function leave(){
    if(selected?.turn || selected?.cue)stop(true);
    clearRoute();selected=null;player.hidden=true;panel.hidden=true;panelDrag=null;
    document.body.classList.remove('b1s3-reading');
    document.body.style.removeProperty('--b1s3-clearance');
  }
  B.stages[3]={
    steps,init(){initNotes();initTranscript();initPlayer();},render,leave,project,source,note,
    canNext:step=>!step.cue || (selected===step && finished),
    nextLabel:step=>step.cue&&!finished?'先聽本段':step.cue===cues.at(-1)?'逐句核對 →':'',
    counter:(step,i)=>step.cue?'聽寫 '+(i+1)+' / '+cues.length:step.turn?'逐句 '+(i+1-cues.length)+' / '+lookup.size:'核對筆記'
  };
})();
