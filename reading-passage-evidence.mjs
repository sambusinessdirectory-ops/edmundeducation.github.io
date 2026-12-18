// Reference the unmodified English paragraph. The source is shared across
// submissions, so all annotations live in the active feedback, never on it.
function referenceCandidates(row) {
  if (Array.isArray(row.passageRefs)) return row.passageRefs;
  // For older comments, use only explicit evidence and marked quotations
  // that can be located unambiguously. Never infer a misreading from colour.
  const quotes = [row.evidence];
  for (const run of row.feedbackRuns || []) {
    if (run.highlight === 'yellow') quotes.push(String(row.feedback || '').slice(run.start, run.end));
  }
  for (const match of String(row.feedback || '').matchAll(/“([^”\n]+)”/gu)) quotes.push(match[1]);
  return [...new Set(quotes)].filter(q => typeof q === 'string' && /\w+\s+\w+/.test(q))
    .map(quote => ({ quote: quote.trim() }));
}

export function passageReferences(submission, source) {
  const paragraphs = (source?.paragraphs || []).map(p => String(p.text || ''));
  const feedback = new Map((submission?.feedback?.questionFeedback || []).map(row => [row.key, row]));
  const result = [];
  function collect(row, label) {
    if (!row) return;
    for (const ref of referenceCandidates(row)) {
      const quote = ref?.quote;
      if (typeof quote !== 'string' || !quote.trim()) continue;
      const possible = ref.kind === 'possible';
      const locations = Number.isInteger(ref.paragraph) ? [ref.paragraph] : paragraphs.keys();
      let found;
      for (const index of locations) {
        const paragraph = paragraphs[index] || '';
        const start = paragraph.indexOf(quote);
        if (start < 0) continue;
        if (found || paragraph.indexOf(quote, start + 1) >= 0) { found = null; break; }
        found = { index, start, end: start + quote.length, label, possible };
      }
      if (found) result.push(found);
    }
  }
  for (const question of submission?.questions || []) {
    const row = feedback.get(question.key);
    if (!row) continue;
    const label = 'Q' + question.number;
    collect(row, label);
    for (const part of row.partFeedback || []) collect(part, label + '(' + part.key + ')');
  }
  return result;
}

// Split at each quote boundary. A shared word can be evidence for one
// question and a possible distraction for another without duplicating text.
export function passageSegments(refs) {
  const points = [...new Set(refs.flatMap(ref => [ref.start, ref.end]))].sort((a,b) => a - b);
  const segments = [];
  for (let i = 1; i < points.length; i++) {
    const start = points[i-1], end = points[i];
    const covering = refs.filter(ref => ref.start <= start && ref.end >= end);
    if (!covering.length) continue;
    const positive = covering.some(ref => !ref.possible);
    const negative = covering.some(ref => ref.possible);
    const kind = positive && negative ? 'shared' : negative ? 'possible' : 'evidence';
    const labels = covering.filter(ref => ref.start === start);
    // A reference can continue through a second question's highlighted range.
    const targets = [...new Set(covering.map(ref => ref.label))];
    segments.push({ start, end, kind, labels, targets });
  }
  return segments;
}

