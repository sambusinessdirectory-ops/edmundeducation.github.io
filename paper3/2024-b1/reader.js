(() => {
  'use strict';
  const all = selector => [...document.querySelectorAll(selector)];
  const key = 'edmund-paper3-native-2024-b1-v1';
  const fields = all('[data-note]');
  const checks = all('[data-read]');
  const pages = all('.paper-page');
  const filters = all('[data-filter]');
  const zh = document.querySelector('#toggle-zh');
  const status = document.querySelector('#save-status');
  const progress = document.querySelector('#progress');
  let timer, dirty = false, saved = {};
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}');
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error();
    saved = value;
  } catch {
    status.textContent = '未能讀取儲存紀錄。仍可在本頁練習，請列印備份。';
  }
  for (const field of fields) {
    const value = saved['note-' + field.dataset.note];
    if (typeof value === 'string') field.value = value;
  }
  for (const box of checks) box.checked = saved['read-' + box.dataset.read] === true;
  zh.checked = saved.zh !== false;

  function update() {
    document.body.classList.toggle('hide-zh', !zh.checked);
    progress.textContent = checks.filter(box => box.checked).length + ' / ' + pages.length;
    for (const task of ['6','7']) {
      const total = fields.filter(f => f.dataset.task === task)
        .reduce((count, f) => count + (f.value.match(/\S+/gu) || []).length, 0);
      for (const out of all('[data-total="' + task + '"]')) {
        out.textContent = '任務 ' + task + ' · 兩頁正文合計 ' + total + ' words';
      }
    }
  }

  function persist() {
    clearTimeout(timer);
    if (!dirty) return;
    const data = {zh: zh.checked};
    for (const field of fields) data['note-' + field.dataset.note] = field.value;
    for (const box of checks) data['read-' + box.dataset.read] = box.checked;
    try {
      localStorage.setItem(key, JSON.stringify(data));
      dirty = false;
      status.textContent = '已儲存於此瀏覽器，不會自動上傳或交卷。';
    } catch {
      status.textContent = '儲存失敗。請勿關閉頁面，請列印備份。';
    }
  }
  for (const field of [...fields, ...checks, zh]) {
    field.addEventListener('input', () => {
      dirty = true;
      update();
      clearTimeout(timer);
      timer = setTimeout(persist, 200);
    });
    field.addEventListener('change', () => { dirty = true; update(); persist(); });
  }
  window.addEventListener('pagehide', persist);
  document.addEventListener('visibilitychange', () => { if (document.hidden) persist(); });

  function filter(kind) {
    for (const page of pages) page.hidden = kind !== 'all' && page.dataset.kind !== kind;
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === kind));
  }
  function reveal(hash) {
    const page = pages.find(p => '#' + p.id === hash.split(':~:')[0]);
    if (!page) return;
    if (page.hidden) filter('all');
    for (const link of all('aside nav a')) {
      if (link.hash === '#' + page.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    page.tabIndex = -1;
    page.focus({preventScroll:true});
    page.scrollIntoView({block:'start'});
  }
  for (const button of filters) button.addEventListener('click', () => {
    filter(button.dataset.filter);
    const hash = '#' + pages.find(page => !page.hidden).id;
    history.replaceState(null, '', hash);
    reveal(hash);
  });
  for (const link of all('a[href^="#page-"]')) link.addEventListener('click', () => {
    if (link.hash === location.hash) reveal(link.hash);
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
  // Print mirrors allow long responses to flow across paper boundaries.
  function clearPrint() {
    for (const mirror of all('.print-value')) mirror.remove();
    document.body.classList.remove('printing');
  }
  window.addEventListener('beforeprint', () => {
    persist();
    clearPrint();
    for (const field of fields) {
      const mirror = document.createElement('span');
      mirror.className = 'print-value';
      mirror.textContent = field.value;
      if (field.dataset.task) mirror.style.setProperty('--lines', field.rows);
      field.after(mirror);
    }
    document.body.classList.add('printing');
  });
  window.addEventListener('afterprint', clearPrint);
  document.querySelector('#print-reader').addEventListener('click', () => {persist(); window.print();});
  update();
  if (location.hash) requestAnimationFrame(() => reveal(location.hash));
})();
