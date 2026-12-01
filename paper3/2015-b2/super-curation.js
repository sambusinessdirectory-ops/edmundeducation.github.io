(() => {
  'use strict';

  const lesson = window.EDMUND_2015_B2_CURATION;
  const categorization = window.EDMUND_2015_B2_CATEGORIZATION;
  if (!lesson || !lesson.steps?.length || !categorization?.documents?.length || !document.querySelector('#page-4 .email-window')) return;

  const STORAGE_SCHEMA = 3;
  const steps = lesson.steps.map((step, index) => ({...step, index, total: lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const categorySteps = categorization.documents.map((step, index) => ({...step, index, total: categorization.documents.length, stage: 'categorize'}));
  const categoryStepById = new Map(categorySteps.map(step => [step.id, step]));
  const marksByStep = new Map();
  const routeStampsByStep = new Map();
  const categoryStampsByStep = new Map();
  const podcastDocumentTasks = [...new Set(categorySteps
    .filter(step => step.page === 3)
    .flatMap(step => step.finalTasks))].sort();
  let podcastDocumentStamps = null;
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

  function blankState() {
    return {
      version: lesson.version,
      activeStage: 'instruction',
      currentStepId: steps[0].id,
      completedIds: [],
      bookmarks: [],
      spotlight: true,
      open: false,
      stageComplete: false,
      helpDrafts: {},
      categoryStepId: categorySteps[0].id,
      categoryCompletedIds: [],
      categoryBookmarks: [],
      categories: {},
      categoryOriginalChoices: {},
      categorizeComplete: false,
      podcastCueId: '',
      podcastHeardIds: [],
      podcastCompletedIds: [],
      podcastVisitedIds: [],
      podcastBookmarks: [],
      podcastGeneratedNotes: {},
      podcastAudioRevision: '',
      podcastPlayhead: 0,
      podcastTranscriptThrough: 0,
      podcastTranscriptReviewComplete: false,
      podcastTranslation: false,
      podcastFollow: true,
      podcastPins: true,
      podcastLearnerNotes: {},
      podcastComplete: false
    };
  }

  function restore(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    const known = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
    next.completedIds = known(raw.completedIds);
    next.bookmarks = known(raw.bookmarks);
    next.currentStepId = stepById.has(raw.currentStepId)
      ? raw.currentStepId
      : steps.find(step => !next.completedIds.includes(step.id))?.id || steps.at(-1).id;
    next.spotlight = raw.spotlight !== false;
    next.open = raw.open === true;
    next.stageComplete = raw.stageComplete === true && next.completedIds.includes(steps.at(-1).id);
    next.activeStage = ['instruction', 'categorize', 'podcast', 'data', 'writing'].includes(raw.activeStage) ? raw.activeStage : 'instruction';
    const knownCategory = values => [...new Set((Array.isArray(values) ? values : []).filter(id => categoryStepById.has(id)))];
    next.categoryCompletedIds = knownCategory(raw.categoryCompletedIds);
    next.categoryBookmarks = knownCategory(raw.categoryBookmarks);
    next.categoryStepId = categoryStepById.has(raw.categoryStepId)
      ? raw.categoryStepId
      : categorySteps.find(step => !next.categoryCompletedIds.includes(step.id))?.id || categorySteps.at(-1).id;
    if (raw.categories && typeof raw.categories === 'object' && !Array.isArray(raw.categories)) {
      for (const [id, value] of Object.entries(raw.categories)) {
        if (!categoryStepById.has(id) || !value || typeof value !== 'object') continue;
        const tasks = [...new Set((Array.isArray(value.tasks) ? value.tasks : []).filter(task => 'ABC'.includes(task)))];
        next.categories[id] = {tasks, uncertain: value.uncertain === true && tasks.length === 0};
      }
    }
    if (raw.categoryOriginalChoices && typeof raw.categoryOriginalChoices === 'object' && !Array.isArray(raw.categoryOriginalChoices)) {
      for (const [id, value] of Object.entries(raw.categoryOriginalChoices)) {
        if (!categoryStepById.has(id) || !value || typeof value !== 'object') continue;
        const tasks = [...new Set((Array.isArray(value.tasks) ? value.tasks : []).filter(task => 'ABC'.includes(task)))];
        next.categoryOriginalChoices[id] = {tasks, uncertain: value.uncertain === true && tasks.length === 0};
      }
    }
    next.categorizeComplete = raw.categorizeComplete === true && next.categoryCompletedIds.includes(categorySteps.at(-1).id);
    next.podcastCueId = typeof raw.podcastCueId === 'string' ? raw.podcastCueId : '';
    next.podcastHeardIds = [...new Set((Array.isArray(raw.podcastHeardIds) ? raw.podcastHeardIds : []).filter(id => typeof id === 'string'))];
    next.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => typeof id === 'string'))];
    next.podcastVisitedIds = [...new Set((Array.isArray(raw.podcastVisitedIds) ? raw.podcastVisitedIds : []).filter(id => typeof id === 'string'))];
    next.podcastBookmarks = [...new Set((Array.isArray(raw.podcastBookmarks) ? raw.podcastBookmarks : []).filter(id => typeof id === 'string'))];
    if (raw.podcastGeneratedNotes && typeof raw.podcastGeneratedNotes === 'object' && !Array.isArray(raw.podcastGeneratedNotes)) {
      next.podcastGeneratedNotes = Object.fromEntries(Object.entries(raw.podcastGeneratedNotes)
        .filter(([, value]) => Array.isArray(value))
        .map(([id, value]) => [id, value.filter(line => typeof line === 'string').slice(0, 30)]));
    }
    next.podcastAudioRevision = typeof raw.podcastAudioRevision === 'string' ? raw.podcastAudioRevision : '';
    next.podcastPlayhead = Number.isFinite(raw.podcastPlayhead) ? Math.max(0, raw.podcastPlayhead) : 0;
    next.podcastTranscriptThrough = Number.isFinite(raw.podcastTranscriptThrough) ? Math.max(0, raw.podcastTranscriptThrough) : 0;
    next.podcastTranscriptReviewComplete = raw.podcastTranscriptReviewComplete === true;
    next.podcastTranslation = raw.podcastTranslation === true;
    next.podcastFollow = raw.podcastFollow !== false;
    next.podcastPins = raw.podcastPins !== false;
    if (raw.podcastLearnerNotes && typeof raw.podcastLearnerNotes === 'object' && !Array.isArray(raw.podcastLearnerNotes)) {
      next.podcastLearnerNotes = Object.fromEntries(Object.entries(raw.podcastLearnerNotes)
        .filter(([, value]) => typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 12000)]));
    }
    next.podcastComplete = raw.podcastComplete === true;
    if (raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)) {
      next.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts)
        .filter(([id, value]) => (stepById.has(id) || categoryStepById.has(id)) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    return next;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
    if ([1, 2, STORAGE_SCHEMA].includes(stored?.schema)) state = restore(stored.state);
  } catch (error) {
    console.warn('2015 Super Curation state could not be restored.', error);
  }

  function persist(message = '進度已自動儲存在此瀏覽器') {
    const status = $('#curation-save-status');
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
    if (step.sourceJump && step.task && step.target?.isConnected) {
      const stamp = el('span', `curation-route-stamp curation-route-stamp-${step.task}`, step.task);
      stamp.hidden = true;
      stamp.dataset.stepIds = step.id;
      stamp.setAttribute('aria-label', `Task ${step.task} source route`);
      step.target.insertAdjacentElement('afterend', stamp);
      routeStampsByStep.set(step.id, stamp);
    }
  }
  if (targetAudit.length) console.error('2015 Stage 1 target audit failed.', targetAudit);

  for (const step of categorySteps) {
    step.target = $(step.selector);
    if (!step.target) {
      targetAudit.push({stepId: step.id, selector: step.selector, reason: 'stage2-selector-missing'});
      continue;
    }
    step.target.dataset.categoryStepId = step.id;
    const stamps = el('span', 'curation-category-stamps');
    stamps.hidden = true;
    stamps.dataset.stepId = step.id;
    stamps.setAttribute('aria-live', 'polite');
    step.target.insertAdjacentElement('afterend', stamps);
    categoryStampsByStep.set(step.id, stamps);
  }
  const podcastSheet = $('#page-3 .conference-notes');
  if (podcastSheet) {
    podcastDocumentStamps = el('div', 'curation-category-document-stamps');
    podcastDocumentStamps.hidden = true;
    podcastDocumentStamps.dataset.documentId = 'p2-doc-podcast';
    podcastDocumentStamps.setAttribute('aria-label', '整份 Skype conference 錄音可用於 Task A 及 Task B');
    podcastDocumentStamps.title = '整份 Skype conference 錄音：Task A + Task B';
    podcastSheet.prepend(podcastDocumentStamps);
  }
  if (targetAudit.some(item => item.reason?.startsWith('stage2'))) console.error('2015 Stage 2 target audit failed.', targetAudit);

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
      ${lesson.stages.map((item, index) => `<button type="button" class="curation-stage-item${index === 0 ? ' active' : ''}" data-stage="${item.id}" ${item.enabled ? '' : 'disabled'} aria-current="${index === 0 ? 'step' : 'false'}"><span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${item.label}</span><span class="curation-stage-count">${index === 0 ? `0/${steps.length}` : item.id === 'writing' ? '未開放' : '可開始'}</span></button>`).join('')}
    </div>`;

  const dock = el('aside', 'curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2015 Super Curation 教學面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker" id="curation-kicker">2015 B2 · SUPER CURATION · STAGE 1</span><button type="button" id="curation-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span id="curation-stage-instruction">先找身分、讀者、文類、內容要求、指定來源和限制。</span><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至已開放步驟<select id="curation-step-jump" aria-label="跳至已開放步驟"></select></label><label>書籤<select id="curation-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="curation-step-id"></span><span id="curation-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0" aria-label="目前階段完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-stage-label">Stage 1 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 商品電郵</span><span class="color-B">B · 場地電郵</span><span class="color-C">C · 粉絲文章</span><span class="color-hint">來源／提示</span><span class="color-noise">不取材</span></div>
    <div class="curation-content">
      <p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote"></blockquote>
      <p id="curation-translation" class="curation-translation"></p><p id="curation-type" class="curation-type"></p>
      <div id="curation-explanation"></div><div id="curation-points" class="curation-points" hidden></div><div id="curation-stage2-actions"></div>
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
  routeArrow.innerHTML = '<defs><marker id="curation-route-tip-2015" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-tip-2015)"/>';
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

  const inCategoryStage = () => state.activeStage === 'categorize';
  const stageIndexById = Object.freeze({instruction:1, categorize:2, podcast:3, data:4, writing:5});
  let projectedStageIndex = stageIndexById[state.activeStage] || 1;
  const activeSteps = () => inCategoryStage() ? categorySteps : steps;
  const activeStepMap = () => inCategoryStage() ? categoryStepById : stepById;
  const activeCompleted = () => inCategoryStage() ? state.categoryCompletedIds : state.completedIds;
  const activeBookmarks = () => inCategoryStage() ? state.categoryBookmarks : state.bookmarks;
  const current = () => inCategoryStage()
    ? categoryStepById.get(state.categoryStepId) || categorySteps[0]
    : stepById.get(state.currentStepId) || steps[0];
  const typeLabel = step => inCategoryStage() ? 'Stage 2 · 暫定資料分類' : step.final ? 'Stage 1 · 完成檢查' : step.type === 1 ? 'Task A · 任務要求' : step.type === 2 ? 'Task B · 任務要求' : step.type === 3 ? 'Task C · 任務要求' : step.type === 4 ? '重要語氣／資格' : step.type === 6 ? '不寫入答案' : '來源／格式提示';

  function defaultCategory(step) {
    return {tasks: [...step.initialTasks], uncertain: step.uncertain === true && step.initialTasks.length === 0};
  }

  function categoryChoice(step) {
    const saved = state.categories[step.id];
    return saved ? {tasks: [...saved.tasks], uncertain: saved.uncertain === true} : defaultCategory(step);
  }

  function setCategoryChoice(step, tasks, uncertain) {
    const clean = [...new Set((Array.isArray(tasks) ? tasks : []).filter(task => 'ABC'.includes(task)))];
    if (!Object.hasOwn(state.categoryOriginalChoices, step.id)) {
      const original = categoryChoice(step);
      state.categoryOriginalChoices[step.id] = {tasks: [...original.tasks], uncertain: original.uncertain};
    }
    state.categories[step.id] = {tasks: clean, uncertain: clean.length ? false : uncertain === true};
  }

  function categoryChoiceValid(step) {
    const choice = categoryChoice(step);
    return choice.tasks.length > 0 || choice.uncertain;
  }

  function syncCategoryStamp(step, revealAll = false) {
    const host = categoryStampsByStep.get(step.id);
    if (!host) return;
    const reached = revealAll || (inCategoryStage() && step.index <= current().index);
    host.hidden = !reached;
    host.replaceChildren();
    if (!reached) return;
    const choice = categoryChoice(step);
    for (const task of choice.tasks) {
      const stamp = el('span', `curation-category-stamp curation-category-stamp-${task}`, task);
      stamp.setAttribute('aria-label', `Task ${task}`);
      host.append(stamp);
    }
    if (choice.uncertain) {
      const stamp = el('span', 'curation-category-stamp curation-category-stamp-uncertain', '?');
      stamp.setAttribute('aria-label', '暫未分類');
      host.append(stamp);
    }
  }

  function syncPodcastDocumentStamps(revealAll = false) {
    if (!podcastDocumentStamps) return;
    const visible = revealAll || inCategoryStage();
    podcastDocumentStamps.hidden = !visible;
    podcastDocumentStamps.replaceChildren();
    if (!visible) return;
    for (const task of podcastDocumentTasks) {
      const stamp = el('span', `curation-category-stamp curation-category-stamp-${task}`, task);
      stamp.setAttribute('aria-label', `Podcast · Task ${task}`);
      podcastDocumentStamps.append(stamp);
    }
  }

  function setTarget(step) {
    $$('.curation-target').forEach(node => {
      node.classList.remove('curation-target');
      node.removeAttribute('data-curation-current');
    });
    if (!step.target?.isConnected) return;
    step.target.classList.add('curation-target');
    step.target.dataset.curationCurrent = step.task || (step.type ? `type-${step.type}` : 'hint');
  }

  function syncReveal(step) {
    $$('.curation-mark').forEach(mark => mark.classList.remove('is-revealed'));
    for (const stamp of routeStampsByStep.values()) stamp.hidden = true;
    const laterStage = projectedStageIndex > 1;
    const partOneLimit = laterStage || inCategoryStage() ? steps.length - 1 : step.index;
    for (const item of steps.slice(0, partOneLimit + 1)) {
      for (const mark of marksByStep.get(item.id) || []) mark.classList.add('is-revealed');
      const routeStamp = routeStampsByStep.get(item.id);
      if (routeStamp && projectedStageIndex === 1 && !inCategoryStage()) routeStamp.hidden = false;
    }
    for (const [task, paragraph] of Object.entries(taskParagraphs)) {
      if (!paragraph) continue;
      const firstIndex = steps.findIndex(item => item.task === task && item.page === 4);
      paragraph.classList.toggle('curation-task-revealed', firstIndex >= 0 && partOneLimit >= firstIndex);
    }
    const revealAllCategories = projectedStageIndex > 2;
    for (const categoryStep of categorySteps) syncCategoryStamp(categoryStep, revealAllCategories);
    syncPodcastDocumentStamps(revealAllCategories);
  }

  function projectPriorStages(targetStage) {
    projectedStageIndex = stageIndexById[targetStage] || projectedStageIndex;
    syncReveal(current());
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
    // Deterministic source focus is more important than a long page-scroll
    // animation: the active heading must already be visible when the card and
    // spotlight update, including after reload and large cross-page jumps.
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    step.target.scrollIntoView({block: 'center', inline: 'nearest', behavior: 'auto'});
    root.style.scrollBehavior = previousBehavior;
    requestAnimationFrame(() => requestAnimationFrame(() => { spotlight(); route(step); }));
  }

  function maxUnlockedIndex() {
    return activeSteps().length - 1;
  }

  function render(focus = false) {
    const step = current();
    const list = activeSteps();
    const completedIds = activeCompleted();
    const bookmarks = activeBookmarks();
    const categoryMode = inCategoryStage();
    syncReveal(step);
    setTarget(step);
    stage.classList.toggle('is-complete', state.categorizeComplete);
    const completed = completedIds.length;
    $('.curation-stage-fill', stage).style.width = state.categorizeComplete ? '40%' : state.stageComplete ? '20%' : '0%';
    const stageOne = $('.curation-stage-item[data-stage="instruction"]', stage);
    const stageTwo = $('.curation-stage-item[data-stage="categorize"]', stage);
    stageOne.classList.toggle('done', state.stageComplete);
    stageOne.classList.toggle('active', !categoryMode);
    stageOne.setAttribute('aria-current', categoryMode ? 'false' : 'step');
    stageOne.querySelector('.curation-stage-count').textContent = `${state.completedIds.length}/${steps.length}`;
    stageTwo.disabled = false;
    stageTwo.classList.toggle('active', categoryMode && !state.categorizeComplete);
    stageTwo.classList.toggle('done', state.categorizeComplete);
    stageTwo.setAttribute('aria-current', categoryMode ? 'step' : 'false');
    stageTwo.querySelector('.curation-stage-count').textContent = `${state.categoryCompletedIds.length}/${categorySteps.length}`;

    $('#curation-kicker').textContent = `2015 B2 · SUPER CURATION · STAGE ${categoryMode ? '2' : '1'}`;
    $('#curation-stage-instruction').textContent = categoryMode
      ? '先看文件標題、文類和來源路線作暫定分類；讀後可以追加或修正任務標籤。'
      : '先找身分、讀者、文類、內容要求、指定來源和限制。';
    $('#curation-stage-label').textContent = `Stage ${categoryMode ? '2' : '1'} / 5`;

    $('#curation-step-id').textContent = `STEP ID · ${step.id}`;
    $('#curation-bookmark-count').textContent = bookmarks.length ? `${bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-step-count').textContent = `步驟 ${step.index + 1} / ${list.length} · 完成 ${completed} / ${list.length}`;
    $('#curation-progress').max = list.length;
    $('#curation-progress').value = completed;
    $('#curation-source').textContent = categoryMode
      ? `DATA FILE P.${step.page} · ${step.documentType}`
      : step.final ? 'STAGE 1 · COMPLETION' : `${step.sourcePage}${step.task ? ` · Task ${step.task}` : ''}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = categoryMode ? step.title : step.quote || step.phrase;
    $('#curation-translation').textContent = categoryMode ? step.metadata : step.translation || '';
    $('#curation-translation').hidden = categoryMode ? false : !step.translation;
    const type = $('#curation-type');
    type.textContent = typeLabel(step);
    type.className = `curation-type curation-type-${categoryMode ? 5 : step.type || 5}`;
    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    if (categoryMode) {
      explanation.append(el('p', 'curation-process', step.initial));
      explanation.append(el('p', '', '這是工作假設，不是最後答案。先按標題和文類分類；詳細證據留待後續逐句閱讀。'));
      const details = el('details', 'curation-category-revision');
      const summary = el('summary', '', '查看讀後可能修正');
      const finalLabel = step.finalTasks.length ? step.finalTasks.map(task => `Task ${task}`).join(' + ') : '不屬 Task A、B 或 C';
      details.append(summary, el('p', 'curation-revision', `${step.revision} 讀後分類：${finalLabel}。`));
      explanation.append(details);
    } else {
      explanation.append(el('p', step.final ? 'curation-caution' : 'curation-process', step.explanation));
    }
    const points = $('#curation-points');
    points.replaceChildren();
    if (!categoryMode && step.points?.length) {
      points.hidden = false;
      points.append(el('strong', '', '本步要求'));
      const list = document.createElement('ol');
      step.points.forEach(point => list.append(el('li', '', point)));
      points.append(list);
    } else points.hidden = true;

    const stage2Actions = $('#curation-stage2-actions');
    stage2Actions.replaceChildren();
    if (categoryMode) {
      const choices = el('fieldset', 'curation-category-choices curation-category-choices-2015');
      choices.append(el('legend', '', '你現在會先標哪個任務？'));
      const choice = categoryChoice(step);
      for (const task of 'ABC') {
        const label = el('label');
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.value = task;
        input.checked = choice.tasks.includes(task);
        input.addEventListener('change', () => {
          const tasks = $$('input[data-category-task]:checked', choices).map(node => node.value);
          const uncertainInput = $('input[data-category-uncertain]', choices);
          if (tasks.length) uncertainInput.checked = false;
          setCategoryChoice(step, tasks, tasks.length ? false : uncertainInput.checked);
          persist();
          render(false);
        });
        input.dataset.categoryTask = task;
        label.append(input, document.createTextNode(` Task ${task}`));
        choices.append(label);
      }
      const uncertainLabel = el('label', 'curation-category-uncertain');
      const uncertainInput = document.createElement('input');
      uncertainInput.type = 'checkbox';
      uncertainInput.dataset.categoryUncertain = 'true';
      uncertainInput.checked = choice.uncertain;
      uncertainInput.addEventListener('change', () => {
        if (uncertainInput.checked) $$('input[data-category-task]', choices).forEach(input => { input.checked = false; });
        const tasks = $$('input[data-category-task]:checked', choices).map(node => node.value);
        setCategoryChoice(step, tasks, uncertainInput.checked && tasks.length === 0);
        persist();
        render(false);
      });
      uncertainLabel.append(uncertainInput, document.createTextNode(' 暫未分類／不屬三項任務'));
      choices.append(uncertainLabel);
      stage2Actions.append(choices);
      if (!categoryChoiceValid(step)) stage2Actions.append(el('p', 'curation-category-warning', '請先選擇至少一個任務，或標記「暫未分類」。'));
    }

    const bookmarked = bookmarks.includes(step.id);
    $('#curation-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#curation-prev').disabled = step.index === 0;
    $('#curation-next').disabled = categoryMode ? (!categoryChoiceValid(step) || (step.index === list.length - 1 && state.categorizeComplete)) : false;
    if (categoryMode) $('#curation-next').textContent = step.index === list.length - 1 ? (state.categorizeComplete ? 'Stage 2 已完成 ✓' : '完成 Stage 2 ✓') : '下一步 →';
    else $('#curation-next').textContent = step.final ? (state.stageComplete ? 'Stage 1 已完成 · 進入 Stage 2 →' : '完成 Stage 1 ✓') : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;

    const jump = $('#curation-step-jump');
    jump.replaceChildren();
    const unlocked = maxUnlockedIndex();
    for (const item of list) {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.disabled = false;
      jump.append(option);
    }
    jump.value = step.id;
    const bookmarkJump = $('#curation-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤');
    placeholder.value = '';
    bookmarkJump.append(placeholder);
    for (const id of bookmarks) {
      const item = activeStepMap().get(id);
      if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = id;
      bookmarkJump.append(option);
    }
    persist(state.categorizeComplete ? 'Stage 2 已完成；Stage 3–5 保持鎖定。' : state.stageComplete ? 'Stage 1 已完成；Stage 2 進度已儲存。' : '進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step);
    else { spotlight(); route(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail: {stage: categoryMode ? 2 : 1, stepId: step.id, index: step.index, completed, complete: categoryMode ? state.categorizeComplete : state.stageComplete}}));
  }

  function setCurrent(index, focus = true) {
    const list = activeSteps();
    const next = list[Math.max(0, Math.min(list.length - 1, index))];
    if (inCategoryStage()) state.categoryStepId = next.id;
    else state.currentStepId = next.id;
    render(focus);
  }

  function setStage(stageId, focus = true) {
    if (!['instruction', 'categorize'].includes(stageId)) return;
    state.activeStage = stageId;
    projectedStageIndex = stageIndexById[stageId];
    render(focus);
  }

  function setOpen(value) {
    state.open = value;
    stage.hidden = !value;
    dock.hidden = !value;
    document.body.classList.toggle('curation-active', value);
    launch.setAttribute('aria-pressed', String(value));
    launch.textContent = value ? '✦ 離開 Curation' : '✦ Super Curation';
    if (value) render(true);
    else {
      hideSpotlight();
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      $$('.curation-target').forEach(node => node.classList.remove('curation-target'));
      persist('已儲存離開位置');
    }
  }

  function openHelp() {
    const step = current();
    $('#curation-help-context').textContent = `${inCategoryStage() ? `Data File p.${step.page}` : step.sourcePage} · ${step.title} · STEP ID ${step.id}`;
    $('#curation-help-guidance').textContent = step.help || (inCategoryStage() ? '請指出哪個標題、文類或 Part 1 路線令你不確定；現在不用抽取詳細證據。' : '請指出哪一個詞語、來源或限制令你不確定。');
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
  $('#curation-prev').addEventListener('click', () => setCurrent(current().index - 1));
  $('#curation-next').addEventListener('click', () => {
    const step = current();
    if (inCategoryStage()) {
      if (!categoryChoiceValid(step)) return;
      if (!state.categoryCompletedIds.includes(step.id)) state.categoryCompletedIds.push(step.id);
      if (step.index === categorySteps.length - 1) {
        state.categorizeComplete = true;
        render(false);
        return;
      }
      setCurrent(step.index + 1);
      return;
    }
    if (step.final && state.stageComplete) {
      setStage('categorize');
      return;
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (step.final) {
      state.stageComplete = true;
      render(false);
      return;
    }
    setCurrent(step.index + 1);
  });
  $('#curation-bookmark').addEventListener('click', () => {
    const id = current().id;
    if (inCategoryStage()) state.categoryBookmarks = state.categoryBookmarks.includes(id) ? state.categoryBookmarks.filter(item => item !== id) : [...state.categoryBookmarks, id];
    else state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    render(false);
  });
  $('#curation-spotlight').addEventListener('change', event => {
    state.spotlight = event.target.checked;
    spotlight();
    persist();
  });
  $('#curation-step-jump').addEventListener('change', event => {
    const target = activeStepMap().get(event.target.value);
    if (!target || target.index > maxUnlockedIndex()) {
      event.target.value = current().id;
      return;
    }
    setCurrent(target.index);
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const target = activeStepMap().get(event.target.value);
    if (target) setCurrent(target.index);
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

  $$('.curation-stage-item', stage).forEach(button => button.addEventListener('click', () => setStage(button.dataset.stage)));

  document.addEventListener('click', event => {
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || !mark || inCategoryStage()) return;
    const ids = (mark.dataset.stepIds || '').split(',');
    const target = ids.map(id => stepById.get(id)).filter(Boolean).find(step => step.index <= current().index);
    if (!target) return;
    event.preventDefault();
    setCurrent(target.index);
  }, true);
  document.addEventListener('click', event => {
    const heading = event.target.closest?.('[data-category-step-id]');
    if (!state.open || !inCategoryStage() || !heading) return;
    const target = categoryStepById.get(heading.dataset.categoryStepId);
    if (!target || target.index > maxUnlockedIndex()) return;
    event.preventDefault();
    setCurrent(target.index);
  }, true);
  document.addEventListener('keydown', event => {
    if (!state.open || helpDialog.open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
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
  window.addEventListener('resize', () => { spotlight(); route(current()); });
  window.addEventListener('pageshow', () => { if (state.open) requestAnimationFrame(() => focusSource(current())); });
  window.addEventListener('pagehide', () => persist());

  window.EDMUND_2015_B2_CURATION_DEBUG = Object.freeze({
    version: `${lesson.version}+${categorization.version}`,
    steps: steps.map(({target, ...step}) => step),
    categorySteps: categorySteps.map(({target, ...step}) => step),
    targetAudit,
    getState: () => ({...state, position: current().index, stepId: current().id, stage: inCategoryStage() ? 2 : 1}),
    open: () => setOpen(true),
    close: () => setOpen(false),
    next: () => $('#curation-next').click(),
    prev: () => $('#curation-prev').click(),
    goById: id => {
      if (stepById.has(id)) { state.activeStage = 'instruction'; setCurrent(stepById.get(id).index); }
      else if (categoryStepById.has(id)) { state.activeStage = 'categorize'; setCurrent(categoryStepById.get(id).index); }
    },
    setStage: id => setStage(id, false),
    projectPriorStages,
    setCategory: (id, tasks = [], uncertain = false) => {
      if (!categoryStepById.has(id)) return false;
      const clean = [...new Set((Array.isArray(tasks) ? tasks : []).filter(task => 'ABC'.includes(task)))];
      setCategoryChoice(categoryStepById.get(id), clean, uncertain);
      render(false);
      return true;
    },
    setSpotlight: value => { state.spotlight = value !== false; render(false); },
    updatePodcastState: patch => {
      if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return {...state};
      Object.assign(state, patch);
      persist('Stage 3 進度已儲存。');
      return {...state};
    },
    reset: () => { state = blankState(); state.open = true; render(true); }
  });

  const deepLink = new URLSearchParams(location.search).get('curation') === '1';
  if (deepLink || state.open) setOpen(true);
})();
