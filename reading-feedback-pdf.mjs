import { appendReadingPassage } from './reading-submission-source.mjs?v=20261219-review1';
import { passageReferences, passageSegments } from './reading-passage-evidence.mjs?v=20261219-review1';

const css = `
  @page { size:A4 portrait; margin:0 }
  * { box-sizing:border-box }
  body { margin:0; color:#232447; background:#eceef5; font:11.5pt/1.59 Georgia,"Songti TC",serif; print-color-adjust:exact; -webkit-print-color-adjust:exact }
  a { color:inherit; text-decoration:none }
  nav,header,footer,h1,h2,h3,.tag,.grade,.legend,.contents,.part,.kicker,.translation-title { font-family:system-ui,"PingFang TC",sans-serif }
  nav { position:sticky;top:0;z-index:2;background:#23244d;color:white;padding:12px;text-align:center;font-size:14px }
  nav button { padding:8px 17px;margin-left:12px;background:#ffe1aa;border:0;border-radius:20px;font-weight:bold;cursor:pointer }
  .sheet { width:210mm;height:296.7mm;background:white;padding:12mm 14mm 10mm;margin:18px auto;display:flex;flex-direction:column;break-after:page }
  .sheet:last-child { break-after:auto }
  .sheet,.part { scroll-margin-top:64px }
  header,footer { display:flex;justify-content:space-between;align-items:center;gap:14px;font-size:9pt;font-weight:600;flex:none }
  header { border-bottom:2px solid #272757;padding:0 0 8px;margin-bottom:13px }
  header b { font:700 15pt Georgia;letter-spacing:.5px }
  header span { text-align:right;color:#9d460e }
  footer { border-top:1px solid #d3d3df;margin-top:10px;padding-top:8px }
  footer span { flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#575775 }
  footer a { color:white;background:#282954;border-radius:18px;padding:5px 14px }
  main { flex:1;min-height:0;display:flow-root;overflow-wrap:anywhere }
  main>* { margin:0 0 9px }
  main>:last-child { margin-bottom:0 }
  h1 { font-size:19pt;line-height:1.27 }
  h2 { font-size:15pt;line-height:1.35 }
  h3,.part,.kicker { font-weight:700;color:#a04408;font-size:10pt }
  .question-head { display:flex;align-items:center;justify-content:space-between;background:#272757;color:white;border-radius:10px;padding:11px 15px }
  .grade { font-size:10pt;font-weight:700;padding:4px 10px;border-radius:15px;background:#edeef5;color:#4e506c }
  [data-grade=correct] { background:#d5f3df;color:#0a5634 }
  [data-grade=partial] { background:#fff1a8;color:#654400 }
  [data-grade=wrong] { background:#ffd1cf;color:#891822 }
  .legend { display:flex;gap:16px;font-size:10pt;margin-bottom:17px }
  .legend mark { padding:2px 9px }
  .reading-feedback-passage-copy,.reading-feedback-passage-translation,.prompt,.answer,.analysis,.skill,.practice,.overall,.context,.group { white-space:pre-wrap }
  .reading-feedback-passage-copy { line-height:1.7 }
  .reading-feedback-passage-translation,.analysis,.overall,.group { padding:11px 14px;background:#fff5e5;border-left:3px solid #ef8025;border-radius:0 10px 10px 0 }
  .reading-feedback-passage-paragraph>* { margin:0 0 9px }
  .reading-feedback-passage-translation { font-size:11pt;margin-bottom:17px;color:#34385c }
  mark { color:inherit;border-radius:2px;box-decoration-break:clone;-webkit-box-decoration-break:clone }
  [data-highlight=red],.possible { background:#ffc7c7 }
  [data-highlight=yellow],.evidence { background:#fff1a8 }
  [data-highlight=orange] { background:#ffd3a1 }
  [data-highlight=green] { background:#d5f2d5 }
  [data-highlight=blue] { background:#cfe6ff }
  .shared { background:linear-gradient(#ffe98c 70%,#ffacad 70%) }
  .anchor { display:inline-grid;vertical-align:baseline;padding-top:15px;line-height:1.3;max-width:100% }
  .anchor>span { grid-area:1/1 }
  .tags { position:relative;top:-16px;align-self:start;height:0;white-space:nowrap;display:flex;gap:3px;width:max-content }
  .tag { font-weight:700;font-size:8pt;line-height:14px;height:14px;border-radius:4px;padding:0 4px;color:#6f4000;border:1px solid #e2aa31 }
  .tag.possible { color:#922634;border-color:#e97780 }
  .contents { display:grid;grid-template-columns:1fr 1fr;gap:9px 14px;margin:18px 0 }
  .contents a { display:flex;gap:9px;align-items:center;padding:8px 10px;border:1px solid #dcdeea;border-radius:10px;font-size:11pt }
  .contents a b { margin-left:auto }
  .prompt,.context,.reading-feedback-option-bank,.reading-feedback-source-options { background:#f3f4fa;border-radius:10px;padding:10px 14px }
  .reading-feedback-source-options { list-style:none }
  .reading-feedback-source-options li+li { margin-top:4px }
  .reading-feedback-option-bank span { display:block }
  .reading-feedback-source-blank { display:inline-block;border-bottom:1px solid #555;padding:0 8px;margin:0 4px }
  .answer { padding:10px 13px;border:1px solid #d8d9e6;border-radius:9px }
  .skill,.practice { border:1px solid #e7d9be;border-radius:12px;padding:12px 15px }
  .practice { background:#e7f3ff;border-color:#a6caee }
  .practice .kicker { color:#185da3 }
  .part { color:#272757;font-size:11pt;border-top:1px solid #e4e5ed;padding-top:9px }
  .kicker { display:block;margin-bottom:5px }
  .reading-submission-answer-result { font:bold 10pt system-ui }
  table { width:100%;border-collapse:collapse;font-size:10pt;table-layout:fixed }
  td,th { border:1px solid #d4d5de;text-align:left;padding:6px }
  th { background:#eff1f7 }
  figure { text-align:center }
  .figure-image { display:block;margin:0 auto;max-height:155mm;max-width:100%;object-fit:contain }
  @media print { nav {display:none} body {background:white} .sheet {margin:0} }
`;

