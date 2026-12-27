// Native reader extension. The host keeps its original instruction DOM and storage contract.
window.createB1Categories = function createCategories(lesson, host) {
  'use strict';
  const {rail, dock, taskMap, steps:instructions} = host;
  const $ = (s, parent = document) => parent.querySelector(s);
  const $$ = (s, parent = document) => [...parent.querySelectorAll(s)];
  const node = (tag, className, text) => {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text) item.textContent = text;
    return item;
  };
  const steps = [...lesson.steps].sort((a,b) => a.order - b.order);
  const byId = new Map(steps.map(s => [s.id,s]));
  const targets = new Map(steps.map(s => [s.id,$(s.selector)]));
  const routeSteps = new Map(instructions.filter(s => s.sourceJump).map(s => [s.id,s]));
  const tasks = ['A','B','C'];
  const choices = [...tasks,'pending','notes'];
  const stage1 = $('[data-stage="instruction"]',rail);
  const stage2 = $('[data-stage="categorize"]',rail);
  const known = id => byId.has(id);
  const initial = s => s.initialTasks.length ? [...s.initialTasks] : [s.notesOnly ? 'notes' : 'pending'];
  const cleanChoice = list => {
    if (!Array.isArray(list)) return null;
    const selected = tasks.filter(t => list.includes(t));
    if (selected.length) return selected;
    return list.includes('notes') ? ['notes'] : list.includes('pending') ? ['pending'] : null;
  };
  const norm = text => text.replace(/\s+/g,' ').trim();
  const invalid = steps.filter(s => !targets.get(s.id) || norm(targets.get(s.id).textContent) !== s.title ||
    s.sourceReference.some(id => !routeSteps.has(id)));
  if (invalid.length || byId.size !== steps.length || new Set(targets.values()).size !== steps.length) {
    console.error('Stage 2 source mismatch', invalid.map(s => s.id));
    return null;
  }

  // A separate companion envelope extends v1 without serializing Stage 1 again.
  // Only known IDs migrate across sequence revisions. Never remap an array index.
  const key = lesson.storageKey;
  const fresh = () => ({currentId:steps[0].id, visited:[], completed:[], bookmarks:[], selections:{},
    original:{}, revisions:{}, drafts:{}, spotlight:false, dialogue:false});
  const ids = list => [...new Set(Array.isArray(list) ? list.filter(known) : [])];
  const object = o => o && typeof o === 'object' && !Array.isArray(o);
  function migrate(raw) {
    if (!object(raw) || raw.schema !== 1 || raw.lessonId !== lesson.lessonId ||
        !Number.isInteger(raw.sequenceVersion) || raw.sequenceVersion < 0 ||
        raw.sequenceVersion > lesson.sequenceVersion || !object(raw.state)) throw Error('檔案或版本不符。');
    const source = raw.state;
    const result = fresh();
    const legacy = raw.sequenceVersion === 0;
    if (!legacy && (typeof source.currentId !== 'string' ||
        !['visited','completed','bookmarks'].every(k => Array.isArray(source[k])) ||
        !['selections','original','revisions','drafts'].every(k => object(source[k])))) throw Error('存檔格式不完整。');
    const id = legacy ? source.currentStepId : source.currentId;
    if (known(id)) result.currentId = id;
    for (const field of ['visited','completed','bookmarks']) result[field] = ids(source[field]);
    result.spotlight = source.spotlight === true;
    result.dialogue = source.dialogue === true;
    for (const step of steps) {
      const id = step.id;
      for (const field of ['selections','original','revisions']) {
        const entry = legacy && field === 'selections' ? source.categories?.[id] : source[field]?.[id];
        const value = cleanChoice(entry);
        if (value) result[field][id] = value;
      }
      if (typeof source.drafts?.[id] === 'string') result.drafts[id] = source.drafts[id].slice(0,4000);
    }
    return result;
  }
  let listening = false, later = '', launchId = '', launchTask = '';
  let active = false, requested = false, slot = 1, state = fresh(), message = '';
  const slotKey = n => key + ':slot:' + n;
  const envelope = () => ({schema:1,lessonId:lesson.lessonId,sequenceVersion:lesson.sequenceVersion,state});
  const step = () => byId.get(state.currentId);
  const selected = s => state.selections[s.id] || initial(s);
  const complete = () => state.completed.length === steps.length;
  const remember = (list,id) => { if (!list.includes(id)) list.push(id); };
  const slotCache = new Map();
  let savedStage = 'instruction';
  function restoreSlot(n) {
    slot = n;
    if (slotCache.has(n)) { state = slotCache.get(n); return; }
    state = fresh();
    try {
      const raw = JSON.parse(localStorage.getItem(slotKey(n)) || 'null');
      if (raw) {
        state = migrate(raw);
        if (raw.sequenceVersion !== lesson.sequenceVersion || raw.state.currentId !== state.currentId)
          message = '已按有效步驟還原進度。';
      }
    } catch { message = '未能還原此存檔，已開啟新進度。'; }
  }
  try {
    const meta = JSON.parse(localStorage.getItem(key) || 'null');
    if (meta?.lessonId === lesson.lessonId && meta.schema === 1) {
      savedStage = meta.chapter;
      if (Number.isInteger(meta.slot) && meta.slot >= 1 && meta.slot <= 5) slot = meta.slot;
    }
  } catch { message = '瀏覽器未能讀取進度。'; }
  restoreSlot(slot);
  const instructionNodes = [...dock.childNodes];
  const instructionCards = [...taskMap.childNodes];
  const labels = $$('.curation-stage-label',rail).map(el => el.textContent);
  const stageNames = ['任務指示','資料分類','聆聽錄音','逐句取證','三篇寫作'];
  const template = node('template');
  template.innerHTML = `
    <header><span>SUPER CURATION · 2014 B1</span><button type="button" id="curation-close" aria-label="關閉 Super Curation">×</button></header>
    <div class="curation-actions"><button id="curation-prev">← 上一步</button><button id="curation-help">需要更多協助</button><button id="curation-next">下一步 →</button></div>
    <div class="s2-nav">
      <div class="s2-description"><span>先按題目與文件標題作暫定分類，再在閱讀後修正。</span><button id="curation-bookmark" aria-label="加入書籤">☆</button></div>
      <div class="curation-tools">
        <label>跳至步驟<select id="curation-step-jump"></select></label>
        <label>書籤<select id="curation-bookmark-jump"></select></label>
      </div>
      <div class="s2-key"><span>A</span><span>B</span><span>C</span><span>語氣 / Type 4</span><span>借用</span></div>
      <div id="curation-step-count" role="status"></div>
      <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label>
        <label><input type="checkbox" id="s2-eddy"> Eddy 對話</label>
        <button id="s2-search" aria-label="搜尋步驟及書籤">搜尋</button>
      </div>
    </div>
    <section class="curation-content" aria-labelledby="curation-title">
      <p id="curation-source"></p><h2 id="curation-title"></h2>
      <div id="curation-explanation"></div>
      <div id="s2-controls">
        <button class="s2-small" id="s2-revision" aria-expanded="false" aria-controls="s2-reminder">顯示讀後修正</button>
        <p id="s2-reminder" hidden></p>
        <fieldset class="curation-category-choices"><legend>你會先標哪個任務？</legend>
          ${choices.map((t,i) => '<label><input type="checkbox" value="' + t + '"> ' + (['Task A','Task B','Task C','待核實','只作筆記'][i]) + '</label>').join('')}
        </fieldset>
        <button class="s2-text" id="s2-default">還原建議分類</button>
      </div>
      <p id="s2-done" role="status" hidden></p>
    </section>
    <footer class="s2-footer"><button id="s2-ask" aria-label="提問">?</button>
      <button id="s2-save">存檔 · 自動儲存 / 匯出 / 匯入</button>
      <small id="s2-status" role="status"></small>
    </footer>`;
  const contentNodes = [...template.content.childNodes];
  const bank = node('div','s2-bank');
  bank.innerHTML = '<h2>三項寫作證據庫</h2><p>方印表示暫定用途。文件可以同時支援多項任務，細讀後才選取句子。</p>' +
    tasks.map(t => '<div class="s2-row"><strong>Task ' + t + '</strong><strong>0 句</strong></div>').join('');
  const panel = node('dialog','s2-dialog');
  panel.setAttribute('aria-labelledby','s2-panel-title');
  panel.innerHTML = '<header><h2 id="s2-panel-title"></h2><button aria-label="關閉視窗">×</button></header><div></div>';
  const panelBody = $('div',panel);
  $('button',panel).onclick = () => panel.close();
  document.body.append(panel);
  const into = (selector) => $(selector,dock);
  function status(text) {
    const bar = into('#s2-status');
    if (bar) bar.textContent = text;
  }
  function save() {
    slotCache.set(slot,state);
    try {
      localStorage.setItem(slotKey(slot),JSON.stringify(envelope()));
      localStorage.setItem(key,JSON.stringify({schema:1,lessonId:lesson.lessonId,slot,chapter:later || (listening?'podcast':active?'categorize':'instruction')}));
      if (!listening && !later) status(message || '存檔 ' + slot + ' · 已儲存');
      message = '';
      return true;
    } catch { status('未能儲存，請匯出'); return false; }
  }
  function updateRail(done) {
    stage2.disabled = false;
    const nodes = $$('.curation-stage-item',rail);
    nodes.forEach((button,i) => {
      const current = i === (later === 'writing' ? 4 : later ? 3 : listening ? 2 : active ? 1 : 0);
      const finished = i === 0 ? active || done : i === 1 ? later || listening || complete() :
        i === 2 ? !!later : i === 3 && later === 'writing' || reading.finished(i,slot);
      button.classList.toggle('active',current);
      button.classList.toggle('done',!!finished);
      button.setAttribute('aria-current',current ? 'step' : 'false');
      $('.curation-stage-dot',button).textContent = finished ? '✓' : String(i + 1);
      $('.curation-stage-label',button).textContent = (active ? stageNames : labels)[i];
      const count = $('.curation-stage-count',button);
      if (i === 0 && active) count.textContent = instructions.length + '/' + instructions.length;
      if (i === 1) count.textContent = (later || listening ? steps.length : active ? steps.indexOf(step()) + 1 : state.completed.length) + '/' + steps.length;
      if (i === 2) count.textContent = later ? podcast.fullCount : podcast.counter(slot);
      if (i > 2) count.textContent = reading.counter(i,slot,later);
    });
  }
  function openPanel(title) {
    $('#s2-panel-title',panel).textContent = title;
    panelBody.replaceChildren();
    panel.showModal();
  }
  function ask() {
    const s = step();
    openPanel('需要更多協助');
    const label = node('label','','你的問題');
    const input = node('textarea');
    input.maxLength = 4000;
    input.value = state.drafts[s.id] || '';
    label.append(input);
    panelBody.append(node('strong','','2014 B1 · DF ' + s.page + ' · ' + s.label),
      node('p','',s.help || s.revision),label,node('small','','問題草稿只儲存在本機，不會傳送。'));
    input.oninput = () => { state.drafts[s.id] = input.value; save(); };
    input.focus();
  }
  function search() {
    openPanel('搜尋步驟及書籤');
    const input = node('input');
    input.type = 'search'; input.placeholder = '輸入頁碼、文件標題或關鍵字';
    input.setAttribute('aria-label', input.placeholder);
    const only = node('input'); only.type = 'checkbox';
    const label = node('label'); label.append(only,' 只顯示書籤');
    const list = node('div','s2-results');
    const filter = () => {
      list.replaceChildren();
      for (const s of steps) {
        const marked = state.bookmarks.includes(s.id);
        if (only.checked && !marked) continue;
        if (!['DF '+s.page,s.title,s.label,s.documentType].join(' ').toLowerCase().includes(input.value.toLowerCase().trim())) continue;
        const b = node('button','',(marked?'★ ':'') + s.order + ' · ' + s.label + ' · DF ' + s.page);
        b.onclick = () => { panel.close(); go(s.id); };
        list.append(b);
      }
      if (!list.childElementCount) list.textContent = '沒有符合的步驟';
    };
    input.oninput = only.onchange = filter;
    panelBody.append(input,label,list); filter(); input.focus();
  }
  function manageSave() {
    openPanel('資料分類 · 存檔 ' + slot);
    const select = node('select'); select.setAttribute('aria-label','選擇存檔');
    for (let i=1;i<=5;i++) select.add(new Option('存檔 ' + i,String(i),false,i===slot));
    const info = node('p','','各存檔獨立保留本章的分類、進度、問題與書籤。原卷筆記和第一章保持不變。');
    info.setAttribute('role','status');
    select.onchange = () => {
      save(); restoreSlot(Number(select.value)); panel.close(); render();
    };
    const now = node('button','','立即儲存');
    now.onclick = () => { info.textContent = save() ? '已儲存。' : '無法儲存，請匯出。'; };
    const download = node('button','','匯出');
    download.onclick = () => {
      const a = node('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(envelope())],{type:'application/json'}));
      a.download = lesson.lessonId + '-' + slot + '.json';
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href),1000);
    };
    const input = node('input'); input.type = 'file'; input.accept = '.json'; input.hidden = true;
    const upload = node('button','','匯入並取代此存檔');
    const currentSlot = slot;
    upload.onclick = () => input.click();
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (file.size > 512000) throw Error();
        const restored = migrate(JSON.parse(await file.text()));
        if (!panel.open || !active || slot !== currentSlot || !input.isConnected) return;
        state = restored; panel.close(); message = '已匯入存檔 ' + slot; render();
      } catch { info.textContent = '未能匯入。請選擇本試卷的有效資料分類存檔（500 KB 以內）。'; }
    };
    panelBody.append(select,info,now,download,upload,input);
  }

  // An authored source route survives rewind. A learner's later choice replaces it
  // only once its own document is reached. Page 8 deliberately has two holders.
  function stamp(target,values,animate) {
    let holder = $('.curation-file-stamps',target);
    if (!holder) {
      holder = node('span','curation-file-stamps s2-generated');
      target.append(holder);
    }
    const before = $$('[data-task]',holder).map(el => el.dataset.task);
    const marks = values.filter(v => tasks.includes(v) || v === 'pending');
    if (before.join() !== marks.join()) {
      holder.replaceChildren(...marks.map(t => {
        const mark = node('span','curation-file-stamp curation-file-stamp-' + t,t === 'pending' ? '?' : t);
        mark.dataset.task = t;
        mark.setAttribute('role','img');
        mark.setAttribute('aria-label',t === 'pending' ? '待核實' : '暫定：Task ' + t);
        if (animate && !before.includes(t)) mark.classList.add('curation-file-stamp-enter');
        return mark;
      }));
    }
    holder.hidden = !marks.length;
    holder.setAttribute('aria-label',marks.map(t => t==='pending'?'待核實':'Task '+t).join(' + ') || '暫不取材');
    target.classList.toggle('curation-has-file-stamps',!!marks.length);
    target.classList.toggle('s2-notes-only',values.includes('notes'));
  }
  function project(animate = false) {
    const current = step();
    for (const s of steps) {
      const target = targets.get(s.id);
      const reached = later || listening || s.order <= current.order;
      target.classList.toggle('s2-focused',!later && !listening && s === current);
      if (!s.field) {
        target.dataset.categoryHeading = s.label;
        target.dataset.categoryPage = 'DATA FILE · ' + String(s.page).padStart(2,'0') + ' / 10';
      }
      // Overview is a source route. Its fields do not inherit a document-level choice.
      const prior = s.field ? [] : tasks.filter(t => s.sourceReference.some(id => routeSteps.get(id)?.task === t));
      let marks = reached ? selected(s) : prior;
      if (s.overview && reached) {
        const shownFields = steps.filter(f => f.field && (later || listening || f.order <= current.order));
        marks = tasks.filter(t => shownFields.some(f => selected(f).includes(t)));
      }
      stamp(target,marks,animate && s === current);
    }
  }
  function clearProjection() {
    for (const s of steps) {
      const target = targets.get(s.id);
      delete target.dataset.categoryHeading;
      delete target.dataset.categoryPage;
      target.classList.remove('s2-focused','s2-notes-only');
      if (s.field) target.classList.remove('curation-has-file-stamps');
      $('.s2-generated',target)?.remove();
    }
    document.body.classList.remove('category-active');
    host.hideSpotlight();
  }
  function spotlight() {
    if (later) return reading.spotlight();
    if (listening) return podcast.spotlight();
    if (!active || !state.spotlight || !document.body.classList.contains('category-active')) return host.hideSpotlight();
    const rect = targets.get(step().id).getBoundingClientRect();
    const left = Math.max(0,rect.left-9), right = Math.min(innerWidth,rect.right+9);
    const top = Math.max(0,rect.top-9), bottom = Math.min(innerHeight,rect.bottom+9);
    if (bottom <= top || right <= left) return host.hideSpotlight();
    const boxes = [[0,0,innerWidth,top],[0,bottom,innerWidth,innerHeight-bottom],
      [0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top]];
    host.masks.forEach((mask,i) => {
      const [x,y,w,h] = boxes[i];
      Object.assign(mask.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
      mask.hidden = false;
    });
  }
  function focusSource() {
    const target = targets.get(step().id);
    if (target.closest('.paper-page').hidden) $('[data-filter="all"]').click();
    const top = rail.getBoundingClientRect().bottom + 22;
    const bottom = dock.getBoundingClientRect().width > innerWidth * .7 ? dock.getBoundingClientRect().top : innerHeight;
    const offset = top + Math.max(0,(bottom-top-target.offsetHeight)*.27);
    window.scrollBy({top:target.getBoundingClientRect().top-offset,behavior:'instant'});
    spotlight();
  }
  const syncChoices = () => {
    for (const check of $$('.curation-category-choices input',dock)) check.checked = selected(step()).includes(check.value);
  };
  function changeSelection(values) {
    state.selections[step().id] = cleanChoice(values) || ['pending'];
    syncChoices();
    project(true);
    spotlight();
    save();
  }
  function accept(s) {
    state.original[s.id] ??= [...selected(s)];
    state.selections[s.id] ??= [...selected(s)];
  }
  function go(id) {
    if (!known(id)) return;
    if (state.currentId !== id) accept(step());
    state.currentId = id;
    render();
  }
  function previous() {
    const index = steps.indexOf(step());
    if (index > 0) go(steps[index-1].id);
  }
  function next() {
    if (complete() && step() === steps.at(-1)) return listen();
    const s = step();
    accept(s);
    remember(state.completed,s.id);
    const following = steps[steps.indexOf(s)+1];
    if (following) go(following.id);
    else if (!complete()) go(steps.find(item => !state.completed.includes(item.id)).id);
    else render(false);
  }
  function updateBookmarks() {
    const marked = state.bookmarks.includes(step().id);
    const star = into('#curation-bookmark');
    star.setAttribute('aria-pressed',String(marked));
    star.setAttribute('aria-label',marked?'移除書籤':'加入書籤');
    star.textContent = marked ? '★' : '☆';
    const picks = into('#curation-bookmark-jump');
    const saved = host.instruction().bookmarks;
    const total = state.bookmarks.length + saved.length;
    picks.replaceChildren(new Option(total ? total+' 個書籤' : '選擇書籤',''));
    for (const id of state.bookmarks) picks.add(new Option('2 · ' + byId.get(id).label,id));
    for (const s of instructions) if (saved.includes(s.id)) picks.add(new Option('1 · ' + s.title,s.id));
  }
  function explanation() {
    const s = step();
    const box = into('#curation-explanation');
    box.replaceChildren();
    if (state.dialogue) box.append(node('p','s2-voice','Eddy　看這個標題，你會先怎樣分類？'));
    box.append(node('p','s2-process',s.initialExplanation),node('p','',s.verificationReminder));
  }
  function render(focus = true) {
    if (!active) return;
    if (!document.body.classList.contains('category-active')) {
      document.body.classList.add('category-active');
      host.prepareSources();
    }
    if (later) {
      project();
      reading.mount(slot,later,launchId,launchTask);
      launchId = launchTask = '';
      updateRail();
      return;
    }
    if (listening) {
      project();
      podcast.mount(slot);
      updateRail();
      return;
    }
    const s = step();
    const last = s === steps.at(-1);
    remember(state.visited,s.id);
    if (!s.overview) state.selections[s.id] ??= initial(s);
    updateRail();
    into('#curation-step-jump').value = s.id;
    updateBookmarks();
    into('#curation-spotlight').checked = state.spotlight;
    into('#s2-eddy').checked = state.dialogue;
    into('#curation-step-count').textContent = s.order+' / '+steps.length+' · '+state.completed.length+' 已完成';
    into('#curation-prev').disabled = s === steps[0];
    const forward = into('#curation-next');
    forward.disabled = false;
    forward.textContent = !last ? '下一步 →' : complete() ? '聆聽錄音 →' :
      steps.some(item => item !== s && !state.completed.includes(item.id)) ? '補看未完成 →' : '完成本章 ✓';
    into('#curation-source').textContent = 'Data File 第 '+s.page+' 頁 · '+s.documentType;
    into('#curation-title').textContent = (s.field ? '聆聽筆記表 · ' : '') + s.label;
    explanation();
    into('#s2-controls').hidden = !!s.overview;
    into('.curation-category-choices input[value="notes"]').parentElement.hidden = !s.field;
    into('#s2-revision').setAttribute('aria-expanded','false');
    into('#s2-reminder').hidden = true;
    into('#s2-reminder').textContent = s.revision;
    into('#s2-done').hidden = !last || !complete();
    into('#s2-done').textContent = complete() ? '資料分類完成。下一章會核對聆聽筆記，現在可回看或調整分類。' : '';
    syncChoices();
    project(true);
    into('.curation-content').scrollTop = 0;
    dock.scrollTop = 0;
    save();
    if (focus) focusSource(); else spotlight();
  }
  function bind() {
    const picker = into('#curation-step-jump');
    for (const s of steps) picker.add(new Option(s.order+' / '+steps.length+' · '+s.label,s.id));
    picker.onchange = () => go(picker.value);
    into('#curation-close').onclick = host.close;
    into('#curation-prev').onclick = previous;
    into('#curation-next').onclick = next;
    into('#curation-help').onclick = into('#s2-ask').onclick = ask;
    into('#s2-save').onclick = manageSave;
    into('#s2-search').onclick = search;
    into('#curation-spotlight').onchange = e => {
      state.spotlight = e.target.checked;
      if (state.spotlight) focusSource(); else host.hideSpotlight();
      save();
    };
    into('#s2-eddy').onchange = e => { state.dialogue = e.target.checked; explanation(); save(); };
    into('#curation-bookmark').onclick = () => {
      const id = step().id;
      state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(x => x !== id) : [...state.bookmarks,id];
      updateBookmarks(); save();
    };
    into('#curation-bookmark-jump').onchange = e => {
      const id = e.target.value;
      if (known(id)) go(id);
      else if (host.instruction().bookmarks.includes(id)) host.showInstructions(id);
    };
    into('#s2-revision').onclick = e => {
      const reminder = into('#s2-reminder');
      reminder.hidden = !reminder.hidden;
      e.currentTarget.setAttribute('aria-expanded',String(!reminder.hidden));
    };
    into('#s2-default').onclick = () => changeSelection(initial(step()));
    into('.curation-category-choices').onchange = e => {
      const value = e.target.value;
      if (!tasks.includes(value)) return changeSelection([value]);
      changeSelection($$('input:checked',e.currentTarget).map(el => el.value).filter(t => tasks.includes(t)));
    };
  }
  let bound = false;
  function mount() {
    if (active) return;
    active = true;
    dock.replaceChildren(...contentNodes);
    taskMap.replaceChildren(bank);
    taskMap.setAttribute('aria-label','三項寫作證據庫');
    if (!bound) { bind(); bound = true; }
  }
  // Project earlier chapters in full. Their actual cursors and choices stay intact.
  const podcast = window.createB1Podcast(window.EDMUND_2014_B1_PODCAST,{
    ...host, controlNodes:contentNodes, node, panel, panelBody, openPanel, updateRail,
    showCategories:enter, showData:() => advance('data'),
    switchSlot(n) { restoreSlot(n); save(); render(); },
    stampField(n,values) {
      const item = steps.find(s => s.field === n);
      stamp(targets.get(item.id),values || selected(item),true);
      if (n === 3) {
        const overview = steps.find(s => s.overview);
        const shown = steps.filter(s => s.field).flatMap(s => s === item && values ? values : selected(s));
        stamp(targets.get(overview.id),tasks.filter(t => shown.includes(t)),true);
      }
    }
  });
  const reading = window.createB1Reading({
    ...host, node, controlNodes:contentNodes, panel, panelBody, openPanel, updateRail, advance, listen,
    categories:steps,
    noteView:podcast.noteView,
    original(item) { return state.original[item.id] || selected(item); },
    selected,
    stamp(item,values,confirmed) {
      const target = targets.get(item.id);
      stamp(target,values,false);
      for (const badge of $$('.curation-file-stamp',target)) {
        const t = badge.dataset.task;
        const yes = confirmed.includes(t);
        badge.classList.toggle('b1-confirmed',yes);
        if (t !== 'pending') badge.setAttribute('aria-label',(yes?'已核實':'暫定')+' · Task '+t);
      }
    },
    switchSlot(n) { reading.unmount(); restoreSlot(n); save(); render(); }
  });
  function stopReading() {
    if (!later) return;
    reading.unmount();
    later = '';
    dock.replaceChildren(...contentNodes);
    taskMap.replaceChildren(bank);
  }
  function advance(chapter,id) {
    launchId=id;
    if (later === chapter) return;
    clearHint();
    stopListening();
    mount();
    later = chapter;
    save();
    render();
  }
  function stopListening() {
    if (!listening) return;
    podcast.unmount();
    listening = false;
    dock.replaceChildren(...contentNodes);
    taskMap.replaceChildren(bank);
  }
  function listen() {
    clearHint();
    stopReading();
    mount();
    listening = true;
    save();
    render();
  }
  function leave() {
    if (!active) return;
    if (panel.open) panel.close();
    stopReading();
    stopListening();
    clearProjection();
    active = false;
    save();
    dock.replaceChildren(...instructionNodes);
    taskMap.replaceChildren(...instructionCards);
    taskMap.setAttribute('aria-label','三項寫作任務地圖');
    updateRail(host.instruction().stageComplete);
  }
  function clearHint() {
    // Retain original Part 1 deep links until the learner explicitly changes stage.
    const url = new URL(location.href);
    if (url.searchParams.has('step') || url.searchParams.has('stage')) {
      url.searchParams.delete('stage');
      url.searchParams.delete('step');
      url.searchParams.delete('task');
      try { history.replaceState(history.state,'',url); } catch { /* file preview */ }
    }
  }
  function enter() {
    clearHint();
    stopReading();
    stopListening();
    mount();
    render();
  }
  function restore(params,explicitInstruction) {
    // URL hints are one-shot. A reload must follow subsequent navigation.
    const id = params.get('step');
    requested = known(id) || ['2','categorize'].includes(params.get('stage'));
    const direct = !requested && !explicitInstruction && ['3','podcast'].includes(params.get('stage'));
    const stage = params.get('stage');
    const chapter = reading.chapterFor(id) || ({4:'data',5:'writing',data:'data',writing:'writing'})[stage];
    if (!requested && !direct && !explicitInstruction &&
        (['data','writing'].includes(chapter) || (!stage && ['data','writing'].includes(savedStage)))) {
      requested = !!chapter;
      later = chapter || savedStage;
      launchId = id;
      launchTask = params.get('task');
      mount();
      save();
      if (requested) clearHint();
      return;
    }
    if (direct || (!requested && !explicitInstruction && !params.has('stage') && savedStage === 'podcast')) {
      requested = direct;
      listening = true;
      mount();
      save();
    }
    if (requested || (!explicitInstruction && !params.has('stage') && savedStage === 'categorize')) {
      if (known(id)) state.currentId = id;
      mount();
    }
    if (requested) {
      const url = new URL(location.href);
      url.searchParams.delete('stage');
      url.searchParams.delete('step');
      try { history.replaceState(history.state,'',url); } catch { /* file preview */ }
    }
  }
  stage1.onclick = () => { if (active) host.showInstructions(); };
  const stage3 = $('[data-stage="podcast"]',rail);
  stage3.disabled = false;
  stage3.onclick = () => { if (!listening) listen(); };
  for (const stage of ['data','writing']) {
    const tab = $('[data-stage="'+stage+'"]',rail);
    tab.disabled = false;
    tab.onclick = () => advance(stage);
  }
  stage2.onclick = enter;
  stage2.disabled = false;
  let resizeFrame;
  window.addEventListener('resize',() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (active && !later && !listening && !dock.hidden && !panel.open) focusSource();
    });
  });
  document.addEventListener('keydown',e => {
    if (!active || later || listening || panel.open || dock.hidden || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey ||
        e.target.matches('input, select, textarea, [contenteditable]')) return;
    if (e.key === 'Escape') host.close();
    if (e.key === 'ArrowLeft') { e.preventDefault(); previous(); }
    if (e.key === 'ArrowRight' && !into('#curation-next').disabled) { e.preventDefault(); next(); }
  });
  // Preserve the facsimile filter. A new step will return to the source if hidden.
  // Each interaction commits immediately. A stale tab must not rewrite another
  // tab's newer choice on pagehide.
  const api = {get active(){return active;},get requested(){return requested;},
    enter,leave,render,restore,updateRail,spotlight,
    onClose() { if (active) { if (panel.open) panel.close(); if (listening) podcast.unmount(); if (later) reading.unmount(); save(); clearProjection(); } }
  };
  return api;
};
