(() => {
  'use strict';

  const lesson = window.EDMUND_2018_B2_SUPER_CURATION;
  const stage4 = window.EDMUND_2018_B2_STAGE4;
  const stage5 = window.EDMUND_2018_B2_STAGE5;
  const toolbar = document.querySelector('.toolbar');
  if (!lesson || !stage4 || !stage5 || !toolbar || !document.querySelector('#page-4 .game-email')) return;

  const STORAGE = 'edmund-paper3-2018-b2-curation';
  const STORAGE_SCHEMA = 9;
  const FREE_NAVIGATION = true;
  const STAGE_IDS = ['instruction', 'categorize', 'podcast', 'data', 'writing'];
  const steps = lesson.steps.map((step, index) => ({...step, index, total: lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const categories = lesson.categories.map((step, index) => ({...step, index, total: lesson.categories.length}));
  const categoryById = new Map(categories.map(step => [step.id, step]));
  const podcastSteps = lesson.podcastSteps.map((step, index) => ({...step, index, total: lesson.podcastSteps.length}));
  const podcastById = new Map(podcastSteps.map(step => [step.id, step]));
  const cueById = new Map(lesson.podcastCues.map(cue => [cue.id, cue]));
  const transcriptById = new Map(lesson.transcriptTurns.map(turn => [turn.id, turn]));
  const dataSteps = stage4.steps.map((step, index) => ({...step, index, total: stage4.steps.length}));
  const dataById = new Map(dataSteps.map(step => [step.id, step]));
  const writingSteps = stage5.steps.map((step, index) => ({...step, index, total: stage5.steps.length}));
  const writingById = new Map(writingSteps.map(step => [step.id, step]));
  const writingFirstStepIdByTask = Object.fromEntries(['A','B','C'].map(task => [task, writingSteps.find(step => step.task === task)?.id]));
  const writingModelStepByUnitId = new Map(writingSteps.filter(step => step.type === 'model').map(step => [step.unitId, step]));
  const writingUnitById = new Map(Object.values(stage5.tasks).flatMap(task => task.units).map(unit => [unit.id, unit]));
  const evidenceById = new Map([...stage4.evidence, ...stage4.importedEvidence].map(item => [item.id, item]));
  const authorityAnalysisById = new Map(stage4.authority.records.map(record => [record.id, record]));
  const sourceById = new Map(stage4.sources.map(item => [item.id, item]));
  const allStepIds = new Set([...stepById.keys(), ...categoryById.keys(), ...podcastById.keys(), ...dataById.keys(), ...writingById.keys()]);
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  function appendWritingMarkup(node, unit, task) {
    const ranges = [];
    for (const [kind, phrases] of [['keyword', unit.keywords || []], ['structure', unit.structurePhrases || []]]) {
      for (const phrase of [...new Set(phrases.filter(Boolean))]) {
        const start = unit.text.indexOf(phrase);
        if (start < 0) throw new Error(`Missing Stage 5 ${kind} phrase for ${unit.id}: ${phrase}`);
        ranges.push({kind, phrase, start, end:start + phrase.length});
      }
    }
    const boundaries = [...new Set([0, unit.text.length, ...ranges.flatMap(range => [range.start, range.end])])].sort((a,b) => a-b);
    for (let index = 0; index < boundaries.length - 1; index += 1) {
      const start = boundaries[index], end = boundaries[index + 1];
      if (start === end) continue;
      const keyword = ranges.find(range => range.kind === 'keyword' && range.start <= start && range.end >= end);
      const structure = ranges.find(range => range.kind === 'structure' && range.start <= start && range.end >= end);
      let content = document.createTextNode(unit.text.slice(start,end));
      if (structure) {
        const span = el('span','curation-writing-structure');
        span.dataset.structurePhrase = structure.phrase;
        span.append(content);
        content = span;
      }
      if (keyword) {
        const mark = el('mark',`curation-writing-keyword task-${task}`);
        mark.setAttribute('aria-label',`Task ${task} content keyword: ${keyword.phrase}`);
        mark.append(content);
        content = mark;
      }
      node.append(content);
    }
  }

  function buildWritingSentenceAnalysis(unit, mode = 'full') {
    const fields = mode === 'source'
      ? [['內容／文類作用', unit.why]]
      : mode === 'return'
        ? [['句式拆解', unit.structure], ['可重用框架', unit.pattern]]
        : [['內容／文類作用', unit.why], ['句式拆解', unit.structure], ['可重用框架', unit.pattern]];
    const card = el('section','curation-writing-sentence-analysis');
    card.setAttribute('aria-label',`${unit.id} 逐句寫作分析`);
    const list = el('dl','curation-writing-analysis-list');
    for (const [label, copy] of fields) {
      if (!copy) continue;
      const row = el('div','curation-writing-analysis-row');
      row.append(el('dt','',label),el('dd','',copy));
      list.append(row);
    }
    const note = el('p','curation-writing-analysis-note','框架可轉移到同類寫作情境；Approved benchmark 不是唯一可接受答案。');
    card.append(list,note);
    return card;
  }

  const blankState = () => ({
    sequenceVersion: lesson.version,
    currentStepId: steps[0].id,
    completedIds: [],
    bookmarks: [],
    spotlight: true,
    stageComplete: false,
    currentStage: 'instruction',
    categoryStepId: categories[0].id,
    categoryCompletedIds: [],
    categorySelections: Object.fromEntries(categories.filter(step => !step.final).map(step => [step.id, {
      originalTasks: [...step.initialTasks], originalUncertain: step.initialUncertain === true,
      currentTasks: [...step.initialTasks], uncertain: step.initialUncertain === true,
      revisedTasks: null, updated: Date.now()
    }])),
    stage2Complete: false,
    podcastStepId: podcastSteps[0].id,
    podcastCompletedIds: [],
    heardCueIds: [],
    generatedNotes: {},
    transcriptReviewIds: [],
    transcriptTranslation: false,
    stage3Complete: false,
    dataStepId: dataSteps[0].id,
    dataCompletedIds: [],
    dataVisitedIds: [dataSteps[0].id],
    reachedEvidenceIds: [],
    evidenceBankIds: [],
    sourceStamps: {},
    classificationRevisions: {},
    detourState: null,
    dataReturnStepId: null,
    bankRevisitEvidenceId: null,
    evidenceFilter: 'all',
    translationPreference: true,
    stage4Complete: false,
    writingStepId: writingSteps[0].id,
    writingTaskStepIds: {...writingFirstStepIdByTask},
    writingCompletedIds: [],
    writingVisitedIds: [writingSteps[0].id],
    writingPlans: {A:'',B:'',C:''},
    writingDrafts: {A:'',B:'',C:''},
    writingChecklist: {A:[],B:[],C:[]},
    modelReveal: {A:false,B:false,C:false},
    writingSourceOrigin: null,
    writingReturnStepId: null,
    writingEvidenceFilter: 'all',
    stage5Complete: false,
    open: false,
    updated: Date.now()
  });

  function sanitize(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object') return next;
    const completed = Array.isArray(raw.completedIds) ? raw.completedIds.filter(id => stepById.has(id)) : [];
    next.completedIds = [...new Set(completed)];
    next.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => allStepIds.has(id)))];
    if (stepById.has(raw.currentStepId)) {
      next.currentStepId = raw.currentStepId;
    } else if (next.completedIds.length) {
      const last = Math.max(...next.completedIds.map(id => stepById.get(id).index));
      next.currentStepId = steps[Math.min(last + 1, steps.length - 1)].id;
    }
    next.spotlight = raw.spotlight !== false;
    next.stageComplete = raw.stageComplete === true && next.completedIds.includes(steps.at(-1).id);
    next.currentStage = STAGE_IDS.includes(raw.currentStage) ? raw.currentStage : 'instruction';
    if (categoryById.has(raw.categoryStepId)) next.categoryStepId = raw.categoryStepId;
    next.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
    const selections = raw.categorySelections && typeof raw.categorySelections === 'object' ? raw.categorySelections : {};
    for (const step of categories.filter(item => !item.final)) {
      const saved = selections[step.id];
      const allowed = value => Array.isArray(value) ? [...new Set(value.filter(task => ['A', 'B', 'C'].includes(task)))] : [];
      const originalTasks = allowed(saved?.originalTasks);
      const currentTasks = allowed(saved?.currentTasks);
      next.categorySelections[step.id] = {
        originalTasks: originalTasks.length || saved?.originalUncertain === true ? originalTasks : [...step.initialTasks],
        originalUncertain: saved?.originalUncertain === true || (!originalTasks.length && step.initialUncertain === true),
        currentTasks: currentTasks.length || saved?.uncertain === true ? currentTasks : [...step.initialTasks],
        uncertain: saved?.uncertain === true || (!currentTasks.length && step.initialUncertain === true),
        revisedTasks: null,
        updated: Number(saved?.updated) || Date.now()
      };
    }
    next.stage2Complete = raw.stage2Complete === true && next.categoryCompletedIds.includes(categories.at(-1).id);
    if (podcastById.has(raw.podcastStepId)) next.podcastStepId = raw.podcastStepId;
    next.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastById.has(id)))];
    next.heardCueIds = [...new Set((Array.isArray(raw.heardCueIds) ? raw.heardCueIds : []).filter(id => cueById.has(id)))];
    next.transcriptReviewIds = [...new Set((Array.isArray(raw.transcriptReviewIds) ? raw.transcriptReviewIds : []).filter(id => podcastById.has(id)))];
    next.transcriptTranslation = raw.transcriptTranslation === true;
    const notes = raw.generatedNotes && typeof raw.generatedNotes === 'object' ? raw.generatedNotes : {};
    for (const field of lesson.listeningFields) next.generatedNotes[field.id] = typeof notes[field.id] === 'string' ? notes[field.id].slice(0,12000) : '';
    next.stage3Complete = raw.stage3Complete === true && next.podcastCompletedIds.includes(podcastSteps.at(-1).id);
    if (dataById.has(raw.dataStepId)) next.dataStepId = raw.dataStepId;
    next.dataCompletedIds = [...new Set((Array.isArray(raw.dataCompletedIds) ? raw.dataCompletedIds : []).filter(id => dataById.has(id)))];
    next.dataVisitedIds = [...new Set((Array.isArray(raw.dataVisitedIds) ? raw.dataVisitedIds : next.dataCompletedIds).filter(id => dataById.has(id)))];
    if (!next.dataVisitedIds.includes(next.dataStepId)) next.dataVisitedIds.push(next.dataStepId);
    next.reachedEvidenceIds = [...new Set((Array.isArray(raw.reachedEvidenceIds) ? raw.reachedEvidenceIds : []).filter(id => evidenceById.has(id)))];
    next.evidenceBankIds = [...new Set((Array.isArray(raw.evidenceBankIds) ? raw.evidenceBankIds : []).filter(id => evidenceById.has(id)))];
    next.sourceStamps = raw.sourceStamps && typeof raw.sourceStamps === 'object' ? structuredClone(raw.sourceStamps) : {};
    next.classificationRevisions = raw.classificationRevisions && typeof raw.classificationRevisions === 'object' ? structuredClone(raw.classificationRevisions) : {};
    next.detourState = raw.detourState && dataById.has(raw.detourState.originStepId) ? {...raw.detourState} : null;
    next.dataReturnStepId = dataById.has(raw.dataReturnStepId) ? raw.dataReturnStepId : null;
    next.bankRevisitEvidenceId = evidenceById.has(raw.bankRevisitEvidenceId) ? raw.bankRevisitEvidenceId : null;
    next.evidenceFilter = ['all','A','B','C'].includes(raw.evidenceFilter) ? raw.evidenceFilter : 'all';
    next.translationPreference = typeof raw.translationPreference === 'boolean' ? raw.translationPreference : ($('#toggle-zh')?.checked !== false);
    next.stage4Complete = raw.stage4Complete === true && dataSteps.every(step => next.dataCompletedIds.includes(step.id));
    if (writingById.has(raw.writingStepId)) next.writingStepId = raw.writingStepId;
    next.writingCompletedIds = [...new Set((Array.isArray(raw.writingCompletedIds) ? raw.writingCompletedIds : []).filter(id => writingById.has(id)))];
    next.writingVisitedIds = [...new Set((Array.isArray(raw.writingVisitedIds) ? raw.writingVisitedIds : next.writingCompletedIds).filter(id => writingById.has(id)))];
    if (!next.writingVisitedIds.includes(next.writingStepId)) next.writingVisitedIds.push(next.writingStepId);
    for (const task of ['A','B','C']) {
      const savedTaskStep = writingById.get(raw.writingTaskStepIds?.[task]);
      const currentTaskStep = writingById.get(raw.writingStepId);
      const completedTaskSteps = next.writingCompletedIds.map(id => writingById.get(id)).filter(step => step?.task === task);
      const migratedTaskStep = currentTaskStep?.task === task
        ? currentTaskStep
        : completedTaskSteps.sort((a,b) => b.index - a.index)[0];
      next.writingTaskStepIds[task] = savedTaskStep?.task === task
        ? savedTaskStep.id
        : migratedTaskStep?.id || writingFirstStepIdByTask[task];
      next.writingPlans[task] = typeof raw.writingPlans?.[task] === 'string' ? raw.writingPlans[task].slice(0,30000) : '';
      next.writingDrafts[task] = typeof raw.writingDrafts?.[task] === 'string' ? raw.writingDrafts[task].slice(0,100000) : '';
      next.writingChecklist[task] = [...new Set((Array.isArray(raw.writingChecklist?.[task]) ? raw.writingChecklist[task] : []).filter(Number.isInteger))];
      next.modelReveal[task] = raw.modelReveal?.[task] === true;
    }
    next.writingSourceOrigin = writingById.has(raw.writingSourceOrigin) ? raw.writingSourceOrigin : null;
    next.writingReturnStepId = writingById.has(raw.writingReturnStepId) ? raw.writingReturnStepId : null;
    next.writingEvidenceFilter = ['all','A','B','C'].includes(raw.writingEvidenceFilter) ? raw.writingEvidenceFilter : 'all';
    next.stage5Complete = raw.stage5Complete === true && next.writingCompletedIds.includes(writingSteps.at(-1).id);
    next.open = raw.open === true;
    next.sequenceVersion = lesson.version;
    return next;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE) || '{}');
    if ([STORAGE_SCHEMA, 8, 7, 6, 5, 4, 3, 2, 1].includes(stored.schema)) {
      state = sanitize(stored.state);
      if (stored.schema === 1 && state.stageComplete) state.currentStage = 'categorize';
    }
  } catch {}

  function persist(status = '進度已自動儲存在此瀏覽器') {
    state.updated = Date.now();
    try {
      localStorage.setItem(STORAGE, JSON.stringify({schema: STORAGE_SCHEMA, state}));
      const output = $('#curation-save-status');
      if (output) output.textContent = status;
    } catch {
      const output = $('#curation-save-status');
      if (output) output.textContent = '儲存失敗；請檢查瀏覽器的本機儲存設定。';
    }
  }

  function markPhrase(step) {
    const root = $(step.selector);
    if (!root) throw new Error(`Missing Part 1 target for ${step.id}: ${step.selector}`);
    step.target = root;
    if (step.sourceJump || step.final) return;

    const visualMarks = Array.isArray(step.marks)
      ? step.marks
      : step.phrase
        ? [[step.phrase, step.kind]]
        : [];
    if (!visualMarks.length) return;

    const canonical = value => value.replace(/[’‘]/g, "'");
    let primaryMark = null;
    for (const [phrase, kind = step.kind, point] of visualMarks) {
      const text = root.textContent;
      const start = canonical(text).indexOf(canonical(phrase));
      if (start < 0) throw new Error(`Missing Part 1 phrase for ${step.id}: ${phrase}`);

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let node;
      let offset = 0;
      while ((node = walker.nextNode())) {
        nodes.push({node, start: offset, end: offset + node.length});
        offset += node.length;
      }
      const first = nodes.find(item => item.end > start);
      const last = nodes.find(item => item.end >= start + phrase.length);
      if (!first || !last) throw new Error(`Invalid Part 1 range for ${step.id}: ${phrase}`);

      const range = document.createRange();
      range.setStart(first.node, start - first.start);
      range.setEnd(last.node, start + phrase.length - last.start);
      const mark = el('mark', `curation-mark curation-mark-${kind}`);
      mark.dataset.stepId = step.id;
      mark.dataset.stepIndex = String(step.index);
      mark.tabIndex = 0;
      mark.setAttribute('role', 'button');
      mark.setAttribute('aria-label', `${step.index + 1}. ${step.title}${point ? ` · 內容點 ${point}` : ''}`);
      if (step.task) mark.dataset.task = step.task;
      if (point) mark.dataset.point = point;
      if (kind === 'noise') mark.classList.add('curation-strike');
      mark.append(range.extractContents());
      range.insertNode(mark);
      if (!primaryMark) primaryMark = mark;
    }
    step.target = primaryMark || root;

    const paragraph = primaryMark?.closest('p[lang="en"]');
    if (paragraph && step.task) paragraph.dataset.curationTask = step.task;
  }

  for (const step of steps) markPhrase(step);
  for (const step of categories) {
    step.target = $(step.selector);
    if (!step.target) throw new Error(`Missing Part 2 target for ${step.id}: ${step.selector}`);
  }

  const dataTargetCache = new Map();
  const foldCharacter = character => {
    if (/[’‘]/.test(character)) return "'";
    if (/[“”]/.test(character)) return '"';
    if (/[–—−]/.test(character)) return '-';
    if (/[.,!?;:()[\]{}]/.test(character)) return '';
    if (/\s|\u00a0/.test(character)) return ' ';
    return character.toLocaleLowerCase();
  };
  const normalizedText = value => [...String(value)].map(foldCharacter).join('').replace(/\s+/g, ' ').trim();

  function indexedText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (parent?.closest('.translation,.curation-data-mark,.curation-category-stamp,.curation-source-stamp')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const map = [];
    let text = '';
    let node;
    let previousSpace = false;
    while ((node = walker.nextNode())) {
      for (let offset = 0; offset < node.nodeValue.length; offset += 1) {
        const folded = foldCharacter(node.nodeValue[offset]);
        if (!folded) continue;
        if (folded === ' ') {
          if (previousSpace || !text.length) continue;
          previousSpace = true;
        } else previousSpace = false;
        text += folded;
        map.push({node, offset});
      }
    }
    if (text.endsWith(' ')) { text = text.slice(0, -1); map.pop(); }
    return {text, map};
  }

  function resolveDataTarget(step) {
    const root = $(step.selector);
    if (!root) throw new Error(`Missing Stage 4 target for ${step.id}: ${step.selector}`);
    if (!step.phrase) { step.target = root; return; }
    const cacheKey = `${step.selector}\u0000${normalizedText(step.phrase)}`;
    if (dataTargetCache.has(cacheKey)) { step.target = dataTargetCache.get(cacheKey); return; }
    const indexed = indexedText(root);
    const needle = normalizedText(step.phrase);
    const starts = [];
    let offset = indexed.text.indexOf(needle);
    while (offset >= 0) {
      starts.push(offset);
      offset = indexed.text.indexOf(needle, offset + 1);
    }
    if (starts.length !== 1) throw new Error(`Stage 4 phrase ${starts.length ? 'ambiguous' : 'missing'} for ${step.id}: ${step.phrase}`);
    const start = starts[0];
    const first = indexed.map[start];
    const last = indexed.map[start + needle.length - 1];
    if (!first || !last) throw new Error(`Invalid Stage 4 range for ${step.id}`);
    const range = document.createRange();
    range.setStart(first.node, first.offset);
    range.setEnd(last.node, last.offset + 1);
    const mark = el('mark', `curation-data-mark curation-data-type-${step.type || 5}`);
    mark.dataset.dataStepId = step.id;
    mark.dataset.dataStepIndex = String(step.index);
    if (step.evidenceId) mark.dataset.evidenceId = step.evidenceId;
    if (step.task) mark.dataset.task = step.task;
    mark.tabIndex = -1;
    mark.setAttribute('aria-label', `${step.title} · ${stage4.labels[step.type] || '來源提示'}`);
    const ink = step.type === 6 ? el('span', 'curation-pen-line') : mark;
    ink.append(range.extractContents());
    if (step.type === 6) mark.append(ink);
    range.insertNode(mark);
    step.target = mark;
    dataTargetCache.set(cacheKey, mark);
  }

  const stage4TargetErrors = [];
  for (const step of dataSteps) {
    try { resolveDataTarget(step); }
    catch (error) {
      stage4TargetErrors.push({stepId:step.id,message:error.message});
      step.target = $(step.selector);
      console.error(error);
    }
  }

  const launch = el('button', 'curation-launch', '✦ Super Curation');
  launch.type = 'button';
  launch.id = 'curation-toggle';
  launch.setAttribute('aria-pressed', 'false');
  toolbar.append(launch);

  const stage = el('nav', 'curation-stage');
  stage.id = 'curation-stage';
  stage.hidden = true;
  stage.setAttribute('aria-label', 'Super Curation 五個階段');
  stage.innerHTML = '<div class="curation-stage-line" aria-hidden="true"></div><div class="curation-stage-fill" aria-hidden="true"></div><div class="curation-stage-items"></div>';
  const stageItems = $('.curation-stage-items', stage);
  lesson.stages.forEach((item, index) => {
    const button = el('button', 'curation-stage-item');
    button.type = 'button';
    button.dataset.stage = item.id;
    button.disabled = false;
    button.setAttribute('aria-disabled', 'false');
    button.title = '可隨時切換至此階段';
    button.innerHTML = `<span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${item.label}</span><small class="curation-stage-count"></small>`;
    stageItems.append(button);
  });

  const dock = el('aside', 'curation-dock');
  dock.id = 'curation-dock';
  dock.hidden = true;
  dock.setAttribute('aria-label', '2018 B2 Super Curation Part 1–5 教學卡');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">SUPER CURATION · 2018 B2 · <b id="curation-part-label">PART 1</b></span><button type="button" id="curation-close" aria-label="離開導覽模式">×</button></div>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help" aria-expanded="false">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-header"><span id="curation-chapter">先找寫作身分、文類、讀者、內容要求和指定來源。</span><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至步驟<select id="curation-step-jump" aria-label="跳至目前階段的步驟"></select></label><label>書籤<select id="curation-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="curation-bookmark-count"></span></div>
    <div class="curation-legend" aria-label="任務標記顏色"><span class="color-A">Task A</span><span class="color-B">Task B</span><span class="color-C">Task C</span><span class="color-hint">來源／指示</span><span class="color-noise">不作內容</span></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0" aria-label="Part 1 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-stage-label">Stage 1 / 5</span></div>
    <div class="curation-content">
      <p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote" lang="en"></blockquote>
      <div id="curation-explanation"></div><div id="curation-help-text" class="curation-extra-help" hidden></div>
      <dl id="curation-document-meta" class="curation-document-meta" hidden></dl>
      <fieldset id="curation-task-controls" class="curation-task-controls" hidden><legend>初始任務分類（可多選）</legend><label><input type="checkbox" value="A"> Task A</label><label><input type="checkbox" value="B"> Task B</label><label><input type="checkbox" value="C"> Task C</label><label class="curation-uncertain"><input type="checkbox" value="uncertain"> 未確定／暫不分類</label></fieldset>
      <button type="button" id="curation-revision-toggle" class="curation-revision-toggle" aria-expanded="false" hidden>顯示日後核對方向</button><div id="curation-revision" class="curation-revision" hidden></div>
      <div id="curation-points" class="curation-points" hidden></div>
    </div>
    <div class="curation-save"><small id="curation-save-status" role="status">進度只儲存在此瀏覽器。</small></div>`;
  if (stage4TargetErrors.length) {
    const alert = el('details', 'curation-target-errors');
    alert.open = true;
    alert.innerHTML = `<summary>Stage 4 target audit failed · ${stage4TargetErrors.length}</summary><ol>${stage4TargetErrors.map(item=>`<li><code>${item.stepId}</code> · ${item.message}</li>`).join('')}</ol>`;
    alert.setAttribute('role','alert');
    $('.curation-content',dock).prepend(alert);
  }

  const masks = ['top', 'left', 'right', 'bottom'].map(side => {
    const mask = el('div', `curation-mask curation-mask-${side}`);
    mask.hidden = true;
    document.body.append(mask);
    return mask;
  });
  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'curation-route-arrow';
  routeArrow.setAttribute('aria-hidden', 'true');
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="curation-route-tip-2018" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-tip-2018)"/>';
  const routeCallout = el('div', 'curation-route-callout');
  routeCallout.hidden = true;
  routeCallout.setAttribute('aria-live', 'polite');
  const bank = el('aside', 'curation-bank curation-data-bank');
  bank.id = 'curation-bank';
  bank.hidden = true;
  bank.setAttribute('aria-label', 'Task A、B、C 證據庫');
  bank.innerHTML = `<div class="curation-bank-head"><div><h2>三項寫作證據庫</h2><p>只顯示已到達並確認可用的證據；Type 6 不會收入。</p></div><button type="button" id="curation-data-return" hidden>↩ 返回閱讀位置</button></div><div class="curation-bank-filters" role="group" aria-label="按任務篩選證據"><button type="button" data-evidence-filter="all">全部</button><button type="button" data-evidence-filter="A">Task A</button><button type="button" data-evidence-filter="B">Task B</button><button type="button" data-evidence-filter="C">Task C</button></div><div id="curation-bank-groups"></div>`;
  const bankGroups = $('#curation-bank-groups', bank);
  for (const task of ['A','B','C']) {
    const group = el('details', `curation-bank-${task}`);
    group.dataset.task = task;
    group.open = true;
    group.innerHTML = `<summary><span>Task ${task}</span><strong data-count>0 句</strong></summary><ol></ol>`;
    bankGroups.append(group);
  }
  document.body.append(stage, dock, bank, routeArrow, routeCallout);

  const writingWorkspace = el('section', 'paper-page curation-writing-workspace');
  writingWorkspace.id = 'curation-writing-workspace';
  writingWorkspace.hidden = true;
  writingWorkspace.setAttribute('aria-label', 'Stage 5 三篇寫作工作區');
  writingWorkspace.append(el('p','curation-writing-authority',`${stage5.label} · ${stage5.authority}`));
  const writingTaskNav = el('nav','curation-writing-task-nav');
  writingTaskNav.setAttribute('aria-label','切換三項寫作');
  for (const task of ['A','B','C']) {
    const button=el('button','',`Task ${task} · ${stage5.tasks[task].shortTitle}`);button.type='button';button.dataset.writingTask=task;writingTaskNav.append(button);
  }
  writingWorkspace.append(writingTaskNav);
  for (const task of ['A','B','C']) {
    const spec=stage5.tasks[task];
    const article=el('article','curation-writing-task');article.dataset.task=task;
    article.append(el('span','curation-writing-eyebrow',`TASK ${task} · FORMAL TASK ${spec.taskNumber}`),el('h2','',spec.title),el('p','curation-writing-source',`${spec.genre} · ${spec.length} · ${spec.sourcePages}`));
    const contract=el('dl','curation-writing-contract');
    for(const [label,value] of [['Writer',spec.writer],['Reader',spec.reader],['Purpose',spec.purpose],['Tone',spec.tone]]) contract.append(el('dt','',label),el('dd','',value));
    article.append(contract);
    const ledger=el('details','curation-writing-ledger');ledger.open=true;ledger.append(el('summary','',`已核實內容清單 · ${spec.ledger.length}/${spec.ledger.length}`));
    const ledgerList=el('ol');for(const row of spec.ledger) ledgerList.append(el('li','',`${row[0]} · ${row[1]} → ${row[2]}`));ledger.append(ledgerList);article.append(ledger);
    const planLabel=el('label','curation-writing-label','Planning notes / 構思與證據');planLabel.htmlFor=`curation-writing-plan-${task}`;
    const plan=document.createElement('textarea');plan.id=`curation-writing-plan-${task}`;plan.rows=7;plan.dataset.writingPlan=task;plan.setAttribute('aria-label',`Task ${task} planning notes`);
    const draftLabel=el('label','curation-writing-label','Your independent draft / 英文初稿');draftLabel.htmlFor=`curation-writing-draft-${task}`;
    const draft=document.createElement('textarea');draft.id=`curation-writing-draft-${task}`;draft.rows=18;draft.dataset.writingDraft=task;draft.setAttribute('aria-label',`Task ${task} independent draft`);
    const count=el('p','curation-writing-word-count','0 words');count.dataset.writingCount=task;
    article.append(planLabel,plan,draftLabel,draft,count);
    const checklist=el('fieldset','curation-writing-checklist');checklist.append(el('legend','',`Task ${task} proofreading checklist`));
    spec.checklist.forEach((text,index)=>{const label=el('label');const input=document.createElement('input');input.type='checkbox';input.dataset.writingCheck=task;input.value=String(index);label.append(input,document.createTextNode(` ${text}`));checklist.append(label);});article.append(checklist);
    const warning=el('div','curation-writing-model-warning');warning.dataset.modelWarning=task;warning.append(el('strong','','先寫後看'),el('p','','建議先完成自己的初稿，再查看 Approved benchmark。範文只用作核對內容、結構和語氣，不是唯一答案。'));
    const reveal=el('button','curation-writing-reveal','查看 Approved benchmark');reveal.type='button';reveal.dataset.revealModel=task;warning.append(reveal);article.append(warning);
    const model=el('details','curation-writing-model');model.dataset.modelTask=task;model.hidden=true;model.append(el('summary','',`Task ${task} · Approved benchmark · not an official HKEAA answer`));
    const modelBody=el('div','curation-writing-model-body');
    for(const modelUnit of spec.units){
      const tag=modelUnit.kind==='title'?'h2':modelUnit.kind==='heading'?'h3':modelUnit.kind==='subject'?'h3':modelUnit.kind==='salutation'||modelUnit.kind==='closing'||modelUnit.kind==='identity'?'p':'p';
      const node=el(tag,`curation-model-unit curation-model-${modelUnit.kind}`);
      node.dataset.modelUnit=modelUnit.id;node.tabIndex=-1;
      appendWritingMarkup(node,modelUnit,task);
      modelBody.append(node);
    }model.append(modelBody);article.append(model);
    const transfer=el('div','curation-writing-transfer');transfer.append(el('p','',`只會轉移 Task ${task} 的英文初稿至原卷答題欄；構思、checklist 及範文不會被複製。`));
    const transferButton=el('button','',`轉移 Task ${task} 初稿至原卷答題欄`);transferButton.type='button';transferButton.dataset.transferDraft=task;transfer.append(transferButton);article.append(transfer);
    writingWorkspace.append(article);
  }
  const writingCompletion=el('section','curation-writing-completion');writingCompletion.dataset.writingComplete='';writingCompletion.append(el('h2','','Stage 5 完成核對'),el('p','','三篇獨立草稿、內容清單、Approved benchmark 及原卷答題欄轉移已分開處理。完成後不會開啟其他階段。'));writingWorkspace.append(writingCompletion);
  const writingSubmissionRoot=el('section','curation-writing-submission-root');writingSubmissionRoot.hidden=true;writingWorkspace.append(writingSubmissionRoot);
  const reader=document.querySelector('#reader');
  const dataPages=reader?$$('.paper-page[data-kind="data"]',reader):[];
  const lastDataPage=dataPages.at(-1);
  if(lastDataPage)lastDataPage.insertAdjacentElement('afterend',writingWorkspace);
  else reader?.append(writingWorkspace);

  let writingBridgeMounted=false;
  async function ensureWritingBridge(activeTask){
    writingSubmissionRoot.hidden=false;
    if(writingBridgeMounted){const target=document.querySelector(`#paper3-task-${stage5.tasks[activeTask].taskNumber}`);if(target)target.open=true;return;}
    writingBridgeMounted=true;
    try{
      const {mountPaper3Writing}=await import('/paper3-writing-bridge.mjs?v=2018-part5-v1');
      const sources=Object.fromEntries(['A','B','C'].map(task=>[stage5.tasks[task].taskNumber,stage5.tasks[task].nativeFields.map(id=>document.getElementById(id)).filter(Boolean)]));
      mountPaper3Writing(writingSubmissionRoot,{year:2018,level:'b2',sources,activeTask:stage5.tasks[activeTask].taskNumber});
    }catch(error){writingSubmissionRoot.replaceChildren(el('p','curation-caution',`Writing Submission bridge 未能載入：${error.message}`));}
  }

  const writingPreview=el('section','curation-writing-preview');writingPreview.hidden=true;writingPreview.setAttribute('aria-label','Stage 5 原文證據預覽');
  writingPreview.innerHTML='<header><strong id="curation-writing-preview-title">原文證據</strong><button type="button" id="curation-writing-preview-close" aria-label="關閉原文證據預覽">×</button></header><div id="curation-writing-preview-body"></div>';
  document.body.append(writingPreview);

  const audio = new Audio('part-b-podcast.m4a');
  audio.preload = 'metadata';
  audio.setAttribute('aria-label', '2018 Part B The Classical podcast recording');
  const audioBar = el('section', 'curation-player');
  audioBar.hidden = true;
  audioBar.setAttribute('aria-label', '浮動錄音控制');
  audioBar.innerHTML = `<strong class="curation-player-title">會議錄音 · Podcast</strong><button type="button" class="curation-player-play" aria-label="播放錄音">▶</button><button type="button" class="curation-player-replay" aria-label="重聽目前答案">↻ 重聽</button><button type="button" class="curation-player-pins-toggle" aria-pressed="false">顯示停頓點</button><div class="curation-player-timeline"><input class="curation-player-seek" type="range" min="0" max="389.6" step="0.01" value="0" aria-label="錄音進度"><div class="curation-player-pins" aria-hidden="true" hidden></div></div><output class="curation-player-time">0:00 / 6:30</output><label class="curation-player-speed">速度 <select aria-label="播放速度"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>`;
  const cuePins = $('.curation-player-pins', audioBar);
  lesson.podcastCues.forEach(cue => {const pin=el('span','curation-player-pin');pin.style.left=`${cue.endpoint/lesson.recording.duration*100}%`;pin.title=`Cue ${cue.number} · ${cue.note}`;cuePins.append(pin);});

  const transcriptWindow = el('section', 'curation-transcript-window');
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label', '英中文錄音逐句稿');
  transcriptWindow.innerHTML = '<header class="curation-transcript-window-head"><strong>錄音稿 · 自由捲動</strong><button type="button" class="curation-transcript-translate" aria-pressed="false">中文對照</button><span>拖曳移動 · 四角調整大小</span></header><div class="curation-transcript-window-body" tabindex="0" aria-label="可自由捲動的英中文逐句稿"></div>';
  const transcriptBody = $('.curation-transcript-window-body', transcriptWindow);
  const transcriptSections = [
    {id:'company', title:'1 / 5 · Information about Griffin Workshop', from:24, to:44, task:null},
    {id:'funding', title:'2 / 5 · How to fund your game', from:45, to:82, task:'A'},
    {id:'first-game', title:'3 / 5 · Griffin Workshop’s first game', from:83, to:91, task:null},
    {id:'latest-game', title:'4 / 5 · Griffin Workshop’s latest game', from:92, to:105, task:null},
    {id:'latest-advice', title:'5 / 5 · Advice regarding the latest game', from:106, to:126, task:'C'}
  ];
  for (const sectionData of transcriptSections) {
    const section = el('section', 'curation-transcript-window-page');
    section.dataset.field = sectionData.id;
    const heading = el('h3', sectionData.task ? `curation-transcript-section-task task-${sectionData.task}` : 'curation-transcript-section-unused');
    if (sectionData.task) {
      heading.append(document.createTextNode(sectionData.title), el('span', 'curation-section-task-patch', `Task ${sectionData.task}`));
    } else {
      const ink = el('span', 'curation-pen-line', sectionData.title);
      heading.append(ink, el('span', 'curation-section-noise-patch', 'Type 6 · 不作 Task A / B / C'));
    }
    section.append(heading);
    for (const turn of lesson.transcriptTurns.filter(item => item.sourceIndex >= sectionData.from && item.sourceIndex <= sectionData.to)) {
      const row = el('div', 'speech curation-transcript-turn');
      row.id = turn.id;
      row.dataset.start = String(turn.start);
      row.dataset.end = String(turn.end);
      row.dataset.kind = turn.kind;
      if (turn.task) row.dataset.task = turn.task;
      row.classList.add(`curation-transcript-${turn.kind}`);
      if (turn.kind === 'strike') row.classList.add('curation-transcript-strike');
      const speaker = el('strong', 'speaker', `${turn.speaker}:`);
      const line = el('p'); line.lang = 'en';
      const translation = el('p', 'translation'); translation.lang = 'zh-Hant';
      if (turn.kind === 'strike') {
        line.append(el('span', 'curation-pen-line', turn.text));
        translation.append(el('span', 'curation-pen-line', turn.zh));
      } else {
        line.textContent = turn.text;
        translation.textContent = turn.zh;
      }
      const content = el('div', 'curation-transcript-content');
      content.append(line, translation);
      if (turn.task) content.append(el('span', `curation-transcript-task-patch task-${turn.task}`, `Task ${turn.task}`));
      row.append(speaker, content); section.append(row);
    }
    transcriptBody.append(section);
  }
  for (const corner of ['nw','ne','sw','se']) {const handle=el('span',`curation-resize-handle curation-resize-${corner}`);handle.dataset.resize=corner;transcriptWindow.append(handle);}
  document.body.append(audioBar, transcriptWindow);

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
    transcriptPointer = {corner, x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, width:rect.width, height:rect.height};
    transcriptWindow.dataset.moved = '1';
    transcriptWindow.setPointerCapture(event.pointerId);
  });
  transcriptWindow.addEventListener('pointermove', event => {
    if (!transcriptPointer) return;
    const dx = event.clientX - transcriptPointer.x;
    const dy = event.clientY - transcriptPointer.y;
    let {left, top, width, height} = transcriptPointer;
    if (!transcriptPointer.corner) {left += dx; top += dy;}
    else {
      if (transcriptPointer.corner.includes('e')) width += dx;
      if (transcriptPointer.corner.includes('s')) height += dy;
      if (transcriptPointer.corner.includes('w')) {width -= dx; left += dx;}
      if (transcriptPointer.corner.includes('n')) {height -= dy; top += dy;}
      width = Math.max(300, Math.min(width, innerWidth - 8));
      height = Math.max(180, Math.min(height, innerHeight - 8));
    }
    left = Math.max(4, Math.min(left, innerWidth - width - 4));
    top = Math.max(4, Math.min(top, innerHeight - height - 4));
    Object.assign(transcriptWindow.style, {left:`${left}px`, top:`${top}px`, width:`${width}px`, height:`${height}px`, right:'auto'});
    positionAudioPanels();
  });
  const endTranscriptPointer = () => {transcriptPointer = null;};
  transcriptWindow.addEventListener('pointerup', endTranscriptPointer);
  transcriptWindow.addEventListener('lostpointercapture', endTranscriptPointer);

  const transcriptTargets = new Map(lesson.transcriptTurns.map(turn => [turn.id, document.getElementById(turn.id)]));
  const cueForTranscript = new Map(lesson.podcastCues.map(cue => [cue.transcriptTarget, cue]));
  for (const step of podcastSteps) {
    step.cue = step.cueId ? cueById.get(step.cueId) : null;
    step.target = step.target ? $(step.target) : null;
    if (step.type === 'review') {
      const cue = lesson.podcastCues.find(item => item.field === step.field);
      step.transcriptTarget = cue ? transcriptTargets.get(cue.transcriptTarget) : null;
      step.target = step.transcriptTarget || step.target;
    } else if (step.cue) step.transcriptTarget = transcriptTargets.get(step.cue.transcriptTarget);
    if (!step.target) throw new Error(`Missing Part 3 target for ${step.id}`);
  }

  for (const field of lesson.listeningFields) {
    const textarea = $(field.selector); if (!textarea) continue;
    const block = textarea.closest('.note-block');
    if (block) {
      block.dataset.field = field.id;
      block.classList.add('curation-listening-field', field.task ? `curation-listening-field-task-${field.task}` : 'curation-listening-field-unused');
      const label = $('label', block);
      if (label && field.task) label.append(el('span', `curation-section-task-patch task-${field.task}`, `Task ${field.task}`));
      else if (label) {
        const ink = el('span', 'curation-pen-line');
        while (label.firstChild) ink.append(label.firstChild);
        label.append(ink, el('span', 'curation-section-noise-patch', 'Type 6 · 不作 Task A / B / C'));
      }
    }
    const output = el('div', 'curation-generated-note'); output.dataset.field = field.id; output.hidden = true;
    output.setAttribute('role', 'status'); output.setAttribute('aria-live', 'polite');
    textarea.insertAdjacentElement('afterend', output);
  }

  const dataStepForEvidence = new Map(dataSteps.filter(step => step.evidenceId).map(step => [step.evidenceId, step]));
  const mergeStableIds = (currentIds, ids) => [...new Set([...currentIds, ...ids])];

  function promoteStageOnePrerequisite() {
    state.completedIds = mergeStableIds(state.completedIds, steps.map(step => step.id));
    state.stageComplete = true;
  }

  function promoteStageTwoPrerequisite() {
    promoteStageOnePrerequisite();
    state.categoryCompletedIds = mergeStableIds(state.categoryCompletedIds, categories.map(step => step.id));
    state.stage2Complete = true;
  }

  function promoteStageThreePrerequisite() {
    promoteStageTwoPrerequisite();
    state.podcastCompletedIds = mergeStableIds(state.podcastCompletedIds, podcastSteps.map(step => step.id));
    state.heardCueIds = mergeStableIds(state.heardCueIds, lesson.podcastCues.map(cue => cue.id));
    state.transcriptReviewIds = mergeStableIds(state.transcriptReviewIds, podcastSteps.filter(step => step.type === 'review').map(step => step.id));
    rebuildGeneratedNoteState();
    state.stage3Complete = true;
  }

  function promoteStageFourPrerequisite() {
    promoteStageThreePrerequisite();
    state.dataCompletedIds = mergeStableIds(state.dataCompletedIds, dataSteps.map(step => step.id));
    state.dataVisitedIds = mergeStableIds(state.dataVisitedIds, dataSteps.map(step => step.id));
    for (const step of dataSteps) {
      if (step.evidenceId) {
        const item = evidenceById.get(step.evidenceId);
        if (item && !state.reachedEvidenceIds.includes(item.id)) state.reachedEvidenceIds.push(item.id);
        if (item?.addToBank && !state.evidenceBankIds.includes(item.id)) state.evidenceBankIds.push(item.id);
      }
      if (step.kind === 'sourceIntroduction' && !state.sourceStamps[step.sourceId]) {
        const source = sourceById.get(step.sourceId);
        state.sourceStamps[step.sourceId] = {originalTasks:[...source.provisional],revisedTasks:null,status:'provisional',stepId:step.id};
      }
      if (step.classificationRevision) {
        const category = state.categorySelections[step.classificationRevision.categoryId];
        state.classificationRevisions[step.classificationRevision.categoryId] = {
          originalTasks:[...(state.classificationRevisions[step.classificationRevision.categoryId]?.originalTasks || category?.originalTasks || step.classificationRevision.from)],
          revisedTasks:[...step.classificationRevision.to],level:step.classificationRevision.level,
          causeStepId:step.id,updated:state.classificationRevisions[step.classificationRevision.categoryId]?.updated || Date.now()
        };
        const stamp = state.sourceStamps[step.sourceId] || {originalTasks:[...step.classificationRevision.from]};
        state.sourceStamps[step.sourceId] = {...stamp,revisedTasks:[...step.classificationRevision.to],status:'revised',stepId:step.id};
      }
    }
    state.detourState = null;
    state.dataReturnStepId = null;
    state.bankRevisitEvidenceId = null;
    state.stage4Complete = true;
  }

  function promotePriorStages(targetStage) {
    const targetIndex = STAGE_IDS.indexOf(targetStage);
    if (targetIndex >= 1) promoteStageOnePrerequisite();
    if (targetIndex >= 2) promoteStageTwoPrerequisite();
    if (targetIndex >= 3) promoteStageThreePrerequisite();
    if (targetIndex >= 4) promoteStageFourPrerequisite();
  }

  promotePriorStages(state.currentStage);
  const nativeTranslationToggle = $('#toggle-zh');
  if (nativeTranslationToggle) {
    nativeTranslationToggle.checked = state.translationPreference;
    document.body.classList.toggle('hide-zh', !state.translationPreference);
  }

  const dataCutoff = () => state.currentStage === 'data'
    ? (dataById.get(state.dataStepId) || dataSteps[0]).index
    : state.stage4Complete ? dataSteps.length - 1 : -1;

  function syncDataMarks() {
    const cutoff = dataCutoff();
    const active = state.currentStage === 'data' ? dataById.get(state.dataStepId) : null;
    $$('.curation-data-mark').forEach(mark => {
      const stepIndex = Number(mark.dataset.dataStepIndex);
      const visible = cutoff >= 0 && stepIndex <= cutoff;
      mark.classList.toggle('is-revealed', visible);
      mark.classList.toggle('is-current', active?.target === mark);
      mark.setAttribute('aria-hidden', String(!visible));
    });
  }

  function projectedSourceTasks(source, cutoff) {
    const revisionStep = dataSteps.find(step => step.classificationRevision && step.sourceId === source.id);
    if (revisionStep && revisionStep.index <= cutoff) return {tasks:[...revisionStep.classificationRevision.to], status:'revised'};
    const revisionPending = source.provisional.length !== source.revised.length || source.provisional.some(task => !source.revised.includes(task));
    if (revisionPending) return {tasks:[...source.provisional], status:'provisional'};
    const confirmed = dataSteps.some(step => step.sourceId === source.id && step.evidenceId && step.type >= 1 && step.type <= 3 && step.index < cutoff);
    return {tasks:[...source.provisional], status:confirmed?'confirmed':'provisional'};
  }

  function syncSourceStamps() {
    $$('.curation-source-stamp').forEach(stamp => stamp.remove());
    const cutoff = dataCutoff();
    if (cutoff < 0) return;
    for (const source of stage4.sources.filter(item => !item.indirect)) {
      const intro = dataSteps.find(step => step.kind === 'sourceIntroduction' && step.sourceId === source.id);
      if (!intro || intro.index > cutoff) continue;
      const projected = projectedSourceTasks(source, cutoff);
      const taskLabel = projected.tasks.length ? projected.tasks.map(task => `Task ${task}`).join(' + ') : '未確定';
      const prefix = projected.status === 'revised' ? '已修訂' : projected.status === 'confirmed' ? '已確認' : '暫定';
      const stamp = el('span', `curation-source-stamp is-${projected.status} ${projected.tasks.map(task => `task-${task}`).join(' ')}`, `${prefix} · ${taskLabel}`);
      stamp.dataset.sourceId = source.id;
      stamp.setAttribute('aria-label', `${source.title}：${prefix}分類 ${taskLabel}`);
      const root = $(source.selector);
      ($('h2', root) || root)?.append(stamp);
    }
  }

  function visibleEvidenceBankIds() {
    if (state.currentStage === 'writing') {
      return [...stage4.evidence.filter(item => item.addToBank), ...stage4.importedEvidence].map(item => item.id);
    }
    const cutoff = dataCutoff();
    return state.evidenceBankIds.filter(id => {
      const item = evidenceById.get(id);
      if (!item) return false;
      if (item.imported) return true;
      const origin = dataStepForEvidence.get(id);
      return !!origin && origin.index <= cutoff;
    });
  }

  function writingUsedEvidenceIds(task) {
    const cutoff = writingById.get(state.writingTaskStepIds[task])?.index ?? -1;
    return new Set(writingSteps
      .filter(step => step.task === task && step.type === 'model' && step.index <= cutoff)
      .flatMap(step => writingUnitById.get(step.unitId)?.evidence || []));
  }

  function renderEvidenceBank() {
    const ids = visibleEvidenceBankIds();
    const filter = state.evidenceFilter;
    for (const task of ['A','B','C']) {
      const group = $(`.curation-bank-${task}`, bank);
      const list = $('ol', group);
      list.replaceChildren();
      const taskIds = ids.filter(id => evidenceById.get(id)?.task === task);
      const usedIds = state.currentStage === 'writing' ? writingUsedEvidenceIds(task) : new Set();
      for (const id of taskIds) {
        const item = evidenceById.get(id);
        const source = sourceById.get(item.sourceId);
        const row = el('li', `curation-bank-entry curation-bank-entry-${task}`);
        row.dataset.evidenceId = id;
        if (item.imported) row.classList.add('is-imported');
        const activeWritingUnit=state.currentStage==='writing'&&current().unitId?writingUnitById.get(current().unitId):null;
        if(usedIds.has(id))row.classList.add('is-writing-used');
        if(usedIds.has(id)&&activeWritingUnit?.evidence.includes(id))row.classList.add('is-writing-used-new');
        const button = el('button');
        button.append(el('span','curation-bank-ink',item.bankText || item.phrase));
        button.type = 'button';
        button.dataset.revisitEvidence = id;
        button.setAttribute('aria-label', `重看 ${source?.title || '來源'}：${item.bankText || item.phrase}`);
        row.append(button, el('small', '', `${item.imported?'Part 3 已聽證據':'Data File'} · 第 ${item.page} 頁 · ${stage4.labels[item.type]}`));
        if (item.paraphrase) row.append(el('small', 'curation-bank-note', '需轉述，不宜逐字照抄'));
        list.append(row);
      }
      $('[data-count]', group).textContent = `${taskIds.length} 句`;
      group.hidden = filter !== 'all' && filter !== task;
    }
    $$('[data-evidence-filter]', bank).forEach(button => {
      const active = button.dataset.evidenceFilter === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const returnButton = $('#curation-data-return', bank);
    returnButton.hidden = !state.dataReturnStepId;
    if (state.dataReturnStepId) {
      const step = dataById.get(state.dataReturnStepId);
      returnButton.textContent = `↩ 返回：${step?.title || '原閱讀位置'}`;
    }
  }

  function evidenceRevisitTarget(item) {
    if (!item) return null;
    const origin = dataStepForEvidence.get(item.id);
    if (origin?.target) return origin.target;
    if (item.task === 'A') return $('#page-3 .note-block:nth-of-type(2)');
    if (item.task === 'C') return $('#page-3 .note-block:nth-of-type(5)');
    return $(sourceById.get(item.sourceId)?.selector || '');
  }

  let helpOpen = false;
  let revisionOpen = false;
  let renderToken = 0;
  const current = () => state.currentStage === 'writing'
    ? writingById.get(state.writingStepId) || writingSteps[0]
    : state.currentStage === 'data'
    ? dataById.get(state.dataStepId) || dataSteps[0]
    : state.currentStage === 'podcast'
    ? podcastById.get(state.podcastStepId) || podcastSteps[0]
    : state.currentStage === 'categorize'
      ? categoryById.get(state.categoryStepId) || categories[0]
      : stepById.get(state.currentStepId) || steps[0];
  const currentSequence = () => state.currentStage === 'writing' ? writingSteps : state.currentStage === 'data' ? dataSteps : state.currentStage === 'podcast' ? podcastSteps : state.currentStage === 'categorize' ? categories : steps;

  function setCurrent(index, focus = true, rewindAudio = false) {
    if (state.currentStage === 'podcast') audio.pause();
    const sequence = currentSequence();
    const step = sequence[Math.max(0, Math.min(index, sequence.length - 1))];
    if (state.currentStage === 'podcast') {
      state.podcastStepId = step.id;
      if (rewindAudio) {
        armedCue = null;
        replayCue = null;
        audio.currentTime = step.cue ? step.cue.replayStart : 0;
      }
    }
    else if (state.currentStage === 'writing') {
      state.writingStepId = step.id;
      if (step.task) state.writingTaskStepIds[step.task] = step.id;
      if (!state.writingVisitedIds.includes(step.id)) state.writingVisitedIds.push(step.id);
    }
    else if (state.currentStage === 'data') {
      state.dataStepId = step.id;
      if (!state.dataVisitedIds.includes(step.id)) state.dataVisitedIds.push(step.id);
    }
    else if (state.currentStage === 'categorize') state.categoryStepId = step.id;
    else state.currentStepId = step.id;
    helpOpen = false;
    revisionOpen = false;
    render(focus);
  }

  function setStage(id, focus = true) {
    if (!STAGE_IDS.includes(id)) return;
    audio.pause();
    promotePriorStages(id);
    state.currentStage = id;
    helpOpen = false;
    revisionOpen = false;
    render(focus);
  }

  function syncMarks() {
    const cutoff = state.currentStage === 'instruction' ? current().index : steps.length - 1;
    $$('.curation-mark').forEach(mark => {
      const visible = Number(mark.dataset.stepIndex) <= cutoff;
      mark.classList.toggle('is-revealed', visible);
      mark.setAttribute('aria-pressed', String(mark.dataset.stepId === current().id));
    });
    $$('#page-4 [data-curation-task]').forEach(paragraph => {
      paragraph.classList.toggle('curation-task-revealed', !!$('.curation-mark.is-revealed', paragraph));
    });
  }

  function syncCategoryStamps() {
    $$('.curation-category-stamp').forEach(item => item.remove());
    if (STAGE_IDS.indexOf(state.currentStage) < STAGE_IDS.indexOf('categorize')) return;
    const cutoff = state.currentStage === 'categorize' ? current().index : categories.length - 1;
    for (const step of categories.filter(item => !item.final && item.index <= cutoff)) {
      const selection = state.categorySelections[step.id];
      const label = selection.uncertain || !selection.currentTasks.length ? '未確定' : selection.currentTasks.map(task => `Task ${task}`).join(' + ');
      const stamp = el('span', `curation-category-stamp ${selection.uncertain ? 'is-uncertain' : selection.currentTasks.map(task => `task-${task}`).join(' ')}`, label);
      stamp.dataset.categoryId = step.id;
      step.target.append(stamp);
    }
  }

  function clearRouteStamps() {
    $$('.curation-route-stamp').forEach(item => item.remove());
  }

  function syncRoute(step) {
    clearRouteStamps();
    const isDataRoute = step.kind === 'routeVisit' || step.kind === 'routeReturn';
    if ((!step.sourceJump && !isDataRoute) || !step.target?.isConnected) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const stamp = el('span', `curation-route-stamp curation-route-stamp-${step.task || 'hint'}`, isDataRoute ? (step.kind === 'routeVisit' ? `Detour · Task ${step.task || '—'}` : 'Return · 原閱讀位置') : `Task ${step.task || '—'} · 只定位來源`);
    step.target.append(stamp);

    const target = step.target.getBoundingClientRect();
    const dockRect = dock.getBoundingClientRect();
    if (!target.width || target.bottom < 150 || target.top > innerHeight - 60) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const startX = Math.min(innerWidth - 20, dockRect.right + 8);
    const startY = Math.max(170, Math.min(innerHeight - 70, dockRect.top + 160));
    const endX = Math.max(startX + 30, target.left - 8);
    const endY = Math.max(160, Math.min(innerHeight - 70, target.top + target.height / 2));
    routeArrow.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    routeArrow.querySelector('.curation-route-path').setAttribute('d', `M ${startX} ${startY} C ${startX + 60} ${startY}, ${endX - 60} ${endY}, ${endX} ${endY}`);
    routeArrow.removeAttribute('hidden');
    routeArrow.classList.remove('is-drawing');
    if (!reducedMotion()) {
      void routeArrow.getBoundingClientRect();
      routeArrow.classList.add('is-drawing');
    }
    routeCallout.replaceChildren(el('strong', '', `Data File 第 ${step.page} 頁`), el('span', '', step.title.replace('來源路線 · ', '')));
    routeCallout.style.left = `${Math.max(startX + 20, Math.min(innerWidth - 260, target.left - 8))}px`;
    routeCallout.style.top = `${Math.max(158, target.top - 58)}px`;
    routeCallout.hidden = false;
  }

  function setMask(mask, top, left, width, height) {
    Object.assign(mask.style, {
      top: `${Math.max(0, top)}px`, left: `${Math.max(0, left)}px`,
      width: `${Math.max(0, width)}px`, height: `${Math.max(0, height)}px`
    });
  }

  function spotlight() {
    const activeStep = current();
    syncRoute(activeStep);
    const revisitTarget = state.currentStage === 'data' ? evidenceRevisitTarget(evidenceById.get(state.bankRevisitEvidenceId)) : null;
    const step = revisitTarget ? {...activeStep, target:revisitTarget} : activeStep;
    if (!state.open || !state.spotlight || !step.target?.isConnected) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const rect = step.target.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.bottom < stage.getBoundingClientRect().bottom + 8 || rect.top > innerHeight - 16) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const pad = 10;
    const left = Math.max(0, rect.left - pad);
    const top = Math.max(0, rect.top - pad);
    const right = Math.min(innerWidth, rect.right + pad);
    const bottom = Math.min(innerHeight, rect.bottom + pad);
    masks.forEach(mask => { mask.hidden = false; });
    setMask(masks[0], 0, 0, innerWidth, top);
    setMask(masks[1], top, 0, left, bottom - top);
    setMask(masks[2], top, right, innerWidth - right, bottom - top);
    setMask(masks[3], bottom, 0, innerWidth, innerHeight - bottom);
  }

  function focusSource(step) {
    if (!step.target?.isConnected) return;
    if (state.currentStage === 'podcast' && step.transcriptTarget) {
      const top = step.transcriptTarget.offsetTop - 54;
      transcriptBody.scrollTo({top: Math.max(0, top), behavior: reducedMotion() ? 'auto' : 'smooth'});
      if (step.type === 'review') {spotlight(); return;}
    }
    const page = step.target.closest('.paper-page');
    if (page?.hidden) $('[data-filter="all"]')?.click();
    const token = ++renderToken;
    const position = () => {
      if (token !== renderToken) return;
      const stableDataFocus = state.currentStage === 'data';
      const anchor = innerWidth >= 1100 ? 220 : 155;
      const alignDataTarget = () => {
        const delta = step.target.getBoundingClientRect().top - anchor;
        if (Math.abs(delta) > .5) scrollTo({top:Math.max(0,scrollY+delta),behavior:'instant'});
      };
      if (stableDataFocus) alignDataTarget();
      else {
        const rect = step.target.getBoundingClientRect();
        scrollTo({top:Math.max(0,scrollY+rect.top-anchor),behavior:'instant'});
      }
      let until = performance.now() + (stableDataFocus ? 900 : 80);
      const follow = () => {
        if (token !== renderToken) return;
        if (stableDataFocus) alignDataTarget();
        spotlight();
        if (performance.now() < until) requestAnimationFrame(follow);
      };
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(position);
  }

  const fmtTime = value => {const n=Math.max(0,Math.floor(Number.isFinite(value)?value:0));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
  const cueStepFor = cueId => podcastSteps.find(step => step.cueId === cueId);
  let armedCue = null;
  let replayCue = null;
  let cueMonitor = 0;
  let transcriptAutoTarget = null;

  function positionAudioPanels() {
    if (audioBar.hidden) return;
    const r = stage.getBoundingClientRect();
    const left = innerWidth < 1100 ? 8 : Math.max(8, dock.getBoundingClientRect().right + 12);
    const right = innerWidth < 1100 ? 8 : Math.max(8, innerWidth - transcriptWindow.getBoundingClientRect().left + 12);
    Object.assign(audioBar.style, {top:`${Math.ceil(r.bottom+8)}px`,left:`${left}px`,right:`${right}px`});
    if (!transcriptWindow.dataset.moved) transcriptWindow.style.top = `${Math.min(innerHeight-220,Math.ceil(r.bottom+audioBar.getBoundingClientRect().height+18))}px`;
  }

  function podcastProjectionTime() {
    if (state.currentStage === 'podcast') return audio.currentTime || 0;
    return Math.max(0, ...lesson.podcastCues.filter(cue => state.heardCueIds.includes(cue.id)).map(cue => cue.endpoint));
  }

  function visibleCueIds() {
    if (state.currentStage !== 'podcast' || state.stage3Complete) return new Set(state.heardCueIds);
    const cutoff = podcastProjectionTime();
    return new Set(state.heardCueIds.filter(id => (cueById.get(id)?.endpoint ?? Infinity) <= cutoff + .15));
  }

  function rebuildGeneratedNoteState() {
    for (const field of lesson.listeningFields) {
      state.generatedNotes[field.id] = lesson.podcastCues
        .filter(cue => cue.field === field.id && state.heardCueIds.includes(cue.id))
        .map(cue => cue.note)
        .join('\n');
    }
  }

  function cueFollowingTime(time) {
    return lesson.podcastCues.find(cue => cue.endpoint > time + .06) || lesson.podcastCues.at(-1);
  }

  function projectManualSeek(time, previousTime) {
    const reached = lesson.podcastCues.filter(cue => cue.endpoint <= time + .06 && !state.heardCueIds.includes(cue.id));
    for (const cue of reached) {
      state.heardCueIds.push(cue.id);
      const step = cueStepFor(cue.id);
      if (step && !state.podcastCompletedIds.includes(step.id)) state.podcastCompletedIds.push(step.id);
    }
    if (reached.length) rebuildGeneratedNoteState();
    const nextCue = cueFollowingTime(time);
    const nextStep = nextCue && cueStepFor(nextCue.id);
    if (nextStep) state.podcastStepId = nextStep.id;
    armedCue = null;
    replayCue = null;
    syncGeneratedNotes();
    syncPlayer();
    const direction = time < previousTime - .06 ? '倒退' : time > previousTime + .06 ? '快轉' : '移至';
    const suffix = reached.length
      ? `；補上 ${reached.length} 項已越過論點`
      : direction === '倒退' ? '；播放頭以後的論點已暫時收起' : '；論點顯示已按播放位置更新';
    render(false);
    persist(`已${direction}至 ${fmtTime(time)}${suffix}`);
  }

  function syncGeneratedNotes() {
    const visible = visibleCueIds();
    for (const field of lesson.listeningFields) {
      const output = $(`.curation-generated-note[data-field="${field.id}"]`); if (!output) continue;
      const notes = lesson.podcastCues.filter(cue => cue.field === field.id && visible.has(cue.id)).map(cue => cue.note);
      output.hidden = !notes.length;
      output.replaceChildren();
      if (notes.length) {
        output.append(el('strong','',`已生成筆記 · ${notes.length}`));
        const list=document.createElement('ul');notes.forEach(note=>list.append(el('li','',note)));output.append(list);
      }
    }
  }

  function syncTranscript() {
    const visible = visibleCueIds();
    const reached = podcastProjectionTime();
    let active = null;
    for (const turn of lesson.transcriptTurns) {
      const row = transcriptTargets.get(turn.id); if (!row) continue;
      const answerCue = cueForTranscript.get(turn.id);
      const endpointReached = turn.end <= reached + .08;
      const heardAnswer = !!answerCue && visible.has(answerCue.id);
      const usefulReached = endpointReached && turn.kind !== 'strike';
      row.classList.toggle('is-revealed', endpointReached);
      row.classList.toggle('is-heard-answer', usefulReached);
      row.classList.toggle('is-future-answer', turn.kind !== 'strike' && !usefulReached);
      row.classList.toggle('is-task-A', usefulReached && turn.kind === 'A');
      row.classList.toggle('is-task-B', usefulReached && turn.kind === 'B');
      row.classList.toggle('is-task-C', usefulReached && turn.kind === 'C');
      row.classList.toggle('is-listening-only', usefulReached && turn.kind === 'listening');
      row.classList.toggle('is-cue-endpoint', heardAnswer);
      row.dataset.reached = String(turn.start <= reached + .08);
      const isActive = audio.currentTime >= turn.start && audio.currentTime < turn.end + .08;
      row.classList.toggle('is-active', isActive);
      if (isActive) active = row;
    }
    for (const field of lesson.listeningFields) {
      const fieldReached = lesson.podcastCues.some(cue => cue.field === field.id && visible.has(cue.id));
      $(`.curation-listening-field[data-field="${field.id}"]`)?.classList.toggle('is-revealed', fieldReached);
      $(`.curation-transcript-window-page[data-field="${field.id}"]`)?.classList.toggle('is-revealed', fieldReached);
    }
    if (transcriptAutoTarget) {
      transcriptBody.scrollTo({top:Math.max(0,transcriptAutoTarget.offsetTop-54),behavior:reducedMotion()?'auto':'smooth'});
      transcriptAutoTarget = null;
    }
    return active;
  }

  function syncPlayer() {
    $('.curation-player-play',audioBar).textContent = audio.paused ? '▶' : '❚❚';
    $('.curation-player-play',audioBar).setAttribute('aria-label', audio.paused ? '播放錄音' : '暫停錄音');
    const seek=$('.curation-player-seek',audioBar);seek.max=String(audio.duration||lesson.recording.duration);seek.value=String(Math.min(audio.currentTime,Number(seek.max)));
    $('.curation-player-time',audioBar).textContent=`${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration||lesson.recording.duration)}`;
    const visible = visibleCueIds();
    $$('.curation-player-pin',cuePins).forEach((pin,index)=>pin.classList.toggle('is-heard',visible.has(lesson.podcastCues[index].id)));
    syncTranscript();
  }

  function completeCue(cue) {
    audio.pause();
    audio.currentTime = cue.endpoint;
    armedCue = null; replayCue = null;
    if (!state.heardCueIds.includes(cue.id)) state.heardCueIds.push(cue.id);
    const cueStep=cueStepFor(cue.id);
    if (cueStep) {
      promotePriorStages('podcast');
      state.currentStage='podcast';state.podcastStepId=cueStep.id;
      if (!state.podcastCompletedIds.includes(cueStep.id)) state.podcastCompletedIds.push(cueStep.id);
    }
    const notes=lesson.podcastCues.filter(item=>item.field===cue.field&&state.heardCueIds.includes(item.id)).map(item=>item.note);
    state.generatedNotes[cue.field]=notes.join('\n');
    transcriptAutoTarget=transcriptTargets.get(cue.transcriptTarget);
    persist(`Cue ${cue.number} 已聽到 · ${fmtTime(cue.endpoint)} 自動暫停`);
    render(false);
    $(lesson.listeningFields.find(field=>field.id===cue.field)?.selector)?.focus({preventScroll:true});
  }

  function monitorCue() {
    cancelAnimationFrame(cueMonitor);
    if (!audio.paused && armedCue && audio.currentTime >= armedCue.endpoint - Math.max(.08,.05*audio.playbackRate)) completeCue(armedCue);
    if (!audio.paused) cueMonitor=requestAnimationFrame(monitorCue);
  }

  function chooseNormalCue() {
    return lesson.podcastCues.find(cue=>cue.endpoint>audio.currentTime+.08) || null;
  }

  function playNormal() {
    armedCue=chooseNormalCue();replayCue=null;
    if (!armedCue) {
      persist('目前位置之後沒有答案點；錄音會播放至結尾。');
      audio.play().then(monitorCue).catch(()=>persist('錄音未能播放；請再按播放。'));
      return;
    }
    audio.play().then(monitorCue).catch(()=>persist('錄音未能播放；請再按播放。'));
  }

  function replayCurrentCue() {
    const cue=current()?.cue;if(!cue){persist('請先跳至一個 Cue 步驟再使用重聽。');return;}
    audio.pause();audio.currentTime=cue.replayStart;armedCue=cue;replayCue=cue;
    transcriptAutoTarget=transcriptTargets.get(cue.transcriptTarget);syncPlayer();
    audio.play().then(monitorCue).catch(()=>persist('錄音未能重聽；請再試。'));
  }

  function syncAudioPanels() {
    const visible=state.open&&state.currentStage==='podcast';audioBar.hidden=!visible;transcriptWindow.hidden=!visible;document.body.classList.toggle('curation-podcast-active',visible);
    if (visible){syncTranscriptTranslation();positionAudioPanels();syncPlayer();syncGeneratedNotes();}
    else audio.pause();
  }

  function appendAuthorityAnalysis(container, record) {
    const card = el('section', 'curation-authority-analysis');
    card.dataset.analysisId = record.id;
    card.append(el('p', 'curation-authority-kicker', `完整原稿分析（逐字保留） · authority lines ${record.authorityLine}–${record.authorityEndLine}`));
    card.append(el('h3', 'curation-authority-heading', record.heading));

    const details = el('dl', 'curation-authority-details');
    const rows = record.mode === 'visual'
      ? [['Visual observation', record.visualObservation], ['中文說明', record.chineseDescription], ['類型', record.originalType], ['作答決定', record.answerDecision]]
      : [['Excerpt', record.excerpt], ['中文翻譯', record.chineseTranslation], ['類型', record.originalType], ['作答決定', record.answerDecision]];
    for (const [label, value] of rows) details.append(el('dt', '', label), el('dd', '', value));
    card.append(details);

    const analysis = el('div', 'curation-authority-points');
    for (const [label, value] of [
      ['這句在說甚麼', record.whatItSays],
      ['這句有甚麼用', record.whyUseful],
      ['為甚麼採用這個作答決定', record.whyDecision],
      ['答案可以怎樣處理', record.answerHandling]
    ]) {
      const item = el('section', 'curation-authority-point');
      item.append(el('h4', '', label), el('p', '', value));
      analysis.append(item);
    }
    card.append(analysis);
    container.append(card);
  }

  const wordCount = value => (String(value).trim().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;

  function writingStepTarget(step) {
    if (step.type === 'complete') return $('[data-writing-complete]', writingWorkspace);
    const article=$(`.curation-writing-task[data-task="${step.task}"]`,writingWorkspace);
    if (!article) return writingWorkspace;
    if (step.type === 'contract') return $('.curation-writing-contract',article);
    if (step.type === 'ledger') return $('.curation-writing-ledger',article);
    if (step.type === 'plan') return $('[data-writing-plan]',article);
    if (step.type === 'draft') return $('[data-writing-draft]',article);
    if (step.type === 'check') return $('.curation-writing-checklist',article);
    if (step.type === 'reveal') return $('.curation-writing-model-warning',article);
    if (step.type === 'transfer') return $('.curation-writing-transfer',article);
    if (step.type === 'submission') return document.querySelector(`#paper3-task-${stage5.tasks[step.task].taskNumber}`) || $('.curation-writing-transfer',article);
    if (step.unitId) return $(`[data-model-unit="${step.unitId}"]`,article) || article;
    return article;
  }

  function renderWritingWorkspace(step) {
    const active=state.currentStage==='writing';
    writingWorkspace.hidden=!active;
    writingPreview.hidden=true;
    document.body.classList.toggle('curation-writing-active',active);
    if(!active)return;
    const activeTask=step.task || 'C';
    $$('[data-writing-task]',writingTaskNav).forEach(button=>{const on=button.dataset.writingTask===activeTask;button.classList.toggle('active',on);button.setAttribute('aria-pressed',String(on));});
    $$('.curation-writing-task',writingWorkspace).forEach(article=>{const show=article.dataset.task===activeTask&&step.type!=='complete';article.hidden=!show;});
    $('[data-writing-complete]',writingWorkspace).hidden=step.type!=='complete';
    writingSubmissionRoot.hidden=step.type!=='submission';
    if(step.type==='submission')ensureWritingBridge(step.task);
    for(const task of ['A','B','C']){
      const article=$(`.curation-writing-task[data-task="${task}"]`,writingWorkspace);
      const plan=$('[data-writing-plan]',article),draft=$('[data-writing-draft]',article);
      if(document.activeElement!==plan)plan.value=state.writingPlans[task];
      if(document.activeElement!==draft)draft.value=state.writingDrafts[task];
      $(`[data-writing-count="${task}"]`,article).textContent=`${wordCount(state.writingDrafts[task])} words · guide ${stage5.tasks[task].length}`;
      $$(`[data-writing-check="${task}"]`,article).forEach(input=>input.checked=state.writingChecklist[task].includes(Number(input.value)));
      const explicitlyRevealed=state.modelReveal[task];
      const directModelView=step.task===task&&['model','source','return','transfer','submission'].includes(step.type);
      const modelVisible=explicitlyRevealed||directModelView;const model=$(`[data-model-task="${task}"]`,article);model.hidden=!modelVisible;if(modelVisible&&['model','source','return'].includes(step.type)&&step.task===task)model.open=true;
      const reveal=$(`[data-reveal-model="${task}"]`,article);reveal.textContent=explicitlyRevealed?'Approved benchmark 已開啟':'查看 Approved benchmark';reveal.setAttribute('aria-pressed',String(explicitlyRevealed));
      const taskCutoff=writingById.get(state.writingTaskStepIds[task])?.index??-1;
      $$('.curation-model-unit',article).forEach(node=>node.classList.toggle('is-revealed',(writingModelStepByUnitId.get(node.dataset.modelUnit)?.index??Infinity)<=taskCutoff));
    }
    $$('.curation-model-unit',writingWorkspace).forEach(node=>node.classList.toggle('is-current',node.dataset.modelUnit===step.unitId));
    step.target=writingStepTarget(step);
    if(step.type==='source'){
      const unit=writingUnitById.get(step.unitId);writingPreview.hidden=false;
      $('#curation-writing-preview-title').textContent=`Task ${step.task} · ${step.unitId} · 原文證據`;
      const body=$('#curation-writing-preview-body');body.replaceChildren();
      body.append(el('blockquote','',unit.text));
      for(const id of unit.evidence){const item=evidenceById.get(id);const source=sourceById.get(item?.sourceId);const card=el('article','curation-writing-evidence-card is-writing-source-used is-writing-source-new');card.dataset.writingEvidence=id;const phrase=el('p');phrase.append(el('span','curation-writing-source-ink',item?.phrase||item?.bankText||id));card.append(el('strong','',`${source?.title||'Verified podcast notes'} · 第 ${item?.page||'—'} 頁`),phrase,el('small','',item?.bankText||''));body.append(card);}
      step.target=writingPreview;
    }
  }

  function render(focus = true) {
    if (!state.open) return;
    const step = current();
    const isCategory = state.currentStage === 'categorize';
    const isPodcast = state.currentStage === 'podcast';
    const isData = state.currentStage === 'data';
    const isWriting = state.currentStage === 'writing';
    const sequence = currentSequence();
    renderWritingWorkspace(step);
    syncMarks();
    syncCategoryStamps();
    syncDataMarks();
    syncSourceStamps();
    bank.hidden = !isData && !isWriting;
    if(isWriting){$('.curation-bank-head h2',bank).textContent='三項寫作證據庫';$('.curation-bank-head p',bank).textContent='完整證據清單；紅線＝範文已使用的內容點，不代表淘汰。範文內淡紫色＝可學句式；Data File 的 Type 6 紅線才表示不採用。';}
    else {$('.curation-bank-head h2',bank).textContent='三項寫作證據庫';$('.curation-bank-head p',bank).textContent='只顯示已到達並確認可用的證據；Type 6 不會收入。';}
    document.body.classList.toggle('curation-data-active', isData);
    $$('.curation-target').forEach(target => target.classList.remove('curation-target'));
    if (step.target) {
      step.target.classList.add('curation-target');
      step.target.dataset.curationCurrent = isCategory ? 'category' : isPodcast ? (step.cue?.task || 'neutral') : isData ? (step.task || `type-${step.type || 5}`) : step.task || (step.kind === 'noise' ? 'neutral' : 'hint');
    }

    const doneCount = isWriting ? state.writingCompletedIds.length : isData ? state.dataCompletedIds.length : isPodcast ? state.podcastCompletedIds.length : isCategory ? state.categoryCompletedIds.length : state.completedIds.length;
    const completion={instruction:state.stageComplete,categorize:state.stage2Complete,podcast:state.stage3Complete,data:state.stage4Complete,writing:state.stage5Complete};
    const stageNumber={instruction:1,categorize:2,podcast:3,data:4,writing:5};
    $$('.curation-stage-item', stage).forEach(item => {
      const id=item.dataset.stage,index=stageNumber[id];
      item.classList.toggle('active',id===state.currentStage);item.classList.toggle('done',completion[id]);
      if(id===state.currentStage)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');
      item.disabled=false;
      item.setAttribute('aria-disabled','false');
      $('.curation-stage-dot',item).textContent=completion[id]?'✓':String(index);
      const count=$('.curation-stage-count',item);
      count.textContent=completion[id]?'完成':id===state.currentStage?`${step.index+1}/${sequence.length}`:'可前往';
    });
    $('.curation-stage-fill', stage).style.width = state.stage5Complete ? '100%' : state.stage4Complete ? '80%' : state.stage3Complete ? '60%' : state.stage2Complete ? '40%' : state.stageComplete ? '20%' : '0%';

    $('#curation-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-step-count').textContent = `${step.index + 1} / ${sequence.length} · ${doneCount} 已完成`;
    $('#curation-progress').max = sequence.length;
    $('#curation-progress').value = doneCount;
    $('#curation-progress').setAttribute('aria-label', `Part ${isWriting?5:isData?4:isPodcast?3:isCategory?2:1} 完成進度`);
    $('#curation-part-label').textContent = isWriting ? 'PART 5' : isData ? 'PART 4' : isPodcast ? 'PART 3' : isCategory ? 'PART 2' : 'PART 1';
    $('#curation-stage-label').textContent = `Stage ${isWriting?5:isData?4:isPodcast?3:isCategory?2:1} / 5`;
    $('#curation-chapter').textContent = isWriting ? '先規劃和寫自己的初稿，再核對 Approved benchmark、逐句證據及原卷答題欄。' : isData ? '按來源次序逐句取證；追蹤更新、淘汰舊資料，並把真正可用證據收入右側證據庫。' : isPodcast ? '聽到答案點才停下；分清更正、最後決定與筆記欄目。' : isCategory ? '先按標題與 Part 1 任務地圖暫分；讀正文後仍可修訂。' : '先找寫作身分、文類、讀者、內容要求和指定來源。';
    const dataSource = isData ? sourceById.get(step.sourceId) : null;
    $('#curation-source').textContent = isWriting ? (step.type==='complete'?'PART 5 · COMPLETION':`2018 WRITING · TASK ${step.task} · ${step.type.toUpperCase()}`) : isData ? (step.kind==='complete'?'PART 4 · COMPLETION':dataSource?.indirect?`2018 Podcast 筆記 · Data File 第 ${step.page} 頁${step.task?` · Task ${step.task}`:''}`:`2018 Data File 第 ${step.page} 頁 · 原卷第 ${step.page+30} 頁${step.task?` · Task ${step.task}`:''}`) : isPodcast ? (step.type==='complete'?'PART 3 · COMPLETION':step.type==='review'?'ENGLISH TRANSCRIPT REVIEW':'2018 Data File 第 3 頁 · The Classical podcast') : step.final ? `PART ${isCategory ? '2' : '1'} · COMPLETION` : `2018 Data File 第 ${step.page} 頁 · 原卷第 ${step.sourcePage} 頁${!isCategory && step.task ? ` · Task ${step.task}` : ''}`;
    $('#curation-title').textContent = step.title;
    const writingUnit=isWriting&&step.unitId?writingUnitById.get(step.unitId):null;
    $('#curation-quote').textContent = isWriting ? (writingUnit?.text||'') : isData ? (step.quote || step.phrase || step.target?.textContent?.trim() || '') : isPodcast ? (step.cue?.quote || (step.type==='review' ? step.target?.textContent?.trim() || '' : '')) : isCategory ? step.part1Reference : step.quote || step.phrase;
    $('#curation-quote').hidden = isWriting ? !writingUnit : isData ? !($('#curation-quote').textContent) : isPodcast ? !step.cue && step.type!=='review' : step.final && !isCategory;

    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    const authorityAnalysis = isData && step.analysisId ? authorityAnalysisById.get(step.analysisId) : null;
    if (isWriting) {
      const spec=step.task?stage5.tasks[step.task]:null;
      if(writingUnit){
        if(step.type==='source')explanation.append(el('p','curation-process','在浮動預覽核對本句所有原文證據。來源頁碼、原句和證據庫摘要保持可追查。'));
        else if(step.type==='return')explanation.append(el('p','curation-process','已返回範文單元；把來源的意思和證據力度與句式選擇分開核對。'));
        explanation.append(buildWritingSentenceAnalysis(writingUnit,step.type==='source'?'source':step.type==='return'?'return':'full'));
        if(writingUnit.evidence.length&&step.type==='model')explanation.append(el('p','curation-caution',`${writingUnit.evidence.length} 項已核實原文證據；下一步開啟 source preview。`));
      }
      else if(step.type==='contract')explanation.append(el('p','curation-process',`${spec.writer} → ${spec.reader}`),el('p','',`${spec.genre}；${spec.purpose}`),el('p','',`${spec.length}；語氣：${spec.tone}。`));
      else if(step.type==='ledger')explanation.append(el('p','curation-process',`先逐項核對 ${spec.ledger.length}/${spec.ledger.length} 個官方內容點，再開始組織段落。`));
      else if(step.type==='plan')explanation.append(el('p','curation-process','只寫構思、段落次序和證據 ID；不要在這欄貼入範文。'));
      else if(step.type==='draft')explanation.append(el('p','curation-process','先完成自己的英文初稿。內容會自動保存，但不會自動提交或覆蓋原卷答題欄。'));
      else if(step.type==='check')explanation.append(el('p','curation-process','逐項校對內容完整、證據力度、文類、讀者、語氣和字數。'));
      else if(step.type==='reveal')explanation.append(el('p','curation-caution',state.writingDrafts[step.task].trim()?'你已有獨立初稿，可以選擇開啟 Approved benchmark 作比較。':'你的初稿仍是空白。若現在開啟範文，系統會保留明確警告；範文不會寫入你的草稿。'));
      else if(step.type==='source')explanation.append(el('p','curation-process','在浮動預覽核對本句所有原文證據。來源頁碼、原句和證據庫摘要保持可追查。'));
      else if(step.type==='return')explanation.append(el('p','curation-process','已返回範文單元；把來源的意思和證據力度與範文句子比較。'));
      else if(step.type==='transfer')explanation.append(el('p','curation-caution','這一步只會轉移你自己的英文初稿。構思、checklist、教學解釋和 Approved benchmark 永不轉移。'));
      else if(step.type==='submission')explanation.append(el('p','curation-process','先在原卷答題欄檢查最終文字，再由 Writing Submission bridge 明確提交。重新載入不會自動交文。'));
      else explanation.append(el('p','curation-caution','Stage 5 到此完成；不會開始新的閱讀或寫作階段。'));
    } else if (authorityAnalysis) {
      appendAuthorityAnalysis(explanation, authorityAnalysis);
      const supplemental = el('aside', 'curation-derived-guidance');
      supplemental.append(el('strong', '', '介面狀態補充（非原稿）'));
      supplemental.append(el('p', `curation-type curation-type-${step.type}`, stage4.labels[step.type] || '來源導讀'));
      supplemental.append(el('p', '', step.explanation));
      supplemental.append(el('p', '', step.addToBank
        ? '完成本步後，這項已確認內容會收入右側 task-specific evidence bank。'
        : step.type===6
          ? '這項資料會保留為已審核的淘汰證據，但不會收入 evidence bank。'
          : '先理解證據狀態；只有真正可供規劃或寫作的內容才收入 evidence bank。'));
      explanation.append(supplemental);
    } else {
      const explanations = isData ? [stage4.labels[step.type] || '來源導讀', step.explanation, step.rejectedAlternatives?.length?`已淘汰／更正：${step.rejectedAlternatives.join('；')}`:'', step.addToBank?'完成本步後，這項已確認內容會收入右側 task-specific evidence bank。':step.type===6?'這項資料會保留為已審核的淘汰證據，但不會收入 evidence bank。':'先理解證據狀態；只有真正可供規劃或寫作的內容才收入 evidence bank。'] : isPodcast ? (step.cue ? [`Cue ${step.cue.number} · ${fmtTime(step.cue.replayStart)} → ${fmtTime(step.cue.endpoint)} · ${step.cue.speaker}`,step.cue.explanation,step.cue.rejectedAlternatives.length?`已淘汰／更正：${step.cue.rejectedAlternatives.join('；')}`:'這一點沒有被後文推翻。'] : step.type==='review' ? ['逐句核對這個欄目的已聽內容。只有已到達 cue 的句子會解除遮蔽；本步會定位到對應句子，不會在普通播放時搶走你的捲動位置。'] : [step.explanation]) : isCategory ? [step.explanation] : step.explanation;
      explanations.filter(Boolean).forEach((text, index) => explanation.append(el('p', isData&&index===0?`curation-type curation-type-${step.type}`:index === 0 ? 'curation-process' : (step.final||step.kind==='complete') ? 'curation-caution' : '', text)));
    }
    const help = $('#curation-help-text');
    help.textContent = isWriting ? '先問：這一步處理的是我的文字、範文，還是原文證據？三者必須保持分開。' : isData ? (step.type===6?'問自己：刪去這句後，任務要求是否仍完整？若是，它多半只是噪音、舊建議或不合語氣。':step.type===5?'先不要急於收入內容庫；檢查後文是否確認、更改或取消這個線索。':'把原句、任務、證據狀態和是否需要轉述一起記錄。') : isPodcast ? (step.cue ? `${step.cue.task?`相關 Task ${step.cue.task}。`:'只完成筆記表，不直接寫入 Task A、B、C。'} 時間信心：${step.cue.confidence}；重聽會由 ${fmtTime(step.cue.replayStart)} 開始。` : '播放時可自由捲動逐句稿；只有明確 cue 或 transcript-review 步驟才自動定位。') : isCategory ? (step.risk || '先分類，後取證；不要在這一步摘錄內容句。') : step.help || '';
    help.hidden = !helpOpen;
    $('#curation-help').setAttribute('aria-expanded', String(helpOpen));
    $('#curation-help').textContent = helpOpen ? '收起協助' : '需要更多協助';

    const meta = $('#curation-document-meta');
    meta.replaceChildren();
    if (isData && step.kind === 'sourceIntroduction' && dataSource) {
      meta.hidden = false;
      for (const [label, value] of [['文類', dataSource.documentType], ['寫作者', dataSource.writer], ['預期讀者', dataSource.audience], ['日期／時間', dataSource.date]]) meta.append(el('dt','',label),el('dd','',value));
    } else if (isCategory && !step.final) {
      meta.hidden = false;
      for (const [label, value] of [['文類', step.documentType], ['寫作者', step.writer], ['預期讀者', step.intendedReader], ['日期', step.date]]) {
        meta.append(el('dt', '', label), el('dd', '', value));
      }
    } else meta.hidden = true;

    const taskControls = $('#curation-task-controls');
    taskControls.hidden = !isCategory || step.final;
    if (isCategory && !step.final) {
      const selection = state.categorySelections[step.id];
      $$('input', taskControls).forEach(input => {
        input.checked = input.value === 'uncertain' ? selection.uncertain : selection.currentTasks.includes(input.value);
      });
    }
    const revisionToggle = $('#curation-revision-toggle');
    const revision = $('#curation-revision');
    revisionToggle.hidden = !isCategory || step.final;
    revisionToggle.setAttribute('aria-expanded', String(revisionOpen));
    revisionToggle.textContent = revisionOpen ? '收起日後核對方向' : '顯示日後核對方向';
    revision.hidden = !revisionOpen || !isCategory || step.final;
    revision.textContent = isCategory && !step.final ? `${step.revisionGuidance} 可能的最終任務：${step.possibleFinalTasks.length ? step.possibleFinalTasks.map(task => `Task ${task}`).join(' + ') : '暫不分類'}。` : '';

    const points = $('#curation-points');
    points.replaceChildren();
    if (isWriting) {
      points.hidden=false;points.append(el('strong','','本步狀態'));const list=document.createElement('ol');list.append(el('li','',step.task?`寫作任務：Task ${step.task} / Task ${stage5.tasks[step.task].taskNumber}`:'三篇寫作完成核對'),el('li','',`步驟類型：${step.type}`),el('li','',writingUnit?`範文單元：${writingUnit.id}`:'學習者工作區'));points.append(list);
    } else if (isData) {
      points.hidden = false;
      points.append(el('strong', '', '本步狀態'));
      const list = document.createElement('ol');
      list.append(el('li','',step.task?`句子任務：Task ${step.task}`:'句子任務：跨任務／導航'));
      list.append(el('li','',`證據類型：${stage4.labels[step.type] || '來源導讀'}`));
      list.append(el('li','',step.addToBank?'動作：完成後收入證據庫':'動作：不收入證據庫'));
      points.append(list);
    } else if (!isCategory && step.points?.length) {
      points.hidden = false;
      points.append(el('strong', '', '本步要求'));
      const list = document.createElement('ol');
      step.points.forEach(point => list.append(el('li', '', point)));
      points.append(list);
    } else {
      points.hidden = true;
    }

    const bookmarked = state.bookmarks.includes(step.id);
    $('#curation-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#curation-prev').disabled = step.index === 0;
    const stage3Ready = state.heardCueIds.length === lesson.podcastCues.length && state.transcriptReviewIds.length === lesson.listeningFields.length;
    const dataReady = dataSteps.slice(0,-1).every(item => state.dataCompletedIds.includes(item.id));
    const writingReady=writingSteps.slice(0,-1).every(item=>state.writingCompletedIds.includes(item.id));
    $('#curation-next').disabled = !!(isWriting&&step.type==='complete'&&state.stage5Complete);
    $('#curation-next').textContent = isWriting&&step.type==='complete' ? (state.stage5Complete?'Stage 5 已完成 ✓':writingReady?'完成 Stage 5 ✓':'Stage 5 結尾（進度未完成）') : isData&&step.kind==='complete' ? (dataReady?'完成 Part 4 並前往 Part 5 →':'前往 Part 5（保留未完成進度）→') : isPodcast&&step.type==='complete' ? (stage3Ready?'完成 Part 3 並前往 Part 4 →':'前往 Part 4（保留未完成進度）→') : step.final
      ? (isCategory&&state.stage2Complete?'前往 Part 3 →':!isCategory && state.stageComplete ? '前往 Part 2 →' : `完成 Part ${isCategory ? '2' : '1'} ✓`)
      : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;

    const jump = $('#curation-step-jump');
    jump.replaceChildren();
    sequence.forEach(item => {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      jump.append(option);
    });
    jump.value = step.id;
    const bookmarkJump = $('#curation-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤'); placeholder.value = ''; bookmarkJump.append(placeholder);
    state.bookmarks.forEach(id => {
      const item = stepById.get(id) || categoryById.get(id) || podcastById.get(id) || dataById.get(id) || writingById.get(id);
      if (!item) return;
      const option = el('option', '', `${writingById.has(id)?'P5':dataById.has(id)?'P4':podcastById.has(id)?'P3':categoryById.has(id) ? 'P2' : 'P1'} · ${item.title}`); option.value = id; bookmarkJump.append(option);
    });

    syncAudioPanels();syncGeneratedNotes();renderEvidenceBank();
    const activePart = isWriting?5:isData?4:isPodcast?3:isCategory?2:1;
    const activeComplete = isWriting?state.stage5Complete:isData?state.stage4Complete:isPodcast?state.stage3Complete:isCategory?state.stage2Complete:state.stageComplete;
    persist(activeComplete ? `Part ${activePart} 已完成；自由導覽仍可切換任何階段。` : `自由導覽已開啟；Part ${activePart} 進度已保存。`);
    const revisitTarget = isData ? evidenceRevisitTarget(evidenceById.get(state.bankRevisitEvidenceId)) : null;
    if (focus) focusSource(revisitTarget ? {...step,target:revisitTarget} : step); else spotlight();
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail: {stage: state.currentStage, stepId: step.id, index: step.index, complete: isWriting?state.stage5Complete:isData?state.stage4Complete:isPodcast?state.stage3Complete:isCategory ? state.stage2Complete : state.stageComplete}}));
  }

  function setOpen(value) {
    state.open = value;
    if ('scrollRestoration' in history) history.scrollRestoration = value ? 'manual' : 'auto';
    stage.hidden = !value;
    dock.hidden = !value;
    document.body.classList.toggle('curation-active', value);
    launch.setAttribute('aria-pressed', String(value));
    launch.textContent = value ? '✦ 離開 Curation' : '✦ Super Curation';
    if (value) render(true);
    else {
      audio.pause();audioBar.hidden=true;transcriptWindow.hidden=true;bank.hidden=true;writingWorkspace.hidden=true;writingPreview.hidden=true;document.body.classList.remove('curation-podcast-active','curation-data-active','curation-writing-active');
      ++renderToken;
      masks.forEach(mask => { mask.hidden = true; });
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      clearRouteStamps();
      $$('.curation-target').forEach(target => target.classList.remove('curation-target'));
      persist(`已保留目前 Part ${state.currentStage === 'writing'?'5':state.currentStage === 'data'?'4':state.currentStage === 'podcast'?'3':state.currentStage === 'categorize' ? '2' : '1'} 進度`);
    }
  }

  launch.addEventListener('click', () => setOpen(!state.open));
  $('#curation-close').addEventListener('click', () => setOpen(false));
  $('#curation-prev').addEventListener('click', () => {
    if (state.currentStage === 'data') {state.bankRevisitEvidenceId=null;state.dataReturnStepId=null;}
    if (state.currentStage === 'writing') {state.writingSourceOrigin=null;state.writingReturnStepId=null;writingPreview.hidden=true;}
    setCurrent(current().index - 1, true, state.currentStage === 'podcast');
  });
  $('#curation-next').addEventListener('click', () => {
    const step = current();
    const completed = state.currentStage === 'writing' ? state.writingCompletedIds : state.currentStage === 'data' ? state.dataCompletedIds : state.currentStage === 'podcast' ? state.podcastCompletedIds : state.currentStage === 'categorize' ? state.categoryCompletedIds : state.completedIds;
    const completionEligible = state.currentStage === 'writing'
      ? (step.type !== 'reveal' || state.modelReveal[step.task]) && (step.type !== 'complete' || writingSteps.slice(0,-1).every(item=>state.writingCompletedIds.includes(item.id)))
      : state.currentStage === 'podcast'
        ? (!step.cue || state.heardCueIds.includes(step.cue.id)) && (step.type !== 'complete' || (state.heardCueIds.length === lesson.podcastCues.length && state.transcriptReviewIds.length === lesson.listeningFields.length))
        : state.currentStage === 'data'
          ? step.kind !== 'complete' || dataSteps.slice(0,-1).every(item=>state.dataCompletedIds.includes(item.id))
          : true;
    if (completionEligible && !completed.includes(step.id)) completed.push(step.id);
    if(state.currentStage==='writing'){
      if(step.type==='source'){state.writingSourceOrigin=step.id;state.writingReturnStepId=writingSteps[step.index+1]?.id||null;}
      if(step.type==='return'){state.writingSourceOrigin=null;state.writingReturnStepId=null;writingPreview.hidden=true;}
      if(step.type==='complete'){
        const ready=writingSteps.slice(0,-1).every(item=>state.writingCompletedIds.includes(item.id));
        if(!ready){render(false);return;}
        state.stage5Complete=true;render(false);return;
      }
      setCurrent(step.index+1);return;
    }
    if (state.currentStage === 'data') {
      state.bankRevisitEvidenceId = null;
      state.dataReturnStepId = null;
      if (step.evidenceId) {
        const item = evidenceById.get(step.evidenceId);
        if (item && !state.reachedEvidenceIds.includes(item.id)) state.reachedEvidenceIds.push(item.id);
        if (item?.addToBank && !state.evidenceBankIds.includes(item.id)) state.evidenceBankIds.push(item.id);
      }
      if (step.kind === 'sourceIntroduction') {
        const source = sourceById.get(step.sourceId);
        state.sourceStamps[step.sourceId] = {originalTasks:[...source.provisional],revisedTasks:null,status:'provisional',stepId:step.id};
      }
      if (step.classificationRevision) {
        const category = state.categorySelections[step.classificationRevision.categoryId];
        state.classificationRevisions[step.classificationRevision.categoryId] = {
          originalTasks:[...(category?.originalTasks || step.classificationRevision.from)],
          revisedTasks:[...step.classificationRevision.to],level:step.classificationRevision.level,
          causeStepId:step.id,updated:Date.now()
        };
        const stamp = state.sourceStamps[step.sourceId] || {originalTasks:[...step.classificationRevision.from]};
        state.sourceStamps[step.sourceId] = {...stamp,revisedTasks:[...step.classificationRevision.to],status:'revised',stepId:step.id};
      }
      if (step.kind === 'routeVisit') state.detourState = {originStepId:step.routeFrom,visitStepId:step.id,returnStepId:dataSteps[step.index+1]?.id || null};
      if (step.kind === 'routeReturn') state.detourState = null;
      if (step.kind === 'complete') {
        const ready = dataSteps.slice(0,-1).every(item => state.dataCompletedIds.includes(item.id));
        if (ready) state.stage4Complete = true;
        setStage('writing');
        return;
      }
      setCurrent(step.index+1);
      return;
    }
    if (state.currentStage === 'podcast') {
      audio.pause();
      if (step.type === 'review' && !state.transcriptReviewIds.includes(step.id)) state.transcriptReviewIds.push(step.id);
      if (step.type === 'complete') {
        const ready = state.heardCueIds.length === lesson.podcastCues.length && state.transcriptReviewIds.length === lesson.listeningFields.length;
        if (ready) state.stage3Complete=true;
        setStage('data');return;
      }
      setCurrent(step.index+1);return;
    }
    if (step.final) {
      if (state.currentStage === 'categorize') {
        state.stage2Complete = true;
        setStage('podcast');
      } else {
        state.stageComplete = true;
        setStage('categorize');
      }
      return;
    }
    setCurrent(step.index + 1);
  });
  $('#curation-help').addEventListener('click', () => {
    helpOpen = !helpOpen;
    render(false);
  });
  $('#curation-revision-toggle').addEventListener('click', () => {
    revisionOpen = !revisionOpen;
    render(false);
  });
  $('#curation-task-controls').addEventListener('change', event => {
    if (state.currentStage !== 'categorize' || current().final || event.target.type !== 'checkbox') return;
    const selection = state.categorySelections[current().id];
    if (event.target.value === 'uncertain') {
      selection.uncertain = event.target.checked;
      if (selection.uncertain) selection.currentTasks = [];
    } else {
      selection.currentTasks = event.target.checked
        ? [...new Set([...selection.currentTasks, event.target.value])]
        : selection.currentTasks.filter(task => task !== event.target.value);
      if (selection.currentTasks.length) selection.uncertain = false;
      else selection.uncertain = true;
    }
    selection.updated = Date.now();
    render(false);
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
  $('#curation-step-jump').addEventListener('change', event => {
    const map = state.currentStage === 'writing' ? writingById : state.currentStage === 'data' ? dataById : state.currentStage === 'podcast' ? podcastById : state.currentStage === 'categorize' ? categoryById : stepById;
    if (map.has(event.target.value)) {
      const target = map.get(event.target.value);
      if (state.currentStage === 'data') {
        state.bankRevisitEvidenceId=null;state.dataReturnStepId=null;
      }
      if(state.currentStage==='writing'){
        state.writingSourceOrigin=null;state.writingReturnStepId=null;writingPreview.hidden=true;
      }
      setCurrent(target.index, true, state.currentStage === 'podcast' && target.index < current().index);
    }
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const id = event.target.value;
    if(writingById.has(id)){
      promotePriorStages('writing');
      state.currentStage='writing';state.writingStepId=id;const target=writingById.get(id);if(target.task)state.writingTaskStepIds[target.task]=id;
    } else if (dataById.has(id)) {
      promotePriorStages('data');
      state.currentStage='data';state.dataStepId=id;
    } else if (podcastById.has(id)) {
      promotePriorStages('podcast');
      state.currentStage = 'podcast';
      state.podcastStepId = id;
    } else if (categoryById.has(id)) {
      promotePriorStages('categorize');
      state.currentStage = 'categorize';
      state.categoryStepId = id;
    } else if (stepById.has(id)) {
      state.currentStage = 'instruction';
      state.currentStepId = id;
    } else return;
    render(true);
  });
  bank.addEventListener('click', event => {
    const filterButton = event.target.closest('[data-evidence-filter]');
    if (filterButton) {state.evidenceFilter=filterButton.dataset.evidenceFilter;render(false);return;}
    const revisitButton = event.target.closest('[data-revisit-evidence]');
    if (revisitButton) {
      const item=evidenceById.get(revisitButton.dataset.revisitEvidence);if(!item)return;
      if(state.currentStage==='writing'){
        const sourceStep=writingSteps.find(candidate=>candidate.type==='source'&&writingUnitById.get(candidate.unitId)?.evidence.includes(item.id));
        if(sourceStep){state.writingStepId=sourceStep.id;state.writingTaskStepIds[sourceStep.task]=sourceStep.id;render(true);}return;
      }
      state.dataReturnStepId=current().id;state.bankRevisitEvidenceId=item.id;
      const origin=dataStepForEvidence.get(item.id);if(origin)state.dataStepId=origin.id;
      render(true);return;
    }
    if (event.target.closest('#curation-data-return') && state.dataReturnStepId) {
      state.dataStepId=state.dataReturnStepId;state.dataReturnStepId=null;state.bankRevisitEvidenceId=null;render(true);
    }
  });
  $('#toggle-zh')?.addEventListener('change', event => {
    state.translationPreference=event.target.checked;
    persist(event.target.checked?'已顯示中文對照':'已隱藏中文對照');
  });
  $$('.curation-stage-item', stage).forEach(button => button.addEventListener('click', () => setStage(button.dataset.stage)));

  writingWorkspace.addEventListener('input',event=>{
    const plan=event.target.closest('[data-writing-plan]');const draft=event.target.closest('[data-writing-draft]');
    if(plan)state.writingPlans[plan.dataset.writingPlan]=plan.value;
    if(draft)state.writingDrafts[draft.dataset.writingDraft]=draft.value;
    persist('Stage 5 構思／初稿已自動儲存');
    if(draft)$(`[data-writing-count="${draft.dataset.writingDraft}"]`,writingWorkspace).textContent=`${wordCount(draft.value)} words · guide ${stage5.tasks[draft.dataset.writingDraft].length}`;
  });
  writingWorkspace.addEventListener('change',event=>{
    const check=event.target.closest('[data-writing-check]');if(!check)return;const task=check.dataset.writingCheck,index=Number(check.value);state.writingChecklist[task]=check.checked?[...new Set([...state.writingChecklist[task],index])]:state.writingChecklist[task].filter(item=>item!==index);persist('Stage 5 校對清單已儲存');
  });
  writingWorkspace.addEventListener('click',event=>{
    const taskButton=event.target.closest('[data-writing-task]');if(taskButton){const task=taskButton.dataset.writingTask;const target=writingById.get(state.writingTaskStepIds[task])||writingById.get(writingFirstStepIdByTask[task]);if(target){state.writingStepId=target.id;render(true);}return;}
    const reveal=event.target.closest('[data-reveal-model]');if(reveal){const task=reveal.dataset.revealModel;state.modelReveal[task]=true;persist(state.writingDrafts[task].trim()?'Approved benchmark 已開啟；你的獨立初稿保持不變。':'已在空白初稿狀態開啟 benchmark；範文不會寫入草稿。');render(false);return;}
    const transfer=event.target.closest('[data-transfer-draft]');if(transfer){const task=transfer.dataset.transferDraft,spec=stage5.tasks[task],draft=state.writingDrafts[task].trim();if(!draft){persist(`Task ${task} 初稿仍是空白，沒有轉移。`);return;}const fields=spec.nativeFields.map(id=>document.getElementById(id)).filter(Boolean);const existing=fields.map(field=>field.value.trim()).filter(Boolean).join('\n');if(existing&&existing!==draft&&!window.confirm(`Task ${task} 原卷答題欄已有文字。是否以目前 Stage 5 初稿取代？`))return;let body=draft;if(fields[0]?.tagName==='INPUT'){const match=body.match(/^Subject:\s*(.+)(?:\n|$)/i);if(match){fields[0].value=match[1].trim();body=body.slice(match[0].length).trim();}fields.slice(1).forEach((field,index)=>field.value=index===0?body:'');}else fields.forEach((field,index)=>field.value=index===0?body:'');fields.forEach(field=>field.dispatchEvent(new Event('input',{bubbles:true})));persist(`Task ${task} 的獨立初稿已轉移至原卷答題欄；未複製範文或構思。`);return;}
  });
  $('#curation-writing-preview-close').addEventListener('click',()=>{writingPreview.hidden=true;$('#curation-writing-preview-close').blur();});

  $('.curation-player-play',audioBar).addEventListener('click',()=>{if(audio.paused)playNormal();else audio.pause();});
  $('.curation-player-replay',audioBar).addEventListener('click',replayCurrentCue);
  $('.curation-player-pins-toggle',audioBar).addEventListener('click',event=>{
    const showing=cuePins.hidden;
    cuePins.hidden=!showing;
    event.currentTarget.setAttribute('aria-pressed',String(showing));
    event.currentTarget.textContent=showing?'隱藏停頓點':'顯示停頓點';
  });
  $('.curation-player-seek',audioBar).addEventListener('input',event=>{
    const previousTime=audio.currentTime;
    audio.pause();
    const time=Math.max(0,Math.min(Number(event.target.value),audio.duration||lesson.recording.duration));
    audio.currentTime=time;
    projectManualSeek(time,previousTime);
  });
  $('.curation-player-speed select',audioBar).addEventListener('change',event=>{audio.playbackRate=Number(event.target.value);syncPlayer();});
  audio.addEventListener('timeupdate',()=>{syncPlayer();syncGeneratedNotes();});
  audio.addEventListener('seeked',()=>{syncPlayer();syncGeneratedNotes();});
  audio.addEventListener('play',()=>{syncPlayer();monitorCue();});
  audio.addEventListener('pause',()=>{cancelAnimationFrame(cueMonitor);syncPlayer();});
  audio.addEventListener('loadedmetadata',syncPlayer);
  audio.addEventListener('ended',()=>{armedCue=null;replayCue=null;persist('錄音已播放完畢；請完成逐句稿核對。');syncPlayer();});

  document.addEventListener('click', event => {
    const categoryStamp = event.target.closest?.('.curation-category-stamp');
    if (state.open && categoryStamp && categoryById.has(categoryStamp.dataset.categoryId)) {
      event.preventDefault();
      setStage('categorize', false);
      setCurrent(categoryById.get(categoryStamp.dataset.categoryId).index);
      return;
    }
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || !mark) return;
    if (state.currentStage !== 'instruction') return;
    const step = stepById.get(mark.dataset.stepId);
    if (!step || step.index > current().index) return;
    event.preventDefault();
    setCurrent(step.index);
  }, true);
  document.addEventListener('keydown', event => {
    if (!state.open) return;
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches?.('.curation-mark')) {
      if (state.currentStage !== 'instruction') return;
      const step = stepById.get(event.target.dataset.stepId);
      if (step && step.index <= current().index) {
        event.preventDefault();
        setCurrent(step.index);
      }
      return;
    }
    if (/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (state.currentStage === 'data') {state.bankRevisitEvidenceId=null;state.dataReturnStepId=null;}
      if (state.currentStage === 'writing') {state.writingSourceOrigin=null;state.writingReturnStepId=null;writingPreview.hidden=true;}
      setCurrent(current().index - 1, true, state.currentStage === 'podcast');
    } else if (event.key === 'ArrowRight' && !$('#curation-next').disabled) {
      event.preventDefault();
      $('#curation-next').click();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  });

  window.addEventListener('scroll', spotlight, {passive: true});
  window.addEventListener('resize', ()=>{fitTranscriptWindow();positionAudioPanels();spotlight();});
  window.visualViewport?.addEventListener('resize', ()=>{fitTranscriptWindow();positionAudioPanels();spotlight();});
  window.addEventListener('pageshow', () => {
    if (state.open) requestAnimationFrame(() => {
      const revisit=state.currentStage==='data'?evidenceRevisitTarget(evidenceById.get(state.bankRevisitEvidenceId)):null;
      focusSource(revisit?{...current(),target:revisit}:current());
    });
  });

  window.EDMUND_2018_B2_CURATION_DEBUG = Object.freeze({
    steps: steps.map(({target, ...step}) => step),
    categories: categories.map(({target, ...step}) => step),
    podcastSteps: podcastSteps.map(({target, transcriptTarget, ...step}) => step),
    podcastCues: lesson.podcastCues,
    transcriptTurns: lesson.transcriptTurns,
    dataSteps: dataSteps.map(({target, ...step}) => step),
    writingSteps: writingSteps.map(({target, ...step}) => step),
    writingTasks: stage5.tasks,
    dataSources: stage4.sources,
    evidence: [...stage4.evidence, ...stage4.importedEvidence],
    getState: () => ({...state, position: current().index, stepId: current().id}),
    open: () => setOpen(true),
    close: () => setOpen(false),
    next: () => $('#curation-next').click(),
    prev: () => $('#curation-prev').click(),
    goById: id => {
      if (stepById.has(id)) { state.currentStage = 'instruction'; setCurrent(stepById.get(id).index); }
      else if (categoryById.has(id)) { promotePriorStages('categorize'); state.currentStage = 'categorize'; setCurrent(categoryById.get(id).index); }
      else if (podcastById.has(id)) { promotePriorStages('podcast'); state.currentStage = 'podcast'; setCurrent(podcastById.get(id).index); }
      else if (dataById.has(id)) { promotePriorStages('data'); state.currentStage = 'data'; setCurrent(dataById.get(id).index); }
      else if (writingById.has(id)) { promotePriorStages('writing'); state.currentStage = 'writing'; setCurrent(writingById.get(id).index); }
    },
    goStage: id => setStage(id),
    freeNavigation: FREE_NAVIGATION,
    reset: () => { state = blankState(); state.open = true; render(true); }
  });

  const deepLink = new URLSearchParams(location.search).get('curation') === '1';
  if (deepLink || state.open) setOpen(true);
})();
