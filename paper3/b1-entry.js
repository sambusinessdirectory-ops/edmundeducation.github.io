(() => {
  'use strict';
  const link = document.querySelector('a.b1-complete');
  if (!link) return;
  const query = new URLSearchParams(location.search);
  if (query.get('curation') === '1' && !query.has('legacy') && !query.has('blank') && !location.hash) {
    const url = new URL(link.href);
    for (const key of ['stage','step','task','release']) {
      if (query.has(key)) url.searchParams.set(key,query.get(key));
    }
    location.replace(url.href);
    return;
  }
  // Retain earlier guided readers and distinguish them from the full lesson.
  const button = document.querySelector('#curation-toggle,#curation-launch,#b1-curation-launch');
  if (button) {
    const label = () => {
      if (/^✦?\s*Super Curation$/i.test(button.textContent.trim())) {
        button.textContent = document.body.dataset.reader === '2013-b1' ? '初版 · 指示及分類' : '初版 · 任務指示';
      }
    };
    label();
    new MutationObserver(label).observe(button,{childList:true,characterData:true,subtree:true});
  }
})();