const grades = { correct:'全部正確', partial:'部分正確', wrong:'答錯' };

function node(doc, name, className = '', content = '') {
  const el = doc.createElement(name);
  el.className = className;
  el.textContent = content;
  return el;
}

function gradeBadge(doc, grade) {
  const badge = node(doc, 'span', 'grade', grades[grade] || '未評分');
  badge.dataset.grade = grade;
  return badge;
}

// Build from the complete submission, independently of the floating window,
// its active evidence filter and the currently visible question cards.
function annotate(copy, refs) {
  const doc = copy.ownerDocument;
  const text = copy.textContent;
  copy.replaceChildren();
  let cursor = 0;
  for (const {start, end, kind, labels} of passageSegments(refs)) {
    copy.append(text.slice(cursor, start));
    const mark = node(doc, 'mark', kind);
    let phrase = text.slice(start, end);
    if (labels.length) {
      const anchor = node(doc, 'span', 'anchor');
      const tags = node(doc, 'span', 'tags');
      for (const {label, possible} of labels) {
        const tag = node(doc, 'a', 'tag ' + (possible ? 'possible' : 'evidence'), label);
        tag.href = '#answer-' + label;
        tags.append(tag);
      }
      let first = '';
      for (const word of phrase.matchAll(/\s*\S+/gu)) {
        first += word[0];
        if (first.length >= Math.ceil(tags.textContent.length * .85)) break;
      }
      anchor.append(node(doc, 'span', '', first), tags);
      mark.append(anchor);
      phrase = phrase.slice(first.length);
    }
    mark.append(phrase);
    copy.append(mark);
    cursor = end;
  }
  copy.append(text.slice(cursor));
}

