(() => {
  'use strict';

  const data = window.EDMUND_2016_B2_CURATION_STAGE4;
  const route = window.EDMUND_2016_B2_CURATION_STAGE4_ROUTE;
  const part1 = window.EDMUND_2016_B2_CURATION_DEBUG;
  if (!data?.records?.length || !route?.sequence?.length || !part1) return;

  const SCHEMA = 3;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const make = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const canonical = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const records = data.records;
  const recordById = new Map(records.map(record => [record.id, record]));
  const sourceById = new Map(route.logicalSources.map(source => [source.id, source]));
  const revisionById = new Map(route.revisions.map(revision => [revision.id, revision]));
  const reviewById = new Map(route.podcastReviews.map(review => [review.id, review]));
  const targetAudit = [];
  const targetMap = new Map();
  const canonicalModels = new WeakMap();
  let spotlightFrame = 0;

  function materialize(spec, index) {
    if (spec.kind === 'evidence') return {id:spec.id, kind:'evidence', index, phase:spec.phase, sourceId:spec.sourceId, record:recordById.get(spec.evidenceId)};
    if (spec.kind === 'podcastReview') return {...spec, index, review:reviewById.get(spec.id)};
    if (spec.kind === 'classificationRevision') return {...spec, index, revision:revisionById.get(spec.id)};
    if (spec.kind === 'routeVisit' || spec.kind === 'routeReturn') throw new Error(`2016 Stage 4 prohibits cross-file navigation step ${spec.id}`);
    return {...spec, index};
  }
  const steps = route.sequence.map(materialize);
  const stepById = new Map(steps.map(step => [step.id, step]));
  if (steps.length !== route.expectedStepCount || records.length !== route.expectedEvidenceCount || route.detours.length !== 0 || steps.some(step => step.kind === 'evidence' && !step.record)) {
    console.error('2016 Stage 4 route contract failed.', {steps:steps.length, records:records.length});
    return;
  }

  function stepLabel(step) {
    if (step.kind === 'evidence') return `${step.record.sourceTitle} · ${step.record.heading}`;
    if (step.kind === 'orientation') return '單一路線導覽 · A → B → C';
    if (step.kind === 'podcastReview') return `錄音筆記回讀 · Part B 欄 ${step.review.field}`;
    if (step.kind === 'classificationRevision') return `資料分類修訂 · ${sourceById.get(step.revision.sourceId)?.title}`;
    return 'Stage 4 最終完整性核對';
  }
  function stepSource(step) {
    if (step.kind === 'evidence') return `${step.record.sourcePage} · ${step.record.sourceTitle}`;
    if (step.kind === 'podcastReview') return `Part B 錄音 · 已核對筆記 · 欄 ${step.review.field}`;
    if (step.kind === 'classificationRevision') return sourceById.get(step.revision.sourceId)?.title || 'Data File';
    return '2016 B2 · Stage 4';
  }

  function blankState() {
    return {stepId:steps[0].id, active:false, spotlight:true, complete:false, completedIds:[], bookmarks:[], helpDrafts:{}, updated:Date.now()};
  }
  function restore(raw) {
    const clean = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
    clean.stepId = stepById.has(raw.stepId) ? raw.stepId : steps[0].id;
    clean.active = raw.active === true;
    clean.spotlight = raw.spotlight !== false;
    clean.completedIds = [...new Set((Array.isArray(raw.completedIds) ? raw.completedIds : []).filter(id => stepById.has(id)))];
    clean.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id)))];
    clean.helpDrafts = raw.helpDrafts && typeof raw.helpDrafts === 'object' && !Array.isArray(raw.helpDrafts)
      ? Object.fromEntries(Object.entries(raw.helpDrafts).filter(([id, value]) => stepById.has(id) && typeof value === 'string').map(([id, value]) => [id, value.slice(0, 4000)])) : {};
    clean.complete = raw.complete === true && clean.completedIds.length === steps.length;
    return clean;
  }
  function migrateLegacy(raw) {
    const clean = blankState();
    if (!raw || typeof raw !== 'object') return clean;
    const mapId = id => stepById.has(id) ? id : route.migration?.obsoleteStructuralToEvidence?.[id];
    const incomingStepId = raw.stepId || raw.currentId;
    clean.stepId = mapId(incomingStepId) || steps[0].id;
    clean.active = raw.active === true;
    clean.spotlight = raw.spotlight !== false;
    clean.bookmarks = [...new Set((raw.bookmarks || []).map(mapId).filter(id => stepById.has(id)))];
    clean.helpDrafts = Object.fromEntries(Object.entries(raw.helpDrafts || {}).map(([id,value]) => [mapId(id),value]).filter(([id,value]) => stepById.has(id) && typeof value === 'string'));
    const incomingCompleted = Array.isArray(raw.completedIds) ? raw.completedIds.map(mapId).filter(id => stepById.has(id)) : raw.complete === true ? records.map(record => record.id) : [];
    clean.completedIds = [...new Set(incomingCompleted)];
    clean.complete = raw.complete === true && steps.every(step => clean.completedIds.includes(step.id));
    return clean;
  }
  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(route.storageKey) || 'null');
    if (stored?.schema === SCHEMA && stored.version === route.version) state = restore(stored.state);
    else {
      for (const legacyKey of route.migratesFrom) {
        const legacy = JSON.parse(localStorage.getItem(legacyKey) || 'null');
        if (legacy?.state) { state = migrateLegacy(legacy.state); break; }
      }
    }
  } catch (error) { console.warn('2016 Stage 4 progress could not be restored.', error); }
  const current = () => stepById.get(state.stepId) || steps[0];
  const completed = () => new Set(state.completedIds);
  const reached = id => (stepById.get(id)?.index ?? Infinity) <= current().index;
  function persist(message = 'Stage 4 進度已自動儲存在此瀏覽器') {
    state.updated = Date.now();
    try {
      localStorage.setItem(route.storageKey, JSON.stringify({schema:SCHEMA, version:route.version, state}));
      $('#curation-save-status').textContent = message;
    } catch { $('#curation-save-status').textContent = '未能儲存；本次操作仍可繼續。'; }
  }

  function canonicalWithMap(root) {
    if (canonicalModels.has(root)) return canonicalModels.get(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:node => node.parentElement?.closest('.translation,.curation-stage4-file-stamps') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    const chars = []; let node;
    while ((node = walker.nextNode())) {
      for (let offset = 0; offset < node.data.length; offset += 1) {
        const folded = node.data[offset].normalize('NFKC').toLowerCase();
        for (const char of folded) chars.push({char:/[\p{L}\p{N}]/u.test(char) ? char : ' ', node, offset});
      }
      chars.push({char:' ', node, offset:node.data.length});
    }
    const compact = [];
    for (const item of chars) if (item.char !== ' ' || (compact.length && compact.at(-1).char !== ' ')) compact.push(item);
    while (compact[0]?.char === ' ') compact.shift();
    while (compact.at(-1)?.char === ' ') compact.pop();
    const model = {text:compact.map(item => item.char).join(''), map:compact};
    canonicalModels.set(root, model); return model;
  }
  function rangeFor(root, phrase, from = 0) {
    const model = canonicalWithMap(root), needle = canonical(phrase), start = model.text.indexOf(needle, from);
    if (start < 0 || !needle) return null;
    const first = model.map[start], last = model.map[start + needle.length - 1];
    if (!first?.node || !last?.node) return null;
    const range = document.createRange(); range.setStart(first.node, first.offset); range.setEnd(last.node, Math.min(last.node.data.length, last.offset + 1));
    return {range, next:start + needle.length};
  }
  function visualTarget(record) {
    if (/survey table/i.test(record.heading)) return $('#page-9 .survey-results-museum table');
    if (/photograph/i.test(record.heading)) return $('#page-7 .museum-whatsapp img');
    if (/thumbs-up/i.test(record.heading)) return $('#page-7 .museum-bubble:last-child p[lang="en"]');
    if (/message order|chronology/i.test(record.heading)) return $('#page-7 .whatsapp-sheet');
    if (/interview webpage frame/i.test(record.heading)) return $('#page-8 .museum-interview');
    if (/browser-window frame/i.test(record.heading)) return $('#page-9 .museum-news-survey');
    return null;
  }
  function recordRoot(record) {
    if (record.sourceKey === 'manual' && /Staff manual on borrowing/i.test(record.excerpt)) return $('#page-4 .museum-email > h2:nth-of-type(2)');
    return $(record.rootSelector);
  }
  function resolveTarget(record) {
    const root = recordRoot(record);
    if (!root) return {record, root:null, elements:[], ranges:[], reason:'source-root-missing'};
    if (record.visual) {
      const visual = visualTarget(record);
      return visual ? {record, root, elements:[visual], ranges:[]} : {record, root, elements:[], ranges:[], reason:'visual-target-missing'};
    }
    const ranges = []; let cursor = 0;
    for (const part of record.matchParts.filter(Boolean)) {
      const found = rangeFor(root, part, cursor) || rangeFor(root, part, 0);
      if (found) { ranges.push(found.range); cursor = found.next; }
    }
    const elements = [...new Set(ranges.map(range => range.commonAncestorContainer.nodeType === Node.TEXT_NODE ? range.commonAncestorContainer.parentElement : range.commonAncestorContainer)
      .map(node => node?.closest?.('h2,h3,h4,p,tr,dt,dd,strong,time,.email-headers,.meeting-meta,.museum-bubble,.museum-interview-turn') || root))];
    return {record, root, elements, ranges, reason:ranges.length ? '' : 'exact-phrase-missing', partial:ranges.length !== record.matchParts.filter(Boolean).length};
  }
  for (const record of records) {
    const target = resolveTarget(record); targetMap.set(record.id, target);
    if (target.reason || target.partial) targetAudit.push({stepId:record.id, reason:target.reason || 'partial-match', matched:target.ranges.length, expected:record.matchParts.length});
  }

  const bank = make('aside', 'curation-stage4-bank');
  bank.hidden = true; bank.setAttribute('aria-label', 'Stage 4 寫作證據庫');
  bank.innerHTML = `<header><h2>寫作證據庫</h2><p>只收入已核對、可直接使用的資料。</p></header>${['A','B','C'].map(task => `<section data-task="${task}"><h3><span>${task}</span>${data.taskLabels[task]} <b data-count>0</b></h3><ol></ol></section>`).join('')}`;
  const currentLayer = make('div', 'curation-stage4-current-layer'); currentLayer.setAttribute('aria-hidden', 'true');
  const search = make('label', 'curation-stage4-search'); search.innerHTML = '搜尋步驟<input type="search" id="curation-stage4-search" placeholder="輸入來源、引文或 STEP ID">';
  $('.curation-tools').prepend(search);

  document.body.append(bank, currentLayer);

  const stampGroups = new Map();
  for (const source of route.logicalSources) {
    const heading = $(source.headingSelector);
    if (!heading) { targetAudit.push({sourceId:source.id, reason:'logical-heading-missing'}); continue; }
    const holder = make('span', 'curation-stage4-file-stamps');
    holder.setAttribute('aria-label', `${source.title} 的 Stage 4 分類`); heading.append(holder); stampGroups.set(source.id, holder);
  }

  function highlightKind(record) {
    if (record.type === 6) return 'rejected';
    if (record.task && (record.bankEligible || record.decision === '合併寫入')) return record.task.toLowerCase();
    if (record.type === 5) return 'hint';
    if (record.type === 4) return 'context';
    return null;
  }
  function visibleEvidenceIds({all = false} = {}) {
    if (all) return records.map(record => record.id);
    return steps.slice(0, current().index + 1).filter(step => step.kind === 'evidence').map(step => step.record.id);
  }
  function clearHighlights() {
    if (CSS.highlights) for (const kind of ['a','b','c','context','hint','rejected']) CSS.highlights.delete(`stage4-${kind}`);
    currentLayer.replaceChildren();
    $$('.curation-stage4-current,.curation-stage4-visual-a,.curation-stage4-visual-b,.curation-stage4-visual-c,.curation-stage4-visual-context,.curation-stage4-visual-hint,.curation-stage4-visual-rejected').forEach(node => {
      node.classList.remove('curation-stage4-current','curation-stage4-visual-a','curation-stage4-visual-b','curation-stage4-visual-c','curation-stage4-visual-context','curation-stage4-visual-hint','curation-stage4-visual-rejected');
    });
  }
  function renderCurrentFocus() {
    currentLayer.replaceChildren();
    if (!state.active) return;
    const step = current(), target = step.kind === 'evidence' ? targetMap.get(step.record.id) : null;
    if (step.kind !== 'evidence') {
      const element = stepFocusTarget(step); if (element) element.classList.add('curation-stage4-current');
      return;
    }
    if (!target?.ranges.length) { target?.elements.forEach(element => element.classList.add('curation-stage4-current')); return; }
    for (const range of target.ranges) for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight) continue;
      const outline = make('span', 'curation-stage4-current-range');
      Object.assign(outline.style, {left:`${rect.left - 4}px`, top:`${rect.top - 3}px`, width:`${rect.width + 8}px`, height:`${rect.height + 6}px`}); currentLayer.append(outline);
    }
  }
  function renderHighlights({all = false} = {}) {
    clearHighlights();
    const groups = {a:[], b:[], c:[], context:[], hint:[], rejected:[]};
    for (const id of visibleEvidenceIds({all})) {
      const record = recordById.get(id), target = targetMap.get(id), kind = record && highlightKind(record);
      if (!kind || !target) continue;
      if (target.ranges.length) groups[kind].push(...target.ranges);
      else target.elements.forEach(element => element.classList.add(`curation-stage4-visual-${kind}`));
    }
    if (CSS.highlights && typeof Highlight === 'function') for (const [kind, ranges] of Object.entries(groups)) if (ranges.length) CSS.highlights.set(`stage4-${kind}`, new Highlight(...ranges));
    renderCurrentFocus();
  }

  function sourceReached(source) {
    const revision = route.revisions.find(item => item.sourceId === source.id);
    return sourceRuns(source.id).some(id => reached(id)) || Boolean(revision && reached(revision.id));
  }
  function sourceRuns(sourceId) {
    return route.sourceRuns.find(run => run.sourceId === sourceId)?.evidenceIds || [];
  }
  function sourceTasks(source) {
    if (!sourceReached(source)) return [];
    const revision = route.revisions.find(item => item.sourceId === source.id);
    return revision && reached(revision.id) ? revision.to : source.initialTasks;
  }
  function renderStamps({all = false} = {}) {
    for (const source of route.logicalSources) {
      const holder = stampGroups.get(source.id); if (!holder) continue;
      const tasks = all ? source.finalTasks : sourceTasks(source);
      holder.replaceChildren(...tasks.map(task => {
        const revised = !source.initialTasks.includes(task);
        const stamp = make('span', `curation-stage4-file-stamp curation-file-stamp-${task}`, task);
        stamp.append(make('small', '', revised ? '已修訂' : '已確認')); return stamp;
      }));
    }
  }

  const podcastFacts = route.podcastReviews.flatMap(review => review.cueSteps.map(cue => ({id:`podcast:${cue.cueId}`, sourceStepId:cue.id, task:review.phase, text:cue.translation, reviewId:review.id})));
  const derivedFact = {id:'derived:c-no-smoking-announcement', task:'C', text:'A no-smoking announcement should play whenever a toilet door is opened.', provenance:['p4-whatsapp-when-the-person-opens-the-toilet-door-play-no-smoking-c1ad568','p4-whatsapp-i-like-it-yes-eaba539']};
  function bankEntries({all = false} = {}) {
    const projected = id => all || reached(id);
    const raw = records.filter(record => record.bankEligible && record.task && projected(record.id)).map(record => ({id:record.id, task:record.task, text:record.excerpt, source:`${record.sourcePage} · ${record.decision}`}));
    const heard = podcastFacts.filter(fact => projected(fact.reviewId)).map(fact => ({id:fact.id, task:fact.task, text:fact.text, source:'Part B 錄音 · 已核對筆記'}));
    const derived = (all || derivedFact.provenance.every(id => reached(id))) ? [{...derivedFact, source:'WhatsApp 建議＋館長批准'}] : [];
    return [...raw, ...heard, ...derived];
  }
  function renderBank({all = false} = {}) {
    const entries = bankEntries({all});
    for (const task of ['A','B','C']) {
      const section = $(`[data-task="${task}"]`, bank), rows = entries.filter(entry => entry.task === task);
      $('[data-count]', section).textContent = String(rows.length);
      $('ol', section).replaceChildren(...rows.map(entry => {
        const li = make('li'); li.dataset.evidenceId = entry.id; li.append(make('q','',entry.text), make('small','',entry.source)); return li;
      }));
    }
  }

  function renderRail() {
    for (const item of $$('.curation-stage-item')) { item.classList.remove('active'); item.setAttribute('aria-current','false'); }
    for (const stageName of ['instruction','categorize','podcast']) {
      const item = $(`.curation-stage-item[data-stage="${stageName}"]`); item.classList.add('complete'); $('.curation-stage-dot',item).textContent='✓';
    }
    const item = $('.curation-stage-item[data-stage="data"]'); item.disabled=false; item.classList.add('active'); item.classList.toggle('complete',state.complete); item.setAttribute('aria-current','step');
    $('.curation-stage-dot',item).textContent=state.complete?'✓':'4'; $('.curation-stage-count',item).textContent=`${state.completedIds.length}/${steps.length}`;
    const stage5=$('.curation-stage-item[data-stage="writing"]'); stage5.disabled=!window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG; if(stage5.disabled)$('.curation-stage-count',stage5).textContent='載入中';
  }
  function rebuildSelects() {
    const query = canonical($('#curation-stage4-search').value);
    const visible = steps.filter(step => !query || canonical(`${step.id} ${stepSource(step)} ${stepLabel(step)}`).includes(query));
    $('#curation-step-jump').replaceChildren(...visible.map(step => {const option=make('option','',`${step.index+1}. ${stepLabel(step)}`);option.value=step.id;option.selected=step.id===state.stepId;return option;}));
    if (!visible.some(step => step.id === state.stepId)) {const option=make('option','',`${current().index+1}. ${stepLabel(current())}`);option.value=current().id;option.selected=true;$('#curation-step-jump').prepend(option);}
    const placeholder=make('option','','選擇書籤');placeholder.value='';
    $('#curation-bookmark-jump').replaceChildren(placeholder,...state.bookmarks.map(id=>{const step=stepById.get(id);const option=make('option','',`${step.index+1}. ${stepLabel(step)}`);option.value=id;return option;}));
  }

  function addAnalysis(panel, label, text) {
    const section=make('section'); section.append(make('h3','',label),make('p','',text)); panel.append(section);
  }
  function renderDock() {
    const step=current(), panel=make('section','curation-stage4-analysis');
    $('.curation-dock > header span').textContent='2016 B2 · SUPER CURATION · STAGE 4 · ONE FLOW';
    $('#curation-source').textContent=stepSource(step); $('#curation-title').textContent=stepLabel(step); $('#curation-step-id').textContent=`STEP ID · ${step.id}`;
    const quote=$('#curation-quote'),translation=$('#curation-translation'),type=$('#curation-type'); quote.hidden=false;translation.hidden=false;type.hidden=false;
    if(step.kind==='evidence'){
      const record=step.record;quote.textContent=record.excerpt;translation.textContent=record.translation;type.textContent=`${record.typeLabel} · ${record.decision}`;
      for(const [label,key] of [['這句／圖像在說甚麼','meaning'],['這句／圖像有甚麼用','use'],['為甚麼採用這個作答決定','rationale'],['答案可以怎樣處理','treatment']])addAnalysis(panel,label,record.analysis[key]);
    }else if(step.kind==='orientation'){
      quote.textContent='A → Podcast 回讀 → B → Podcast 回讀 → C → 最終核對';translation.textContent='三項任務不是三條獨立流程；所有 235 個既有逐句步驟保留原文，只按知識依賴重新排列。';type.textContent='單一連續路線';
      addAnalysis(panel,'使用方式',`下拉選單一直列出全部 ${steps.length} 步，可直接到任何一步；上一步／下一步則沿同一 A→B→C 路線移動。每份 Data File 連續讀完，不插入跨檔跳轉。`);
    }else if(step.kind==='podcastReview'){
      quote.textContent=step.review.cueSteps.map(cue=>cue.quote).join(' / ');translation.textContent=step.review.rationale;type.textContent=`錄音筆記回讀 · ${step.review.cueSteps.length} 項`;
      for(const cue of step.review.cueSteps)addAnalysis(panel,cue.title,`${cue.translation} ${cue.explanation}`);
    }else if(step.kind==='classificationRevision'){
      const source=sourceById.get(step.revision.sourceId);quote.textContent=`${step.revision.from.join('+')} → ${step.revision.to.join('+')}`;translation.textContent=`讀到觸發句後，${source.title} 增加 Task ${step.revision.add}；既有分類不刪除。`;type.textContent='漸進分類修訂';
      addAnalysis(panel,'為甚麼現在修訂',`觸發 STEP ID：${step.revision.triggerId}。只在證據出現後增加分類，沒有預先洩漏後文。`);
    }else{
      quote.textContent=`${state.completedIds.length} / ${steps.length}`;translation.textContent=`只有 ${steps.length} 個步驟全部實際完成，最終核對才會通過。直接跳到此頁不會偽造完成狀態。`;type.textContent='Fail-closed 最終核對';
      const missing=steps.filter(item=>!completed().has(item.id)&&item.id!==step.id);addAnalysis(panel,missing.length?'尚未通過':'可以完成',missing.length?`仍有 ${missing.length} 步未實際完成。可用完整下拉選單直接前往。`:'全部步驟已實際完成。按「完成 Stage 4」結束。');
    }
    $('#curation-explanation').replaceChildren(panel); $('#curation-step-count').textContent=`${step.index+1} / ${steps.length}`;
    $('#curation-progress').max=steps.length;$('#curation-progress').value=state.completedIds.length;
    $('#curation-prev').disabled=step.index===0;$('#curation-next').disabled=state.complete;
    $('#curation-next').textContent=step.kind==='audit'?'完成 Stage 4 ✓':'下一步 →';
    $('#curation-bookmark').textContent=state.bookmarks.includes(step.id)?'★':'☆';$('#curation-bookmark').setAttribute('aria-pressed',String(state.bookmarks.includes(step.id)));
    $('#curation-bookmark-count').textContent=state.bookmarks.length?`${state.bookmarks.length} 個書籤`:'尚無書籤';$('#curation-spotlight').checked=state.spotlight;
  }
  function hideMasks(){$$('.curation-mask').forEach(mask=>mask.hidden=true);}
  function renderSpotlight(){
    cancelAnimationFrame(spotlightFrame);if(!state.active||!state.spotlight||current().kind!=='evidence'){hideMasks();return;}
    spotlightFrame=requestAnimationFrame(()=>{const target=targetMap.get(current().record.id)?.elements[0];if(!target){hideMasks();return;}const rect=target.getBoundingClientRect(),bounds={left:360,right:innerWidth-370,top:92,bottom:innerHeight};const left=Math.max(bounds.left,Math.min(bounds.right-20,rect.left-8)),right=Math.max(left+8,Math.min(bounds.right,rect.right+8)),top=Math.max(bounds.top,rect.top-8),bottom=Math.min(bounds.bottom,rect.bottom+8);const boxes=[{left:bounds.left,top:bounds.top,width:bounds.right-bounds.left,height:Math.max(0,top-bounds.top)},{left:bounds.left,top:bottom,width:bounds.right-bounds.left,height:Math.max(0,bounds.bottom-bottom)},{left:bounds.left,top,width:Math.max(0,left-bounds.left),height:Math.max(0,bottom-top)},{left:right,top,width:Math.max(0,bounds.right-right),height:Math.max(0,bottom-top)}];$$('.curation-mask').forEach((mask,index)=>{const box=boxes[index];mask.hidden=false;Object.assign(mask.style,{left:`${box.left}px`,top:`${box.top}px`,width:`${box.width}px`,height:`${box.height}px`});});});
  }
  function stepFocusTarget(step) {
    if (step.kind === 'evidence') return targetMap.get(step.record.id)?.elements[0] || recordRoot(step.record);
    if (step.kind === 'podcastReview') return $(step.review.fieldSelector) || $(step.review.headingSelector);
    if (step.kind === 'classificationRevision') return targetMap.get(step.revision.triggerId)?.elements[0];
    return null;
  }
  function showStep({focus=true}={}){
    renderDock();rebuildSelects();renderRail();renderHighlights();renderBank();renderStamps();renderSpotlight();
    const step=current(),target=stepFocusTarget(step);
    if(focus&&target)target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    persist();
  }
  function go(index,options={}){const step=steps[Math.max(0,Math.min(steps.length-1,index))];state.stepId=step.id;state.complete=false;showStep(options);}
  function goById(id,options={}){const step=stepById.get(id);if(step)go(step.index,options);}
  function markComplete(id){if(!state.completedIds.includes(id))state.completedIds.push(id);}
  function next(){
    const step=current();
    if(step.kind==='audit'){
      markComplete(step.id);
      if(state.completedIds.length!==steps.length){state.completedIds=state.completedIds.filter(id=>id!==step.id);showStep({focus:false});persist('最終核對未通過：仍有步驟未實際完成。');return;}
      state.complete=true;showStep({focus:false});persist('Stage 4 已完成；完整 A→B→C 路線已核對。');return;
    }
    markComplete(step.id);go(step.index+1);
  }
  function showAllAnnotations(){renderHighlights({all:true});renderStamps({all:true});renderBank({all:true});currentLayer.replaceChildren();}
  function enter(){
    const stage3=window.EDMUND_2016_B2_CURATION_STAGE3_DEBUG,stage2=window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG;
    if(stage3?.getState().active)stage3.leave({preserveAnnotations:true});else stage3?.showAllAnnotations();
    if(stage2?.getState().active)stage2.leave({preserveAnnotations:true});else stage2?.showAllAnnotations();part1.showAllAnnotations?.();
    state.active=true;document.body.classList.add('curation-active','curation-stage4-active');document.body.classList.remove('curation-stage2-active','curation-stage3-active');
    $('.curation-stage').hidden=false;$('.curation-dock').hidden=false;$('.curation-task-map').hidden=true;bank.hidden=false;$('#curation-toggle').setAttribute('aria-pressed','true');showStep();
  }
  function leave(options={}){state.active=false;persist();hideMasks();clearHighlights();bank.hidden=true;document.body.classList.remove('curation-stage4-active');if(options.switchStage!==false)part1.open();}
  function activeEvent(event){if(!state.active)return false;event.preventDefault();event.stopImmediatePropagation();return true;}

  $('.curation-stage-item[data-stage="data"]').disabled=false;$('.curation-stage-count',$('.curation-stage-item[data-stage="data"]')).textContent=`${state.completedIds.length}/${steps.length}`;
  $('.curation-stage-item[data-stage="data"]').addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();enter();},true);
  $('.curation-stage-item[data-stage="instruction"]').addEventListener('click',event=>{if(activeEvent(event))leave({switchStage:true});},true);
  $('.curation-stage-item[data-stage="categorize"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:false});window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.enter();},true);
  $('.curation-stage-item[data-stage="podcast"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:false});window.EDMUND_2016_B2_CURATION_STAGE3_DEBUG?.enter();},true);
  $('#curation-prev').addEventListener('click',event=>{if(activeEvent(event))go(current().index-1);},true);$('#curation-next').addEventListener('click',event=>{if(activeEvent(event))next();},true);
  $('#curation-step-jump').addEventListener('change',event=>{if(activeEvent(event))goById(event.target.value);},true);$('#curation-bookmark-jump').addEventListener('change',event=>{if(activeEvent(event))goById(event.target.value);},true);
  $('#curation-bookmark').addEventListener('click',event=>{if(!activeEvent(event))return;const id=current().id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(item=>item!==id):[...state.bookmarks,id];showStep({focus:false});},true);
  $('#curation-spotlight').addEventListener('change',event=>{if(!activeEvent(event))return;state.spotlight=event.target.checked;renderSpotlight();persist();},true);$('#curation-stage4-search').addEventListener('input',()=>{if(state.active)rebuildSelects();});
  $('#curation-help').addEventListener('click',event=>{if(!activeEvent(event))return;const step=current();$('#curation-help-context').textContent=`${stepSource(step)} · STEP ID ${step.id}`;$('#curation-help-guidance').textContent=step.kind==='evidence'?step.record.analysis.rationale:'這是單一路線的結構步驟；不改寫任何既有逐句內容。';$('#curation-help-question').value=state.helpDrafts[step.id]||'';const dialog=$('.curation-help-dialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.open=true;},true);
  $('#curation-help-form').addEventListener('submit',event=>{if(!state.active)return;event.preventDefault();event.stopImmediatePropagation();const value=$('#curation-help-question').value.trim();if(value)state.helpDrafts[current().id]=value;else delete state.helpDrafts[current().id];persist('問題草稿已儲存於此瀏覽器；未有傳送。');},true);
  $('#curation-close').addEventListener('click',()=>{if(state.active)queueMicrotask(()=>leave({switchStage:false}));},true);
  document.addEventListener('keydown',event=>{if(!state.active||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)||$('.curation-help-dialog').open)return;if(event.key==='ArrowLeft'){event.preventDefault();go(current().index-1);}if(event.key==='ArrowRight'){event.preventDefault();next();}},true);
  window.addEventListener('resize',()=>renderSpotlight());window.addEventListener('scroll',()=>{renderCurrentFocus();renderSpotlight();},{passive:true});window.addEventListener('pagehide',()=>persist());

  window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG=Object.freeze({
    version:route.version,architectureVersion:'2016-b2-stage4-continuous-source-runs-v2',storageKey:route.storageKey,route,
    records:records.map(record=>({...record})),steps:steps.map(step=>({...step,record:step.record?{...step.record}:undefined})),sources:data.sources,targetAudit,
    getState:()=>({...state,position:current().index,stepId:current().id,completedIds:[...state.completedIds],bankIds:bankEntries().map(entry=>entry.id)}),
    getCurrentHighlightAudit:()=>{const step=current(),record=step.record,target=record?targetMap.get(record.id):null,rejected=[...(CSS.highlights?.get('stage4-rejected')||[])];return{id:step.id,kind:step.kind,type:record?.type,activeRangeCount:target?.ranges.length||0,currentOutlineCount:currentLayer.childElementCount,rejectedRangeCount:rejected.length,activeRangesInRejected:record?.type!==6||target?.ranges.every(range=>rejected.includes(range))};},
    getCurrentFocusAudit:()=>{const step=current(),target=stepFocusTarget(step),rect=target?.getBoundingClientRect();let targetId=null;if(step.kind==='evidence')targetId=step.record.id;else if(step.kind==='classificationRevision')targetId=step.revision.triggerId;else if(step.kind==='podcastReview')targetId=step.review.field;return{stepId:step.id,targetId,focused:Boolean(target?.classList.contains('curation-stage4-current')),currentElementCount:$$('.curation-stage4-current').length,inViewport:Boolean(rect&&rect.bottom>0&&rect.top<innerHeight),rect:rect?{top:rect.top,bottom:rect.bottom,left:rect.left,right:rect.right}:null};},
    getProjectionAudit:()=>{const ids=visibleEvidenceIds(),paintedKinds=Object.fromEntries(['a','b','c','context','hint','rejected'].map(kind=>[kind,[...(CSS.highlights?.get(`stage4-${kind}`)||[])].length+$$(`.curation-stage4-visual-${kind}`).length]));return{stepId:current().id,boundaryIndex:current().index,visibleEvidenceIds:ids,bankIds:bankEntries().map(entry=>entry.id),stampTasks:Object.fromEntries([...stampGroups].map(([id,holder])=>[id,[...holder.querySelectorAll('.curation-stage4-file-stamp')].map(stamp=>stamp.firstChild?.textContent||stamp.textContent.trim())])),paintedKinds,renderedAnnotationCount:Object.values(paintedKinds).reduce((sum,count)=>sum+count,0)};},
    getPersistentHighlightAudit:()=>{const painted=Object.fromEntries(['a','b','c','context','hint','rejected'].map(kind=>[kind,[...(CSS.highlights?.get(`stage4-${kind}`)||[])]]));const covered=(record,kind)=>{const target=targetMap.get(record.id);return target.ranges.length?target.ranges.every(range=>painted[kind].includes(range)):target.elements.length>0&&target.elements.every(element=>element.classList.contains(`curation-stage4-visual-${kind}`));};const audit={};for(const kind of Object.keys(painted)){const expected=records.filter(record=>highlightKind(record)===kind);audit[`${kind}RecordCount`]=expected.length;audit[`${kind}RangeCount`]=painted[kind].length;audit[`${kind}VisualCount`]=$$(`.curation-stage4-visual-${kind}`).length;audit[`${kind}Missing`]=expected.filter(record=>!covered(record,kind)).map(record=>record.id);}return audit;},
    enter,leave:options=>leave({switchStage:true,...(options||{})}),showAllAnnotations,next,prev:()=>go(current().index-1),goById,
    setSpotlight:value=>{state.spotlight=value!==false;showStep({focus:false});},
    reset:()=>{state=blankState();state.active=true;enter();}
  });
  if(state.active) queueMicrotask(enter);
})();
