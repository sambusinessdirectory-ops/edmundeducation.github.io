(() => {
  'use strict';

  const lesson = window.EDMUND_2012_B2_CURATION;
  if (!lesson || !lesson.steps?.length || !document.querySelector('#page-4 .email-window')) return;

  const STORAGE_SCHEMA = 1;
  const LEGACY_STAGE_ONE_ORIGIN = 'http://127.0.0.1:8772';
  const LEGACY_STAGE_ONE_MIGRATION = 'edmund-paper3-2012-b2-stage1-migrated-from-8772-v1';
  const steps = lesson.steps.map((step, index) => ({...step, index, total: lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id, step]));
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

  function blankState() {
    return {
      version: lesson.version,
      currentStepId: steps[0].id,
      completedIds: [],
      bookmarks: [],
      spotlight: true,
      open: false,
      stageComplete: false,
      helpDrafts: {}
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
    next.stageComplete = raw.stageComplete === true
      && steps.every(step => next.completedIds.includes(step.id));
    if (raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)) {
      next.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts)
        .filter(([id, value]) => stepById.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    return next;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
    if (stored?.schema === STORAGE_SCHEMA) state = restore(stored.state);
  } catch (error) {
    console.warn('2012 Super Curation state could not be restored.', error);
  }

  function persist(message = '進度已自動儲存在此瀏覽器') {
    const status = $('#curation-save-status');
    try {
      // Part 1 and Part 2 share one versioned slot. Preserve stage-specific
      // fields owned by later controllers when this controller saves.
      let previousState = {};
      try {
        const previous = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
        if (previous?.schema === STORAGE_SCHEMA && previous.state && typeof previous.state === 'object') {
          previousState = previous.state;
        }
      } catch (_) { /* the validated Part 1 state below replaces a corrupt slot */ }
      localStorage.setItem(lesson.storageKey, JSON.stringify({
        schema: STORAGE_SCHEMA,
        version: lesson.version,
        state: {...previousState, ...state}
      }));
      if (status) status.textContent = message;
      return true;
    } catch (error) {
      if (status) status.textContent = '未能儲存；本次操作仍可繼續。';
      return false;
    }
  }

  // The 2025 reference uses one spotlight preference for every chapter. The
  // 2012 lesson has separate stage controllers, so Stage 1 owns the canonical
  // persisted value and broadcasts it to every controller already mounted.
  function setSpotlightPreference(value) {
    state.spotlight = value !== false;
    const control = $('#curation-spotlight');
    if (control) control.checked = state.spotlight;
    spotlight();
    persist();
    window.dispatchEvent(new CustomEvent('super-curation:spotlight-change', {
      detail: {enabled: state.spotlight}
    }));
  }

  function migrateLegacyStageOneProgress() {
    if (location.origin !== 'http://127.0.0.1:8766' || localStorage.getItem(LEGACY_STAGE_ONE_MIGRATION) === 'done') return;
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Local Stage 1 progress migration';
    frame.src = `${LEGACY_STAGE_ONE_ORIGIN}/paper3/2012-b2/progress-bridge.html?target=${encodeURIComponent(location.origin)}`;
    let timer = 0;
    const cleanup = () => {
      clearTimeout(timer);
      removeEventListener('message', receive);
      frame.remove();
    };
    const receive = event => {
      if (event.origin !== LEGACY_STAGE_ONE_ORIGIN || event.source !== frame.contentWindow) return;
      if (event.data?.type !== 'edmund-2012-b2-stage1-progress-response') return;
      try {
        const legacyWrapper = JSON.parse(event.data.value || 'null');
        const legacy = legacyWrapper?.schema === STORAGE_SCHEMA ? restore(legacyWrapper.state) : null;
        if (legacy && legacy.completedIds.length > state.completedIds.length) {
          state.completedIds = [...legacy.completedIds];
          state.currentStepId = legacy.currentStepId;
          state.stageComplete = legacy.stageComplete;
          state.bookmarks = [...new Set([...state.bookmarks, ...legacy.bookmarks])];
          state.helpDrafts = {...legacy.helpDrafts, ...state.helpDrafts};
          syncReveal(state.stageComplete ? steps.at(-1) : current());
          persist(`已從 8772 恢復 Stage 1 進度：${state.completedIds.length}/${steps.length}`);
          dispatchEvent(new CustomEvent('super-curation:stage1-migrated', {
            detail:{completed:state.completedIds.length,total:steps.length,complete:state.stageComplete}
          }));
        }
        localStorage.setItem(LEGACY_STAGE_ONE_MIGRATION, 'done');
      } catch (error) {
        console.warn('2012 Stage 1 legacy progress could not be migrated.', error);
      }
      cleanup();
    };
    addEventListener('message', receive);
    frame.addEventListener('load', () => frame.contentWindow?.postMessage({type:'edmund-2012-b2-stage1-progress-request'}, LEGACY_STAGE_ONE_ORIGIN), {once:true});
    timer = setTimeout(cleanup, 4000);
    document.body.append(frame);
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
  if (targetAudit.length) console.error('2012 Stage 1 target audit failed.', targetAudit);

  const taskParagraphs = {
    A: $('#page-4 .email-window .email-content .bilingual:nth-of-type(3) p[lang="en"]'),
    B: $('#page-4 .email-window .email-content .bilingual:nth-of-type(6) p[lang="en"]'),
    C: $('#page-4 .email-window .email-content .bilingual:nth-of-type(9) p[lang="en"]')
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
      ${lesson.stages.map((item, index) => `<button type="button" class="curation-stage-item${index === 0 ? ' active' : ''}" data-stage="${item.id}" ${item.enabled ? '' : 'disabled'} aria-current="${index === 0 ? 'step' : 'false'}"><span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${item.label}</span><span class="curation-stage-count">${index === 0 ? `0/${steps.length}` : item.enabled ? '可選擇' : item.status || '未實作'}</span></button>`).join('')}
    </div>`;

  const dock = el('aside', 'curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2012 Super Curation 教學面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2012 B2 · SUPER CURATION · STAGE 1</span><button type="button" id="curation-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>先找身分、讀者、文類、內容要求、指定來源和限制。</span><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="curation-step-jump" aria-label="跳至任何 Stage 1 步驟"></select></label><label>書籤<select id="curation-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="curation-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 1 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-stage-label">Stage 1 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 問卷引言</span><span class="color-B">B · 身體語言建議頁</span><span class="color-C">C · 學校 newsletter</span><span class="color-hint">來源／提示</span><span class="color-noise">不取材</span></div>
    <div class="curation-content">
      <p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote"></blockquote>
      <p id="curation-translation" class="curation-translation"></p><p id="curation-type" class="curation-type"></p>
      <div id="curation-explanation"></div><div id="curation-points" class="curation-points" hidden></div>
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
  routeArrow.innerHTML = '<defs><marker id="curation-route-tip-2012" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-tip-2012)"/>';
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

  const current = () => stepById.get(state.currentStepId) || steps[0];
  const typeLabel = step => step.final ? 'Stage 1 · 完成檢查' : step.type === 1 ? 'Task A · 任務要求' : step.type === 2 ? 'Task B · 任務要求' : step.type === 3 ? 'Task C · 任務要求' : step.type === 4 ? '重要語氣／資格' : step.type === 6 ? '不寫入答案' : '來源／格式提示';

  function setTarget(step) {
    $$('.curation-target').forEach(node => {
      node.classList.remove('curation-target');
      node.removeAttribute('data-curation-current');
    });
    $$('.curation-route-redacted').forEach(node => {
      node.classList.remove('curation-route-redacted');
      node.removeAttribute('aria-hidden');
    });
    if (!step.target?.isConnected) return;
    step.target.classList.add('curation-target');
    step.target.dataset.curationCurrent = step.task || (step.type ? `type-${step.type}` : 'hint');
    if (!step.sourceJump) return;

    // Part 1 teaches the route, not the evidence: retain only the referenced
    // heading/template and conceal every sibling on the path to the page root.
    const page = step.target.closest('.recreated-page');
    let branch = step.target;
    while (page && branch && branch !== page) {
      for (const sibling of branch.parentElement?.children || []) {
        if (sibling === branch) continue;
        sibling.classList.add('curation-route-redacted');
        sibling.setAttribute('aria-hidden', 'true');
      }
      branch = branch.parentElement;
    }
  }

  function syncReveal(step) {
    $$('.curation-mark').forEach(mark => mark.classList.remove('is-revealed'));
    for (const item of steps.slice(0, step.index + 1)) {
      for (const mark of marksByStep.get(item.id) || []) mark.classList.add('is-revealed');
    }
    for (const [task, paragraph] of Object.entries(taskParagraphs)) {
      if (!paragraph) continue;
      const firstIndex = steps.findIndex(item => item.task === task && (item.page === 4 || item.page === 'Data File p.4'));
      paragraph.classList.toggle('curation-task-revealed', firstIndex >= 0 && step.index >= firstIndex);
    }
  }

  // Later stages are cumulative views of the same paper. They always show the
  // full Stage 1 teaching layer, even when a learner enters them freely with a
  // fresh progress slot. The rail counter remains the honest saved progress;
  // visible teaching annotations are not used as a completion claim.
  function projectProgress() {
    syncReveal(steps.at(-1));
    $$('.curation-target').forEach(node => {
      node.classList.remove('curation-target');
      delete node.dataset.curationCurrent;
    });
    $$('.curation-route-redacted').forEach(node => {
      node.classList.remove('curation-route-redacted');
      node.removeAttribute('aria-hidden');
    });
    hideSpotlight();
    routeArrow.setAttribute('hidden', '');
    routeCallout.hidden = true;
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
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    step.target.scrollIntoView({block: 'center', inline: 'nearest', behavior});
    requestAnimationFrame(() => requestAnimationFrame(() => { spotlight(); route(step); }));
  }

  function maxUnlockedIndex() {
    return steps.length - 1;
  }

  function render(focus = false) {
    const step = current();
    syncReveal(step);
    setTarget(step);
    stage.classList.toggle('is-complete', state.stageComplete);
    const completed = state.completedIds.length;
    $('.curation-stage-fill', stage).style.width = state.stageComplete ? '20%' : '0%';
    const stageOne = $('.curation-stage-item[data-stage="instruction"]', stage);
    stageOne.classList.toggle('done', state.stageComplete);
    stageOne.classList.toggle('active', !state.stageComplete);
    stageOne.querySelector('.curation-stage-count').textContent = `${completed}/${steps.length}`;

    $('#curation-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-step-count').textContent = `步驟 ${step.index + 1} / ${steps.length} · 完成 ${completed} / ${steps.length}`;
    $('#curation-progress').value = completed;
    $('#curation-source').textContent = step.final ? 'STAGE 1 · COMPLETION' : `${step.sourcePage}${step.task ? ` · Task ${step.task}` : ''}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = step.quote || step.phrase;
    $('#curation-translation').textContent = step.translation || '';
    $('#curation-translation').hidden = !step.translation;
    const type = $('#curation-type');
    type.textContent = typeLabel(step);
    type.className = `curation-type curation-type-${step.type || 5}`;
    const explanation = $('#curation-explanation');
    explanation.replaceChildren(el('p', step.final ? 'curation-caution' : 'curation-process', step.explanation));
    const points = $('#curation-points');
    points.replaceChildren();
    if (step.points?.length) {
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
    const stageTwoReady = Boolean(window.EDMUND_2012_B2_CATEGORY_DEBUG);
    $('#curation-next').disabled = step.final && state.stageComplete && !stageTwoReady;
    $('#curation-next').textContent = step.final
      ? (state.stageComplete ? (stageTwoReady ? '進入 Stage 2 →' : 'Stage 1 已完成 ✓') : '完成 Stage 1 ✓')
      : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;

    const jump = $('#curation-step-jump');
    jump.replaceChildren();
    const unlocked = maxUnlockedIndex();
    for (const item of steps) {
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
    for (const id of state.bookmarks) {
      const item = stepById.get(id);
      if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = id;
      bookmarkJump.append(option);
    }
    persist(state.stageComplete ? 'Stage 1 已完成；可進入 Stage 2。' : '進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step);
    else { spotlight(); route(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail: {stage: 1, stepId: step.id, index: step.index, completed, complete: state.stageComplete}}));
  }

  function setCurrent(index, focus = true) {
    const next = steps[Math.max(0, Math.min(steps.length - 1, index))];
    state.currentStepId = next.id;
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
    $('#curation-help-context').textContent = `${step.sourcePage} · ${step.title}`;
    $('#curation-help-guidance').textContent = step.help || '請指出哪一個詞語、來源或限制令你不確定。';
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
    if (step.final && state.stageComplete && window.EDMUND_2012_B2_CATEGORY_DEBUG) {
      window.EDMUND_2012_B2_CATEGORY_DEBUG.enter();
      return;
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (step.final) {
      // Free navigation must not turn a direct jump to the final card into
      // false whole-stage completion. Progress remains an audit of reviewed cards.
      state.stageComplete = steps.every(item => state.completedIds.includes(item.id));
      render(false);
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
    setSpotlightPreference(event.target.checked);
  });
  $('#curation-step-jump').addEventListener('change', event => {
    const target = stepById.get(event.target.value);
    if (!target) {
      event.target.value = current().id;
      return;
    }
    setCurrent(target.index);
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const target = stepById.get(event.target.value);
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

  document.addEventListener('click', event => {
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || !mark) return;
    const ids = (mark.dataset.stepIds || '').split(',');
    const target = ids.map(id => stepById.get(id)).filter(Boolean).find(step => step.index <= current().index);
    if (!target) return;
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

  window.EDMUND_2012_B2_CURATION_DEBUG = Object.freeze({
    version: lesson.version,
    steps: steps.map(({target, ...step}) => step),
    targetAudit,
    getState: () => ({...state, position: current().index, stepId: current().id}),
    open: () => setOpen(true),
    close: () => setOpen(false),
    projectProgress,
    next: () => $('#curation-next').click(),
    prev: () => $('#curation-prev').click(),
    goById: id => { if (stepById.has(id)) setCurrent(stepById.get(id).index); },
    setSpotlight: setSpotlightPreference,
    reset: () => {
      const spotlightPreference = state.spotlight;
      state = blankState();
      state.spotlight = spotlightPreference;
      state.open = true;
      render(true);
    }
  });

  const deepLink = new URLSearchParams(location.search).get('curation') === '1';
  if (deepLink || state.open) setOpen(true);
  migrateLegacyStageOneProgress();

  // The native reader is a one-line generated document, so Stage 2 is mounted
  // from the stable Part 1 shell. Keep the paper-specific data load strictly
  // before its reusable controller.
  function loadStageTwoController() {
    const controller = document.createElement('script');
    controller.src = 'super-curation-stage2.js?v=2012b2p2v19';
    controller.dataset.curationStage = '2-controller';
    document.head.append(controller);
  }
  if (window.EDMUND_2012_B2_CATEGORY) loadStageTwoController();
  else {
    const data = document.createElement('script');
    data.src = 'super-curation-stage2-data.js?v=2012b2p2v8';
    data.dataset.curationStage = '2-data';
    data.addEventListener('load', loadStageTwoController, {once: true});
    document.head.append(data);
  }
})();
