export const READING_FEEDBACK_HIGHLIGHTS = ['yellow', 'orange', 'blue', 'green', 'red'];
export const READING_FEEDBACK_MASCOTS = ['eddy', 'phoebe', 'elsie', 'noir', 'celeste'];

const cleanHighlight = (value) => READING_FEEDBACK_HIGHLIGHTS.includes(String(value || '')) ? String(value) : '';

export function normalizeReadingRuns(textValue, runsValue) {
  const text = String(textValue || '');
  return (Array.isArray(runsValue) ? runsValue : []).flatMap((run) => {
    const start = Number(run?.start); const end = Number(run?.end); const highlight = cleanHighlight(run?.highlight);
    return Number.isInteger(start) && Number.isInteger(end) && start >= 0 && end > start && end <= text.length && highlight
      ? [{ start, end, highlight }] : [];
  }).sort((a, b) => a.start - b.start || a.end - b.end);
}

export function renderReadingRichText(container, textValue, runsValue) {
  const text = String(textValue || ''); const runs = normalizeReadingRuns(text, runsValue);
  container.replaceChildren(); let cursor = 0;
  runs.forEach((run) => {
    if (run.start < cursor) return;
    if (run.start > cursor) container.append(document.createTextNode(text.slice(cursor, run.start)));
    const mark = document.createElement('mark'); mark.dataset.highlight = run.highlight; mark.textContent = text.slice(run.start, run.end); container.append(mark);
    cursor = run.end;
  });
  if (cursor < text.length) container.append(document.createTextNode(text.slice(cursor)));
  if (!text) container.append(document.createElement('br'));
}

export function readReadingRichText(editor) {
  let text = ''; const runs = [];
  const walk = (node, activeHighlight = '') => {
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.nodeValue || ''; const start = text.length; text += value;
      if (activeHighlight && value.length) {
        const previous = runs.at(-1);
        if (previous?.highlight === activeHighlight && previous.end === start) previous.end += value.length;
        else runs.push({ start, end: start + value.length, highlight: activeHighlight });
      }
      return;
    }
    if (!(node instanceof Element)) return;
    const explicit = node.dataset.highlight;
    const next = explicit === 'clear' ? '' : cleanHighlight(explicit) || activeHighlight;
    node.childNodes.forEach((child) => walk(child, next));
    if (node.tagName === 'DIV' || node.tagName === 'P' || node.tagName === 'BR') {
      if (text && !text.endsWith('\n')) text += '\n';
    }
  };
  editor.childNodes.forEach((node) => walk(node));
  text = text.replace(/\n+$/u, '');
  return { text, runs: normalizeReadingRuns(text, runs) };
}

export function applyReadingHighlight(editor, highlightValue) {
  const selection = window.getSelection();
  if (!selection?.rangeCount || selection.isCollapsed) return false;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return false;
  const wrapper = document.createElement(highlightValue ? 'mark' : 'span');
  wrapper.dataset.highlight = cleanHighlight(highlightValue) || 'clear';
  try { wrapper.append(range.extractContents()); range.insertNode(wrapper); }
  catch { return false; }
  selection.removeAllRanges(); const next = document.createRange(); next.selectNodeContents(wrapper); selection.addRange(next);
  return true;
}

export function createReadingHighlightToolbar(editor, { onMissingSelection } = {}) {
  const bar = document.createElement('div'); bar.className = 'reading-rich-toolbar';
  const label = document.createElement('span'); label.textContent = '選取文字後加上螢光標記'; bar.append(label);
  READING_FEEDBACK_HIGHLIGHTS.forEach((name) => {
    const button = document.createElement('button'); button.type = 'button'; button.className = `reading-highlight-button is-${name}`;
    button.dataset.readingHighlight = name; button.title = `${name} highlight`; button.setAttribute('aria-label', `${name} 螢光標記`);
    button.addEventListener('pointerdown', (event) => event.preventDefault());
    button.addEventListener('click', () => { if (!applyReadingHighlight(editor, name)) onMissingSelection?.(); }); bar.append(button);
  });
  const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'reading-highlight-clear'; clear.textContent = '清除標記';
  clear.addEventListener('pointerdown', (event) => event.preventDefault());
  clear.addEventListener('click', () => { if (!applyReadingHighlight(editor, '')) onMissingSelection?.(); }); bar.append(clear);
  return bar;
}

export function createReadingHorseBadge(index, label = '') {
  const badge = document.createElement('span'); badge.className = 'reading-horse-badge';
  const mascot = READING_FEEDBACK_MASCOTS[index % READING_FEEDBACK_MASCOTS.length];
  const image = document.createElement('img'); image.src = `https://edmund-site-assets.edmundeducation.workers.dev/site-assets/v1/assets/writing-submission/mascot-heads/${mascot}.png?v=20261204-reading`; image.alt = ''; image.loading = 'lazy';
  const number = document.createElement('b'); number.textContent = String(index + 1); badge.append(image, number);
  badge.setAttribute('aria-label', label || `第 ${index + 1} 題`); return badge;
}