// Split only between complete words, CJK characters or lines. DOM ranges
// keep all highlight spans, links and punctuation on the correct text.
function splitBlock(block, fits) {
  const doc = block.ownerDocument;
  const walker = doc.createTreeWalker(block, 4);
  const points = [];
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (text.parentElement.closest('.anchor,.kicker')) continue;
    for (const match of text.data.matchAll(/\s+|[\u3000-\u9fff，。！？]/gu)) {
      points.push([text, match.index + match[0].length]);
    }
  }
  const range = doc.createRange();
  range.selectNodeContents(block);
  const head = block.cloneNode(false);
  block.before(head);
  block.hidden = true;
  let low = -1, high = points.length;
  while (high - low > 1) {
    const mid = Math.floor((high + low) / 2);
    range.setEnd(...points[mid]);
    head.replaceChildren(range.cloneContents());
    if (fits()) low = mid;
    else high = mid;
  }
  block.hidden = false;
  if (low < 0) { head.remove(); return false; }
  // Prefer the last complete sentence close to the measured page break.
  for (let i = low; i >= Math.max(0, low - 45); i--) {
    const [t, end] = points[i];
    if (/[。！？\n]$/u.test(t.data.slice(0, end))) { low = i; break; }
  }
  range.setEnd(...points[low]);
  head.replaceChildren(range.extractContents());
  if (!head.textContent.trim() || !block.textContent.trim()) throw new Error('未能完成分頁，請重新匯出。');
  block.removeAttribute('id');
  block.remove();
  return true;
}
function paginator(doc, title) {
  const pages = [];
  let body, section, heading;
  const fits = () => body.scrollHeight <= body.clientHeight;
  function start(name, caption = '') {
    section = name;
    heading = caption;
    const sheet = node(doc, 'section', 'sheet');
    const header = node(doc, 'header');
    header.append(node(doc, 'b', '', 'EdmundEducation'), node(doc, 'span', '', name));
    body = node(doc, 'main');
    const footer = node(doc, 'footer');
    const back = node(doc, 'a', '', '返回目錄 ↑');
    back.href = '#catalogue';
    footer.append(node(doc, 'span', '', title), node(doc, 'b'), back);
    sheet.append(header, body, footer);
    doc.body.append(sheet);
    pages.push(sheet);
    if (caption) body.append(node(doc, 'h3', '', caption));
    return sheet;
  }

  function put(block, reserve = 0) {
    // Move a complete block first. Break up exceptionally long responses
    // and paragraphs only when a fresh page still cannot contain them.
    const hasContent = body.childElementCount > (heading ? 1 : 0);
    body.append(block);
    if (reserve) block.style.paddingBottom = reserve + 'px';
    const remaining = body.getBoundingClientRect().bottom - block.getBoundingClientRect().top;
    const splitHere = block.matches('.overall') ||
      (remaining > 210 && block.offsetHeight > body.clientHeight && block.matches('.reading-feedback-passage-paragraph,.analysis,.answer,.skill,.practice'));
    if (!fits() && hasContent && !splitHere) {
      block.remove();
      start(section, heading);
      body.append(block);
    }
    if (reserve) block.style.removeProperty('padding-bottom');
    while (!fits()) {
      if (!splitBlock(block, fits)) throw new Error('內容超出頁面，請檢查題目圖片或表格。');
      start(section, heading);
      body.append(block);
    }
    return block;
  }
  return { pages, start, put };
}

function passage(doc, book, submission, source, container) {
  const refs = passageReferences(submission, source);
  book.start('01　文章與中文翻譯').id = 'passage';
  book.put(node(doc, 'h1', '', submission.title || submission.sourceId));
  const legend = node(doc, 'div', 'legend');
  legend.append(node(doc, 'mark', 'evidence', '答題依據'), node(doc, 'mark', 'possible', '可能誤讀'));
  if (refs.length) book.put(legend);
  let i = 0;
  for (const item of [...container.children]) {
    if (!item.matches('.reading-feedback-passage-paragraph')) {
      if (item.textContent !== submission.title) book.put(item);
      continue;
    }
    const paragraph = item.querySelector('.reading-feedback-passage-copy');
    annotate(paragraph, refs.filter(ref => ref.index === i));
    const translation = item.querySelector('.reading-feedback-passage-translation');
    if (translation) translation.hidden = false;
    else if (paragraph.textContent.trim()) item.append(node(doc, 'p', 'reading-feedback-passage-translation', '此段暫未提供中文翻譯。'));
    const label = item.querySelector('strong');
    const group = node(doc, 'div', 'reading-feedback-passage-paragraph');
    group.append(node(doc, 'h3', '', label.textContent), ...[...item.children].filter(child => child !== label));
    book.put(group);
    i++;
  }
}

