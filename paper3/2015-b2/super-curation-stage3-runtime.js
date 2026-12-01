(() => {
  'use strict';

  const data = window.EDMUND_2015_B2_STAGE3;
  const lesson = window.EDMUND_2015_B2_CURATION;
  const shell = window.EDMUND_2015_B2_CURATION_DEBUG;
  if (!data || !lesson || !shell || !document.querySelector('#page-3 .conference-notes')) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const fmt = value => {
    const seconds = Math.max(0, Number(value) || 0);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  };
  const normalize = value => String(value).normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^a-z0-9]+/g, ' ').trim();

  const cues = data.cues.map((cue, index) => ({...cue, index}));
  const cueById = new Map(cues.map(cue => [cue.id, cue]));
  const audioRevision = data.provenance?.audioSha256 || data.version;
  const cueAudit = [];
  const seen = new Set();
  cues.forEach((cue, index) => {
    if (!cue.id || seen.has(cue.id)) cueAudit.push({cueId:cue.id, reason:'duplicate-id'});
    seen.add(cue.id);
    const expectedStart = index ? cues[index - 1].sourceEnd : 0;
    if (Math.abs(cue.playbackStart - expectedStart) > .01) cueAudit.push({cueId:cue.id, reason:'coverage-gap', expectedStart, actualStart:cue.playbackStart});
    if (!(cue.sourceStart >= cue.playbackStart && cue.sourceEnd > cue.sourceStart && cue.sourceEnd <= data.duration + .2)) cueAudit.push({cueId:cue.id, reason:'invalid-times'});
    if (cue.field && !data.fields.some(field => field.id === cue.field)) cueAudit.push({cueId:cue.id, reason:'missing-field'});
  });
  if (cueAudit.length) console.error('2015 Stage 3 cue audit failed.', cueAudit);

  const mainStage = $('.curation-stage');
  const mainDock = $('.curation-dock');
  const launch = $('.curation-launch');
  const masks = $$('.curation-mask');
  const noteSheet = $('#page-3 .conference-notes');
  const textareas = $$('textarea', noteSheet);
  const fields = new Map();
  let projectingNotes = false;
  let active = false;
  let playbackTarget = null;
  let transcriptUserScrolling = false;
  let lastPersistAt = 0;
  const diagnostics = [];

  function shellState() {
    return shell.getState();
  }

  let state = {
    cueId:cues[0].id,
    heard:[],
    completed:[],
    visited:[],
    bookmarks:[],
    generatedNotes:{},
    playhead:0,
    transcriptThrough:0,
    transcriptReviewComplete:false,
    translation:false,
    follow:true,
    pins:true,
    spotlight:true,
    learnerNotes:{},
    complete:false
  };

  function loadState() {
    const saved = shellState();
    const known = ids => [...new Set((Array.isArray(ids) ? ids : []).filter(id => cueById.has(id)))];
    state.cueId = cueById.has(saved.podcastCueId) ? saved.podcastCueId : cues[0].id;
    state.heard = known(saved.podcastHeardIds);
    state.completed = known(saved.podcastCompletedIds);
    state.visited = known(saved.podcastVisitedIds);
    state.bookmarks = known(saved.podcastBookmarks);
    state.generatedNotes = saved.podcastGeneratedNotes && typeof saved.podcastGeneratedNotes === 'object' ? {...saved.podcastGeneratedNotes} : {};
    state.playhead = clamp(Number(saved.podcastPlayhead) || 0, 0, data.duration);
    state.transcriptThrough = clamp(Number(saved.podcastTranscriptThrough) || 0, 0, data.duration);
    state.transcriptReviewComplete = saved.podcastTranscriptReviewComplete === true;
    state.translation = saved.podcastTranslation === true;
    state.follow = saved.podcastFollow !== false;
    state.pins = saved.podcastPins !== false;
    state.spotlight = saved.spotlight !== false;
    state.learnerNotes = saved.podcastLearnerNotes && typeof saved.podcastLearnerNotes === 'object'
      ? {...saved.podcastLearnerNotes} : {};
    state.complete = cues.every(cue => state.heard.includes(cue.id)) && state.transcriptReviewComplete;
    const selectedCue = cueById.get(state.cueId) || cues[0];
    if (saved.podcastAudioRevision !== audioRevision) {
      // A media replacement invalidates an independently persisted playhead.
      // Preserve the learner's completed cues and notes, but reopen the selected
      // cue at its own context boundary so old media progress cannot drift.
      state.playhead = selectedCue.playbackStart;
      state.transcriptThrough = Math.min(state.transcriptThrough, selectedCue.sourceEnd);
    } else if (state.playhead < selectedCue.playbackStart - .08 || state.playhead > selectedCue.sourceEnd + .08) {
      state.cueId = (cues.find(cue => cue.sourceEnd > state.playhead + .03) || cues.at(-1)).id;
    }
  }

  function persist(message = 'Stage 3 進度已儲存。', force = true) {
    const now = performance.now();
    if (!force && now - lastPersistAt < 1200) return;
    lastPersistAt = now;
    shell.updatePodcastState({
      activeStage:'podcast',
      open:active,
      podcastCueId:state.cueId,
      podcastHeardIds:[...state.heard],
      podcastCompletedIds:[...state.completed],
      podcastVisitedIds:[...state.visited],
      podcastBookmarks:[...state.bookmarks],
      podcastGeneratedNotes:{...state.generatedNotes},
      podcastAudioRevision:audioRevision,
      podcastPlayhead:state.playhead,
      podcastTranscriptThrough:state.transcriptThrough,
      podcastTranscriptReviewComplete:state.transcriptReviewComplete,
      podcastTranslation:state.translation,
      podcastFollow:state.follow,
      podcastPins:state.pins,
      spotlight:state.spotlight,
      podcastLearnerNotes:{...state.learnerNotes},
      podcastComplete:state.complete
    });
    if (podcastStatus && message) podcastStatus.textContent = message;
  }

  data.fields.forEach((field, index) => {
    const textarea = textareas[index];
    if (!textarea) return;
    textarea.id = `notes-${field.id}`;
    textarea.dataset.podcastField = field.id;
    textarea.classList.add('curation-podcast-field');
    let heading = textarea.previousElementSibling;
    while (heading && !heading.matches('h3')) heading = heading.previousElementSibling;
    const stamps = el('span', 'curation-podcast-field-stamps');
    stamps.dataset.field = field.id;
    heading?.append(stamps);
    fields.set(field.id, {config:field, textarea, heading, stamps});
    textarea.addEventListener('input', () => {
      if (projectingNotes) return;
      const generated = new Set(cues.filter(cue => cue.field === field.id && state.heard.includes(cue.id) && cue.note).map(cue => cue.note.trim()));
      state.learnerNotes[field.id] = textarea.value.split(/\r?\n/).filter(line => !generated.has(line.trim())).join('\n').slice(0, 12000);
      persist('你的筆記和 Stage 3 進度已儲存。', false);
    });
  });

  function initializeLearnerNotes() {
    for (const [id, field] of fields) {
      if (typeof state.learnerNotes[id] === 'string') continue;
      const generated = new Set(cues.filter(cue => cue.field === id && state.heard.includes(cue.id) && cue.note).map(cue => cue.note.trim()));
      state.learnerNotes[id] = field.textarea.value.split(/\r?\n/).filter(line => !generated.has(line.trim())).join('\n').slice(0, 12000);
    }
  }

  const podcastDock = el('aside', 'curation-dock curation-podcast-dock');
  podcastDock.hidden = true;
  podcastDock.setAttribute('aria-label', '2015 Super Curation Stage 3 聆聽教學面板');
  podcastDock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2015 B2 · SUPER CURATION · STAGE 3</span><button type="button" id="podcast-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>完整聽過每段語境；在答案說完才暫停、寫入原裝筆記欄並核對逐字稿。</span><button type="button" id="podcast-bookmark" aria-label="將本停頓點加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump podcast-jump"><label>跳至停頓點<select id="podcast-step-jump" aria-label="跳至 Stage 3 停頓點"></select></label><label>書籤<select id="podcast-bookmark-jump" aria-label="跳至 Stage 3 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="podcast-step-id"></span><span id="podcast-pause-mode">尚未播放</span></div>
    <div class="curation-local-progress"><span id="podcast-step-count"></span><progress id="podcast-progress" min="0" max="${cues.length}" value="0" aria-label="Stage 3 已聽停頓點"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="podcast-spotlight"> 聚光燈</label><span id="podcast-review-state">逐字稿核對未完成</span></div>
    <div class="curation-legend podcast-legend"><span class="color-A">A · 商品電郵</span><span class="color-B">B · 場地電郵</span><span class="color-hint">完整聆聽</span><span class="color-noise">淘汰／非內容</span></div>
    <div class="curation-content">
      <p id="podcast-source"></p><h2 id="podcast-title"></h2><blockquote id="podcast-quote"></blockquote>
      <p id="podcast-note" class="curation-translation"></p><p id="podcast-type" class="curation-type"></p>
      <div id="podcast-explanation"></div><button type="button" id="podcast-review-complete" class="curation-small" hidden>✓ 完成逐字稿核對</button>
    </div>
    <div class="curation-actions"><button type="button" id="podcast-prev">← 上一步</button><button type="button" id="podcast-help">需要更多協助</button><button type="button" id="podcast-next">下一步 →</button></div>
    <div class="curation-save"><small id="podcast-status" role="status">Stage 3 尚未開始</small></div>`;

  const player = el('section', 'curation-player');
  player.hidden = true;
  player.setAttribute('aria-label', '2015 Part B2 conference recording player');
  player.innerHTML = `
    <strong class="curation-player-title">2015 · PART B2 · 會議錄音</strong>
    <button type="button" id="podcast-play" aria-label="播放錄音">▶ 播放</button>
    <button type="button" id="podcast-replay" aria-label="重播目前完整語境">↺ 重播本段</button>
    <button type="button" id="podcast-pins-toggle" class="curation-player-pins-toggle" aria-pressed="true">隱藏停頓點</button>
    <div class="curation-player-timeline"><input id="podcast-seek" class="curation-player-seek" type="range" min="0" max="${data.duration}" step="0.01" value="0" aria-label="錄音時間軸"><div id="podcast-pins" class="curation-player-pins" aria-label="錄音停頓點"></div></div>
    <output id="podcast-time" class="curation-player-time">0:00 / ${fmt(data.duration)}</output>
    <label class="curation-player-speed">速度 <select id="podcast-speed" aria-label="播放速度"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
    <audio id="podcast-audio" preload="metadata" src="${data.audio}"></audio>`;

  const transcriptWindow = el('section', 'curation-transcript-window');
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label', '2015 Part B2 雙語逐字稿');
  transcriptWindow.innerHTML = `
    <header class="curation-transcript-window-head"><strong>Conference Call · 雙語逐字稿</strong><span>可拖曳及調整大小</span><button type="button" id="podcast-follow" aria-pressed="true">跟隨播放</button><button type="button" id="podcast-translation" class="curation-transcript-translate" aria-pressed="false">顯示中文</button></header>
    <div id="podcast-transcript-body" class="curation-transcript-window-body" tabindex="0" role="region" aria-label="會議逐字稿"></div>
    <i class="curation-resize curation-resize-nw" data-resize="nw"></i><i class="curation-resize curation-resize-ne" data-resize="ne"></i><i class="curation-resize curation-resize-sw" data-resize="sw"></i><i class="curation-resize curation-resize-se" data-resize="se"></i>`;

  const helpDialog = el('dialog', 'curation-help-dialog podcast-help-dialog');
  helpDialog.innerHTML = `<form method="dialog"><header><div><small>STAGE 3 · 聆聽提示</small><h2 id="podcast-help-title">需要更多協助</h2></div><button value="close" aria-label="關閉提示">×</button></header><p id="podcast-help-context"></p><p id="podcast-help-copy"></p><div><button value="close">明白，返回錄音</button></div></form>`;

  document.body.append(podcastDock, player, transcriptWindow, helpDialog);

  const audio = $('#podcast-audio');
  const transcriptBody = $('#podcast-transcript-body');
  const podcastStatus = $('#podcast-status');
  const rows = new Map();
  for (const item of data.transcript) {
    const row = el('div', `speech curation-transcript-row curation-transcript-${item.kind}`);
    row.dataset.transcriptId = item.id;
    row.dataset.start = item.start;
    row.dataset.end = item.end;
    const speaker = el('strong', 'speaker', item.speaker);
    const copy = el('div', 'curation-transcript-copy');
    const english = el('p', 'curation-transcript-en', item.en);
    english.lang = 'en';
    const chinese = el('p', 'translation curation-transcript-zh', item.zh);
    chinese.lang = 'zh-Hant';
    copy.append(english, chinese);
    row.append(speaker, copy);
    transcriptBody.append(row);
    rows.set(item.id, row);
  }

  const pins = $('#podcast-pins');
  cues.forEach(cue => {
    const pin = el('button', 'curation-player-pin');
    pin.type = 'button';
    pin.style.left = `${cue.sourceEnd / data.duration * 100}%`;
    pin.dataset.cueId = cue.id;
    pin.title = `${cue.index + 1}. ${cue.title} · ${fmt(cue.sourceEnd)}`;
    pin.setAttribute('aria-label', pin.title);
    pin.addEventListener('click', event => {
      event.preventDefault();
      selectCue(cue.index, true);
      replayCue();
    });
    pins.append(pin);
  });

  function currentCue() {
    return cueById.get(state.cueId) || cues[0];
  }

  function cueForTime(value) {
    const time = clamp(Number(value) || 0, 0, data.duration);
    return cues.find(cue => cue.sourceEnd > time + .03) || cues.at(-1);
  }

  function cueContainsTime(cue, value) {
    const time = Number(value) || 0;
    return time >= cue.playbackStart - .08 && time <= cue.sourceEnd + .08;
  }

  function syncCueToPlayhead({force = false, renderView = false, scrollField = false, message = ''} = {}) {
    const time = clamp(Number.isFinite(audio.currentTime) ? audio.currentTime : state.playhead, 0, data.duration);
    state.playhead = time;
    const prior = currentCue();
    const next = !force && cueContainsTime(prior, time) ? prior : cueForTime(time);
    const changed = next.id !== state.cueId;
    state.cueId = next.id;
    if (renderView) render({scrollField, message});
    return {cue:next, changed};
  }

  function reconcileProgressToPlayhead(value = audio.currentTime) {
    const time = clamp(Number(value) || 0, 0, data.duration);
    const reached = cues.filter(cue => cue.sourceEnd <= time + .06);
    const reachedIds = reached.map(cue => cue.id);
    state.playhead = time;
    state.transcriptThrough = time;
    state.heard = reachedIds;
    state.completed = reachedIds;
    state.complete = reached.length === cues.length && state.transcriptReviewComplete;
    return reached;
  }

  function generatedNotesFor(fieldId, {throughAll = false} = {}) {
    const limit = throughAll ? cues.length - 1 : currentCue().index;
    return cues.filter(cue => cue.index <= limit && cue.field === fieldId && cue.note && (throughAll || state.heard.includes(cue.id))).map(cue => cue.note);
  }

  function projectNotes({throughAll = false} = {}) {
    projectingNotes = true;
    for (const [id, field] of fields) {
      const generated = generatedNotesFor(id, {throughAll});
      if (!throughAll) state.generatedNotes[id] = [...generated];
      const generatedSet = new Set(generated.map(line => line.trim()));
      const authored = String(state.learnerNotes[id] || '').split(/\r?\n/).filter(line => !generatedSet.has(line.trim()));
      const combined = [...generated, ...authored].filter((line, index, array) => line.trim() && array.findIndex(other => other.trim() === line.trim()) === index).join('\n');
      if (field.textarea.value !== combined) {
        field.textarea.value = combined;
        field.textarea.dispatchEvent(new Event('input', {bubbles:true}));
        field.textarea.dispatchEvent(new Event('change', {bubbles:true}));
      }
      field.textarea.classList.toggle('is-revealed', generated.length > 0);
      field.stamps.replaceChildren();
      const limit = throughAll ? cues.length - 1 : currentCue().index;
      const tasks = [...new Set(cues.filter(cue => cue.index <= limit && cue.field === id && (throughAll || state.heard.includes(cue.id)) && cue.task).map(cue => cue.task))];
      for (const task of tasks) {
        const stamp = el('span', `curation-category-stamp curation-category-stamp-${task}`, task);
        stamp.setAttribute('aria-label', `Task ${task}`);
        field.stamps.append(stamp);
      }
    }
    projectingNotes = false;
  }

  function transcriptRowForCue(cue) {
    if (cue.transcriptTarget && rows.has(cue.transcriptTarget)) return rows.get(cue.transcriptTarget);
    const target = normalize(cue.quote);
    const item = data.transcript.find(entry => normalize(entry.en).includes(target));
    return item ? rows.get(item.id) : null;
  }

  function updateTranscript({follow = false, forceTarget = false} = {}) {
    transcriptWindow.classList.toggle('show-translation', state.translation);
    $('#podcast-translation').textContent = state.translation ? '隱藏中文' : '顯示中文';
    $('#podcast-translation').setAttribute('aria-pressed', String(state.translation));
    $('#podcast-follow').classList.toggle('is-active', state.follow);
    $('#podcast-follow').setAttribute('aria-pressed', String(state.follow));
    $('#podcast-follow').textContent = state.follow ? '跟隨播放 ✓' : '跟隨播放';
    const visibleThrough = clamp(Number.isFinite(audio.currentTime) ? audio.currentTime : state.playhead, 0, data.duration);
    let activeRow = null;
    for (const item of data.transcript) {
      const row = rows.get(item.id);
      const revealed = item.end <= visibleThrough + .06;
      row.classList.toggle('is-revealed', revealed);
      const current = audio.currentTime >= item.start && audio.currentTime < item.end;
      row.classList.toggle('is-current', current);
      if (current) activeRow = row;
    }
    $$('.curation-transcript-row.is-cue-source', transcriptBody).forEach(row => row.classList.remove('is-cue-source'));
    transcriptRowForCue(currentCue())?.classList.add('is-cue-source');
    if ((forceTarget || (follow && state.follow && !transcriptUserScrolling)) && activeRow) activeRow.scrollIntoView({block:'center', behavior:forceTarget || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }

  function updateFieldFocus(scroll = false) {
    for (const [id, field] of fields) field.textarea.classList.toggle('is-podcast-current', id === currentCue().field);
    const field = fields.get(currentCue().field);
    if (scroll && field) {
      const rect = field.textarea.getBoundingClientRect();
      const top = window.scrollY + rect.top - (innerWidth <= 620 ? 235 : 250);
      const root = document.documentElement;
      const priorScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo({top:Math.max(0, top), behavior:'auto'});
      root.style.scrollBehavior = priorScrollBehavior;
      requestAnimationFrame(() => field.textarea.focus({preventScroll:true}));
      // Re-measure after layout and focus so all four masks frame the answer box.
      [0, 90, 220].forEach(delay => setTimeout(updateSpotlight, delay));
    }
    requestAnimationFrame(updateSpotlight);
  }

  function updateSpotlight() {
    const target = fields.get(currentCue().field)?.textarea;
    if (!active || !state.spotlight || !target?.isConnected) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const pad = 10, width = innerWidth, height = innerHeight;
    const top = Math.max(0, rect.top - pad), left = Math.max(0, rect.left - pad);
    const right = Math.min(width, rect.right + pad), bottom = Math.min(height, rect.bottom + pad);
    const boxes = [[0,0,width,top],[0,top,left,bottom-top],[right,top,width-right,bottom-top],[0,bottom,width,height-bottom]];
    masks.forEach((mask, index) => {
      const [x,y,w,h] = boxes[index];
      Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${w}px`,height:`${h}px`});
      mask.hidden = w <= 0 || h <= 0;
    });
  }

  function updatePlayer() {
    const time = Number.isFinite(audio.currentTime) ? audio.currentTime : state.playhead;
    $('#podcast-seek').value = String(time);
    $('#podcast-time').textContent = `${fmt(time)} / ${fmt(data.duration)}`;
    $('#podcast-play').textContent = audio.paused ? '▶ 播放' : '❚❚ 暫停';
    $('#podcast-play').setAttribute('aria-label', audio.paused ? '從目前位置播放錄音' : '手動暫停錄音');
    pins.hidden = !state.pins;
    $('#podcast-pins-toggle').textContent = state.pins ? '隱藏停頓點' : '顯示停頓點';
    $('#podcast-pins-toggle').setAttribute('aria-pressed', String(state.pins));
    $$('.curation-player-pin', pins).forEach(pin => {
      pin.classList.toggle('is-heard', state.heard.includes(pin.dataset.cueId));
      pin.classList.toggle('is-current', pin.dataset.cueId === state.cueId);
    });
  }

  function updateStageBar() {
    const saved = shellState();
    const entries = $$('.curation-stage-item', mainStage);
    entries.forEach((button, index) => {
      const id = button.dataset.stage;
      const done = id === 'instruction' ? saved.stageComplete : id === 'categorize' ? saved.categorizeComplete : id === 'podcast' ? state.complete : false;
      const isActive = id === 'podcast';
      button.classList.toggle('active', isActive);
      button.classList.toggle('done', done);
      button.setAttribute('aria-current', isActive ? 'step' : 'false');
      const dot = $('.curation-stage-dot', button);
      if (dot) dot.textContent = done ? '✓' : String(index + 1);
      const count = $('.curation-stage-count', button);
      if (count) count.textContent = isActive ? `${state.heard.length}/${cues.length}` : done ? '完成' : (id === 'data' || id === 'writing') ? '可開始' : '';
      button.disabled = false;
    });
    $('.curation-stage-fill', mainStage).style.width = '40%';
  }

  function render({scrollField = false, message = ''} = {}) {
    if (!active) return;
    const cue = currentCue();
    if (!state.visited.includes(cue.id)) state.visited.push(cue.id);
    const completed = state.heard.length;
    updateStageBar();
    $('#podcast-step-id').textContent = `CUE ID · ${cue.id}`;
    $('#podcast-step-count').textContent = `停頓點 ${cue.index + 1} / ${cues.length} · 已聽 ${completed} / ${cues.length}`;
    $('#podcast-progress').value = completed;
    $('#podcast-spotlight').checked = state.spotlight;
    $('#podcast-review-state').textContent = state.transcriptReviewComplete ? '逐字稿核對完成 ✓' : (completed === cues.length ? '請完成逐字稿核對' : '逐字稿核對未完成');
    $('#podcast-source').textContent = cue.field ? `DATA FILE P.3 · ${fields.get(cue.field)?.config.title || cue.field}${cue.task ? ` · Task ${cue.task}` : ' · 聆聽筆記'}` : 'STAGE 3 · RECORDING END';
    $('#podcast-title').textContent = cue.title;
    $('#podcast-quote').textContent = cue.quote;
    $('#podcast-note').textContent = cue.note ? `寫入筆記：${cue.note}` : '這個停頓點只確認錄音完結，不新增答案。';
    $('#podcast-type').textContent = cue.task ? `Task ${cue.task} · 可用錄音內容` : cue.field ? '聆聽筆記 · 不屬三篇指定寫作' : '錄音完結 · 核對筆記';
    $('#podcast-type').className = `curation-type ${cue.task === 'A' ? 'curation-type-1' : cue.task === 'B' ? 'curation-type-2' : 'curation-type-5'}`;
    $('#podcast-explanation').replaceChildren(el('p', 'curation-process', cue.help));
    const reviewButton = $('#podcast-review-complete');
    reviewButton.hidden = !(cue.index === cues.length - 1 && state.heard.includes(cue.id));
    reviewButton.textContent = state.transcriptReviewComplete ? '✓ 逐字稿核對已完成' : '✓ 完成逐字稿核對';
    reviewButton.disabled = state.transcriptReviewComplete;
    $('#podcast-bookmark').textContent = state.bookmarks.includes(cue.id) ? '★' : '☆';
    $('#podcast-bookmark').setAttribute('aria-pressed', String(state.bookmarks.includes(cue.id)));
    $('#podcast-prev').disabled = cue.index === 0;
    $('#podcast-next').disabled = cue.index === cues.length - 1;
    $('#podcast-next').textContent = cue.index === cues.length - 1 ? (state.complete ? 'Stage 3 已完成 ✓' : '最後停頓點 · 核對逐字稿') : '下一步 →';
    const jump = $('#podcast-step-jump');
    jump.replaceChildren();
    cues.forEach(item => {
      const option = el('option', '', `${item.index + 1}. ${state.heard.includes(item.id) ? '✓ ' : ''}${item.title}`);
      option.value = item.id;
      jump.append(option);
    });
    jump.value = cue.id;
    const bookmarks = $('#podcast-bookmark-jump');
    bookmarks.replaceChildren();
    const placeholder = el('option', '', '選擇書籤'); placeholder.value = ''; bookmarks.append(placeholder);
    state.bookmarks.forEach(id => {
      const item = cueById.get(id); if (!item) return;
      const option = el('option', '', `${item.index + 1}. ${item.title}`); option.value = id; bookmarks.append(option);
    });
    projectNotes();
    updateFieldFocus(scrollField);
    updateTranscript({follow:false});
    updatePlayer();
    if (message) podcastStatus.textContent = message;
  }

  function selectCue(index, seek = true) {
    const cue = cues[clamp(index, 0, cues.length - 1)];
    audio.pause();
    playbackTarget = null;
    state.cueId = cue.id;
    if (seek) {
      audio.currentTime = cue.playbackStart;
      reconcileProgressToPlayhead(cue.playbackStart);
    }
    render({scrollField:true, message:`已選擇第 ${cue.index + 1} 個停頓點；播放會從 ${fmt(cue.playbackStart)} 的完整語境開始。`});
    persist();
  }

  function completeCue(cue, reason = 'automatic-boundary') {
    if (!state.heard.includes(cue.id)) state.heard.push(cue.id);
    if (!state.completed.includes(cue.id)) state.completed.push(cue.id);
    state.cueId = cue.id;
    state.playhead = cue.sourceEnd;
    state.transcriptThrough = cue.sourceEnd;
    state.complete = cues.every(item => state.heard.includes(item.id)) && state.transcriptReviewComplete;
    diagnostics.push({cueId:cue.id,index:cue.index,audioTime:audio.currentTime,endpoint:cue.sourceEnd,destination:cue.field,text:cue.note,architectureVersion:data.version,reason});
    $('#podcast-pause-mode').textContent = '自動停頓';
    render({scrollField:true, message:cue.note ? `已在 ${fmt(cue.sourceEnd)} 聽到答案並寫入「${fields.get(cue.field)?.config.title}」。` : '錄音已完整聽畢；Stage 3 完成。'});
    persist();
  }

  function replayCue() {
    const cue = currentCue();
    audio.pause();
    audio.currentTime = cue.playbackStart;
    reconcileProgressToPlayhead(cue.playbackStart);
    playbackTarget = cue;
    $('#podcast-pause-mode').textContent = '重播語境';
    podcastStatus.textContent = `重播第 ${cue.index + 1} 段：${fmt(cue.playbackStart)} → ${fmt(cue.sourceEnd)}。`;
    audio.play().catch(() => { podcastStatus.textContent = '瀏覽器未能自動播放；請再按播放。'; });
  }

  function togglePlay() {
    if (!audio.paused) {
      audio.pause();
      playbackTarget = null;
      $('#podcast-pause-mode').textContent = '手動暫停';
      persist('已手動暫停；再次播放會從目前位置繼續。');
      return;
    }
    reconcileProgressToPlayhead(audio.currentTime);
    playbackTarget = syncCueToPlayhead({force:true}).cue;
    if (audio.currentTime >= cues.at(-1).sourceEnd - .03) {
      audio.currentTime = currentCue().playbackStart;
      reconcileProgressToPlayhead(audio.currentTime);
      playbackTarget = currentCue();
    }
    render({scrollField:false, message:`由 ${fmt(audio.currentTime)} 繼續；下一個自動停頓是第 ${playbackTarget.index + 1} 點。`});
    $('#podcast-pause-mode').textContent = '正常播放';
    audio.play().catch(() => { podcastStatus.textContent = '錄音未能開始；請檢查瀏覽器媒體權限後重試。'; });
  }

  function catchBoundary() {
    if (!active) return;
    state.playhead = audio.currentTime;
    if (!audio.paused) {
      if (playbackTarget && audio.currentTime >= playbackTarget.sourceEnd - .055) {
        const cue = playbackTarget;
        playbackTarget = null;
        audio.pause();
        audio.currentTime = cue.sourceEnd;
        completeCue(cue);
        return;
      }
      state.transcriptThrough = audio.currentTime;
    }
    updatePlayer();
    updateTranscript({follow:!audio.paused});
    persist('錄音位置已儲存。', false);
  }

  function activate({restore = true} = {}) {
    if (active) return;
    if (restore) loadState();
    shell.projectPriorStages?.('podcast');
    shell.close();
    active = true;
    initializeLearnerNotes();
    mainDock.hidden = true;
    mainStage.hidden = false;
    podcastDock.hidden = false;
    player.hidden = false;
    transcriptWindow.hidden = false;
    document.body.classList.add('curation-active', 'curation-podcast-active');
    launch.setAttribute('aria-pressed', 'true');
    launch.textContent = '✦ 離開 Curation';
    audio.currentTime = state.playhead;
    reconcileProgressToPlayhead(state.playhead);
    render({scrollField:false, message:state.heard.length ? `已恢復 Stage 3：${state.heard.length}/${cues.length} 個停頓點。` : '由 0:00 的會議點名開始；未聽到答案前不會預填筆記。'});
    persist('', true);
  }

  function projectForLaterStage() {
    initializeLearnerNotes();
    projectNotes({throughAll:true});
    return {
      generatedNoteCount:cues.filter(cue => cue.field && cue.note).length,
      completedCount:state.completed.length,
      heardCount:state.heard.length
    };
  }

  function deactivate(targetStage = null) {
    if (!active) return;
    audio.pause();
    playbackTarget = null;
    state.playhead = audio.currentTime;
    persist('已儲存離開位置。');
    active = false;
    podcastDock.hidden = true;
    player.hidden = true;
    transcriptWindow.hidden = true;
    document.body.classList.remove('curation-podcast-active');
    masks.forEach(mask => { mask.hidden = true; });
    $$('.is-podcast-current', noteSheet).forEach(node => node.classList.remove('is-podcast-current'));
    if (targetStage) {
      shell.updatePodcastState({activeStage:targetStage, open:true});
      shell.open();
      shell.setStage(targetStage);
    } else {
      mainStage.hidden = true;
      document.body.classList.remove('curation-active');
      launch.setAttribute('aria-pressed', 'false');
      launch.textContent = '✦ Super Curation';
      shell.updatePodcastState({activeStage:'podcast', open:false});
    }
  }

  $('#podcast-close').addEventListener('click', () => deactivate());
  $('#podcast-play').addEventListener('click', togglePlay);
  $('#podcast-replay').addEventListener('click', replayCue);
  $('#podcast-pins-toggle').addEventListener('click', () => { state.pins = !state.pins; updatePlayer(); persist(); });
  $('#podcast-speed').addEventListener('change', event => { audio.playbackRate = Number(event.target.value) || 1; updatePlayer(); });
  $('#podcast-seek').addEventListener('input', event => {
    audio.pause(); playbackTarget = null;
    audio.currentTime = Number(event.target.value);
    reconcileProgressToPlayhead(audio.currentTime);
    $('#podcast-pause-mode').textContent = '手動定位';
    syncCueToPlayhead({force:true, renderView:true, scrollField:false});
  });
  $('#podcast-seek').addEventListener('change', () => {
    reconcileProgressToPlayhead(audio.currentTime);
    syncCueToPlayhead({force:true, renderView:true, scrollField:true, message:`已定位到 ${fmt(audio.currentTime)}；已同步所有到達此位置的逐字稿標記與筆記。`});
    updateTranscript({forceTarget:true});
    persist('已手動定位；向前會顯示已到達內容，向後會移除其後內容。');
  });
  $('#podcast-prev').addEventListener('click', () => selectCue(currentCue().index - 1));
  $('#podcast-next').addEventListener('click', () => selectCue(currentCue().index + 1));
  $('#podcast-step-jump').addEventListener('change', event => selectCue(cueById.get(event.target.value)?.index || 0));
  $('#podcast-bookmark-jump').addEventListener('change', event => { const cue = cueById.get(event.target.value); if (cue) selectCue(cue.index); event.target.value = ''; });
  $('#podcast-bookmark').addEventListener('click', () => {
    const id = currentCue().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    render(); persist();
  });
  $('#podcast-spotlight').addEventListener('change', event => {
    state.spotlight = event.target.checked;
    updateSpotlight();
    persist(state.spotlight ? '聚光燈已開啟。' : '聚光燈已關閉。');
  });
  $('#podcast-review-complete').addEventListener('click', () => {
    if (!cues.every(cue => state.heard.includes(cue.id))) return;
    state.transcriptReviewComplete = true;
    state.complete = true;
    state.translation = true;
    transcriptBody.scrollTo({top:0,behavior:'auto'});
    render({message:'逐字稿核對已完成；Stage 3 已完成，可以進入 Stage 4。Stage 5 保持鎖定。'});
    persist();
  });
  $('#podcast-translation').addEventListener('click', () => { state.translation = !state.translation; updateTranscript(); persist(); });
  $('#podcast-follow').addEventListener('click', () => { state.follow = !state.follow; transcriptUserScrolling = false; updateTranscript({follow:true}); persist(); });
  $('#podcast-help').addEventListener('click', () => {
    const cue = currentCue();
    $('#podcast-help-title').textContent = cue.title;
    $('#podcast-help-context').textContent = `${cue.index + 1}/${cues.length} · ${cue.quote}${cue.field ? ` · ${fields.get(cue.field)?.config.title}` : ''}`;
    $('#podcast-help-copy').textContent = cue.help;
    helpDialog.showModal();
  });

  audio.addEventListener('timeupdate', catchBoundary);
  audio.addEventListener('play', () => { updatePlayer(); $('#podcast-pause-mode').textContent = playbackTarget === currentCue() ? '重播語境' : '正常播放'; });
  audio.addEventListener('pause', updatePlayer);
  audio.addEventListener('loadedmetadata', () => {
    $('#podcast-seek').max = String(audio.duration || data.duration);
    audio.currentTime = clamp(state.playhead, 0, audio.duration || data.duration);
    updatePlayer();
  });
  audio.addEventListener('error', () => { podcastStatus.textContent = '錄音未能載入；逐字稿仍可閱讀。請重新載入頁面或檢查媒體檔案。'; });
  audio.addEventListener('seeked', () => {
    if (audio.paused && !playbackTarget) reconcileProgressToPlayhead(audio.currentTime);
    const result = syncCueToPlayhead();
    if (result.changed) render({scrollField:false});
    else { updatePlayer(); updateTranscript({follow:false}); }
  });
  transcriptBody.addEventListener('wheel', () => { transcriptUserScrolling = true; state.follow = false; updateTranscript(); persist(); }, {passive:true});
  transcriptBody.addEventListener('touchstart', () => { transcriptUserScrolling = true; state.follow = false; updateTranscript(); persist(); }, {passive:true});
  window.addEventListener('scroll', () => { if (active) updateSpotlight(); }, {passive:true});
  window.addEventListener('resize', () => { if (active) updateSpotlight(); });

  mainStage.addEventListener('click', event => {
    // Later-stage runtimes own the rail while they are active. Let their
    // handlers deactivate themselves before Stage 3 responds to the click.
    if (document.body.classList.contains('curation-stage4-active')
      || document.body.classList.contains('curation-stage5-active')) return;
    const button = event.target.closest?.('[data-stage]');
    if (!button) return;
    const id = button.dataset.stage;
    if (id === 'podcast') {
      event.preventDefault(); event.stopImmediatePropagation();
      activate();
    } else if (active && ['instruction','categorize'].includes(id)) {
      event.preventDefault(); event.stopImmediatePropagation();
      deactivate(id);
    }
  }, true);
  launch.addEventListener('click', event => {
    if (active) {
      event.preventDefault(); event.stopImmediatePropagation(); deactivate();
    } else if (shellState().activeStage === 'podcast') {
      event.preventDefault(); event.stopImmediatePropagation(); activate();
    }
  }, true);

  document.addEventListener('keydown', event => {
    if (!active || helpDialog.open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); selectCue(currentCue().index - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); selectCue(currentCue().index + 1); }
    else if (event.key === ' ') { event.preventDefault(); togglePlay(); }
    else if (event.key === 'Escape') { event.preventDefault(); deactivate(); }
  });

  function installDragAndResize() {
    const head = $('.curation-transcript-window-head', transcriptWindow);
    let drag = null;
    const start = (event, mode) => {
      const rect = transcriptWindow.getBoundingClientRect();
      drag = {mode, x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, width:rect.width, height:rect.height};
      event.preventDefault();
      event.target.setPointerCapture?.(event.pointerId);
    };
    head.addEventListener('pointerdown', event => { if (event.target.closest('button')) return; start(event, 'move'); });
    $$('.curation-resize', transcriptWindow).forEach(handle => handle.addEventListener('pointerdown', event => start(event, handle.dataset.resize)));
    window.addEventListener('pointermove', event => {
      if (!drag) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (drag.mode === 'move') {
        transcriptWindow.style.left = `${clamp(drag.left + dx, 4, innerWidth - drag.width - 4)}px`;
        transcriptWindow.style.top = `${clamp(drag.top + dy, 130, innerHeight - 90)}px`;
        transcriptWindow.style.right = 'auto';
      } else {
        let left = drag.left, top = drag.top, width = drag.width, height = drag.height;
        if (drag.mode.includes('e')) width = Math.max(300, drag.width + dx);
        if (drag.mode.includes('s')) height = Math.max(180, drag.height + dy);
        if (drag.mode.includes('w')) { width = Math.max(300, drag.width - dx); left = drag.left + drag.width - width; }
        if (drag.mode.includes('n')) { height = Math.max(180, drag.height - dy); top = drag.top + drag.height - height; }
        Object.assign(transcriptWindow.style, {left:`${clamp(left,4,innerWidth-304)}px`,top:`${clamp(top,130,innerHeight-184)}px`,width:`${Math.min(width,innerWidth-8)}px`,height:`${Math.min(height,innerHeight-134)}px`,right:'auto'});
      }
    });
    window.addEventListener('pointerup', () => { drag = null; });
  }
  installDragAndResize();

  window.EDMUND_2015_B2_STAGE3_DEBUG = Object.freeze({
    version:data.version,
    cueAudit,
    cues,
    transcript:data.transcript,
    diagnostics,
    activate,
    deactivate,
    projectForLaterStage,
    getState:() => ({...state, active, audioTime:audio.currentTime, playbackTarget:playbackTarget?.id || null}),
    select:id => { const cue = cueById.get(id); if (cue) selectCue(cue.index); },
    replay:replayCue,
    complete:id => { const cue = cueById.get(id); if (cue) { audio.currentTime = cue.sourceEnd; completeCue(cue, 'debug'); } },
    reset:() => {
      audio.pause();
      state = {cueId:cues[0].id,heard:[],completed:[],visited:[],bookmarks:[],generatedNotes:{},playhead:0,transcriptThrough:0,transcriptReviewComplete:false,translation:false,follow:true,pins:true,spotlight:true,learnerNotes:Object.fromEntries([...fields].map(([id, field]) => [id, field.textarea.value])),complete:false};
      audio.currentTime = 0; render(); persist('Stage 3 已重設；保留你原有的筆記文字。');
    }
  });

  loadState();
  const directStage3 = new URLSearchParams(location.search).get('stage') === 'podcast';
  if (directStage3 || (shellState().activeStage === 'podcast' && shellState().open)) activate({restore:false});
})();
