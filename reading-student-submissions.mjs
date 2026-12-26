import { createReadingHorseBadge, renderReadingRichText } from './reading-submission-rich-text.mjs?v=20261204-2';
import { createPassageEvidence } from './reading-passage-evidence.mjs?v=20261227-b1evidence';
import { applyReadingSubmissionTranslation, appendReadingGroupIntro, appendReadingPassage, appendReadingQuestionStructure, loadReadingSubmissionSource, questionSource } from './reading-submission-source.mjs?v=20261219-review1';

// Ordinary comments may also contain blank lines. Only split feedback explicitly
// formatted as analysis, skill and practice, preserving the original mark offsets.
export function readingFeedbackSections(row) {
  if (row?.feedbackLayout !== 'skill-practice') return null;
  const value = text(row.feedback);
  const breaks = [...value.matchAll(/\r?\n(?:[ \t]*\r?\n)+/gu)];
  if (breaks.length !== 2) return null;
  const result = [];
  let start = 0;
  for (const boundary of [...breaks, null]) {
    const end = boundary?.index ?? value.length;
    const content = value.slice(start, end);
    if (!content.trim()) return null;
    const runs = (Array.isArray(row.feedbackRuns) ? row.feedbackRuns : [])
      .filter(run => run.start < end && run.end > start)
      .map(run => ({ ...run, start: Math.max(start, run.start) - start, end: Math.min(end, run.end) - start }));
    result.push({ content, runs });
    if (boundary) start = end + boundary[0].length;
  }
  return result;
}

export function buildReadingSubmissionQuestions(data, answers = {}, resultPayload = null) {
  const rawResults = resultPayload?.question_results || resultPayload?.questionResults || resultPayload?.results || resultPayload?.questions || [];
  const results = Array.isArray(rawResults) ? rawResults : Object.entries(rawResults || {}).map(([number, row]) => ({ question_number: number, ...(row || {}) }));
  const resultByNumber = new Map(results.map((row) => [Number(row.question_number ?? row.questionNumber ?? row.number), row]));
  return (Array.isArray(data?.questions) ? data.questions : []).flatMap((question) => {
    const number = Number(question?.number); if (!Number.isInteger(number) || number < 1 || number > 999) return [];
    const parts = Array.isArray(question.parts) && question.parts.length ? question.parts.map((part) => ({ key: String(part.key || ''), label: String(part.label || part.key || '').trim() })) : [{ key: '', label: '' }];
    const submittedParts = parts.flatMap((part) => { const name = part.key ? `q${number}_${part.key}` : `q${number}`; const answer = String(answers[name] || '').trim(); return answer ? [{ key: part.key, label: part.label, answer }] : []; });
    if (!submittedParts.length) return [];
    const result = resultByNumber.get(number);
    const rawCorrect = result?.correct ?? result?.is_correct ?? result?.isCorrect;
    return [{ key: `q${number}`, number, prompt: String(question.prompt || `Question ${number}`).trim(), context: String(question.context || '').trim(), type: String(question.type || '').trim(), parts: submittedParts, answer: submittedParts.map((part) => `${part.label ? `${part.label} ` : ''}${part.answer}`.trim()).join('\n'), correctAnswer: String(result?.correct_answer ?? result?.correctAnswer ?? '').trim(), isCorrect: typeof rawCorrect === 'boolean' ? rawCorrect : null }];
  });
}

const text = (value) => String(value ?? '');
const create = (tag, className = '', copy = '') => { const node = document.createElement(tag); if (className) node.className = className; if (copy) node.textContent = copy; return node; };
function formatDate(value) { const date = new Date(value); return Number.isNaN(date.valueOf()) ? '' : date.toLocaleString('zh-HK', { dateStyle: 'medium', timeStyle: 'short' }); }

// Use only an explicit grade or a score at the beginning of a comment.
// Fractions in quotes and worked examples are not marks.
function feedbackGrade(row) {
  if (typeof row?.isCorrect === 'boolean') return row.isCorrect ? 'correct' : 'wrong';
  const match = text(row?.feedback).match(/^\s*[（(]\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*[）)]/u);
  if (!match) return '';
  const earned = Number(match[1]), possible = Number(match[2]);
  if (!possible || earned > possible) return '';
  return earned === possible ? 'correct' : earned ? 'partial' : 'wrong';
}

