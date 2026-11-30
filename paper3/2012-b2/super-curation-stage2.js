(() => {
  'use strict';

  const lesson = window.EDMUND_2012_B2_CATEGORY;
  const partOne = window.EDMUND_2012_B2_CURATION_DEBUG;
  if (!lesson || !lesson.steps?.length || !partOne) return;

  const STORAGE_SCHEMA = 1;
  const VALID_CHOICES = new Set(['A', 'B', 'C', 'U', 'I']);
  const SEQUENCE_CORRECTIONS = Object.freeze({
    // Earlier builds could retain the whole Bookmark sheet's A+B+C stamp on
    // this individual heading. The printed task contract never assigns the
    // book itself to A, B or C, so legacy state must return to Uncertain.
    'p2-note-lionel-book': Object.freeze(['U'])
  });
  const steps = lesson.steps.map((step, index) => ({...step, index, total: lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const targets = new Map();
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
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ').trim();

  for (const step of steps) {
    const target = $(step.selector);
    if (!target) targetAudit.push({stepId: step.id, selector: step.selector, reason: 'selector-missing'});
    else if (!canonical(target.textContent).includes(canonical(step.exactPhrase))) {
      targetAudit.push({stepId: step.id, selector: step.selector, phrase: step.exactPhrase, reason: 'phrase-missing'});
    }
    targets.set(step.id, target || null);
  }
  if (targetAudit.length) console.error('2012 Stage 2 target audit failed.', targetAudit);

  function blankCategoryState() {
    return {
      activeStage: 1,
      categorySequenceVersion: lesson.sequenceVersion,
      categoryCurrentStepId: steps[0].id,
      categoryCompletedIds: [],
      categoryConfirmedIds: [],
      categorySelections: {},
      categoryInitialSelections: {},
      categoryBookmarks: [],
      categoryRevisionOpenIds: [],
      categoryHelpOpenIds: [],
      categoryHelpDrafts: {},
      categorySpotlight: true,
      categoryStageComplete: false
    };
  }

  function validSelection(value) {
    const unique = [...new Set((Array.isArray(value) ? value : []).filter(item => VALID_CHOICES.has(item)))];
    if (unique.includes('I')) return ['I'];
    if (unique.includes('U')) return ['U'];
    return unique.filter(item => 'ABC'.includes(item)).sort((a, b) => 'ABC'.indexOf(a) - 'ABC'.indexOf(b));
  }

  function restore(raw) {
    const next = blankCategoryState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    const needsSequenceCorrection = raw.categorySequenceVersion !== lesson.sequenceVersion;
    const known = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
    next.categoryCompletedIds = known(raw.categoryCompletedIds);
    next.categoryConfirmedIds = known(raw.categoryConfirmedIds).filter(id => stepById.get(id)?.kind === 'category');
    next.categoryBookmarks = known(raw.categoryBookmarks);
    next.categoryRevisionOpenIds = known(raw.categoryRevisionOpenIds);
    next.categoryHelpOpenIds = known(raw.categoryHelpOpenIds);
    next.categoryCurrentStepId = stepById.has(raw.categoryCurrentStepId)
      ? raw.categoryCurrentStepId
      : steps.find(step => !next.categoryCompletedIds.includes(step.id))?.id || steps.at(-1).id;
    for (const field of ['categorySelections', 'categoryInitialSelections']) {
      if (!raw[field] || typeof raw[field] !== 'object' || Array.isArray(raw[field])) continue;
      for (const [id, value] of Object.entries(raw[field])) {
        if (stepById.get(id)?.kind !== 'category') continue;
        const cleaned = validSelection(value);
        if (cleaned.length) next[field][id] = cleaned;
      }
    }
    if (needsSequenceCorrection) {
      for (const [id, corrected] of Object.entries(SEQUENCE_CORRECTIONS)) {
        if (!stepById.has(id)) continue;
        next.categorySelections[id] = [...corrected];
        if (Object.hasOwn(next.categoryInitialSelections, id)) next.categoryInitialSelections[id] = [...corrected];
      }
    }
    if (raw.categoryHelpDrafts && typeof raw.categoryHelpDrafts === 'object' && !Array.isArray(raw.categoryHelpDrafts)) {
      next.categoryHelpDrafts = Object.fromEntries(Object.entries(raw.categoryHelpDrafts)
        .filter(([id, value]) => stepById.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    next.categorySpotlight = typeof raw.spotlight === 'boolean'
      ? raw.spotlight
      : raw.categorySpotlight !== false;
    next.categoryStageComplete = raw.categoryStageComplete === true
      && steps.every(step => next.categoryCompletedIds.includes(step.id)
        && next.categoryConfirmedIds.includes(step.id));
    next.activeStage = [1, 2, 3, 4].includes(raw.activeStage) ? raw.activeStage : 1;
    return next;
  }

  function readWrapper() {
    try {
      const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
      return stored?.schema === STORAGE_SCHEMA && stored.state && typeof stored.state === 'object' ? stored : null;
    } catch (error) {
      console.warn('2012 Stage 2 state could not be read.', error);
      return null;
    }
  }

  let state = restore(readWrapper()?.state);

  function categorySlice() {
    return {
      activeStage: state.activeStage,
      categorySequenceVersion: lesson.sequenceVersion,
      categoryCurrentStepId: state.categoryCurrentStepId,
      categoryCompletedIds: [...state.categoryCompletedIds],
      categoryConfirmedIds: [...state.categoryConfirmedIds],
      categorySelections: structuredClone(state.categorySelections),
      categoryInitialSelections: structuredClone(state.categoryInitialSelections),
      categoryBookmarks: [...state.categoryBookmarks],
      categoryRevisionOpenIds: [...state.categoryRevisionOpenIds],
      categoryHelpOpenIds: [...state.categoryHelpOpenIds],
      categoryHelpDrafts: {...state.categoryHelpDrafts},
      categorySpotlight: state.categorySpotlight,
      categoryStageComplete: state.categoryStageComplete
    };
  }

  function persist(message = 'Stage 2 進度已自動儲存在此瀏覽器') {
    const status = $('#p2-save-status');
    try {
      const previous = readWrapper();
      const mergedState = {...(previous?.state || {}), ...categorySlice()};
      localStorage.setItem(lesson.storageKey, JSON.stringify({
        schema: STORAGE_SCHEMA,
        version: lesson.version,
        state: mergedState
      }));
      if (status) status.textContent = message;
      return true;
    } catch (error) {
      if (status) status.textContent = '未能儲存；本次操作仍可繼續。';
      return false;
    }
  }

  const stage = el('nav', 'curation-stage p2-curation-stage');
  stage.hidden = true;
  stage.setAttribute('aria-label', 'Super Curation 五階段進度');
  stage.innerHTML = `
    <div class="curation-stage-line"></div><div class="curation-stage-fill"></div>
    <div class="curation-stage-items">
      <button type="button" class="curation-stage-item done" data-stage="instruction"><span class="curation-stage-dot">✓</span><span class="curation-stage-label">任務指示</span><span class="curation-stage-count">67/67</span></button>
      <button type="button" class="curation-stage-item active" data-stage="categorize" aria-current="step"><span class="curation-stage-dot">2</span><span class="curation-stage-label">資料分類</span><span class="curation-stage-count">0/${steps.length}</span></button>
      <button type="button" class="curation-stage-item" data-stage="podcast"><span class="curation-stage-dot">3</span><span class="curation-stage-label">聽錄音</span><span class="curation-stage-count">可選擇</span></button>
      <button type="button" class="curation-stage-item" data-stage="data"><span class="curation-stage-dot">4</span><span class="curation-stage-label">逐句取證</span><span class="curation-stage-count">可選擇</span></button>
      <button type="button" class="curation-stage-item" data-stage="writing"><span class="curation-stage-dot">5</span><span class="curation-stage-label">三篇寫作</span><span class="curation-stage-count">可選擇</span></button>
    </div>`;

  const dock = el('aside', 'curation-dock p2-curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2012 Super Curation 資料分類面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2012 B2 · SUPER CURATION · STAGE 2</span><button type="button" id="p2-close" aria-label="離開 Super Curation">×</button></div>
    <div class="curation-actions p2-actions-top"><button type="button" id="p2-prev">← 上一步</button><button type="button" id="p2-help" aria-expanded="false">需要更多協助</button><button type="button" id="p2-next">下一步 →</button></div>
    <div class="curation-header"><span>先按文件標題、文類與 Stage 1 路線作暫定分類，再在閱讀後修正。</span><button type="button" id="p2-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="p2-step-jump" aria-label="跳至任何 Stage 2 分類步驟"></select></label><label>書籤<select id="p2-bookmark-jump" aria-label="跳至分類書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="p2-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="p2-step-count"></span><progress id="p2-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 2 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="p2-spotlight"> 聚光燈</label><span>Stage 2 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 問卷引言</span><span class="color-B">B · 身體語言建議頁</span><span class="color-C">C · 學校 newsletter</span><span class="color-uncertain">? · 未確定</span><span class="color-instruction">i · 只屬指示</span></div>
    <div class="curation-content p2-content">
      <p id="p2-source"></p><h2 id="p2-title"></h2><blockquote id="p2-quote"></blockquote>
      <p id="p2-document-type" class="curation-type"></p>
      <dl id="p2-metadata" class="p2-metadata"></dl>
      <div id="p2-explanation"></div>
      <button type="button" id="p2-revision-toggle" class="curation-small" aria-expanded="false">顯示讀後修正</button>
      <div id="p2-revision-panel" class="p2-revision-panel" hidden><strong>讀後修訂提示</strong><p id="p2-revision"></p><p id="p2-possible"></p></div>
      <fieldset id="p2-choices" class="curation-category-choices"><legend>你的暫定分類</legend></fieldset>
      <div id="p2-support" class="p2-support" hidden>
        <strong>需要更多協助</strong><p>指出令你不確定的標題、文類或任務路線；草稿不會傳送。</p>
        <label for="p2-help-question">仍有疑問？可留下私人草稿</label>
        <textarea id="p2-help-question" rows="3" maxlength="4000" placeholder="例如：為甚麼只看標題時要先標未確定？"></textarea>
        <button type="button" id="p2-save-help">儲存問題草稿</button><small id="p2-help-status" role="status"></small>
      </div>
    </div>
    <div class="curation-save"><small id="p2-save-status" role="status">尚未儲存</small></div>`;

  const bank = el('aside', 'p2-category-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label', '三項寫作證據庫');
  bank.innerHTML = `<h2>三項寫作證據庫</h2><p>Stage 2 只作來源分類；逐句取證會在 Stage 4 才加入。</p>${['A', 'B', 'C'].map(task => `<section class="p2-bank-task p2-bank-${task}"><strong>Task ${task}</strong><span>0 句</span></section>`).join('')}`;

  const masks = Array.from({length: 4}, () => {
    const mask = el('div', 'curation-mask p2-curation-mask');
    mask.hidden = true;
    document.body.append(mask);
    return mask;
  });
  document.body.append(stage, dock, bank);

  const choiceLabels = {
    A: 'Task A', B: 'Task B', C: 'Task C', U: '未確定', I: '只屬指示'
  };
  const current = () => stepById.get(state.categoryCurrentStepId) || steps[0];
  const completedCount = () => state.categoryCompletedIds.length;
  const maxUnlockedIndex = () => steps.length - 1;
  const selectionFor = step => validSelection(
    Object.hasOwn(state.categorySelections, step.id) ? state.categorySelections[step.id] : step.initialTasks
  );

  function choiceText(values) {
    if (!values?.length) return '尚未分類';
    if (values.includes('I')) return '只屬指示';
    if (values.includes('U')) return '未確定';
    return values.map(task => `Task ${task}`).join(' + ');
  }

  function hideSpotlight() {
    for (const mask of masks) mask.hidden = true;
  }

  function spotlight() {
    const target = targets.get(current().id);
    if (state.activeStage !== 2 || !state.categorySpotlight || !target?.isConnected) {
      hideSpotlight();
      return;
    }
    const rect = target.getBoundingClientRect();
    const pad = 13;
    const left = Math.max(0, rect.left - pad);
    const top = Math.max(0, rect.top - pad);
    const right = Math.min(innerWidth, rect.right + pad);
    const bottom = Math.min(innerHeight, rect.bottom + pad);
    const geometry = [
      [0, 0, innerWidth, top], [0, top, left, Math.max(0, bottom - top)],
      [right, top, Math.max(0, innerWidth - right), Math.max(0, bottom - top)],
      [0, bottom, innerWidth, Math.max(0, innerHeight - bottom)]
    ];
    masks.forEach((mask, index) => {
      const [x, y, width, height] = geometry[index];
      Object.assign(mask.style, {left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px`});
      mask.hidden = width <= 0 || height <= 0;
    });
  }

  function clearProjection() {
    $$('.p2-category-target').forEach(node => node.classList.remove('p2-category-target'));
  }

  function setTarget(step) {
    clearProjection();
    const target = targets.get(step.id);
    if (!target?.isConnected) return;
    target.classList.add('p2-category-target');
  }

  function stampNode(step) {
    const target = targets.get(step.id);
    if (!target) return null;
    let stamp = target.querySelector(':scope > .p2-category-stamps');
    if (!stamp) {
      stamp = el('span', 'p2-category-stamps');
      stamp.setAttribute('aria-label', '暫定分類');
      target.append(stamp);
    }
    return stamp;
  }

  function syncStamps(step) {
    for (const item of steps.filter(entry => entry.kind === 'category')) {
      const stamp = stampNode(item);
      if (!stamp) continue;
      const reached = item.index <= step.index;
      const confirmed = state.categoryConfirmedIds.includes(item.id);
      const isCurrent = item.id === step.id;
      const visible = reached && (confirmed || isCurrent);
      stamp.hidden = !visible;
      stamp.replaceChildren();
      if (!visible) continue;
      const values = selectionFor(item);
      for (const value of values) {
        const badge = el('span', `p2-stamp p2-stamp-${value}`, value === 'U' ? '?' : value === 'I' ? 'i' : value);
        badge.title = choiceLabels[value];
        stamp.append(badge);
      }
    }
  }

  // Stage 3 is a cumulative teaching view, not a locked assessment reveal.
  // Show every Stage 2 heading classification: prefer the learner's saved
  // revision and otherwise use the paper-derived initial classification.
  function syncAllStamps() {
    for (const item of steps.filter(entry => entry.kind === 'category')) {
      const stamp = stampNode(item);
      if (!stamp) continue;
      stamp.hidden = false;
      stamp.replaceChildren();
      for (const value of selectionFor(item)) {
        const badge = el('span', `p2-stamp p2-stamp-${value}`, value === 'U' ? '?' : value === 'I' ? 'i' : value);
        badge.title = choiceLabels[value];
        stamp.append(badge);
      }
    }
  }

  function focusSource(step) {
    const target = targets.get(step.id);
    if (!target?.isConnected) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    target.scrollIntoView({block: 'center', inline: 'nearest', behavior});
    requestAnimationFrame(() => requestAnimationFrame(spotlight));
  }

  function renderChoices(step) {
    const fieldset = $('#p2-choices');
    fieldset.replaceChildren(el('legend', '', '你的暫定分類'));
    const selected = selectionFor(step);
    for (const value of ['A', 'B', 'C', 'U', 'I']) {
      if (value === 'I' && !step.initialTasks.includes('I')) continue;
      if (value !== 'I' && step.initialTasks.includes('I')) continue;
      const label = el('label', `p2-choice p2-choice-${value}`);
      const input = el('input');
      input.type = 'checkbox';
      input.value = value;
      input.checked = selected.includes(value);
      input.addEventListener('change', () => {
        if (value === 'U' && input.checked) {
          $$('input', fieldset).filter(item => item.value !== 'U').forEach(item => { item.checked = false; });
        } else if ('ABC'.includes(value) && input.checked) {
          const uncertain = $('input[value="U"]', fieldset);
          if (uncertain) uncertain.checked = false;
        }
        const chosen = validSelection($$('input:checked', fieldset).map(item => item.value));
        state.categorySelections[step.id] = chosen;
        syncStamps(step);
        $('#p2-next').disabled = chosen.length === 0;
        persist('分類選擇已儲存；按「下一步」確認本步。');
      });
      label.append(input, document.createTextNode(` ${choiceLabels[value]}`));
      fieldset.append(label);
    }
  }

  function render(focus = false) {
    const step = current();
    setTarget(step);
    syncStamps(step);
    const completed = completedCount();
    $('.curation-stage-fill', stage).style.width = state.categoryStageComplete ? '40%' : '20%';
    const stageTwo = $('.curation-stage-item[data-stage="categorize"]', stage);
    stageTwo.classList.toggle('done', state.categoryStageComplete);
    stageTwo.classList.toggle('active', !state.categoryStageComplete);
    stageTwo.querySelector('.curation-stage-count').textContent = `${completed}/${steps.length}`;

    $('#p2-bookmark-count').textContent = state.categoryBookmarks.length ? `${state.categoryBookmarks.length} 個書籤` : '尚無書籤';
    $('#p2-step-count').textContent = `步驟 ${step.index + 1} / ${steps.length} · 完成 ${completed} / ${steps.length}`;
    $('#p2-progress').value = completed;
    $('#p2-source').textContent = step.sourceRef;
    $('#p2-title').textContent = step.title;
    $('#p2-quote').textContent = step.exactPhrase;
    $('#p2-document-type').textContent = step.documentType;
    $('#p2-explanation').replaceChildren(el('p', 'curation-process', step.initialExplanation));

    const metadata = $('#p2-metadata');
    metadata.replaceChildren();
    const fields = [
      ['作者／來源', step.writerSource], ['預期讀者', step.intendedReader], ['日期', step.date]
    ].filter(([, value]) => value);
    metadata.hidden = fields.length === 0;
    for (const [label, value] of fields) {
      metadata.append(el('dt', '', label), el('dd', '', value));
    }

    renderChoices(step);
    const revisionOpen = state.categoryRevisionOpenIds.includes(step.id);
    $('#p2-revision-panel').hidden = !revisionOpen;
    $('#p2-revision-toggle').setAttribute('aria-expanded', String(revisionOpen));
    $('#p2-revision-toggle').textContent = revisionOpen ? '收起讀後修正' : '顯示讀後修正';
    $('#p2-revision').textContent = step.verificationReminder;
    $('#p2-possible').textContent = `逐句核實後可能分類：${choiceText(step.possibleFinalTasks)}。這是修訂方向，不是本階段的證據答案。`;
    const helpOpen = state.categoryHelpOpenIds.includes(step.id);
    $('#p2-support').hidden = !helpOpen;
    $('#p2-help').setAttribute('aria-expanded', String(helpOpen));
    $('#p2-help').textContent = helpOpen ? '收起協助' : '需要更多協助';
    $('#p2-help-question').value = state.categoryHelpDrafts[step.id] || '';
    $('#p2-help-status').textContent = state.categoryHelpDrafts[step.id] ? '已儲存私人問題草稿。' : '草稿只會儲存在此瀏覽器。';

    const bookmarked = state.categoryBookmarks.includes(step.id);
    $('#p2-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#p2-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#p2-prev').disabled = false;
    $('#p2-prev').textContent = step.index === 0 ? '← 返回 Stage 1' : '← 上一步';
    const selected = selectionFor(step);
    const atFinalStep = step.index === steps.length - 1;
    $('#p2-next').disabled = selected.length === 0 || (state.categoryStageComplete && atFinalStep);
    $('#p2-next').textContent = state.categoryStageComplete && atFinalStep
      ? 'Stage 2 已完成 ✓'
      : atFinalStep ? '完成本集 ✓'
        : state.categoryConfirmedIds.includes(step.id) ? '下一步 →' : '確認並下一步 →';
    $('#p2-spotlight').checked = state.categorySpotlight;

    const jump = $('#p2-step-jump');
    jump.replaceChildren();
    const unlocked = maxUnlockedIndex();
    for (const item of steps) {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.disabled = false;
      jump.append(option);
    }
    jump.value = step.id;
    const bookmarkJump = $('#p2-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤');
    placeholder.value = '';
    bookmarkJump.append(placeholder);
    for (const id of state.categoryBookmarks) {
      const item = stepById.get(id);
      if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = id;
      bookmarkJump.append(option);
    }

    persist(state.categoryStageComplete
      ? 'Stage 2 已完成；可進入 Stage 3。'
      : 'Stage 2 進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step);
    else spotlight();
    window.dispatchEvent(new CustomEvent('super-curation:render', {
      detail: {stage: 2, stepId: step.id, index: step.index, completed, complete: state.categoryStageComplete}
    }));
  }

  function setCurrent(index, focus = true) {
    const next = steps[Math.max(0, Math.min(steps.length - 1, index))];
    state.categoryCurrentStepId = next.id;
    render(focus);
  }

  function setOpen(value, {preserveConfirmedStamps = false} = {}) {
    stage.hidden = !value;
    dock.hidden = !value;
    bank.hidden = !value;
    document.body.classList.toggle('curation-active', value);
    document.body.classList.toggle('curation-stage2-active', value);
    if (value) render(true);
    else {
      hideSpotlight();
      clearProjection();
      if (preserveConfirmedStamps) syncAllStamps();
      else $$('.p2-category-stamps').forEach(node => { node.hidden = true; });
    }
  }

  function enter() {
    partOne.close();
    partOne.projectProgress?.();
    $$('.curation-route-redacted').forEach(node => {
      node.classList.remove('curation-route-redacted');
      node.removeAttribute('aria-hidden');
    });
    state.activeStage = 2;
    const url = new URL(location.href);
    url.searchParams.set('curation', '2');
    history.replaceState(history.state, '', url);
    persist('已進入 Stage 2 · 資料分類');
    setOpen(true);
    return true;
  }

  function returnToPartOne() {
    state.activeStage = 1;
    const url = new URL(location.href);
    url.searchParams.set('curation', '1');
    history.replaceState(history.state, '', url);
    persist('已返回 Stage 1；Stage 2 進度保留。');
    setOpen(false);
    partOne.open();
  }

  function confirmCurrent() {
    const step = current();
    const values = selectionFor(step);
    if (!values.length) return false;
    state.categorySelections[step.id] = values;
    if (!Object.hasOwn(state.categoryInitialSelections, step.id)) {
      state.categoryInitialSelections[step.id] = [...values];
    }
    if (!state.categoryConfirmedIds.includes(step.id)) state.categoryConfirmedIds.push(step.id);
    if (!state.categoryCompletedIds.includes(step.id)) state.categoryCompletedIds.push(step.id);
    state.categoryStageComplete = steps.every(item => state.categoryConfirmedIds.includes(item.id));
    if (step.index === steps.length - 1) {
      render(false);
      return true;
    }
    setCurrent(step.index + 1);
    return true;
  }

  $('#p2-close').addEventListener('click', () => returnToPartOne());
  $('.curation-stage-item[data-stage="instruction"]', stage).addEventListener('click', returnToPartOne);
  $('#p2-prev').addEventListener('click', () => {
    if (current().index === 0) returnToPartOne();
    else setCurrent(current().index - 1);
  });
  $('#p2-next').addEventListener('click', confirmCurrent);
  $('#p2-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.categoryBookmarks = state.categoryBookmarks.includes(id)
      ? state.categoryBookmarks.filter(item => item !== id)
      : [...state.categoryBookmarks, id];
    render(false);
  });
  $('#p2-spotlight').addEventListener('change', event => {
    partOne.setSpotlight(event.target.checked);
    persist();
  });
  $('#p2-help').addEventListener('click', () => {
    const id = current().id;
    state.categoryHelpOpenIds = state.categoryHelpOpenIds.includes(id)
      ? state.categoryHelpOpenIds.filter(item => item !== id)
      : [...state.categoryHelpOpenIds, id];
    render(false);
  });
  $('#p2-revision-toggle').addEventListener('click', () => {
    const id = current().id;
    state.categoryRevisionOpenIds = state.categoryRevisionOpenIds.includes(id)
      ? state.categoryRevisionOpenIds.filter(item => item !== id)
      : [...state.categoryRevisionOpenIds, id];
    render(false);
  });
  $('#p2-save-help').addEventListener('click', () => {
    const value = $('#p2-help-question').value.trim();
    if (value) state.categoryHelpDrafts[current().id] = value;
    else delete state.categoryHelpDrafts[current().id];
    persist('問題草稿已儲存在此瀏覽器；未有傳送。');
    $('#p2-help-status').textContent = '問題草稿已儲存在此瀏覽器；未有傳送。';
  });
  $('#p2-step-jump').addEventListener('change', event => {
    const target = stepById.get(event.target.value);
    if (!target) {
      event.target.value = current().id;
      return;
    }
    setCurrent(target.index);
  });
  $('#p2-bookmark-jump').addEventListener('change', event => {
    const target = stepById.get(event.target.value);
    if (target) setCurrent(target.index);
    event.target.value = '';
  });

  document.addEventListener('keydown', event => {
    if (state.activeStage !== 2 || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (current().index === 0) returnToPartOne();
      else setCurrent(current().index - 1);
    } else if (event.key === 'ArrowRight' && !$('#p2-next').disabled) {
      event.preventDefault();
      confirmCurrent();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      returnToPartOne();
    }
  });
  window.addEventListener('scroll', spotlight, {passive: true});
  window.addEventListener('resize', spotlight);
  window.addEventListener('pagehide', () => persist());
  window.addEventListener('super-curation:spotlight-change', event => {
    state.categorySpotlight = event.detail?.enabled !== false;
    const control = $('#p2-spotlight');
    if (control) control.checked = state.categorySpotlight;
    spotlight();
  });

  function updatePartOneGate() {
    const partOneStage = $('.curation-stage:not(.p2-curation-stage)');
    if (!partOneStage) return;
    const button = $('.curation-stage-item[data-stage="categorize"]', partOneStage);
    if (!button) return;
    const complete = partOne.getState().stageComplete;
    button.disabled = false;
    button.querySelector('.curation-stage-count').textContent = complete ? '已完成' : '可選擇';
    button.onclick = enter;
    const next = $('#curation-next');
    if (complete && partOne.getState().stepId === 'p1-stage-complete' && next) {
      next.disabled = false;
      next.textContent = '進入 Stage 2 →';
    }
  }

  window.addEventListener('super-curation:render', event => {
    if (event.detail?.stage === 1) updatePartOneGate();
  });

  window.EDMUND_2012_B2_CATEGORY_DEBUG = Object.freeze({
    version: lesson.version,
    steps: steps.map(step => ({...step})),
    targetAudit,
    getState: () => ({...categorySlice(), position: current().index, stepId: current().id}),
    enter,
    hide: () => setOpen(false),
    hideForStageThree: () => setOpen(false, {preserveConfirmedStamps: true}),
    syncConfirmedStamps: syncAllStamps,
    syncAllStamps,
    setActiveStage: value => { state.activeStage = [1, 2, 3, 4].includes(value) ? value : 2; persist(); },
    returnToPartOne,
    next: confirmCurrent,
    prev: () => current().index === 0 ? returnToPartOne() : setCurrent(current().index - 1),
    goById: id => { if (stepById.has(id)) setCurrent(stepById.get(id).index); },
    setSpotlight: value => { partOne.setSpotlight(value !== false); persist(); },
    setSelection: values => {
      const step = current();
      if (step.kind !== 'category') return;
      state.categorySelections[step.id] = validSelection(values);
      render(false);
    },
    reset: () => {
      const activeStage = state.activeStage;
      const spotlightPreference = state.categorySpotlight;
      state = blankCategoryState();
      state.categorySpotlight = spotlightPreference;
      state.activeStage = activeStage;
      persist('Stage 2 進度已重設。');
      if (activeStage === 2) render(true);
    }
  });

  updatePartOneGate();
  const requestedStage = new URLSearchParams(location.search).get('curation');
  // An explicit deep link always wins over a restored stage. This prevents a
  // stale Stage 2/3 save from closing Stage 1 during a ?curation=1 re-entry.
  if (requestedStage === '1') {
    state.activeStage = 1;
    persist();
  } else if (requestedStage === '2' || (!requestedStage && state.activeStage === 2)) {
    enter();
  }

  // Stage 3 is paper-specific. Load its audited data before the single owner.
  function loadStageThreeController() {
    if (document.querySelector('[data-curation-stage="3-controller"]')) return;
    const controller = document.createElement('script');
    controller.src = 'super-curation-stage3.js?v=2012b2p3v18';
    controller.dataset.curationStage = '3-controller';
    document.head.append(controller);
  }
  if (window.EDMUND_2012_B2_PODCAST) loadStageThreeController();
  else {
    const data = document.createElement('script');
    data.src = 'super-curation-stage3-data.js?v=2012b2p3v6';
    data.dataset.curationStage = '3-data';
    data.addEventListener('load', loadStageThreeController, {once: true});
    document.head.append(data);
  }
})();
