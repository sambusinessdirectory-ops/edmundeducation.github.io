(() => {
  'use strict';

  // Stage 3 can be loaded after an older cached Stage 1/2 stylesheet.
  // A versioned link makes its player/transcript layout deterministic on re-entry.
  if (!document.querySelector('link[data-curation-stage="3-style"]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = 'super-curation.css?v=2012b2p5v19';
    style.dataset.curationStage = '3-style';
    document.head.append(style);
  }

  const lesson = window.EDMUND_2012_B2_PODCAST;
  const partOne = window.EDMUND_2012_B2_CURATION_DEBUG;
  const partTwo = window.EDMUND_2012_B2_CATEGORY_DEBUG;
  if (!lesson?.steps?.length || !partOne || !partTwo) return;

  const STORAGE_SCHEMA = 1;
  const steps = lesson.steps.map(step => ({...step}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const cueById = new Map(lesson.cues.map(cue => [cue.id, cue]));
  const cueStepIndex = new Map(lesson.cues.map(cue => [cue.id, stepById.get(cue.id)?.index ?? -1]));
  const turnById = new Map(lesson.turns.map(turn => [turn.id, turn]));
  const marksByTurn = new Map(lesson.turns.map(turn => [turn.id, []]));
  for (const mark of lesson.transcriptMarks || []) marksByTurn.get(mark.turnId)?.push(mark);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const knownIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
  const knownCueIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => cueById.has(id)))];
  const knownTurnIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => turnById.has(id)))];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const taskLabel = task => task === 'U' ? '? · 未指定任務' : `Task ${task}`;
  const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

  function transcriptEnglish(turn) {
    const ranges = (marksByTurn.get(turn.id) || []).map(mark => {
      const start = turn.en.indexOf(mark.text);
      if (start < 0) {
        console.warn(`Stage 3 transcript mark ${mark.id} does not match ${turn.id}.`);
        return null;
      }
      return {...mark,start,end:start + mark.text.length};
    }).filter(Boolean).sort((a,b) => a.start - b.start);
    const parts = [];
    let cursor = 0;
    let strikeIndex = 0;
    const appendStrike = text => {
      if (!text) return;
      if (!text.trim()) { parts.push(escapeHTML(text)); return; }
      const id = `p3-strike-${turn.id}-${++strikeIndex}`;
      parts.push(`<span class="p3-transcript-mark p3-transcript-strike" data-mark-id="${id}" data-mark-kind="strike" data-mark-at="${turn.end}"><span class="p3-pen-line">${escapeHTML(text)}</span></span>`);
    };
    for (const range of ranges) {
      if (range.start < cursor) {
        console.warn(`Stage 3 transcript mark ${range.id} overlaps an earlier mark in ${turn.id}.`);
        continue;
      }
      appendStrike(turn.en.slice(cursor, range.start));
      const kind = range.kind === 'U' ? 'listening' : range.kind;
      parts.push(`<span class="p3-transcript-mark p3-transcript-${kind}" data-mark-id="${escapeHTML(range.id)}" data-mark-kind="${kind}" data-mark-at="${range.revealAt}">${escapeHTML(range.text)}</span>`);
      cursor = range.end;
    }
    appendStrike(turn.en.slice(cursor));
    return parts.join('');
  }

  function blankState() {
    return {
      activeStage: 1,
      podcastSequenceVersion: lesson.sequenceVersion,
      podcastCurrentStepId: steps[0].id,
      podcastCompletedIds: [],
      podcastVisitedIds: [],
      podcastHeardCueIds: [],
      // The learner may inspect the complete transcript at any time. Notes,
      // unlike transcript text, remain projected from the playback position.
      podcastRevealedTurnIds: lesson.turns.map(turn => turn.id),
      podcastBookmarks: [],
      podcastHelpOpenIds: [],
      podcastHelpDrafts: {},
      podcastReviewIds: [],
      podcastSpotlight: true,
      podcastChinese: true,
      podcastPins: true,
      podcastTranscriptOpen: true,
      podcastRate: 1,
      podcastCurrentTime: lesson.audio.segmentStart,
      podcastStageComplete: false,
      podcastTranscriptGeometry: null
    };
  }

  function restore(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    next.activeStage = [1, 2, 3, 4].includes(raw.activeStage) ? raw.activeStage : 1;
    next.podcastCurrentStepId = stepById.has(raw.podcastCurrentStepId) ? raw.podcastCurrentStepId : steps[0].id;
    next.podcastCompletedIds = knownIds(raw.podcastCompletedIds);
    next.podcastVisitedIds = knownIds(raw.podcastVisitedIds);
    next.podcastHeardCueIds = knownCueIds(raw.podcastHeardCueIds);
    next.podcastRevealedTurnIds = lesson.turns.map(turn => turn.id);
    next.podcastBookmarks = knownIds(raw.podcastBookmarks);
    next.podcastHelpOpenIds = knownIds(raw.podcastHelpOpenIds);
    next.podcastReviewIds = knownIds(raw.podcastReviewIds).filter(id => stepById.get(id)?.kind === 'review');
    if (raw.podcastHelpDrafts && typeof raw.podcastHelpDrafts === 'object' && !Array.isArray(raw.podcastHelpDrafts)) {
      next.podcastHelpDrafts = Object.fromEntries(Object.entries(raw.podcastHelpDrafts)
        .filter(([id, value]) => stepById.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    next.podcastSpotlight = typeof raw.spotlight === 'boolean'
      ? raw.spotlight
      : raw.podcastSpotlight !== false;
    next.podcastChinese = raw.podcastChinese !== false;
    next.podcastPins = raw.podcastPins !== false;
    next.podcastTranscriptOpen = raw.podcastTranscriptOpen !== false;
    next.podcastRate = lesson.supportedRates.includes(Number(raw.podcastRate)) ? Number(raw.podcastRate) : 1;
    next.podcastCurrentTime = clamp(Number(raw.podcastCurrentTime) || lesson.audio.segmentStart, lesson.audio.segmentStart, lesson.audio.segmentEnd);
    if (raw.podcastTranscriptGeometry && typeof raw.podcastTranscriptGeometry === 'object') {
      const {left, top, width, height} = raw.podcastTranscriptGeometry;
      if ([left, top, width, height].every(Number.isFinite)) next.podcastTranscriptGeometry = {left, top, width, height};
    }
    const final = steps.at(-1);
    next.podcastStageComplete = raw.podcastStageComplete === true
      && next.podcastCompletedIds.includes(final.id)
      && lesson.cues.every(cue => next.podcastHeardCueIds.includes(cue.id));
    return next;
  }

  function readWrapper() {
    try {
      const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
      return stored?.schema === STORAGE_SCHEMA && stored.state && typeof stored.state === 'object' ? stored : null;
    } catch (error) {
      console.warn('2012 Stage 3 state could not be read.', error);
      return null;
    }
  }

  let state = restore(readWrapper()?.state);
  let armedCueId = null;
  let boundaryLocked = false;
  let lastPersistAt = 0;
  let transcriptPointer = null;
  let pendingArm = null;
  let audioObjectUrl = null;
  let audioLoading = false;

  function podcastSlice() {
    return {
      activeStage: state.activeStage,
      podcastSequenceVersion: lesson.sequenceVersion,
      podcastCurrentStepId: state.podcastCurrentStepId,
      podcastCompletedIds: [...state.podcastCompletedIds],
      podcastVisitedIds: [...state.podcastVisitedIds],
      podcastHeardCueIds: [...state.podcastHeardCueIds],
      podcastRevealedTurnIds: [...state.podcastRevealedTurnIds],
      podcastBookmarks: [...state.podcastBookmarks],
      podcastHelpOpenIds: [...state.podcastHelpOpenIds],
      podcastHelpDrafts: {...state.podcastHelpDrafts},
      podcastReviewIds: [...state.podcastReviewIds],
      podcastSpotlight: state.podcastSpotlight,
      podcastChinese: state.podcastChinese,
      podcastPins: state.podcastPins,
      podcastTranscriptOpen: state.podcastTranscriptOpen,
      podcastRate: state.podcastRate,
      podcastCurrentTime: state.podcastCurrentTime,
      podcastStageComplete: state.podcastStageComplete,
      podcastTranscriptGeometry: state.podcastTranscriptGeometry ? {...state.podcastTranscriptGeometry} : null
    };
  }

  function persist(message = 'Stage 3 進度已自動儲存在此瀏覽器') {
    try {
      const previous = readWrapper();
      localStorage.setItem(lesson.storageKey, JSON.stringify({
        schema: STORAGE_SCHEMA,
        version: lesson.version,
        state: {...(previous?.state || {}), ...podcastSlice()}
      }));
      if ($('#p3-save-status')) $('#p3-save-status').textContent = message;
      return true;
    } catch (error) {
      if ($('#p3-save-status')) $('#p3-save-status').textContent = '未能儲存；本次操作仍可繼續。';
      return false;
    }
  }

  function formatTime(absolute) {
    const seconds = clamp(absolute - lesson.audio.segmentStart, 0, lesson.audio.segmentDuration);
    const minutes = Math.floor(seconds / 60);
    const rest = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${rest}`;
  }

  function current() {
    return stepById.get(state.podcastCurrentStepId) || steps[0];
  }

  function addUnique(array, value) {
    if (!array.includes(value)) array.push(value);
  }

  function taskBadge(task) {
    const badge = el('span', `p3-task-badge p3-task-${task}`, task === 'U' ? '?' : task);
    badge.title = taskLabel(task);
    badge.setAttribute('aria-label', taskLabel(task));
    return badge;
  }

  // Enhance, never replace, the six authentic textareas. Learner-authored text
  // remains owned by the native reader and is not rewritten by this controller.
  const fieldViews = new Map();
  for (const field of lesson.fields) {
    const textarea = $(`#page-3 textarea[data-note="${field.id}"]`);
    const heading = textarea?.previousElementSibling?.classList.contains('translation')
      ? textarea.previousElementSibling.previousElementSibling : textarea?.previousElementSibling;
    if (!textarea || !heading) continue;
    let route = heading.querySelector('.p3-field-route-badge');
    if (!route) {
      route = el('span', 'p3-field-route-badge');
      route.append(taskBadge(field.task), document.createTextNode(field.task === 'U' ? ' 尚未指定 A／B／C' : ` 錄音 → Task ${field.task}`));
      heading.append(route);
    }
    let generated = textarea.nextElementSibling;
    if (!generated?.classList.contains('p3-generated-notes')) {
      generated = el('section', 'p3-generated-notes');
      generated.setAttribute('aria-label', `${field.label} 系統整理筆記`);
      generated.innerHTML = '<strong>錄音停點筆記</strong><ul></ul>';
      textarea.after(generated);
    }
    fieldViews.set(field.id, {field, textarea, heading, generated, list:$('ul', generated)});
  }

  const stage = el('nav', 'curation-stage p3-curation-stage');
  stage.hidden = true;
  stage.setAttribute('aria-label', 'Super Curation 五階段進度');
  stage.innerHTML = `
    <div class="curation-stage-line"></div><div class="curation-stage-fill"></div>
    <div class="curation-stage-items">
      <button type="button" class="curation-stage-item${partOne.getState().stageComplete ? ' done' : ''}" data-stage="instruction"><span class="curation-stage-dot">${partOne.getState().stageComplete ? '✓' : '1'}</span><span class="curation-stage-label">任務指示</span><span class="curation-stage-count">${partOne.getState().completedIds.length}/${partOne.steps.length}</span></button>
      <button type="button" class="curation-stage-item${partTwo.getState().categoryStageComplete ? ' done' : ''}" data-stage="categorize"><span class="curation-stage-dot">${partTwo.getState().categoryStageComplete ? '✓' : '2'}</span><span class="curation-stage-label">資料分類</span><span class="curation-stage-count">${partTwo.getState().categoryCompletedIds.length}/${partTwo.steps.length}</span></button>
      <button type="button" class="curation-stage-item active" data-stage="podcast" aria-current="step"><span class="curation-stage-dot">3</span><span class="curation-stage-label">聽錄音</span><span class="curation-stage-count">0/${steps.length}</span></button>
      <button type="button" class="curation-stage-item" data-stage="data"><span class="curation-stage-dot">4</span><span class="curation-stage-label">逐句取證</span><span class="curation-stage-count">可選擇</span></button>
      <button type="button" class="curation-stage-item" data-stage="writing"><span class="curation-stage-dot">5</span><span class="curation-stage-label">三篇寫作</span><span class="curation-stage-count">可選擇</span></button>
    </div>`;

  const dock = el('aside', 'curation-dock p3-curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2012 Super Curation Podcast 指導面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2012 B2 · SUPER CURATION · STAGE 3</span><button type="button" id="p3-close" aria-label="離開 Super Curation">×</button></div>
    <div class="curation-actions p3-actions-top"><button type="button" id="p3-prev">← 上一步</button><button type="button" id="p3-help" aria-expanded="false">需要更多協助</button><button type="button" id="p3-next">下一步 →</button></div>
    <div class="curation-header"><span>先聽完整語境，再在精確停點整理六欄筆記。</span><button type="button" id="p3-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="p3-step-jump" aria-label="跳至任何 Stage 3 步驟"></select></label><label>書籤<select id="p3-bookmark-jump" aria-label="跳至 Podcast 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="p3-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="p3-step-count"></span><progress id="p3-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 3 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="p3-spotlight"> 聚光燈</label><span>Stage 3 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 問卷引言</span><span class="color-B">B · 身體語言建議頁</span><span class="color-C">C · 學校 newsletter</span><span class="color-uncertain">? · 未指定任務</span></div>
    <div class="curation-content p3-content">
      <p id="p3-source"></p><h2 id="p3-title"></h2><blockquote id="p3-quote" lang="en"></blockquote>
      <div id="p3-task-route"></div><div id="p3-explanation"></div>
      <div id="p3-cue-actions" hidden><button type="button" id="p3-play-cue">▶ 播放至本停點</button><button type="button" id="p3-replay-cue">↶ 重播完整語境</button><small id="p3-cue-status" role="status"></small></div>
      <div id="p3-support" class="p3-support" hidden><strong>需要更多協助</strong><p id="p3-help-guidance"></p><label for="p3-help-question">私人問題草稿</label><textarea id="p3-help-question" rows="3" maxlength="4000"></textarea><button type="button" id="p3-save-help">儲存草稿</button><small id="p3-help-status" role="status"></small></div>
    </div>
    <div class="curation-save"><small id="p3-save-status" role="status">尚未儲存</small></div>`;

  const player = el('section', 'p3-player');
  player.hidden = true;
  player.setAttribute('aria-label', '2012 Part B Podcast 播放器');
  player.innerHTML = `
    <audio id="p3-audio" preload="metadata" crossorigin="anonymous"></audio>
    <div class="p3-player-row">
      <button type="button" id="p3-play" aria-label="播放">▶</button>
      <button type="button" id="p3-replay" aria-label="重播目前停點">↶ 重播</button>
      <label>速度 <select id="p3-rate" aria-label="播放速度">${lesson.supportedRates.map(rate => `<option value="${rate}">${rate}×</option>`).join('')}</select></label>
      <button type="button" id="p3-toggle-pins" aria-pressed="true">隱藏停點</button>
      <button type="button" id="p3-toggle-transcript" aria-pressed="true">隱藏逐字稿</button>
      <output id="p3-time">0:00 / ${formatTime(lesson.audio.segmentEnd)}</output>
    </div>
    <div class="p3-timeline"><input id="p3-seek" type="range" min="0" max="${lesson.audio.segmentDuration}" step="0.01" value="0" aria-label="Podcast 播放位置"><div class="p3-pin-layer" aria-label="26 個錄音停點">${lesson.cues.map(cue => `<button type="button" class="p3-pin" data-cue-id="${cue.id}" style="left:${((cue.endpoint - lesson.audio.segmentStart) / lesson.audio.segmentDuration * 100).toFixed(4)}%" aria-label="停點 ${cue.number}：${cue.fieldLabel}"></button>`).join('')}</div></div>
    <p id="p3-audio-status" role="status">使用 2012 Part B 原錄音；進入後不會自動播放。</p>`;

  const transcript = el('aside', 'p3-transcript');
  transcript.hidden = true;
  transcript.setAttribute('aria-label', 'Bookmark Podcast 英中逐字稿');
  transcript.innerHTML = `
    <header class="p3-transcript-head"><div><strong>BOOKMARK · 逐字稿</strong><small>拖曳移動 · 可調整大小 · 播放不會強制捲動</small></div><div><label><input type="checkbox" id="p3-chinese"> 中文</label><button type="button" id="p3-transcript-close" aria-label="關閉逐字稿">×</button></div></header>
    <div class="p3-transcript-body" tabindex="0">${lesson.turns.map(turn => `<article class="p3-turn" data-turn-id="${turn.id}" data-start="${turn.start}" data-end="${turn.end}"><strong>${escapeHTML(turn.speaker)}</strong><div><p lang="en">${transcriptEnglish(turn)}</p><p class="p3-turn-zh" lang="zh-Hant">${escapeHTML(turn.zh)}</p></div></article>`).join('')}</div>`;

  const masks = Array.from({length:4}, () => {
    const node = el('div', 'curation-mask p3-curation-mask');
    node.hidden = true;
    document.body.append(node);
    return node;
  });
  document.body.append(stage, dock, player, transcript);

  const audio = $('#p3-audio');
  audio.playbackRate = state.podcastRate;
  audio.defaultPlaybackRate = state.podcastRate;
  $('#p3-rate').value = String(state.podcastRate);
  $('#p3-chinese').checked = state.podcastChinese;

  function targetForStep(step) {
    const cue = step.kind === 'cue' ? cueById.get(step.cueId) : null;
    const fieldId = cue?.fieldId || step.fieldId;
    return fieldId ? fieldViews.get(fieldId)?.heading || null : $('#page-3 .conference-notes h2');
  }

  function hideSpotlight() {
    masks.forEach(mask => { mask.hidden = true; });
  }

  function spotlight() {
    const target = targetForStep(current());
    if (state.activeStage !== 3 || !state.podcastSpotlight || !target?.isConnected) return hideSpotlight();
    const rect = target.getBoundingClientRect();
    const pad = 12;
    const left = Math.max(0, rect.left - pad), top = Math.max(0, rect.top - pad);
    const right = Math.min(innerWidth, rect.right + pad), bottom = Math.min(innerHeight, rect.bottom + pad);
    const geometry = [[0,0,innerWidth,top],[0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom]];
    masks.forEach((mask,index) => {
      const [x,y,width,height] = geometry[index];
      Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${Math.max(0,width)}px`,height:`${Math.max(0,height)}px`});
      mask.hidden = width <= 0 || height <= 0;
    });
  }

  function projectionCutoff() {
    const step = current();
    if (step.kind === 'orientation' || step.kind === 'controls') return lesson.audio.segmentStart;
    if (step.kind === 'cue') return cueById.get(step.cueId)?.endpoint || lesson.audio.segmentStart;
    return lesson.audio.segmentEnd;
  }

  function syncGeneratedNotes({projectAll = false} = {}) {
    for (const {generated,list,field} of fieldViews.values()) {
      list.replaceChildren();
      const visible = lesson.cues.filter(cue => cue.fieldId === field.id
        && (projectAll || state.podcastHeardCueIds.includes(cue.id)));
      for (const cue of visible) {
        const item = el('li', `p3-generated-note p3-note-${cue.task}`);
        item.dataset.cueId = cue.id;
        item.append(taskBadge(cue.task), document.createTextNode(` ${cue.note}`));
        list.append(item);
      }
      generated.hidden = visible.length === 0;
      generated.dataset.cumulativeProjection = projectAll ? 'true' : 'false';
    }
  }

  // Later stages are cumulative teaching views. Project every generated note
  // and transcript annotation without claiming that Stage 3 was completed or
  // changing the learner's saved playback position.
  function projectProgress() {
    syncGeneratedNotes({projectAll:true});
    $$('.p3-transcript-mark', transcript).forEach(mark => mark.classList.add('is-revealed'));
    $$('.p3-turn', transcript).forEach(row => row.classList.remove('is-cue-target','is-review-target','is-locked'));
  }

  function syncTranscript() {
    const step = current();
    const cue = step.kind === 'cue' ? cueById.get(step.cueId) : null;
    const reviewedField = step.kind === 'review' ? step.fieldId : null;
    $$('.p3-turn', transcript).forEach(row => {
      const turn = turnById.get(row.dataset.turnId);
      row.classList.remove('is-locked');
      row.classList.toggle('is-cue-target', Boolean(cue?.turnIds.includes(turn.id)));
      const reviewTarget = reviewedField && lesson.cues.some(item => item.fieldId === reviewedField && item.turnIds.includes(turn.id) && state.podcastHeardCueIds.includes(item.id));
      row.classList.toggle('is-review-target', Boolean(reviewTarget));
      $('.p3-turn-zh', row).hidden = !state.podcastChinese;
    });
    const time = Number.isFinite(audio.currentTime) && audio.currentTime >= lesson.audio.segmentStart
      ? audio.currentTime : state.podcastCurrentTime;
    $$('.p3-transcript-mark', transcript).forEach(mark => {
      mark.classList.toggle('is-revealed', Number(mark.dataset.markAt) <= time + 0.02);
    });
  }

  function positionPlayer() {
    if (player.hidden || stage.hidden) return;
    const stageRect = stage.getBoundingClientRect();
    const narrow = innerWidth < 1100;
    const dockRect = dock.getBoundingClientRect();
    const transcriptWidth = Math.min(496, Math.max(390, transcript.getBoundingClientRect().width + 40));
    Object.assign(player.style, {
      top:`${Math.ceil(stageRect.bottom + 8)}px`,
      bottom:'auto',
      left:`${narrow ? 8 : Math.ceil(dockRect.right + 12)}px`,
      right:`${narrow ? 8 : transcriptWidth}px`
    });
    if (!state.podcastTranscriptGeometry && !transcript.hidden) {
      const playerRect = player.getBoundingClientRect();
      transcript.style.top = `${Math.ceil(playerRect.bottom + 10)}px`;
      transcript.style.height = `${Math.max(260, innerHeight - playerRect.bottom - 26)}px`;
    }
  }

  function syncActiveTurn() {
    const time = audio.currentTime || state.podcastCurrentTime;
    let active = null;
    for (const turn of lesson.turns) if (time >= turn.start && time < turn.end) active = turn.id;
    $$('.p3-turn.is-current', transcript).forEach(row => row.classList.remove('is-current'));
    if (active) $(`.p3-turn[data-turn-id="${active}"]`, transcript)?.classList.add('is-current');
  }

  function revealThrough(time) {
    state.podcastRevealedTurnIds = lesson.turns.map(turn => turn.id);
  }

  function scrollTranscriptTo(ids) {
    const id = ids?.find(value => $(`.p3-turn[data-turn-id="${value}"]`, transcript));
    const row = id ? $(`.p3-turn[data-turn-id="${id}"]`, transcript) : null;
    if (row) row.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }

  function syncPlayer() {
    const absolute = Number.isFinite(audio.currentTime) && audio.currentTime > 0 ? audio.currentTime : state.podcastCurrentTime;
    const relative = clamp(absolute - lesson.audio.segmentStart, 0, lesson.audio.segmentDuration);
    $('#p3-seek').value = String(relative);
    $('#p3-time').textContent = `${formatTime(absolute)} / ${formatTime(lesson.audio.segmentEnd)}`;
    $('#p3-play').textContent = audio.paused ? '▶' : '❚❚';
    $('#p3-play').setAttribute('aria-label', audio.paused ? '播放' : '暫停');
    $('.p3-pin-layer', player).hidden = !state.podcastPins;
    $('#p3-toggle-pins').textContent = state.podcastPins ? '隱藏停點' : '顯示停點';
    $('#p3-toggle-pins').setAttribute('aria-pressed', String(state.podcastPins));
    $('#p3-toggle-transcript').textContent = state.podcastTranscriptOpen ? '隱藏逐字稿' : '顯示逐字稿';
    $('#p3-toggle-transcript').setAttribute('aria-pressed', String(state.podcastTranscriptOpen));
    $$('.p3-pin', player).forEach(pin => {
      pin.classList.toggle('is-heard', state.podcastHeardCueIds.includes(pin.dataset.cueId));
      pin.classList.toggle('is-current', current().cueId === pin.dataset.cueId);
    });
  }

  function completedCount() {
    return new Set(state.podcastCompletedIds).size;
  }

  function syncEarlierStageProgress() {
    const partOneState = partOne.getState();
    const partTwoState = partTwo.getState();
    const earlier = [
      {name:'instruction',number:'1',done:partOneState.stageComplete,completed:partOneState.completedIds.length,total:partOne.steps.length},
      {name:'categorize',number:'2',done:partTwoState.categoryStageComplete,completed:partTwoState.categoryCompletedIds.length,total:partTwo.steps.length}
    ];
    for (const item of earlier) {
      const button = $(`.curation-stage-item[data-stage="${item.name}"]`, stage);
      if (!button) continue;
      button.classList.toggle('done', item.done);
      button.classList.remove('active');
      $('.curation-stage-dot', button).textContent = item.done ? '✓' : item.number;
      $('.curation-stage-count', button).textContent = `${item.completed}/${item.total}`;
    }
  }

  function requirementsComplete() {
    const nonFinal = steps.slice(0, -1);
    return lesson.cues.every(cue => state.podcastHeardCueIds.includes(cue.id))
      && nonFinal.every(step => state.podcastCompletedIds.includes(step.id));
  }

  function setTarget(step) {
    $$('.p3-note-target').forEach(node => node.classList.remove('p3-note-target'));
    const target = targetForStep(step);
    if (target) target.classList.add('p3-note-target');
  }

  function focusSource(step) {
    const target = targetForStep(step);
    if (target) target.scrollIntoView({block:'center',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    if (step.kind === 'cue') scrollTranscriptTo(cueById.get(step.cueId)?.turnIds);
    if (step.kind === 'review') {
      const ids = lesson.cues.filter(cue => cue.fieldId === step.fieldId && state.podcastHeardCueIds.includes(cue.id)).flatMap(cue => cue.turnIds);
      scrollTranscriptTo(ids);
    }
    requestAnimationFrame(() => requestAnimationFrame(spotlight));
  }

  function render(focus = false) {
    const step = current();
    addUnique(state.podcastVisitedIds, step.id);
    setTarget(step);
    syncGeneratedNotes();
    syncTranscript();
    syncPlayer();
    syncEarlierStageProgress();
    requestAnimationFrame(positionPlayer);
    const completed = completedCount();
    $('.curation-stage-fill', stage).style.width = state.podcastStageComplete ? '60%' : '40%';
    const stageThree = $('.curation-stage-item[data-stage="podcast"]', stage);
    stageThree.classList.toggle('done', state.podcastStageComplete);
    stageThree.classList.toggle('active', !state.podcastStageComplete);
    stageThree.querySelector('.curation-stage-count').textContent = `${completed}/${steps.length}`;
    $('#p3-bookmark-count').textContent = state.podcastBookmarks.length ? `${state.podcastBookmarks.length} 個書籤` : '尚無書籤';
    $('#p3-step-count').textContent = `步驟 ${step.index + 1} / ${steps.length} · 完成 ${completed} / ${steps.length}`;
    $('#p3-progress').value = completed;
    $('#p3-source').textContent = step.source;
    $('#p3-title').textContent = step.title;
    $('#p3-quote').textContent = step.quote;
    $('#p3-explanation').replaceChildren(el('p', 'curation-process', step.explanation));
    const cue = step.kind === 'cue' ? cueById.get(step.cueId) : null;
    const route = $('#p3-task-route');
    route.replaceChildren();
    if (cue) route.append(taskBadge(cue.task), document.createTextNode(` ${cue.task === 'U' ? '未指定任務 · ' : ''}${cue.fieldLabel} · ${formatTime(cue.sourceStart)}–${formatTime(cue.sourceEnd)}`));
    else route.append(el('span', 'p3-phase-badge', step.kind === 'review' ? '逐字稿覆核' : step.kind === 'complete' ? '完成檢查' : '聆聽流程'));
    $('#p3-cue-actions').hidden = !cue;
    if (cue) {
      const heard = state.podcastHeardCueIds.includes(cue.id);
      $('#p3-cue-status').textContent = heard ? `已聽到停點 ${cue.number}；筆記已整理，仍可重播。` : `尚未聽到停點 ${cue.number}；「下一步」會保持停用。`;
      $('#p3-play-cue').textContent = heard ? '▶ 從目前位置繼續' : '▶ 播放至本停點';
    }
    const helpOpen = state.podcastHelpOpenIds.includes(step.id);
    $('#p3-support').hidden = !helpOpen;
    $('#p3-help').setAttribute('aria-expanded', String(helpOpen));
    $('#p3-help').textContent = helpOpen ? '收起協助' : '需要更多協助';
    $('#p3-help-guidance').textContent = cue ? `${cue.teaching} 如果仍不確定，可重播完整語境。` : '指出不清楚的停點、說話者、筆記欄或限定詞；草稿不會傳送。';
    $('#p3-help-question').value = state.podcastHelpDrafts[step.id] || '';
    $('#p3-help-status').textContent = state.podcastHelpDrafts[step.id] ? '已儲存私人問題草稿。' : '草稿只儲存在此瀏覽器。';
    const bookmarked = state.podcastBookmarks.includes(step.id);
    $('#p3-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#p3-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#p3-prev').disabled = false;
    $('#p3-prev').textContent = step.index === 0 ? '← 返回 Stage 2' : '← 上一步';
    const final = step.kind === 'complete';
    $('#p3-next').disabled = Boolean(cue && !state.podcastHeardCueIds.includes(cue.id)) || (final && !requirementsComplete()) || (final && state.podcastStageComplete);
    $('#p3-next').textContent = final ? state.podcastStageComplete ? 'Stage 3 已完成 ✓' : requirementsComplete() ? '完成 Stage 3 ✓' : '尚有停點／覆核未完成' : '下一步 →';
    $('#p3-spotlight').checked = state.podcastSpotlight;

    const jump = $('#p3-step-jump');
    jump.replaceChildren();
    for (const item of steps) {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.disabled = false;
      jump.append(option);
    }
    jump.value = step.id;
    const bookmarkJump = $('#p3-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤'); placeholder.value = ''; bookmarkJump.append(placeholder);
    for (const id of state.podcastBookmarks) {
      const item = stepById.get(id); if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title}`); option.value = id; bookmarkJump.append(option);
    }
    persist(state.podcastStageComplete ? 'Stage 3 已完成；可前往 Stage 4 逐句取證。' : 'Stage 3 進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step); else spotlight();
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:3,stepId:step.id,index:step.index,completed,complete:state.podcastStageComplete}}));
  }

  function setCurrent(index, focus = true) {
    audio.pause();
    armedCueId = null;
    const next = steps[clamp(index, 0, steps.length - 1)];
    state.podcastCurrentStepId = next.id;
    render(focus);
  }

  function setOpen(value) {
    stage.hidden = !value;
    dock.hidden = !value;
    player.hidden = !value;
    transcript.hidden = !value || !state.podcastTranscriptOpen;
    document.body.classList.toggle('curation-active', value);
    document.body.classList.toggle('curation-stage3-active', value);
    if (value) { render(true); requestAnimationFrame(positionPlayer); }
    else {
      audio.pause(); armedCueId = null; hideSpotlight();
      $$('.p3-note-target').forEach(node => node.classList.remove('p3-note-target'));
    }
  }

  function enter() {
    partOne.close();
    partOne.projectProgress?.();
    if (partTwo.hideForStageThree) partTwo.hideForStageThree();
    else partTwo.hide();
    state.activeStage = 3;
    const url = new URL(location.href);
    url.searchParams.set('curation', '3');
    history.replaceState(history.state, '', url);
    partTwo.setActiveStage(3);
    loadAudioAsset();
    setOpen(true);
    persist('已進入 Stage 3 · Podcast 聆聽');
    return true;
  }

  function returnToPartTwo() {
    audio.pause(); armedCueId = null;
    state.activeStage = 2;
    const url = new URL(location.href);
    url.searchParams.set('curation', '2');
    history.replaceState(history.state, '', url);
    persist('已返回 Stage 2；Podcast 進度保留。');
    setOpen(false);
    partTwo.enter();
  }

  function invalidateAfter(time) {
    const removed = lesson.cues.filter(cue => cue.endpoint > time + 0.02).map(cue => cue.id);
    if (!removed.length) return;
    state.podcastHeardCueIds = state.podcastHeardCueIds.filter(id => !removed.includes(id));
    state.podcastCompletedIds = state.podcastCompletedIds.filter(id => !removed.includes(id));
    state.podcastStageComplete = false;
  }

  function projectNotesTo(time) {
    const target = clamp(Number(time), lesson.audio.segmentStart, lesson.audio.segmentEnd);
    const passed = lesson.cues.filter(cue => cue.endpoint <= target + 0.02).map(cue => cue.id);
    const passedSet = new Set(passed);
    state.podcastHeardCueIds = passed;
    const nonCueCompleted = state.podcastCompletedIds
      .filter(id => !cueById.has(id) && id !== steps.at(-1).id);
    state.podcastCompletedIds = [...new Set([...nonCueCompleted, ...passed])];
    state.podcastRevealedTurnIds = lesson.turns.map(turn => turn.id);
    state.podcastCurrentTime = target;
    if (passedSet.size < lesson.cues.length) state.podcastStageComplete = false;
    syncTranscript();
    return passed.length;
  }

  function armCue(cue, {rewind = false, fromContext = false} = {}) {
    if (!cue) return false;
    if (audio.readyState < 1) {
      pendingArm = {cueId:cue.id, options:{rewind,fromContext}};
      state.podcastCurrentStepId = cue.id;
      $('#p3-audio-status').textContent = '正在載入 2012 原錄音；載入後會從所選語境開始。';
      render(false);
      audio.load();
      return true;
    }
    audio.pause();
    if (rewind) invalidateAfter(cue.replayStart);
    armedCueId = cue.id;
    boundaryLocked = false;
    const desired = fromContext ? cue.replayStart : audio.currentTime;
    if (!Number.isFinite(desired) || desired < cue.playbackStart - 0.05 || desired >= cue.endpoint - 0.04) audio.currentTime = cue.playbackStart;
    else if (fromContext) audio.currentTime = cue.replayStart;
    state.podcastCurrentTime = audio.currentTime;
    state.podcastCurrentStepId = cue.id;
    render(false);
    audio.playbackRate = state.podcastRate;
    const start = () => {
      const promise = audio.play();
      if (promise?.catch) promise.catch(() => { $('#p3-audio-status').textContent = '瀏覽器未能開始播放；請再按一次播放，或檢查錄音檔。'; });
    };
    if (audio.seeking) audio.addEventListener('seeked', start, {once:true});
    else start();
    return true;
  }

  function nextCueForTime(time) {
    return lesson.cues.find(cue => cue.endpoint > time + 0.04 && !state.podcastHeardCueIds.includes(cue.id))
      || lesson.cues.find(cue => cue.endpoint > time + 0.04)
      || null;
  }

  function playCurrent() {
    if (!audio.paused) { audio.pause(); return; }
    if (!Number.isFinite(audio.currentTime) || audio.currentTime < lesson.audio.segmentStart || audio.currentTime >= lesson.audio.segmentEnd) audio.currentTime = lesson.audio.segmentStart;
    const stepCue = current().kind === 'cue' ? cueById.get(current().cueId) : null;
    const cue = stepCue && audio.currentTime < stepCue.endpoint - 0.04 ? stepCue : nextCueForTime(audio.currentTime);
    if (!cue) { $('#p3-audio-status').textContent = '已到 Podcast 結尾。可選擇任何停點重播。'; return; }
    armCue(cue);
  }

  function setRate(value) {
    const rate = Number(value);
    if (!lesson.supportedRates.includes(rate)) return false;
    state.podcastRate = rate;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    $('#p3-rate').value = String(rate);
    persist(`播放速度已設為 ${rate}×。`);
    return true;
  }

  async function loadAudioAsset() {
    if (audioLoading || audioObjectUrl || audio.currentSrc) return;
    audioLoading = true;
    $('#p3-audio-status').textContent = '正在載入並準備 2012 Part B 原錄音…';
    try {
      const response = await fetch(lesson.audio.url, {cache:'force-cache'});
      if (!response.ok) throw new Error(`audio HTTP ${response.status}`);
      const blob = await response.blob();
      audioObjectUrl = URL.createObjectURL(blob);
      audio.src = audioObjectUrl;
      audio.load();
      $('#p3-audio-status').textContent = '2012 Part B 原錄音已準備；進入後不會自動播放。';
    } catch (error) {
      console.warn('Local 2012 audio preload failed; using direct media URL.', error);
      audio.src = lesson.audio.url;
      audio.load();
      $('#p3-audio-status').textContent = '以直接媒體模式載入 2012 原錄音。';
    } finally {
      audioLoading = false;
    }
  }

  function replayCurrent() {
    const stepCue = current().kind === 'cue' ? cueById.get(current().cueId) : null;
    const cue = stepCue || cueById.get(armedCueId) || nextCueForTime(audio.currentTime);
    if (cue) {
      armCue(cue, {rewind:true, fromContext:true});
      scrollTranscriptTo(cue.turnIds);
    }
  }

  function completeBoundary(cue) {
    if (!cue || boundaryLocked) return;
    boundaryLocked = true;
    audio.pause();
    audio.currentTime = cue.endpoint;
    state.podcastCurrentTime = cue.endpoint;
    addUnique(state.podcastHeardCueIds, cue.id);
    addUnique(state.podcastCompletedIds, cue.id);
    cue.turnIds.forEach(id => addUnique(state.podcastRevealedTurnIds, id));
    armedCueId = null;
    $('#p3-audio-status').textContent = `已在停點 ${cue.number} 暫停：${cue.fieldLabel}。按「下一步」繼續。`;
    render(false);
    fieldViews.get(cue.fieldId)?.generated.classList.add('is-writing');
    setTimeout(() => fieldViews.get(cue.fieldId)?.generated.classList.remove('is-writing'), 700);
    persist(`停點 ${cue.number} 已完成；筆記已整理。`);
  }

  function nextStep() {
    const step = current();
    if (step.kind === 'cue' && !state.podcastHeardCueIds.includes(step.cueId)) return false;
    if (step.kind === 'complete') {
      if (!requirementsComplete()) return false;
      addUnique(state.podcastCompletedIds, step.id);
      state.podcastStageComplete = true;
      render(false);
      return true;
    }
    addUnique(state.podcastCompletedIds, step.id);
    if (step.kind === 'review') addUnique(state.podcastReviewIds, step.id);
    setCurrent(step.index + 1);
    return true;
  }

  audio.addEventListener('loadedmetadata', () => {
    audio.currentTime = state.podcastCurrentTime;
    audio.playbackRate = state.podcastRate;
    syncPlayer();
    syncTranscript();
    positionPlayer();
    if (pendingArm) {
      const {cueId,options} = pendingArm;
      pendingArm = null;
      armCue(cueById.get(cueId), options);
    }
  });
  audio.addEventListener('play', () => { $('#p3-audio-status').textContent = armedCueId ? `播放中；將在停點 ${cueById.get(armedCueId)?.number} 自動暫停。` : '播放中。'; syncPlayer(); });
  audio.addEventListener('pause', syncPlayer);
  audio.addEventListener('error', () => { $('#p3-audio-status').textContent = '2012 錄音暫時無法載入；逐字稿仍可閱讀，但系統不會把停點標為已聽。'; });
  audio.addEventListener('timeupdate', () => {
    const time = audio.currentTime;
    if (time < lesson.audio.segmentStart - 0.05) { audio.currentTime = lesson.audio.segmentStart; return; }
    const cue = cueById.get(armedCueId);
    if (cue && time >= cue.endpoint - 0.045) {
      completeBoundary(cue);
      return;
    }
    if (time >= lesson.audio.segmentEnd) { audio.pause(); audio.currentTime = lesson.audio.segmentEnd; armedCueId = null; }
    state.podcastCurrentTime = clamp(time, lesson.audio.segmentStart, lesson.audio.segmentEnd);
    if (!audio.paused) revealThrough(time);
    syncTranscript(); syncActiveTurn(); syncPlayer();
    if (performance.now() - lastPersistAt > 1200) { lastPersistAt = performance.now(); persist(); }
  });
  audio.addEventListener('ratechange', () => { if (lesson.supportedRates.includes(audio.playbackRate)) { state.podcastRate = audio.playbackRate; $('#p3-rate').value = String(audio.playbackRate); persist(); } });

  $('#p3-play').addEventListener('click', playCurrent);
  $('#p3-replay').addEventListener('click', replayCurrent);
  $('#p3-play-cue').addEventListener('click', playCurrent);
  $('#p3-replay-cue').addEventListener('click', replayCurrent);
  $('#p3-rate').addEventListener('change', event => { setRate(event.target.value); });
  $('#p3-seek').addEventListener('input', event => {
    const previous = audio.currentTime;
    const absolute = lesson.audio.segmentStart + Number(event.target.value);
    audio.pause(); armedCueId = null;
    audio.currentTime = absolute;
    const noteCount = projectNotesTo(absolute);
    syncGeneratedNotes(); syncTranscript(); syncPlayer();
    persist(absolute < previous - 0.05
      ? `已倒帶；目前位置之後的錄音筆記已移除（保留 ${noteCount} 個停點）。`
      : `已快轉；已顯示目前位置之前的 ${noteCount} 個停點筆記。`);
  });
  $('.p3-pin-layer', player).addEventListener('click', event => {
    const pin = event.target.closest('.p3-pin'); if (!pin) return;
    const cue = cueById.get(pin.dataset.cueId);
    if (cue) {
      armCue(cue, {rewind:true, fromContext:true});
      scrollTranscriptTo(cue.turnIds);
    }
  });
  $('#p3-toggle-pins').addEventListener('click', () => { state.podcastPins = !state.podcastPins; syncPlayer(); persist(); });
  $('#p3-toggle-transcript').addEventListener('click', () => { state.podcastTranscriptOpen = !state.podcastTranscriptOpen; transcript.hidden = !state.podcastTranscriptOpen; syncPlayer(); persist(); });
  $('#p3-transcript-close').addEventListener('click', () => { state.podcastTranscriptOpen = false; transcript.hidden = true; syncPlayer(); persist(); });
  $('#p3-chinese').addEventListener('change', event => { state.podcastChinese = event.target.checked; syncTranscript(); persist(); });

  $('#p3-close').addEventListener('click', returnToPartTwo);
  $('.curation-stage-item[data-stage="instruction"]', stage).addEventListener('click', () => {
    audio.pause();
    setOpen(false);
    partTwo.hide();
    state.activeStage = 1;
    const url = new URL(location.href);
    url.searchParams.set('curation', '1');
    history.replaceState(history.state, '', url);
    persist();
    partOne.open();
  });
  $('.curation-stage-item[data-stage="categorize"]', stage).addEventListener('click', returnToPartTwo);
  $('#p3-prev').addEventListener('click', () => current().index === 0 ? returnToPartTwo() : setCurrent(current().index - 1));
  $('#p3-next').addEventListener('click', nextStep);
  $('#p3-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.podcastBookmarks = state.podcastBookmarks.includes(id) ? state.podcastBookmarks.filter(value => value !== id) : [...state.podcastBookmarks,id];
    render(false);
  });
  $('#p3-spotlight').addEventListener('change', event => { partOne.setSpotlight(event.target.checked); persist(); });
  $('#p3-step-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) setCurrent(step.index); });
  $('#p3-bookmark-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) setCurrent(step.index); event.target.value = ''; });
  $('#p3-help').addEventListener('click', () => {
    const id = current().id;
    state.podcastHelpOpenIds = state.podcastHelpOpenIds.includes(id) ? state.podcastHelpOpenIds.filter(value => value !== id) : [...state.podcastHelpOpenIds,id];
    render(false);
  });
  $('#p3-save-help').addEventListener('click', () => {
    const value = $('#p3-help-question').value.trim();
    if (value) state.podcastHelpDrafts[current().id] = value; else delete state.podcastHelpDrafts[current().id];
    persist('問題草稿已儲存在此瀏覽器；未有傳送。');
    $('#p3-help-status').textContent = '問題草稿已儲存在此瀏覽器；未有傳送。';
  });

  transcript.addEventListener('pointerdown', event => {
    if (!event.target.closest('.p3-transcript-head') || event.target.closest('button,input,label')) return;
    const rect = transcript.getBoundingClientRect();
    transcriptPointer = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
    transcript.setPointerCapture(event.pointerId); event.preventDefault();
  });
  transcript.addEventListener('pointermove', event => {
    if (!transcriptPointer) return;
    const rect = transcript.getBoundingClientRect();
    const left = clamp(transcriptPointer.left + event.clientX - transcriptPointer.x, 4, innerWidth - rect.width - 4);
    const top = clamp(transcriptPointer.top + event.clientY - transcriptPointer.y, 4, innerHeight - rect.height - 4);
    Object.assign(transcript.style,{left:`${left}px`,top:`${top}px`,right:'auto'});
  });
  transcript.addEventListener('pointerup', () => {
    if (!transcriptPointer) return; transcriptPointer = null;
    const rect = transcript.getBoundingClientRect();
    state.podcastTranscriptGeometry = {left:rect.left,top:rect.top,width:rect.width,height:rect.height}; persist();
  });
  transcript.addEventListener('mouseup', () => {
    const rect = transcript.getBoundingClientRect();
    state.podcastTranscriptGeometry = {left:rect.left,top:rect.top,width:rect.width,height:rect.height}; persist();
  });

  document.addEventListener('keydown', event => {
    if (state.activeStage !== 3 || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.code === 'Space') { event.preventDefault(); playCurrent(); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); current().index === 0 ? returnToPartTwo() : setCurrent(current().index - 1); }
    else if (event.key === 'ArrowRight' && !$('#p3-next').disabled) { event.preventDefault(); nextStep(); }
    else if (event.key === 'Escape') { event.preventDefault(); returnToPartTwo(); }
  });
  window.addEventListener('scroll', spotlight, {passive:true});
  window.addEventListener('super-curation:stage1-migrated', () => {
    partOne.projectProgress?.();
    syncEarlierStageProgress();
  });
  window.addEventListener('resize', () => { spotlight(); if (state.podcastTranscriptGeometry) applyTranscriptGeometry(); positionPlayer(); });
  window.addEventListener('super-curation:spotlight-change', event => {
    state.podcastSpotlight = event.detail?.enabled !== false;
    const control = $('#p3-spotlight');
    if (control) control.checked = state.podcastSpotlight;
    spotlight();
  });
  window.addEventListener('pagehide', () => {
    audio.pause();
    if (state.activeStage !== 3) return;
    state.podcastCurrentTime = audio.currentTime || state.podcastCurrentTime;
    persist();
  });
  window.addEventListener('unload', () => { if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl); }, {once:true});

  function applyTranscriptGeometry() {
    const geometry = state.podcastTranscriptGeometry; if (!geometry) return;
    const width = clamp(geometry.width, 360, Math.max(360, innerWidth - 8));
    const height = clamp(geometry.height, 260, Math.max(260, innerHeight - 8));
    const left = clamp(geometry.left, 4, innerWidth - width - 4);
    const top = clamp(geometry.top, 4, innerHeight - height - 4);
    Object.assign(transcript.style,{left:`${left}px`,top:`${top}px`,right:'auto',width:`${width}px`,height:`${height}px`});
  }

  window.EDMUND_2012_B2_PODCAST_DEBUG = Object.freeze({
    version:lesson.version,
    architecture:'2012-stage3-continuous-single-owner',
    audio:{...lesson.audio},
    steps:steps.map(step => ({...step})),
    cues:lesson.cues.map(cue => ({...cue})),
    turns:lesson.turns.map(turn => ({...turn})),
    transcriptMarks:(lesson.transcriptMarks || []).map(mark => ({...mark})),
    getState:() => ({...podcastSlice(),position:current().index,stepId:current().id,armedCueId,audioPaused:audio.paused,audioCurrentTime:audio.currentTime}),
    enter,
    hideForStageFour:() => { audio.pause(); armedCueId=null; setOpen(false); },
    projectProgress,
    setActiveStage:value => { state.activeStage=[1,2,3,4].includes(value)?value:3; persist(); },
    returnToPartTwo,
    goById:id => { const step = stepById.get(id); if (step) setCurrent(step.index); },
    next:nextStep,
    prev:() => current().index === 0 ? returnToPartTwo() : setCurrent(current().index - 1),
    play:playCurrent,
    replay:replayCurrent,
    seek:absolute => { audio.pause(); armedCueId = null; const target = clamp(Number(absolute),lesson.audio.segmentStart,lesson.audio.segmentEnd); audio.currentTime = target; projectNotesTo(target); render(false); },
    setRate,
    setSpotlight:value => { partOne.setSpotlight(value !== false); persist(); },
    reset:() => {
      audio.pause();
      const spotlightPreference = state.podcastSpotlight;
      state = blankState();
      state.podcastSpotlight = spotlightPreference;
      state.activeStage = 3;
      audio.currentTime = lesson.audio.segmentStart;
      render(true);
    }
  });

  applyTranscriptGeometry();
  syncTranscript(); syncGeneratedNotes(); syncPlayer();
  // All implemented stages stay freely selectable. Completion remains an
  // honest counter, not an access gate.
  for (const otherStage of $$('.curation-stage:not(.p3-curation-stage)')) {
    const button = $('.curation-stage-item[data-stage="podcast"]', otherStage);
    if (!button) continue;
    button.disabled = false;
    button.querySelector('.curation-stage-count').textContent = state.podcastStageComplete ? '已完成' : '可選擇';
    button.addEventListener('click', enter);
  }
  const requested = new URLSearchParams(location.search).get('curation');
  // Explicit Stage 1/2 deep links override restored Stage 3 state.
  if (requested === '3' || (!requested && state.activeStage === 3)) enter();

  function loadStageFourController() {
    if (document.querySelector('[data-curation-stage="4-controller"]')) return;
    const controller=document.createElement('script');
    controller.src='super-curation-stage4.js?v=2012b2p5v20';
    controller.dataset.curationStage='4-controller';
    document.head.append(controller);
  }
  function loadStageFourData() {
    if (window.EDMUND_2012_B2_STAGE4) { loadStageFourController(); return; }
    if (document.querySelector('[data-curation-stage="4-data"]')) return;
    const data=document.createElement('script');
    data.src='super-curation-stage4-data.js?v=2012b2p5v19';
    data.dataset.curationStage='4-data';
    data.addEventListener('load',loadStageFourController,{once:true});
    document.head.append(data);
  }
  if (window.EDMUND_2012_B2_STAGE4_ANALYSIS) loadStageFourData();
  else {
    const analysis=document.createElement('script');
    analysis.src='super-curation-stage4-analysis.js?v=2012b2p5v19';
    analysis.dataset.curationStage='4-analysis';
    analysis.addEventListener('load',loadStageFourData,{once:true});
    document.head.append(analysis);
  }
})();
