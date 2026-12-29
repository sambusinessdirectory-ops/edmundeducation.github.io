/* 2023 B2 interaction layer. Content decisions remain in the source and audit ledgers. */
(() => {
  'use strict';
  const css = new URL('reference/interactions.css?v=20261103-native-writing', location.href).href;
  for (const root of [document.head, shell, native]) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = css;
    root.append(link);
  }
  // The 2025 motion contract must also reach the light-DOM transcript/preview
  // and the reconstructed source shadow root, not only the guide shadow root.
  const motionCss = new URL('reference/curation.css?v=20261105-transcript-strike', location.href).href;
  const motionLink = document.createElement('link');
  motionLink.rel = 'stylesheet';
  motionLink.href = motionCss;
  document.head.append(motionLink);
  const $ = selector => shell.querySelector(selector);
  const normalize = text => String(text || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}]/gu, '');
  const cueId = cue => 'cue:'+cue[0];
  const storageKey = 'cur23-v11-slots';
  const stageKey = 'cur23-v11-stage-positions';
  const reviewKey = 'cur23-v11-review';
  const isDataKey = key => key !== storageKey && !key.startsWith('cur23-slot') && (key.startsWith('cur23-') || key.startsWith('class23-') || key.startsWith('2023-draft-'));
  const capture = () => {
    const state = {};
    for (const key of readerStore23.keys()) {
      if (isDataKey(key)) state[key] = readerStore23.getItem(key);
    }
    return state;
  };
  const apply = state => {
    for (const key of readerStore23.keys()) if (isDataKey(key)) readerStore23.removeItem(key);
    for (const [key, value] of Object.entries(state)) if (isDataKey(key) && typeof value === 'string') readerStore23.setItem(key, value);
  };
  let bundle;
  try { bundle = JSON.parse(readerStore23.getItem(storageKey) || 'null'); } catch {}
  if (!bundle || bundle.format !== 'edmund-paper3-2023-b2-v11' || !bundle.slots || typeof bundle.slots !== 'object') {
    bundle = {format:'edmund-paper3-2023-b2-v11', version:1, active:'1', slots:{'1':capture()}};
  }
  if (!/^[1-5]$/.test(bundle.active)) bundle.active = '1';
  const status = $('#curation-save-status');
  const slotSelect = $('#curation-slot');
  slotSelect.value = bundle.active;
  if (typeof store !== 'undefined') store.hidden = true;
  let switching=false,saveTimer = 0;
  window.addEventListener('pagehide',()=>{if(!switching)saveNow()});
  function saveNow(message) {
    clearTimeout(saveTimer);
    if(switching)return false;
    try {
      bundle.slots[bundle.active] = capture();
      readerStore23.setItem(storageKey, JSON.stringify(bundle));
      if (!readerStore23.persistent) {
        status.textContent='瀏覽器無法儲存。進度只保留於本頁，關閉前可匯出存檔。';
        return false;
      }
      if (message) {status.textContent = message;status.dataset.noticeUntil=String(Date.now()+4000);}
      else if (Date.now() > Number(status.dataset.noticeUntil || 0)) status.textContent = `位置 ${bundle.active} · 已自動儲存在這部裝置`;
      return true;
    } catch {
      status.textContent = '儲存失敗；請嘗試匯出存檔。';
      return false;
    }
  }
  const queueSave = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => saveNow(), 180); };
  slotSelect.onchange = () => {
    const next = slotSelect.value;
    if (!/^[1-5]$/.test(next) || next === bundle.active) return;
    if(active)window.podcastController23?.suspend();
    if (!saveNow()) { slotSelect.value = bundle.active; return; }
    bundle.active = next;
    bundle.slots[next] ||= {};
    readerStore23.setItem(storageKey, JSON.stringify(bundle));
    window.removeEventListener('pagehide',remember23);
    switching=true;clearTimeout(saveTimer);
    audio.removeEventListener('pause',remember23);
    apply(bundle.slots[next]);
    readerSession23.setItem('cur23-v11-message', `已載入位置 ${next}`);
    location.reload();
  };
  $('#curation-save-now').onclick = () => saveNow(`位置 ${bundle.active} · 已儲存`);
  $('#curation-export').onclick = () => {
    const file = {format:bundle.format,version:1,paper:'2023-b2',slot:bundle.active,state:capture()};
    const url = URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
    const link = document.createElement('a');
    link.href = url; link.download = `paper3-2023-b2-curation-slot-${bundle.active}.json`;
    link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
  };
  $('#curation-import').onchange = async event => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    try {
      if (!readerStore23.persistent) throw Error("瀏覽器暫時無法儲存匯入的進度");
      if (file.size > 1024 * 1024) throw Error('存檔超過 1 MB');
      const value = JSON.parse(await file.text());
      if (value.format !== bundle.format || value.version !== 1 || value.paper !== '2023-b2' || !value.state || typeof value.state !== 'object' || Array.isArray(value.state)) throw Error('這不是有效的 2023 B2 存檔');
      const cleaned = {};
      for (const [key, item] of Object.entries(value.state)) {
        if (!isDataKey(key) || typeof item !== 'string' || item.length >= 30000) continue;
        cleaned[key] = item;
      }
      const rowIds = new Set(rows.flatMap(row=>[key23(row),...(row.legacyKeys||[])]));
      if(!cleaned['cur23-evidence-version']){
        const prior=cleaned['cur23-stable'];
        if(prior)cleaned['cur23-stable']=lesson23.canonical(prior);
      }
      const validWritingBookmark = id => {const hit=/^(.*)\|writing:(\d+)$/.exec(id);if(!hit||!rowIds.has(hit[1]))return false;const row=rows.find(item=>key23(item)===hit[1]);return row?.stage===4&&Number(hit[2])>0&&Number(hit[2])<=2*(row.used?.length||0);};
      const jsonKeys = ['cur23-stars','cur23-done','cur23-task-progress','cur23-shown','cur23-stableUse','cur23-audioState','cur23-v11-stage-positions'];
      for (const key of jsonKeys) if (key in cleaned) {
        let parsed;try {parsed=JSON.parse(cleaned[key]);} catch {throw Error(`存檔內的 ${key} 格式無效`);}
        if (key === 'cur23-stars' || key === 'cur23-done') {
          if (!Array.isArray(parsed)) throw Error(`存檔內的 ${key} 格式無效`);
          parsed=parsed.filter(id=>typeof id==='string').map(lesson23.canonical).filter(id => typeof id === 'string' && (rowIds.has(id) || cues.some(cue => cueId(cue) === id) || validWritingBookmark(id) || reviewUnits.some(unit => reviewId(unit) === id) || key === 'cur23-done' && facts.some(fact => `heard:${fact[2]}` === id)));
          cleaned[key]=JSON.stringify([...new Set(parsed)]);
        } else if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw Error(`存檔內的 ${key} 格式無效`);
        else if (key === 'cur23-stableUse') cleaned[key] = JSON.stringify(Object.fromEntries(Object.entries(parsed).filter(([task,entry]) => '123'.includes(task) && entry && typeof entry.key === 'string' && rowIds.has(entry.key) && Number.isInteger(Number(entry.n)))));
        else if (key === 'cur23-shown') cleaned[key] = JSON.stringify(Object.fromEntries(Object.entries(parsed).filter(([task,entry]) => '123'.includes(task) && entry && Number.isInteger(Number(entry.i)) && rows[Number(entry.i)] && Number.isInteger(Number(entry.n)))));
      }
      if (cleaned['cur23-stable'] && !rowIds.has(cleaned['cur23-stable'])) delete cleaned['cur23-stable'];
      for (const key of ['cur23-position','cur23-cue','cur23-v11-review']) if (key in cleaned && !Number.isInteger(Number(cleaned[key]))) delete cleaned[key];
      bundle.slots[bundle.active] = cleaned;
      readerStore23.setItem(storageKey, JSON.stringify(bundle));
      window.removeEventListener('pagehide',remember23);
    switching=true;clearTimeout(saveTimer);
      audio.removeEventListener('pause',remember23);
      apply(cleaned);
      readerSession23.setItem('cur23-v11-message', `已匯入至位置 ${bundle.active}`);
      location.reload();
    } catch (error) { status.textContent = `匯入失敗：${error.message}`;status.dataset.noticeUntil=String(Date.now()+4000); }
    input.value = '';
  };
  const restoredMessage = readerSession23.getItem('cur23-v11-message');
  status.textContent = restoredMessage || `位置 ${bundle.active} · 自動儲存已啟用`;
  if (restoredMessage) status.dataset.noticeUntil=String(Date.now()+4000);
  readerSession23.removeItem('cur23-v11-message');
  document.addEventListener('input', queueSave, true);
  document.addEventListener('change', queueSave, true);
  audio.addEventListener('timeupdate', () => { if (Math.floor(audio.currentTime) % 5 === 0) queueSave(); });

  // A stage button resumes the last stable step in that chapter.
  let stagePositions;
  try { stagePositions = JSON.parse(readerStore23.getItem(stageKey) || '{}'); } catch { stagePositions = {}; }
  if (!stagePositions || typeof stagePositions !== 'object') stagePositions = {};
  const first = stage => rows.findIndex(row => row.stage === stage);
  function recordPosition() {
    const row = rows[i];
    stagePositions[row.stage] = {key:key23(row),cue:row.stage === 2 ? cueIndex : undefined,review:row.stage === 2 ? (reviewIndex >= 0 ? reviewIndex : stagePositions[2]?.review ?? -1) : undefined};
    readerStore23.setItem(stageKey, JSON.stringify(stagePositions));
  }
  let reviewIndex = Number(readerStore23.getItem(reviewKey) || -1);
  if (!Number.isInteger(reviewIndex)) reviewIndex = -1;
  const reviewUnits = transcript.slice(6,82).flatMap((turn, offset) =>
    turn.sentences.map((sentence, part) => ({
      turn: offset + 6, part, sentence: sentence.text,
      speaker: sentence.speaker || turn.speaker,
      start: sentence.start, end: sentence.end
    }))
  );
  window.reviewUnits23=reviewUnits;
  if (reviewIndex >= reviewUnits.length || rows[i].stage!==2) reviewIndex = -1;
  const cueByTurn = new Map(cues.map((cue,j) => [cue[0],{cue,j}]));
  function reviewRole(unit) {
    const text = normalize(unit.sentence);
    const matching = facts.filter(f => f[1] === 19 && text.includes(normalize(f[2])));
    if (matching.length) return {type:matching[0][0],fact:matching[0],explanation:matching[0][4]};
    const hit = cueByTurn.get(unit.turn);
    if (hit && hit.cue[1] > 0) return {type:hit.cue[1],explanation:cueHelp[hit.j]};
    if (noiseTurns.has(unit.turn)) return {type:6,explanation:'這句屬寒暄或旁枝資訊；不作三項寫作的直接內容點。'};
    if (hit) return {type:5,explanation:cueHelp[hit.j] || '記下錄音脈絡，再核對是否屬於寫作要求。'};
    return {type:5,explanation:'保留講者及前後文，核對後續更新；沒有證實前不要當作可直接採用的內容。'};
  }
  // The note-sheet's related-audio extracts are another projection of this
  // same approved sentence ledger. Expose the resolver so those extracts do
  // not maintain a second, potentially divergent set of task decisions.
  window.reviewRole23=reviewRole;
  const reviewId = unit => `review:${unit.turn}:${unit.part}`;
  let lastReview = -1, lastReviewLanguage = '';
  function resetTranscriptTurn23(row,turnIndex) {
    if(typeof window.ensureTranscriptTurn23==='function'){
      window.ensureTranscriptTurn23(row,turnIndex);return row.querySelector('.curation-transcript-copy');
    }
    const turn=transcript[turnIndex];row.replaceChildren();row.classList.add('speech');row.dataset.id=String(turnIndex);
    const speaker=document.createElement('strong');speaker.className='speaker';speaker.textContent=turn.speaker;
    const copy=document.createElement('div');copy.className='curation-transcript-copy';
    const text=document.createElement('p');text.className='curation-transcript-text';text.textContent=turn.text;copy.append(text);
    if(zhTurns[turnIndex-6]){const translation=document.createElement('p');translation.className='translation';translation.textContent=zhTurns[turnIndex-6];copy.append(translation)}
    row.append(speaker,copy);return copy;
  }
  function clearReviewFocus() {
    const translated = typeof window.podcastTranslationVisibleV7==='function'?window.podcastTranslationVisibleV7():language.getAttribute('aria-pressed') === 'true';
    scriptWindow.dataset.reviewMode='false';
    for (const row of E('turns').children) {
      const turnIndex=Number(row.dataset.id);
      row.classList.remove('cur23-review-current','cur23-review-noise');
      resetTranscriptTurn23(row,turnIndex);
    }
  }
  function paintReviewSentences() {
    const translated = typeof window.podcastTranslationVisibleV7==='function'?window.podcastTranslationVisibleV7():language.getAttribute('aria-pressed') === 'true';
    scriptWindow.dataset.reviewMode='true';
    for (const row of E('turns').children) {
      const turnIndex = Number(row.dataset.id), turn = transcript[turnIndex];
      const units = reviewUnits.map((unit,index) => ({unit,index})).filter(entry => entry.unit.turn === turnIndex);
      row.classList.remove('curation-transcript-strike-direct','curation-transcript-strike','curation-strike','is-revealed','curation-transcript-A','curation-transcript-B','curation-transcript-C','curation-transcript-listening');
      const copy=resetTranscriptTurn23(row,turnIndex),text=copy.querySelector('.curation-transcript-text');text.replaceChildren();
      row.classList.toggle('cur23-review-current',units.some(entry => entry.index === reviewIndex));
      let cursor = 0;
      for (const {unit,index} of units) {
        const at = turn.text.indexOf(unit.sentence,cursor);
        if (at < 0) continue;
        text.append(document.createTextNode(turn.text.slice(cursor,at)));
        const span = document.createElement('span');
        const role = reviewRole(unit);
        span.className='curation-transcript-sentence';
        const revealed=index<reviewIndex&&completed.has(reviewId(unit));
        span.classList.toggle('is-revealed',revealed);
        if(role.type>=1&&role.type<=3)span.classList.add(`curation-transcript-${'ABC'[role.type-1]}`);
        else if(role.type===5)span.classList.add('curation-transcript-listening');
        if(role.type===6){
          span.classList.add('curation-transcript-strike','curation-strike');
          const pen=document.createElement('span');pen.className='curation-pen-line';pen.textContent=unit.sentence;span.append(pen);
        }else span.textContent=unit.sentence;
        if (index === reviewIndex) {
          span.classList.add('curation-target');
          span.dataset.curationCurrent=role.type>=1&&role.type<=3?'ABC'[role.type-1]:'neutral';
        }
        text.append(span);cursor=at+unit.sentence.length;
      }
      text.append(document.createTextNode(turn.text.slice(cursor)));
    }
    const activeSentence=E('turns').querySelector('.curation-transcript-sentence.curation-target');
    if(activeSentence){void E('turns').offsetWidth;activeSentence.classList.add('is-revealed');}
    const unit = reviewUnits[reviewIndex];
    const target = [...E('turns').children].find(row => Number(row.dataset.id) === unit.turn);
    target?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    lastReview = reviewIndex;lastReviewLanguage=String(translated);
  }
  function renderReview() {
    if (reviewIndex < 0 || rows[i].stage !== 2) return;
    const unit = reviewUnits[reviewIndex], role = reviewRole(unit);
    audio.pause();
    scriptWindow.hidden = false;
    $('#curation-chapter').textContent = '先完成關鍵停頓，再逐句檢查會議逐字稿。';
    $('#curation-source').textContent = `會議逐字稿 · 第 ${reviewIndex+1} / ${reviewUnits.length} 句`;
    $('#curation-title').textContent = '會議錄音 · 逐句核對';
    $('#curation-quote').hidden = false;
    $('#curation-quote').textContent = `${unit.speaker}: ${unit.sentence}`;
    const explanation = $('#curation-explanation'); explanation.replaceChildren();
    const banner = document.createElement('p'); banner.className = `curation-type curation-type-${role.type}`; banner.textContent = `類型：${types[role.type]}`;
    const reason = document.createElement('p'); reason.textContent = role.explanation;
    explanation.append(banner,reason);
    $('#curation-step-count').textContent = `逐句核對 ${reviewIndex+1} / ${reviewUnits.length}`;
    $('#curation-step-jump').textContent = `逐句 ${reviewIndex+1} / ${reviewUnits.length} · ${unit.sentence.slice(0,24)}…`;
    const stageCount = $('.curation-stage-item[data-chapter="podcast"] small'); if (stageCount) stageCount.textContent = `逐句 ${reviewIndex+1}/${reviewUnits.length}`;
    $('#curation-next').disabled = false;
    $('#curation-next').textContent = reviewIndex === reviewUnits.length-1 ? '完成本章 ✓' : '下一句 →';
    $('#curation-prev').disabled = false;
    $('#curation-bookmark').textContent = books.includes(reviewId(unit)) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(books.includes(reviewId(unit))));
    $('#curation-bookmark-jump').textContent = books.length ? `${books.length} 個書籤　⌄` : '選擇書籤　⌄';
    const translated=typeof window.podcastTranslationVisibleV7==='function'?window.podcastTranslationVisibleV7():language.getAttribute('aria-pressed') === 'true';
    if (lastReview !== reviewIndex || lastReviewLanguage !== String(translated)) paintReviewSentences();
    readerStore23.setItem(reviewKey, String(reviewIndex));
  }
  function enterReview(index=0) {
    const needsStage = rows[i].stage !== 2 || !E('notes23');
    i = first(2);
    if (needsStage) render();
    reviewIndex = Math.max(0,Math.min(index,reviewUnits.length-1));
    audio.pause(); E('next').disabled = false;
    scriptWindow.classList.add('mobile-visible');
    E('transcript-toggle').setAttribute('aria-expanded','true');
    E('transcript-toggle').textContent='收起逐字稿';
    stagePositions[2] = {key:key23(rows[i]),cue:cueIndex,review:reviewIndex};
    readerStore23.setItem(stageKey,JSON.stringify(stagePositions));
    renderReview(); queueSave();
  }
  function leaveReview(targetStage=3) {
    reviewIndex = -1; lastReview = -1; readerStore23.setItem(reviewKey,'-1');
    if (stagePositions[2]) stagePositions[2].review = -1;
    clearReviewFocus();
    scriptWindow.classList.remove('mobile-visible');
    E('transcript-toggle').setAttribute('aria-expanded','false');
    E('transcript-toggle').textContent='查看逐字稿';
    i = first(targetStage); render(); update23(true); queueSave();
  }
  function reviewNext() {
    const unit = reviewUnits[reviewIndex], role = reviewRole(unit);
    completed.add(reviewId(unit));

    chaptersDone();
    if (reviewIndex < reviewUnits.length-1) {reviewIndex++; renderReview(); update23(true);} else leaveReview();
  }
  function reviewBack() {
    if (reviewIndex > 0) {reviewIndex--; renderReview(); update23(true); return;}
    reviewIndex = -1; lastReview = -1; readerStore23.setItem(reviewKey,'-1');
    if (stagePositions[2]) stagePositions[2].review = -1;
    clearReviewFocus();
    if(stagePositions[2])stagePositions[2].review=-1;
    E('next').disabled = !done; paint(); update23(true);
  }
  const oldUpdate = update23;
  update23 = function(force=false) {
    const before = lastSync;
    oldUpdate(force);
    if (before !== lastSync || force) {recordPosition(); queueSave();}
    $('#curation-bookmark-jump').textContent=books.length?books.length+' 個書籤　⌄':'選擇書籤　⌄';
    const row = rows[i];
    const listeningStage=$('.curation-stage-item[data-chapter="podcast"]');
    const finished=cues.every(cue=>completed.has(cueId(cue))) && reviewUnits.every(unit=>completed.has(reviewId(unit)));
    listeningStage.classList.toggle('done',finished);
    listeningStage.querySelector('.curation-stage-dot').textContent=finished?'✓':'3';
    if(row.stage!==2)listeningStage.querySelector('small').textContent=finished?'完成':'';
    if (opened && row.stage === 2) {
      $('#curation-prev').disabled=reviewIndex<0 && cueIndex===0;
      if (reviewIndex >= 0) renderReview();
      else {
        $('#curation-step-count').textContent = `聆聽關鍵點 ${cueIndex+1} / ${cues.length} · 完成後逐句核對 ${reviewUnits.length} 句`;
        $('#curation-step-jump').textContent = `錄音 ${cueIndex+1} / ${cues.length} · ${cues[cueIndex][2] || '會議結束'}`;
        const starred=books.includes(cueId(cues[cueIndex])) || cueIndex===0 && books.includes(key23(rows[first(2)]));
        $('#curation-bookmark').textContent=starred?'★':'☆';
        $('#curation-bookmark').setAttribute('aria-pressed',String(starred));
        const count = $('.curation-stage-item[data-chapter="podcast"] small'); if (count) count.textContent = `錄音 ${cueIndex+1}/${cues.length}`;
        $('#curation-next').textContent = cueIndex === cues.length-1 ? '逐句核對 →' : '下一步 →';
      }
    } else {
      const firstIndex = first(row.stage), endIndex = first(row.stage+1);
      $('#curation-prev').disabled = i === firstIndex;
      if (row.stage<3 && endIndex >= 0 && i === endIndex-1) $('#curation-next').textContent = '完成本章 ✓';
    }
  };
  function leaveTranscript23(){
    if(rows[i].stage!==2)return;
    if(window.podcastController23)podcastController23.suspend();
    stagePositions[2]={key:key23(rows[first(2)]),cue:cueIndex,review:reviewIndex};
    readerStore23.setItem(stageKey,JSON.stringify(stagePositions));
    reviewIndex=-1;lastReview=-1;clearReviewFocus();
  }
  function navigate23(index){
    if(!rows[index])return;
    if(diag.open)diag.close();
    const target=rows[index],was=rows[i];
    if(was.stage===2 && target.stage!==2)leaveTranscript23();
    if(target.stage===2){
      const saved=stagePositions[2]?.review??-1;
      reviewIndex=-1;clearReviewFocus();lastReview=-1;
      i=first(2);render();
      if(saved>=0 && saved<reviewUnits.length)enterReview(saved);
    }else{
      reviewIndex=-1;
      i=index;firstView=false;help=false;render();
    }
    update23(true);queueSave();
  }
  jump23=navigate23;
  function switchChapter23(stage){
    const current=stagePositions[stage]?.key;
    const target=current?lesson23.at(current):-1;
    navigate23(target>=0&&rows[target].stage===stage?target:first(stage));
  }
  [...shell.querySelectorAll('.curation-stage-item')].forEach((button,stage)=>{
    button.disabled=false;button.removeAttribute('aria-disabled');button.removeAttribute('title');
    button.onclick=()=>switchChapter23(stage);
  });
  for(const button of shell.querySelectorAll('[data-filter]')){
    const original=button.onclick;
    button.onclick=()=>{
      if(!opened){original?.();return}
      tab=button.dataset.filter;
      switchChapter23(({all:0,data:3,transcript:2,practice:4})[tab]);
    };
  }
  const selectPage=$('#page-jump'),plainChange=selectPage.onchange;
  selectPage.onchange=()=>{
    if(!opened){plainChange();return}
    const value=selectPage.value;selectPage.value='';
    if(value==='practice'){switchChapter23(4);return}
    if(value==='transcript'||value==='3'){switchChapter23(2);return}
    const page=Number(value);
    if(!page)return;
    if(page>10){
      navigate23(rows.findIndex(r=>r.stage===4&&r.t===(page<=13?1:page<=15?2:3)));
      if(![11,14,16].includes(page))native.querySelector('#page-'+page)?.scrollIntoView({block:'start'});
    }else if(page>=5)navigate23(rows.findIndex(r=>r.sourceUnitId&&r.p===page));
    else{
      const target=rows.findIndex(r=>r.leaf===page);
      if(target>=0)navigate23(target);
      else native.querySelector('#page-'+page)?.scrollIntoView({block:'start'});
    }
  };
  const oldNext = $('#curation-next').onclick;
  window.lessonNavigation23={first,switchChapter:switchChapter23,save:queueSave,
    enterCue(index){
      reviewIndex=-1;lastReview=-1;readerStore23.setItem(reviewKey,'-1');clearReviewFocus();
      if(stagePositions[2])stagePositions[2].review=-1;
      i=first(2);render();listen(index,false);update23(true);queueSave();
    },
    openReview:index=>{enterReview(index);update23(true)},
    leaveReviewForAudio(){
      reviewIndex=-1;lastReview=-1;clearReviewFocus();
      if(stagePositions[2])stagePositions[2].review=-1;
      readerStore23.setItem(reviewKey,'-1');recordPosition();
    },
    fly,updatePosition:recordPosition,decorate:decorateSource
  };

  let moving = false;
  async function fly(text,from,task) {
    const to = $(`.curation-bank-${'ABC'[task-1]} summary`);
    if (!from || !to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    if (!a.width || !b.width) return;
    const flight = document.createElement('div'); flight.className = `curation-flying cur23-flight-${task}`;
    flight.textContent = text; shell.append(flight);
    Object.assign(flight.style,{left:`${a.left}px`,top:`${a.top}px`,width:`${Math.min(a.width,400)}px`});
    await new Promise(resolve => { requestAnimationFrame(() => {flight.style.transform=`translate(${b.left-a.left}px,${b.top-a.top}px) scale(.3)`;flight.style.opacity='0';}); flight.addEventListener('transitionend',resolve,{once:true});setTimeout(resolve,700); });
    flight.remove();
  }
  $('#curation-next').onclick = async () => {
    if (moving) return;
    const direction=E('refs').querySelector('[data-destination]');
    if(direction && routePhase()!=='returned'){
      setRoutePhase(routePhase()==='visit'?'returned':'visit');
      return;
    }

    if (reviewIndex >= 0 && rows[i].stage === 2) {
      moving = true;
      const unit = reviewUnits[reviewIndex], role = reviewRole(unit);
      if (role.fact && role.type <= 3) await fly(unit.sentence,[...E('turns').children].find(p => +p.dataset.id === unit.turn),role.type);
      reviewNext(); moving = false; return;
    }
    if (rows[i].stage === 2 && cueIndex === cues.length-1 && done) { enterReview(); update23(true); return; }
    if(rows[i].stage>=3){return window.evidenceReader23?.next()}
    if(opened)oldNext(); update23(true);
  };
  const oldPrev = $('#curation-prev').onclick;
  $('#curation-prev').onclick = () => {if(rows[i].stage>=3){window.evidenceReader23?.back();return}if(routePhase()==='visit'){setRoutePhase('');return}if(routePhase()==='returned'){setRoutePhase('visit');return}if (reviewIndex >= 0 && rows[i].stage === 2) reviewBack(); else oldPrev(); };

  for(const id of ['curation-close','curation-toggle']){
    const button=$('#'+id),toggle=button.onclick;
    button.onclick=()=>{
      if(opened){if(active)window.podcastController23?.suspend();audio.pause();if(diag.open)diag.close();routing=false;}
      toggle();
      panel.hidden=scriptWindow.hidden=!opened || rows[i].stage!==2;
      if(opened && rows[i].stage===2 && reviewIndex>=0)renderReview();
    };
  }
  // The step picker and bookmarks include every transcript review sentence.
  function picker(bookmarksOnly) {
    const dialog = $('.curation-picker'), list = $('.choices'), search = $('#curation-picker-search');
    list.replaceChildren();
    const entries = [];

    rows.forEach((row,index) => {
      if(row.stage===2)return;
      if(row.stage>=3){
        if(bookmarksOnly?!books.includes(key23(row)):row.stage!==rows[i].stage)return;
        const n=index-first(row.stage)+1;
        const action={compare:'核對原文',back:'返回原句',recall:'會議回看',audit:'核對證據',model:'範文',visit:'核對來源',resume:'返回範文'}[row.mode]||'逐句判讀';
        const source=row.ref?lesson23.label(row.ref):row.leaf===3?'聆聽筆記':row.leaf<=10?'資料檔第 '+row.leaf+' 頁':'Task '+(row.t+7);
        entries.push({label:n+'. '+row.q,detail:action+' · '+source,search:curationSearchText23(row)+' '+(row.unit?.function||'')+' '+(row.review&&lesson23.heard(row.review.id)?row.review.why:''),
          activate:()=>navigate23(index)});
        return;
      }
      if(!bookmarksOnly&&row.stage!==rows[i].stage)return;
      if(bookmarksOnly&&!books.includes(key23(row)))return;
      entries.push({label:`${row.manualQuote||row.q||row.a}`,detail:row.stage===3?`${provenance23[row.origin]||'補充取證'} · Data File 第 ${row.p||''} 頁${row.manualPdfLabel?' · PDF 第 '+row.manualPdfLabel+' 頁':''}`:`${names23[row.stage]} · ${row.p||''}`,search:curationSearchText23(row),activate:()=>{navigate23(index);}});
    });
    if (bookmarksOnly || rows[i].stage === 2) cues.forEach((cue,index) => (!bookmarksOnly || books.includes(cueId(cue)) || index===0 && books.includes(key23(rows[first(2)]))) && entries.push({label:`${index+1}. ${cue[2] || '會議結束'}`,detail:'聆聽關鍵點',activate:() => {window.lessonNavigation23.enterCue(index);}}));
    if (!bookmarksOnly && rows[i].stage === 2 || bookmarksOnly) reviewUnits.forEach((unit,index) => {
      if (bookmarksOnly && !books.includes(reviewId(unit))) return;
      entries.push({label:`${index+1}. ${unit.sentence}`,detail:`會議逐字稿 · ${unit.speaker}`,activate:() => {enterReview(index);update23(true);}});
    });
    for (const entry of entries) {
      const button = document.createElement('button'); button.type='button'; button.className='curation-picker-option';
      const strong=document.createElement('strong'), small=document.createElement('span');
      strong.textContent=entry.label; small.textContent=entry.detail; button.append(strong,small);
      button.dataset.search = `${entry.label} ${entry.detail} ${entry.search||''}`.toLowerCase();
      button.onclick=() => {dialog.close();entry.activate();}; list.append(button);
    }
    if (!entries.length) { const empty=document.createElement('p');empty.className='curation-picker-empty';empty.textContent='暫時沒有書籤。按導覽卡的星號新增。';list.append(empty); }
    search.value=''; search.oninput=() => {const query=search.value.trim().toLowerCase();for(const button of list.querySelectorAll('.curation-picker-option')) button.hidden=!button.dataset.search.includes(query);};
    dialog.showModal(); search.focus();
  }
  $('#curation-step-jump').onclick = () => picker(false);
  $('#curation-bookmark-jump').onclick = () => picker(true);
  const oldBookmark = $('#curation-bookmark').onclick;
  $('#curation-bookmark').onclick = () => {
    if (rows[i].stage !== 2) {oldBookmark();queueSave();return;}
    const id = reviewIndex < 0 ? cueId(cues[cueIndex]) : reviewId(reviewUnits[reviewIndex]);
    if(reviewIndex<0 && cueIndex===0 && books.includes(key23(rows[first(2)]))) books=books.map(key=>key===key23(rows[first(2)])?id:key);
    books = books.includes(id) ? books.filter(item => item !== id) : [...books,id];
    readerStore23.setItem('cur23-stars',JSON.stringify(books));update23(true);queueSave();
  };
  // Preserve the real question form installed by reference/question.js.
  $('#curation-help').onclick = () => document.querySelector('.learning-question-launcher')?.click();
  $('#curation-dialogue').onchange = event => {
    $('.curation-dock').classList.toggle('dialogue',event.target.checked);
    $('.curation-character').hidden = !event.target.checked;
    readerStore23.setItem('cur23-dialogue',event.target.checked?'1':'0');queueSave();
  };
  $('#curation-dialogue').checked = readerStore23.getItem('cur23-dialogue') === '1';
  $('.curation-dock').classList.toggle('dialogue',$('#curation-dialogue').checked);
  $('.curation-character').hidden = !$('#curation-dialogue').checked;
  $('#curation-spotlight').checked = readerStore23.getItem('cur23-spotlight') === '1';
  E('spot23').checked = $('#curation-spotlight').checked;

  $('#curation-spotlight').onchange = event => {
    E('spot23').checked = event.target.checked;

    readerStore23.setItem('cur23-spotlight',event.target.checked?'1':'0');queueSave();
  };

  // Annotate the reconstructed source, preserving its original text and page order.
  const requirementPoints = new Map([
    ['show our support','1'],['acknowledge and explain William’s mistake','2'],['explain the misunderstandings','3'],
    ['Three courses will be enough','1'],['briefly describe the three courses staff should sign up for','2'],['explain how their work will benefit from each one','3'],
    ['Make sure you have the most up-to-date information in your script.','1']
  ]);
  const initialRoutes = new Map([
    ['see the article from Big Cheese Celebrity Food Gossip',[5,'A']],
    ['present his side of the story',[7,'A']],
    ['Dante Cruz’s most recent email sets the scene',[8,'B']],
    ['Corporate Training Intranet page',[9,'B']],
    ['reviews from previous participants',[10,'B']],
    ['draft of the storyboard for the video, along with comments from Dante',[6,'C']],
    ['both William and Dante giving some updates',[8,'C']]
  ]);
  const discoveredStamps=new Map([
    ['new show','C'],['Viewer’s Choice — updates','C'],
    ['William Puddle’s viral video','A'],['Golden Sun Tower Private Kitchen complaints','B'],['New show: Viewer’s Choice','C']
  ]);
  const stampCache = new Map();
  function currentTasks(page) {
    const tasks = new Set();
    const bossLimit = rows[i].stage > 0 ? rows.filter(r => r.stage === 0).length-1 : i;
    rows.slice(0,bossLimit+1).filter(r => r.stage === 0).forEach(r => {
      if (page === 4 && (r.task || r.t >= 1 && r.t <= 3)) tasks.add(r.task || 'ABC'[r.t-1]);
      for(const [cue,route] of initialRoutes)if(r.q.includes(cue)&&route[0]===page&&route[1])tasks.add(route[1]);
    });
    rows.forEach((r,index) => {
      if (r.stage !== 1 || r.leaf !== page || (rows[i].stage === 1 && index > i) || rows[i].stage < 1) return;
      const discovered=discoveredStamps.get(r.q);
      if(discovered)tasks.add(discovered);
      for (const task of 'ABC') {const choice=readerStore23.getItem('class23-'+index+task);if(choice==='1')tasks.add(task);else if(choice==='0')tasks.delete(task);}
    });
    const sourceLimit = rows[i].stage > 3 ? rows.length-1 : rows[i].stage === 3 ? i : -1;
    rows.slice(0,sourceLimit+1).filter(r => r.stage === 3 && r.p === page && r.t >= 1 && r.t <= 3 && r.state !== 'REJECT').forEach(r => tasks.add('ABC'[r.t-1]));
    return [...tasks].sort();
  }
  function decorateSource(page) {
    const article = native.querySelector('#page-'+page) || native.querySelector('.paper-page'); if (!article) return;
    const marks = [...article.querySelectorAll('mark')];
    for (const mark of marks) {
      const candidate = rows[Number(mark.dataset.stepIndex)];
      if (candidate) {
        const point = mark.dataset.point || requirementPoints.get(mark.dataset.phrase || candidate.q);
        if (page === 4 && point) {mark.classList.add('cur23-boss-point');mark.dataset.point=point;}
        if (page === 4 && candidate.t === 5) mark.classList.add('cur23-boss-hint');
        mark.dataset.stepIndex = String(rows.indexOf(candidate));if(!mark.hasAttribute('tabindex'))mark.tabIndex=0;
        mark.setAttribute('role','button');mark.setAttribute('aria-label',`回到導覽步驟：${candidate.q}`);
      }
    }
    if (page === 4) {
      for(const sentence of article.querySelectorAll('.curation-boss-sentence[data-step-index]')){
        const candidate=rows[Number(sentence.dataset.stepIndex)];sentence.tabIndex=0;sentence.setAttribute('role','button');sentence.setAttribute('aria-label',`回到導覽步驟：${candidate?.q||sentence.textContent}`);
      }
      for (const p of article.querySelectorAll('.email-content p[lang="en"]')) {
        const text = p.textContent;
        const task = text.startsWith('I need you to write the announcement')?'A':text.startsWith('I also need you to write an email')?'B':text.startsWith('Next, please write the script')?'C':null;
        if (!task) continue;
        p.dataset.curationTask=task;
        p.classList.toggle('cur23-task-revealed',marks.some(mark => p.contains(mark)&&mark.classList.contains('is-revealed')));
      }
    }
    const tasks = page===3 ? [] : currentTasks(page), header = article.querySelector(':scope > header');
    if (header) {
      header.classList.add('page-heading');
      const existing=header.querySelector('.curation-file-stamps,.cur23-file-stamps');
      const existingTasks=existing?[...existing.children].map(stamp=>stamp.dataset.task||stamp.textContent).join(''):'';
      if(existingTasks!==tasks.join(''))existing?.remove();
      if (tasks.length&&existingTasks!==tasks.join('')) {
        const holder=document.createElement('div');holder.className='curation-file-stamps';holder.setAttribute('aria-label',`本頁任務標記：${tasks.join('、')}`);
        const before = stampCache.get(page) || [];
        for (const task of tasks) {const stamp=document.createElement('span');stamp.className=`curation-file-stamp curation-file-stamp-${task}`;stamp.dataset.task=task;stamp.textContent=task;stamp.setAttribute('role','img');stamp.setAttribute('aria-label',`Task ${task}`);if (!before.includes(task)) stamp.classList.add('curation-file-stamp-enter');holder.append(stamp);}
        header.prepend(holder);
      }
      header.classList.toggle('curation-has-file-stamps',!!tasks.length);
      stampCache.set(page,tasks);
    }
    article.onclick = event => {
      const mark = event.target.closest('[data-step-index]');
      if (mark) jump23(Number(mark.dataset.stepIndex));
    };
    article.onkeydown = event => {
      if (!['Enter',' '].includes(event.key)) return;
      const mark = event.target.closest('[data-step-index]');
      if (mark) {event.preventDefault();jump23(Number(mark.dataset.stepIndex));}
    };
  }
  const oldNative = nativePage;
  nativePage = function(page,row) {
    oldNative(page,row);
    const pages=new Set([page,4]);
    if(row.stage>=1)for(let sourcePage=5;sourcePage<=10;sourcePage++)pages.add(sourcePage);
    if(row.stage>=2)pages.add(3);
    for(const sourcePage of pages)decorateSource(sourcePage);
  };
  const oldUpdateNative = update23;
  let lastDecorated = '';
  update23 = function(force=false) {
    oldUpdateNative(force);
    if(opened && rows[i].stage===1 && force){
      const tasks=currentTasks(rows[i].leaf);
      [...shell.querySelectorAll('.curation-category-choices input')].forEach((box,index)=>{box.checked=tasks.includes('ABC'[index]);});
    }
    const activePage=Number(native.querySelector('[data-curation-active-page]')?.id.split('-')[1]) || rows[i].leaf || 4;
    const signature = `${i}:${activePage}:${lastNative}`;
    if (opened && !nativeHost.hidden && (force || signature !== lastDecorated)) {
      const pages=new Set([activePage,4]);
      if(rows[i].stage>=1)for(let sourcePage=5;sourcePage<=10;sourcePage++)pages.add(sourcePage);
      if(rows[i].stage>=2)pages.add(3);
      for(const sourcePage of pages)decorateSource(sourcePage);
      lastDecorated = signature;
    }
  };
  // Reapply category stamps immediately when a learner changes a provisional task.
  shell.addEventListener('change',event => {if (event.target.closest('.curation-category-choices')) {decorateSource(rows[i].leaf || 4);lastDecorated = '';queueSave();}});
  if (rows[i].stage === 2 && reviewIndex >= 0) enterReview(reviewIndex);
  update23(true); saveNow();
})();
