void (async () => {
  'use strict';

  await (window.__EDMUND_2013_STATE_READY__ || Promise.resolve());

  const lesson = window.EDMUND_2013_B2_STAGE5;
  const base = window.__EDMUND_2013_SUPER_CURATION__;
  if (!lesson || !base || document.body.dataset.reader !== '2013-b2') return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const safeKey = value => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const addUnique = (list, value) => { if (!list.includes(value)) list.push(value); };
  const STORAGE_KEY = lesson.storageKey;
  const MAX_STATE_BYTES = 4_500_000;

  // A pre-v2 Stage 5 bundle injected an unapproved writing workspace into the
  // Question–Answer Book. Remove that obsolete markup on load and BFCache
  // restoration so an older tab can never expose those controls beside v2.
  function removeRejectedLegacyWorkspace() {
    $$('.p5-writing-workspace, #p5-early-warning').forEach(node => node.remove());
  }
  removeRejectedLegacyWorkspace();
  window.addEventListener('pageshow', removeRejectedLegacyWorkspace);

  const dataById = new Map(base.dataSteps.map(item => [item.id, item]));
  const cueById = new Map(base.podcastCues.map(item => [item.id, item]));
  const instructionById = new Map(base.steps.map(item => [item.id, item]));
  const sourceAudit = [];

  function resolveSource(ref) {
    if (ref.kind === 'data') {
      const item = dataById.get(ref.stepId);
      if (!item) sourceAudit.push({refId:ref.id, reason:'missing-stage4-step'});
      return item ? {...ref, page:item.page, exactPhrase:item.sourcePhrase, sourceId:item.sourceId,
        sourceTitle:lesson.sourceTitles[item.sourceId] || `Data File p.${item.page}`,
        evidenceType:item.type, decision:item.decision, target:item.focusTarget || item.target,
        reached:base.getState().evidenceBankIds.includes(item.id)} : {...ref, reached:false};
    }
    if (ref.kind === 'podcast') {
      const cue = cueById.get(ref.cueId);
      if (!cue) sourceAudit.push({refId:ref.id, reason:'missing-stage3-cue'});
      return cue ? {...ref, page:3, exactPhrase:cue.quote,
        sourceTitle:'Travel Report podcast · Data File p.3 notes', evidenceType:cue.finalDecision || cue.decision,
        decision:cue.finalDecision, reached:base.getState().heardCueIds.includes(cue.id)} : {...ref, reached:false};
    }
    const item = instructionById.get(ref.stepId);
    if (!item) sourceAudit.push({refId:ref.id, reason:'missing-stage1-step'});
    return item ? {...ref, page:item.sourcePage, exactPhrase:item.sourcePhrase,
      sourceTitle:item.sourcePage === 4 ? 'Email from Casey Wong to Marty Poon' : '2013 B2 Situation',
      evidenceType:'任務合約', decision:'身份／格式依據', target:item.target,
      reached:base.getState().completed.includes(item.id)} : {...ref, reached:false};
  }

  const steps = [];
  const taskStart = new Map();
  const modelStepByUnitId = new Map();
  const resolvedSourcesByUnit = new Map();
  for (const task of 'ABC') {
    const brief = lesson.taskBriefs[task];
    const intro = {
      id:`2013-writing-${task.toLowerCase()}-full-essay`, task, kind:'essay-intro',
      title:`Task ${task} · 先讀完整${brief.genre === 'Professional email' ? '電郵' : '文章'}`,
      quote:lesson.models[task].title,
      explanation:'完整參考範文會一直保留在中央。之後每一步只新增當前單位的內容重點、句式功能或來源路線，不會把全文拆成逐句頁面。'
    };
    taskStart.set(task, intro.id);
    steps.push(intro);
    for (const unit of lesson.units.filter(item => item.task === task)) {
      const sources = unit.sources.map(resolveSource);
      resolvedSourcesByUnit.set(unit.id, sources);
      const modelStep = {...unit, kind:'model', title:`Task ${task} · ${unit.kind === 'heading' ? '文類格式' : '句子功能'}`, quote:unit.text, sources};
      steps.push(modelStep);
      modelStepByUnitId.set(unit.id, modelStep);
      sources.forEach((source, sourceIndex) => {
        const suffix = safeKey(source.contentId || source.id);
        steps.push({id:`${unit.id}-source-${suffix}`, kind:'source', task, unitId:unit.id, sourceIndex, source,
          title:`Task ${task} · 來源路線 ${sourceIndex + 1}/${sources.length}`, quote:source.exactPhrase || source.label, unit});
        steps.push({id:`${unit.id}-return-${suffix}`, kind:'return', task, unitId:unit.id, sourceIndex, source,
          title:`Task ${task} · 返回完整範文`, quote:unit.text, unit});
      });
    }
    steps.push({id:`2013-writing-${task.toLowerCase()}-essay-complete`, task, kind:'task-complete',
      title:`Task ${task} · 完整範文已讀完`, quote:lesson.models[task].title,
      explanation:`Task ${task} 的全部單位與來源路線已到達；切換到其他任務後，本任務的位置與已揭示標記仍會保留。`});
  }
  steps.push({...lesson.finalStep});
  steps.forEach((step, index) => { step.index = index; step.total = steps.length; });
  const stepById = new Map(steps.map(step => [step.id, step]));
  if (stepById.size !== steps.length) throw new Error('2013 Stage 5 contains duplicate stable step IDs.');
  const knownIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];

  const contentLedger = Object.freeze(lesson.units.flatMap(unit => resolvedSourcesByUnit.get(unit.id).map(source => Object.freeze({
    contentId:source.contentId, task:unit.task, contentPurpose:unit.guide.communicativePurpose,
    sourceEvidenceId:source.kind === 'data' ? source.stepId : (source.kind === 'podcast' ? source.cueId : source.stepId),
    sourceTitle:source.sourceTitle, sourcePage:source.page, exactSourcePhrase:source.exactPhrase,
    listeningCue:source.kind === 'podcast' ? source.cueId : null, confirmed:source.confirmed !== false,
    replacesEarlier:source.replacesEarlier === true, mustParaphrase:source.mustParaphrase !== false,
    mandatory:source.mandatory !== false, suggestedLocation:unit.guide.position, modelUnitId:unit.id,
    modelText:unit.text, overstatementRisk:source.risk, copyWarning:source.copyWarning,
    stage4OriginStep:source.kind === 'data' ? source.stepId : null,
    routeStepId:`${unit.id}-source-${safeKey(source.contentId || source.id)}`
  }))));

  function blankState() {
    return {
      schema:lesson.storageSchema, version:lesson.version, sequenceVersion:lesson.sequenceVersion,
      writingCurrentStepId:steps[0].id, writingCurrentTask:'A', writingCompletedIds:[], writingVisitedIds:[],
      writingBookmarks:[], writingHelpOpenIds:[], writingSpotlight:true,
      writingChinese:$('#toggle-zh')?.checked !== false, writingStageComplete:false,
      writingTaskPositions:Object.fromEntries([...taskStart].map(([task,id]) => [task,id])),
      writingSourceOrigin:null, writingEvidenceFilter:'A', writingSourcePreviewGeometry:null,
      storageError:false, updated:Date.now()
    };
  }
  function readWrapper() {
    const read = storage => {
      try {
        const wrapper = JSON.parse(storage.getItem(STORAGE_KEY) || 'null');
        return wrapper?.slots && typeof wrapper.slots === 'object' ? wrapper : null;
      } catch { return null; }
    };
    const local = read(localStorage), session = read(sessionStorage);
    const updated = wrapper => Math.max(0, ...Object.values(wrapper?.slots || {}).map(slot => Math.max(Number(slot?.updated) || 0, Number(slot?.writingState?.updated) || 0)));
    return updated(session) > updated(local) ? session : (local || session);
  }
  function storedWritingState() {
    const wrapper = readWrapper();
    const slot = /^[1-3]$/.test(wrapper?.activeSlot) ? wrapper.activeSlot : '1';
    return wrapper?.slots?.[slot]?.writingState || base.getState()?.writingState || null;
  }
  function restore(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    next.writingCurrentStepId = stepById.has(raw.writingCurrentStepId) ? raw.writingCurrentStepId : steps[0].id;
    next.writingCompletedIds = knownIds(raw.writingCompletedIds);
    next.writingVisitedIds = knownIds(raw.writingVisitedIds);
    next.writingBookmarks = knownIds(raw.writingBookmarks);
    next.writingHelpOpenIds = knownIds(raw.writingHelpOpenIds);
    next.writingSpotlight = raw.writingSpotlight !== false;
    next.writingChinese = raw.writingChinese !== false;
    for (const task of 'ABC') {
      const saved = raw.writingTaskPositions?.[task];
      next.writingTaskPositions[task] = stepById.get(saved)?.task === task ? saved : taskStart.get(task);
    }
    const active = stepById.get(next.writingCurrentStepId);
    next.writingCurrentTask = active?.task || ('ABC'.includes(raw.writingCurrentTask) ? raw.writingCurrentTask : 'A');
    next.writingEvidenceFilter = 'ABC'.includes(raw.writingEvidenceFilter) ? raw.writingEvidenceFilter : next.writingCurrentTask;
    if (raw.writingSourceOrigin && stepById.has(raw.writingSourceOrigin.stepId)) {
      next.writingSourceOrigin = {stepId:raw.writingSourceOrigin.stepId, task:raw.writingSourceOrigin.task,
        modelUnitId:raw.writingSourceOrigin.modelUnitId || null, scrollY:Number(raw.writingSourceOrigin.scrollY) || 0};
    }
    if (raw.writingSourcePreviewGeometry && ['left','top','width','height'].every(key => Number.isFinite(raw.writingSourcePreviewGeometry[key]))) {
      next.writingSourcePreviewGeometry = {...raw.writingSourcePreviewGeometry};
    }
    next.writingStageComplete = raw.writingStageComplete === true && steps.every(step => next.writingCompletedIds.includes(step.id));
    next.updated = Number(raw.updated) || Date.now();
    return next;
  }

  let state = restore(storedWritingState());
  let open = false;
  let rendering = false;
  let persistTimer = 0;
  function stateSlice() { return JSON.parse(JSON.stringify({...state, updated:Date.now()})); }
  function persist(message = 'Stage 5 進度已自動儲存在此瀏覽器') {
    clearTimeout(persistTimer);
    const snapshot = stateSlice();
    try {
      const wrapper = readWrapper() || {version:base.version, activeSlot:'1', slots:{}};
      const slot = /^[1-3]$/.test(wrapper.activeSlot) ? wrapper.activeSlot : '1';
      wrapper.version = base.version;
      wrapper.activeSlot = slot;
      wrapper.slots[slot] = {...(wrapper.slots[slot] || base.getState()), writingState:snapshot};
      const payload = JSON.stringify(wrapper);
      if (new Blob([payload]).size > MAX_STATE_BYTES) throw new Error('儲存空間接近上限');
      let sessionFallback = false;
      try {
        localStorage.setItem(STORAGE_KEY, payload);
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        sessionStorage.setItem(STORAGE_KEY, payload);
        sessionFallback = true;
        base.writeDurableWrapper(wrapper).then(() => {
          if ($('#p5-save-status')) $('#p5-save-status').textContent = '本機配額已滿；進度已永久保存在瀏覽器資料庫';
        }).catch(() => {});
      }
      state.storageError = false;
      window.dispatchEvent(new CustomEvent('edmund:2013-stage5-state', {detail:snapshot}));
      if ($('#p5-save-status')) $('#p5-save-status').textContent = sessionFallback ? '本機配額已滿；進度已保留在目前瀏覽器工作階段' : message;
      return true;
    } catch (error) {
      state.storageError = true;
      if ($('#p5-save-status')) $('#p5-save-status').textContent = `未能儲存：${error.message}`;
      return false;
    }
  }
  const schedulePersist = () => { clearTimeout(persistTimer); persistTimer = setTimeout(() => persist(), 250); };

  function markPhrase(root, phrase, className) {
    const canonical = value => String(value).replace(/[’‘]/g, "'").toLocaleLowerCase();
    const at = canonical(root.textContent).indexOf(canonical(phrase));
    if (at < 0) return false;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node, offset = 0;
    while ((node = walker.nextNode())) {
      nodes.push({node, start:offset, end:offset + node.length});
      offset += node.length;
    }
    const first = nodes.find(item => item.end > at);
    const last = nodes.find(item => item.end >= at + phrase.length);
    if (!first || !last) return false;
    const range = document.createRange();
    range.setStart(first.node, at - first.start);
    range.setEnd(last.node, at + phrase.length - last.start);
    const mark = el('mark', className);
    mark.dataset.highlightPhrase = phrase;
    mark.append(range.extractContents());
    range.insertNode(mark);
    return true;
  }

  const modelUnits = new Map();
  const models = new Map();
  function buildModelUnit(unit) {
    const node = el('span', `p5-model-unit p5-model-unit-${unit.task}`, unit.text);
    node.dataset.unitId = unit.id;
    modelUnits.set(unit.id, node);
    for (const phrase of unit.keywords) markPhrase(node, phrase, `p5-model-keyword p5-model-keyword-${unit.task}`);
    for (const phrase of unit.structurePhrases) markPhrase(node, phrase, 'p5-model-structure');
    return node;
  }
  function buildModel(task) {
    const brief = lesson.taskBriefs[task];
    const model = el('article', `p5-model p5-model-${task}`);
    model.dataset.task = task;
    model.setAttribute('aria-label', `Task ${task} full teacher-authored reference essay`);
    const header = el('header');
    header.innerHTML = `<span>參考範文 · 教師編寫 · 非官方 HKEAA 答案 · ${lesson.models[task].verifiedWordCount} WORDS</span><h3>Task ${task} · ${escapeHTML(brief.genre)}</h3><p>${escapeHTML(brief.writer)} → ${escapeHTML(brief.reader)} · ${escapeHTML(brief.wordGuide)}</p>`;
    model.append(header);
    let paragraph = null;
    let lastParagraph = -1;
    for (const unit of lesson.units.filter(item => item.task === task)) {
      if (unit.kind === 'heading') {
        paragraph = null;
        lastParagraph = -1;
        const heading = el('h4', 'p5-model-heading');
        heading.append(buildModelUnit(unit));
        model.append(heading);
        continue;
      }
      if (!paragraph || lastParagraph !== unit.paragraph) {
        paragraph = el('p');
        model.append(paragraph);
        lastParagraph = unit.paragraph;
      } else paragraph.append(document.createTextNode(' '));
      paragraph.append(buildModelUnit(unit));
    }
    models.set(task, model);
    return model;
  }

  const reader = $('#reader');
  const modelReader = el('section', 'p5-model-reader');
  modelReader.hidden = true;
  modelReader.setAttribute('aria-label', '2013 Stage 5 complete reference essays');
  for (const task of 'ABC') modelReader.append(buildModel(task));
  reader.insertBefore(modelReader, reader.firstChild);

  const stage = el('nav', 'curation-stage p5-curation-stage');
  stage.hidden = true;
  stage.setAttribute('aria-label', '2013 Super Curation 五階段進度');
  stage.innerHTML = `<div class="curation-stage-line"></div><div class="curation-stage-fill" style="width:80%"></div><div class="curation-stage-items">${[['instructions','任務指示'],['categorization','資料分類'],['podcast','聆聽錄音'],['data-file','逐句取證'],['writing','三篇寫作']].map(([id,label],index)=>`<button type="button" class="curation-stage-item${index===4?' active':''}" data-p5-stage-id="${id}"${index===4?' aria-current="step"':''}><span class="curation-stage-dot">${index+1}</span><span class="curation-stage-label">${label}</span><small class="curation-stage-count"></small></button>`).join('')}</div>`;

  const dock = el('aside', 'curation-dock p5-curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2013 Super Curation 三篇寫作教學卡');
  dock.innerHTML = `<div class="curation-dock-top"><div><div class="curation-kicker">SUPER CURATION · 2013 B2</div><small>PART 5 · THREE WRITING TASKS</small></div><button type="button" id="p5-close" aria-label="離開 Stage 5">×</button></div>
    <div class="curation-actions p5-actions-top"><button type="button" id="p5-prev">← 上一步</button><button type="button" id="p5-help" aria-expanded="false">需要更多協助</button><button type="button" class="primary" id="p5-next">下一步 →</button></div>
    <div class="curation-header"><strong>Stage 5 · 完整範文導讀</strong><button type="button" id="p5-bookmark" class="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至步驟<select id="p5-step-jump" aria-label="跳至任何 Stage 5 步驟"></select></label><label>書籤<select id="p5-bookmark-jump" aria-label="跳至 Stage 5 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-local-progress"><span id="p5-step-count"></span><span id="p5-completion-count"></span><progress id="p5-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 5 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="p5-spotlight"> 聚光燈</label><label><input type="checkbox" id="p5-chinese"> 中文對照</label><span>Stage 5 / 5</span></div>
    <div class="curation-legend"><span class="curation-chip curation-chip-A">A</span><span class="curation-chip curation-chip-B">B</span><span class="curation-chip curation-chip-C">C</span><span class="p5-legend-structure">句式功能</span><span class="p5-legend-used">來源已用</span></div>
    <div class="p5-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-content p5-content"><p id="p5-source" class="curation-source"></p><h2 id="p5-title" class="curation-title"></h2><span id="p5-badge" class="curation-badge"></span><blockquote id="p5-quote" class="curation-quote" lang="en"></blockquote><div id="p5-explanation" class="curation-explanation"></div><div id="p5-support" class="p5-support" hidden></div></div>
    <div class="curation-save"><small id="p5-save-status" role="status">尚未儲存</small></div>`;

  const bank = el('aside', 'p5-writing-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label', 'Stage 5 三項寫作來源庫');
  bank.innerHTML = '<header><h2>來源與內容點</h2><p>只列 Stages 1–4 已到達的可用內容。紅線表示參考範文已使用；不是淘汰。</p><div class="p5-bank-filters" role="group" aria-label="來源篩選"><button type="button" data-filter="A">Task A</button><button type="button" data-filter="B">Task B</button><button type="button" data-filter="C">Task C</button></div></header><ol id="p5-bank-list"></ol><footer>按內容點可重開原頁；不會改變目前教學步驟。</footer>';

  const preview = el('aside', 'p5-source-preview');
  preview.hidden = true;
  preview.setAttribute('role', 'dialog');
  preview.setAttribute('aria-modal', 'false');
  preview.setAttribute('aria-label', '原頁取證視窗');
  preview.innerHTML = '<header><div><strong>原頁取證</strong><small>拖曳移動 · 四角調整 · 藍線：範文已取用</small></div><button type="button" aria-label="關閉原頁取證視窗">×</button></header><div class="p5-source-preview-body"></div>';
  for (const corner of ['nw','ne','sw','se']) {
    const handle = el('span', `p5-resize-handle p5-resize-${corner}`);
    handle.dataset.resize = corner;
    preview.append(handle);
  }
  const masks = Array.from({length:4}, () => {
    const node = el('div', 'curation-mask p5-curation-mask');
    node.hidden = true;
    return node;
  });
  document.body.append(stage, dock, bank, preview, ...masks);

  for (const task of 'ABC') {
    const group = document.createElement('optgroup');
    group.label = `Task ${task} · ${lesson.taskBriefs[task].genre}`;
    for (const step of steps.filter(item => item.task === task)) group.append(new Option(`${step.index + 1}. ${step.title}`, step.id));
    $('#p5-step-jump').append(group);
  }
  $('#p5-step-jump').append(new Option(`${steps.length}. ${lesson.finalStep.title}`, lesson.finalStep.id));

  const current = () => stepById.get(state.writingCurrentStepId) || steps[0];
  const completedCount = () => new Set(state.writingCompletedIds).size;
  const currentUnit = () => {
    const step = current();
    return step.unit || lesson.units.find(unit => unit.id === (step.unitId || step.id));
  };
  const taskBoundary = task => stepById.get(state.writingTaskPositions[task])?.index ?? stepById.get(taskStart.get(task)).index;
  function usedSourceIds(task) {
    const boundary = taskBoundary(task);
    return new Set(steps.filter(step => step.task === task && step.kind === 'source' && step.index <= boundary).map(step => step.source.id));
  }
  const sourcesToUnits = new Map();
  for (const unit of lesson.units) {
    for (const source of resolvedSourcesByUnit.get(unit.id)) {
      if (!sourcesToUnits.has(source.id)) sourcesToUnits.set(source.id, []);
      sourcesToUnits.get(source.id).push(unit.id);
    }
  }
  function bankInventory(task) {
    const baseState = base.getState();
    const items = [];
    for (const item of base.dataSteps) {
      if (!item.bank || item.task !== task || !baseState.evidenceBankIds.includes(item.id)) continue;
      const sourceId = `data:${item.id}`;
      items.push({id:sourceId, kind:'data', stepId:item.id, task, label:item.excerpt || item.sourcePhrase,
        page:item.page, sourceTitle:lesson.sourceTitles[item.sourceId] || `Data File p.${item.page}`,
        decision:item.decision, mapped:sourcesToUnits.has(sourceId)});
    }
    for (const cue of base.podcastCues) {
      if (cue.task !== task || cue.rejected || !baseState.heardCueIds.includes(cue.id)) continue;
      const sourceId = `podcast:${cue.id}`;
      items.push({id:sourceId, kind:'podcast', cueId:cue.id, task, label:cue.writes?.join(' · ') || cue.quote,
        page:3, sourceTitle:'Travel Report podcast', decision:cue.finalDecision, mapped:sourcesToUnits.has(sourceId)});
    }
    return items;
  }
  function renderBank() {
    const task = state.writingEvidenceFilter;
    const activeUnit = currentUnit();
    const currentSources = new Set(activeUnit?.task === task ? (resolvedSourcesByUnit.get(activeUnit.id) || []).map(source => source.id) : []);
    const used = usedSourceIds(task);
    const list = $('#p5-bank-list');
    list.replaceChildren();
    for (const item of bankInventory(task)) {
      const li = el('li', `task-${task}`);
      li.dataset.sourceId = item.id;
      const button = el('button', 'p5-bank-revisit');
      button.type = 'button';
      button.setAttribute('aria-label', `重開來源：${item.label}`);
      const status = currentSources.has(item.id) ? '目前單位使用' : used.has(item.id) ? '範文已使用' : item.mapped ? '已發現；未揭示稍後用法' : '已發現；本範文未使用';
      button.innerHTML = `<span class="p5-bank-copy">${escapeHTML(item.label)}</span><small>${escapeHTML(item.sourceTitle)} · p.${item.page}</small><em>${escapeHTML(status)} · ${escapeHTML(item.decision || '已確認')}</em>`;
      button.addEventListener('click', () => showPreview(resolveSource(item), true));
      li.append(button);
      li.classList.toggle('is-used', used.has(item.id));
      li.classList.toggle('is-current-use', currentSources.has(item.id));
      list.append(li);
    }
    if (!list.children.length) list.append(el('li', 'p5-bank-empty', '此任務尚沒有已到達的可用來源。可自由返回 Stages 1–4。'));
    $$('.p5-bank-filters button', bank).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === task)));
  }

  function syncEarlierProgress() {
    const s = base.getState();
    const rows = [
      {done:s.stageComplete, count:`${s.completed.length}/${base.steps.length}`},
      {done:s.categoryStageComplete, count:`${s.categoryCompleted.length}/${base.categories.length}`},
      {done:s.podcastStageComplete, count:`${s.podcastCompleted.length}/${base.podcastSteps.length}`},
      {done:s.dataStageComplete, count:`${s.dataCompleted.length}/${base.dataSteps.length}`}
    ];
    $$('.curation-stage-item', stage).slice(0, 4).forEach((button, index) => {
      button.classList.toggle('done', rows[index].done);
      $('.curation-stage-dot', button).textContent = rows[index].done ? '✓' : String(index + 1);
      $('.curation-stage-count', button).textContent = rows[index].count;
    });
    const writing = $('[data-p5-stage-id="writing"]', stage);
    writing.classList.toggle('done', state.writingStageComplete);
    $('.curation-stage-dot', writing).textContent = state.writingStageComplete ? '✓' : '5';
    $('.curation-stage-count', writing).textContent = state.writingStageComplete ? '完成' : `${completedCount()}/${steps.length}`;
  }
  function syncModels() {
    const step = current();
    const activeTask = step.task || state.writingCurrentTask || 'C';
    modelReader.hidden = false;
    for (const task of 'ABC') {
      const model = models.get(task);
      model.hidden = task !== activeTask;
      model.classList.toggle('is-active', task === activeTask);
      const boundary = taskBoundary(task);
      for (const unit of lesson.units.filter(item => item.task === task)) {
        const node = modelUnits.get(unit.id);
        const unitStep = modelStepByUnitId.get(unit.id);
        const reached = Boolean(unitStep && unitStep.index <= boundary);
        node.hidden = false;
        node.classList.toggle('is-curated', reached);
        node.classList.toggle('is-current', task === activeTask && (step.unitId === unit.id || step.id === unit.id));
      }
    }
  }

  function previewContent(ref) {
    const body = $('.p5-source-preview-body', preview);
    body.replaceChildren();
    const transform = el('section', 'p5-transform-card');
    transform.innerHTML = `<strong>來源 → 範文轉化</strong><p>${escapeHTML(ref.exactPhrase || ref.label || '')}</p><p>${escapeHTML(currentUnit()?.guide?.paraphrase || '核對來源後，以符合任務與文類的方式轉述。')}</p><small>${escapeHTML(ref.evidenceType || '已確認證據')} · ${escapeHTML(ref.decision || '')}</small>`;
    body.append(transform);
    if (ref.kind === 'podcast') {
      const cue = cueById.get(ref.cueId);
      const article = el('article', 'p5-podcast-source');
      article.innerHTML = `<span>TRAVEL REPORT · ${escapeHTML(cue?.title || '錄音停點')}</span><h3>${escapeHTML(ref.label)}</h3><blockquote lang="en"><span class="p5-original-used">${escapeHTML(cue?.quote || ref.exactPhrase || '')}</span></blockquote><p lang="zh-Hant"><strong>錄音筆記：</strong> ${escapeHTML(cue?.writes?.join(' · ') || '')}</p>`;
      body.append(article);
      $('header strong', preview).textContent = `Podcast · ${cue?.sourceStart?.toFixed(2) || ''}–${cue?.sourceEnd?.toFixed(2) || ''}s`;
      return;
    }
    const sourceItem = ref.kind === 'data' ? dataById.get(ref.stepId) : instructionById.get(ref.stepId);
    const target = sourceItem?.focusTarget || sourceItem?.target;
    const page = target?.closest('.paper-page');
    if (!page) {
      body.append(el('p', '', `未能建立來源預覽：${ref.label}`));
      return;
    }
    const clone = page.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('hidden');
    clone.querySelectorAll('[hidden]').forEach(node => node.removeAttribute('hidden'));
    clone.classList.add('p5-preview-page');
    let copied = null;
    if (sourceItem.focusSelector) copied = clone.querySelector(sourceItem.focusSelector.replace(/^#page-\d+\s+/, ''));
    if (!copied) copied = clone.querySelector(`[data-step-id="${CSS.escape(sourceItem.id)}"]`);
    if (!copied && target.id) copied = clone.querySelector(`#${CSS.escape(target.id)}`);
    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    clone.querySelectorAll('textarea,input,button').forEach(node => node.setAttribute('disabled', ''));
    copied?.classList.add('p5-preview-current', 'p5-original-used');
    body.append(clone);
    $('header strong', preview).textContent = `${ref.sourceTitle} · p.${ref.page}`;
    requestAnimationFrame(() => copied?.scrollIntoView({block:'center'}));
  }
  function showPreview(rawRef, bankRevisit = false) {
    const ref = rawRef.exactPhrase ? rawRef : resolveSource(rawRef);
    state.writingSourceOrigin = {stepId:current().id, task:current().task, modelUnitId:currentUnit()?.id || null, scrollY:window.scrollY};
    preview.dataset.sourceId = ref.id;
    preview.dataset.bankRevisit = String(bankRevisit);
    previewContent(ref);
    preview.hidden = false;
    clampPreview();
    requestAnimationFrame(spotlight);
    persist('來源路線已保存；關閉後返回完整範文。');
  }
  function hidePreview(restoreScroll = false) {
    preview.hidden = true;
    preview.dataset.sourceId = '';
    preview.dataset.bankRevisit = 'false';
    $('.p5-source-preview-body', preview).replaceChildren();
    if (restoreScroll && state.writingSourceOrigin) window.scrollTo({top:state.writingSourceOrigin.scrollY, behavior:'auto'});
    requestAnimationFrame(spotlight);
  }
  function clampPreview() {
    if (preview.hidden) return;
    const rect = preview.getBoundingClientRect();
    const width = Math.min(rect.width, innerWidth - 16);
    const height = Math.min(rect.height, innerHeight - 16);
    Object.assign(preview.style, {left:`${Math.max(8, Math.min(rect.left, innerWidth - width - 8))}px`, top:`${Math.max(8, Math.min(rect.top, innerHeight - height - 8))}px`, width:`${width}px`, height:`${height}px`, right:'auto'});
  }
  let previewPointer = null;
  preview.addEventListener('pointerdown', event => {
    const handle = event.target.closest('[data-resize]');
    const head = event.target.closest('header');
    if ((!handle && !head) || event.target.closest('button')) return;
    event.preventDefault();
    const rect = preview.getBoundingClientRect();
    previewPointer = {id:event.pointerId, mode:handle ? handle.dataset.resize : 'move', x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, width:rect.width, height:rect.height};
    preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener('pointermove', event => {
    if (!previewPointer || previewPointer.id !== event.pointerId) return;
    const dx = event.clientX - previewPointer.x;
    const dy = event.clientY - previewPointer.y;
    let {left, top, width, height} = previewPointer;
    if (previewPointer.mode === 'move') { left += dx; top += dy; }
    else {
      if (previewPointer.mode.includes('e')) width += dx;
      if (previewPointer.mode.includes('s')) height += dy;
      if (previewPointer.mode.includes('w')) { left += dx; width -= dx; }
      if (previewPointer.mode.includes('n')) { top += dy; height -= dy; }
    }
    width = Math.max(360, Math.min(width, innerWidth - 16));
    height = Math.max(260, Math.min(height, innerHeight - 16));
    left = Math.max(8, Math.min(left, innerWidth - width - 8));
    top = Math.max(8, Math.min(top, innerHeight - height - 8));
    Object.assign(preview.style, {left:`${left}px`, top:`${top}px`, width:`${width}px`, height:`${height}px`, right:'auto'});
  });
  preview.addEventListener('pointerup', event => {
    if (previewPointer?.id !== event.pointerId) return;
    const rect = preview.getBoundingClientRect();
    state.writingSourcePreviewGeometry = {left:rect.left, top:rect.top, width:rect.width, height:rect.height};
    previewPointer = null;
    persist();
  });
  $('header button', preview).addEventListener('click', () => hidePreview(true));
  if (state.writingSourcePreviewGeometry) Object.assign(preview.style, Object.fromEntries(Object.entries(state.writingSourcePreviewGeometry).map(([key,value]) => [key, `${value}px`])));

  function hideSpotlight() { masks.forEach(mask => { mask.hidden = true; }); }
  function activeTarget(step = current()) {
    if (step.kind === 'source') return preview;
    if (step.kind === 'model' || step.kind === 'return') return modelUnits.get(step.unitId || step.id);
    if (step.kind === 'essay-intro' || step.kind === 'task-complete') return models.get(step.task);
    return modelReader;
  }
  function spotlight() {
    const target = activeTarget();
    if (!open || !state.writingSpotlight || !target?.isConnected) return hideSpotlight();
    const rect = target.getBoundingClientRect();
    const pad = 10;
    const left = Math.max(0, rect.left - pad), top = Math.max(0, rect.top - pad);
    const right = Math.min(innerWidth, rect.right + pad), bottom = Math.min(innerHeight, rect.bottom + pad);
    const geometry = [[0,0,innerWidth,top],[0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom]];
    masks.forEach((mask,index) => {
      const [x,y,width,height] = geometry[index];
      Object.assign(mask.style, {left:`${x}px`, top:`${y}px`, width:`${Math.max(0,width)}px`, height:`${Math.max(0,height)}px`});
      mask.hidden = width <= 0 || height <= 0;
    });
  }
  function focusCurrent(step = current()) {
    if (step.kind === 'source') { showPreview(step.source); return; }
    if (step.kind === 'return') hidePreview(true);
    const target = activeTarget(step);
    if (!target?.isConnected) return;
    const rect = target.getBoundingClientRect();
    const top = stage.getBoundingClientRect().bottom + 12;
    if (rect.top < top || rect.bottom > innerHeight - 24) target.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    requestAnimationFrame(() => requestAnimationFrame(spotlight));
  }

  function appendCoreGuide(root, unit) {
    root.append(
      el('p', 'p5-process-note', unit.guide.communicativePurpose),
      el('p', 'p5-structure-note', `可重用句式：${unit.guide.languageFeature}`)
    );
  }
  function appendHelp(root, unit) {
    const grid = el('div', 'p5-help-grid');
    const rows = [
      ['任務與語境', unit.guide.taskRelationship],
      ['位置與讀者效果', `${unit.guide.position}；${unit.analysis.contextEffect}`],
      ['來源筆記', unit.analysis.originalNote],
      ['轉述方法', unit.guide.paraphrase],
      ['遷移方法', unit.analysis.transfer],
      ['準確界線', unit.analysis.limits]
    ];
    for (const [label,value] of rows) {
      const card = el('section', 'p5-help-card');
      card.append(el('strong', '', label), el('p', '', value));
      grid.append(card);
    }
    root.append(grid);
  }
  function render(focus = true) {
    if (!open || rendering) return;
    rendering = true;
    const step = current();
    addUnique(state.writingVisitedIds, step.id);
    if (step.task) {
      state.writingCurrentTask = step.task;
      state.writingEvidenceFilter = step.task;
      state.writingTaskPositions[step.task] = step.id;
    }
    syncEarlierProgress();
    syncModels();
    renderBank();
    if (step.kind !== 'source' && step.kind !== 'return' && preview.dataset.bankRevisit !== 'true') hidePreview();

    $('#p5-step-jump').value = step.id;
    const bookmarkSelect = $('#p5-bookmark-jump');
    bookmarkSelect.replaceChildren(new Option('選擇書籤', ''));
    for (const id of state.writingBookmarks) {
      const item = stepById.get(id);
      if (item) bookmarkSelect.append(new Option(`${item.index + 1}. ${item.title}`, id));
    }
    $('#p5-step-count').textContent = `${step.index + 1} / ${steps.length} 步`;
    $('#p5-completion-count').textContent = `${completedCount()} 已完成`;
    $('#p5-progress').value = completedCount();
    $('#p5-source').textContent = step.kind === 'source'
      ? (step.source.kind === 'podcast' ? 'Travel Report 錄音停點' : `${step.source.sourceTitle} · p.${step.source.page}`)
      : (step.task ? `Task ${step.task} · 完整參考範文 · ${lesson.models[step.task].verifiedWordCount} words` : 'Stage 5 · 最終步驟');
    $('#p5-title').textContent = step.title;
    $('#p5-quote').textContent = step.quote || step.mainInstruction || step.text || '';
    const badge = $('#p5-badge');
    badge.textContent = step.task ? `Task ${step.task} · ${step.kind === 'source' ? '來源路線' : step.kind === 'return' ? '返回範文' : '範文導讀'}` : 'Stage 5 complete';
    badge.className = `curation-badge${step.task ? ` task-${step.task}` : ''}`;

    const explanation = $('#p5-explanation');
    explanation.replaceChildren();
    const unit = currentUnit();
    if (step.kind === 'model') appendCoreGuide(explanation, step);
    else if (step.kind === 'source') explanation.append(
      el('p', 'p5-process-note', `精確來源：${step.source.exactPhrase}`),
      el('p', '', `轉化方式：${step.unit.guide.paraphrase}`),
      el('p', 'p5-structure-note', `來源判斷：${step.source.evidenceType || '已確認'} · ${step.source.decision || ''}`)
    );
    else if (step.kind === 'return') {
      explanation.append(el('p', 'p5-process-note', '已返回同一篇完整範文；剛才的來源使用狀態已保留。'));
      appendCoreGuide(explanation, step.unit);
    } else explanation.append(el('p', 'p5-process-note', step.explanation || step.additionalGuidance || '完整閱讀目前範文。'));

    const helpOpen = state.writingHelpOpenIds.includes(step.id);
    const support = $('#p5-support');
    support.replaceChildren();
    support.hidden = !helpOpen;
    $('#p5-help').setAttribute('aria-expanded', String(helpOpen));
    if (helpOpen) {
      support.append(el('strong', '', '需要更多協助'));
      if (unit) appendHelp(support, unit);
      else support.append(el('p', '', step.task ? `${lesson.taskBriefs[step.task].purpose} ${lesson.taskBriefs[step.task].tone}` : '三篇範文的教學與來源路線均已到達。'));
    }

    const bookmarked = state.writingBookmarks.includes(step.id);
    $('#p5-bookmark').textContent = bookmarked ? '★' : '☆';
    $('#p5-bookmark').setAttribute('aria-pressed', String(bookmarked));
    $('#p5-prev').disabled = false;
    $('#p5-next').disabled = step.index === steps.length - 1 && state.writingStageComplete;
    $('#p5-next').textContent = step.index === steps.length - 1
      ? (state.writingStageComplete ? 'Stage 5 已完成 ✓' : '完成 Stage 5 ✓')
      : (step.kind === 'source' ? '返回範文 →' : '下一步 →');
    $('#p5-spotlight').checked = state.writingSpotlight;
    $('#p5-chinese').checked = state.writingChinese;
    $$('.p5-task-jump button', dock).forEach(button => button.setAttribute('aria-current', button.dataset.task === state.writingCurrentTask ? 'true' : 'false'));

    rendering = false;
    persist();
    if (focus) focusCurrent(step); else spotlight();
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:5, stepId:step.id, index:step.index, completed:completedCount(), complete:state.writingStageComplete}}));
  }
  function setCurrent(index, focus = true) {
    const step = steps[Math.max(0, Math.min(steps.length - 1, index))];
    state.writingCurrentStepId = step.id;
    const url = new URL(location.href);
    url.searchParams.set('curation', '1');
    url.searchParams.set('stage', '5');
    url.searchParams.set('step', step.id);
    history.replaceState(history.state, '', url);
    render(focus);
  }
  function advance() {
    const step = current();
    addUnique(state.writingCompletedIds, step.id);
    if (step.index < steps.length - 1) { setCurrent(step.index + 1); return; }
    state.writingStageComplete = steps.every(item => state.writingCompletedIds.includes(item.id));
    render(false);
    persist(state.writingStageComplete ? 'Stage 5 已完成；Stages 1–4 狀態完整保留。' : 'Stage 5 尚有未完成步驟；可用步驟選單返回。');
  }

  function setOpen(value) {
    open = Boolean(value);
    stage.hidden = !open;
    dock.hidden = !open;
    bank.hidden = !open;
    modelReader.hidden = !open;
    document.body.classList.toggle('curation-active', open);
    document.body.classList.toggle('curation-stage5-active', open);
    if (open) {
      const native = $('#toggle-zh');
      if (native && native.checked !== state.writingChinese) {
        native.checked = state.writingChinese;
        native.dispatchEvent(new Event('change', {bubbles:true}));
      }
      render(true);
    } else {
      hideSpotlight();
      hidePreview();
      persist();
    }
  }
  function enter() {
    base.prepareStageEntry?.('writing');
    base.setOpen(false);
    const requested = new URLSearchParams(location.search).get('step');
    const direct = stepById.get(requested);
    if (direct) state.writingCurrentStepId = direct.id;
    const url = new URL(location.href);
    url.searchParams.set('curation', '1');
    url.searchParams.set('stage', '5');
    url.searchParams.set('step', state.writingCurrentStepId);
    history.replaceState(history.state, '', url);
    setOpen(true);
    persist('已進入 Stage 5；Stages 1–4 狀態完整保留。');
    return true;
  }
  function returnTo(stageId) {
    setOpen(false);
    const url = new URL(location.href);
    url.searchParams.set('curation', '1');
    url.searchParams.set('stage', String({instructions:1, categorization:2, podcast:3, 'data-file':4}[stageId]));
    url.searchParams.delete('step');
    history.replaceState(history.state, '', url);
    base.switchStage(stageId, {focus:false});
    base.setOpen(true);
  }

  $('#p5-close').addEventListener('click', () => setOpen(false));
  $('#p5-prev').addEventListener('click', () => current().index === 0 ? returnTo('data-file') : setCurrent(current().index - 1));
  $('#p5-next').addEventListener('click', advance);
  $('#p5-step-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) setCurrent(step.index); });
  $('#p5-bookmark-jump').addEventListener('change', event => { const step = stepById.get(event.target.value); if (step) setCurrent(step.index); event.target.value = ''; });
  $('#p5-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.writingBookmarks = state.writingBookmarks.includes(id) ? state.writingBookmarks.filter(value => value !== id) : [...state.writingBookmarks, id];
    render(false);
  });
  $('#p5-help').addEventListener('click', () => {
    const id = current().id;
    state.writingHelpOpenIds = state.writingHelpOpenIds.includes(id) ? state.writingHelpOpenIds.filter(value => value !== id) : [...state.writingHelpOpenIds, id];
    render(false);
  });
  $('#p5-spotlight').addEventListener('change', event => { state.writingSpotlight = event.target.checked; spotlight(); persist(); });
  $('#p5-chinese').addEventListener('change', event => {
    state.writingChinese = event.target.checked;
    const native = $('#toggle-zh');
    if (native) { native.checked = state.writingChinese; native.dispatchEvent(new Event('change', {bubbles:true})); }
    persist();
  });
  $$('.p5-task-jump button', dock).forEach(button => button.addEventListener('click', () => {
    const step = stepById.get(state.writingTaskPositions[button.dataset.task]) || stepById.get(taskStart.get(button.dataset.task));
    setCurrent(step.index);
  }));
  $$('.p5-bank-filters button', bank).forEach(button => button.addEventListener('click', () => {
    state.writingEvidenceFilter = button.dataset.filter;
    renderBank();
    schedulePersist();
  }));
  $$('.curation-stage-item', stage).slice(0, 4).forEach(button => button.addEventListener('click', () => returnTo(button.dataset.p5StageId)));
  document.addEventListener('keydown', event => {
    if (!open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); current().index === 0 ? returnTo('data-file') : setCurrent(current().index - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); advance(); }
    else if (event.key === 'Escape') { event.preventDefault(); preview.hidden ? setOpen(false) : hidePreview(true); }
  });
  window.addEventListener('scroll', spotlight, {passive:true});
  window.addEventListener('resize', () => { spotlight(); clampPreview(); });
  window.addEventListener('pagehide', () => { if (localStorage.getItem(STORAGE_KEY) !== null || sessionStorage.getItem(STORAGE_KEY) !== null) persist(); });

  window.__EDMUND_2013_STAGE5__ = Object.freeze({
    version:lesson.version, architecture:'2013-stage5-full-essay-stable-id-source-tracing',
    steps, taskBriefs:lesson.taskBriefs, contentLedger,
    modelUnits:lesson.units.map(unit => ({...unit, sources:resolvedSourcesByUnit.get(unit.id).map(source => ({...source, target:undefined}))})),
    sourceAudit,
    getState:() => ({...stateSlice(), position:current().index, stepId:current().id, total:steps.length}),
    enter, hide:() => setOpen(false), next:advance,
    prev:() => current().index === 0 ? returnTo('data-file') : setCurrent(current().index - 1),
    goById:id => { const step = stepById.get(id); if (step) setCurrent(step.index); },
    setSpotlight:value => { state.writingSpotlight = value !== false; render(false); },
    reset:() => { state = blankState(); render(true); }
  });
  document.documentElement.dataset.stage5SourceAudit = String(sourceAudit.length);
  document.documentElement.dataset.stage5SourceAuditDetails = JSON.stringify(sourceAudit);
  const query = new URLSearchParams(location.search);
  const requestedStage = query.get('stage');
  const requestedCuration = query.get('curation');
  if (['5','stage5','writing'].includes(String(requestedStage).toLowerCase()) || requestedCuration === '5' || (!requestedStage && storedWritingState()?.writingVisitedIds?.length)) enter();
})();