function printFeedback(doc, book, panel) {
  const text = panel.querySelector('p');
  const sections = text.classList.contains('reading-feedback-sections') ? [...text.children] : [text];
  const titles = ['Edmund 老師評語', '閱讀技巧', '延伸練習與解答'];
  sections.forEach((section, index) => {
    const block = node(doc, 'div', ['analysis','skill','practice'][index]);
    block.append(node(doc, 'span', 'kicker', titles[index]), ...section.childNodes);
    book.put(block);
  });
}

function printQuestion(doc, book, card, question, intro) {
  const label = 'Q' + question.number;
  const page = book.start('03　逐題分析　 /　' + label);
  page.id = 'answer-' + label;
  const title = node(doc, 'h2', 'question-head', 'Question ' + question.number);
  title.append(gradeBadge(doc, card.dataset.grade));
  book.put(title);
  if (intro) book.put(node(doc, 'div', 'group', [...intro.children].map(el => el.textContent).join('\n')));
  const hasFigure = Boolean(card.querySelector('figure'));
  for (const part of [...card.children]) {
    if (part.matches('h3')) continue;
    if (part.matches('.reading-feedback-source-options') && hasFigure &&
        [...part.children].every(li => /^[A-Z]$/.test(li.textContent))) continue;
    if (part.matches('.reading-submission-subquestions')) {
      for (const sub of part.querySelectorAll('.reading-submission-subquestion')) {
        const name = node(doc, 'div', 'part', sub.querySelector('strong').textContent);
        name.id = 'answer-' + sub.dataset.reviewLabel;
        book.put(name, 135);
        const answer = sub.querySelector('.reading-submission-subquestion__answer');
        answer.className = 'answer';
        book.put(answer, 75);
        const feedback = sub.querySelector('.reading-submission-teacher-feedback');
        if (feedback) printFeedback(doc, book, feedback);
      }
      const result = part.querySelector('.reading-submission-answer-result strong');
      if (result) book.put(result);
    } else if (part.matches('.reading-submission-answer')) {
      const answer = node(doc, 'div', 'answer');
      answer.append(node(doc, 'span', 'kicker', '學生答案'), ...part.querySelector('pre').childNodes);
      book.put(answer, 70);
      const result = part.querySelector('.reading-submission-answer-result strong');
      if (result) book.put(result);
    } else if (part.matches('.reading-submission-teacher-feedback')) {
      printFeedback(doc, book, part);
    } else {
      if (part.matches('p')) part.className = 'prompt';
      if (part.matches('blockquote,aside')) part.className = 'context';
      book.put(part);
    }
  }
}

