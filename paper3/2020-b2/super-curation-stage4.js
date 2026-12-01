(() => {
  'use strict';

  const started = performance.now();
  const data = window.EDMUND_2020_B2_STAGE4;
  const base = window.EDMUND_2020_B2_CURATION_DEBUG;
  if (!data?.records?.length || !base || !document.querySelector('#page-5 .meeting-sheet')) return;

  const SCHEMA = 2;
  const records = data.records;
  const byId = new Map(records.map(record => [record.id, record]));
  const $ = (selector, root = document) => root?.querySelector(selector) || null;
  const $$ = (selector, root = document) => [...(root?.querySelectorAll(selector) || [])];
  const make = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const query = new URLSearchParams(location.search);
  const preview = query.get('preview') === 'stage4';
  const canonicalModels = new WeakMap();
  const targetMap = new Map();
  const targetAudit = [];
  const transactions = [];
  const masks = $$('.curation-mask');
  const highlightNames = ['stage4-a', 'stage4-b', 'stage4-c', 'stage4-hint', 'stage4-rejected'];
  let spotlightFrame = 0;
  let routeFrame = 0;
  let route = null;
  let flight = null;
  let flightPeak = 0;

  function blankState() {
    return {
      currentId:records[0].id, complete:false, active:false, spotlight:true,
      completedIds:[], visitedIds:[records[0].id], reachedEvidenceIds:[records[0].id], bankIds:[], sourceStamps:{},
      bookmarks:[], helpDrafts:{}, classificationRevisions:{}, bankFilter:'ALL', detour:null
    };
  }

  const knownIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => byId.has(id)))];

  function buildSourceStamps(recordIds) {
    const reached = new Set(recordIds);
    return Object.fromEntries(data.sources.map(source => {
      const sourceRecords = records.filter(record => record.sourceKey === source.key && reached.has(record.id));
      const tasks = [...new Set(sourceRecords.filter(record => record.task).map(record => record.task))].sort();
      return [source.key, {
        tasks,
        provisional:sourceRecords.some(record => record.status === 'provisional'),
        rejected:sourceRecords.some(record => record.type === 6),
        revised:source.provisionalTasks.join('|') !== source.revisedTasks.join('|')
      }];
    }).filter(([,stamp]) => stamp.tasks.length || stamp.provisional || stamp.rejected || stamp.revised));
  }

  function restore(raw, schema = SCHEMA) {
    const state = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return state;
    state.currentId = byId.has(raw.currentId) ? raw.currentId : records[0].id;
    if (schema === 1) {
      const cutoff = byId.get(state.currentId).index + (raw.complete === true && state.currentId === records.at(-1).id ? 1 : 0);
      state.completedIds = records.slice(0, cutoff).map(record => record.id);
      state.visitedIds = records.slice(0, byId.get(state.currentId).index + 1).map(record => record.id);
      state.reachedEvidenceIds = [...state.visitedIds];
      state.bankIds = records.filter(record => state.completedIds.includes(record.id) && record.bankEligible).map(record => record.id);
    } else {
      state.completedIds = knownIds(raw.completedIds);
      state.visitedIds = knownIds(raw.visitedIds);
      state.reachedEvidenceIds = knownIds(raw.reachedEvidenceIds);
      state.bankIds = knownIds(raw.bankIds).filter(id => byId.get(id).bankEligible);
    }
    if (!state.visitedIds.includes(state.currentId)) state.visitedIds.push(state.currentId);
    if (!state.reachedEvidenceIds.includes(state.currentId)) state.reachedEvidenceIds.push(state.currentId);
    const completed = new Set(state.completedIds);
    state.bankIds = records.filter(record => completed.has(record.id) && record.bankEligible).map(record => record.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
    state.complete = raw.complete === true && completed.has(records.at(-1).id);
    state.active = raw.active === true;
    state.spotlight = raw.spotlight !== false;
    state.bankFilter = ['ALL','A','B','C'].includes(raw.bankFilter) ? raw.bankFilter : 'ALL';
    state.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => byId.has(id)))];
    if (raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)) {
      state.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts)
        .filter(([id, value]) => byId.has(id) && typeof value === 'string')
        .map(([id, value]) => [id, value.slice(0, 4000)]));
    }
    if (raw.classificationRevisions && typeof raw.classificationRevisions === 'object' && !Array.isArray(raw.classificationRevisions)) {
      state.classificationRevisions = raw.classificationRevisions;
    }
    if (raw.detour && typeof raw.detour === 'object' && byId.has(raw.detour.fromId) && byId.has(raw.detour.toId)) {
      state.detour = {
        kind:raw.detour.kind === 'bank' ? 'bank' : 'source',
        id:String(raw.detour.id || ''), fromId:raw.detour.fromId, toId:raw.detour.toId,
        label:String(raw.detour.label || '').slice(0, 300)
      };
    }
    return state;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(data.storageKey) || 'null');
    if ([1,SCHEMA].includes(stored?.schema) && stored.version === data.version) state = restore(stored.state, stored.schema);
  } catch (error) {
    console.warn('2020 Stage 4 progress could not be restored.', error);
  }
  if (preview) state = {...blankState(), active:true};

  const current = () => byId.get(state.currentId) || records[0];
  const currentIndex = () => current().index;
  const visibleRecords = () => records.slice(0, currentIndex() + 1);
  const visibleCommitted = () => {
    const completed = new Set(state.completedIds);
    const cutoff = currentIndex() + (state.complete && currentIndex() === records.length - 1 ? 1 : 0);
    return records.slice(0, cutoff).filter(record => completed.has(record.id));
  };
  const available = () => true;

  function markVisited(record) {
    if (!state.visitedIds.includes(record.id)) state.visitedIds.push(record.id);
    if (!state.reachedEvidenceIds.includes(record.id)) state.reachedEvidenceIds.push(record.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
  }

  function commit(record) {
    if (!state.completedIds.includes(record.id)) state.completedIds.push(record.id);
    if (record.bankEligible && !state.bankIds.includes(record.id)) state.bankIds.push(record.id);
    markVisited(record);
  }

  function persist(message = 'Stage 4 進度已自動儲存在此瀏覽器') {
    const status = $('#curation-save-status');
    if (preview) {
      if (status) status.textContent = 'Stage 4 預覽模式；不會覆寫已儲存進度';
      return;
    }
    try {
      localStorage.setItem(data.storageKey, JSON.stringify({schema:SCHEMA, version:data.version, state}));
      if (status) status.textContent = message;
    } catch {
      if (status) status.textContent = '未能儲存；本次操作仍可繼續。';
    }
  }

  function canonicalWithMap(root) {
    if (canonicalModels.has(root)) return canonicalModels.get(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.parentElement?.closest('.translation,.curation-stage4-file-stamps')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const chars = [];
    let node;
    while ((node = walker.nextNode())) {
      for (let offset = 0; offset < node.data.length; offset += 1) {
        const value = node.data[offset].normalize('NFKC').toLowerCase();
        for (const char of value) chars.push({char:/[\p{L}\p{N}]/u.test(char) ? char : ' ', node, offset});
      }
      chars.push({char:' ', node, offset:node.data.length});
    }
    const compact = [];
    for (const item of chars) {
      if (item.char === ' ' && (!compact.length || compact.at(-1).char === ' ')) continue;
      compact.push(item);
    }
    while (compact[0]?.char === ' ') compact.shift();
    while (compact.at(-1)?.char === ' ') compact.pop();
    const model = {text:compact.map(item => item.char).join(''), map:compact};
    canonicalModels.set(root, model);
    return model;
  }

  const canonical = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();

  function rangeFor(root, phrase, from = 0) {
    const model = canonicalWithMap(root);
    const needle = canonical(phrase);
    const start = model.text.indexOf(needle, from);
    if (start < 0 || !needle) return null;
    const first = model.map[start];
    const last = model.map[start + needle.length - 1];
    if (!first?.node || !last?.node) return null;
    const range = document.createRange();
    range.setStart(first.node, first.offset);
    range.setEnd(last.node, Math.min(last.node.data.length, last.offset + 1));
    return {range, next:start + needle.length};
  }

  function visualTargets(record) {
    if (record.sourceKey === 'mat-assessment') {
      if (/water path/i.test(record.heading)) return [$('#page-9 .star-diagrams figure:nth-child(1) img')];
      if (/seat assembly inverted/i.test(record.heading)) return [$('#page-9 .star-diagrams figure:nth-child(2) img')];
      if (/logo/i.test(record.heading)) return [$('#page-9 .star-logo')];
    }
    if (record.sourceKey === 'website') {
      if (/silhouetted mystery guest/i.test(record.heading)) return [$('#page-10 .mystery-guest-visual')];
      if (/browser controls/i.test(record.heading)) return [$('#page-10 .browser-top'), ...$$('#page-10 .star-post footer')];
    }
    if (record.sourceKey === 'capsule-assessment') {
      if (/photograph/i.test(record.heading)) return [$('#page-11 .capsule-photo img')];
      if (/assessment table/i.test(record.heading)) return [$('#page-11 .table-scroll table')];
    }
    return [];
  }

  function resolveTarget(record) {
    const root = $(record.rootSelector);
    if (!root) return {record, root:null, elements:[], ranges:[], reason:'source-root-missing'};
    if (record.visual) {
      const elements = visualTargets(record).filter(Boolean);
      return elements.length ? {record, root, elements, ranges:[]} : {record, root, elements:[], ranges:[], reason:'visual-target-missing'};
    }
    if (record.sourceKey === 'mat-assessment' && /^(“)?(tiny droplets of water|micro cracks in roof|main door)(”)?$/i.test(record.heading)) {
      const image = $('#page-9 .star-diagrams figure:nth-child(1) img');
      return image ? {record, root, elements:[image], ranges:[]} : {record, root, elements:[], ranges:[], reason:'diagram-label-target-missing'};
    }
    const ranges = [];
    let cursor = 0;
    for (const part of record.matchParts.filter(Boolean)) {
      let found = rangeFor(root, part, cursor);
      if (!found) found = rangeFor(root, part, 0);
      if (found) { ranges.push(found.range); cursor = found.next; }
    }
    if (!ranges.length) return {record, root, elements:[], ranges:[], reason:'exact-phrase-missing', parts:record.matchParts};
    const elements = [...new Set(ranges.map(range => range.commonAncestorContainer.nodeType === Node.TEXT_NODE
      ? range.commonAncestorContainer.parentElement : range.commonAncestorContainer)
      .map(node => node?.closest?.('h2,h3,h4,p,li,tr,dt,dd,address,header,footer,.email-headers,.meeting-meta') || root))];
    return {record, root, elements, ranges, partial:ranges.length !== record.matchParts.length, parts:record.matchParts};
  }

  for (const record of records) {
    const target = resolveTarget(record);
    targetMap.set(record.id, target);
    if (target.reason || target.partial) targetAudit.push({
      stepId:record.id, source:record.sourceKey, reason:target.reason || 'partial-match',
      matched:target.ranges.length, expected:target.parts?.length || 0, parts:target.parts || record.matchParts
    });
  }
  const targetResolutionMs = performance.now() - started;
  if (targetAudit.length) console.error('2020 Stage 4 exact-target audit failed.', targetAudit);

  const routes = (Array.isArray(data.routes) ? data.routes : [])
    .filter(item => item?.id && byId.has(item.fromId) && byId.has(item.toId) && item.fromId !== item.toId)
    .map(item => ({id:item.id, fromId:item.fromId, toId:item.toId, label:item.label, title:item.title, purpose:item.purpose}));
  const routeByFrom = new Map(routes.map(item => [item.fromId, item]));

  const bank = make('aside', 'curation-stage4-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label', 'Stage 4 寫作證據庫');
  bank.innerHTML = `<header><h2>寫作證據庫</h2><p>只收入已核對、可直接使用的資料；可返回原句核對。</p><div class="curation-stage4-bank-filters" role="group" aria-label="篩選證據庫"><button type="button" data-bank-filter="ALL" aria-pressed="true">全部</button>${['A','B','C'].map(task => `<button type="button" data-bank-filter="${task}" aria-pressed="false">Task ${task}</button>`).join('')}</div></header>${['A','B','C'].map(task => `<section data-task="${task}"><h3><span>${task}</span>${data.taskLabels[task]} <b data-count>0</b></h3><ol></ol></section>`).join('')}`;
  document.body.append(bank);

  const currentLayer = make('div', 'curation-stage4-current-layer');
  currentLayer.setAttribute('aria-hidden', 'true');
  document.body.append(currentLayer);
  const routeCallout = make('div', 'curation-route-callout curation-stage4-route-callout');
  routeCallout.hidden = true;
  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'curation-stage4-route-arrow';
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="curation-tip-2020-stage4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="#d0282d" stroke-width="1.6"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-tip-2020-stage4)"/>';
  document.body.append(routeArrow, routeCallout);

  const analysisPanel = make('section', 'curation-stage4-analysis');
  const search = make('label', 'curation-stage4-search');
  search.innerHTML = '搜尋步驟<input type="search" id="curation-stage4-search" placeholder="輸入來源、引文或 STEP ID">';
  $('.curation-jump')?.before(search);

  const stampGroups = new Map();
  for (const source of data.sources) {
    const header = $(`#page-${source.page} > header`);
    if (!header) continue;
    const holder = make('div', 'curation-stage4-file-stamps');
    holder.setAttribute('aria-label', `${source.title} 的 Stage 4 證據狀態`);
    header.prepend(holder);
    stampGroups.set(source.key, {holder, source});
  }

  function clearHighlights() {
    if (CSS.highlights) for (const name of highlightNames) CSS.highlights.delete(name);
    currentLayer.replaceChildren();
    $$('.curation-stage4-current,[class*="curation-stage4-visual-"]').forEach(node => {
      node.classList.remove('curation-stage4-current','curation-stage4-visual-a','curation-stage4-visual-b','curation-stage4-visual-c','curation-stage4-visual-hint','curation-stage4-visual-rejected');
    });
  }

  function highlightKind(record) {
    if (record.type === 6) return 'rejected';
    if (record.task && record.bankEligible) return record.task.toLowerCase();
    return 'hint';
  }

  function renderCurrentFocus() {
    currentLayer.replaceChildren();
    if (!state.active) return;
    const active = targetMap.get(current().id);
    if (!active?.ranges.length) {
      active?.elements.forEach(element => element.classList.add('curation-stage4-current'));
      return;
    }
    for (const range of active.ranges) {
      for (const rect of range.getClientRects()) {
        if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight) continue;
        const outline = make('span', 'curation-stage4-current-range');
        Object.assign(outline.style, {left:`${rect.left - 4}px`, top:`${rect.top - 3}px`, width:`${rect.width + 8}px`, height:`${rect.height + 6}px`});
        currentLayer.append(outline);
      }
    }
  }

  function renderHighlights() {
    clearHighlights();
    const groups = {a:[], b:[], c:[], hint:[], rejected:[]};
    for (const record of visibleRecords()) {
      const target = targetMap.get(record.id);
      const kind = highlightKind(record);
      if (target.ranges.length) groups[kind].push(...target.ranges);
      else target.elements.forEach(element => element.classList.add(`curation-stage4-visual-${kind}`));
    }
    if (CSS.highlights && typeof Highlight === 'function') {
      for (const [kind, ranges] of Object.entries(groups)) if (ranges.length) CSS.highlights.set(`stage4-${kind}`, new Highlight(...ranges));
    }
    renderCurrentFocus();
  }

  function renderBank() {
    const rows = visibleCommitted().filter(record => record.bankEligible && record.task);
    $$('[data-bank-filter]', bank).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bankFilter === state.bankFilter)));
    for (const task of ['A','B','C']) {
      const section = $(`[data-task="${task}"]`, bank);
      const taskRows = rows.filter(record => record.task === task);
      section.hidden = state.bankFilter !== 'ALL' && state.bankFilter !== task;
      $('[data-count]', section).textContent = String(taskRows.length);
      $('ol', section).replaceChildren(...taskRows.map(record => {
        const li = make('li');
        li.dataset.evidenceId = record.id;
        const revisit = make('button', 'curation-stage4-bank-revisit', '返回原句');
        revisit.type = 'button';
        revisit.setAttribute('aria-label', `返回 ${record.sourceTitle} 核對：${record.excerpt}`);
        revisit.addEventListener('click', () => beginBankRevisit(record));
        li.append(make('q', '', record.excerpt), make('small', '', `${record.sourcePage} · ${record.decision}`), revisit);
        return li;
      }));
    }
  }

  function renderStamps() {
    for (const [sourceKey, group] of stampGroups) {
      const tasks = [...new Set(visibleRecords()
        .filter(record => record.sourceKey === sourceKey && record.task && (record.bankEligible || record.status === 'provisional'))
        .map(record => record.task))].sort();
      group.holder.replaceChildren(...tasks.map(task => {
        const stamp = make('span', `curation-stage4-file-stamp curation-file-stamp-${task}`, task);
        stamp.append(make('small', '', '已核對'));
        stamp.setAttribute('aria-label', `Task ${task} 分類已核對`);
        return stamp;
      }), ...(() => {
        const reached = visibleRecords().filter(record => record.sourceKey === sourceKey);
        const labels = [];
        if (tasks.length > 1) labels.push(['curation-file-stamp-multi','跨任務',`跨任務來源：${tasks.join('、')}`]);
        if (reached.some(record => record.status === 'provisional')) labels.push(['curation-file-stamp-provisional','含暫定',`${sourceKey} 含尚待後文核實的暫定資料`]);
        if (reached.some(record => record.type === 6)) labels.push(['curation-file-stamp-rejected','含不取材',`${sourceKey} 含已辨識的不取材資料`]);
        const source = data.sources.find(item => item.key === sourceKey);
        if (source && source.provisionalTasks.join('|') !== source.revisedTasks.join('|')) labels.push(['curation-file-stamp-revised','已修訂',`${sourceKey} 的 Part 2 分類已修訂`]);
        return labels.map(([className,text,label]) => {
          const stamp = make('span', `curation-stage4-file-stamp ${className}`, text);
          stamp.setAttribute('aria-label', label); return stamp;
        });
      })());
    }
  }

  function rebuildSelects() {
    const term = canonical($('#curation-stage4-search')?.value);
    const visited = new Set(state.visitedIds);
    const visible = records.filter(record => record.index <= currentIndex() && visited.has(record.id)
      && (!term || canonical(`${record.id} ${record.sourceTitle} ${record.heading} ${record.excerpt}`).includes(term)));
    $('#curation-step-jump').replaceChildren(...visible.map(record => {
      const option = make('option', '', `${record.index + 1}. ${record.sourceTitle} · ${record.heading}`);
      option.value = record.id;
      option.selected = record.id === current().id;
      return option;
    }));
    if (!visible.some(record => record.id === current().id)) {
      const option = make('option', '', `${current().index + 1}. ${current().heading}`);
      option.value = current().id; option.selected = true; $('#curation-step-jump').prepend(option);
    }
    const placeholder = make('option', '', '選擇書籤'); placeholder.value = '';
    $('#curation-bookmark-jump').replaceChildren(placeholder, ...state.bookmarks.filter(id => byId.get(id)?.index <= currentIndex()).map(id => {
      const record = byId.get(id); const option = make('option', '', `${record.index + 1}. ${record.heading}`); option.value = id; return option;
    }));
  }

  function renderRail() {
    const rail = $('.curation-stage');
    $$('.curation-stage-item', rail).forEach(item => { item.classList.remove('active'); item.removeAttribute('aria-current'); });
    const baseState = base.getState();
    const completed = {instruction:baseState.stageComplete, categorize:baseState.stage2Complete, podcast:baseState.stage3Complete};
    for (const [index,id] of ['instruction','categorize','podcast'].entries()) {
      const item = $(`.curation-stage-item[data-stage="${id}"]`, rail);
      item.classList.toggle('done', completed[id] === true); item.disabled = false;
      $('.curation-stage-dot', item).textContent = completed[id] ? '✓' : String(index + 1);
      $('.curation-stage-count', item).textContent = completed[id] ? '完成' : '可進入';
    }
    const item = $('.curation-stage-item[data-stage="data"]', rail);
    item.disabled = false; item.classList.add('active'); item.classList.toggle('done', state.complete); item.setAttribute('aria-current', 'step');
    $('.curation-stage-dot', item).textContent = state.complete ? '✓' : '4';
    $('.curation-stage-count', item).textContent = `${state.completedIds.length}/${records.length}`;
    const writing = $('.curation-stage-item[data-stage="writing"]', rail);
    writing.disabled = false; $('.curation-stage-count', writing).textContent = '可進入';
    $('.curation-stage-fill', rail).style.width = state.complete ? '80%' : '60%';
  }

  function renderDock() {
    const record = current();
    $('.curation-kicker').textContent = '2020 B2 · SUPER CURATION · STAGE 4';
    $('.curation-header span').textContent = '逐句核對資料檔：保留證據狀態、更新、否決內容及跨來源路線。';
    $('#curation-stage-label').textContent = 'Stage 4 / 5';
    $('#curation-source').textContent = `${record.sourcePage} · ${record.sourceTitle}`;
    $('#curation-title').textContent = record.heading;
    $('#curation-quote').textContent = record.excerpt;
    $('#curation-translation').textContent = record.translation;
    $('#curation-type').textContent = `${record.typeLabel} · ${record.decision}`;
    analysisPanel.replaceChildren();
    for (const [label, key] of [['這句／圖像在說甚麼','meaning'],['這句／圖像有甚麼用','use'],['為甚麼採用這個作答決定','rationale'],['答案可以怎樣處理','treatment']]) {
      const section = make('section'); section.append(make('h3','',label), make('p','',record.analysis[key])); analysisPanel.append(section);
    }
    const detour = routeByFrom.get(record.id);
    if (detour) {
      const button = make('button', 'curation-stage4-route-button', `查看來源 · ${detour.label} →`);
      button.type = 'button'; button.addEventListener('click', () => beginRoute(detour)); analysisPanel.append(button);
    }
    $('#curation-explanation').replaceChildren(analysisPanel);
    $('#curation-document-meta').hidden = true; $('#curation-revision-toggle').hidden = true; $('#curation-revision').hidden = true; $('#curation-points').hidden = true;
    $('#curation-step-id').textContent = `STEP ID · ${record.id}`;
    $('#curation-step-count').textContent = `步驟 ${record.index + 1} / ${records.length} · 完成 ${state.completedIds.length} / ${records.length}`;
    $('#curation-progress').max = records.length; $('#curation-progress').value = state.completedIds.length; $('#curation-progress').setAttribute('aria-label', 'Stage 4 完成進度');
    $('#curation-prev').disabled = record.index === 0;
    $('#curation-next').disabled = state.complete && record.index === records.length - 1;
    $('#curation-next').textContent = record.index === records.length - 1 ? '完成 Stage 4 ✓' : '下一步 →';
    $('#curation-bookmark').textContent = state.bookmarks.includes(record.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed', String(state.bookmarks.includes(record.id)));
    $('#curation-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#curation-spotlight').checked = state.spotlight;
  }

  function hideMasks() { masks.forEach(mask => { mask.hidden = true; }); }

  function renderSpotlight() {
    cancelAnimationFrame(spotlightFrame);
    if (!state.active || !state.spotlight) { hideMasks(); return; }
    spotlightFrame = requestAnimationFrame(() => {
      const target = targetMap.get(current().id)?.elements[0];
      if (!target) { hideMasks(); return; }
      const rect = target.getBoundingClientRect();
      const bounds = {left:460, right:Math.max(480, innerWidth - 370), top:110, bottom:innerHeight};
      const left = Math.max(bounds.left, Math.min(bounds.right - 8, rect.left - 8));
      const right = Math.max(left + 8, Math.min(bounds.right, rect.right + 8));
      const top = Math.max(bounds.top, rect.top - 8); const bottom = Math.min(bounds.bottom, rect.bottom + 8);
      const boxes = [
        {left:bounds.left, top:bounds.top, width:bounds.right-bounds.left, height:Math.max(0,top-bounds.top)},
        {left:bounds.left, top:bottom, width:bounds.right-bounds.left, height:Math.max(0,bounds.bottom-bottom)},
        {left:bounds.left, top, width:Math.max(0,left-bounds.left), height:Math.max(0,bottom-top)},
        {left:right, top, width:Math.max(0,bounds.right-right), height:Math.max(0,bottom-top)}
      ];
      masks.forEach((mask, index) => { const box = boxes[index]; mask.hidden = false; Object.assign(mask.style, {left:`${box.left}px`, top:`${box.top}px`, width:`${box.width}px`, height:`${box.height}px`}); });
    });
  }

  function clearRoute(preserveState = false) {
    cancelAnimationFrame(routeFrame); routeFrame = 0;
    route = null; routeCallout.hidden = true; routeArrow.setAttribute('hidden', '');
    $$('.curation-stage4-route-target').forEach(node => node.classList.remove('curation-stage4-route-target'));
    if (!preserveState) state.detour = null;
  }

  function drawRoute(origin, destination) {
    const from = origin.getBoundingClientRect(); const to = destination.getBoundingClientRect();
    const startX = from.right; const startY = from.top + from.height / 2; const endX = to.left; const endY = to.top + Math.min(to.height, 40) / 2;
    $('.curation-route-path', routeArrow).setAttribute('d', `M${startX},${startY} C${startX+90},${startY} ${endX-90},${endY} ${endX},${endY}`);
    routeArrow.removeAttribute('hidden');
  }

  function openRoute(nextRoute, restoring = false) {
    clearRoute(restoring);
    const destination = targetMap.get(nextRoute.toId)?.elements[0];
    const origin = targetMap.get(nextRoute.fromId)?.elements[0];
    if (!destination || !origin) return;
    route = {...nextRoute};
    state.detour = {kind:nextRoute.kind || 'source', id:nextRoute.id, fromId:nextRoute.fromId, toId:nextRoute.toId, label:nextRoute.label};
    destination.classList.add('curation-stage4-route-target');
    const back = make('button', '', '← 返回原句'); back.type = 'button'; back.addEventListener('click', returnRoute);
    const heading = nextRoute.kind === 'bank' ? '證據庫重訪' : '來源到訪';
    routeCallout.replaceChildren(make('strong','',`${heading} · ${nextRoute.label}`), make('span','',byId.get(nextRoute.toId).excerpt), back);
    routeCallout.hidden = false; destination.scrollIntoView({block:'center', behavior:'smooth'});
    routeFrame = requestAnimationFrame(() => {
      routeFrame = 0;
      if (route?.id === nextRoute.id) drawRoute(routeCallout, destination);
    });
    if (!restoring) {
      transactions.push({type:nextRoute.kind === 'bank' ? 'bank-revisit' : 'route-visit', routeId:nextRoute.id, fromId:nextRoute.fromId, toId:nextRoute.toId, at:Date.now()});
      persist(nextRoute.kind === 'bank' ? '證據重訪位置已保留。' : '來源到訪位置已保留。');
    }
  }

  function beginRoute(nextRoute) {
    openRoute({...nextRoute, kind:'source'});
  }

  function beginBankRevisit(record) {
    if (!record?.bankEligible || !state.bankIds.includes(record.id) || !visibleCommitted().some(item => item.id === record.id)) return;
    openRoute({kind:'bank', id:`bank-${record.id}`, fromId:current().id, toId:record.id, label:`${record.sourcePage} · ${record.sourceTitle}`});
  }

  function returnRoute() {
    if (!route) return;
    const previous = route; const origin = targetMap.get(previous.fromId)?.elements[0]; clearRoute();
    origin?.scrollIntoView({block:'center', behavior:'smooth'});
    transactions.push({type:previous.kind === 'bank' ? 'bank-return' : 'route-return', routeId:previous.id, fromId:previous.toId, toId:previous.fromId, at:Date.now()});
    persist('已返回原來的 Stage 4 閱讀位置。');
  }

  function cancelFlight() { if (flight) { flight.remove(); flight = null; } }
  function flyToBank(record) {
    cancelFlight();
    if (!record.bankEligible || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const origin = targetMap.get(record.id)?.elements[0]; const destination = $(`[data-task="${record.task}"] ol`, bank);
    if (!origin || !destination) return;
    const from = origin.getBoundingClientRect(); const to = destination.getBoundingClientRect();
    flight = make('div', `curation-stage4-flight curation-flight-${record.task}`, record.excerpt); document.body.append(flight);
    flightPeak = Math.max(flightPeak, $$('.curation-stage4-flight').length);
    Object.assign(flight.style, {left:`${from.left}px`, top:`${from.top}px`, width:`${Math.min(360, from.width)}px`});
    flight.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(.28)`,opacity:.12}], {duration:650,easing:'cubic-bezier(.2,.8,.2,1)'}).finished.finally(cancelFlight);
    setTimeout(cancelFlight, 900);
  }

  function show(focus = true) {
    renderDock(); rebuildSelects(); renderRail(); renderHighlights(); renderBank(); renderStamps(); renderSpotlight();
    const target = targetMap.get(current().id)?.elements[0];
    if (focus && target) target.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    persist();
  }

  function go(index, focus = true) {
    clearRoute(); const next = records[Math.max(0, Math.min(records.length - 1, index))]; state.currentId = next.id; markVisited(next); show(focus);
  }

  function next() {
    const record = current(); commit(record); flyToBank(record);
    if (record.index === records.length - 1) { state.complete = true; show(false); persist('Stage 4 已完成；Stage 5 可隨時進入。'); return; }
    go(record.index + 1, true);
  }

  function debugGo(id) {
    const record = byId.get(id);
    if (!record) return;
    clearRoute();
    state.currentId = record.id;
    state.complete = false;
    state.completedIds = records.slice(0, record.index).map(item => item.id);
    state.visitedIds = records.slice(0, record.index + 1).map(item => item.id);
    state.reachedEvidenceIds = [...state.visitedIds];
    state.bankIds = records.filter(item => item.index < record.index && item.bankEligible).map(item => item.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
    show(true);
  }

  function enter() {
    if (!available()) return false;
    base.projectThroughStage(3);
    state.active = true;
    document.body.classList.add('curation-active','curation-stage4-active');
    document.body.classList.remove('curation-stage2-active','curation-stage3-active');
    $('.curation-stage').hidden = false; $('.curation-dock').hidden = false; bank.hidden = false;
    $('.curation-player')?.setAttribute('hidden',''); $('.curation-transcript')?.setAttribute('hidden',''); $('.curation-notes-panel')?.setAttribute('hidden','');
    $('.curation-launch')?.setAttribute('aria-pressed','true');
    const restoredDetour = state.detour ? {...state.detour} : null;
    show(!restoredDetour);
    if (restoredDetour) openRoute(restoredDetour, true);
    return true;
  }

  function leave(stageId = 'podcast') {
    state.active = false; cancelFlight(); clearRoute(); persist(); hideMasks(); clearHighlights(); bank.hidden = true;
    document.body.classList.remove('curation-stage4-active');
    base.open(); base.goStage(stageId);
  }

  function capture(event) {
    if (!state.active) return false;
    event.preventDefault(); event.stopImmediatePropagation(); return true;
  }

  function syncAvailability() {
    const item = $('.curation-stage-item[data-stage="data"]');
    if (!item || state.active) return;
    item.disabled = false;
    $('.curation-stage-count', item).textContent = state.complete ? '完成' : '可進入';
  }

  $('.curation-stage-item[data-stage="data"]').addEventListener('click', event => {
    if (!available()) return;
    event.preventDefault(); event.stopImmediatePropagation(); enter();
  }, true);
  for (const stageId of ['instruction','categorize','podcast','writing']) {
    $(`.curation-stage-item[data-stage="${stageId}"]`).addEventListener('click', event => { if (capture(event)) leave(stageId); }, true);
  }
  $('#curation-prev').addEventListener('click', event => { if (capture(event)) go(currentIndex() - 1, true); }, true);
  $('#curation-next').addEventListener('click', event => { if (capture(event)) next(); }, true);
  $('#curation-step-jump').addEventListener('change', event => {
    if (!capture(event)) return;
    const record = byId.get(event.target.value);
    if (record && state.visitedIds.includes(record.id)) go(record.index, true);
  }, true);
  $('#curation-bookmark-jump').addEventListener('change', event => {
    if (!capture(event)) return;
    const record = byId.get(event.target.value);
    if (record && record.index <= currentIndex() && state.visitedIds.includes(record.id)) go(record.index, true);
  }, true);
  $('#curation-bookmark').addEventListener('click', event => {
    if (!capture(event)) return; const id = current().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id]; show(false);
  }, true);
  $('#curation-spotlight').addEventListener('change', event => { if (!capture(event)) return; state.spotlight = event.target.checked; renderSpotlight(); persist(); }, true);
  $('#curation-stage4-search').addEventListener('input', () => { if (state.active) rebuildSelects(); });
  bank.addEventListener('click', event => {
    const button = event.target.closest('[data-bank-filter]');
    if (!button || !state.active) return;
    state.bankFilter = button.dataset.bankFilter;
    renderBank(); persist('證據庫篩選已儲存。');
  });
  $('#curation-help').addEventListener('click', event => {
    if (!capture(event)) return; const record = current();
    $('#curation-help-context').textContent = `${record.sourcePage} · ${record.heading} · STEP ID ${record.id}`;
    $('#curation-help-guidance').textContent = record.analysis.rationale;
    $('#curation-help-question').value = state.helpDrafts[record.id] || '';
    const dialog = $('.curation-help-dialog'); if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.open = true;
  }, true);
  $('#curation-help-form').addEventListener('submit', event => {
    if (!state.active) return; event.preventDefault(); event.stopImmediatePropagation();
    const value = $('#curation-help-question').value.trim(); if (value) state.helpDrafts[current().id] = value; else delete state.helpDrafts[current().id];
    persist('問題草稿已儲存於此瀏覽器；未有傳送。');
  }, true);
  $('#curation-close').addEventListener('click', () => { if (state.active) queueMicrotask(() => leave('podcast')); }, true);
  document.addEventListener('keydown', event => {
    if (!state.active || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || $('.curation-help-dialog').open || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault(); event.stopImmediatePropagation(); event.key === 'ArrowLeft' ? go(currentIndex() - 1, true) : next();
  }, true);
  window.addEventListener('super-curation:render', syncAvailability);
  window.addEventListener('scroll', () => { renderSpotlight(); renderCurrentFocus(); }, {passive:true});
  window.addEventListener('resize', () => { renderSpotlight(); renderCurrentFocus(); });
  window.addEventListener('pagehide', () => persist());

  window.EDMUND_2020_B2_STAGE4_DEBUG = Object.freeze({
    version:data.version, architectureVersion:data.architectureVersion, storageKey:data.storageKey,
    records:records.map(record => ({...record})), sources:data.sources, routes:routes.map(item => ({...item})), targetAudit, transactions,
    getState:() => ({
      ...state,
      position:currentIndex(), stepId:current().id,
      visibleCompletedIds:visibleCommitted().map(record => record.id),
      visibleBankIds:visibleCommitted().filter(record => record.bankEligible).map(record => record.id)
    }),
    getPerformance:() => ({initMs:targetResolutionMs, targetCount:targetMap.size, flightPeak, liveFlights:$$('.curation-stage4-flight').length}),
    getCurrentHighlightAudit:() => {
      const record = current(); const target = targetMap.get(record.id); const rejected = CSS.highlights?.get('stage4-rejected'); const rejectedRanges = rejected ? [...rejected] : [];
      return {id:record.id, type:record.type, bankEligible:record.bankEligible, activeRangeCount:target?.ranges.length || 0, currentOutlineCount:currentLayer.childElementCount, rejectedRangeCount:rejectedRanges.length, activeRangesInRejected:record.type !== 6 || target.ranges.every(range => rejectedRanges.includes(range))};
    },
    enter, leave, next, prev:() => go(currentIndex() - 1, true), goById:debugGo,
    beginRoute:id => { const item = routes.find(candidate => candidate.id === id); if (item) beginRoute(item); },
    beginBankRevisit:id => { const record = byId.get(id); if (record) beginBankRevisit(record); }, returnRoute,
    setSpotlight:value => { state.spotlight = value !== false; show(false); }, reset:() => { state = {...blankState(), active:true}; enter(); }
  });

  syncAvailability();
  if (preview || (state.active && available())) {
    base.open();
    queueMicrotask(enter);
  }
})();
