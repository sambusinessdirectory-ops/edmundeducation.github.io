const sourceCache = new Map();
const value = (input) => String(input ?? '');

function create(tag, className = '', text = '') {
  const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node;
}

function appendFigure(container, figure, className = 'reading-feedback-source-figure') {
  if (!figure?.src) return;
  const frame = create('figure', className); const image = document.createElement('img'); image.src = value(figure.src); image.alt = value(figure.alt || figure.caption); image.loading = 'lazy'; frame.append(image);
  if (figure.caption) frame.append(create('figcaption', '', figure.caption)); container.append(frame);
}

function appendTable(container, table) {
  if (!Array.isArray(table?.rows) || !table.rows.length) return;
  const scroll = create('div', 'reading-feedback-source-table-scroll'); const element = create('table', `reading-feedback-source-table${table.flow ? ' is-flow' : ''}${table.compact ? ' is-compact' : ''}`);
  if (table.caption) element.append(create('caption', '', table.caption)); const body = document.createElement('tbody');
  table.rows.forEach((row) => {
    const tr = document.createElement('tr'); (Array.isArray(row) ? row : []).forEach((raw) => {
      const cell = typeof raw === 'string' ? { text: raw } : (raw || {}); const td = document.createElement(cell.header ? 'th' : 'td');
      if (Number(cell.colSpan) > 1) td.colSpan = Number(cell.colSpan); if (Number(cell.rowSpan) > 1) td.rowSpan = Number(cell.rowSpan);
      if (cell.text) td.append(document.createTextNode(value(cell.text)));
      const parts = Array.isArray(cell.parts) ? cell.parts : cell.part ? [cell.part] : [];
      parts.forEach((part) => td.append(create('span', 'reading-feedback-source-blank', value(part)))); tr.append(td);
    }); body.append(tr);
  }); element.append(body); scroll.append(element); container.append(scroll);
}

export async function loadReadingSubmissionSource(submission) {
  const sourceId = value(submission?.sourceId).trim(); const system = value(submission?.system).toLowerCase();
  if (!sourceId || !['dse', 'ielts'].includes(system)) return null;
  const key = `${system}:${sourceId}`; if (sourceCache.has(key)) return sourceCache.get(key);
  const path = system === 'dse' ? `dse-reading-data/${encodeURIComponent(sourceId)}.json` : `reading-comprehension-data/${encodeURIComponent(sourceId)}.json`;
  const promise = fetch(path).then((response) => {
    if (!response.ok) throw new Error('Reading source unavailable'); return response.json();
  }).then((data) => data?.id === sourceId && Array.isArray(data.questions) ? data : null).catch(() => null);
  sourceCache.set(key, promise); return promise;
}

export function questionSource(source, number) {
  return source?.questions?.find((item) => Number(item.number) === Number(number)) || null;
}

export function applyReadingSubmissionTranslation(source, translation) {
  if (!source || !translation || translation.articleId !== source.id || translation.locale !== 'zh-Hant' || !Array.isArray(translation.paragraphs) || translation.paragraphs.length !== source.paragraphs?.length) return false;
  if (!source.paragraphs.every((paragraph, index) => {
    const copy = translation.paragraphs[index];
    return Number(copy?.number) === Number(paragraph.number) && copy.source === paragraph.text && typeof copy.translation === 'string' && copy.translation.trim();
  })) return false;
  source.paragraphs.forEach((paragraph, index) => { paragraph.translation = translation.paragraphs[index].translation; });
  source.titleTranslation = translation.title || ''; source.headingTranslation = translation.heading || ''; return true;
}

export function appendReadingQuestionStructure(container, question) {
  if (!question) return;
  const figures = question.figures || (question.figure ? [question.figure] : []);
  if (!question.figuresAfterControls) figures.forEach((figure) => appendFigure(container, figure));
  if (question.optionBank) {
    const bank = create('section', 'reading-feedback-option-bank');
    (Array.isArray(question.optionBank) ? question.optionBank : [question.optionBank]).forEach((option) => bank.append(create('span', '', value(option)))); container.append(bank);
  }
  (question.tables || []).forEach((table) => appendTable(container, table));
  if (!question.tables?.length && Array.isArray(question.options) && question.options.length) {
    const choices = create('ol', 'reading-feedback-source-options'); choices.type = 'A';
    question.options.forEach((raw) => { const option = typeof raw === 'string' ? raw : raw?.label || raw?.value; choices.append(create('li', '', value(option))); }); container.append(choices);
  }
  if (question.figuresAfterControls) figures.forEach((figure) => appendFigure(container, figure));
}

export function usefulReadingInstruction(value) {
  return /^answer every question using the passage\.?$/i.test(String(value || '').trim()) ? '' : value;
}

export function appendReadingGroupIntro(container, source, question) {
  if (!source || !question?.group) return;
  const section = create('section', 'reading-feedback-group-intro'); const heading = source.instructions?.[question.group];
  if (usefulReadingInstruction(heading)) section.append(create('strong', '', value(heading)));
  const group = source.questionGroups?.find((item) => item.id === question.group);
  if (usefulReadingInstruction(group?.text)) section.append(create('p', '', value(group.text)));
  if (section.childNodes.length) container.append(section);
}

export function appendReadingPassage(container, source) {
  container.replaceChildren();
  if (!source) { container.append(create('p', 'reading-submission-empty', '暫時未能載入原文。')); return; }
  if (source.sourceLabel) container.append(create('p', 'eyebrow', source.sourceLabel));
  if (source.sourceHeading) container.append(create('h3', '', source.sourceHeading));
  if (source.sourceImage) appendFigure(container, source.sourceImage, 'reading-feedback-passage-figure');
  (source.paragraphs || []).forEach((paragraph) => {
    const section = create('section', 'reading-feedback-passage-paragraph');
    section.append(create('strong', '', value(paragraph.label || paragraph.number)));
    (paragraph.images || (paragraph.image ? [paragraph.image] : [])).forEach((figure) => appendFigure(section, figure, 'reading-feedback-passage-figure'));
    const copy = create('p', 'reading-feedback-passage-copy', paragraph.text); section.append(copy);
    if (paragraph.translation) { const translated = create('p', 'reading-feedback-passage-translation', paragraph.translation); translated.lang = 'zh-Hant'; translated.hidden = true; section.append(translated); }
    if (paragraph.table) appendTable(section, paragraph.table); container.append(section);
  });
}
