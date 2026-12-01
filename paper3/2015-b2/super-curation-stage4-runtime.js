(() => {
  'use strict';

  const data = window.EDMUND_2015_B2_STAGE4;
  const shell = window.EDMUND_2015_B2_CURATION_DEBUG;
  const stage3 = window.EDMUND_2015_B2_STAGE3_DEBUG;
  if (!data?.units?.length || !shell || !document.querySelector('#page-4 .ultimatum-window')) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-')
    .replace(/\u00a0/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const sourceById = new Map(data.sources.map(source => [source.id, source]));
  const routeTargetSelectors = {
    'anca-email':'#page-6 .bubble-email > h2',
    'equipment-email':'#page-9 .bubble-gossip > h2:nth-of-type(2)',
    'skype-chat':'#page-8 .bubble-skype > h2',
    'gossip-week':'#page-9 .bubble-gossip > h2:first-of-type',
    'uk-news-transcript':'#page-10 .bubble-transcript > h2'
  };
  const routeNames = Object.fromEntries(data.sources.map(source => [source.id, source.title]));
  const diagnostics = [];

  function candidateRank(element) {
    if (element.matches('p[lang="en"],h1,h2,h3,h4,td,th,caption,small,figcaption,.browser-bar,.browser-strip,.source-end')) return 0;
    if (element.matches('span,b,strong,em,i')) return 1;
    return 2;
  }

  function orderedTokens(tokens, haystack) {
    let at = 0;
    for (const token of tokens) {
      at = haystack.indexOf(token, at);
      if (at < 0) return false;
      at += token.length;
    }
    return true;
  }

  function findTextHost(unit) {
    let roots = [];
    try { roots = $$(unit.scopeSelector); }
    catch (error) { diagnostics.push({id:unit.id, reason:'invalid-scope', error:String(error)}); return null; }
    const needle = normalize(unit.exactPhrase);
    const tokens = needle.split(' ').filter(Boolean);
    const candidates = [];
    for (const root of roots) {
      for (const element of [root, ...$$('*', root)]) {
        if (element.matches('.translation,[lang="zh-Hant"],script,style') || element.closest('.translation')) continue;
        const value = normalize(element.textContent);
        if (!value || !tokens.length) continue;
        const exact = value.includes(needle);
        if (exact || orderedTokens(tokens, value)) candidates.push({element, value, exact, rank:candidateRank(element)});
      }
    }
    candidates.sort((a, b) => Number(b.exact) - Number(a.exact) || a.rank - b.rank || a.value.length - b.value.length);
    if (!candidates.length) diagnostics.push({id:unit.id, reason:'text-target-missing', scope:unit.scopeSelector});
    return candidates[0]?.element || null;
  }

  function mappedText(element) {
    const nodes = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest('.translation,script,style') || node.parentElement?.matches('[lang="zh-Hant"]')
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let raw = '', node;
    while ((node = walker.nextNode())) {
      nodes.push({node, start:raw.length, end:raw.length + node.data.length});
      raw += node.data;
    }
    let text = '';
    const map = [];
    let rawIndex = 0;
    for (const character of raw) {
      const expanded = character.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-');
      for (const part of expanded) {
        const next = /[a-z0-9]/.test(part) ? part : ' ';
        if (next === ' ' && (!text || text.endsWith(' '))) continue;
        text += next;
        map.push(rawIndex);
      }
      rawIndex += character.length;
    }
    if (text.endsWith(' ')) { text = text.slice(0, -1); map.pop(); }
    return {nodes, raw, text, map};
  }

  function rangeForUnit(host, unit) {
    if (!host) return null;
    const mapped = mappedText(host);
    const needle = normalize(unit.exactPhrase);
    const tokens = needle.split(' ').filter(Boolean);
    let first = mapped.text.indexOf(needle);
    let lastEnd = first < 0 ? -1 : first + needle.length;
    if (first < 0) {
      let cursor = 0;
      const findWholeToken = token => {
        let at = mapped.text.indexOf(token, cursor);
        while (at >= 0) {
          const before = at === 0 ? ' ' : mapped.text[at - 1];
          const after = at + token.length === mapped.text.length ? ' ' : mapped.text[at + token.length];
          if (before === ' ' && after === ' ') return at;
          at = mapped.text.indexOf(token, at + 1);
        }
        return -1;
      };
      for (const token of tokens) {
        const at = findWholeToken(token);
        if (at < 0) { diagnostics.push({id:unit.id, reason:'range-token-missing', token}); return null; }
        if (first < 0) first = at;
        lastEnd = at + token.length;
        cursor = lastEnd;
      }
    }
    const rawStart = mapped.map[first];
    const rawEnd = (mapped.map[lastEnd - 1] ?? rawStart) + 1;
    const start = mapped.nodes.find(item => item.end > rawStart);
    const end = mapped.nodes.find(item => item.end >= rawEnd);
    if (!start || !end) { diagnostics.push({id:unit.id, reason:'range-node-missing'}); return null; }
    const range = document.createRange();
    range.setStart(start.node, rawStart - start.start);
    range.setEnd(end.node, Math.min(end.node.length, rawEnd - end.start));
    return range;
  }

  const taskPassRank = {A:0, B:1, C:2};
  const sourceRunRank = Object.fromEntries((data.sourceRunOrder || data.sources.map(source => source.id)).map((sourceId, index) => [sourceId, index]));
  const sequenceTaskFor = sourceId => data.units.find(unit => unit.sourceId === sourceId)?.sequenceTask || '';
  const unitSteps = data.units.map((unit, originalIndex) => {
    const sequenceTask = unit.sequenceTask || sequenceTaskFor(unit.sourceId);
    if (unit.targetKind === 'visual') {
      let targets = [];
      try { targets = $$(unit.targetSelector); }
      catch (error) { diagnostics.push({id:unit.id, reason:'invalid-visual-target', error:String(error)}); }
      if (!targets.length) diagnostics.push({id:unit.id, reason:'visual-target-missing', selector:unit.targetSelector});
      return {...unit, originalIndex, sequenceTask, kind:'unit', targets, target:targets[0] || null};
    }
    const target = findTextHost(unit);
    return {...unit, originalIndex, sequenceTask, kind:'unit', target, targets:target ? [target] : [], range:rangeForUnit(target, unit)};
  });
  unitSteps.sort((left, right) => (taskPassRank[left.sequenceTask] ?? 3) - (taskPassRank[right.sequenceTask] ?? 3)
    || sourceRunRank[left.sourceId] - sourceRunRank[right.sourceId]
    || left.sourceUnitOrder - right.sourceUnitOrder
    || left.originalIndex - right.originalIndex);
  const unitStepById = new Map(unitSteps.map(step => [step.id, step]));

  const steps = [];
  for (let unitIndex = 0; unitIndex < unitSteps.length; unitIndex += 1) {
    const unit = unitSteps[unitIndex];
    steps.push(unit);
    if (unit.routeTo) {
      const destinationUnit = unit.routeDestinationEvidence ? unitStepById.get(unit.routeDestinationEvidence) : null;
      const route = {
        from:unit.sourceId, to:unit.routeTo, name:routeNames[unit.routeTo], reason:unit.routeReason,
        destinationEvidence:destinationUnit?.id || null
      };
      const visitTarget = destinationUnit?.target || $(routeTargetSelectors[unit.routeTo] || sourceById.get(unit.routeTo)?.sectionSelector);
      steps.push({
        id:`${unit.id}--route-visit`, kind:'route-visit', routeFrom:unit.id, route,
        title:`跟線索到「${route.name}」`, exactPhrase:destinationUnit?.exactPhrase || `${route.name} · ${route.reason}`,
        translation:'先核對已讀的原始來源；這一步只建立資料路線，不把導航文字收入答案。',
        type:5, sequenceTask:unit.sequenceTask, sourceId:unit.routeTo, tasks:[...sourceById.get(unit.routeTo).revisedTasks],
        target:visitTarget, targets:visitTarget ? [visitTarget] : [], range:destinationUnit?.range || null
      });
      steps.push({
        id:`${unit.id}--route-return`, kind:'route-return', routeFrom:unit.id, returnTo:unit.id, route,
        title:'回到原句，繼續逐句閱讀', exactPhrase:unit.exactPhrase,
        translation:'已核對來源，現在回到剛才的線索；下一步按目前 Task fact-file 次序繼續。',
        type:5, sequenceTask:unit.sequenceTask, sourceId:unit.sourceId, tasks:[...unit.tasks], target:unit.target, targets:[...unit.targets], range:unit.range
      });
    }
    const nextSourceId = unitSteps[unitIndex + 1]?.sourceId;
    for (const review of (data.podcastReviews || []).filter(item => item.afterSource === unit.sourceId && nextSourceId !== unit.sourceId)) {
      const runtimeField = window.EDMUND_2015_B2_STAGE3?.fields?.find(field => field.noteKey === review.fieldId || field.id === review.fieldId);
      const runtimeFieldId = runtimeField?.id || review.fieldId;
      const target = $(`#page-3 textarea[data-podcast-field="${runtimeFieldId}"]`);
      if (!target) diagnostics.push({id:review.id, reason:'podcast-review-target-missing', fieldId:review.fieldId});
      steps.push({
        id:review.id, kind:'podcast-review', phase:review.phase, sequenceTask:review.phase, sourceId:'podcast',
        fieldId:review.fieldId, runtimeFieldId, field:review.field, title:`Podcast 筆記回顧 · ${review.field}`,
        exactPhrase:`只整合 Stage 3 已聽或已儲存的「${review.field}」筆記。`,
        translation:'這是累積回顧邊界：不重播錄音、不移動 Stage 3 播放位置，也不推斷未聽內容。',
        type:5, tasks:[review.phase], target, targets:target ? [target] : [], review
      });
    }
  }
  const finalStep = {
    id:'2015-data-stage4-final-coverage-audit', kind:'final-audit', title:'Stage 4 完整覆蓋核對',
    exactPhrase:'206 / 206 eligible fact-line and visual units accounted for.',
    translation:'已逐一處理 206 個合資格文字／視覺證據單位；52 個可寫內容點按 Task A、B、C 分流，27 個 Type 6 單位明確淘汰。',
    type:5, tasks:[], target:$('#page-10 .source-end'), targets:[$('#page-10 .source-end')].filter(Boolean)
  };
  steps.push(finalStep);
  steps.forEach((step, index) => { step.index = index; step.total = steps.length; });
  const stepById = new Map(steps.map(step => [step.id, step]));
  const routeStepCount = steps.filter(step => step.kind === 'route-visit' || step.kind === 'route-return').length;
  const reviewStepCount = steps.filter(step => step.kind === 'podcast-review').length;
  if (unitSteps.length !== data.expectedEvidenceUnits || routeStepCount !== data.expectedRouteSteps
    || reviewStepCount !== data.expectedPodcastReviews || steps.length !== data.expectedTotalSteps || diagnostics.length) {
    console.error('2015 Stage 4 construction audit failed.', {units:unitSteps.length, steps:steps.length, diagnostics});
  }

  const mainStage = $('.curation-stage');
  const mainDock = $('.curation-dock');
  const launch = $('.curation-launch');
  const masks = $$('.curation-mask');
  let active = false;
  let animation = false;
  let lastStepId = '';
  let lastRouteKey = '';
  let motionFrame = 0;
  let motionTimer = 0;
  let pendingBankMotion = '';

  const blankState = () => ({
    version:data.version, stepId:steps[0].id, completed:[], visited:[], bookmarks:[],
    evidence:{A:[],B:[],C:[]}, classificationRevisions:{}, bankReturnStepId:'', bankRevisitStepId:'',
    spotlight:true, translation:true, complete:false, open:false
  });
  const legacyForwardRouteOrigins = new Map([
    ['2015-data-skype-chat-is-he-really-so-violent--route-visit', '2015-data-skype-chat-is-he-really-so-violent'],
    ['2015-data-skype-chat-is-he-really-so-violent--route-return', '2015-data-skype-chat-is-he-really-so-violent'],
    ['2015-data-gossip-week-according-to-ruari-king--route-visit', '2015-data-gossip-week-according-to-ruari-king'],
    ['2015-data-gossip-week-according-to-ruari-king--route-return', '2015-data-gossip-week-according-to-ruari-king']
  ]);
  function podcastReviewLines(fieldId) {
    const snapshot = stage3?.getState?.() || {};
    const heard = new Set(Array.isArray(snapshot.heard) ? snapshot.heard : []);
    const generated = (stage3?.cues || []).filter(cue => cue.field === fieldId && cue.note && heard.has(cue.id)).map(cue => cue.note);
    const learner = String(snapshot.learnerNotes?.[fieldId] || '').split(/\r?\n/);
    return [...generated, ...learner].map(line => line.trim()).filter((line, index, lines) => line && lines.indexOf(line) === index);
  }
  function sanitize(raw) {
    const state = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return state;
    const knownSteps = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
    const knownUnits = values => [...new Set((Array.isArray(values) ? values : []).filter(id => unitStepById.has(id) && unitStepById.get(id).addToBank))];
    const migratedPosition = id => stepById.has(id) ? id : legacyForwardRouteOrigins.get(id) || '';
    state.stepId = migratedPosition(raw.stepId) || steps[0].id;
    state.completed = knownSteps(raw.completed);
    state.visited = knownSteps(raw.visited);
    state.bookmarks = knownSteps((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).map(migratedPosition));
    for (const task of 'ABC') state.evidence[task] = knownUnits(raw.evidence?.[task]);
    if (raw.classificationRevisions && typeof raw.classificationRevisions === 'object' && !Array.isArray(raw.classificationRevisions)) {
      for (const id of Object.keys(raw.classificationRevisions)) {
        const step = unitStepById.get(id);
        if (step?.classificationRevision) state.classificationRevisions[id] = {
          original:[...step.classificationRevision.preserveInitial], revised:[...step.classificationRevision.revised]
        };
      }
    }
    state.bankReturnStepId = stepById.has(raw.bankReturnStepId) ? raw.bankReturnStepId : '';
    state.bankRevisitStepId = unitStepById.has(raw.bankRevisitStepId) ? raw.bankRevisitStepId : '';
    state.spotlight = raw.spotlight !== false;
    state.translation = raw.translation !== false;
    if (raw.complete === true && raw.version !== data.version) {
      const oldCompleted = new Set(Array.isArray(raw.completed) ? raw.completed : []);
      for (const reviewStep of steps.filter(step => step.kind === 'podcast-review')) {
        const precedingUnits = unitSteps.filter(unit => reviewStep.review.precedingSourceSet.includes(unit.sourceId));
        const eligible = precedingUnits.every(unit => oldCompleted.has(unit.id)) && podcastReviewLines(reviewStep.runtimeFieldId).length > 0;
        if (eligible && !state.completed.includes(reviewStep.id)) state.completed.push(reviewStep.id);
        if (eligible && !state.visited.includes(reviewStep.id)) state.visited.push(reviewStep.id);
      }
    }
    state.complete = raw.complete === true && steps.every(step => state.completed.includes(step.id));
    state.open = raw.open === true;
    return state;
  }
  let state = blankState();
  try { state = sanitize(JSON.parse(localStorage.getItem(data.storageKey) || 'null')); }
  catch (error) { console.warn('2015 Stage 4 state could not be restored.', error); }
  const current = () => stepById.get(state.stepId) || steps[0];
  function persist(message = 'Stage 4 進度已儲存。') {
    state.open = active;
    try { localStorage.setItem(data.storageKey, JSON.stringify(state)); }
    catch (error) { message = 'Stage 4 可繼續，但瀏覽器未能儲存進度。'; }
    shell.updatePodcastState({activeStage:'data', open:active});
    const status = $('#stage4-save-status');
    if (status) status.textContent = message;
  }

  const dock = el('aside', 'curation-dock curation-stage4-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2015 Super Curation Stage 4 逐句取證面板');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2015 B2 · SUPER CURATION · STAGE 4</span><button type="button" id="stage4-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>逐句判斷來源、任務、證據類型、取捨和寫法；跨頁線索必須跟出再返回。</span><button type="button" id="stage4-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="stage4-step-jump" aria-label="跳至任何 Stage 4 步驟"></select></label><label>書籤<select id="stage4-bookmark-jump" aria-label="跳至 Stage 4 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-task-jump" id="stage4-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-step-meta"><span id="stage4-step-id"></span><span id="stage4-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="stage4-step-count"></span><progress id="stage4-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 4 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="stage4-spotlight"> 聚光燈</label><label><input type="checkbox" id="stage4-translation"> 中文分析</label><span>Stage 4 / 5</span></div>
    <div class="curation-legend stage4-legend"><span class="color-A">1 · A</span><span class="color-B">2 · B</span><span class="color-C">3 · C</span><span class="color-hint">4 · 語義</span><span class="color-spare">5 · 更新</span><span class="color-noise">6 · 淘汰</span></div>
    <div class="curation-content">
      <p id="stage4-source"></p><h2 id="stage4-title"></h2><blockquote id="stage4-quote" lang="en"></blockquote>
      <p id="stage4-translation-copy" class="curation-translation"></p><p id="stage4-type" class="curation-type"></p>
      <div id="stage4-revision"></div><div id="stage4-analysis"></div><div id="stage4-result"></div>
    </div>
    <div class="curation-actions"><button type="button" id="stage4-prev">← 上一步</button><button type="button" id="stage4-help">需要更多協助</button><button type="button" id="stage4-next">下一步 →</button></div>
    <div class="curation-save"><small id="stage4-save-status" role="status">Stage 4 尚未開始</small></div>`;

  const bank = el('aside', 'curation-bank curation-stage4-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label', 'Stage 4 三項寫作證據庫');
  bank.innerHTML = '<h2>三項寫作證據庫</h2><p>只收錄已確認且可寫入的 Type 1–3 內容。返回較早步驟時，較後證據會暫時隱藏。</p><div id="stage4-bank-groups"></div>';
  const bankGroups = $('#stage4-bank-groups', bank);
  for (const task of 'ABC') {
    const group = el('details', `curation-bank-${task}`);
    group.dataset.task = task;
    group.innerHTML = `<summary><span>Task ${task}</span><strong data-count>0 句</strong></summary><ol></ol>`;
    bankGroups.append(group);
  }

  const helpDialog = el('dialog', 'curation-help-dialog stage4-help-dialog');
  helpDialog.innerHTML = '<form method="dialog"><header><div><small>STAGE 4 · 逐句提示</small><h2 id="stage4-help-title">需要更多協助</h2></div><button value="close" aria-label="關閉提示">×</button></header><p id="stage4-help-context"></p><p id="stage4-help-copy"></p><div><button value="close">明白，返回取證</button></div></form>';

  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'stage4-route-arrow';
  routeArrow.setAttribute('aria-hidden', 'true');
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="stage4-route-tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" pathLength="1" marker-end="url(#stage4-route-tip)"/>';
  const routeCallout = el('div', 'curation-route-callout stage4-route-callout');
  routeCallout.hidden = true;
  const inkLayer = el('div', 'stage4-ink-layer');
  inkLayer.setAttribute('aria-hidden', 'true');
  const strikeLayer = el('div', 'stage4-strike-layer');
  strikeLayer.setAttribute('aria-hidden', 'true');
  document.body.append(dock, bank, helpDialog, routeArrow, routeCallout, strikeLayer, inkLayer);

  const sourceStampHosts = new Map();
  for (const source of data.sources) {
    if (!source.revisedTasks.length) continue;
    const section = $(source.sectionSelector);
    const heading = source.id === 'equipment-email'
      ? $('#page-9 .bubble-gossip > h2:nth-of-type(2)')
      : source.id === 'gossip-week'
        ? $('#page-9 .bubble-gossip > h2:first-of-type')
        : $('h2', section);
    if (!heading) continue;
    const host = el('span', 'curation-stage4-source-stamps');
    host.hidden = true;
    heading.insertAdjacentElement('afterend', host);
    sourceStampHosts.set(source.id, host);
  }

  function rectFor(step) {
    if (step.range) {
      const rect = step.range.getBoundingClientRect();
      if (rect.width || rect.height) return rect;
    }
    const rects = (step.targets || []).map(target => target?.getBoundingClientRect()).filter(rect => rect && (rect.width || rect.height));
    if (!rects.length) return null;
    return {
      left:Math.min(...rects.map(rect => rect.left)), top:Math.min(...rects.map(rect => rect.top)),
      right:Math.max(...rects.map(rect => rect.right)), bottom:Math.max(...rects.map(rect => rect.bottom)),
      width:Math.max(...rects.map(rect => rect.right)) - Math.min(...rects.map(rect => rect.left)),
      height:Math.max(...rects.map(rect => rect.bottom)) - Math.min(...rects.map(rect => rect.top))
    };
  }

  function strikeRectsFor(step) {
    if (step.range) return [...step.range.getClientRects()].filter(rect => rect.width && rect.height);
    return (step.targets || []).map(target => target?.getBoundingClientRect()).filter(rect => rect && rect.width && rect.height);
  }

  function drawPersistentStrikes(excludeStepId = '') {
    strikeLayer.replaceChildren();
    if (!active) return;
    const limit = current().index;
    for (const step of unitSteps) {
      if (step.index > limit || step.id === excludeStepId || step.type !== 6) continue;
      for (const rect of strikeRectsFor(step)) {
        const segment = el('span', 'stage4-persistent-strike');
        segment.dataset.stage4StepId = step.id;
        segment.dataset.stage4TargetKind = step.targetKind;
        Object.assign(segment.style, {
          left:`${rect.left}px`, top:`${rect.top + rect.height * .55}px`,
          width:`${rect.width}px`, height:'3px'
        });
        strikeLayer.append(segment);
      }
    }
  }

  function syncHighlights(excludeStepId = '') {
    const limit = current().index;
    if (window.CSS?.highlights && window.Highlight) {
      for (let type = 1; type <= 6; type += 1) {
        const ranges = unitSteps.filter(step => step.index <= limit && step.id !== excludeStepId && step.type === type && step.range).map(step => step.range);
        CSS.highlights.set(`stage4-type-${type}`, new Highlight(...ranges));
      }
      const activeRanges = current().range ? [current().range] : [];
      CSS.highlights.set('stage4-current', new Highlight(...activeRanges));
    }
    $$('.curation-stage4-current,.curation-stage4-visual-revealed').forEach(node => {
      node.classList.remove('curation-stage4-current', 'curation-stage4-visual-revealed');
      delete node.dataset.stage4Type;
    });
    const latestVisualType = new Map();
    for (const step of unitSteps) {
      if (step.index > limit || step.id === excludeStepId || step.targetKind !== 'visual') continue;
      for (const target of step.targets) latestVisualType.set(target, step.type);
    }
    for (const [target, type] of latestVisualType) {
      target.classList.add('curation-stage4-visual-revealed');
      target.dataset.stage4Type = String(type);
    }
    for (const target of current().targets || []) target?.classList.add('curation-stage4-current');
    drawPersistentStrikes(excludeStepId);
  }

  function syncSourceStamps(animateStep = null) {
    const limit = current().index;
    for (const [sourceId, host] of sourceStampHosts) {
      const source = sourceById.get(sourceId);
      const first = unitSteps.find(step => step.sourceId === sourceId);
      host.replaceChildren();
      host.hidden = !first || first.index > limit;
      if (host.hidden) continue;
      let tasks = [...source.initialTasks];
      const revision = unitSteps.find(step => step.sourceId === sourceId && step.classificationRevision);
      const sourceUnits = unitSteps.filter(step => step.sourceId === sourceId);
      const sourceComplete = sourceUnits.length > 0 && sourceUnits.at(-1).index <= limit;
      const revised = revision && revision.index <= limit;
      if (revised) tasks = [...revision.classificationRevision.revised];
      const status = revised ? 'revised' : sourceComplete ? 'confirmed' : 'provisional';
      host.dataset.classificationState = status;
      host.classList.toggle('is-stage4-entering', !!animateStep && (first.id === animateStep.id || revision?.id === animateStep.id));
      host.title = `${source.title} · ${status === 'revised' ? '讀後修正分類' : status === 'confirmed' ? '已確認分類' : '暫定分類'} · ${tasks.map(task => `Task ${task}`).join(' + ')}`;
      for (const task of tasks) {
        const stamp = el('span', `curation-category-stamp curation-category-stamp-${task}`, task);
        stamp.setAttribute('aria-label', `Task ${task} · ${status === 'revised' ? '讀後修正' : status === 'confirmed' ? '已確認' : '暫定'}`);
        host.append(stamp);
      }
    }
  }

  function updateStageBar() {
    const saved = shell.getState();
    $$('.curation-stage-item', mainStage).forEach((button, index) => {
      const id = button.dataset.stage;
      const done = id === 'instruction' ? saved.stageComplete
        : id === 'categorize' ? saved.categorizeComplete
          : id === 'podcast' ? saved.podcastComplete
            : id === 'data' ? state.complete : false;
      const isActive = id === 'data';
      button.classList.toggle('active', isActive);
      button.classList.toggle('done', done);
      button.setAttribute('aria-current', isActive ? 'step' : 'false');
      const dot = $('.curation-stage-dot', button);
      if (dot) dot.textContent = done ? '✓' : String(index + 1);
      const count = $('.curation-stage-count', button);
      if (count) count.textContent = isActive ? `${current().index + 1}/${steps.length}` : done ? '完成' : id === 'writing' ? '可開始' : '';
      button.disabled = false;
    });
    $('.curation-stage-fill', mainStage).style.width = '60%';
  }

  function renderBank() {
    const limit = current().index;
    for (const task of 'ABC') {
      const group = $(`.curation-bank-${task}`, bank);
      const list = $('ol', group);
      list.replaceChildren();
      const ids = state.evidence[task].filter(id => (unitStepById.get(id)?.index ?? Infinity) <= limit);
      for (const id of ids) {
        const step = unitStepById.get(id);
        const item = el('li');
        if (id === pendingBankMotion) item.classList.add('is-stage4-entering');
        const button = el('button');
        button.type = 'button';
        button.append(el('span', 'curation-bank-ink', step.answerHandling || step.exactPhrase));
        button.setAttribute('aria-label', `重看 ${sourceById.get(step.sourceId).title}：${step.answerHandling || step.exactPhrase}`);
        button.addEventListener('click', () => {
          if (current().id !== step.id) state.bankReturnStepId = current().id;
          state.bankRevisitStepId = step.id;
          go(step.index);
        });
        item.append(button, el('small', '', `${sourceById.get(step.sourceId).title} · ${step.decision}`));
        list.append(item);
      }
      $('[data-count]', group).textContent = `${ids.length} 句`;
    }
    pendingBankMotion = '';
  }

  function updateRouteArrow() {
    const step = current();
    const cue = step.kind === 'unit' && step.routeTo ? step : step.routeFrom ? unitStepById.get(step.routeFrom) : null;
    if (!active || !cue) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      lastRouteKey = '';
      return;
    }
    const anchor = step.kind === 'route-visit' ? step : cue;
    const rect = rectFor(anchor);
    if (!rect || rect.bottom < 150 || rect.top > innerHeight - 70) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const faded = step.kind === 'route-return';
    const key = `${cue.id}:${step.kind}`;
    routeCallout.replaceChildren(el('strong', '', `來源路線 · ${cue.tasks.map(task => `Task ${task}`).join(' + ') || '核對'}`), el('span', '', routeNames[cue.routeTo]));
    routeCallout.hidden = false;
    routeCallout.classList.toggle('is-faded', faded);
    const width = Math.min(250, Math.max(185, routeCallout.scrollWidth));
    const safeLeft = innerWidth > 1099 ? dock.getBoundingClientRect().right + 18 : 12;
    const safeRight = innerWidth > 1099 ? bank.getBoundingClientRect().left - 18 : innerWidth - 12;
    const rightward = rect.right + width + 50 < safeRight;
    const x = rightward ? rect.right + 38 : Math.max(safeLeft, Math.min(safeRight - width, rect.left));
    const y = Math.max(160, Math.min(innerHeight - 78, rect.top + Math.min(rect.height / 2, 25) - 22));
    Object.assign(routeCallout.style, {left:`${x}px`, top:`${y}px`});
    routeArrow.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    const startX = rightward ? rect.right + 5 : rect.left + Math.min(rect.width * .5, 180);
    const startY = rightward ? rect.top + Math.min(rect.height / 2, 26) : rect.bottom + 5;
    const endX = rightward ? x - 7 : x + width / 2;
    const endY = rightward ? y + routeCallout.offsetHeight / 2 : y - 7;
    const path = rightward
      ? `M ${startX} ${startY} C ${startX + 28} ${startY}, ${endX - 28} ${endY}, ${endX} ${endY}`
      : `M ${startX} ${startY} C ${startX} ${startY + 18}, ${endX} ${endY - 18}, ${endX} ${endY}`;
    $('.curation-route-path', routeArrow).setAttribute('d', path);
    routeArrow.removeAttribute('hidden');
    routeArrow.classList.toggle('is-faded', faded);
    if (lastRouteKey !== key && !faded) {
      routeArrow.classList.remove('is-drawing');
      void routeArrow.getBoundingClientRect();
      routeArrow.classList.add('is-drawing');
      routeCallout.classList.remove('is-stage4-entering');
      void routeCallout.getBoundingClientRect();
      routeCallout.classList.add('is-stage4-entering');
    } else {
      routeCallout.classList.remove('is-stage4-entering');
    }
    lastRouteKey = key;
  }

  function stopStepMotion({commit = true} = {}) {
    cancelAnimationFrame(motionFrame);
    clearTimeout(motionTimer);
    motionFrame = 0;
    motionTimer = 0;
    inkLayer.replaceChildren();
    $$('.is-stage4-entering:not(.stage4-route-callout)').forEach(node => node.classList.remove('is-stage4-entering'));
    if (commit && active) syncHighlights();
  }

  function playStepMotion(step) {
    stopStepMotion({commit:false});
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    syncHighlights(reduced ? '' : step.id);
    syncSourceStamps(reduced ? null : step);
    if (reduced) return;
    const content = $('.curation-content', dock);
    content.classList.add('is-stage4-entering');
    for (const target of step.targets || []) {
      target?.classList.add('is-stage4-entering');
      if (step.targetKind === 'visual' && target) target.dataset.stage4Type = String(step.type);
    }
    motionFrame = requestAnimationFrame(() => {
      motionFrame = requestAnimationFrame(() => {
        if (current().id !== step.id || !active) return;
        if (step.range || (step.type === 6 && step.targetKind === 'visual')) {
          for (const rect of strikeRectsFor(step)) {
            if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight) continue;
            const segment = el('span', `stage4-ink-segment stage4-ink-type-${step.type}`);
            const strike = step.type === 6;
            Object.assign(segment.style, {
              left:`${rect.left}px`, top:`${strike ? rect.top + rect.height * .55 : rect.top + rect.height * .08}px`,
              width:`${rect.width}px`, height:`${strike ? 3 : rect.height * .84}px`
            });
            inkLayer.append(segment);
          }
        }
      });
    });
    const duration = step.type === 6 ? 900 : 520;
    motionTimer = setTimeout(() => {
      if (current().id !== step.id || !active) return;
      syncHighlights();
      inkLayer.replaceChildren();
      content.classList.remove('is-stage4-entering');
      for (const target of step.targets || []) target?.classList.remove('is-stage4-entering');
      $$('.curation-stage4-source-stamps.is-stage4-entering').forEach(node => node.classList.remove('is-stage4-entering'));
    }, duration);
  }

  function spotlight() {
    updateRouteArrow();
    const rect = rectFor(current());
    if (!active || !state.spotlight || !rect || rect.bottom < 0 || rect.top > innerHeight) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const pad = 9;
    const top = Math.max(0, rect.top - pad), left = Math.max(0, rect.left - pad);
    const right = Math.min(innerWidth, rect.right + pad), bottom = Math.min(innerHeight, rect.bottom + pad);
    const boxes = [[0,0,innerWidth,top],[0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom]];
    masks.forEach((mask, index) => {
      const [x, y, width, height] = boxes[index];
      Object.assign(mask.style, {left:`${x}px`, top:`${y}px`, width:`${Math.max(0, width)}px`, height:`${Math.max(0, height)}px`});
      mask.hidden = width <= 0 || height <= 0;
    });
  }

  function focusSource(step) {
    const anchor = step.target || step.range?.startContainer?.parentElement;
    if (!anchor?.isConnected) { spotlight(); return; }
    const root = document.documentElement;
    const prior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    anchor.scrollIntoView({block:'center', inline:'nearest', behavior:'auto'});
    root.style.scrollBehavior = prior;
    requestAnimationFrame(() => requestAnimationFrame(spotlight));
  }

  const typeLabels = {
    1:'Type 1 · Task A 可用內容', 2:'Type 2 · Task B 可用內容', 3:'Type 3 · Task C 可用內容',
    4:'Type 4 · 語義、語氣、目的或關係', 5:'Type 5 · 指示、更新、更正或路線', 6:'Type 6 · 干擾、淘汰或不可用資料'
  };
  function analysisLine(label, text) {
    const row = el('section', 'stage4-analysis-line');
    row.append(el('strong', '', label), el('p', '', text));
    return row;
  }

  function render(focus = false) {
    if (!active) return;
    const step = current();
    const previous = stepById.get(lastStepId);
    const movingForward = !previous || step.index > previous.index;
    if (!state.visited.includes(step.id)) state.visited.push(step.id);
    updateStageBar();
    syncHighlights(movingForward ? step.id : '');
    syncSourceStamps(movingForward ? step : null);
    $('#stage4-step-id').textContent = `STEP ID · ${step.id}`;
    $('#stage4-bookmark-count').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤` : '尚無書籤';
    $('#stage4-step-count').textContent = `步驟 ${step.index + 1} / ${steps.length} · 完成 ${state.completed.length} / ${steps.length}`;
    $('#stage4-progress').value = state.completed.length;
    const source = sourceById.get(step.sourceId);
    $('#stage4-source').textContent = step.kind === 'final-audit' ? 'STAGE 4 · COVERAGE AUDIT'
      : step.kind === 'podcast-review' ? `TASK ${step.phase} · PODCAST REVIEW · DATA FILE P.3`
        : step.kind === 'route-visit' ? `來源路線 · ${step.route.name}`
        : `${step.sequenceTask ? `TASK ${step.sequenceTask} FACT FILES · ` : ''}${source ? `DATA FILE P.${source.printedPage} · ${source.title}` : '返回原句'}${step.classificationRevision ? ` · 文件分類 Task ${step.classificationRevision.revised.join(' + ')}` : step.tasks?.length ? ` · Task ${step.tasks.join(' + ')}` : ''}`;
    $('#stage4-title').textContent = step.title || step.heading;
    $('#stage4-quote').textContent = step.exactPhrase;
    const translation = $('#stage4-translation-copy');
    translation.textContent = step.translation || '';
    translation.hidden = !state.translation || !step.translation;
    const type = $('#stage4-type');
    type.textContent = step.kind === 'final-audit' ? 'Stage 4 · 最終核對'
      : step.kind === 'podcast-review' ? `Stage 3 → Stage 4 · Task ${step.phase} 累積回顧` : typeLabels[step.type];
    type.className = `curation-type curation-type-${step.type || 5}`;
    const analysis = $('#stage4-analysis');
    analysis.replaceChildren();
    if (step.kind === 'unit') {
      for (const item of step.analysis) analysis.append(analysisLine(item.label, item.text));
    } else if (step.kind === 'route-visit') {
      analysis.append(analysisLine('這一步在做甚麼', step.route.reason));
      analysis.append(analysisLine('作答控制', '先核對原始來源；標題和路線本身不收入證據庫。'));
    } else if (step.kind === 'route-return') {
      analysis.append(analysisLine('這一步在做甚麼', '已完成跨頁核對，返回原句的閱讀位置。'));
      analysis.append(analysisLine('作答控制', '保留資料路線，但不要把導航文字當成答案內容。'));
    } else if (step.kind === 'podcast-review') {
      const savedLines = podcastReviewLines(step.runtimeFieldId);
      analysis.append(analysisLine('回顧位置', step.review.why));
      analysis.append(analysisLine('已聽／已儲存筆記', savedLines.length ? savedLines.join('；') : '目前沒有已聽或已儲存的筆記；不會自動補上未聽內容。'));
      analysis.append(analysisLine('狀態控制', step.review.projectionRule));
    } else {
      analysis.append(analysisLine('來源覆蓋', `${unitSteps.length} 個單位全部保留；文字 163、視覺 43。`));
      analysis.append(analysisLine('證據分流', `Task A ${data.units.filter(unit => unit.addToBank && unit.tasks.includes('A')).length}、Task B ${data.units.filter(unit => unit.addToBank && unit.tasks.includes('B')).length}、Task C ${data.units.filter(unit => unit.addToBank && unit.tasks.includes('C')).length} 個候選內容點。`));
      analysis.append(analysisLine('淘汰控制', `${data.units.filter(unit => unit.type === 6).length} 個 Type 6 單位有明確不採用理由。`));
      analysis.append(analysisLine('下一階段', 'Stage 5 已可開始；仍可自由回到任何 Stage 4 步驟、書籤或證據庫項目重溫。'));
    }
    const revision = $('#stage4-revision');
    revision.replaceChildren();
    if (step.classificationRevision) {
      state.classificationRevisions[step.id] = {original:[...step.classificationRevision.preserveInitial], revised:[...step.classificationRevision.revised]};
      revision.append(analysisLine('分類修正', `${step.classificationRevision.reason} 原有 Task ${step.classificationRevision.preserveInitial.join(' + ')} 保留，新增後為 Task ${step.classificationRevision.revised.join(' + ')}。`));
    }
    const result = $('#stage4-result');
    result.replaceChildren();
    if (step.kind === 'unit') {
      result.append(el('p', step.addToBank ? 'curation-result' : step.type === 6 ? 'curation-caution' : 'curation-process',
        step.addToBank ? `按「下一步」收入 Task ${step.tasks.join(' + ')} 證據庫。` : `作答決定：${step.decision}；不收入證據庫。`));
    } else if (step.kind === 'podcast-review') {
      result.append(el('p', 'curation-process', `按「下一步」完成 Task ${step.phase} 的累積 Podcast 回顧；Stage 3 播放位置不會改變。`));
    }
    if (state.bankReturnStepId && state.bankRevisitStepId === step.id && step.kind === 'unit') {
      const returnStep = stepById.get(state.bankReturnStepId);
      if (returnStep && returnStep.id !== step.id) {
        const back = el('button', 'curation-small stage4-bank-return', `↩ 返回先前步驟 ${returnStep.index + 1}`);
        back.type = 'button';
        back.setAttribute('aria-label', `返回證據庫重看前的第 ${returnStep.index + 1} 步：${returnStep.title || returnStep.heading}`);
        back.addEventListener('click', () => { const destination = returnStep.index; state.bankReturnStepId = ''; state.bankRevisitStepId = ''; go(destination); });
        result.append(back);
      }
    }
    const bookmarked = state.bookmarks.includes(step.id);
    $('#stage4-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#stage4-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#stage4-prev').disabled = step.index === 0;
    $('#stage4-next').disabled = step.kind === 'final-audit' && state.complete;
    $('#stage4-next').textContent = step.kind === 'final-audit' ? (state.complete ? 'Stage 4 已完成 ✓' : '完成 Stage 4 ✓') : '下一步 →';
    $('#stage4-spotlight').checked = state.spotlight;
    $('#stage4-translation').checked = state.translation;
    const jump = $('#stage4-step-jump');
    if (!jump.options.length) {
      for (const item of steps) {
        const option = el('option', '', `${item.index + 1}. ${item.sequenceTask ? `[Task ${item.sequenceTask}] ` : ''}${item.title || item.heading}`);
        option.value = item.id;
        jump.append(option);
      }
    }
    jump.value = step.id;
    const bookmarkJump = $('#stage4-bookmark-jump');
    bookmarkJump.replaceChildren();
    const placeholder = el('option', '', '選擇書籤'); placeholder.value = ''; bookmarkJump.append(placeholder);
    for (const id of state.bookmarks) {
      const item = stepById.get(id); if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title || item.heading}`); option.value = id; bookmarkJump.append(option);
    }
    renderBank();
    if (lastStepId !== step.id) $('.curation-content', dock).scrollTop = 0;
    lastStepId = step.id;
    persist(state.complete ? 'Stage 4 已完成；Stage 5 已可開始。' : 'Stage 4 進度已自動儲存。');
    if (focus) focusSource(step); else spotlight();
    if (movingForward) playStepMotion(step); else stopStepMotion();
  }

  async function addToBank(step) {
    if (step.kind !== 'unit' || !step.addToBank) return;
    const tasks = step.tasks.filter(task => 'ABC'.includes(task));
    if (tasks.every(task => state.evidence[task].includes(step.id))) return;
    const from = rectFor(step);
    const to = $(`.curation-bank-${tasks[0]} summary`, bank)?.getBoundingClientRect();
    if (from && to && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const flying = el('div', `curation-flying curation-flying-${tasks[0]}`, step.answerHandling || step.exactPhrase);
      document.body.append(flying);
      Object.assign(flying.style, {left:`${from.left}px`, top:`${from.top}px`, width:`${Math.min(Math.max(from.width, 180), 420)}px`});
      await new Promise(resolve => {
        requestAnimationFrame(() => { flying.style.transform = `translate(${to.left - from.left}px,${to.top - from.top}px) scale(.3)`; flying.style.opacity = '0'; });
        flying.addEventListener('transitionend', resolve, {once:true});
        setTimeout(resolve, 700);
      });
      flying.remove();
    }
    for (const task of tasks) if (!state.evidence[task].includes(step.id)) state.evidence[task].push(step.id);
    pendingBankMotion = step.id;
  }

  function go(index, focus = true) {
    const step = steps[clamp(index, 0, steps.length - 1)];
    state.stepId = step.id;
    render(focus);
  }

  function activate({restore = true} = {}) {
    if (active) return;
    if (restore) {
      try { state = sanitize(JSON.parse(localStorage.getItem(data.storageKey) || 'null')); }
      catch { state = blankState(); }
    }
    if (stage3?.getState?.().active) stage3.deactivate();
    shell.close();
    shell.projectPriorStages?.('data');
    stage3?.projectForLaterStage?.();
    active = true;
    mainDock.hidden = true;
    mainStage.hidden = false;
    dock.hidden = false;
    bank.hidden = false;
    document.body.classList.add('curation-active', 'curation-stage4-active');
    launch.setAttribute('aria-pressed', 'true');
    launch.textContent = '✦ 離開 Curation';
    render(true);
  }

  function clearHighlights() {
    if (window.CSS?.highlights) for (let type = 1; type <= 6; type += 1) CSS.highlights.delete(`stage4-type-${type}`);
    window.CSS?.highlights?.delete('stage4-current');
    strikeLayer.replaceChildren();
    $$('.curation-stage4-current,.curation-stage4-visual-revealed').forEach(node => node.classList.remove('curation-stage4-current', 'curation-stage4-visual-revealed'));
  }

  function deactivate(targetStage = null) {
    if (!active) return;
    active = false;
    persist('已儲存離開位置。');
    dock.hidden = true;
    bank.hidden = true;
    routeArrow.setAttribute('hidden', '');
    routeCallout.hidden = true;
    stopStepMotion({commit:false});
    masks.forEach(mask => { mask.hidden = true; });
    clearHighlights();
    $$('.curation-stage4-source-stamps').forEach(host => { host.hidden = true; });
    document.body.classList.remove('curation-stage4-active');
    if (targetStage === 'podcast') {
      shell.updatePodcastState({activeStage:'podcast', open:true});
      stage3?.activate({restore:false});
    } else if (targetStage) {
      shell.updatePodcastState({activeStage:targetStage, open:true});
      shell.open();
      shell.setStage(targetStage);
    } else {
      mainStage.hidden = true;
      document.body.classList.remove('curation-active');
      launch.setAttribute('aria-pressed', 'false');
      launch.textContent = '✦ Super Curation';
      shell.updatePodcastState({activeStage:'data', open:false});
    }
  }

  $('#stage4-close').addEventListener('click', () => deactivate());
  $('#stage4-prev').addEventListener('click', () => go(current().index - 1));
  $('#stage4-next').addEventListener('click', async () => {
    if (animation) return;
    animation = true;
    const step = current();
    if (step.kind === 'final-audit') {
      const missing = steps.filter(item => item.id !== finalStep.id && !state.completed.includes(item.id));
      if (missing.length) {
        const status = $('#stage4-save-status');
        if (status) status.textContent = `尚有 ${missing.length} 個步驟未完成；已帶你到最早的未完成步驟。`;
        go(missing[0].index);
        animation = false;
        return;
      }
      if (!state.completed.includes(step.id)) state.completed.push(step.id);
      state.complete = steps.every(item => state.completed.includes(item.id));
      render(false);
      animation = false;
      return;
    }
    await addToBank(step);
    if (!state.completed.includes(step.id)) state.completed.push(step.id);
    go(step.index + 1);
    animation = false;
  });
  $('#stage4-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    render(false);
  });
  $('#stage4-step-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) go(step.index); });
  $('#stage4-bookmark-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) go(step.index); event.target.value = ''; });
  $('#stage4-task-jump').addEventListener('click', event => {
    const task = event.target.closest('[data-task]')?.dataset.task;
    const step = unitSteps.find(item => item.sequenceTask === task);
    if (step) go(step.index);
  });
  $('#stage4-spotlight').addEventListener('change', event => { state.spotlight = event.target.checked; spotlight(); persist(); });
  $('#stage4-translation').addEventListener('change', event => { state.translation = event.target.checked; render(false); });
  $('#stage4-help').addEventListener('click', () => {
    const step = current();
    $('#stage4-help-title').textContent = step.title || step.heading;
    $('#stage4-help-context').textContent = `${step.index + 1}/${steps.length} · ${step.id}`;
    $('#stage4-help-copy').textContent = step.kind === 'unit' ? `${step.usefulness} ${step.rationale} ${step.answerHandling}`
      : step.kind === 'podcast-review' ? `${step.review.why} ${step.review.projectionRule}` : step.translation;
    helpDialog.showModal();
  });

  mainStage.addEventListener('click', event => {
    // Stage 5 is registered after this runtime. Do not intercept its rail
    // transition; Stage 5 must unmount before Stage 4 can activate.
    if (document.body.classList.contains('curation-stage5-active')) return;
    const button = event.target.closest?.('[data-stage]');
    if (!button) return;
    const id = button.dataset.stage;
    if (id === 'data') {
      event.preventDefault(); event.stopImmediatePropagation(); activate();
    } else if (active && ['instruction', 'categorize', 'podcast'].includes(id)) {
      event.preventDefault(); event.stopImmediatePropagation(); deactivate(id);
    }
  }, true);
  launch.addEventListener('click', event => {
    if (active) {
      event.preventDefault(); event.stopImmediatePropagation(); deactivate();
    } else if (shell.getState().activeStage === 'data') {
      event.preventDefault(); event.stopImmediatePropagation(); activate();
    }
  }, true);
  document.addEventListener('keydown', event => {
    if (!active || helpDialog.open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(current().index - 1); }
    else if (event.key === 'ArrowRight' && !$('#stage4-next').disabled) { event.preventDefault(); $('#stage4-next').click(); }
    else if (event.key === 'Escape') { event.preventDefault(); deactivate(); }
  });
  window.addEventListener('scroll', () => { if (active) { drawPersistentStrikes(); spotlight(); } }, {passive:true});
  window.addEventListener('resize', () => { if (active) { drawPersistentStrikes(); spotlight(); } });

  window.EDMUND_2015_B2_STAGE4_DEBUG = Object.freeze({
    version:data.version, diagnostics, steps, unitSteps,
    sourceSequence:[...new Set(unitSteps.map(step => step.sourceId))],
    activate, deactivate, getState:() => ({...state, active, index:current().index, total:steps.length}),
    getMotionState:() => ({inkSegments:inkLayer.childElementCount, persistentStrikeSegments:strikeLayer.childElementCount, drawingRoute:routeArrow.classList.contains('is-drawing'), entering:$$('.is-stage4-entering').length, reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}),
    go:index => go(index), select:id => { const step = stepById.get(id); if (step) go(step.index); },
    reset:() => { state = blankState(); if (active) render(true); persist('Stage 4 已重設。'); }
  });

  const params = new URLSearchParams(location.search);
  const direct = params.get('curation') === '1' && params.get('stage') === 'data';
  if (direct || (shell.getState().activeStage === 'data' && shell.getState().open)) activate({restore:false});
})();