function paintParagraph(node, references, jumpToAnswer) {
  const original = node.textContent;
  node.classList.toggle('has-passage-refs', references.length > 0);
  node.replaceChildren();
  let cursor = 0;
  for (const segment of passageSegments(references)) {
    const { start, end, kind, labels } = segment;
    if (start > cursor) node.append(original.slice(cursor, start));
    const mark = document.createElement('mark');
    mark.className = 'passage-quote';
    mark.dataset.kind = kind;
    mark.title = '查看學生答案與評語 · ' + segment.targets.join('、');
    mark.addEventListener('click', event => {
      const tag = event.target.closest('.passage-quote-label');
      const selection = window.getSelection();
      if (!tag && selection && !selection.isCollapsed && node.contains(selection.anchorNode)) return;
      jumpToAnswer(tag ? [tag.dataset.label] : segment.targets);
    });
    const phrase = original.slice(start, end);
    if (labels.length) {
      // Keep each set of labels above the start of its quote. The inline
      // grid reserves their width so adjacent labels never cover each other.
      const anchor = document.createElement('span');
      anchor.className = 'passage-quote-start';
      const tags = document.createElement('span');
      tags.className = 'passage-quote-labels';
      const used = new Set();
      for (const { label, possible } of labels) {
        const description = label + (possible ? ' 可能誤讀' : ' 答題依據');
        if (used.has(description)) continue;
        used.add(description);
        const tag = document.createElement('button');
        tag.type = 'button';
        tag.className = 'passage-quote-label';
        tag.dataset.label = label;
        tag.dataset.kind = possible ? 'possible' : 'evidence';
        tag.title = description + ' · 前往學生答案與評語';
        tag.setAttribute('aria-label', tag.title);
        tags.append(tag);
      }
      const words = document.createElement('span');
      // Reserve a few whole words under a long tag or a cluster of tags,
      // so short articles such as "a" do not acquire a large following gap.
      const target = labels.reduce((size, ref) => size + ref.label.length + 1, 0);
      let lead = '';
      for (const match of phrase.matchAll(/\S+/gu)) {
        lead = phrase.slice(0, match.index + match[0].length);
        if (lead.length >= target) break;
      }
      words.textContent = lead;
      anchor.append(words, tags);
      mark.append(anchor, phrase.slice(lead.length));
    } else {
      mark.textContent = phrase;
    }
    node.append(mark);
    cursor = end;
  }
  node.append(original.slice(cursor));
}

function chooseAnswer(labels, onJump) {
  if (labels.length === 1) return onJump(labels[0]);
  const dialog = document.createElement('dialog');
  dialog.className = 'passage-jump-dialog';
  dialog.setAttribute('aria-label', '選擇題號');
  const title = document.createElement('strong');
  title.textContent = '查看哪一題的答案與評語？';
  const choices = document.createElement('div');
  for (const label of labels) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      dialog.close();
      onJump(label);
    });
    choices.append(button);
  }
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = '取消';
  cancel.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.append(title, choices, cancel);
  document.body.append(dialog);
  dialog.showModal();
}

export function createPassageEvidence(windowNode, onJump) {
  const toggle = windowNode.querySelector('[data-toggle-passage-evidence]');
  const legend = windowNode.querySelector('[data-passage-evidence-legend]');
  const filter = legend.querySelector('select');
  const body = windowNode.querySelector('[data-reading-passage-content]');
  let refs = [];
  let enabled = true;
  function render() {
    const copies = [...body.querySelectorAll('.reading-feedback-passage-copy')];
    const top = body.getBoundingClientRect().top;
    const current = copies.find(node => node.getBoundingClientRect().bottom > top);
    const before = current?.getBoundingClientRect();
    const fraction = before?.height ? Math.max(0, (top - before.top) / before.height) : 0;
    const visible = enabled && refs.length > 0;
    toggle.setAttribute('aria-pressed', String(visible));
    toggle.textContent = visible ? '隱藏標示' : '顯示標示';
    legend.hidden = !visible;
    copies.forEach((node, index) => {
      const active = visible ? refs.filter(ref => ref.index === index && (!filter.value || ref.label === filter.value)) : [];
      if (active.length || node.classList.contains('has-passage-refs')) {
        paintParagraph(node, active, labels => chooseAnswer(labels, onJump));
      }
    });
    if (fraction) {
      const after = current.getBoundingClientRect();
      body.scrollTop += after.top - top + fraction * after.height;
    }
  }
  toggle.addEventListener('click', () => { enabled = !enabled; render(); });
  filter.addEventListener('change', () => {
    render();
    const first = body.querySelector('.passage-quote');
    if (filter.value && first) body.scrollTop += first.getBoundingClientRect().top - body.getBoundingClientRect().top - 52;
  });
  return {
    open(submission, source) {
      refs = passageReferences(submission, source);
      enabled = true;
      toggle.hidden = !refs.length;
      filter.replaceChildren(new Option('全部題號', ''));
      for (const label of new Set(refs.map(ref => ref.label))) filter.add(new Option(label, label));
      body.scrollTop = 0;
      render();
    }
  };
}