export async function printReadingFeedback(popup, submission, source, detail) {
  const doc = popup.document;
  doc.open();
  doc.write('<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"></head><body></body></html>');
  doc.close();
  const title = submission.title || submission.sourceId;
  doc.documentElement.lang = 'zh-Hant';
  doc.title = title + '－閱讀理解及評語';
  const style = node(doc, 'style', '', css);
  doc.head.append(style);
  const preview = node(doc, 'nav', '', '正在編排完整評語…');
  doc.body.replaceChildren(preview);
  // A preview opened from about:blank can inherit the opener's base URL.
  // Keep navigation within this document before the user saves it, too.
  doc.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    const target = link && doc.getElementById(link.hash.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({block: 'start'});
    }
  });
  const cards = [...detail.querySelectorAll('.reading-submission-question-card')];
  const extras = node(doc, 'div');
  appendReadingPassage(extras, source);
  const images = [...extras.querySelectorAll('img'), ...cards.flatMap(card => [...card.querySelectorAll('figure img')])];
  await Promise.all(images.map(async img => {
    const copy = new Image();
    copy.alt = img.alt;
    copy.src = new URL(img.getAttribute('src'), document.baseURI).href;
    let timer;
    try {
      await Promise.race([copy.decode(), new Promise((_, reject) => { timer = setTimeout(reject, 15000); })]);
      // Keep the decoded image in the print document. Moving an image
      // between documents may otherwise reload a protected asset at print time.
      const figure = node(doc, 'canvas', 'figure-image');
      figure.setAttribute('role', 'img');
      figure.setAttribute('aria-label', copy.alt);
      const scale = Math.min(1, 2200 / Math.max(copy.naturalWidth, copy.naturalHeight));
      figure.width = Math.max(1, Math.round(copy.naturalWidth * scale));
      figure.height = Math.max(1, Math.round(copy.naturalHeight * scale));
      figure.getContext('2d').drawImage(copy, 0, 0, figure.width, figure.height);
      img.replaceWith(figure);
    } catch { throw new Error('題目或原文圖片未能載入，請重新匯出。'); }
    finally { clearTimeout(timer); }
  }));
  await doc.fonts.ready;
  if (popup.closed) return;
  doc.adoptNode(detail);
  const book = paginator(doc, title);
  passage(doc, book, submission, source, extras);
  const links = [];
  const rows = cards.map((card, i) => ({
    label:'Question ' + submission.questions[i].number,
    id:'answer-Q' + submission.questions[i].number, grade:card.dataset.grade
  }));
  rows.unshift({label:'文章與中文翻譯', id:'passage'});
  rows.push({label:'整體評語', id:'overall'});
  for (let offset = 0; offset < rows.length; offset += 28) {
    const sheet = book.start('02　目錄');
    if (!offset) sheet.id = 'catalogue';
    book.put(node(doc, 'h1', '', offset ? '題目目錄（續）' : '題目目錄'));
    const contents = node(doc, 'div', 'contents');
    for (const item of rows.slice(offset, offset + 28)) {
      const link = node(doc, 'a', '', item.label);
      link.href = '#' + item.id;
      if (item.grade !== undefined) link.append(gradeBadge(doc, item.grade));
      const number = node(doc, 'b');
      link.append(number);
      links.push({number, id:item.id});
      contents.append(link);
    }
    book.put(contents);
  }

  cards.forEach((card, i) => {
    const prev = card.previousElementSibling;
    printQuestion(doc, book, card, submission.questions[i], prev?.matches('.reading-feedback-group-intro') ? prev : null);
  });
  book.start('04　整體評語').id = 'overall';
  book.put(node(doc, 'h1', '', '整體評語'));
  const overall = detail.querySelector('.reading-submission-overall p:last-child');
  overall.className = 'overall';
  book.put(overall);
  book.pages.forEach((page, i) => {
    page.querySelector('footer b').textContent = (i + 1) + ' / ' + book.pages.length;
  });
  for (const {number, id} of links) number.textContent = 'P.' + (book.pages.indexOf(doc.getElementById(id)) + 1);
  for (const tag of doc.querySelectorAll('.tag')) {
    if (!doc.getElementById(tag.hash.slice(1))) tag.href = tag.hash.split('(')[0];
  }
  if (book.pages.some(sheet => sheet.querySelector('main').scrollHeight > sheet.querySelector('main').clientHeight + 1)) {
    throw new Error('頁面未能完整顯示，請重新匯出。');
  }
  const incomplete = source.paragraphs.some(p => p.text?.trim() && !p.translation?.trim());
  preview.textContent = (incomplete ? '部分段落暫未提供中文翻譯。' : '') + '請選擇「儲存為 PDF」，紙張 A4。';
  const print = node(doc, 'button', '', '列印／儲存 PDF');
  print.addEventListener('click', () => popup.print());
  preview.append(print);
  popup.focus();
  popup.print();
}
