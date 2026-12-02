(() => {
  'use strict';

  const started = performance.now();
  const data = window.EDMUND_2020_B2_STAGE4;
  const base = window.EDMUND_2020_B2_CURATION_DEBUG;
  if (!data?.records?.length || !base || !document.querySelector('#page-5 .meeting-sheet')) return;

  const SCHEMA = 3;
  const LEGACY_VERSION = '2020-b2-super-curation-stage4-v1';
  const records = data.records;
  const sourceById = new Map(records.map(record => [record.id, record]));
  const cueById = new Map(base.podcastCues.map(cue => [cue.id, cue]));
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
  let canonicalModels = new WeakMap();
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
  let externalProjection = false;

  const structuralAnalysis = (meaning, use, rationale, treatment) => ({meaning, use, rationale, treatment});
  const podcastReviewSteps = data.podcastReviews.map(definition => {
    const cue = cueById.get(definition.cueId);
    const field = window.EDMUND_2020_B2_STAGE3?.listeningFields?.find(item => item.id === cue?.field);
    if (!cue || !field) throw new Error(`Stage 4 Podcast review cannot resolve ${definition.cueId}`);
    return {
      ...definition, kind:'podcast-review', sourceKey:'podcast', sourceTitle:'Podcast note-taking sheet',
      sourcePage:'Podcast note-taking sheet · Data File p.3', page:3, rootSelector:field.selector,
      heading:`Podcast 筆記核對 · ${field.label}`, excerpt:cue.quote, translation:cue.note,
      type:cue.task === 'A' ? 1 : 3, typeLabel:`Task ${cue.task} · Stage 3 Podcast 筆記`,
      decision:'只在 Stage 3 已聽到後收入證據庫', visual:false, task:cue.task, bankEligible:true,
      status:'confirmed', matchParts:[], cueId:cue.id, note:cue.note, field:cue.field, targetSelector:field.selector,
      analysis:structuralAnalysis(
        cue.explanation,
        `這一步重讀 Stage 3 已取得的「${cue.note}」，並判斷它如何支援 Task ${cue.task}。`,
        'Stage 4 只核對已實際聽到的 Podcast 筆記；未到達的 cue 不會顯示答案，也不會收入證據庫。',
        `若 Stage 3 已到達此 cue，保留原筆記並收入 Task ${cue.task} 證據庫；否則返回 Stage 3 聆聽。`
      )
    };
  });

  const routeDefinitions = data.routes.map(routeItem => ({...routeItem}));
  const routeStepsByAfter = new Map();
  for (const routeItem of routeDefinitions) {
    const origin = sourceById.get(routeItem.fromId);
    const destination = sourceById.get(routeItem.toId);
    if (!origin || !destination || routeItem.afterId !== routeItem.fromId) throw new Error(`Invalid Stage 4 route ${routeItem.id}`);
    const routeStep = {
      id:routeItem.routeStepId, kind:'route', action:'route', routeId:routeItem.id,
      sourceKey:'route', sourceTitle:'跨來源核對', sourcePage:`${origin.sourcePage} → ${destination.sourcePage}`,
      heading:routeItem.title, excerpt:routeItem.label, translation:'', type:5, typeLabel:'5 跨來源核對',
      decision:'到訪較早來源後返回', visual:false, task:origin.task, bankEligible:false, status:'confirmed',
      fromId:routeItem.fromId, toId:routeItem.toId, route:routeItem,
      analysis:structuralAnalysis(
        routeItem.purpose,
        `由「${origin.excerpt}」回看「${destination.excerpt}」。`,
        '把後來的決定與較早證據放在一起核對，避免把已更新或未獲批准的資料當成最後內容。',
        '下一步會明確返回原來的閱讀位置，再按目前來源順序繼續。'
      )
    };
    const returnStep = {
      id:routeItem.returnStepId, kind:'route-return', action:'return', routeId:routeItem.id,
      sourceKey:'route', sourceTitle:'跨來源核對', sourcePage:`返回 ${origin.sourcePage}`,
      heading:`返回 · ${origin.heading}`, excerpt:origin.excerpt, translation:origin.translation,
      type:5, typeLabel:'5 跨來源返回', decision:'已返回原來線索', visual:false, task:origin.task,
      bankEligible:false, status:'confirmed', fromId:routeItem.toId, toId:routeItem.fromId, route:routeItem,
      analysis:structuralAnalysis(
        '已回到剛才的線索。',
        '保留剛才的比較結果，現在繼續閱讀目前來源。',
        '把到訪和返回分成兩個穩定步驟，重新載入或直接跳步時仍能知道所在位置。',
        '按資料原有順序繼續，不改寫任何來源內容。'
      )
    };
    routeStepsByAfter.set(routeItem.afterId, [routeStep, returnStep]);
  }

  const auditStep = {
    id:data.auditStep.id, kind:'audit', sourceKey:'audit', sourceTitle:'Stage 4 完成檢查', sourcePage:'Stage 4 · Evidence audit',
    heading:data.auditStep.title, excerpt:data.auditStep.purpose, translation:'', type:5, typeLabel:'Stage 4 · 完成檢查',
    decision:'核對完整性，不新增內容', visual:false, task:null, bankEligible:false, status:'confirmed',
    analysis:structuralAnalysis(
      '核對 214 個來源記錄、7 個 Podcast 筆記、7 組跨來源到訪／返回，以及證據庫分類。',
      '確認 Task A、B、C 的證據均來自已讀來源或已到達的 Podcast cue。',
      '完成狀態以穩定 STEP ID 和語意條件計算，不以舊頁碼位置或點擊次數代替。',
      '若有 Podcast cue 尚未在 Stage 3 到達，Stage 4 可自由瀏覽，但完成檢查會如實保持未完成。'
    )
  };

  const sequence = [];
  const appendSource = sourceKey => {
    for (const record of records.filter(item => item.sourceKey === sourceKey)) {
      sequence.push({...record, kind:'source', ledgerIndex:record.index});
      sequence.push(...(routeStepsByAfter.get(record.id) || []));
    }
  };
  for (const group of data.sourceOrder) {
    if (sourceById.size && data.sources.some(source => source.key === group)) appendSource(group);
    else if (group.startsWith('podcast-')) sequence.push(...podcastReviewSteps.filter(step => step.group === group));
    else if (group === 'audit') sequence.push(auditStep);
  }
  const steps = sequence.map((step, index) => Object.freeze({...step, index, order:index + 1}));
  const byId = new Map(steps.map(step => [step.id, step]));
  if (steps.length !== 236 || byId.size !== 236) throw new Error(`Stage 4 sequence invariant failed: ${steps.length}/${byId.size}`);

  const cueReached = step => step.kind !== 'podcast-review' || base.getState().heardCueIds.includes(step.cueId);
  const isBankEligible = step => step.bankEligible === true && cueReached(step);
  const sourceRecord = step => step.kind === 'source' ? sourceById.get(step.id) : null;

  function blankState() {
    return {
      currentId:steps[0].id, complete:false, active:false, spotlight:true,
      completedIds:[], visitedIds:[steps[0].id], reachedEvidenceIds:[steps[0].id], bankIds:[], sourceStamps:{},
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
    state.currentId = byId.has(raw.currentId) ? raw.currentId : steps[0].id;
    if (schema === 1) {
      const legacyCurrent = sourceById.get(state.currentId) || records[0];
      const cutoff = legacyCurrent.index + (raw.complete === true && state.currentId === records.at(-1).id ? 1 : 0);
      state.completedIds = records.slice(0, cutoff).map(record => record.id);
      state.visitedIds = records.slice(0, legacyCurrent.index + 1).map(record => record.id);
      state.reachedEvidenceIds = [...state.visitedIds];
      state.bankIds = records.filter(record => state.completedIds.includes(record.id) && record.bankEligible).map(record => record.id);
    } else {
      state.completedIds = knownIds(raw.completedIds);
      state.visitedIds = knownIds(raw.visitedIds);
      state.reachedEvidenceIds = knownIds(raw.reachedEvidenceIds);
      state.bankIds = knownIds(raw.bankIds).filter(id => isBankEligible(byId.get(id)));
    }
    if (!state.visitedIds.includes(state.currentId)) state.visitedIds.push(state.currentId);
    if (!state.reachedEvidenceIds.includes(state.currentId)) state.reachedEvidenceIds.push(state.currentId);
    const completed = new Set(state.completedIds);
    state.bankIds = steps.filter(step => completed.has(step.id) && isBankEligible(step)).map(step => step.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
    state.complete = steps.every(step => completed.has(step.id)) && podcastReviewSteps.every(cueReached);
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
    if (raw.detour && typeof raw.detour === 'object' && byId.has(raw.detour.fromId) && byId.has(raw.detour.toId)
      && (String(raw.detour.id || '').startsWith('bank-') || routeDefinitions.some(item => item.id === raw.detour.id))) {
      state.detour = {
        kind:raw.detour.kind === 'bank' ? 'bank' : 'source',
        id:String(raw.detour.id || ''), fromId:raw.detour.fromId, toId:raw.detour.toId,
        label:String(raw.detour.label || '').slice(0, 300)
      };
    }
    if (raw.complete === true && records.every(record => completed.has(record.id)) && !state.complete) {
      state.currentId = steps.find(step => !completed.has(step.id))?.id || state.currentId;
      if (!state.visitedIds.includes(state.currentId)) state.visitedIds.push(state.currentId);
    }
    return state;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(data.storageKey) || 'null');
    if ([1,2,SCHEMA].includes(stored?.schema) && [LEGACY_VERSION,data.version].includes(stored.version)) state = restore(stored.state, stored.schema);
  } catch (error) {
    console.warn('2020 Stage 4 progress could not be restored.', error);
  }
  if (preview) state = {...blankState(), active:true};

  const current = () => byId.get(state.currentId) || steps[0];
  const currentIndex = () => current().index;
  const visibleRecords = () => steps.slice(0, currentIndex() + 1).map(sourceRecord).filter(Boolean);
  const visibleCommitted = () => {
    const completed = new Set(state.completedIds);
    const cutoff = currentIndex() + (state.complete && currentIndex() === steps.length - 1 ? 1 : 0);
    return steps.slice(0, cutoff).filter(step => completed.has(step.id));
  };
  const available = () => true;

  function markVisited(step) {
    if (!state.visitedIds.includes(step.id)) state.visitedIds.push(step.id);
    if (!state.reachedEvidenceIds.includes(step.id)) state.reachedEvidenceIds.push(step.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
  }

  function commit(step) {
    if (step.kind === 'podcast-review' && !cueReached(step)) {
      markVisited(step);
      return false;
    }
    if (step.kind === 'audit') {
      const ready = steps.filter(item => item.kind !== 'audit').every(item => state.completedIds.includes(item.id))
        && podcastReviewSteps.every(cueReached);
      if (!ready) { markVisited(step); return false; }
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (isBankEligible(step) && !state.bankIds.includes(step.id)) state.bankIds.push(step.id);
    markVisited(step);
    return true;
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

  // Golden Manual v8.2, Type 6 rejection control: rejection ink must remain
  // visible on the exact source copy.  CSS Custom Highlights are retained for
  // browsers that support them, but they cannot be the only rendering path:
  // older WebKit/Firefox builds can expose the API incompletely and silently
  // omit the red strike.  Materialise the 27 exact text ranges as ordinary DOM
  // spans so the rejection decision is deterministic in every browser.
  function installRejectionMarkup() {
    const plans = [];
    for (const record of records.filter(item => item.type === 6 && !item.visual)) {
      if (record.sourceKey === 'mat-assessment' && /^(“)?main door(”)?$/i.test(record.heading)) continue;
      const root = $(record.rootSelector);
      if (!root) continue;
      let cursor = 0;
      for (const part of record.matchParts.filter(Boolean)) {
        let found = rangeFor(root, part, cursor);
        if (!found) found = rangeFor(root, part, 0);
        if (!found) continue;
        plans.push({record, range:found.range});
        cursor = found.next;
      }
    }

    // Work backwards through the document so splitting a text node never
    // disturbs a later range that still needs to be wrapped.
    plans.sort((left, right) => -left.range.compareBoundaryPoints(Range.START_TO_START, right.range));
    for (const {record, range} of plans) {
      const wrapper = make('span', 'curation-stage4-rejection');
      wrapper.dataset.stage4RejectionId = record.id;
      wrapper.dataset.stage4RejectionLabel = record.typeLabel;
      try {
        range.surroundContents(wrapper);
      } catch {
        const contents = range.extractContents();
        wrapper.append(contents);
        range.insertNode(wrapper);
      }
    }
    canonicalModels = new WeakMap();
    return plans.length;
  }

  const rejectionMarkupCount = installRejectionMarkup();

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
  for (const step of steps.filter(item => item.kind !== 'source')) {
    if (step.kind === 'podcast-review') {
      const element = $(step.targetSelector);
      targetMap.set(step.id, {record:step, root:element, elements:element ? [element] : [], ranges:[], reason:element ? null : 'podcast-note-target-missing'});
    } else if (step.kind === 'route') {
      targetMap.set(step.id, targetMap.get(step.fromId));
    } else if (step.kind === 'route-return') {
      targetMap.set(step.id, targetMap.get(step.toId));
    } else {
      targetMap.set(step.id, {record:step, root:null, elements:[], ranges:[]});
    }
  }
  const targetResolutionMs = performance.now() - started;
  if (targetAudit.length) console.error('2020 Stage 4 exact-target audit failed.', targetAudit);

  const routes = (Array.isArray(data.routes) ? data.routes : [])
    .filter(item => item?.id && byId.has(item.fromId) && byId.has(item.toId) && item.fromId !== item.toId)
    .map(item => ({...item}));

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
    $$('.curation-stage4-rejection').forEach(node => {
      node.classList.remove('is-revealed');
      node.removeAttribute('role');
      node.removeAttribute('title');
    });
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
    const revealedRejections = new Set();
    for (const record of externalProjection ? records : visibleRecords()) {
      const target = targetMap.get(record.id);
      const kind = highlightKind(record);
      if (record.type === 6) revealedRejections.add(record.id);
      if (target.ranges.length) groups[kind].push(...target.ranges);
      else target.elements.forEach(element => element.classList.add(`curation-stage4-visual-${kind}`));
    }
    $$('.curation-stage4-rejection').forEach(node => {
      if (!revealedRejections.has(node.dataset.stage4RejectionId)) return;
      node.classList.add('is-revealed');
      node.setAttribute('role', 'deletion');
      node.title = `Type 6 · ${node.dataset.stage4RejectionLabel || '不取材'}`;
    });
    if (CSS.highlights && typeof Highlight === 'function') {
      for (const [kind, ranges] of Object.entries(groups)) if (ranges.length) CSS.highlights.set(`stage4-${kind}`, new Highlight(...ranges));
    }
    renderCurrentFocus();
  }

  function renderBank() {
    const rows = visibleCommitted().filter(step => isBankEligible(step) && step.task);
    $$('[data-bank-filter]', bank).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bankFilter === state.bankFilter)));
    for (const task of ['A','B','C']) {
      const section = $(`[data-task="${task}"]`, bank);
      const taskRows = rows.filter(step => step.task === task);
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
    const visible = steps.filter(step =>
      !term || canonical(`${step.id} ${step.sourceTitle} ${step.heading} ${step.excerpt}`).includes(term));
    $('#curation-step-jump').replaceChildren(...visible.map(step => {
      const option = make('option', '', `${step.index + 1}. ${step.sourceTitle} · ${step.heading}`);
      option.value = step.id;
      option.selected = step.id === current().id;
      return option;
    }));
    if (!visible.some(step => step.id === current().id)) {
      const option = make('option', '', `${current().index + 1}. ${current().heading}`);
      option.value = current().id; option.selected = true; $('#curation-step-jump').prepend(option);
    }
    const placeholder = make('option', '', '選擇書籤'); placeholder.value = '';
    $('#curation-bookmark-jump').replaceChildren(placeholder, ...state.bookmarks.map(id => {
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
    $('.curation-stage-count', item).textContent = `${state.completedIds.length}/${steps.length}`;
    const writing = $('.curation-stage-item[data-stage="writing"]', rail);
    writing.disabled = false; $('.curation-stage-count', writing).textContent = '可進入';
    $('.curation-stage-fill', rail).style.width = state.complete ? '80%' : '60%';
  }

  function renderDock() {
    const record = current();
    const reviewAvailable = record.kind !== 'podcast-review' || cueReached(record);
    $('.curation-kicker').textContent = '2020 B2 · SUPER CURATION · STAGE 4';
    $('.curation-header span').textContent = '逐句核對資料檔：保留證據狀態、更新、否決內容及跨來源路線。';
    $('#curation-stage-label').textContent = 'Stage 4 / 5';
    $('#curation-source').textContent = `${record.sourcePage} · ${record.sourceTitle}`;
    $('#curation-title').textContent = record.heading;
    $('#curation-quote').textContent = reviewAvailable ? record.excerpt : '此 Podcast 筆記尚未在 Stage 3 到達。';
    $('#curation-translation').textContent = reviewAvailable ? record.translation : '';
    $('#curation-type').textContent = `${record.typeLabel} · ${record.decision}`;
    analysisPanel.replaceChildren();
    if (reviewAvailable) {
      for (const [label, key] of [['這句／圖像在說甚麼','meaning'],['這句／圖像有甚麼用','use'],['為甚麼採用這個作答決定','rationale'],['答案可以怎樣處理','treatment']]) {
        const section = make('section'); section.append(make('h3','',label), make('p','',record.analysis[key])); analysisPanel.append(section);
      }
    }
    if (record.kind === 'podcast-review' && !cueReached(record)) {
      const unavailable = make('section', 'curation-stage4-review-unavailable');
      unavailable.append(make('h3','','尚未在 Stage 3 取得此筆記'), make('p','', '此步驟不顯示未聽到的答案，也不會收入證據庫。你仍可自由前後瀏覽，或返回 Stage 3 到達相應 cue。'));
      analysisPanel.prepend(unavailable);
    } else if (record.kind === 'podcast-review') {
      const obtained = make('section', 'curation-stage4-review-obtained');
      obtained.append(make('h3','','Stage 3 已取得的筆記'), make('p','', record.note));
      analysisPanel.prepend(obtained);
    } else if (record.kind === 'route') {
      const routeNote = make('section', 'curation-stage4-route-status');
      routeNote.append(make('h3','','來源到訪'), make('p','',`現在回看：${byId.get(record.toId).sourcePage} · ${byId.get(record.toId).heading}`));
      analysisPanel.prepend(routeNote);
    } else if (record.kind === 'route-return') {
      const returnNote = make('section', 'curation-stage4-route-status');
      returnNote.append(make('h3','','已返回原線索'), make('p','',`繼續閱讀：${byId.get(record.toId).sourcePage} · ${byId.get(record.toId).heading}`));
      analysisPanel.prepend(returnNote);
    }
    $('#curation-explanation').replaceChildren(analysisPanel);
    $('#curation-document-meta').hidden = true; $('#curation-revision-toggle').hidden = true; $('#curation-revision').hidden = true; $('#curation-points').hidden = true;
    $('#curation-step-id').textContent = `STEP ID · ${record.id}`;
    $('#curation-step-count').textContent = `步驟 ${record.index + 1} / ${steps.length} · 完成 ${state.completedIds.length} / ${steps.length}`;
    $('#curation-progress').max = steps.length; $('#curation-progress').value = state.completedIds.length; $('#curation-progress').setAttribute('aria-label', 'Stage 4 完成進度');
    $('#curation-prev').disabled = record.index === 0;
    $('#curation-next').disabled = false;
    $('#curation-next').textContent = record.index === steps.length - 1 ? (state.complete ? 'Stage 4 已完成 ✓' : '完成檢查 ✓') : '下一步 →';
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
    const origin = targetMap.get(nextRoute.fromId)?.elements[0] || analysisPanel;
    if (!destination || !origin) return;
    route = {...nextRoute};
    state.detour = {kind:nextRoute.kind || 'source', id:nextRoute.id, fromId:nextRoute.fromId, toId:nextRoute.toId, label:nextRoute.label};
    destination.classList.add('curation-stage4-route-target');
    const back = make('button', '', '← 返回原句'); back.type = 'button'; back.addEventListener('click', returnRoute);
    const heading = nextRoute.kind === 'bank' ? '證據庫重訪' : '來源到訪';
    routeCallout.replaceChildren(make('strong','',`${heading} · ${nextRoute.label}`), make('span','',byId.get(nextRoute.toId).excerpt));
    if (!nextRoute.sequence) routeCallout.append(back);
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
    if (!isBankEligible(record) || !state.bankIds.includes(record.id) || !visibleCommitted().some(item => item.id === record.id)) return;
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
    if (!isBankEligible(record) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const origin = targetMap.get(record.id)?.elements[0]; const destination = $(`[data-task="${record.task}"] ol`, bank);
    if (!origin || !destination) return;
    const from = origin.getBoundingClientRect(); const to = destination.getBoundingClientRect();
    flight = make('div', `curation-stage4-flight curation-flight-${record.task}`, record.excerpt); document.body.append(flight);
    flightPeak = Math.max(flightPeak, $$('.curation-stage4-flight').length);
    Object.assign(flight.style, {left:`${from.left}px`, top:`${from.top}px`, width:`${Math.min(360, from.width)}px`});
    flight.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(.28)`,opacity:.12}], {duration:650,easing:'cubic-bezier(.2,.8,.2,1)'}).finished.finally(cancelFlight);
    setTimeout(cancelFlight, 900);
  }

  function reconcileReachedEvidence() {
    const unavailable = new Set(podcastReviewSteps.filter(step => !cueReached(step)).map(step => step.id));
    if (unavailable.size) {
      state.completedIds = state.completedIds.filter(id => !unavailable.has(id));
      state.bankIds = state.bankIds.filter(id => !unavailable.has(id));
    }
    state.bankIds = state.bankIds.filter(id => byId.has(id) && state.completedIds.includes(id) && isBankEligible(byId.get(id)));
    state.complete = steps.every(step => state.completedIds.includes(step.id)) && podcastReviewSteps.every(cueReached);
  }

  function show(focus = true) {
    reconcileReachedEvidence();
    renderDock(); rebuildSelects(); renderRail(); renderHighlights(); renderBank(); renderStamps(); renderSpotlight();
    const step = current();
    if (step.kind === 'route') openRoute({...step.route, kind:'source', sequence:true}, true);
    else if (step.kind === 'route-return') {
      clearRoute();
      targetMap.get(step.toId)?.elements[0]?.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    }
    const target = targetMap.get(step.id)?.elements[0];
    if (focus && target) target.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    persist();
  }

  function go(index, focus = true) {
    clearRoute(); const next = steps[Math.max(0, Math.min(steps.length - 1, index))]; state.currentId = next.id; markVisited(next); show(focus);
  }

  function next() {
    const record = current(); commit(record); flyToBank(record);
    if (record.kind === 'route') transactions.push({type:'sequence-route-visit', routeId:record.routeId, fromId:record.fromId, toId:record.toId, at:Date.now()});
    if (record.kind === 'route-return') transactions.push({type:'sequence-route-return', routeId:record.routeId, fromId:record.fromId, toId:record.toId, at:Date.now()});
    if (record.index === steps.length - 1) {
      state.complete = steps.every(step => state.completedIds.includes(step.id)) && podcastReviewSteps.every(cueReached);
      show(false);
      persist(state.complete ? 'Stage 4 已完成；Stage 5 可隨時進入。' : '完成檢查尚未通過：請完成未核對步驟或返回 Stage 3 取得缺少的 Podcast 筆記。');
      return;
    }
    go(record.index + 1, true);
  }

  function debugGo(id) {
    const record = byId.get(id);
    if (!record) return;
    clearRoute();
    state.currentId = record.id;
    state.complete = false;
    state.completedIds = steps.slice(0, record.index).filter(item => item.kind !== 'podcast-review' || cueReached(item)).map(item => item.id);
    state.visitedIds = steps.slice(0, record.index + 1).map(item => item.id);
    state.reachedEvidenceIds = [...state.visitedIds];
    state.bankIds = steps.filter(item => item.index < record.index && isBankEligible(item) && state.completedIds.includes(item.id)).map(item => item.id);
    state.sourceStamps = buildSourceStamps(state.reachedEvidenceIds);
    show(true);
  }

  function enter() {
    if (!available()) return false;
    externalProjection = false;
    base.projectThroughStage(3, {reachedOnly:true});
    state.active = true;
    document.body.classList.add('curation-active','curation-stage4-active');
    document.body.classList.remove('curation-stage2-active','curation-stage3-active','curation-writing-active','curation-stage5-active');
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
    if (record) go(record.index, true);
  }, true);
  $('#curation-bookmark-jump').addEventListener('change', event => {
    if (!capture(event)) return;
    const record = byId.get(event.target.value);
    if (record) go(record.index, true);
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
    records:records.map(record => ({...record})), steps:steps.map(step => ({...step})), sources:data.sources,
    podcastReviews:podcastReviewSteps.map(step => ({...step})), routes:routes.map(item => ({...item})), targetAudit, transactions,
    getState:() => ({
      ...state,
      position:currentIndex(), stepId:current().id,
      visibleCompletedIds:visibleCommitted().map(record => record.id),
      visibleBankIds:visibleCommitted().filter(isBankEligible).map(record => record.id)
    }),
    getPerformance:() => ({initMs:targetResolutionMs, targetCount:targetMap.size, rejectionMarkupCount, flightPeak, liveFlights:$$('.curation-stage4-flight').length}),
    getCurrentHighlightAudit:() => {
      const record = current(); const target = targetMap.get(record.id); const rejected = CSS.highlights?.get('stage4-rejected'); const rejectedRanges = rejected ? [...rejected] : [];
      return {id:record.id, type:record.type, bankEligible:record.bankEligible, activeRangeCount:target?.ranges.length || 0, currentOutlineCount:currentLayer.childElementCount, rejectedRangeCount:rejectedRanges.length, activeRangesInRejected:record.type !== 6 || target.ranges.every(range => rejectedRanges.includes(range))};
    },
    enter, leave, next, prev:() => go(currentIndex() - 1, true), goById:debugGo,
    beginRoute:id => { const item = routes.find(candidate => candidate.id === id); if (item) beginRoute(item); },
    beginBankRevisit:id => { const record = byId.get(id); if (record) beginBankRevisit(record); }, returnRoute,
    setSpotlight:value => { state.spotlight = value !== false; show(false); }, reset:() => { state = {...blankState(), active:true}; enter(); },
    projectAllForStage5:() => { externalProjection = true; renderHighlights(); renderStamps(); return records.length; },
    clearStage5Projection:() => { externalProjection = false; if (!state.active) clearHighlights(); }
  });

  syncAvailability();
  if (preview || (state.active && available())) {
    base.open();
    queueMicrotask(enter);
  }
})();
