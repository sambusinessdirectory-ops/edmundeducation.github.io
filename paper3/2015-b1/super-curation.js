(function () {
  'use strict';

  const data = window.PAPER3_2015_B1_STAGE1;
  if (!data || !Array.isArray(data.steps)) return;

  const STORAGE_KEY = 'paper3:2015-b1:super-curation';
  const root = document.documentElement;
  const body = document.body;
  const launch = document.querySelector('#curation-launch');
  const steps = data.steps;
  const stepById = new Map(steps.map((step, index) => [step.id, { step, index }]));
  const wrappedByStep = new Map();
  const seenTaskAnchors = new Map();
  let routeReturnY = 0;
  let lastStampKey = '';
  let focusGeneration = 0;
  let focusTimers = [];

  const safeState = () => ({
    version: data.version,
    active: false,
    stepId: steps[0].id,
    bookmarks: [],
    spotlight: false
  });

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!parsed || parsed.version !== data.version) return safeState();
      return {
        ...safeState(),
        ...parsed,
        stepId: stepById.has(parsed.stepId) ? parsed.stepId : steps[0].id,
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter(id => stepById.has(id)) : []
      };
    } catch (_) {
      return safeState();
    }
  }

  let state = loadState();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const currentIndex = () => stepById.get(state.stepId)?.index || 0;
  const currentStep = () => steps[currentIndex()];

  function textNodeFor(scope, text) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('.translation') || parent.closest('.curation-task-badge')) return NodeFilter.FILTER_REJECT;
        return node.nodeValue.includes(text) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    return walker.nextNode();
  }

  function wrapTarget(step, target) {
    const base = document.querySelector(target.scope);
    if (!base) return null;
    const scope = target.selector
      ? Array.from(base.querySelectorAll(target.selector)).find(candidate => candidate.textContent.includes(target.text))
      : base;
    if (!scope) return null;
    const existing = Array.from(scope.querySelectorAll('.curation-phrase')).find(el => el.textContent === target.text);
    if (existing) {
      const ids = new Set((existing.dataset.curationSteps || '').split(' ').filter(Boolean));
      ids.add(step.id);
      existing.dataset.curationSteps = Array.from(ids).join(' ');
      return existing;
    }
    const node = textNodeFor(scope, target.text);
    if (!node) return null;
    const start = node.nodeValue.indexOf(target.text);
    const before = node.nodeValue.slice(0, start);
    const after = node.nodeValue.slice(start + target.text.length);
    const span = document.createElement('span');
    span.className = 'curation-phrase';
    span.dataset.curationSteps = step.id;
    span.textContent = target.text;
    const fragment = document.createDocumentFragment();
    if (before) fragment.append(before);
    fragment.append(span);
    if (after) fragment.append(after);
    node.replaceWith(fragment);
    return span;
  }

  function prepareTargets() {
    steps.forEach(step => {
      const wrapped = (step.targets || []).map(target => wrapTarget(step, target)).filter(Boolean);
      wrappedByStep.set(step.id, wrapped);
    });
  }

  function buildRail() {
    const rail = document.createElement('nav');
    rail.id = 'curation-stage-rail';
    rail.className = 'curation-stage-rail';
    rail.hidden = true;
    rail.setAttribute('aria-label', 'Super Curation 五階段進度');
    const labels = ['任務指示', '資料分類', '聆聽錄音', '逐句取證', '三篇寫作'];
    rail.innerHTML = labels.map((label, index) => `<button class="curation-stage ${index === 0 ? 'curation-stage-active' : ''}" type="button" ${index ? 'disabled aria-disabled="true"' : 'aria-current="step"'}><span class="curation-stage-dot">${index + 1}</span><span>${label}</span><small>${index ? '未開放' : `0/${steps.length}`}</small></button>`).join('');
    document.body.prepend(rail);
    return rail;
  }

  function buildDock() {
    const dock = document.createElement('aside');
    dock.id = 'curation-dock';
    dock.className = 'curation-dock';
    dock.hidden = true;
    dock.setAttribute('aria-label', 'Super Curation Stage 1 教學面板');
    dock.innerHTML = `
      <div class="curation-dock-top"><strong>2015 B1 · SUPER CURATION · STAGE 1</strong><button class="curation-icon-button" id="curation-close" type="button" aria-label="關閉 Super Curation">×</button></div>
      <div class="curation-nav"><button id="curation-prev" type="button">← 上一步</button><button id="curation-help" type="button" aria-expanded="false">需要更多協助</button><button id="curation-next" type="button">下一步 →</button></div>
      <div class="curation-meta"><div class="curation-meta-row"><label for="curation-step-select">跳至步驟</label><select id="curation-step-select"></select></div><div class="curation-counter"><span id="curation-count"></span><progress id="curation-progress" max="${steps.length}" value="0"></progress></div></div>
      <div class="curation-tools"><label><input id="curation-spotlight" type="checkbox"> 聚光燈</label><button class="curation-bookmark" id="curation-bookmark" type="button" aria-label="加入書籤">☆</button></div>
      <div class="curation-content"><p class="curation-source">${data.sourceLabel}</p><p class="curation-step-id" id="curation-step-id"></p><h2 id="curation-title"></h2><blockquote class="curation-quote" id="curation-quote"></blockquote><p class="curation-note" id="curation-note"></p><div class="curation-help" id="curation-help-text" hidden></div><div class="curation-route-actions" id="curation-route-actions"></div><div class="curation-complete" id="curation-complete" hidden>✓ Stage 1 已完成 · Stage 2–5 尚未開放</div></div>`;
    document.body.append(dock);
    const select = dock.querySelector('#curation-step-select');
    select.innerHTML = steps.map((step, index) => `<option value="${step.id}">${index + 1}. ${step.title}</option>`).join('');
    return dock;
  }

  const rail = buildRail();
  const dock = buildDock();
  const $ = selector => dock.querySelector(selector);

  function taskAnchors(limit) {
    const firstByTask = new Map();
    steps.slice(0, limit + 1).forEach(step => {
      if (!step.task || firstByTask.has(step.task)) return;
      const target = wrappedByStep.get(step.id)?.[0];
      const host = target?.closest('p[lang="en"], li');
      if (host) firstByTask.set(step.task, host);
    });
    return firstByTask;
  }

  function renderTaskBadges(limit) {
    document.querySelectorAll('.curation-task-badge').forEach(el => el.remove());
    seenTaskAnchors.clear();
    for (const [task, host] of taskAnchors(limit)) {
      const badge = document.createElement('span');
      badge.className = `curation-task-badge curation-task-badge-${task}`;
      badge.textContent = task;
      badge.setAttribute('role', 'img');
      badge.setAttribute('aria-label', `Task ${task}`);
      host.prepend(badge);
      seenTaskAnchors.set(task, host);
    }
  }

  function stampsAt(limit) {
    const pages = new Map();
    steps.slice(0, limit + 1).forEach(step => {
      if (!step.task || !step.route) return;
      step.route.pages.forEach(page => {
        if (!pages.has(page)) pages.set(page, new Set());
        pages.get(page).add(step.task);
      });
    });
    return pages;
  }

  function renderStamps(limit) {
    document.querySelectorAll('.curation-file-stamps').forEach(el => el.remove());
    document.querySelectorAll('.paper-page>header.curation-has-stamps').forEach(el => el.classList.remove('curation-has-stamps'));
    const pageMap = stampsAt(limit);
    const stampKey = Array.from(pageMap, ([page, tasks]) => `${page}:${Array.from(tasks).join('')}`).join('|');
    pageMap.forEach((tasks, page) => {
      const header = document.querySelector(`#page-${page}>header`);
      if (!header) return;
      header.classList.add('curation-has-stamps');
      const holder = document.createElement('div');
      holder.className = 'curation-file-stamps';
      holder.setAttribute('aria-label', '此頁的任務來源標記');
      tasks.forEach(task => {
        const stamp = document.createElement('span');
        stamp.className = `curation-file-stamp curation-file-stamp-${task}`;
        if (stampKey !== lastStampKey && limit === currentIndex()) stamp.classList.add('curation-file-stamp-enter');
        stamp.textContent = task;
        stamp.setAttribute('role', 'img');
        stamp.setAttribute('aria-label', `Task ${task} 來源`);
        holder.append(stamp);
      });
      header.prepend(holder);
    });
    lastStampKey = stampKey;
  }

  function renderAnnotations(limit) {
    document.querySelectorAll('.curation-phrase').forEach(el => {
      el.className = 'curation-phrase';
      delete el.dataset.requirement;
    });
    steps.slice(0, limit + 1).forEach((step, index) => {
      (wrappedByStep.get(step.id) || []).forEach(el => {
        el.classList.add('curation-seen');
        if (step.task) el.classList.add(`curation-task-${step.task}`);
        if (step.kind === 'route') el.classList.add('curation-route');
        if (index === limit) el.classList.add('curation-current');
        if (step.requirement) el.dataset.requirement = String(step.requirement);
      });
    });
    renderTaskBadges(limit);
    renderStamps(limit);
  }

  function quoteFor(step) {
    return (step.targets || []).map(target => target.text).join(' · ');
  }

  function cancelFocusSchedule() {
    focusGeneration += 1;
    focusTimers.forEach(timer => clearTimeout(timer));
    focusTimers = [];
    return focusGeneration;
  }

  function focusTarget(target, offset, generation) {
    if (!target || generation !== focusGeneration || !state.active) return;
    const page = target.closest('.paper-page');
    if (page?.hidden) document.querySelector('[data-filter="all"]')?.click();
    requestAnimationFrame(() => {
      if (generation !== focusGeneration || !state.active) return;
      const rect = target.getBoundingClientRect();
      const top = window.scrollY + rect.top - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    });
  }

  function scheduleFocus(target, offset, { stabilize = false } = {}) {
    const generation = cancelFocusSchedule();
    focusTarget(target, offset, generation);
    const delays = stabilize ? [90, 220, 480] : [120];
    focusTimers = delays.map(delay => setTimeout(() => focusTarget(target, offset, generation), delay));
  }

  function focusBossStep(step, options) {
    const target = wrappedByStep.get(step.id)?.[0];
    if (!target) return;
    scheduleFocus(target, Math.min(190, window.innerHeight * .22), options);
  }

  function focusRoutePage(step, page = step.route?.pages?.[0], options) {
    const target = document.querySelector(`#page-${page}`);
    if (!target) return;
    scheduleFocus(target, Math.min(170, window.innerHeight * .18), options);
  }

  function focusStep(step, options) {
    if (step.route?.pages?.length) focusRoutePage(step, step.route.pages[0], options);
    else focusBossStep(step, options);
  }

  function visitRoute(step, page) {
    routeReturnY = window.scrollY;
    focusRoutePage(step, page);
  }

  function renderRouteActions(step) {
    const holder = $('#curation-route-actions');
    holder.innerHTML = '';
    if (!step.route) return;
    step.route.pages.forEach(page => {
      const visit = document.createElement('button');
      visit.type = 'button';
      visit.dataset.routePage = String(page);
      visit.textContent = step.route.pages.length > 1 ? `前往 Data File 第 ${page} 頁` : step.route.label;
      visit.addEventListener('click', () => visitRoute(step, page));
      holder.append(visit);
    });
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = '返回 Boss Letter';
    back.addEventListener('click', () => {
      if (routeReturnY) window.scrollTo({ top: routeReturnY, behavior: 'instant' });
      focusBossStep(step);
    });
    holder.append(back);
  }

  function render({ focus = true } = {}) {
    const index = currentIndex();
    const step = currentStep();
    renderAnnotations(index);
    $('#curation-step-select').value = step.id;
    $('#curation-step-id').textContent = `STEP ID · ${step.id}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = quoteFor(step);
    $('#curation-note').textContent = step.note;
    $('#curation-help-text').textContent = step.help || '';
    $('#curation-help-text').hidden = true;
    $('#curation-help').setAttribute('aria-expanded', 'false');
    $('#curation-count').textContent = `步驟 ${index + 1} / ${steps.length} · 完成 ${index + (step.complete ? 1 : 0)} / ${steps.length}`;
    $('#curation-progress').value = index + (step.complete ? 1 : 0);
    $('#curation-prev').disabled = index === 0;
    $('#curation-next').disabled = index === steps.length - 1;
    $('#curation-next').textContent = step.complete ? 'Stage 1 已完成' : '下一步 →';
    $('#curation-bookmark').textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-label', state.bookmarks.includes(step.id) ? '移除書籤' : '加入書籤');
    $('#curation-complete').hidden = !step.complete;
    rail.querySelector('.curation-stage-active small').textContent = step.complete ? '完成' : `${index + 1}/${steps.length}`;
    rail.querySelector('.curation-stage-active').classList.toggle('curation-stage-done', Boolean(step.complete));
    renderRouteActions(step);
    root.classList.toggle('curation-spotlight-on', state.active && state.spotlight);
    save();
    if (focus) focusStep(step);
  }

  function setStep(index, focus = true) {
    const bounded = Math.max(0, Math.min(steps.length - 1, index));
    state.stepId = steps[bounded].id;
    render({ focus });
  }

  function open() {
    state.active = true;
    body.classList.add('curation-active');
    rail.hidden = false;
    dock.hidden = false;
    launch?.setAttribute('aria-pressed', 'true');
    render({ focus: false });
    focusStep(currentStep(), { stabilize: true });
  }

  function close() {
    cancelFocusSchedule();
    state.active = false;
    body.classList.remove('curation-active');
    root.classList.remove('curation-spotlight-on');
    rail.hidden = true;
    dock.hidden = true;
    launch?.setAttribute('aria-pressed', 'false');
    save();
  }

  prepareTargets();
  launch?.addEventListener('click', () => state.active ? close() : open());
  $('#curation-close').addEventListener('click', close);
  $('#curation-prev').addEventListener('click', () => setStep(currentIndex() - 1));
  $('#curation-next').addEventListener('click', () => setStep(currentIndex() + 1));
  $('#curation-step-select').addEventListener('change', event => {
    const entry = stepById.get(event.target.value);
    if (entry) setStep(entry.index);
  });
  $('#curation-help').addEventListener('click', event => {
    const help = $('#curation-help-text');
    help.hidden = !help.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!help.hidden));
  });
  $('#curation-spotlight').checked = state.spotlight;
  $('#curation-spotlight').addEventListener('change', event => {
    state.spotlight = event.target.checked;
    render({ focus: false });
  });
  $('#curation-bookmark').addEventListener('click', () => {
    const set = new Set(state.bookmarks);
    set.has(state.stepId) ? set.delete(state.stepId) : set.add(state.stepId);
    state.bookmarks = Array.from(set);
    render({ focus: false });
  });
  document.addEventListener('keydown', event => {
    if (!state.active || event.defaultPrevented || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') setStep(currentIndex() - 1);
    if (event.key === 'ArrowRight') setStep(currentIndex() + 1);
    if (event.key === 'Escape') close();
  });
  window.addEventListener('storage', event => {
    if (event.key !== STORAGE_KEY) return;
    state = loadState();
    state.active ? open() : close();
  });

  if (state.active) open();
})();
