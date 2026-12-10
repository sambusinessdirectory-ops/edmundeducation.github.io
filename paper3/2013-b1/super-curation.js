(() => {
  'use strict';

  const lesson = window.EDMUND_2013_B1_CURATION;
  const categoryModel = window.EDMUND_2013_B1_CURATION_STAGE2;
  if (!lesson?.steps?.length || !categoryModel?.steps?.length || !document.querySelector('#page-4 .email-window')) return;

  const SCHEMA = 2;
  const steps = lesson.steps.map((step, index) => ({...step, index}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const categories = categoryModel.steps.map((step, index) => ({...step, index, target:document.querySelector(step.selector)}));
  const categoryById = new Map(categories.map(step => [step.id, step]));
  const marksByStep = new Map();
  const targetAudit = [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const make = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const canonical = value => String(value).normalize('NFKC')
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\u00a0/g, ' ');

  function blankState() {
    return {
      activeStage:'instruction', currentStepId:steps[0].id, completedIds:[], stageComplete:false,
      categoryCurrentStepId:categories[0].id, categoryCompletedIds:[], categoryStageComplete:false,
      categorySelections:Object.fromEntries(categories.map(item => [item.id, {
        tasks:[...(item.initialTasks || [])], initialTasks:[...(item.initialTasks || [])],
        disposition:item.initialDisposition || ((item.initialTasks || []).length ? 'task' : 'uncertain')
      }])),
      categoryRevisionIds:[], bookmarks:[], spotlight:true, open:false, helpDrafts:{}
    };
  }

  function sanitize(raw) {
    const clean = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
    const known = list => [...new Set((Array.isArray(list) ? list : []).filter(id => stepById.has(id)))];
    clean.completedIds = known(raw.completedIds);
    clean.bookmarks = known(raw.bookmarks);
    clean.currentStepId = stepById.has(raw.currentStepId) ? raw.currentStepId : steps[0].id;
    clean.spotlight = raw.spotlight !== false;
    clean.open = raw.open === true;
    clean.stageComplete = raw.stageComplete === true && clean.completedIds.includes(steps.at(-1).id);
    clean.activeStage = raw.activeStage === 'categorization' ? 'categorization' : 'instruction';
    clean.categoryCurrentStepId = categoryById.has(raw.categoryCurrentStepId) ? raw.categoryCurrentStepId : categories[0].id;
    clean.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
    for (const item of categories) {
      const incoming = raw.categorySelections?.[item.id];
      const tasks = [...new Set((Array.isArray(incoming?.tasks) ? incoming.tasks : item.initialTasks || []).filter(task => ['A','B','C'].includes(task)))];
      clean.categorySelections[item.id] = {
        tasks,
        initialTasks:[...(item.initialTasks || [])],
        disposition:['task','uncertain','listening'].includes(incoming?.disposition)
          ? incoming.disposition
          : (item.initialDisposition || (tasks.length ? 'task' : 'uncertain'))
      };
      if (tasks.length) clean.categorySelections[item.id].disposition = 'task';
    }
    clean.categoryStageComplete = raw.categoryStageComplete === true && clean.categoryCompletedIds.length === categories.length;
    clean.categoryRevisionIds = [...new Set((Array.isArray(raw.categoryRevisionIds) ? raw.categoryRevisionIds : []).filter(id => categoryById.has(id)))];
    if (raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)) {
      clean.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts)
        .filter(([id, value]) => stepById.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    return clean;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
    // Stable IDs allow a compatible Part 1 sequence revision to retain known progress.
    if ([1, SCHEMA].includes(stored?.schema) && stored.lessonId === lesson.lessonId) state = sanitize(stored.state);
  } catch (error) {
    console.warn('2013 B1 Stage 1 progress could not be restored.', error);
  }

  function persist(message = '進度已自動儲存在此瀏覽器') {
    try {
      localStorage.setItem(lesson.storageKey, JSON.stringify({schema:SCHEMA, lessonId:lesson.lessonId, version:lesson.version, state}));
      if ($('#curation-save-status')) $('#curation-save-status').textContent = message;
    } catch {
      if ($('#curation-save-status')) $('#curation-save-status').textContent = '未能儲存；本次操作仍可繼續。';
    }
  }

  function locateRange(root, phrase) {
    const raw = root.textContent || '';
    let start = raw.indexOf(phrase);
    if (start < 0) start = canonical(raw).indexOf(canonical(phrase));
    if (start < 0) return null;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let offset = 0;
    let node;
    while ((node = walker.nextNode())) {
      nodes.push({node, start:offset, end:offset + node.length});
      offset += node.length;
    }
    const first = nodes.find(item => item.end > start);
    const last = nodes.find(item => item.end >= start + phrase.length);
    if (!first || !last) return null;
    const range = document.createRange();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, start + phrase.length - last.start);
    return range;
  }

  function markPhrase(step, phrase, primary = false) {
    const root = $(step.selector);
    if (!root) {
      targetAudit.push({stepId:step.id, selector:step.selector, phrase, reason:'selector-missing'});
      return null;
    }
    if (!phrase && step.final) {
      if (primary) step.target = root;
      return null;
    }
    const reused = $$('.curation-mark', root).find(mark => canonical(mark.textContent) === canonical(phrase));
    if (reused) {
      reused.dataset.stepIds = [...new Set([...(reused.dataset.stepIds || '').split(',').filter(Boolean), step.id])].join(',');
      if (primary) step.target = reused;
      return reused;
    }
    const range = locateRange(root, phrase);
    if (!range) {
      targetAudit.push({stepId:step.id, selector:step.selector, phrase, reason:'phrase-missing'});
      return null;
    }
    const mark = make('mark', `curation-mark curation-mark-${step.kind}`);
    mark.dataset.stepIds = step.id;
    if (primary && step.point) mark.dataset.point = step.point;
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
      const mark = markPhrase(step, phrase);
      if (mark) marks.push(mark);
    }
    marksByStep.set(step.id, marks);
  }
  if (targetAudit.length) console.error('2013 B1 Stage 1 target audit failed.', targetAudit);

  const taskParagraphs = {};
  for (const task of ['A', 'B', 'C']) {
    const paragraph = steps.find(step => step.task === task && step.target?.closest('p[lang="en"]'))?.target.closest('p[lang="en"]');
    if (paragraph) {
      paragraph.dataset.curationTask = task;
      taskParagraphs[task] = paragraph;
    }
  }

  // Boss Letter source routes belong to exact source-document headings. Keep
  // the stamp holder attached to that heading so a reached route remains
  // visible after returning to the letter, and shared sources can show A + C.
  const factRouteGroups = new Map();
  for (const item of steps.filter(step => step.sourceJump && step.task && step.target)) {
    const heading = item.target.closest('h1,h2,h3');
    if (!heading) {
      targetAudit.push({stepId:item.id, selector:item.selector, phrase:item.phrase, reason:'source-heading-missing'});
      continue;
    }
    if (!factRouteGroups.has(heading)) {
      factRouteGroups.set(heading, {heading, routes:[], holder:null, wrapper:null, signature:''});
    }
    factRouteGroups.get(heading).routes.push(item);
  }
  for (const group of factRouteGroups.values()) {
    const wrapper = make('div', 'curation-fact-heading');
    const holder = make('div', 'curation-fact-stamps');
    holder.setAttribute('aria-label', '來源路線 Task 標記');
    group.heading.before(wrapper);
    wrapper.append(holder, group.heading);
    group.wrapper = wrapper;
    group.holder = holder;
  }

  const categoryViews = new Map();
  for (const item of categories) {
    if (!item.target) {
      targetAudit.push({stepId:item.id, selector:item.selector, phrase:item.sourceTitle, reason:'category-target-missing'});
      continue;
    }
    item.target.classList.add('curation-category-source');
    item.target.dataset.categoryStep = item.id;
    item.target.tabIndex = -1;
    if (item.kind !== 'note') continue;
    const wrapper = make('div', 'curation-note-heading');
    const holder = make('div', 'curation-note-stamps');
    holder.setAttribute('aria-label', 'Podcast 筆記欄目分類');
    item.target.before(wrapper);
    wrapper.append(holder, item.target);
    categoryViews.set(item.id, {wrapper, holder, heading:item.target, signature:''});
  }

  const launch = make('button', 'curation-launch', '✦ Super Curation');
  launch.type = 'button';
  launch.id = 'curation-toggle';
  launch.setAttribute('aria-pressed', 'false');
  $('.toolbar')?.append(launch);

  const rail = make('nav', 'curation-stage');
  rail.hidden = true;
  rail.setAttribute('aria-label', 'Super Curation 五階段進度');
  rail.innerHTML = `<div class="curation-stage-line"></div><div class="curation-stage-items">${lesson.stages.map((stage, index) => `<button type="button" class="curation-stage-item${index === 0 ? ' active' : ''}" data-stage="${stage.id}" ${stage.enabled ? '' : 'disabled'} aria-current="${index === 0 ? 'step' : 'false'}"><span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${stage.label}</span><span class="curation-stage-count">${index === 0 ? `0/${steps.length}` : '未開放'}</span></button>`).join('')}</div>`;

  const dock = make('aside', 'curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2013 B1 Super Curation 教學面板');
  dock.innerHTML = `
    <header><span id="curation-dock-heading">2013 B1 · SUPER CURATION · STAGE 1</span><button type="button" id="curation-close" aria-label="關閉 Super Curation">×</button></header>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-tools"><label>自由瀏覽所有步驟<select id="curation-step-jump" aria-label="自由瀏覽所有步驟"></select></label><label>書籤<select id="curation-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-meta"><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 1 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-bookmark-count">尚無書籤</span></div>
    <div class="curation-legend"><span class="color-A">A · Fact File</span><span class="color-B">B · 商務電郵</span><span class="color-C">C · 專題文章</span><span class="color-hint">來源／提示</span><span class="color-noise">不取材</span></div>
    <fieldset id="curation-category-controls" hidden><legend>你的暫定分類</legend><div class="curation-category-tasks"><label><input type="checkbox" value="A"> Task A</label><label><input type="checkbox" value="B"> Task B</label><label><input type="checkbox" value="C"> Task C</label></div><div class="curation-category-status"><label><input type="radio" name="category-status" value="uncertain"> 未確定</label><label><input type="radio" name="category-status" value="listening"> 只供聆聽</label></div></fieldset>
    <section class="curation-content"><p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote" lang="en"></blockquote><p id="curation-translation"></p><p id="curation-type"></p><div id="curation-explanation"></div><ul id="curation-points" hidden></ul></section>
    <div id="curation-revision-wrap" hidden><button type="button" id="curation-revision">顯示參考分類</button><p id="curation-revision-text" hidden></p></div>
    <small id="curation-save-status" role="status">尚未儲存</small>`;

  const taskMap = make('aside', 'curation-task-map');
  taskMap.hidden = true;
  taskMap.setAttribute('aria-label', '三項寫作任務地圖');
  taskMap.innerHTML = `<h2 id="curation-map-heading">三項任務地圖</h2><p id="curation-map-intro">只顯示已讀到的任務規格；Stage 2–5 的證據與答案仍然隱藏。</p><div id="curation-map-body">${[['A','Fact File · Task 5'],['B','Email to Kim Ross · Task 6'],['C','Feature article · Task 7']].map(([task,label]) => `<section data-task="${task}"><header><span>Task ${task}</span><strong>未讀到</strong></header><p>${label}</p><ol></ol></section>`).join('')}</div>`;

  const dialog = make('dialog', 'curation-help-dialog');
  dialog.innerHTML = `<form method="dialog" id="curation-help-form"><header><div><small>ASK A QUESTION · 提問</small><h2>需要更多協助</h2></div><button type="button" id="curation-help-close" aria-label="關閉提問表格">×</button></header><p id="curation-help-context"></p><p>把你仍未確定的文類、讀者、內容要求或來源路線寫下來。</p><label for="curation-help-question">你的問題</label><textarea id="curation-help-question" rows="5" maxlength="4000" placeholder="例如：這句是必寫內容，還是只是一條來源提示？"></textarea><p id="curation-help-status" role="status">問題草稿只會儲存在此瀏覽器，不會自動傳送。</p><div><button type="button" id="curation-help-cancel">取消</button><button type="submit">儲存問題草稿</button></div></form>`;

  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'curation-route-arrow';
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="curation-tip-2013-b1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="#d0282d" stroke-width="1.6"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-tip-2013-b1)"/>';
  const routeCallout = make('div', 'curation-route-callout');
  routeCallout.hidden = true;
  const masks = Array.from({length:4}, () => {
    const mask = make('div', 'curation-mask');
    mask.hidden = true;
    document.body.append(mask);
    return mask;
  });
  document.body.append(rail, dock, taskMap, routeArrow, routeCallout, dialog);

  const inCategories = () => state.activeStage === 'categorization';
  const current = () => inCategories()
    ? (categoryById.get(state.categoryCurrentStepId) || categories[0])
    : (stepById.get(state.currentStepId) || steps[0]);
  const currentList = () => inCategories() ? categories : steps;
  const completedList = () => inCategories() ? state.categoryCompletedIds : state.completedIds;
  const completedCount = () => completedList().length;
  const typeLabel = step => inCategories()
    ? (step.kind === 'note-overview' ? 'Podcast 筆記表總覽' : step.kind === 'note' ? step.decision : '資料文件 · 暫定分類')
    : step.final ? 'Stage 1 · 完成檢查' : step.kind === 'A' ? 'Task A · 任務要求' : step.kind === 'B' ? 'Task B · 任務要求' : step.kind === 'C' ? 'Task C · 任務要求' : step.kind === 'noise' ? '不寫入答案' : '來源／格式提示';

  function syncFactRouteStamps(step) {
    for (const group of factRouteGroups.values()) {
      const visibleByTask = new Map();
      for (const routeStep of group.routes) {
        if (routeStep.index <= step.index && !visibleByTask.has(routeStep.task)) {
          visibleByTask.set(routeStep.task, routeStep);
        }
      }
      const signature = [...visibleByTask.keys()].join('');
      if (signature === group.signature) continue;
      const previous = group.signature;
      group.holder.replaceChildren();
      for (const [task, routeStep] of visibleByTask) {
        const stamp = make('span', `curation-fact-stamp curation-fact-stamp-${task}`, task);
        stamp.dataset.task = task;
        stamp.dataset.curationRouteStep = routeStep.id;
        stamp.setAttribute('role', 'img');
        stamp.setAttribute('aria-label', `來源路線標記：Task ${task}`);
        if (!previous.includes(task)) stamp.classList.add('curation-fact-stamp-enter');
        group.holder.append(stamp);
      }
      group.wrapper.classList.toggle('has-stamps', visibleByTask.size > 0);
      group.signature = signature;
    }
  }

  function syncNoteCategories(step) {
    for (const item of categories.filter(entry => entry.kind === 'note')) {
      const view = categoryViews.get(item.id);
      if (!view) continue;
      const visible = inCategories() && item.index <= step.index;
      const selection = state.categorySelections[item.id];
      const signature = visible ? `${selection.disposition}:${selection.tasks.join('')}` : '';
      if (signature === view.signature) continue;
      const previous = view.signature;
      view.holder.replaceChildren();
      view.heading.classList.toggle('curation-note-listening', visible && selection.disposition === 'listening');
      view.heading.classList.toggle('curation-note-uncertain', visible && selection.disposition === 'uncertain');
      view.wrapper.classList.toggle('has-note-stamp', visible && selection.tasks.length > 0);
      if (visible) {
        for (const task of selection.tasks) {
          const stamp = make('span', `curation-fact-stamp curation-fact-stamp-${task}`, task);
          stamp.dataset.task = task;
          stamp.dataset.categoryStep = item.id;
          stamp.setAttribute('role', 'img');
          stamp.setAttribute('aria-label', `Podcast 筆記欄目：Task ${task}`);
          if (!previous.includes(task)) stamp.classList.add('curation-fact-stamp-enter');
          view.holder.append(stamp);
        }
      }
      view.signature = signature;
    }
  }

  function reveal(step) {
    $$('.curation-mark').forEach(mark => mark.classList.remove('is-revealed', 'curation-target'));
    $$('.curation-category-source').forEach(node => node.classList.remove('curation-target'));
    const stageOneBoundary = inCategories() ? steps.length - 1 : step.index;
    for (const item of steps.slice(0, stageOneBoundary + 1)) {
      if (item.persistent || item.sourceJump || item.id === step.id) {
        for (const mark of marksByStep.get(item.id) || []) mark.classList.add('is-revealed');
      }
    }
    Object.entries(taskParagraphs).forEach(([task, paragraph]) => {
      const first = steps.find(item => item.task === task)?.index ?? 999;
      paragraph.classList.toggle('curation-task-revealed', stageOneBoundary >= first);
    });
    if (step.target?.isConnected) step.target.classList.add('curation-target');
    syncFactRouteStamps(inCategories() ? steps.at(-1) : step);
    syncNoteCategories(step);
  }

  function renderTaskMap(step) {
    if (inCategories()) {
      $('#curation-map-heading').textContent = '2013 B1 來源文件清單';
      $('#curation-map-intro').textContent = 'Boss Letter 是指示文件；Podcast 五個欄目分開分類。此處不顯示錄音或證據答案。';
      const body = $('#curation-map-body');
      body.replaceChildren(...categoryModel.sourceInventory.map(entry => {
        const row = make('section', 'curation-inventory-item');
        row.dataset.inventoryId = entry.id;
        const reached = entry.id === 'inventory-boss-letter' || categories.some(item => item.page === entry.page && item.index <= step.index);
        row.classList.toggle('is-revealed', reached);
        const tasks = entry.tasks.length ? entry.tasks.map(task => `Task ${task}`).join(' + ') : '指示文件';
        row.innerHTML = `<header><span>第 ${entry.page} 頁</span><strong>${tasks}</strong></header><p>${entry.title}</p><small>${entry.role}</small>`;
        return row;
      }));
      return;
    }
    $('#curation-map-heading').textContent = '三項任務地圖';
    $('#curation-map-intro').textContent = '只顯示已讀到的任務規格；Stage 2–5 的證據與答案仍然隱藏。';
    const body = $('#curation-map-body');
    if (!$('[data-task="A"]', body)) body.innerHTML = [['A','Fact File · Task 5'],['B','Email to Kim Ross · Task 6'],['C','Feature article · Task 7']]
      .map(([task,label]) => `<section data-task="${task}"><header><span>Task ${task}</span><strong>未讀到</strong></header><p>${label}</p><ol></ol></section>`).join('');
    for (const task of ['A', 'B', 'C']) {
      const relevant = steps.filter(item => item.task === task && !item.sourceJump && !item.routeReturn && item.index <= step.index);
      const total = steps.filter(item => item.task === task && !item.sourceJump && !item.routeReturn).length;
      const card = $(`.curation-task-map [data-task="${task}"]`);
      card.classList.toggle('is-revealed', relevant.length > 0);
      $('strong', card).textContent = relevant.length ? `${relevant.length}/${total}` : '未讀到';
      $('ol', card).replaceChildren(...relevant.slice(-4).map(item => make('li', '', item.title)));
    }
  }

  function hideSpotlight() { masks.forEach(mask => { mask.hidden = true; }); }

  function spotlight() {
    const target = current().target;
    if (!state.open || !state.spotlight || !target?.isConnected) return hideSpotlight();
    const rect = target.getBoundingClientRect();
    const top = Math.max(0, rect.top - 10);
    const bottom = Math.min(innerHeight, rect.bottom + 10);
    const left = Math.max(0, rect.left - 10);
    const right = Math.min(innerWidth, rect.right + 10);
    const boxes = [[0,0,innerWidth,top],[0,bottom,innerWidth,Math.max(0,innerHeight-bottom)],[0,top,left,Math.max(0,bottom-top)],[right,top,Math.max(0,innerWidth-right),Math.max(0,bottom-top)]];
    masks.forEach((mask, index) => {
      const [x,y,width,height] = boxes[index];
      Object.assign(mask.style, {left:`${x}px`, top:`${y}px`, width:`${width}px`, height:`${height}px`});
      mask.hidden = false;
    });
  }

  function route(step) {
    if (!state.open || !step.sourceJump || !step.target?.isConnected) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const rect = step.target.getBoundingClientRect();
    const startX = 370;
    const startY = 230;
    const endX = Math.max(20, rect.left - 12);
    const endY = Math.max(20, Math.min(innerHeight - 20, rect.top + rect.height / 2));
    routeArrow.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    $('.curation-route-path', routeArrow).setAttribute('d', `M${startX},${startY} C${startX+100},${startY} ${endX-100},${endY} ${endX},${endY}`);
    routeArrow.removeAttribute('hidden');
    routeCallout.innerHTML = `<strong>${step.sourcePage}</strong><span>${step.routeLabel || step.title}</span>`;
    routeCallout.hidden = false;
  }

  function rebuildSelects(step) {
    const jump = $('#curation-step-jump');
    jump.replaceChildren(...currentList().map(item => {
      const option = make('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.selected = item.id === step.id;
      return option;
    }));
    const bookmarks = $('#curation-bookmark-jump');
    const placeholder = make('option', '', '選擇書籤');
    placeholder.value = '';
    bookmarks.replaceChildren(placeholder, ...state.bookmarks.map(id => {
      const item = stepById.get(id) || categoryById.get(id);
      if (!item) return null;
      const option = make('option', '', `${item.index + 1}. ${item.title}`);
      option.value = id;
      return option;
    }).filter(Boolean));
  }

  function focusSource(step) {
    if (!step.target?.isConnected) return;
    const priorScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    step.target.scrollIntoView({block:'center', inline:'nearest', behavior:'auto'});
    document.documentElement.style.scrollBehavior = priorScrollBehavior;
    requestAnimationFrame(() => requestAnimationFrame(() => { spotlight(); route(step); }));
  }

  function render(focus = true) {
    const step = current();
    const list = currentList();
    reveal(step);
    renderTaskMap(step);
    rebuildSelects(step);
    $('#curation-step-count').textContent = `步驟 ${step.index + 1} / ${list.length} · 完成 ${completedCount()} / ${list.length}`;
    $('#curation-progress').max = list.length;
    $('#curation-progress').value = completedCount();
    $('.curation-stage-item[data-stage="instruction"] .curation-stage-count').textContent = `${state.completedIds.length}/${steps.length}`;
    $('.curation-stage-item[data-stage="categorization"] .curation-stage-count').textContent = `${state.categoryCompletedIds.length}/${categories.length}`;
    $$('.curation-stage-item').forEach((button, index) => {
      const active = (inCategories() ? 1 : 0) === index;
      const done = (index === 0 && state.stageComplete) || (index === 1 && state.categoryStageComplete);
      button.classList.toggle('active', active);
      button.classList.toggle('done', done);
      button.setAttribute('aria-current', active ? 'step' : 'false');
      $('.curation-stage-dot', button).textContent = done ? '✓' : String(index + 1);
    });
    $('#curation-dock-heading').textContent = inCategories() ? '2013 B1 · SUPER CURATION · STAGE 2' : '2013 B1 · SUPER CURATION · STAGE 1';
    $('#curation-source').textContent = inCategories() ? `Data File · 第 ${step.page} 頁` : step.sourcePage;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = inCategories() ? step.sourceTitle : (step.quote || step.phrase);
    $('#curation-translation').textContent = inCategories() ? step.decision : step.translation;
    $('#curation-type').textContent = typeLabel(step);
    $('#curation-explanation').textContent = step.explanation;
    const points = $('#curation-points');
    points.replaceChildren(...(step.points || []).map(point => make('li', '', point)));
    points.hidden = !step.points?.length;
    const controls = $('#curation-category-controls');
    controls.hidden = !inCategories() || !step.choiceRequired;
    if (inCategories() && step.choiceRequired) {
      const selection = state.categorySelections[step.id];
      $$('input[type="checkbox"]', controls).forEach(input => { input.checked = selection.tasks.includes(input.value); });
      $$('input[type="radio"]', controls).forEach(input => {
        input.checked = selection.disposition === input.value;
        input.closest('label').hidden = input.value === 'listening' && step.kind !== 'note';
      });
    }
    const revisionWrap = $('#curation-revision-wrap');
    revisionWrap.hidden = !inCategories();
    const revisionVisible = inCategories() && state.categoryRevisionIds.includes(step.id);
    $('#curation-revision').textContent = revisionVisible ? '隱藏參考分類' : '顯示參考分類';
    $('#curation-revision-text').hidden = !revisionVisible;
    $('#curation-revision-text').textContent = step.revision || '';
    $('#curation-prev').disabled = step.index === 0;
    if (inCategories()) {
      const selection = state.categorySelections[step.id];
      const hasChoice = !step.choiceRequired || selection.tasks.length > 0 || ['uncertain','listening'].includes(selection.disposition);
      const final = step.index === categories.length - 1;
      $('#curation-next').disabled = !hasChoice || (final && state.categoryStageComplete);
      $('#curation-next').textContent = final ? (state.categoryStageComplete ? 'Stage 2 已完成 ✓' : '完成 Stage 2 ✓') : '下一步 →';
    } else {
      $('#curation-next').disabled = false;
      $('#curation-next').textContent = step.final ? (state.stageComplete ? '進入 Stage 2 →' : '完成 Stage 1 ✓') : '下一步 →';
    }
    $('#curation-bookmark').textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(state.bookmarks.includes(step.id)));
    $('#curation-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-spotlight').checked = state.spotlight;
    persist(inCategories() ? (state.categoryStageComplete ? 'Stage 2 已完成；Stage 3–5 尚未實作。' : undefined) : (state.stageComplete ? 'Stage 1 已完成；可進入 Stage 2。' : undefined));
    if (focus) focusSource(step); else { spotlight(); route(step); }
  }

  function setCurrent(index) {
    const list = currentList();
    const item = list[Math.max(0, Math.min(list.length - 1, index))];
    if (inCategories()) state.categoryCurrentStepId = item.id;
    else state.currentStepId = item.id;
    render(true);
  }

  function switchStage(stageId) {
    if (stageId === 'categorization') {
      // Later-stage entry preserves the complete prior-stage projection without
      // forcing the learner to click through all 81 instruction steps again.
      state.completedIds = steps.map(item => item.id);
      state.stageComplete = true;
      state.activeStage = 'categorization';
    } else state.activeStage = 'instruction';
    render(true);
  }

  function setOpen(open) {
    state.open = open;
    rail.hidden = !open;
    dock.hidden = !open;
    taskMap.hidden = !open;
    document.body.classList.toggle('curation-active', open);
    launch.setAttribute('aria-pressed', String(open));
    launch.textContent = open ? '✦ 離開 Curation' : '✦ Super Curation';
    if (open) render(true);
    else {
      hideSpotlight();
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      persist('已儲存離開位置');
    }
  }

  launch.addEventListener('click', () => setOpen(!state.open));
  $('#curation-close').addEventListener('click', () => setOpen(false));
  $('#curation-prev').addEventListener('click', () => setCurrent(current().index - 1));
  $('#curation-next').addEventListener('click', () => {
    const step = current();
    if (inCategories()) {
      if (!state.categoryCompletedIds.includes(step.id)) state.categoryCompletedIds.push(step.id);
      if (step.index === categories.length - 1) {
        state.categoryStageComplete = categories.every(item => state.categoryCompletedIds.includes(item.id));
        render(false);
        $('#curation-save-status').textContent = state.categoryStageComplete
          ? 'Stage 2 已完成並保存；Stage 3 尚未實作。'
          : '仍有 Stage 2 步驟未完成；請用步驟選單返回。';
      } else setCurrent(step.index + 1);
      return;
    }
    if (step.final && state.stageComplete) {
      switchStage('categorization');
      return;
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (step.final) {
      state.stageComplete = true;
      render(false);
    } else setCurrent(step.index + 1);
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
    const step = (inCategories() ? categoryById : stepById).get(event.target.value);
    if (step) setCurrent(step.index);
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const stageOne = stepById.get(event.target.value);
    const stageTwo = categoryById.get(event.target.value);
    if (stageOne) { state.activeStage = 'instruction'; state.currentStepId = stageOne.id; render(true); }
    if (stageTwo) { state.activeStage = 'categorization'; state.categoryCurrentStepId = stageTwo.id; render(true); }
  });
  $('#curation-category-controls').addEventListener('change', event => {
    if (!inCategories() || !current().choiceRequired) return;
    const step = current();
    const selection = state.categorySelections[step.id];
    if (event.target.matches('input[type="checkbox"]')) {
      selection.tasks = $$('input[type="checkbox"]:checked', event.currentTarget).map(input => input.value);
      if (selection.tasks.length) selection.disposition = 'task';
      else if (selection.disposition === 'task') selection.disposition = 'uncertain';
    } else if (event.target.matches('input[type="radio"]')) {
      selection.disposition = event.target.value;
      selection.tasks = [];
    }
    state.categoryCompletedIds = state.categoryCompletedIds.filter(id => id !== step.id);
    state.categoryStageComplete = false;
    const view = categoryViews.get(step.id);
    if (view) view.signature = '__refresh__';
    render(false);
    persist('暫定分類已保存；可在後續閱讀時修正。');
  });
  $('#curation-revision').addEventListener('click', () => {
    const id = current().id;
    state.categoryRevisionIds = state.categoryRevisionIds.includes(id)
      ? state.categoryRevisionIds.filter(item => item !== id)
      : [...state.categoryRevisionIds, id];
    render(false);
  });
  $('.curation-stage-item[data-stage="instruction"]').addEventListener('click', () => switchStage('instruction'));
  $('.curation-stage-item[data-stage="categorization"]').addEventListener('click', () => switchStage('categorization'));
  $('#curation-help').addEventListener('click', () => {
    const step = current();
    $('#curation-help-context').textContent = `${inCategories() ? `Data File 第 ${step.page} 頁` : step.sourcePage} · ${step.title}`;
    $('#curation-help-question').value = state.helpDrafts[step.id] || '';
    $('#curation-help-status').textContent = inCategories() ? `${step.revision} 問題草稿仍只會儲存在此瀏覽器。` : '問題草稿只會儲存在此瀏覽器，不會自動傳送。';
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.open = true;
    $('#curation-help-question').focus();
  });
  const closeHelp = () => { if (typeof dialog.close === 'function') dialog.close(); else dialog.open = false; };
  $('#curation-help-close').addEventListener('click', closeHelp);
  $('#curation-help-cancel').addEventListener('click', closeHelp);
  $('#curation-help-form').addEventListener('submit', event => {
    event.preventDefault();
    const value = $('#curation-help-question').value.trim();
    if (value) state.helpDrafts[current().id] = value; else delete state.helpDrafts[current().id];
    persist('問題草稿已儲存於此瀏覽器；未有傳送。');
    $('#curation-help-status').textContent = '問題草稿已儲存於此瀏覽器；未有傳送。';
  });
  document.addEventListener('keydown', event => {
    if (!state.open || dialog.open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') setCurrent(current().index - 1);
    if (event.key === 'ArrowRight' && !$('#curation-next').disabled) $('#curation-next').click();
    if (event.key === 'Escape') setOpen(false);
  });
  window.addEventListener('scroll', () => { spotlight(); route(current()); }, {passive:true});
  window.addEventListener('resize', () => { spotlight(); route(current()); });
  window.addEventListener('pagehide', () => persist());

  window.EDMUND_2013_B1_CURATION_DEBUG = Object.freeze({
    version:lesson.version,
    steps:steps.map(({target, ...step}) => step),
    categoryVersion:categoryModel.version,
    categories:categories.map(({target, ...step}) => step),
    targetAudit,
    getState:() => ({...state, position:current().index, stepId:current().id}),
    open:() => setOpen(true),
    close:() => setOpen(false),
    next:() => $('#curation-next').click(),
    prev:() => $('#curation-prev').click(),
    goById:id => {
      if (stepById.has(id)) { state.activeStage = 'instruction'; state.currentStepId = id; render(true); }
      if (categoryById.has(id)) { state.activeStage = 'categorization'; state.categoryCurrentStepId = id; render(true); }
    },
    switchStage,
    setSpotlight:value => { state.spotlight = value !== false; render(false); },
    reset:() => { state = blankState(); state.open = true; render(true); }
  });

  if (new URLSearchParams(location.search).get('curation') === '1' || state.open) setOpen(true);
})();