export function readingQuestionGrade(question, row) {
  const whole = feedbackGrade(row);
  if (whole) return whole;
  if (row?.partFeedback?.length) {
    const byKey = new Map(row.partFeedback.map(part => [text(part.key), feedbackGrade(part)]));
    const parts = question.parts?.length ? question.parts : row.partFeedback;
    const grades = parts.map(part => byKey.get(text(part.key)));
    if (grades.every(Boolean)) return grades.every(value => value === grades[0]) ? grades[0] : 'partial';
    if (grades.some(Boolean)) return '';
  }
  return typeof question.isCorrect === 'boolean' ? (question.isCorrect ? 'correct' : 'wrong') : '';
}

const filters = [
  ['all', '全部'], ['correct', '全部正確'], ['partial', '部分正確'],
  ['wrong', '答錯'], ['review', '部分正確及答錯']
];

export function matchesReadingGrade(filter, grade) {
  return filter === 'all' || (filter === 'review' ? grade === 'partial' || grade === 'wrong' : filter === grade);
}

export function createReadingSubmissionsController({ rpc, getToken, showView, showToast, isBookmarked = () => false, toggleBookmark = async () => false }) {
  const view = document.querySelector('[data-view="student-submissions"]'); const layout = view?.querySelector('.reading-submissions-layout');
  const list = document.querySelector('[data-reading-submission-list]'); const detail = document.querySelector('[data-reading-submission-detail]');
  const count = document.querySelector('[data-reading-submission-count]'); const status = document.querySelector('[data-reading-submission-status]');
  const listToggle = document.querySelector('[data-toggle-submission-list]'); const passageButton = document.querySelector('[data-open-reading-passage]');
  const passageWindow = document.querySelector('[data-reading-passage-window]'); const passageContent = document.querySelector('[data-reading-passage-content]'); const passageTitle = document.querySelector('[data-reading-passage-title]');
  const passageTranslationButton = document.querySelector('[data-toggle-reading-passage-translation]');
  function jumpToAnswer(label) {
    const answers = [...detail.querySelectorAll('[data-review-label]')];
    const target = answers.find(node => node.dataset.reviewLabel === label)
      || answers.find(node => node.dataset.reviewLabel === label.split('(')[0]);
    if (!target) return;
    if (target.closest('.reading-submission-question-card')?.hidden) applyFilter('all');
    // Scroll only the answer page so the passage remains available for comparison.
    target.tabIndex = -1;
    target.setAttribute('aria-label', target.dataset.reviewLabel + ' 學生答案與評語');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  const passageEvidence = createPassageEvidence(passageWindow, jumpToAnswer);
  function clearPassage() {
    passageWindow.hidden = true;
    passageContent.replaceChildren();
    passageButton.disabled = true;
    activeSource = null;
  }
  const progress = document.querySelector('[data-reading-feedback-progress]'); const progressBar = document.querySelector('[data-reading-feedback-progress-bar]'); const progressLabel = document.querySelector('[data-reading-feedback-progress-label]');
  let submissions = []; let requestGeneration = 0; let activeSubmission = null; let activeSource = null; let listCollapsed = false; let passageTranslationVisible = false;
  const setStatus = (message = '', kind = '') => { if (status) { status.textContent = message; status.dataset.state = kind; } };
  const empty = (message) => create('p', 'reading-submission-empty', message);

  function updateProgress() {
    if (!activeSubmission || !progress || view?.hidden) return;
    const cards = [...detail.querySelectorAll('.reading-submission-question-card, .reading-submission-overall')].filter(card => !card.hidden);
    if (!cards.length) { progressBar.value = 0; progressLabel.textContent = 'Feedback · 評語 0%'; return; }
    const first = cards[0].getBoundingClientRect().top + scrollY; const last = cards.at(-1).getBoundingClientRect().bottom + scrollY - innerHeight * .55;
    const percent = Math.max(0, Math.min(100, Math.round(((scrollY + innerHeight * .35 - first) / Math.max(1, last - first)) * 100)));
    progressBar.value = percent; progressBar.textContent = `${percent}%`; progressLabel.textContent = `Feedback · 評語 ${percent}%`;
  }

  async function loadPassageTranslations(submission, source) {
    if (!source?.paragraphs?.length || source.paragraphs.every((paragraph) => paragraph.translation)) return source;
    try {
      if (text(submission.system).toLowerCase() === 'dse') {
        const payload = await rpc('dse_reading_article_translation', { p_token: getToken(), p_article_id: submission.sourceId });
        if (payload) window.DseReadingTranslations?.apply(source, payload);
      } else {
        const payload = await rpc('reading_comprehension_article_translation', { p_token: getToken(), p_article_id: submission.sourceId });
        applyReadingSubmissionTranslation(source, payload);
      }
    } catch (error) { console.warn('Reading feedback translation unavailable', error); }
    return source;
  }

  function setPassageTranslation(visible) {
    passageTranslationVisible = Boolean(visible);
    passageContent?.querySelectorAll('.reading-feedback-passage-translation').forEach((node) => { node.hidden = !passageTranslationVisible; });
    passageTranslationButton?.setAttribute('aria-pressed', String(passageTranslationVisible));
    if (passageTranslationButton) passageTranslationButton.textContent = passageTranslationVisible ? '隱藏中文' : '中文翻譯';
  }

  function questionNavigation(submission) {
    const nav = create('nav', 'reading-submission-question-nav');
    nav.setAttribute('aria-label', '快速前往題目');
    const rows = new Map((submission.feedback?.questionFeedback || []).map(row => [text(row.key), row]));
    const labels = { correct: '全部正確', partial: '部分正確', wrong: '答錯' };
    const legend = create('div', 'reading-question-legend');
    legend.setAttribute('aria-hidden', 'true');
    for (const [result, label] of Object.entries(labels)) {
      const item = create('span', '', label);
      item.dataset.grade = result;
      legend.append(item);
    }
    nav.append(legend);
    (submission.questions || []).forEach(question => {
      const button = create('button', '', text(question.number));
      button.type = 'button';
      const grade = readingQuestionGrade(question, rows.get(text(question.key)));
      const label = `第 ${question.number} 題，${labels[grade] || '未評分'}`;
      if (grade) button.dataset.grade = grade;
      button.title = label;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', event => {
        event.stopPropagation();
        document.querySelector(`#reading-feedback-question-${Number(question.number)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      nav.append(button);
    });
    return nav;
  }

  function renderList() {
    if (!list) return; list.replaceChildren(); if (count) count.textContent = String(submissions.length);
    if (!submissions.length) return list.append(empty('尚未有閱讀答案提交。完成 DSE 或 IELTS 題目後，答案會自動出現在這裡。'));
    submissions.forEach((submission, index) => {
      const wrapper = create('section', `reading-submission-list-item${activeSubmission?.id === submission.id ? ' is-selected' : ''}`);
      const button = create('button', 'reading-submission-row'); button.type = 'button'; button.dataset.readingSubmissionId = text(submission.id);
      button.innerHTML = '<span class="reading-submission-row__number"></span><span><strong></strong><small></small></span>';
      button.querySelector('.reading-submission-row__number').append(createReadingHorseBadge(index, `第 ${index + 1} 份提交`)); button.querySelector('strong').textContent = text(submission.title || submission.sourceId);
      const year = submission.examYear ? ` · ${submission.examYear}` : ''; button.querySelector('small').textContent = `${text(submission.system).toUpperCase()}${year} · ${Number(submission.questionCount || 0)} 題 · ${formatDate(submission.submittedAt)}`;
      if (submission.feedbackPublished) wrapper.classList.add('has-feedback');
      button.setAttribute('aria-label', [button.querySelector('strong').textContent, button.querySelector('small').textContent,
        submission.feedbackPublished ? '已收到評語' : '等待評語'].join('，'));
      wrapper.append(button);
      if (activeSubmission?.id === submission.id) { const toggle = create('button', 'reading-submission-question-nav-toggle', '題目快速跳轉 ▾'); toggle.type = 'button'; toggle.setAttribute('aria-expanded', 'false'); const nav = questionNavigation(activeSubmission); nav.hidden = true; toggle.addEventListener('click', () => { nav.hidden = !nav.hidden; toggle.setAttribute('aria-expanded', String(!nav.hidden)); toggle.textContent = nav.hidden ? '題目快速跳轉 ▾' : '收起題目導航 ▴'; }); wrapper.append(toggle, nav); }
      list.append(wrapper);
    });
  }

  function appendResult(answer, question) {
    if (typeof question.isCorrect !== 'boolean') return;
    const result = create('div', 'reading-submission-answer-result'); const icon = document.createElement('img'); icon.src = question.isCorrect ? 'reading-feedback-icons/tick.webp' : 'reading-feedback-icons/cross.webp'; icon.alt = question.isCorrect ? '正確' : '錯誤'; icon.width = 42; icon.height = 42;
    result.append(icon, create('strong', '', question.isCorrect ? '正確' : `需修正${question.correctAnswer ? ` · 參考答案：${question.correctAnswer}` : ''}`)); answer.append(result);
  }

  function renderAnswerPanel(question, feedbackRow, sourceQuestion) {
    const gradedQuestion = { ...question, isCorrect: typeof feedbackRow?.isCorrect === 'boolean' ? feedbackRow.isCorrect : question.isCorrect, correctAnswer: text(feedbackRow?.correctAnswer || question.correctAnswer) };
    const supplied = Array.isArray(question.parts) ? question.parts : [];
    const sourceParts = Array.isArray(sourceQuestion?.parts) ? sourceQuestion.parts : [];
    let parts = supplied;
    if (!parts.length && sourceParts.length > 1) {
      // Legacy free text is safe to split only when every part has a line.
      const lines = text(question.answer).split(/\r?\n/u);
      if (lines.length === sourceParts.length) {
        parts = sourceParts.map(({ key, label }, index) => {
          const line = lines[index].trim();
          return { key, label, answer: label && line.startsWith(label) ? line.slice(label.length).trim() : line };
        });
      }
    }
    const byPart = new Map((feedbackRow?.partFeedback || []).map(item => [text(item.key), item]));
    if (parts.length < 2 && !parts.some(part => byPart.has(text(part.key)))) {
      const answer = create('section', 'reading-submission-answer');
      answer.innerHTML = '<span>學生答案</span><pre></pre>';
      renderReadingRichText(answer.querySelector('pre'), text(question.answer), feedbackRow?.answerRuns);
      if (typeof gradedQuestion.isCorrect === 'boolean') answer.dataset.result = gradedQuestion.isCorrect ? 'correct' : 'wrong';
      appendResult(answer, gradedQuestion);
      return answer;
    }

    const group = create('section', 'reading-submission-subquestions');
    group.append(create('h4', '', '分題答案與評語'));
    parts.forEach((part, index) => {
      const saved = byPart.get(text(part.key));
      const sourcePart = sourceParts.find(item => text(item.key) === text(part.key));
      const panel = create('article', 'reading-submission-subquestion');
      panel.dataset.reviewLabel = `Q${question.number}(${part.key})`;
      panel.append(create('strong', '', text(part.label || sourcePart?.label || `分題 ${index + 1}`)));
      const answer = create('p', 'reading-submission-subquestion__answer');
      const copy = create('span');
      renderReadingRichText(copy, text(part.answer), saved?.answerRuns);
      answer.append(create('span', '', '學生答案：'), copy);
      panel.append(answer);
      if (saved?.feedback || !feedbackRow?.feedback) {
        panel.append(teacherComment(saved, 'Edmund 老師評語', '老師尚未發表本分題評語。'));
      }
      group.append(panel);
    });
    appendResult(group, gradedQuestion);
    return group;
  }

  function teacherComment(row, label, pending) {
    const teacher = create('section', 'reading-submission-teacher-feedback');
    const paragraph = create('p');
    const sections = readingFeedbackSections(row);
    if (sections) {
      paragraph.classList.add('reading-feedback-sections');
      const names = ['analysis', 'skill', 'practice'];
      const labels = ['答案分析', '閱讀技巧', '延伸練習與解答'];
      sections.forEach(({ content, runs }, index) => {
        const block = create('span', 'reading-feedback-' + names[index]);
        block.setAttribute('role', 'group');
        block.setAttribute('aria-label', labels[index]);
        renderReadingRichText(block, content, runs);
        if (index) paragraph.append(document.createTextNode('\n\n'));
        paragraph.append(block);
      });
    } else {
      renderReadingRichText(paragraph, text(row?.feedback) || pending, row?.feedback ? row.feedbackRuns : []);
    }
    teacher.append(create('span', '', label), paragraph);
    if (!row?.feedback) teacher.classList.add('is-pending');
    return teacher;
  }

  async function toggleQuestionBookmark(button, submission, question) { button.disabled = true; try { const active = await toggleBookmark({ submission, question }); button.classList.toggle('is-bookmarked', active); button.textContent = active ? '★ 已收藏' : '☆ 收藏'; } catch (error) { showToast(error.message || '未能更新收藏。'); } finally { button.disabled = false; } }

  function applyFilter(filter) {
    const cards = [...detail.querySelectorAll('.reading-submission-question-card')];
    let visible = 0;
    for (const card of cards) {
      card.hidden = !matchesReadingGrade(filter, card.dataset.grade);
      if (!card.hidden) visible++;
    }
    for (const intro of detail.querySelectorAll('.reading-feedback-group-intro')) {
      let sibling = intro.nextElementSibling;
      intro.hidden = true;
      while (sibling?.matches('.reading-submission-question-card')) {
        if (!sibling.hidden) { intro.hidden = false; break; }
        sibling = sibling.nextElementSibling;
      }
    }
    for (const button of detail.querySelectorAll('[data-review-filter]')) {
      button.setAttribute('aria-pressed', String(button.dataset.reviewFilter === filter));
    }
    for (const button of list.querySelectorAll('.reading-submission-question-nav button')) {
      button.hidden = !matchesReadingGrade(filter, button.dataset.grade);
    }
    detail.querySelector('.reading-submission-overall').hidden = filter !== 'all';
    detail.querySelector('.reading-filter-empty').hidden = visible > 0;
    requestAnimationFrame(updateProgress);
  }

  function reviewControls(heading, submission, source) {
    const controls = create('div', 'reading-review-controls');
    const group = create('div', 'reading-review-filters');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', '按整題得分篩選');
    const cards = [...detail.querySelectorAll('.reading-submission-question-card')];
    for (const [key, label] of filters) {
      const button = create('button', '', label);
      button.type = 'button';
      button.dataset.reviewFilter = key;
      button.setAttribute('aria-pressed', String(key === 'all'));
      button.append(create('span', '', String(cards.filter(card => matchesReadingGrade(key, card.dataset.grade)).length)));
      button.addEventListener('click', () => applyFilter(key));
      group.append(button);
    }
    controls.append(group);
    if (submission.feedback) {
      const button = create('button', 'reading-export-pdf', '匯出完整 PDF');
      button.type = 'button';
      button.addEventListener('click', async () => {
        const popup = window.open('', '_blank');
        if (!popup) return showToast('請允許此網站開啟彈出式視窗，再匯出 PDF。');
        popup.document.body.textContent = '正在準備文章、翻譯及完整評語…';
        button.disabled = true;
        const snapshot = detail.cloneNode(true);
        try {
          const { printReadingFeedback } = await import('./reading-feedback-pdf.mjs?v=20261219-review1');
          if (!source?.paragraphs?.length) throw new Error('原文未能載入，請重新開啟這份提交再試。');
          await loadPassageTranslations(submission, source);
          if (!popup.closed) await printReadingFeedback(popup, submission, source, snapshot);
        } catch (error) {
          if (!popup.closed) popup.document.body.textContent = error.message || '匯出失敗，請重新整理後再試。';
        } finally { button.disabled = false; }
      });
      controls.append(button);
    }
    heading.append(controls);
    const message = empty('沒有符合這項篩選的題目。請選擇其他分類。');
    message.classList.add('reading-filter-empty');
    message.setAttribute('role', 'status');
    message.hidden = true;
    heading.after(message);
  }

  function renderDetail(submission, source) {
    if (!detail) return; detail.replaceChildren(); activeSubmission = submission; activeSource = source; passageButton.disabled = !source;
    const heading = create('header', 'reading-submission-detail__heading'); heading.innerHTML = '<p class="eyebrow">READING FEEDBACK</p><h2></h2><p></p>'; heading.querySelector('h2').textContent = text(submission.title || submission.sourceId); heading.querySelector('p:last-child').textContent = [text(submission.system).toUpperCase(), submission.examYear, formatDate(submission.submittedAt)].filter(Boolean).join(' · '); detail.append(heading);
    const overall = create('section', 'reading-submission-overall panel');
    overall.innerHTML = '<p class="eyebrow">OVERALL FEEDBACK</p><h3>整體評語</h3><p></p>';
    const comment = submission.feedback?.overallComment;
    renderReadingRichText(overall.querySelector('p:last-child'), comment || '老師尚未發表整體評語。',
      comment ? submission.feedback.questionFeedback?.[0]?.overallRuns : []);
    const feedbackRows = new Map((submission.feedback?.questionFeedback || []).map((item) => [text(item.key), item])); let previousGroup = '';
    (submission.questions || []).forEach((question, index) => {
      const sourceQuestion = questionSource(source, question.number); if (sourceQuestion?.group && sourceQuestion.group !== previousGroup) { appendReadingGroupIntro(detail, source, sourceQuestion); previousGroup = sourceQuestion.group; }
      const card = create('article', 'reading-submission-question-card'); card.id = `reading-feedback-question-${Number(question.number)}`; const title = create('h3'); const titleLabel = create('span', '', `Question ${Number(question.number || 0)}`); const bookmarked = isBookmarked({ submission, question }); const bookmark = create('button', `reading-question-bookmark${bookmarked ? ' is-bookmarked' : ''}`, bookmarked ? '★ 已收藏' : '☆ 收藏'); bookmark.type = 'button'; bookmark.addEventListener('click', () => void toggleQuestionBookmark(bookmark, submission, question)); title.append(createReadingHorseBadge(index, titleLabel.textContent), titleLabel, bookmark); card.append(title);
      card.append(create('p', 'reading-submission-question-card__prompt', text(sourceQuestion?.prompt || question.prompt)));
      appendReadingQuestionStructure(card, sourceQuestion);
      const context = sourceQuestion?.context || question.context;
      if (context) card.append(create('blockquote', '', text(context)));
      const feedbackRow = feedbackRows.get(text(question.key)) || {};
      card.dataset.grade = readingQuestionGrade(question, feedbackRow);
      const panel = renderAnswerPanel(question, feedbackRow, sourceQuestion);
      panel.dataset.reviewLabel = 'Q' + question.number;
      card.append(panel);
      // A whole-question comment belongs to the card once, never to individual parts.
      if (feedbackRow.feedback || !panel.classList.contains('reading-submission-subquestions')) {
        card.append(teacherComment(feedbackRow, 'Edmund 老師逐題評語', '老師尚未發表本題評語。'));
      }
      if (feedbackRow.evidence) { const evidence = create('aside', 'reading-feedback-evidence'); evidence.append(create('strong', '', '文章證據')); evidence.append(create('blockquote', '', text(feedbackRow.evidence))); card.append(evidence); } detail.append(card);
    });
    detail.append(overall);
    reviewControls(heading, submission, source);
    progress.hidden = false; progressBar.value = 0; progressLabel.textContent = 'Feedback · 評語 0%'; renderList(); requestAnimationFrame(updateProgress);
  }

  async function openDetail(id) { clearPassage(); const generation = ++requestGeneration; detail?.replaceChildren(empty('正在載入提交內容…')); try { const submission = await rpc('reading_submission_detail', { p_token: getToken(), p_submission_id: id }); const source = await loadReadingSubmissionSource(submission); await loadPassageTranslations(submission, source); if (generation !== requestGeneration) return; renderDetail(submission, source); } catch (error) { if (generation === requestGeneration) detail?.replaceChildren(empty(error.message || '未能載入提交內容。')); } }
  async function refresh() { setStatus('正在載入提交記錄…'); ++requestGeneration; activeSubmission = null; clearPassage(); progress.hidden = true; list?.replaceChildren(empty('正在載入…')); try { const payload = await rpc('reading_submission_list', { p_token: getToken() }); submissions = Array.isArray(payload) ? payload : []; renderList(); detail?.replaceChildren(empty(submissions.length ? '請選擇一份提交查看逐題答案及老師評語。' : '完成閱讀題目後，提交內容會在這裡顯示。')); setStatus(''); } catch (error) { submissions = []; renderList(); setStatus(error.message || '未能載入提交記錄。', 'error'); } }
  async function open() { showView('student-submissions'); await refresh(); }
  async function capture({ attemptId, system, sourceId, sourceRevision = 'v1', title, examYear = null, questions }) { if (!attemptId || !Array.isArray(questions) || !questions.length) return null; try { return await rpc('reading_submission_capture', { p_token: getToken(), p_attempt_id: attemptId, p_system: system, p_source_id: sourceId, p_source_revision: sourceRevision, p_title: title, p_exam_year: examYear, p_questions: questions }); } catch (error) { console.warn('Reading submission transfer failed', error); showToast('答案已送出，但暫時未能同步到閱讀評語；請稍後重試。'); return null; } }

  list?.addEventListener('click', (event) => { const button = event.target.closest('[data-reading-submission-id]'); if (button) void openDetail(button.dataset.readingSubmissionId); }); listToggle?.addEventListener('click', () => { listCollapsed = !listCollapsed; layout?.classList.toggle('is-list-collapsed', listCollapsed); listToggle.setAttribute('aria-expanded', String(!listCollapsed)); listToggle.textContent = listCollapsed ? '顯示提交記錄' : '隱藏提交記錄'; });
  const minimumPassageTop = () => Math.max(8, Math.ceil(document.querySelector('.edmund-system-header')?.getBoundingClientRect().bottom || 0) + 8);
  function constrainPassageWindow() {
    if (!passageWindow || passageWindow.hidden) return;
    const rect = passageWindow.getBoundingClientRect(); const top = Math.max(minimumPassageTop(), rect.top); const width = Math.min(rect.width, innerWidth - 8); const left = Math.max(4, Math.min(innerWidth - width - 4, rect.left)); const height = Math.max(220, Math.min(rect.height, innerHeight - top - 8));
    Object.assign(passageWindow.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`, right: 'auto', bottom: 'auto' });
  }
  passageButton?.addEventListener('click', () => {
    if (!activeSource || !passageWindow.hidden) return;
    appendReadingPassage(passageContent, activeSource);
    passageTitle.textContent = activeSubmission?.title || activeSubmission?.sourceId || '文章';
    const translated = Boolean(passageContent.querySelector('.reading-feedback-passage-translation'));
    passageTranslationButton.disabled = !translated;
    passageTranslationButton.title = translated ? '顯示或隱藏完整中文翻譯' : '這篇文章暫未有中文翻譯';
    setPassageTranslation(false);
    passageWindow.hidden = false;
    passageEvidence.open(activeSubmission, activeSource);
    requestAnimationFrame(constrainPassageWindow);
  });
  passageTranslationButton?.addEventListener('click', () => setPassageTranslation(!passageTranslationVisible)); document.querySelector('[data-close-reading-passage]')?.addEventListener('click', () => { passageWindow.hidden = true; }); window.addEventListener('scroll', updateProgress, { passive: true }); window.addEventListener('resize', () => { updateProgress(); constrainPassageWindow(); }, { passive: true });
  const drag = document.querySelector('[data-reading-passage-drag]'); let interaction = null; const move = (event) => { if (!interaction) return; event.preventDefault(); const dx = event.clientX - interaction.x; const dy = event.clientY - interaction.y; const minW = Math.min(320, innerWidth - 8); const minH = 220; const minTop = minimumPassageTop(); let { left, top, width, height } = interaction.rect; if (interaction.kind === 'drag') { left += dx; top += dy; } else { if (interaction.kind.includes('e')) width = Math.max(minW, width + dx); if (interaction.kind.includes('s')) height = Math.max(minH, height + dy); if (interaction.kind.includes('w')) { const next = Math.max(minW, width - dx); left += width - next; width = next; } if (interaction.kind.includes('n')) { const next = Math.max(minH, height - dy); top += height - next; height = next; } } width = Math.min(width, innerWidth - 8); left = Math.max(4, Math.min(innerWidth - width - 4, left)); top = Math.max(minTop, Math.min(innerHeight - minH - 8, top)); height = Math.max(minH, Math.min(height, innerHeight - top - 8)); Object.assign(passageWindow.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`, right: 'auto', bottom: 'auto' }); };
  const start = (event, kind) => { if (event.button !== 0) return; const rect = passageWindow.getBoundingClientRect(); interaction = { kind, x: event.clientX, y: event.clientY, rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height } }; document.addEventListener('pointermove', move); document.addEventListener('pointerup', () => { interaction = null; document.removeEventListener('pointermove', move); }, { once: true }); };
  drag?.addEventListener('pointerdown', (event) => { if (!event.target.closest('button')) start(event, 'drag'); }); document.querySelectorAll('[data-reading-passage-resize]').forEach((handle) => handle.addEventListener('pointerdown', (event) => start(event, handle.dataset.readingPassageResize)));
  return { open, refresh, capture };
}
