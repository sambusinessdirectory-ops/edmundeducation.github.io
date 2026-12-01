(() => {
  'use strict';

  const lesson = window.EDMUND_2020_B2_CURATION;
  const stage3 = window.EDMUND_2020_B2_STAGE3;
  if (!lesson || !stage3 || !lesson.steps?.length || !lesson.categories?.length || !stage3.podcastSteps?.length || !document.querySelector('#page-4 .email-window')) return;

  const STORAGE_SCHEMA = 6;
  const STAGE_IDS = ['instruction', 'categorize', 'podcast'];
  const steps = lesson.steps.map((step, index) => ({...step, index, total: lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const categories = lesson.categories.map((step, index) => ({...step, index, total: lesson.categories.length}));
  const categoryById = new Map(categories.map(step => [step.id, step]));
  const podcastSteps = stage3.podcastSteps.map((step, index) => ({...step, index, total: stage3.podcastSteps.length}));
  const podcastById = new Map(podcastSteps.map(step => [step.id, step]));
  const cueById = new Map(stage3.podcastCues.map(cue => [cue.id, cue]));
  const allStepIds = new Set([...stepById.keys(), ...categoryById.keys(), ...podcastById.keys()]);
  const marksByStep = new Map();
  const targetAudit = [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const canonical = value => String(value).normalize('NFKC')
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\u00a0/g, ' ');
  const query = new URLSearchParams(location.search);
  const localPreview = ['stage2', 'stage3'].includes(query.get('preview')) ? query.get('preview') : null;

  function blankState() {
    return {
      version: lesson.version,
      currentStepId: steps[0].id,
      completedIds: [],
      bookmarks: [],
      spotlight: true,
      open: false,
      stageComplete: false,
      currentStage: 'instruction',
      categoryStepId: categories[0].id,
      categoryCompletedIds: [],
      categorySelections: Object.fromEntries(categories.filter(step => !step.final && !step.authority).map(step => [step.id, {
        originalTasks: [...step.initialTasks],
        originalUncertain: step.initialUncertain === true,
        currentTasks: [...step.initialTasks],
        uncertain: step.initialUncertain === true,
        updated: 0
      }])),
      stage2Complete: false,
      podcastStepId: podcastSteps[0].id,
      podcastCompletedIds: [],
      heardCueIds: [],
      transcriptReviewIds: [],
      transcriptTranslation: false,
      generatedNotes: Object.fromEntries(stage3.listeningFields.map(field => [field.id, ''])),
      completedThrough: 0,
      stage3Complete: false,
      helpDrafts: {}
    };
  }

  function restore(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    const known = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
    next.completedIds = known(raw.completedIds);
    next.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => allStepIds.has(id)))];
    next.currentStepId = stepById.has(raw.currentStepId)
      ? raw.currentStepId
      : steps.find(step => !next.completedIds.includes(step.id))?.id || steps.at(-1).id;
    next.spotlight = raw.spotlight !== false;
    next.open = raw.open === true;
    next.stageComplete = raw.stageComplete === true && next.completedIds.includes(steps.at(-1).id);
    next.currentStage = STAGE_IDS.includes(raw.currentStage) ? raw.currentStage : 'instruction';
    if (categoryById.has(raw.categoryStepId)) next.categoryStepId = raw.categoryStepId;
    next.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
    const savedSelections = raw.categorySelections && typeof raw.categorySelections === 'object' && !Array.isArray(raw.categorySelections)
      ? raw.categorySelections
      : {};
    const validTasks = value => [...new Set((Array.isArray(value) ? value : []).filter(task => ['A', 'B', 'C'].includes(task)))];
    for (const step of categories.filter(item => !item.final && !item.authority)) {
      const saved = savedSelections[step.id];
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) continue;
      const originalTasks = validTasks(saved.originalTasks);
      const currentTasks = validTasks(saved.currentTasks);
      next.categorySelections[step.id] = {
        originalTasks: Array.isArray(saved.originalTasks) ? originalTasks : [...step.initialTasks],
        originalUncertain: saved.originalUncertain === true,
        currentTasks: Array.isArray(saved.currentTasks) ? currentTasks : [...step.initialTasks],
        uncertain: saved.uncertain === true,
        updated: Number.isFinite(Number(saved.updated)) ? Number(saved.updated) : 0
      };
    }
    next.stage2Complete = raw.stage2Complete === true && next.categoryCompletedIds.includes(categories.at(-1).id);
    if (podcastById.has(raw.podcastStepId)) next.podcastStepId = raw.podcastStepId;
    next.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastById.has(id)))];
    next.heardCueIds = [...new Set((Array.isArray(raw.heardCueIds) ? raw.heardCueIds : []).filter(id => cueById.has(id)))];
    next.transcriptReviewIds = [...new Set((Array.isArray(raw.transcriptReviewIds) ? raw.transcriptReviewIds : []).filter(id => podcastById.has(id)))];
    next.transcriptTranslation = raw.transcriptTranslation === true;
    const notes = raw.generatedNotes && typeof raw.generatedNotes === 'object' && !Array.isArray(raw.generatedNotes) ? raw.generatedNotes : {};
    for (const field of stage3.listeningFields) next.generatedNotes[field.id] = typeof notes[field.id] === 'string' ? notes[field.id].slice(0, 12000) : '';
    next.completedThrough = Math.max(0, Math.min(Number(raw.completedThrough) || 0, stage3.recording.duration));
    next.stage3Complete = raw.stage3Complete === true && next.podcastCompletedIds.includes(podcastSteps.at(-1).id);
    if (raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)) {
      next.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts)
        .filter(([id, value]) => allStepIds.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    return next;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
    if ([STORAGE_SCHEMA, 5, 4, 3, 2, 1].includes(stored?.schema)) {
      state = restore(stored.state);
      // Schema 5 removes the page-wide task-choice form. Older learner edits
      // must not continue to override the authored per-source classification.
      if (stored.schema < 5) state.categorySelections = blankState().categorySelections;
      if (stored.schema === 1 && state.stageComplete) state.currentStage = 'categorize';
      if (stored.schema === 3 && state.stageComplete) {
        const authorityId = '2020-category-boss-letter-authority';
        // v3 had no explicit authority-review step. Reopen Stage 2 at the
        // annotated boss letter and replay its sequence so the new first step
        // cannot be skipped by previously saved completion IDs.
        state.categoryCompletedIds = [];
        state.categoryStepId = authorityId;
        state.stage2Complete = false;
        state.currentStage = 'categorize';
      }
      if (stored.schema === 2 && state.stageComplete) {
        const parentId = '2020-category-listening-note-sheet';
        const authorityId = '2020-category-boss-letter-authority';
        const parentWasCompleted = state.categoryCompletedIds.includes(parentId);
        state.categoryCompletedIds = parentWasCompleted ? [parentId] : [];
        state.categoryStepId = authorityId;
        state.stage2Complete = false;
        if (stored.state?.stage2Complete === true) state.currentStage = 'categorize';
      }
    }
  } catch (error) {
    console.warn('2020 Super Curation state could not be restored.', error);
  }

  if (localPreview === 'stage2') {
    state.stageComplete = true;
    state.completedIds = steps.map(step => step.id);
    state.currentStage = 'categorize';
    state.categoryStepId = categoryById.has('2020-category-boss-letter-authority')
      ? '2020-category-boss-letter-authority'
      : categories[0].id;
    state.open = true;
  } else if (localPreview === 'stage3') {
    state.stageComplete = true;
    state.completedIds = steps.map(step => step.id);
    state.stage2Complete = true;
    state.categoryCompletedIds = categories.map(step => step.id);
    state.currentStage = 'podcast';
    state.podcastStepId = podcastSteps[0].id;
    state.open = true;
  }

  function persist(message = '進度已自動儲存在此瀏覽器') {
    const status = $('#curation-save-status');
    if (localPreview) {
      if (status) status.textContent = '預覽模式；不會覆寫已儲存進度';
      return true;
    }
    try {
      localStorage.setItem(lesson.storageKey, JSON.stringify({schema: STORAGE_SCHEMA, version: lesson.version, state}));
      if (status) status.textContent = message;
      return true;
    } catch (error) {
      if (status) status.textContent = '未能儲存；本次操作仍可繼續。';
      return false;
    }
  }

  function locateRange(root, phrase) {
    const text = root.textContent || '';
    let at = text.indexOf(phrase);
    if (at < 0) at = canonical(text).indexOf(canonical(phrase));
    if (at < 0) return null;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let offset = 0;
    let node;
    while ((node = walker.nextNode())) {
      nodes.push({node, start: offset, end: offset + node.length});
      offset += node.length;
    }
    const first = nodes.find(item => item.end > at);
    const last = nodes.find(item => item.end >= at + phrase.length);
    if (!first || !last) return null;
    const range = document.createRange();
    range.setStart(first.node, at - first.start);
    range.setEnd(last.node, at + phrase.length - last.start);
    return range;
  }

  function markPhrase(step, phrase, primary = false) {
    const root = $(step.selector);
    if (!root) {
      targetAudit.push({stepId: step.id, selector: step.selector, phrase, reason: 'selector-missing'});
      return null;
    }
    const existing = $$('.curation-mark', root).find(mark => canonical(mark.textContent) === canonical(phrase));
    if (existing) {
      existing.dataset.stepIds = [...new Set([...(existing.dataset.stepIds || '').split(',').filter(Boolean), step.id])].join(',');
      if (primary) step.target = existing;
      return existing;
    }
    const range = locateRange(root, phrase);
    if (!range) {
      targetAudit.push({stepId: step.id, selector: step.selector, phrase, reason: 'phrase-missing'});
      return null;
    }
    const mark = el('mark', `curation-mark curation-mark-${step.kind}`);
    mark.dataset.stepIds = step.id;
    if (step.point) mark.dataset.point = step.point;
    if (step.task) mark.dataset.task = step.task;
    mark.append(range.extractContents());
    range.insertNode(mark);
    if (primary) step.target = mark;
    return mark;
  }

  for (const step of steps) {
    const marks = [];
    const primary = markPhrase(step, step.phrase, true);
    if (primary) marks.push(primary);
    for (const phrase of step.secondaryPhrases || []) {
      const secondary = markPhrase(step, phrase, false);
      if (secondary) marks.push(secondary);
    }
    marksByStep.set(step.id, marks);
  }
  for (const step of categories) {
    step.target = $(step.selector);
    if (!step.target) targetAudit.push({stepId: step.id, selector: step.selector, reason: 'category-selector-missing'});
  }
  if (targetAudit.length) console.error('2020 Stage 1/2 target audit failed.', targetAudit);

  const taskParagraphs = {
    A: $('#page-4 .email-window .email-content .bilingual:nth-of-type(3) p[lang="en"]'),
    B: $('#page-4 .email-window .email-content .bilingual:nth-of-type(4) p[lang="en"]'),
    C: $('#page-4 .email-window .email-content .bilingual:nth-of-type(5) p[lang="en"]')
  };
  Object.entries(taskParagraphs).forEach(([task, paragraph]) => { if (paragraph) paragraph.dataset.curationTask = task; });

  const toolbar = $('.toolbar');
  const launch = el('button', 'curation-launch', '✦ Super Curation');
  launch.type = 'button';
  launch.setAttribute('aria-pressed', 'false');
  toolbar?.append(launch);

  const stage = el('nav', 'curation-stage');
  stage.hidden = true;
  stage.setAttribute('aria-label', 'Super Curation 五階段進度');
  stage.innerHTML = `
    <div class="curation-stage-line"></div><div class="curation-stage-fill"></div>
    <div class="curation-stage-items">
      ${lesson.stages.map((item, index) => `<button type="button" class="curation-stage-item${index === 0 ? ' active' : ''}" data-stage="${item.id}" aria-current="${index === 0 ? 'step' : 'false'}"><span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${item.label}</span><span class="curation-stage-count">${index === 0 ? `0/${steps.length}` : '可進入'}</span></button>`).join('')}
    </div>`;

  const dock = el('aside', 'curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2020 Super Curation 教學面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2020 B2 · SUPER CURATION · STAGE 1</span><button type="button" id="curation-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>先找身分、讀者、文類、內容要求、指定來源和限制。</span><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至步驟<select id="curation-step-jump" aria-label="跳至步驟"></select></label><label>書籤<select id="curation-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="curation-step-id"></span><span id="curation-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 1 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-stage-label">Stage 1 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 影片講稿</span><span class="color-B">B · 事故報告</span><span class="color-C">C · 回覆電郵</span><span class="color-hint">來源／提示</span><span class="color-noise">不取材</span></div>
    <div class="curation-content">
      <p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote"></blockquote>
      <p id="curation-translation" class="curation-translation"></p><p id="curation-type" class="curation-type"></p>
      <div id="curation-explanation"></div>
      <dl id="curation-document-meta" class="curation-document-meta" hidden></dl>
      <button type="button" id="curation-revision-toggle" class="curation-revision-toggle" aria-expanded="false" hidden>顯示日後核對方向</button>
      <div id="curation-revision" class="curation-revision" hidden></div>
      <div id="curation-points" class="curation-points" hidden></div>
    </div>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-save"><small id="curation-save-status" role="status">尚未儲存</small></div>`;

  const helpDialog = el('dialog', 'curation-help-dialog');
  helpDialog.innerHTML = `
    <form method="dialog" id="curation-help-form">
      <header><div><small>ASK A QUESTION · 提問</small><h2>需要更多協助</h2></div><button type="button" id="curation-help-close" aria-label="關閉提問表格">×</button></header>
      <p id="curation-help-context"></p><p id="curation-help-guidance"></p>
      <label for="curation-help-question">你的問題</label><textarea id="curation-help-question" rows="5" maxlength="4000" placeholder="例如：為甚麼這句只是來源提示，不是可用內容？"></textarea>
      <p id="curation-help-status" role="status">問題草稿只會儲存在此瀏覽器，不會自動傳送。</p>
      <div><button type="button" id="curation-help-cancel">取消</button><button type="submit">儲存問題草稿</button></div>
    </form>`;

  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'curation-route-arrow';
  routeArrow.setAttribute('aria-hidden', 'true');
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="curation-route-tip-2020" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-tip-2020)"/>';
  const routeCallout = el('div', 'curation-route-callout');
  routeCallout.hidden = true;
  routeCallout.setAttribute('aria-live', 'polite');

  const masks = Array.from({length: 4}, () => {
    const mask = el('div', 'curation-mask');
    mask.hidden = true;
    document.body.append(mask);
    return mask;
  });
  document.body.append(stage, dock, routeArrow, routeCallout, helpDialog);

  const audio = new Audio();
  let recordingObjectUrl = '';
  // Load the short lesson cut as a Blob. This keeps replay/seek dependable even
  // on local preview servers that do not implement HTTP byte ranges.
  audio.preload = 'auto';
  audio.setAttribute('aria-label', '2020 Part B Star Pod podcast recording');
  const audioBar = el('section', 'curation-player');
  audioBar.hidden = true;
  audioBar.setAttribute('aria-label', '浮動錄音控制');
  audioBar.innerHTML = `<strong class="curation-player-title">Star Pod Podcast</strong><button type="button" class="curation-player-play" aria-label="播放錄音">▶</button><button type="button" class="curation-player-replay" aria-label="重聽目前答案">↻ 重聽</button><button type="button" class="curation-player-pins-toggle" aria-pressed="false">顯示停頓點</button><button type="button" class="curation-player-retry" hidden>重試載入</button><div class="curation-player-timeline"><input class="curation-player-seek" type="range" min="0" max="${stage3.recording.duration}" step="0.01" value="0" aria-label="錄音進度"><div class="curation-player-pins" aria-hidden="true" hidden></div></div><output class="curation-player-time">0:00 / 7:43</output><label class="curation-player-speed">速度 <select aria-label="播放速度">${[.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3].map(rate => `<option value="${rate}"${rate===1?' selected':''}>${rate}×</option>`).join('')}</select></label><span class="curation-player-status" role="status"></span>`;
  const cuePins = $('.curation-player-pins', audioBar);
  stage3.podcastCues.forEach(cue => {
    const pin = el('span', 'curation-player-pin');
    pin.style.left = `${cue.endpoint / stage3.recording.duration * 100}%`;
    pin.title = `Cue ${cue.number} · ${cue.note}`;
    cuePins.append(pin);
  });
  fetch(stage3.recording.output)
    .then(response => {
      if (!response.ok) throw new Error(`Recording HTTP ${response.status}`);
      return response.blob();
    })
    .then(blob => {
      recordingObjectUrl = URL.createObjectURL(blob);
      audio.src = recordingObjectUrl;
      audio.load();
    })
    .catch(() => {
      audio.src = stage3.recording.output;
      audio.load();
    });

  const transcriptWindow = el('section', 'curation-transcript-window');
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label', '英中文錄音逐句稿');
  transcriptWindow.innerHTML = '<header class="curation-transcript-window-head"><strong>錄音稿 · 自由捲動</strong><button type="button" class="curation-transcript-translate" aria-pressed="false">中文對照</button><span>拖曳移動 · 四角調整大小</span></header><div class="curation-transcript-window-body" tabindex="0" aria-label="可自由捲動的英中文逐句稿"><p class="curation-transcript-legend"><strong>逐字取材：</strong><mark>色底＝抄入筆記</mark><span>紅線＝不抄</span>；講者名稱不劃線。</p></div>';
  const transcriptBody = $('.curation-transcript-window-body', transcriptWindow);

  function appendTranscriptEnglish(line, turn) {
    const lower = turn.text.toLocaleLowerCase();
    const ranges = (turn.highlightPhrases || []).map(phrase => {
      const start = lower.indexOf(phrase.toLocaleLowerCase());
      return {start,end:start + phrase.length,phrase};
    }).filter(range => range.start >= 0).sort((a,b) => a.start - b.start || b.end - a.end);
    let cursor = 0;
    for (const range of ranges) {
      if (range.start < cursor) continue;
      if (range.start > cursor) line.append(el('span', 'curation-pen-line curation-rejected-copy', turn.text.slice(cursor, range.start)));
      const evidenceKind = turn.task || 'listening';
      line.append(el('mark', `curation-transcript-evidence curation-transcript-evidence-${evidenceKind}`, turn.text.slice(range.start, range.end)));
      cursor = range.end;
    }
    if (cursor < turn.text.length) line.append(el('span', 'curation-pen-line curation-rejected-copy', turn.text.slice(cursor)));
  }

  for (const field of stage3.listeningFields) {
    const section = el('section', 'curation-transcript-window-page');
    section.dataset.field = field.id;
    const heading = el('h3', field.task ? `curation-transcript-section-task task-${field.task}` : 'curation-transcript-section-unused');
    heading.append(document.createTextNode(field.label));
    heading.append(el('span', field.task ? `curation-section-task-patch task-${field.task}` : 'curation-section-noise-patch', field.task ? `Task ${field.task}` : '只完成筆記表'));
    section.append(heading);
    for (const turn of stage3.transcriptTurns.filter(item => item.sourceIndex >= field.from && item.sourceIndex <= field.to)) {
      const row = el('div', `speech curation-transcript-turn curation-transcript-${turn.kind}`);
      row.id = turn.id;
      row.dataset.start = String(turn.start);
      row.dataset.end = String(turn.end);
      row.dataset.kind = turn.kind;
      if (turn.task) row.dataset.task = turn.task;
      const speaker = el('strong', 'speaker', `${turn.speaker}:`);
      const line = el('p'); line.lang = 'en'; appendTranscriptEnglish(line, turn);
      if (line.querySelector('.curation-rejected-copy')) row.classList.add('curation-transcript-has-rejection');
      const translation = el('p', 'translation', turn.zh); translation.lang = 'zh-Hant';
      const content = el('div', 'curation-transcript-content');
      content.append(line, translation);
      if (turn.task && turn.highlightPhrases.length) content.append(el('span', `curation-transcript-task-patch task-${turn.task}`, `Task ${turn.task}`));
      row.append(speaker, content);
      section.append(row);
    }
    transcriptBody.append(section);
  }
  for (const corner of ['nw','ne','sw','se']) {
    const handle = el('span', `curation-resize-handle curation-resize-${corner}`);
    handle.dataset.resize = corner;
    transcriptWindow.append(handle);
  }
  document.body.append(audioBar, transcriptWindow);

  const transcriptTargets = new Map(stage3.transcriptTurns.map(turn => [turn.id, document.getElementById(turn.id)]));
  const cueForTranscript = new Map(stage3.podcastCues.map(cue => [cue.transcriptTarget, cue]));
  for (const step of podcastSteps) {
    step.cue = step.cueId ? cueById.get(step.cueId) : null;
    step.target = typeof step.target === 'string' ? $(step.target) : step.target;
    if (step.type === 'review') {
      const cue = stage3.podcastCues.find(item => item.field === step.field);
      step.transcriptTarget = cue ? transcriptTargets.get(cue.transcriptTarget) : null;
      step.target = step.transcriptTarget || step.target;
    } else if (step.cue) step.transcriptTarget = transcriptTargets.get(step.cue.transcriptTarget);
    if (!step.target) targetAudit.push({stepId:step.id, reason:'podcast-target-missing'});
  }

  for (const field of stage3.listeningFields) {
    const textarea = $(field.selector);
    if (!textarea) continue;
    textarea.dataset.curationField = field.id;
    textarea.classList.add('curation-listening-field');
    const heading = textarea.previousElementSibling?.matches('.translation') ? textarea.previousElementSibling.previousElementSibling : null;
    if (heading) {
      heading.dataset.curationField = field.id;
      heading.classList.add('curation-listening-heading', field.task ? `curation-listening-heading-${field.task}` : 'curation-listening-heading-unused');
      heading.append(el('span', field.task ? `curation-section-task-patch task-${field.task}` : 'curation-section-noise-patch', field.task ? `Task ${field.task}` : '只完成筆記表'));
    }
    const output = el('div', 'curation-generated-note');
    output.dataset.field = field.id;
    output.hidden = true;
    output.setAttribute('role', 'status');
    output.setAttribute('aria-live', 'polite');
    textarea.insertAdjacentElement('afterend', output);
  }

  const translationButton = $('.curation-transcript-translate', transcriptWindow);
  function syncTranscriptTranslation() {
    transcriptWindow.classList.toggle('show-translation', state.transcriptTranslation);
    translationButton.setAttribute('aria-pressed', String(state.transcriptTranslation));
    translationButton.textContent = state.transcriptTranslation ? '隱藏中文' : '中文對照';
  }
  translationButton.addEventListener('click', () => {
    state.transcriptTranslation = !state.transcriptTranslation;
    syncTranscriptTranslation();
    persist(state.transcriptTranslation ? '已顯示繁體中文逐句對照' : '已隱藏繁體中文逐句對照');
  });

  let transcriptPointer = null;
  const fitTranscriptWindow = () => {
    if (transcriptWindow.hidden || !transcriptWindow.dataset.moved) return;
    const rect = transcriptWindow.getBoundingClientRect();
    transcriptWindow.style.left = `${Math.max(4, Math.min(rect.left, innerWidth - rect.width - 4))}px`;
    transcriptWindow.style.top = `${Math.max(4, Math.min(rect.top, innerHeight - rect.height - 4))}px`;
  };
  transcriptWindow.addEventListener('pointerdown', event => {
    const corner = event.target.dataset.resize;
    const head = event.target.closest('.curation-transcript-window-head');
    if (!corner && (!head || event.target.closest('button'))) return;
    event.preventDefault();
    const rect = transcriptWindow.getBoundingClientRect();
    transcriptPointer = {corner,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};
    transcriptWindow.dataset.moved = '1';
    transcriptWindow.setPointerCapture(event.pointerId);
  });
  transcriptWindow.addEventListener('pointermove', event => {
    if (!transcriptPointer) return;
    const dx = event.clientX - transcriptPointer.x;
    const dy = event.clientY - transcriptPointer.y;
    let {left,top,width,height} = transcriptPointer;
    if (!transcriptPointer.corner) { left += dx; top += dy; }
    else {
      if (transcriptPointer.corner.includes('e')) width += dx;
      if (transcriptPointer.corner.includes('s')) height += dy;
      if (transcriptPointer.corner.includes('w')) { width -= dx; left += dx; }
      if (transcriptPointer.corner.includes('n')) { height -= dy; top += dy; }
      width = Math.max(300, Math.min(width, innerWidth - 8));
      height = Math.max(180, Math.min(height, innerHeight - 8));
    }
    left = Math.max(4, Math.min(left, innerWidth - width - 4));
    top = Math.max(4, Math.min(top, innerHeight - height - 4));
    Object.assign(transcriptWindow.style, {left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`,right:'auto'});
    positionAudioPanels();
  });
  const endTranscriptPointer = () => { transcriptPointer = null; };
  transcriptWindow.addEventListener('pointerup', endTranscriptPointer);
  transcriptWindow.addEventListener('lostpointercapture', endTranscriptPointer);

  let revisionOpen = false;
  let cumulativeProjection = 0;
  const current = () => state.currentStage === 'podcast'
    ? podcastById.get(state.podcastStepId) || podcastSteps[0]
    : state.currentStage === 'categorize'
      ? categoryById.get(state.categoryStepId) || categories[0]
      : stepById.get(state.currentStepId) || steps[0];
  const currentSequence = () => state.currentStage === 'podcast' ? podcastSteps : state.currentStage === 'categorize' ? categories : steps;
  const currentCompleted = () => state.currentStage === 'podcast' ? state.podcastCompletedIds : state.currentStage === 'categorize' ? state.categoryCompletedIds : state.completedIds;
  const typeLabel = step => state.currentStage === 'podcast'
    ? (step.type === 'cue' ? `聆聽 Cue ${step.cue?.number || ''}${step.cue?.task ? ` · Task ${step.cue.task}` : ' · 只完成筆記表'}` : step.type === 'review' ? '英中逐句稿核對' : step.type === 'complete' ? 'Stage 3 · 完成檢查' : 'Stage 3 · 聆聽導引')
    : state.currentStage === 'categorize'
    ? (step.final ? 'Stage 2 · 完成檢查' : step.authority ? 'Stage 2 · 工作指示標註總覽' : step.excluded ? '資料分類 · 不屬 Task A／B／C' : step.noteSubheading ? 'Podcast 子標題 · 暫定任務路線' : '資料分類 · 暫定來源規劃')
    : step.final ? 'Stage 1 · 完成檢查' : step.type === 1 ? 'Task A · 任務要求' : step.type === 2 ? 'Task B · 任務要求' : step.type === 3 ? 'Task C · 任務要求' : step.type === 4 ? '重要語氣／資格' : step.type === 6 ? '不寫入答案' : '來源／格式提示';

  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtTime = value => {
    const seconds = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  };
  const cueStepFor = cueId => podcastSteps.find(step => step.cueId === cueId);
  let armedCue = null;
  let cueMonitor = 0;
  let transcriptAutoTarget = null;
  let typingCue = null;
  let typingCount = 0;
  let typingFrame = 0;
  let audioPositionRestored = false;

  function positionAudioPanels() {
    if (audioBar.hidden) return;
    const stageRect = stage.getBoundingClientRect();
    const left = innerWidth < 1100 ? 8 : Math.max(8, dock.getBoundingClientRect().right + 12);
    const right = innerWidth < 1100 ? 8 : Math.max(8, innerWidth - transcriptWindow.getBoundingClientRect().left + 12);
    Object.assign(audioBar.style, {top:`${Math.ceil(stageRect.bottom + 8)}px`,left:`${left}px`,right:`${right}px`});
    if (!transcriptWindow.dataset.moved) transcriptWindow.style.top = `${Math.min(innerHeight - 220, Math.ceil(stageRect.bottom + audioBar.getBoundingClientRect().height + 18))}px`;
  }

  function rebuildGeneratedNoteState() {
    for (const field of stage3.listeningFields) {
      state.generatedNotes[field.id] = stage3.podcastCues
        .filter(cue => cue.field === field.id && state.heardCueIds.includes(cue.id))
        .map(cue => cue.note)
        .join('\n');
    }
  }

  function projectionLevel() {
    const currentLevel = state.currentStage === 'podcast' ? 2 : state.currentStage === 'categorize' ? 1 : 0;
    return Math.max(cumulativeProjection, currentLevel);
  }

  function visibleCueIds() {
    return new Set(projectionLevel() >= 3 ? stage3.podcastCues.map(cue => cue.id) : state.heardCueIds);
  }

  function syncGeneratedNotes() {
    const visible = visibleCueIds();
    for (const field of stage3.listeningFields) {
      const output = $(`.curation-generated-note[data-field="${field.id}"]`);
      if (!output) continue;
      const cues = stage3.podcastCues.filter(cue => cue.field === field.id && visible.has(cue.id));
      output.hidden = !cues.length;
      output.replaceChildren();
      if (!cues.length) continue;
      output.append(el('strong', '', `系統生成筆記 · ${cues.length}`));
      const list = document.createElement('ul');
      for (const cue of cues) {
        const text = typingCue?.id === cue.id ? cue.note.slice(0, typingCount) : cue.note;
        const item = el('li', typingCue?.id === cue.id ? 'is-typing' : '', text);
        if (typingCue?.id === cue.id) item.setAttribute('aria-label', cue.note);
        list.append(item);
      }
      output.append(list);
    }
  }

  function finishTyping() {
    cancelAnimationFrame(typingFrame);
    typingFrame = 0;
    typingCue = null;
    typingCount = 0;
    syncGeneratedNotes();
    render(false);
    persist('筆記已完成並保存一次。');
  }

  function startTyping(cue) {
    cancelAnimationFrame(typingFrame);
    typingCue = cue;
    typingCount = reducedMotion() ? cue.note.length : 0;
    if (typingCount >= cue.note.length) { finishTyping(); return; }
    const started = performance.now();
    const tick = now => {
      typingCount = Math.min(cue.note.length, Math.max(1, Math.floor((now - started) / 18)));
      syncGeneratedNotes();
      if (typingCount >= cue.note.length) finishTyping();
      else typingFrame = requestAnimationFrame(tick);
    };
    syncGeneratedNotes();
    typingFrame = requestAnimationFrame(tick);
  }

  function syncTranscript() {
    const visible = visibleCueIds();
    let active = null;
    for (const turn of stage3.transcriptTurns) {
      const row = transcriptTargets.get(turn.id);
      if (!row) continue;
      const answerCue = cueForTranscript.get(turn.id);
      const endpointReached = projectionLevel() >= 3 || turn.end <= state.completedThrough + .08;
      const heardAnswer = !!answerCue && visible.has(answerCue.id);
      const usefulReached = endpointReached && turn.highlightPhrases.length > 0;
      row.classList.toggle('is-revealed', endpointReached);
      row.classList.toggle('is-heard-answer', usefulReached);
      row.classList.toggle('is-future-answer', turn.kind !== 'strike' && !usefulReached);
      row.classList.toggle('is-task-A', usefulReached && turn.kind === 'A');
      row.classList.toggle('is-task-C', usefulReached && turn.kind === 'C');
      row.classList.toggle('is-listening-only', usefulReached && turn.kind === 'listening');
      row.classList.toggle('is-cue-endpoint', heardAnswer);
      row.dataset.reached = String(endpointReached);
      const isActive = state.currentStage === 'podcast' && audio.currentTime >= turn.start && audio.currentTime < turn.end + .08;
      row.classList.toggle('is-active', isActive);
      if (isActive) active = row;
    }
    for (const field of stage3.listeningFields) {
      const fieldReached = stage3.podcastCues.some(cue => cue.field === field.id && visible.has(cue.id));
      $(`.curation-listening-heading[data-curation-field="${field.id}"]`)?.classList.toggle('is-revealed', fieldReached);
      $(`.curation-transcript-window-page[data-field="${field.id}"]`)?.classList.toggle('is-revealed', fieldReached);
    }
    if (transcriptAutoTarget) {
      transcriptBody.scrollTo({top:Math.max(0, transcriptAutoTarget.offsetTop - 54),behavior:reducedMotion() ? 'auto' : 'smooth'});
      transcriptAutoTarget = null;
    }
    return active;
  }

  function syncPlayer() {
    $('.curation-player-play', audioBar).textContent = audio.paused ? '▶' : '❚❚';
    $('.curation-player-play', audioBar).setAttribute('aria-label', audio.paused ? '播放錄音' : '暫停錄音');
    const seek = $('.curation-player-seek', audioBar);
    seek.max = String(audio.duration || stage3.recording.duration);
    seek.value = String(Math.min(audio.currentTime, Number(seek.max)));
    $('.curation-player-time', audioBar).textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration || stage3.recording.duration)}`;
    const visible = visibleCueIds();
    $$('.curation-player-pin', cuePins).forEach((pin, index) => pin.classList.toggle('is-heard', visible.has(stage3.podcastCues[index].id)));
    syncTranscript();
  }

  function restoreInitialAudioPosition() {
    if (audioPositionRestored || audio.readyState < 1) return;
    audioPositionRestored = true;
    const duration = Number.isFinite(audio.duration) ? audio.duration : stage3.recording.duration;
    const savedPosition = Math.max(0, Math.min(state.completedThrough, duration));
    if (savedPosition > .08) audio.currentTime = savedPosition;
  }

  function completeCue(cue) {
    audio.pause();
    armedCue = null;
    state.completedThrough = Math.max(state.completedThrough, cue.endpoint);
    if (!state.heardCueIds.includes(cue.id)) state.heardCueIds.push(cue.id);
    const cueStep = cueStepFor(cue.id);
    if (cueStep) {
      state.currentStage = 'podcast';
      state.podcastStepId = cueStep.id;
      if (!state.podcastCompletedIds.includes(cueStep.id)) state.podcastCompletedIds.push(cueStep.id);
    }
    rebuildGeneratedNoteState();
    transcriptAutoTarget = transcriptTargets.get(cue.transcriptTarget);
    persist(`Cue ${cue.number} 已聽到 · ${fmtTime(cue.endpoint)} 自動暫停`);
    render(false);
    $('.curation-player-status', audioBar).textContent = `Cue ${cue.number} 已自動暫停`;
    $(stage3.listeningFields.find(field => field.id === cue.field)?.selector)?.focus({preventScroll:true});
    startTyping(cue);
  }

  function monitorCue() {
    cancelAnimationFrame(cueMonitor);
    if (!audio.paused) state.completedThrough = Math.max(state.completedThrough, audio.currentTime);
    if (!audio.paused && armedCue && audio.currentTime >= armedCue.endpoint) completeCue(armedCue);
    if (!audio.paused) cueMonitor = requestAnimationFrame(monitorCue);
  }

  function chooseNormalCue() {
    return stage3.podcastCues.find(cue => cue.endpoint > audio.currentTime + .08) || null;
  }

  function playNormal() {
    armedCue = chooseNormalCue();
    $('.curation-player-status', audioBar).textContent = armedCue ? `下一停頓：Cue ${armedCue.number}` : '播放至結尾';
    audio.play().then(monitorCue).catch(() => {
      $('.curation-player-retry', audioBar).hidden = false;
      $('.curation-player-status', audioBar).textContent = '錄音未能播放；可重試，逐句稿仍可查閱。';
      persist('錄音未能播放；系統沒有標記任何內容為已聽。');
    });
  }

  function replayCurrentCue() {
    const cue = current()?.cue;
    if (!cue) { persist('請先跳至一個 Cue 步驟再使用重聽。'); return; }
    audio.pause();
    const beginReplay = () => {
      audio.currentTime = cue.replayStart;
      armedCue = cue;
      transcriptAutoTarget = transcriptTargets.get(cue.transcriptTarget);
      syncPlayer();
      audio.play().then(monitorCue).catch(() => persist('錄音未能重聽；系統沒有更改已聽狀態。'));
    };
    if (audio.readyState >= 1 && Number.isFinite(audio.duration)) beginReplay();
    else {
      $('.curation-player-status', audioBar).textContent = '正在準備重聽片段…';
      audio.addEventListener('loadedmetadata', beginReplay, {once:true});
      audio.load();
    }
  }

  function projectManualSeek(time, previousTime) {
    armedCue = null;
    cancelAnimationFrame(typingFrame);
    typingFrame = 0;
    typingCue = null;
    typingCount = 0;
    const rewound = time < previousTime - .06;
    const advanced = time > previousTime + .06;
    const reachedCues = stage3.podcastCues.filter(cue => cue.endpoint <= time + .06);
    const reachedCueIds = new Set(reachedCues.map(cue => cue.id));
    const reachedStepIds = reachedCues.map(cue => cueStepFor(cue.id)?.id).filter(Boolean);
    state.heardCueIds = reachedCues.map(cue => cue.id);
    state.podcastCompletedIds = state.podcastCompletedIds.filter(id => {
      const step = podcastById.get(id);
      if (step?.cueId) return reachedCueIds.has(step.cueId);
      return !(rewound && step?.type.match(/review|verification|complete/));
    });
    for (const id of reachedStepIds) if (!state.podcastCompletedIds.includes(id)) state.podcastCompletedIds.push(id);
    if (rewound) {
      state.transcriptReviewIds = [];
      state.stage3Complete = false;
    }
    state.completedThrough = time;
    rebuildGeneratedNoteState();
    const nextCue = stage3.podcastCues.find(cue => cue.endpoint > time + .06);
    const timelineStep = cueStepFor(nextCue?.id || reachedCues.at(-1)?.id);
    if (timelineStep) state.podcastStepId = timelineStep.id;
    const seekMessage = rewound
      ? `已倒退至 ${fmtTime(time)}；此位置之後的系統筆記及逐句稿標記已收起。播放會由這個位置繼續。`
      : advanced
        ? `已快轉至 ${fmtTime(time)}；已同步顯示此位置前的 ${reachedCues.length} 個 Cue、系統筆記及逐句稿標記。播放會由這個位置繼續。`
        : `已移至 ${fmtTime(time)}；筆記及逐句稿已與這個位置同步。`;
    persist(seekMessage);
    syncGeneratedNotes();
    syncPlayer();
    render(false);
    $('.curation-player-status', audioBar).textContent = seekMessage;
  }

  function syncAudioPanels() {
    const visible = state.open && state.currentStage === 'podcast';
    audioBar.hidden = !visible;
    transcriptWindow.hidden = !visible;
    document.body.classList.toggle('curation-podcast-active', visible);
    if (visible) {
      syncTranscriptTranslation();
      positionAudioPanels();
      syncPlayer();
      syncGeneratedNotes();
    } else audio.pause();
  }

  function setTarget(step) {
    $$('.curation-target').forEach(node => {
      node.classList.remove('curation-target');
      node.removeAttribute('data-curation-current');
    });
    if (!step.target?.isConnected) return;
    step.target.classList.add('curation-target');
    step.target.dataset.curationCurrent = state.currentStage === 'podcast' ? (step.cue?.task || 'listening') : state.currentStage === 'categorize' ? 'category' : step.task || (step.type ? `type-${step.type}` : 'hint');
  }

  function syncReveal(step) {
    $$('.curation-mark').forEach(mark => mark.classList.remove('is-revealed'));
    if (projectionLevel() >= 1) {
      // Later stages retain the complete Stage 1 teaching layer across every
      // source page without fabricating Stage 1 completion state.
      $$('.curation-mark').forEach(mark => mark.classList.add('is-revealed'));
      Object.values(taskParagraphs).forEach(paragraph => paragraph?.classList.toggle(
        'curation-task-revealed',
        !!$('.curation-mark.is-revealed', paragraph)
      ));
      return;
    }
    for (const item of steps.slice(0, step.index + 1)) {
      for (const mark of marksByStep.get(item.id) || []) mark.classList.add('is-revealed');
    }
    for (const [task, paragraph] of Object.entries(taskParagraphs)) {
      if (!paragraph) continue;
      const firstIndex = steps.findIndex(item => item.task === task && item.page === 4);
      paragraph.classList.toggle('curation-task-revealed', firstIndex >= 0 && step.index >= firstIndex);
    }
  }

  function selectionFor(step) {
    return state.categorySelections[step.id] || {
      originalTasks: [...(step.initialTasks || [])], originalUncertain: step.initialUncertain === true,
      currentTasks: [...(step.initialTasks || [])], uncertain: step.initialUncertain === true, updated: 0
    };
  }

  function syncCategoryStamps(step) {
    $$('.curation-category-stamps').forEach(node => node.remove());
    const fullProjection = projectionLevel() >= 2;
    if (state.currentStage !== 'categorize' && !fullProjection) return;
    const limit = fullProjection ? categories.length - 2 : step.final ? categories.length - 2 : step.index;
    for (const item of categories.slice(0, limit + 1).filter(entry => !entry.final && !entry.authority && entry.target?.isConnected)) {
      const selection = selectionFor(item);
      const holder = el('span', 'curation-category-stamps');
      holder.dataset.categoryId = item.id;
      holder.classList.toggle('is-subheading', item.noteSubheading === true);
      holder.setAttribute('role', 'button');
      holder.tabIndex = 0;
      holder.classList.toggle('is-cumulative', fullProjection);
      holder.setAttribute('aria-label', item.excluded
        ? `${item.title}：不屬 Task A、B 或 C`
        : `暫定分類：${selection.currentTasks.length ? selection.currentTasks.map(task => `Task ${task}`).join('、') : '未分類'}${selection.uncertain ? '，尚待確認' : ''}`);
      for (const task of selection.currentTasks) holder.append(el('span', `curation-category-stamp task-${task}`, task));
      if (selection.uncertain) holder.append(el('span', 'curation-category-stamp is-uncertain', '?'));
      if (item.excluded) holder.append(el('span', 'curation-category-stamp is-excluded', '不取材'));
      else if (!selection.currentTasks.length && !selection.uncertain) holder.append(el('span', 'curation-category-stamp is-empty', '—'));
      if (!fullProjection && item.id === step.id) holder.classList.add('is-current');
      item.target.insertAdjacentElement('afterend', holder);
    }
  }

  function projectThroughStage(level) {
    cumulativeProjection = Math.max(0, Math.min(3, Number(level) || 0));
    const step = current();
    syncReveal(step);
    syncCategoryStamps(step);
    syncGeneratedNotes();
    syncTranscript();
    document.body.dataset.curationProjection = String(projectionLevel());
    return projectionLevel();
  }

  function hideSpotlight() {
    for (const mask of masks) mask.hidden = true;
  }

  function spotlight() {
    const step = current();
    const target = step.target;
    if (!state.open || !state.spotlight || !target?.isConnected) {
      hideSpotlight();
      return;
    }
    const rect = target.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) {
      hideSpotlight();
      return;
    }
    const pad = 9;
    const top = Math.max(0, rect.top - pad);
    const left = Math.max(0, rect.left - pad);
    const right = Math.min(innerWidth, rect.right + pad);
    const bottom = Math.min(innerHeight, rect.bottom + pad);
    const boxes = [
      [0, 0, innerWidth, top],
      [0, top, left, Math.max(0, bottom - top)],
      [right, top, Math.max(0, innerWidth - right), Math.max(0, bottom - top)],
      [0, bottom, innerWidth, Math.max(0, innerHeight - bottom)]
    ];
    masks.forEach((mask, index) => {
      const [x, y, width, height] = boxes[index];
      Object.assign(mask.style, {left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px`});
      mask.hidden = width <= 0 || height <= 0;
    });
  }

  function route(step) {
    if (!step.sourceJump || !step.target?.isConnected || !state.open) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const target = step.target.getBoundingClientRect();
    const dockRect = dock.getBoundingClientRect();
    const startX = dockRect.right - 5;
    const startY = Math.min(innerHeight - 30, Math.max(30, dockRect.top + 118));
    const endX = Math.max(15, target.left - 10);
    const endY = Math.min(innerHeight - 20, Math.max(20, target.top + target.height / 2));
    routeArrow.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    routeArrow.querySelector('.curation-route-path').setAttribute('d', `M ${startX} ${startY} C ${startX + 70} ${startY}, ${endX - 70} ${endY}, ${endX} ${endY}`);
    routeArrow.removeAttribute('hidden');
    routeArrow.classList.remove('is-drawing');
    requestAnimationFrame(() => routeArrow.classList.add('is-drawing'));
    routeCallout.replaceChildren(el('strong', '', `${step.sourcePage}`), el('span', '', step.routeLabel || step.title));
    routeCallout.style.left = `${Math.max(startX + 18, Math.min(innerWidth - 260, endX - 5))}px`;
    routeCallout.style.top = `${Math.max(166, Math.min(innerHeight - 75, endY - 55))}px`;
    routeCallout.hidden = false;
  }

  function focusSource(step) {
    if (!step.target?.isConnected) return;
    if (state.currentStage === 'podcast' && step.transcriptTarget) {
      transcriptBody.scrollTo({top:Math.max(0, step.transcriptTarget.offsetTop - 54),behavior:reducedMotion() ? 'auto' : 'smooth'});
      spotlight();
      return;
    }
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    step.target.scrollIntoView({block: 'center', inline: 'nearest', behavior});
    requestAnimationFrame(() => requestAnimationFrame(() => { spotlight(); route(step); }));
  }

  function maxUnlockedIndex() {
    const sequence = currentSequence();
    const map = state.currentStage === 'podcast' ? podcastById : state.currentStage === 'categorize' ? categoryById : stepById;
    return Math.min(sequence.length - 1, Math.max(-1, ...currentCompleted().map(id => map.get(id)?.index ?? -1)) + 1);
  }

  function render(focus = false) {
    const step = current();
    const isCategory = state.currentStage === 'categorize';
    const isPodcast = state.currentStage === 'podcast';
    const sequence = currentSequence();
    const completedIds = currentCompleted();
    syncReveal(step);
    syncCategoryStamps(step);
    setTarget(step);
    stage.classList.toggle('is-complete', state.stage3Complete);
    const completed = completedIds.length;
    $('.curation-stage-fill', stage).style.width = state.stage3Complete ? '60%' : state.stage2Complete ? '40%' : state.stageComplete ? '20%' : '0%';
    const completion = {instruction: state.stageComplete, categorize: state.stage2Complete, podcast: state.stage3Complete};
    $$('.curation-stage-item', stage).forEach((item, index) => {
      const id = item.dataset.stage;
      const active = id === state.currentStage;
      const done = completion[id] === true;
      item.classList.toggle('active', active);
      item.classList.toggle('done', done);
      item.disabled = false;
      if (active) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
      const dot = $('.curation-stage-dot', item);
      dot.textContent = done ? '✓' : String(index + 1);
      const count = $('.curation-stage-count', item);
      if (id === 'instruction') count.textContent = active ? `${state.completedIds.length}/${steps.length}` : done ? '完成' : '';
      else if (id === 'categorize') count.textContent = active ? `${state.categoryCompletedIds.length}/${categories.length}` : done ? '完成' : '可進入';
      else if (id === 'podcast') count.textContent = active ? `${state.podcastCompletedIds.length}/${podcastSteps.length}` : done ? '完成' : '可進入';
      else count.textContent = '可進入';
    });

    dock.dataset.stage = state.currentStage;
    $('.curation-kicker').textContent = `2020 B2 · SUPER CURATION · STAGE ${isPodcast ? '3' : isCategory ? '2' : '1'}`;
    $('.curation-header span').textContent = isPodcast
      ? '實際播放到答案點才自動暫停、標註逐句稿並生成對應筆記。'
      : isCategory
      ? '先按指示、標題、文類、作者、讀者和日期作暫定分類；逐句證據稍後才核實。'
      : '先找身分、讀者、文類、內容要求、指定來源和限制。';
    $('#curation-stage-label').textContent = `Stage ${isPodcast ? '3' : isCategory ? '2' : '1'} / 5`;

    $('#curation-step-id').textContent = `STEP ID · ${step.id}`;
    $('#curation-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-step-count').textContent = `步驟 ${step.index + 1} / ${sequence.length} · 完成 ${completed} / ${sequence.length}`;
    $('#curation-progress').max = sequence.length;
    $('#curation-progress').value = completed;
    $('#curation-progress').setAttribute('aria-label', `Stage ${isPodcast ? '3' : isCategory ? '2' : '1'} 完成進度`);
    $('#curation-source').textContent = isPodcast
      ? (step.type === 'complete' ? 'STAGE 3 · COMPLETION' : step.type === 'review' ? '2020 STAR POD PODCAST · TRANSCRIPT REVIEW' : '2020 DATA FILE P.3 · STAR POD PODCAST')
      : step.final ? `STAGE ${isCategory ? '2' : '1'} · COMPLETION` : `${step.sourcePage}${step.task ? ` · Task ${step.task}` : ''}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = isPodcast ? (step.cue?.quote || '') : isCategory ? step.sourceReference : step.quote || step.phrase;
    $('#curation-quote').hidden = isPodcast ? !step.cue : isCategory && step.final;
    $('#curation-translation').textContent = isCategory || isPodcast ? '' : step.translation || '';
    $('#curation-translation').hidden = isCategory || isPodcast || !step.translation;
    const type = $('#curation-type');
    type.textContent = typeLabel(step);
    type.className = `curation-type ${isCategory ? step.excluded ? 'curation-type-excluded' : 'curation-type-category' : `curation-type-${step.type || 5}`}`;
    const explanation = $('#curation-explanation');
    const podcastExplanation = step.cue
      ? `Cue ${step.cue.number} · ${fmtTime(step.cue.replayStart)} → ${fmtTime(step.cue.endpoint)} · ${step.cue.speaker}`
      : step.type === 'review'
        ? '逐句核對這個欄目的已聽內容。未實際播放到的答案不會因快轉而解鎖。'
        : step.explanation;
    explanation.replaceChildren(el('p', step.final || step.type === 'complete' ? 'curation-caution' : 'curation-process', isPodcast ? podcastExplanation : isCategory ? step.initialExplanation : step.explanation));
    if (isPodcast && step.cue) {
      explanation.append(el('p', '', step.cue.explanation));
      explanation.append(el('p', step.cue.rejectedAlternatives.length ? 'curation-caution' : '', step.cue.rejectedAlternatives.length
        ? `已淘汰／被精確資料取代：${step.cue.rejectedAlternatives.join('；')}`
        : '這一點沒有被後文推翻。'));
      explanation.append(el('p', '', `時間信心：${step.cue.confidence}；重聽由 ${fmtTime(step.cue.replayStart)} 開始。`));
    }
    if (isCategory && !step.final) explanation.append(el('p', 'curation-category-principle', step.authority
      ? '這封指示信控制 Stage 2 的分類路線；它不是另一份寫作證據，也不會被重新分類。'
      : step.excluded
        ? '筆記表需要完成 ≠ 三項寫作可以取材；此子標題仍要聽懂，但不屬 Task A、B 或 C。'
        : '文件相關 ≠ 每句可用；本步只建立可修訂的來源假設。'));

    const meta = $('#curation-document-meta');
    meta.replaceChildren();
    meta.hidden = !isCategory || step.final || isPodcast;
    if (isCategory && !step.final) {
      for (const [label, value] of [['文類', step.documentType], ['寫作者／說話者', step.writer], ['預期讀者', step.intendedReader], ['日期／時間', step.date]]) {
        meta.append(el('dt', '', label), el('dd', '', value));
      }
    }

    const revisionToggle = $('#curation-revision-toggle');
    const revision = $('#curation-revision');
    revisionToggle.hidden = !isCategory || step.final || step.authority || isPodcast;
    revisionToggle.setAttribute('aria-expanded', String(revisionOpen));
    revisionToggle.textContent = revisionOpen ? '收起日後核對方向' : '顯示日後核對方向';
    revision.hidden = !revisionOpen || !isCategory || step.final || step.authority;
    revision.replaceChildren();
    if (isCategory && !step.final && !step.authority) {
      revision.append(el('strong', '', '稍後如何修訂'));
      revision.append(el('p', '', step.verificationReminder));
      revision.append(el('p', 'curation-risk', `誤分風險：${step.risk}`));
      revision.append(el('p', '', `可能的讀後分類：${step.possibleFinalTasks.length ? step.possibleFinalTasks.map(task => `Task ${task}`).join(' + ') : '暫不分類'}。`));
    }
    const points = $('#curation-points');
    points.replaceChildren();
    if (!isCategory && !isPodcast && step.points?.length) {
      points.hidden = false;
      points.append(el('strong', '', '本步要求'));
      const list = document.createElement('ol');
      step.points.forEach(point => list.append(el('li', '', point)));
      points.append(list);
    } else points.hidden = true;

    const bookmarked = state.bookmarks.includes(step.id);
    $('#curation-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#curation-prev').disabled = step.index === 0;
    const stage3Ready = state.heardCueIds.length === stage3.podcastCues.length && state.transcriptReviewIds.length === stage3.listeningFields.length;
    $('#curation-next').disabled = isPodcast
      ? !!typingCue || (step.cue && !state.heardCueIds.includes(step.cue.id)) || (step.type === 'complete' && (!stage3Ready || state.stage3Complete))
      : isCategory ? false : false;
    $('#curation-next').textContent = isPodcast && step.type === 'complete'
      ? (state.stage3Complete ? 'Stage 3 已完成 ✓' : stage3Ready ? '完成 Stage 3 ✓' : '完成全部 Cue 與逐句核對後解鎖')
      : step.final
      ? isCategory
        ? (state.stage2Complete ? 'Stage 2 已完成 ✓' : '完成 Stage 2 ✓')
        : (state.stageComplete ? '前往 Stage 2 →' : '完成 Stage 1 並前往 Stage 2 →')
      : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;

    const jump = $('#curation-step-jump');
    jump.replaceChildren();
    const unlocked = maxUnlockedIndex();
    for (const item of sequence) {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.disabled = item.index > unlocked && item.id !== step.id;
      jump.append(option);
    }
    jump.value = step.id;
    const bookmarkJump = $('#curation-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤');
    placeholder.value = '';
    bookmarkJump.append(placeholder);
    for (const id of state.bookmarks) {
      const item = stepById.get(id) || categoryById.get(id) || podcastById.get(id);
      if (!item) continue;
      const option = el('option', '', `${podcastById.has(id) ? 'P3' : categoryById.has(id) ? 'P2' : 'P1'} · ${item.index + 1}. ${item.title}`);
      option.value = id;
      bookmarkJump.append(option);
    }
    syncAudioPanels();
    persist(isPodcast
      ? state.stage3Complete ? 'Stage 3 已完成；Stage 4–5 可隨時進入。' : 'Stage 3 cue、逐句稿及筆記進度已自動儲存。'
      : isCategory
      ? state.stage2Complete ? 'Stage 2 已完成；其他階段仍可隨時進入。' : 'Stage 2 分類與進度已自動儲存。'
      : state.stageComplete ? 'Stage 1 已完成；其他階段仍可隨時進入。' : '進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step);
    else { spotlight(); route(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail: {stage: isPodcast ? 3 : isCategory ? 2 : 1, stageId: state.currentStage, stepId: step.id, index: step.index, completed, complete: isPodcast ? state.stage3Complete : isCategory ? state.stage2Complete : state.stageComplete}}));
  }

  function setCurrent(index, focus = true) {
    const sequence = currentSequence();
    const next = sequence[Math.max(0, Math.min(sequence.length - 1, index))];
    if (state.currentStage === 'podcast') state.podcastStepId = next.id;
    else if (state.currentStage === 'categorize') state.categoryStepId = next.id;
    else state.currentStepId = next.id;
    revisionOpen = false;
    render(focus);
  }

  function setReaderFilter(kind) {
    const button = $(`[data-filter="${kind}"]`);
    if (button && button.getAttribute('aria-pressed') !== 'true') button.click();
  }

  function openWriting(focus = true) {
    state.open = true;
    stage.hidden = false;
    dock.hidden = true;
    audio.pause();
    audioBar.hidden = true;
    transcriptWindow.hidden = true;
    document.body.classList.add('curation-active', 'curation-writing-active');
    document.body.classList.remove('curation-podcast-active');
    launch.setAttribute('aria-pressed', 'true');
    launch.textContent = '✦ 離開 Curation';
    hideSpotlight();
    routeArrow.setAttribute('hidden', '');
    routeCallout.hidden = true;
    $$('.curation-target').forEach(node => node.classList.remove('curation-target'));
    const completion = {instruction: state.stageComplete, categorize: state.stage2Complete, podcast: state.stage3Complete};
    $$('.curation-stage-item', stage).forEach((item, index) => {
      const id = item.dataset.stage;
      const done = completion[id] === true;
      item.disabled = false;
      item.classList.toggle('active', id === 'writing');
      item.classList.toggle('done', done);
      if (id === 'writing') item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
      $('.curation-stage-dot', item).textContent = done ? '✓' : String(index + 1);
      $('.curation-stage-count', item).textContent = done ? '完成' : id === 'writing' ? '已開啟' : '可進入';
    });
    setReaderFilter('qab');
    persist('Stage 5 寫作頁已開啟；所有階段均可隨時進入。');
    if (focus) requestAnimationFrame(() => $('#page-12')?.scrollIntoView({block:'start', behavior:reducedMotion() ? 'auto' : 'smooth'}));
    return true;
  }

  function setStage(id, focus = true) {
    if (id === 'writing') return openWriting(focus);
    if (id === 'data') return false;
    if (!STAGE_IDS.includes(id)) return false;
    cumulativeProjection = 0;
    delete document.body.dataset.curationProjection;
    dock.hidden = false;
    document.body.classList.remove('curation-writing-active');
    setReaderFilter('all');
    state.currentStage = id;
    revisionOpen = false;
    render(focus);
    return true;
  }

  function setOpen(value) {
    if (!value) {
      cumulativeProjection = 0;
      delete document.body.dataset.curationProjection;
    }
    state.open = value;
    stage.hidden = !value;
    dock.hidden = !value;
    document.body.classList.toggle('curation-active', value);
    launch.setAttribute('aria-pressed', String(value));
    launch.textContent = value ? '✦ 離開 Curation' : '✦ Super Curation';
    if (value) render(true);
    else {
      audio.pause();
      audioBar.hidden = true;
      transcriptWindow.hidden = true;
      document.body.classList.remove('curation-podcast-active');
      document.body.classList.remove('curation-writing-active');
      hideSpotlight();
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      $$('.curation-category-stamps').forEach(node => node.remove());
      $$('.curation-target').forEach(node => node.classList.remove('curation-target'));
      persist('已儲存離開位置');
    }
  }

  function openHelp() {
    const step = current();
    $('#curation-help-context').textContent = `${state.currentStage === 'podcast' ? '2020 Star Pod Podcast' : step.sourcePage} · ${step.title} · STEP ID ${step.id}`;
    $('#curation-help-guidance').textContent = step.help || (state.currentStage === 'podcast' ? '請指出哪一個 cue、說話者、時間點或筆記欄令你不確定。' : '請指出哪一個詞語、來源或限制令你不確定。');
    $('#curation-help-question').value = state.helpDrafts[step.id] || '';
    $('#curation-help-status').textContent = '問題草稿只會儲存在此瀏覽器，不會自動傳送。';
    if (typeof helpDialog.showModal === 'function') helpDialog.showModal();
    else helpDialog.setAttribute('open', '');
    requestAnimationFrame(() => $('#curation-help-question').focus());
  }

  function closeHelp() {
    if (typeof helpDialog.close === 'function') helpDialog.close();
    else helpDialog.removeAttribute('open');
  }

  launch.addEventListener('click', () => setOpen(!state.open));
  $('#curation-close').addEventListener('click', () => setOpen(false));
  stage.addEventListener('click', event => {
    const id = event.target.closest('[data-stage]')?.dataset.stage;
    if (id) setStage(id);
  });
  $('#curation-prev').addEventListener('click', () => {
    if (state.currentStage === 'podcast') audio.pause();
    setCurrent(current().index - 1);
  });
  $('#curation-next').addEventListener('click', () => {
    const step = current();
    const completed = currentCompleted();
    if (state.currentStage === 'podcast') {
      audio.pause();
      if (typingCue || (step.cue && !state.heardCueIds.includes(step.cue.id))) return;
      if (step.type === 'review' && !state.transcriptReviewIds.includes(step.id)) state.transcriptReviewIds.push(step.id);
      if (step.type === 'complete') {
        const ready = state.heardCueIds.length === stage3.podcastCues.length && state.transcriptReviewIds.length === stage3.listeningFields.length;
        if (!ready) { render(false); return; }
        if (!completed.includes(step.id)) completed.push(step.id);
        state.stage3Complete = true;
        render(false);
        return;
      }
      if (!completed.includes(step.id)) completed.push(step.id);
      setCurrent(step.index + 1);
      return;
    }
    if (!completed.includes(step.id)) completed.push(step.id);
    if (step.final) {
      if (state.currentStage === 'categorize') {
        state.stage2Complete = true;
        state.currentStage = 'podcast';
        render(true);
      } else {
        state.stageComplete = true;
        state.currentStage = 'categorize';
        render(true);
      }
      return;
    }
    setCurrent(step.index + 1);
  });
  $('#curation-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    render(false);
  });
  $('#curation-spotlight').addEventListener('change', event => {
    state.spotlight = event.target.checked;
    spotlight();
    persist();
  });
  $('#curation-revision-toggle').addEventListener('click', () => {
    revisionOpen = !revisionOpen;
    render(false);
  });
  $('#curation-step-jump').addEventListener('change', event => {
    const map = state.currentStage === 'podcast' ? podcastById : state.currentStage === 'categorize' ? categoryById : stepById;
    const target = map.get(event.target.value);
    if (!target || target.index > maxUnlockedIndex()) {
      event.target.value = current().id;
      return;
    }
    setCurrent(target.index);
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const id = event.target.value;
    if (podcastById.has(id)) {
      if (state.stage2Complete) {
        state.currentStage = 'podcast';
        setCurrent(podcastById.get(id).index);
      }
    } else if (categoryById.has(id)) {
      if (state.stageComplete) {
        state.currentStage = 'categorize';
        setCurrent(categoryById.get(id).index);
      }
    } else if (stepById.has(id)) {
      state.currentStage = 'instruction';
      setCurrent(stepById.get(id).index);
    }
    event.target.value = '';
  });
  $('#curation-help').addEventListener('click', openHelp);
  $('#curation-help-close').addEventListener('click', closeHelp);
  $('#curation-help-cancel').addEventListener('click', closeHelp);
  $('#curation-help-form').addEventListener('submit', event => {
    event.preventDefault();
    const value = $('#curation-help-question').value.trim();
    if (value) state.helpDrafts[current().id] = value;
    else delete state.helpDrafts[current().id];
    persist('問題草稿已儲存於此瀏覽器；未有傳送。');
    $('#curation-help-status').textContent = '問題草稿已儲存於此瀏覽器；未有傳送。';
  });

  $('.curation-player-play', audioBar).addEventListener('click', () => { if (audio.paused) playNormal(); else audio.pause(); });
  $('.curation-player-replay', audioBar).addEventListener('click', replayCurrentCue);
  $('.curation-player-pins-toggle', audioBar).addEventListener('click', event => {
    const showing = cuePins.hidden;
    cuePins.hidden = !showing;
    event.currentTarget.setAttribute('aria-pressed', String(showing));
    event.currentTarget.textContent = showing ? '隱藏停頓點' : '顯示停頓點';
  });
  $('.curation-player-retry', audioBar).addEventListener('click', event => {
    event.currentTarget.hidden = true;
    $('.curation-player-status', audioBar).textContent = '正在重新載入錄音…';
    audio.load();
  });
  $('.curation-player-seek', audioBar).addEventListener('input', event => {
    const previousTime = audio.currentTime;
    audio.pause();
    const time = Math.max(0, Math.min(Number(event.target.value), audio.duration || stage3.recording.duration));
    audio.currentTime = time;
    projectManualSeek(time, previousTime);
  });
  $('.curation-player-speed select', audioBar).addEventListener('change', event => {
    audio.playbackRate = Number(event.target.value);
    syncPlayer();
  });
  audio.addEventListener('timeupdate', () => {
    if (!audio.paused) state.completedThrough = Math.max(state.completedThrough, audio.currentTime);
    syncPlayer();
  });
  audio.addEventListener('seeked', syncPlayer);
  audio.addEventListener('play', () => {
    $('.curation-player-status', audioBar).textContent = armedCue ? `播放至 Cue ${armedCue.number}` : '播放中';
    syncPlayer();
    monitorCue();
  });
  audio.addEventListener('pause', () => {
    cancelAnimationFrame(cueMonitor);
    syncPlayer();
  });
  audio.addEventListener('loadedmetadata', () => {
    restoreInitialAudioPosition();
    $('.curation-player-retry', audioBar).hidden = true;
    $('.curation-player-status', audioBar).textContent = '錄音已就緒';
    syncPlayer();
  });
  audio.addEventListener('error', () => {
    armedCue = null;
    $('.curation-player-retry', audioBar).hidden = false;
    $('.curation-player-status', audioBar).textContent = '錄音載入失敗；逐句稿仍可查閱，沒有內容被標記為已聽。';
    persist('錄音載入失敗；沒有內容被標記為已聽。');
  });
  audio.addEventListener('ended', () => {
    armedCue = null;
    $('.curation-player-status', audioBar).textContent = '錄音已播放完畢';
    persist('錄音已播放完畢；請完成逐句稿核對。');
    syncPlayer();
  });
  restoreInitialAudioPosition();

  document.addEventListener('click', event => {
    const categoryStamp = event.target.closest?.('.curation-category-stamps');
    if (state.open && categoryStamp && categoryById.has(categoryStamp.dataset.categoryId)) {
      event.preventDefault();
      state.currentStage = 'categorize';
      setCurrent(categoryById.get(categoryStamp.dataset.categoryId).index);
      return;
    }
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || state.currentStage !== 'instruction' || !mark) return;
    const ids = (mark.dataset.stepIds || '').split(',');
    const target = ids.map(id => stepById.get(id)).filter(Boolean).find(step => step.index <= current().index);
    if (!target) return;
    event.preventDefault();
    setCurrent(target.index);
  }, true);

  document.addEventListener('keydown', event => {
    const categoryStamp = event.target.closest?.('.curation-category-stamps');
    if (!state.open || !categoryStamp || !categoryById.has(categoryStamp.dataset.categoryId)) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    state.currentStage = 'categorize';
    setCurrent(categoryById.get(categoryStamp.dataset.categoryId).index);
  });
  document.addEventListener('keydown', event => {
    if (!state.open || helpDialog.open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (state.currentStage === 'podcast') audio.pause();
      setCurrent(current().index - 1);
    } else if (event.key === 'ArrowRight' && !$('#curation-next').disabled) {
      event.preventDefault();
      $('#curation-next').click();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  });
  window.addEventListener('scroll', () => { spotlight(); route(current()); }, {passive: true});
  window.addEventListener('resize', () => { fitTranscriptWindow(); positionAudioPanels(); spotlight(); route(current()); });
  window.visualViewport?.addEventListener('resize', () => { fitTranscriptWindow(); positionAudioPanels(); spotlight(); });
  window.addEventListener('pageshow', () => { if (state.open) requestAnimationFrame(() => focusSource(current())); });
  window.addEventListener('pagehide', () => persist());

  window.EDMUND_2020_B2_CURATION_DEBUG = Object.freeze({
    version: lesson.version,
    steps: steps.map(({target, ...step}) => step),
    categories: categories.map(({target, ...step}) => step),
    podcastSteps: podcastSteps.map(({target, transcriptTarget, ...step}) => step),
    podcastCues: stage3.podcastCues,
    transcriptTurns: stage3.transcriptTurns,
    targetAudit,
    getState: () => ({...state, position: current().index, stepId: current().id, stageId: state.currentStage}),
    getAudioState: () => ({currentTime:audio.currentTime, duration:audio.duration, paused:audio.paused, playbackRate:audio.playbackRate, readyState:audio.readyState, networkState:audio.networkState, error:audio.error?.code || null}),
    open: () => setOpen(true),
    close: () => setOpen(false),
    next: () => $('#curation-next').click(),
    prev: () => $('#curation-prev').click(),
    goById: id => {
      if (podcastById.has(id) && state.stage2Complete) {
        state.currentStage = 'podcast';
        setCurrent(podcastById.get(id).index);
      } else if (categoryById.has(id) && state.stageComplete) {
        state.currentStage = 'categorize';
        setCurrent(categoryById.get(id).index);
      } else if (stepById.has(id)) {
        state.currentStage = 'instruction';
        setCurrent(stepById.get(id).index);
      }
    },
    goStage: id => setStage(id),
    projectThroughStage,
    getProjectionLevel: () => projectionLevel(),
    setSpotlight: value => { state.spotlight = value !== false; render(false); },
    reset: () => { state = blankState(); state.open = true; render(true); }
  });

  const deepLink = query.get('curation') === '1';
  if (deepLink || state.open) setOpen(true);
})();
