(() => {
  'use strict';

  if (!document.querySelector('link[data-curation-stage="4-style"]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = 'super-curation.css?v=2012b2p5v19';
    style.dataset.curationStage = '4-style';
    document.head.append(style);
  }

  const lesson = window.EDMUND_2012_B2_STAGE4;
  const authoredAnalysis = window.EDMUND_2012_B2_STAGE4_ANALYSIS;
  const partOne = window.EDMUND_2012_B2_CURATION_DEBUG;
  const partTwo = window.EDMUND_2012_B2_CATEGORY_DEBUG;
  const partThree = window.EDMUND_2012_B2_PODCAST_DEBUG;
  if (!lesson?.units?.length || !lesson.finalStep || !authoredAnalysis?.records || !partOne || !partTwo || !partThree) return;

  const STORAGE_SCHEMA = 1;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const canonical = value => String(value).normalize('NFKC')
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-')
    .replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().toLocaleLowerCase();
  const taskName = task => ({A:'Task A · 問卷引言',B:'Task B · 身體語言建議頁',C:'Task C · 學校 newsletter'})[task] || '';
  const typeName = type => ({1:'類型 1 · Task A 可用內容',2:'類型 2 · Task B 可用內容',3:'類型 3 · Task C 可用內容',4:'類型 4 · 語義、語氣或關係',5:'類型 5 · 指示、更新或決定線索',6:'類型 6 · 噪音／不採用'})[type] || '';
  const authoredRefs = step => String(step?.analysisRef || '').split(',').map(value => value.trim()).filter(value => /^p[5-9]-\d{2}$/.test(value));
  const authoredRecords = step => authoredRefs(step).map(ref => authoredAnalysis.records[ref]).filter(Boolean);
  const trimMarkdownLine = line => line.replace(/\s{2}$/,'');
  const plainMarkdown = line => trimMarkdownLine(line).replace(/\*\*/g,'').trim();
  const bindSourceLine = (node,line) => {
    node.dataset.sourceLine=line;
    return node;
  };
  function renderAuthoredAnalysis(record) {
    const section=el('section','p4-authored-analysis');
    section.dataset.analysisRef=record.ref;
    section.dataset.rawBlock=record.rawBlock;
    section.setAttribute('aria-label',`分析：${record.title}`);
    const body=el('div','p4-authored-analysis-body');
    const points=el('div','p4-authored-analysis-points');
    let hasPoints=false;
    for (const sourceLine of record.rawBlock.split('\n')) {
      if (!sourceLine.trim()) continue;
      const heading=sourceLine.match(/^###\s+(.+)$/);
      if (heading) {
        body.append(bindSourceLine(el('h3','p4-authored-analysis-title',heading[1]),sourceLine));
        continue;
      }
      const bullet=sourceLine.match(/^-\s+\*\*(.+?)([:：])\*\*\s*(.*)$/);
      if (bullet) {
        if (!hasPoints) { body.append(points); hasPoints=true; }
        const item=bindSourceLine(el('article','p4-authored-analysis-point'),sourceLine);
        item.append(el('strong','p4-authored-analysis-point-label',`${bullet[1]}${bullet[2]}`),el('p','',trimMarkdownLine(bullet[3])));
        points.append(item);
        continue;
      }
      const field=sourceLine.match(/^\*\*(.+?)([:：])\*\*\s*(.*)$/);
      if (field) {
        const label=`${field[1]}${field[2]}`;
        if (field[1] === '分析') {
          body.append(bindSourceLine(el('h4','p4-authored-analysis-subtitle',label),sourceLine));
          continue;
        }
        const row=bindSourceLine(el('div','p4-authored-analysis-field'),sourceLine);
        const fieldKey=field[1].toLocaleLowerCase();
        if (fieldKey.includes('excerpt') || fieldKey.includes('observation')) row.classList.add('is-source');
        else if (field[1].includes('中文')) row.classList.add('is-translation');
        else if (field[1].includes('類型')) row.classList.add('is-type');
        else if (field[1].includes('作答決定')) row.classList.add('is-decision');
        row.append(el('strong','p4-authored-analysis-field-label',label),el('p','',trimMarkdownLine(field[3])));
        body.append(row);
        continue;
      }
      if (sourceLine.trim() === '---') {
        body.append(bindSourceLine(el('hr','p4-authored-analysis-divider'),sourceLine));
        continue;
      }
      body.append(bindSourceLine(el('p','p4-authored-analysis-extra',plainMarkdown(sourceLine)),sourceLine));
    }
    section.append(body);
    return section;
  }
  const analysisAudit = [];
  const reachedAnalysisRefs = new Set();
  if (authoredAnalysis.recordCount !== 107 || Object.keys(authoredAnalysis.records).length !== 107) {
    analysisAudit.push({reason:'record-count',declared:authoredAnalysis.recordCount,actual:Object.keys(authoredAnalysis.records).length});
  }
  for (const unit of lesson.units) {
    for (const ref of authoredRefs(unit)) {
      reachedAnalysisRefs.add(ref);
      if (!authoredAnalysis.records[ref]) analysisAudit.push({reason:'missing-analysis-record',stepId:unit.id,ref});
    }
  }
  for (const ref of Object.keys(authoredAnalysis.records)) {
    if (!reachedAnalysisRefs.has(ref)) analysisAudit.push({reason:'unmapped-analysis-record',ref});
  }
  if (analysisAudit.length) throw new Error(`2012 Stage 4 authored-analysis audit failed: ${JSON.stringify(analysisAudit)}`);

  function mappedText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const chars = [];
    let node;
    let pendingSpace = null;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('.translation')) continue;
      for (let offset = 0; offset < node.data.length; offset++) {
        let chunk = node.data[offset].normalize('NFKC')
          .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\u00a0/g, ' ');
        for (const character of chunk) {
          if (/\s/u.test(character)) {
            if (!pendingSpace && chars.length) pendingSpace = {node, offset};
            continue;
          }
          if (pendingSpace) {
            chars.push({character:' ', node:pendingSpace.node, offset:pendingSpace.offset});
            pendingSpace = null;
          }
          chars.push({character:character.toLocaleLowerCase(), node, offset});
        }
      }
    }
    while (chars.at(-1)?.character === ' ') chars.pop();
    return {text:chars.map(item => item.character).join(''), chars};
  }

  function locateRange(root, phrase) {
    const map = mappedText(root);
    const wanted = canonical(phrase);
    const matches = [];
    let from = 0;
    while (from <= map.text.length) {
      const index = map.text.indexOf(wanted, from);
      if (index < 0) break;
      matches.push(index);
      from = index + Math.max(1, wanted.length);
    }
    if (matches.length !== 1) return {range:null, matches:matches.length};
    const start = map.chars[matches[0]], end = map.chars[matches[0] + wanted.length - 1];
    if (!start || !end) return {range:null, matches:matches.length};
    const range = document.createRange();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset + 1);
    return {range, matches:1};
  }

  const targetAudit = [];
  const unitSteps = lesson.units.map(unit => ({...unit, kind:'source', targetMode:unit.target, target:null}));
  for (const step of unitSteps) {
    const root = $(step.selector);
    if (!root) {
      targetAudit.push({stepId:step.id,selector:step.selector,reason:'selector-missing'});
      continue;
    }
    if (step.targetMode === 'element') {
      const text = canonical(root.textContent || root.getAttribute('alt') || step.visualDescription || '');
      if (!step.visualDescription && !text.includes(canonical(step.exactPhrase))) {
        targetAudit.push({stepId:step.id,selector:step.selector,phrase:step.exactPhrase,reason:'element-phrase-missing'});
      }
      root.classList.add('p4-source-unit', `p4-type-${step.type}`);
      root.dataset.p4UnitId = step.id;
      step.target = root;
      continue;
    }
    const {range,matches} = locateRange(root, step.exactPhrase);
    if (!range) {
      targetAudit.push({stepId:step.id,selector:step.selector,phrase:step.exactPhrase,reason:matches > 1 ? 'ambiguous-phrase' : 'phrase-missing',matches});
      continue;
    }
    const mark = el('mark', `p4-source-mark p4-type-${step.type}`);
    mark.dataset.p4UnitId = step.id;
    mark.append(range.extractContents());
    range.insertNode(mark);
    step.target = mark;
  }
  const podcastReviewTargets = new Map();
  for (const review of lesson.podcastReviews || []) {
    const target = $(review.selector);
    if (!target || !canonical(target.textContent).includes(canonical(review.exactPhrase))) {
      targetAudit.push({stepId:review.id,selector:review.selector,phrase:review.exactPhrase,reason:target?'element-phrase-missing':'selector-missing'});
    }
    podcastReviewTargets.set(review.id,target || null);
  }
  if (targetAudit.length) console.error('2012 Stage 4 exact-target audit failed.', targetAudit);
  // Expose a non-transient diagnostic for browser automation and manual QA.
  // The data contains only stable IDs/reasons, never DOM references.
  document.documentElement.dataset.stage4TargetAudit = String(targetAudit.length);
  document.documentElement.dataset.stage4TargetAuditDetails = JSON.stringify(targetAudit);

  const sourceStepById = new Map(unitSteps.map(step => [step.id, step]));
  const orderedUnitSteps = lesson.taskSequenceGroups.flatMap(group => group.unitIds.map(id => {
    const step = sourceStepById.get(id);
    if (!step) throw new Error(`2012 Stage 4 task sequence references unknown source unit: ${id}`);
    step.teachingTask = group.sourceTeachingTasks?.[step.sourceId] || group.task;
    return step;
  }));
  if (orderedUnitSteps.length !== unitSteps.length || new Set(orderedUnitSteps).size !== unitSteps.length) {
    throw new Error('2012 Stage 4 task sequence must contain every source unit exactly once.');
  }
  const routesByAfter = new Map();
  for (const route of lesson.routes) {
    const list = routesByAfter.get(route.afterId) || [];
    list.push(route);
    routesByAfter.set(route.afterId, list);
  }
  const podcastReviewsByAfter = new Map();
  for (const review of lesson.podcastReviews || []) {
    const list = podcastReviewsByAfter.get(review.afterId) || [];
    list.push(review);
    podcastReviewsByAfter.set(review.afterId,list);
  }
  const steps = [];
  for (const sourceStep of orderedUnitSteps) {
    steps.push(sourceStep);
    for (const route of routesByAfter.get(sourceStep.id) || []) {
      const origin = sourceStepById.get(route.originId);
      const destination = sourceStepById.get(route.destinationId);
      steps.push({
        id:route.id,kind:'route',route,page:destination.page,readerPage:destination.readerPage,
        sourceId:destination.sourceId,target:destination.target,type:5,task:destination.task,teachingTask:sourceStep.teachingTask,
        title:route.title,exactPhrase:destination.exactPhrase,
        explanation:route.explanation,help:'按下一步會精確返回原來的來源句，不會跳到最近的數字頁。',
        addToBank:false,evidenceId:null
      });
      steps.push({
        id:route.returnId,kind:'return',route,page:origin.page,readerPage:origin.readerPage,
        sourceId:origin.sourceId,target:origin.target,type:5,task:origin.task,teachingTask:sourceStep.teachingTask,
        title:'返回原來閱讀位置',exactPhrase:origin.exactPhrase,
        explanation:'已完成來源核對，現在返回觸發 detour 的原句，保留已到達證據而不重複加入證據庫。',
        help:'下一步會按目前 Task 教學組的次序繼續閱讀。',addToBank:false,evidenceId:null
      });
    }
    for (const review of podcastReviewsByAfter.get(sourceStep.id) || []) {
      steps.push({...review,kind:'podcast-review',sourceId:null,type:5,target:podcastReviewTargets.get(review.id),addToBank:false,evidenceId:null});
    }
  }
  const finalTarget = $(lesson.finalStep.selector);
  steps.push({...lesson.finalStep,target:finalTarget});
  steps.forEach((step,index) => { step.index=index; step.total=steps.length; });
  if (steps.length !== 169) throw new Error(`2012 Stage 4 expected 169 steps, received ${steps.length}.`);
  const stepById = new Map(steps.map(step => [step.id, step]));
  const evidenceStepById = new Map(unitSteps.filter(step => step.evidenceId).map(step => [step.evidenceId, step]));
  const knownIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];
  const knownEvidenceIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => evidenceStepById.has(id)))];

  function partTwoSelections() {
    const state = partTwo.getState();
    const result = {};
    for (const [sourceId, categoryId] of [
      ['2012-src-p5-nepalese-blog','p2-doc-nepalese-blog'],
      ['2012-src-p6-isobel-research','p2-doc-isobel-research'],
      ['2012-src-p7-living-newsletter','p2-doc-living-newsletter'],
      ['2012-src-p8-lionel-statistics','p2-doc-lionel-statistics'],
      ['2012-src-p8-kowloon-herald','p2-doc-kowloon-herald'],
      ['2012-src-p9-cultural-commons','p2-doc-cultural-commons-webpage']
    ]) {
      const source = lesson.sources[sourceId];
      result[sourceId] = [...(state.categoryInitialSelections?.[categoryId] || state.categorySelections?.[categoryId] || source.provisionalTasks)];
    }
    return result;
  }

  function blankState() {
    return {
      activeStage:4,
      dataSequenceVersion:lesson.sequenceVersion,
      dataCurrentStepId:steps[0].id,
      dataCompletedIds:[], dataVisitedIds:[], dataReachedEvidenceIds:[], dataEvidenceBankIds:[],
      dataBookmarks:[], dataHelpOpenIds:[], dataHelpDrafts:{}, dataSpotlight:true,
      dataChinese:$('#toggle-zh')?.checked !== false, dataStageComplete:false,
      dataProvisionalClassifications:partTwoSelections(), dataRevisedClassifications:{}, dataSourceStamps:{},
      dataDetourReturn:null, dataBankReturnStepId:null, dataBankFilter:'ALL'
    };
  }

  function restore(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    next.dataCurrentStepId = stepById.has(raw.dataCurrentStepId) ? raw.dataCurrentStepId : steps[0].id;
    next.dataCompletedIds = knownIds(raw.dataCompletedIds);
    next.dataVisitedIds = knownIds(raw.dataVisitedIds);
    next.dataReachedEvidenceIds = knownEvidenceIds(raw.dataReachedEvidenceIds);
    next.dataEvidenceBankIds = knownEvidenceIds(raw.dataEvidenceBankIds);
    next.dataBookmarks = knownIds(raw.dataBookmarks);
    next.dataHelpOpenIds = knownIds(raw.dataHelpOpenIds);
    if (raw.dataHelpDrafts && typeof raw.dataHelpDrafts === 'object' && !Array.isArray(raw.dataHelpDrafts)) {
      next.dataHelpDrafts = Object.fromEntries(Object.entries(raw.dataHelpDrafts)
        .filter(([id,value]) => stepById.has(id) && typeof value === 'string')
        .map(([id,value]) => [id,value.slice(0,4000)]));
    }
    next.dataSpotlight = typeof raw.spotlight === 'boolean'
      ? raw.spotlight
      : raw.dataSpotlight !== false;
    next.dataChinese = raw.dataChinese !== false;
    next.dataStageComplete = raw.dataStageComplete === true && steps.every(step => next.dataCompletedIds.includes(step.id));
    next.dataProvisionalClassifications = raw.dataProvisionalClassifications && typeof raw.dataProvisionalClassifications === 'object'
      ? structuredClone(raw.dataProvisionalClassifications) : partTwoSelections();
    next.dataRevisedClassifications = raw.dataRevisedClassifications && typeof raw.dataRevisedClassifications === 'object'
      ? structuredClone(raw.dataRevisedClassifications) : {};
    next.dataSourceStamps = raw.dataSourceStamps && typeof raw.dataSourceStamps === 'object'
      ? structuredClone(raw.dataSourceStamps) : {};
    next.dataDetourReturn = raw.dataDetourReturn && stepById.has(raw.dataDetourReturn.originStepId)
      ? {...raw.dataDetourReturn} : null;
    next.dataBankReturnStepId = stepById.has(raw.dataBankReturnStepId) ? raw.dataBankReturnStepId : null;
    next.dataBankFilter = ['ALL','A','B','C'].includes(raw.dataBankFilter) ? raw.dataBankFilter : 'ALL';
    return next;
  }

  function readWrapper() {
    try {
      const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
      return stored?.schema === STORAGE_SCHEMA && stored.state && typeof stored.state === 'object' ? stored : null;
    } catch (error) {
      console.warn('2012 Stage 4 state could not be read.', error);
      return null;
    }
  }

  let state = restore(readWrapper()?.state);
  let rendering = false;
  let open = false;

  function stateSlice() {
    return {
      activeStage:4, dataSequenceVersion:lesson.sequenceVersion,
      dataCurrentStepId:state.dataCurrentStepId,
      dataCompletedIds:[...state.dataCompletedIds], dataVisitedIds:[...state.dataVisitedIds],
      dataReachedEvidenceIds:[...state.dataReachedEvidenceIds], dataEvidenceBankIds:[...state.dataEvidenceBankIds],
      dataBookmarks:[...state.dataBookmarks], dataHelpOpenIds:[...state.dataHelpOpenIds],
      dataHelpDrafts:{...state.dataHelpDrafts}, dataSpotlight:state.dataSpotlight,
      dataChinese:state.dataChinese, dataStageComplete:state.dataStageComplete,
      dataProvisionalClassifications:structuredClone(state.dataProvisionalClassifications),
      dataRevisedClassifications:structuredClone(state.dataRevisedClassifications),
      dataSourceStamps:structuredClone(state.dataSourceStamps),
      dataDetourReturn:state.dataDetourReturn ? {...state.dataDetourReturn} : null,
      dataBankReturnStepId:state.dataBankReturnStepId, dataBankFilter:state.dataBankFilter
    };
  }

  function persist(message = 'Stage 4 進度已自動儲存在此瀏覽器') {
    try {
      const previous = readWrapper();
      localStorage.setItem(lesson.storageKey, JSON.stringify({
        schema:STORAGE_SCHEMA,version:lesson.version,state:{...(previous?.state || {}),...stateSlice()}
      }));
      if ($('#p4-save-status')) $('#p4-save-status').textContent = message;
      return true;
    } catch (error) {
      if ($('#p4-save-status')) $('#p4-save-status').textContent = '未能儲存；本次操作仍可繼續。';
      return false;
    }
  }

  const stage = el('nav','curation-stage p4-curation-stage');
  stage.hidden = true;
  stage.setAttribute('aria-label','Super Curation 五階段進度');
  stage.innerHTML = `<div class="curation-stage-line"></div><div class="curation-stage-fill"></div><div class="curation-stage-items">
    <button type="button" class="curation-stage-item" data-stage="instruction"><span class="curation-stage-dot">1</span><span class="curation-stage-label">任務指示</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item" data-stage="categorize"><span class="curation-stage-dot">2</span><span class="curation-stage-label">資料分類</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item" data-stage="podcast"><span class="curation-stage-dot">3</span><span class="curation-stage-label">聽錄音</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item active" data-stage="data" aria-current="step"><span class="curation-stage-dot">4</span><span class="curation-stage-label">逐句取證</span><span class="curation-stage-count">0/${steps.length}</span></button>
    <button type="button" class="curation-stage-item" data-stage="writing"><span class="curation-stage-dot">5</span><span class="curation-stage-label">三篇寫作</span><span class="curation-stage-count">可選擇</span></button>
  </div>`;

  const dock = el('aside','curation-dock p4-curation-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label','2012 Super Curation 逐句取證面板');
  dock.innerHTML = `<div class="curation-top"><span class="curation-kicker">2012 B2 · SUPER CURATION · STAGE 4</span><button type="button" id="p4-close" aria-label="離開 Stage 4">×</button></div>
    <div class="curation-actions p4-actions-top"><button type="button" id="p4-prev">← 上一步</button><button type="button" id="p4-help" aria-expanded="false">需要更多協助</button><button type="button" id="p4-next">下一步 →</button></div>
    <button type="button" id="p4-return-bank" class="p4-return-bank" hidden>↩ 返回證據庫原來步驟</button>
    <div class="curation-header"><span>每項 Task 先讀 Boss 指定 starting point，再回看相應 Podcast 筆記；其後完整閱讀同類來源。</span><button type="button" id="p4-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="p4-step-jump" aria-label="跳至任何 Stage 4 步驟"></select></label><label>書籤<select id="p4-bookmark-jump" aria-label="跳至 Stage 4 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="p4-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="p4-step-count"></span><progress id="p4-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 4 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="p4-spotlight"> 聚光燈</label><label><input type="checkbox" id="p4-chinese"> 中文對照</label><span>Stage 4 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 問卷引言</span><span class="color-B">B · 身體語言建議頁</span><span class="color-C">C · 學校 newsletter</span><span class="color-hint">Type 4 / 5</span><span class="color-noise">Type 6</span></div>
    <div class="p4-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-content p4-content"><p id="p4-source"></p><h2 id="p4-title"></h2><blockquote id="p4-quote" lang="en"></blockquote><p id="p4-type" class="curation-type"></p><div id="p4-explanation"></div><div id="p4-revision" hidden></div>
      <div id="p4-support" class="p4-support" hidden><strong>需要更多協助</strong><p id="p4-help-guidance"></p><label for="p4-help-question">私人問題草稿</label><textarea id="p4-help-question" rows="3" maxlength="4000"></textarea><button type="button" id="p4-save-help">儲存草稿</button><small id="p4-help-status" role="status"></small></div>
    </div><div class="curation-save"><small id="p4-save-status" role="status">尚未儲存</small></div>`;

  const bank = el('aside','p4-evidence-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label','Stage 4 任務證據庫');
  bank.innerHTML = `<header><h2>三項寫作證據庫</h2><p>只顯示目前步驟以前已發現的證據；返回較早步驟會暫時收起後來內容。</p></header><div class="p4-bank-filters" role="group" aria-label="按任務篩選證據"><button type="button" data-filter="ALL">全部</button><button type="button" data-filter="A">Task A</button><button type="button" data-filter="B">Task B</button><button type="button" data-filter="C">Task C</button></div><div id="p4-bank-groups"></div>`;
  const bankGroups = $('#p4-bank-groups',bank);
  for (const task of 'ABC') {
    const group = el('section',`p4-bank-group p4-bank-${task}`);
    group.dataset.task = task;
    group.innerHTML = `<h3>${taskName(task)} <span data-count>0</span></h3><ol></ol>`;
    bankGroups.append(group);
  }

  const masks = Array.from({length:4},() => { const node=el('div','curation-mask p4-curation-mask'); node.hidden=true; document.body.append(node); return node; });
  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg','svg');
  routeArrow.id = 'p4-route-arrow'; routeArrow.hidden = true; routeArrow.setAttribute('aria-hidden','true');
  routeArrow.innerHTML = '<defs><marker id="p4-route-tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.7"/></marker></defs><path marker-end="url(#p4-route-tip)"/>';
  const routeCallout = el('div','p4-route-callout'); routeCallout.hidden=true; routeCallout.setAttribute('aria-live','polite');
  document.body.append(stage,dock,bank,routeArrow,routeCallout);

  const sourceStampNodes = new Map();
  const sourcePassNodes = new Map();
  const teachingTaskBySource = new Map(lesson.taskSequenceGroups.flatMap(group => group.sourceIds.map(sourceId => [sourceId,group.sourceTeachingTasks?.[sourceId] || group.task])));
  for (const source of Object.values(lesson.sources)) {
    const heading = $(source.id === '2012-src-p8-kowloon-herald' ? '#page-8 .commons-stat-news > h2:nth-of-type(2)' : `${source.section} > h2:first-of-type`) || $(source.section);
    if (!heading) continue;
    const teachingTask = teachingTaskBySource.get(source.id);
    const passTask = teachingTask;
    const passText = source.bossNamed ? `Task ${teachingTask} 閱讀線` : `Stage 2 暫定 · Task ${teachingTask} 閱讀線`;
    const pass = el('span',`p4-pass-stamp p4-pass-${passTask}`,passText);
    pass.dataset.sourceId = source.id; pass.hidden = true;
    pass.setAttribute('aria-label',source.bossNamed ? `Stage 4 Task ${teachingTask} 完整文件閱讀線` : `Stage 2 暫定分類 Task ${teachingTask}；Stage 4 完整文件閱讀線`);
    heading.append(pass); sourcePassNodes.set(source.id,pass);
    const stamp = el('span','p4-source-stamp');
    stamp.dataset.sourceId = source.id; stamp.hidden = true;
    heading.insertAdjacentElement('afterend',stamp); sourceStampNodes.set(source.id,stamp);
  }

  for (const step of steps) {
    const option = el('option','',`${step.index + 1}. ${step.title}`);
    option.value = step.id; $('#p4-step-jump').append(option);
  }

  const current = () => stepById.get(state.dataCurrentStepId) || steps[0];
  const completedCount = () => new Set(state.dataCompletedIds).size;
  const addUnique = (array,value) => { if (value && !array.includes(value)) array.push(value); };

  function hideSpotlight() { masks.forEach(mask => { mask.hidden=true; }); }
  function spotlight() {
    const target = current()?.target;
    if (!open || !state.dataSpotlight || !target?.isConnected) return hideSpotlight();
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return hideSpotlight();
    const pad=10,left=Math.max(0,rect.left-pad),top=Math.max(0,rect.top-pad),right=Math.min(innerWidth,rect.right+pad),bottom=Math.min(innerHeight,rect.bottom+pad);
    const boxes=[[0,0,innerWidth,top],[0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom]];
    masks.forEach((mask,index) => { const [x,y,w,h]=boxes[index]; Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${Math.max(0,w)}px`,height:`${Math.max(0,h)}px`}); mask.hidden=w<=0||h<=0; });
  }

  function visibleUnitSteps() { const limit=current().index; return unitSteps.filter(step => step.index <= limit); }

  function syncReveal() {
    const visible = new Set(visibleUnitSteps().map(step => step.id));
    for (const step of unitSteps) {
      const reached = visible.has(step.id);
      step.target?.classList.toggle('is-p4-revealed',reached);
      step.target?.classList.toggle('is-p4-rejected',reached && step.type === 6);
    }
  }

  function classificationsAtCutoff(sourceId) {
    const provisional = state.dataProvisionalClassifications[sourceId] || lesson.sources[sourceId].provisionalTasks;
    let tasks = [...provisional], revised = false;
    for (const step of visibleUnitSteps()) {
      if (step.classificationRevision?.sourceId !== sourceId) continue;
      tasks = [...step.classificationRevision.to]; revised = true;
      state.dataRevisedClassifications[sourceId] = [...tasks];
    }
    return {tasks,revised,provisional};
  }

  function syncSourceStamps() {
    const visibleSources = new Set(visibleUnitSteps().map(step => step.sourceId));
    for (const [sourceId,stamp] of sourceStampNodes) {
      stamp.hidden = !visibleSources.has(sourceId);
      const pass = sourcePassNodes.get(sourceId);
      if (pass) pass.hidden = stamp.hidden;
      if (stamp.hidden) continue;
      const {tasks,revised,provisional} = classificationsAtCutoff(sourceId);
      state.dataSourceStamps[sourceId] = {tasks:[...tasks],revised,provisional:[...provisional]};
      stamp.className = `p4-source-stamp${revised ? ' is-revised' : ''}`;
      stamp.replaceChildren(el('strong','',revised ? 'Stage 4 讀後修訂' : 'Stage 2 暫定分類'),document.createTextNode(` · ${tasks.map(task => `Task ${task}`).join(' + ')}`));
      stamp.setAttribute('aria-label',`${revised ? 'Stage 4 讀後修訂' : 'Stage 2 暫定分類'}：${tasks.map(task => `Task ${task}`).join('、')}`);
    }
  }

  // Stage 5 keeps the Data File in the same continuous reader. Project the
  // complete Stage 4 teaching layer there without fabricating completion,
  // visited IDs, evidence-bank history or the saved current step.
  function projectProgress() {
    for (const step of unitSteps) {
      step.target?.classList.add('is-p4-revealed');
      step.target?.classList.toggle('is-p4-rejected',step.type === 6);
    }
    for (const [sourceId,stamp] of sourceStampNodes) {
      const source=lesson.sources[sourceId];
      let tasks=[...source.provisionalTasks],revised=false;
      for (const step of unitSteps) {
        if (step.classificationRevision?.sourceId !== sourceId) continue;
        tasks=[...step.classificationRevision.to];revised=true;
      }
      stamp.hidden=false;
      stamp.className=`p4-source-stamp${revised ? ' is-revised' : ''}`;
      stamp.replaceChildren(el('strong','',revised ? 'Stage 4 讀後修訂' : 'Stage 2 暫定分類'),document.createTextNode(` · ${tasks.map(task => `Task ${task}`).join(' + ')}`));
      stamp.setAttribute('aria-label',`${revised ? 'Stage 4 讀後修訂' : 'Stage 2 暫定分類'}：${tasks.map(task => `Task ${task}`).join('、')}`);
      const pass=sourcePassNodes.get(sourceId);if(pass)pass.hidden=false;
    }
    $$('.p4-current-target').forEach(node=>node.classList.remove('p4-current-target'));
    hideSpotlight();routeArrow.hidden=true;routeCallout.hidden=true;
  }

  function reachEvidenceThroughCurrent() {
    for (const step of visibleUnitSteps()) if (step.addToBank && step.evidenceId) {
      addUnique(state.dataReachedEvidenceIds,step.evidenceId);
      addUnique(state.dataEvidenceBankIds,step.evidenceId);
    }
  }

  function renderBank() {
    reachEvidenceThroughCurrent();
    const visibleStepIds = new Set(visibleUnitSteps().map(step => step.id));
    for (const task of 'ABC') {
      const group = $(`.p4-bank-group[data-task="${task}"]`,bank);
      const list = $('ol',group); list.replaceChildren();
      const entries = state.dataEvidenceBankIds.map(id => evidenceStepById.get(id)).filter(step => step?.bankTask === task && visibleStepIds.has(step.id));
      $('[data-count]',group).textContent = `${entries.length} 句`;
      group.hidden = state.dataBankFilter !== 'ALL' && state.dataBankFilter !== task;
      for (const step of entries) {
        const item = el('li',`p4-bank-entry p4-bank-entry-${task}`);
        item.dataset.evidenceId = step.evidenceId;
        const text = el('p','',step.evidence || step.exactPhrase);
        const meta = el('small','',`${lesson.sources[step.sourceId].title} · Data File p.${step.page} · ${typeName(step.type)}`);
        const revisit = el('button','',`重看來源：${step.title}`); revisit.type='button';
        revisit.addEventListener('click',() => {
          state.dataBankReturnStepId = current().id;
          state.dataCurrentStepId = step.id;
          render(true);
        });
        item.append(text,meta,revisit); list.append(item);
      }
    }
    $$('.p4-bank-filters button',bank).forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === state.dataBankFilter)));
  }

  function syncEarlierProgress() {
    const s1=partOne.getState(),s2=partTwo.getState(),s3=partThree.getState();
    const entries=[
      ['instruction','1',s1.stageComplete,s1.completedIds.length,partOne.steps.length],
      ['categorize','2',s2.categoryStageComplete,s2.categoryCompletedIds.length,partTwo.steps.length],
      ['podcast','3',s3.podcastStageComplete,s3.podcastCompletedIds.length,partThree.steps.length]
    ];
    for (const [name,number,done,completed,total] of entries) {
      const button=$(`.curation-stage-item[data-stage="${name}"]`,stage);
      button.classList.toggle('done',done); $('.curation-stage-dot',button).textContent=done?'✓':number; $('.curation-stage-count',button).textContent=`${completed}/${total}`;
    }
    const dataButton=$('.curation-stage-item[data-stage="data"]',stage);
    dataButton.classList.toggle('done',state.dataStageComplete);
    $('.curation-stage-dot',dataButton).textContent=state.dataStageComplete?'✓':'4';
    $('.curation-stage-count',dataButton).textContent=`${completedCount()}/${steps.length}`;
  }

  function updateRoute() {
    const step=current();
    if (!open || !['route','return'].includes(step.kind) || !step.target?.isConnected) { routeArrow.hidden=true; routeCallout.hidden=true; return; }
    const target=step.target.getBoundingClientRect(),dockRect=dock.getBoundingClientRect();
    const startX=Math.max(8,dockRect.right-4),startY=Math.max(120,Math.min(innerHeight-40,dockRect.top+150));
    const endX=Math.max(12,target.left-8),endY=Math.max(80,Math.min(innerHeight-40,target.top+target.height/2));
    routeArrow.hidden=false; routeArrow.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);
    $('path:last-child',routeArrow).setAttribute('d',`M ${startX} ${startY} C ${startX+70} ${startY}, ${endX-70} ${endY}, ${endX} ${endY}`);
    routeCallout.hidden=false; routeCallout.textContent=step.kind==='route'?`前往 Data File p.${step.page} 核對`:`返回 Data File p.${step.page} 原句`;
    Object.assign(routeCallout.style,{left:`${Math.max(startX+16,Math.min(innerWidth-260,endX-10))}px`,top:`${Math.max(140,Math.min(innerHeight-70,endY-54))}px`});
  }

  function focusSource(step) {
    if (!step?.target?.isConnected) return;
    const page=step.target.closest('.paper-page');
    if (page?.hidden) $('[data-filter="all"]')?.click();
    const rect=step.target.getBoundingClientRect();
    const stageBottom=stage.getBoundingClientRect().bottom+16;
    const alreadyVisible=rect.top>=stageBottom && rect.bottom<=innerHeight-24;
    if (!alreadyVisible) step.target.scrollIntoView({block:'center',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    requestAnimationFrame(() => requestAnimationFrame(() => { spotlight(); updateRoute(); }));
  }

  function render(focus = true) {
    if (!open || rendering) return;
    rendering=true;
    const step=current(); addUnique(state.dataVisitedIds,step.id);
    syncReveal(); syncSourceStamps(); renderBank(); syncEarlierProgress();
    $$('.p4-current-target').forEach(node => node.classList.remove('p4-current-target'));
    step.target?.classList.add('p4-current-target');
    $('#p4-step-jump').value=step.id;
    const bookmarkSelect=$('#p4-bookmark-jump');
    bookmarkSelect.replaceChildren(new Option('選擇書籤',''));
    for (const id of state.dataBookmarks) { const item=stepById.get(id); if (item) bookmarkSelect.append(new Option(`${item.index+1}. ${item.title}`,id)); }
    $('#p4-bookmark-count').textContent=state.dataBookmarks.length?`${state.dataBookmarks.length} 個書籤`:'尚無書籤';
    $('#p4-step-count').textContent=`步驟 ${step.index+1} / ${steps.length} · 完成 ${completedCount()} / ${steps.length}`;
    $('#p4-progress').value=completedCount();
    const teachingPrefix=step.teachingTask?`${taskName(step.teachingTask)} · `:'';
    $('#p4-source').textContent=step.kind==='final-audit'?'Stage 4 · 完成審核':step.kind==='podcast-review'?`${teachingPrefix}Stage 3 Podcast 累積筆記 · Data File p.3`:step.kind==='route'?`${teachingPrefix}來源 detour · Data File p.${step.page}`:step.kind==='return'?`${teachingPrefix}返回來源 · Data File p.${step.page}`:`${teachingPrefix}Data File p.${step.page} · ${lesson.sources[step.sourceId]?.title || ''}`;
    $('#p4-title').textContent=step.title;
    $('#p4-quote').textContent=step.kind==='final-audit'?'153 source units · 6 detours · Stage 5 remains separate':step.exactPhrase;
    $('#p4-type').textContent=step.kind==='source'?`${typeName(step.type)}${step.task?` · ${Array.isArray(step.task)?step.task.map(taskName).join(' + '):taskName(step.task)}`:''}`:step.kind==='podcast-review'?'Stage 3 累積筆記回看':'閱讀路線／流程控制';
    const explanation=$('#p4-explanation'); explanation.replaceChildren();
    const records=authoredRecords(step);
    if (records.length) {
      for (const record of records) {
        explanation.append(renderAuthoredAnalysis(record));
      }
    } else {
      if (step.kind === 'source') explanation.append(el('strong','p4-editorial-analysis-label','補充逐句拆分 · 原分析沒有獨立列出此介面細項'));
      explanation.append(el('p','',step.explanation),el('p','p4-help-copy',step.help));
    }
    const revision=$('#p4-revision');
    revision.hidden=!step.classificationRevision;
    if (step.classificationRevision) revision.textContent=`Part 2 分類修訂：${step.classificationRevision.from.map(x=>`Task ${x}`).join(' + ')} → ${step.classificationRevision.to.map(x=>`Task ${x}`).join(' + ')}。${step.classificationRevision.reason}`;
    const helpOpen=state.dataHelpOpenIds.includes(step.id); $('#p4-support').hidden=!helpOpen; $('#p4-help').setAttribute('aria-expanded',String(helpOpen));
    $('#p4-help-guidance').textContent=`請指出你對「${step.title}」的類型、任務配對或取捨疑問。`;
    $('#p4-help-question').value=state.dataHelpDrafts[step.id] || '';
    const bookmarked=state.dataBookmarks.includes(step.id); $('#p4-bookmark').textContent=bookmarked?'★':'☆'; $('#p4-bookmark').setAttribute('aria-pressed',String(bookmarked));
    $('#p4-prev').disabled=false;
    $('#p4-next').disabled=false;
    $('#p4-next').textContent=step.index===steps.length-1?(state.dataStageComplete?'Stage 4 已完成 ✓':'完成 Stage 4 ✓'):'下一步 →';
    $('#p4-spotlight').checked=state.dataSpotlight; $('#p4-chinese').checked=state.dataChinese;
    $('#p4-return-bank').hidden=!state.dataBankReturnStepId;
    updateRoute();
    rendering=false;
    persist();
    if (focus) focusSource(step); else spotlight();
    dispatchEvent(new CustomEvent('super-curation:render',{detail:{stage:4,stepId:step.id,index:step.index,completed:completedCount(),complete:state.dataStageComplete}}));
  }

  function setCurrent(index,focus=true) {
    const step=steps[Math.max(0,Math.min(steps.length-1,index))];
    state.dataCurrentStepId=step.id;
    if (step.kind==='route') state.dataDetourReturn={originStepId:step.route.originId,routeId:step.route.id,scrollY:window.scrollY};
    if (step.kind==='return') state.dataDetourReturn=null;
    render(focus);
  }

  function setOpen(value) {
    open=value; stage.hidden=!value; dock.hidden=!value; bank.hidden=!value;
    document.body.classList.toggle('curation-active',value); document.body.classList.toggle('curation-stage4-active',value);
    if (value) render(true); else { hideSpotlight(); routeArrow.hidden=true; routeCallout.hidden=true; $$('.p4-current-target').forEach(node=>node.classList.remove('p4-current-target')); }
  }

  function enter() {
    partOne.close(); partOne.projectProgress?.();
    partTwo.hideForStageThree?.(); partTwo.syncAllStamps?.();
    partThree.hideForStageFour?.(); partThree.projectProgress?.();
    state.activeStage=4;
    const url=new URL(location.href); url.searchParams.set('curation','4'); history.replaceState(history.state,'',url);
    setOpen(true); persist('已進入 Stage 4 · Data File 逐句取證'); return true;
  }

  function returnToPartThree() {
    setOpen(false); state.activeStage=3; persist('已返回 Stage 3；Stage 4 進度保留。'); partThree.enter();
  }

  function completeCurrent() {
    const step=current(); addUnique(state.dataCompletedIds,step.id);
    if (step.addToBank && step.evidenceId) { addUnique(state.dataReachedEvidenceIds,step.evidenceId); addUnique(state.dataEvidenceBankIds,step.evidenceId); }
    if (step.index < steps.length-1) setCurrent(step.index+1);
    else {
      state.dataStageComplete=steps.every(item=>state.dataCompletedIds.includes(item.id));
      render(false);
      persist(state.dataStageComplete?'Stage 4 已完成；可前往 Stage 5 三篇寫作。':'仍有未完成的 Stage 4 步驟。');
    }
  }

  $('#p4-close').addEventListener('click',() => setOpen(false));
  $('#p4-prev').addEventListener('click',() => current().index===0?returnToPartThree():setCurrent(current().index-1));
  $('#p4-next').addEventListener('click',completeCurrent);
  $('#p4-step-jump').addEventListener('change',event => { const step=stepById.get(event.target.value); if (step) setCurrent(step.index); });
  $('#p4-bookmark-jump').addEventListener('change',event => { const step=stepById.get(event.target.value); if (step) setCurrent(step.index); event.target.value=''; });
  $('#p4-bookmark').addEventListener('click',() => { const id=current().id; state.dataBookmarks=state.dataBookmarks.includes(id)?state.dataBookmarks.filter(value=>value!==id):[...state.dataBookmarks,id]; render(false); });
  $('#p4-help').addEventListener('click',() => { const id=current().id; state.dataHelpOpenIds=state.dataHelpOpenIds.includes(id)?state.dataHelpOpenIds.filter(value=>value!==id):[...state.dataHelpOpenIds,id]; render(false); });
  $('#p4-save-help').addEventListener('click',() => { state.dataHelpDrafts[current().id]=$('#p4-help-question').value.slice(0,4000); persist('問題草稿已儲存。'); $('#p4-help-status').textContent='已儲存於此瀏覽器。'; });
  $('#p4-spotlight').addEventListener('change',event => { partOne.setSpotlight(event.target.checked); persist(); });
  $('#p4-chinese').addEventListener('change',event => { state.dataChinese=event.target.checked; const native=$('#toggle-zh'); if (native) { native.checked=state.dataChinese; native.dispatchEvent(new Event('change',{bubbles:true})); } persist(); });
  $('#p4-return-bank').addEventListener('click',() => { const step=stepById.get(state.dataBankReturnStepId); state.dataBankReturnStepId=null; if (step) setCurrent(step.index); else render(false); });
  $$('.p4-bank-filters button',bank).forEach(button => button.addEventListener('click',() => { state.dataBankFilter=button.dataset.filter; renderBank(); persist(); }));
  $$('.p4-task-jump button',dock).forEach(button => button.addEventListener('click',() => { const step=steps.find(item => item.teachingTask===button.dataset.task); if (step) setCurrent(step.index); }));
  $('.curation-stage-item[data-stage="instruction"]',stage).addEventListener('click',() => {
    setOpen(false);
    // Reuse Stage 2's stable stage-transition path so the URL and persisted
    // active-stage marker both return to Stage 1 instead of reopening Stage 4
    // after a reload.
    if (typeof partTwo.returnToPartOne === 'function') partTwo.returnToPartOne();
    else partOne.open();
  });
  $('.curation-stage-item[data-stage="categorize"]',stage).addEventListener('click',() => { setOpen(false); partTwo.enter(); });
  $('.curation-stage-item[data-stage="podcast"]',stage).addEventListener('click',returnToPartThree);

  document.addEventListener('keydown',event => {
    if (!open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key==='ArrowLeft') { event.preventDefault(); current().index===0?returnToPartThree():setCurrent(current().index-1); }
    else if (event.key==='ArrowRight') { event.preventDefault(); completeCurrent(); }
    else if (event.key==='Escape') { event.preventDefault(); setOpen(false); }
  });
  window.addEventListener('scroll',() => { spotlight(); updateRoute(); },{passive:true});
  window.addEventListener('resize',() => { spotlight(); updateRoute(); });
  window.addEventListener('super-curation:spotlight-change',event => {
    state.dataSpotlight=event.detail?.enabled!==false;
    const control=$('#p4-spotlight');
    if (control) control.checked=state.dataSpotlight;
    spotlight();
  });
  window.addEventListener('pagehide',() => persist());

  window.EDMUND_2012_B2_STAGE4_DEBUG = Object.freeze({
    version:lesson.version,architecture:'2012-stage4-stable-id-progressive-evidence',
    sources:Object.values(lesson.sources).map(source=>({...source})),
    taskSequenceGroups:lesson.taskSequenceGroups.map(group=>({...group,unitIds:[...group.unitIds]})),
    podcastReviews:(lesson.podcastReviews || []).map(review=>({...review})),
    units:unitSteps.map(({target,...step})=>({...step})),
    routes:lesson.routes.map(route=>({...route})),
    steps:steps.map(({target,...step})=>({...step})),targetAudit,analysisAudit,
    authoredAnalysis:{version:authoredAnalysis.version,sourceFile:authoredAnalysis.sourceFile,sourceSha256:authoredAnalysis.sourceSha256,recordCount:authoredAnalysis.recordCount,pageCounts:{...authoredAnalysis.pageCounts},records:Object.values(authoredAnalysis.records).map(record=>({...record}))},
    getState:() => ({...stateSlice(),position:current().index,stepId:current().id,total:steps.length}),
    enter,hide:() => setOpen(false),projectProgress,next:completeCurrent,
    prev:() => current().index===0?returnToPartThree():setCurrent(current().index-1),
    goById:id => { const step=stepById.get(id); if (step) setCurrent(step.index); },
    setSpotlight:value => { partOne.setSpotlight(value!==false); persist(); },
    setChinese:value => { state.dataChinese=value!==false; render(false); },
    reset:() => {
      const spotlightPreference=state.dataSpotlight;
      state=blankState();
      state.dataSpotlight=spotlightPreference;
      state.dataCurrentStepId=steps[0].id;
      render(true);
    }
  });

  // Every implemented stage remains freely selectable; completion is shown as
  // an honest counter and is never used as an access gate.
  for (const otherStage of $$('.curation-stage:not(.p4-curation-stage)')) {
    const button=$('.curation-stage-item[data-stage="data"]',otherStage);
    if (!button) continue;
    button.disabled=false;
    $('.curation-stage-count',button).textContent=state.dataStageComplete?'已完成':'可選擇';
    button.addEventListener('click',enter);
  }

  const requested=new URLSearchParams(location.search).get('curation');
  if (requested==='4' || (!requested && readWrapper()?.state?.activeStage===4)) enter();

  function loadStageFiveController() {
    if (document.querySelector('[data-curation-stage="5-controller"]')) return;
    const controller=document.createElement('script');
    controller.src='super-curation-stage5.js?v=2012b2p5v20';
    controller.dataset.curationStage='5-controller';
    document.head.append(controller);
  }
  if (window.EDMUND_2012_B2_STAGE5) loadStageFiveController();
  else {
    const data=document.createElement('script');
    data.src='super-curation-stage5-data.js?v=2012b2p5v19';
    data.dataset.curationStage='5-data';
    data.addEventListener('load',loadStageFiveController,{once:true});
    document.head.append(data);
  }
})();
