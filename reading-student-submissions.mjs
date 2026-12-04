import { createReadingHorseBadge, renderReadingRichText } from './reading-submission-rich-text.mjs?v=20261204-2';
import { appendReadingGroupIntro, appendReadingPassage, appendReadingQuestionStructure, loadReadingSubmissionSource, questionSource } from './reading-submission-source.mjs?v=20261204-feedback-reader2';

export function buildReadingSubmissionQuestions(data, answers = {}, resultPayload = null) {
  const results = resultPayload?.question_results || resultPayload?.results || [];
  const resultByNumber = new Map((Array.isArray(results) ? results : []).map((row) => [Number(row.question_number), row]));
  return (Array.isArray(data?.questions) ? data.questions : []).flatMap((question) => {
    const number = Number(question?.number); if (!Number.isInteger(number) || number < 1 || number > 999) return [];
    const parts = Array.isArray(question.parts) && question.parts.length ? question.parts.map((part) => ({ key: String(part.key || ''), label: String(part.label || part.key || '').trim() })) : [{ key: '', label: '' }];
    const submittedParts = parts.flatMap((part) => { const name = part.key ? `q${number}_${part.key}` : `q${number}`; const answer = String(answers[name] || '').trim(); return answer ? [{ key: part.key, label: part.label, answer }] : []; });
    if (!submittedParts.length) return [];
    const result = resultByNumber.get(number);
    return [{ key: `q${number}`, number, prompt: String(question.prompt || `Question ${number}`).trim(), context: String(question.context || '').trim(), type: String(question.type || '').trim(), parts: submittedParts, answer: submittedParts.map((part) => `${part.label ? `${part.label} ` : ''}${part.answer}`.trim()).join('\n'), correctAnswer: String(result?.correct_answer || '').trim(), isCorrect: typeof result?.correct === 'boolean' ? result.correct : null }];
  });
}

const text = (value) => String(value ?? '');
const create = (tag, className = '', copy = '') => { const node = document.createElement(tag); if (className) node.className = className; if (copy) node.textContent = copy; return node; };
function formatDate(value) { const date = new Date(value); return Number.isNaN(date.valueOf()) ? '' : date.toLocaleString('zh-HK', { dateStyle: 'medium', timeStyle: 'short' }); }

export function createReadingSubmissionsController({ rpc, getToken, showView, showToast, isBookmarked = () => false, toggleBookmark = async () => false }) {
  const view = document.querySelector('[data-view="student-submissions"]'); const layout = view?.querySelector('.reading-submissions-layout');
  const list = document.querySelector('[data-reading-submission-list]'); const detail = document.querySelector('[data-reading-submission-detail]');
  const count = document.querySelector('[data-reading-submission-count]'); const status = document.querySelector('[data-reading-submission-status]');
  const listToggle = document.querySelector('[data-toggle-submission-list]'); const passageButton = document.querySelector('[data-open-reading-passage]');
  const passageWindow = document.querySelector('[data-reading-passage-window]'); const passageContent = document.querySelector('[data-reading-passage-content]'); const passageTitle = document.querySelector('[data-reading-passage-title]');
  const progress = document.querySelector('[data-reading-feedback-progress]'); const progressBar = document.querySelector('[data-reading-feedback-progress-bar]'); const progressLabel = document.querySelector('[data-reading-feedback-progress-label]');
  let submissions = []; let requestGeneration = 0; let activeSubmission = null; let activeSource = null; let listCollapsed = false;
  const setStatus = (message = '', kind = '') => { if (status) { status.textContent = message; status.dataset.state = kind; } };
  const empty = (message) => create('p', 'reading-submission-empty', message);

  function updateProgress() {
    if (!activeSubmission || !progress || view?.hidden) return;
    const cards = [...detail.querySelectorAll('.reading-submission-question-card')]; if (!cards.length) return;
    const first = cards[0].getBoundingClientRect().top + scrollY; const last = cards.at(-1).getBoundingClientRect().bottom + scrollY - innerHeight * .55;
    const percent = Math.max(0, Math.min(100, Math.round(((scrollY + innerHeight * .35 - first) / Math.max(1, last - first)) * 100)));
    progressBar.value = percent; progressBar.textContent = `${percent}%`; progressLabel.textContent = `Feedback · 評語 ${percent}%`;
  }

  function questionNavigation(submission) {
    const nav = create('nav', 'reading-submission-question-nav'); nav.setAttribute('aria-label', '快速前往題目');
    (submission.questions || []).forEach((question) => { const button = create('button', '', text(question.number)); button.type = 'button'; button.addEventListener('click', (event) => { event.stopPropagation(); document.querySelector(`#reading-feedback-question-${Number(question.number)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); nav.append(button); }); return nav;
  }

  function renderList() {
    if (!list) return; list.replaceChildren(); if (count) count.textContent = String(submissions.length);
    if (!submissions.length) return list.append(empty('尚未有閱讀答案提交。完成 DSE 或 IELTS 題目後，答案會自動出現在這裡。'));
    submissions.forEach((submission, index) => {
      const wrapper = create('section', `reading-submission-list-item${activeSubmission?.id === submission.id ? ' is-selected' : ''}`);
      const button = create('button', 'reading-submission-row'); button.type = 'button'; button.dataset.readingSubmissionId = text(submission.id);
      button.innerHTML = '<span class="reading-submission-row__number"></span><span><strong></strong><small></small></span><b></b>';
      button.querySelector('.reading-submission-row__number').append(createReadingHorseBadge(index, `第 ${index + 1} 份提交`)); button.querySelector('strong').textContent = text(submission.title || submission.sourceId);
      const year = submission.examYear ? ` · ${submission.examYear}` : ''; button.querySelector('small').textContent = `${text(submission.system).toUpperCase()}${year} · ${Number(submission.questionCount || 0)} 題 · ${formatDate(submission.submittedAt)}`;
      button.querySelector('b').textContent = submission.feedbackPublished ? '已收到評語' : '等待評語'; if (submission.feedbackPublished) button.classList.add('has-feedback'); wrapper.append(button);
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
    let parts = Array.isArray(question.parts) && question.parts.length > 1 ? question.parts : null;
    if (!parts && Array.isArray(sourceQuestion?.parts) && sourceQuestion.parts.length > 1) {
      const lines = text(question.answer).split(/\n/u); parts = sourceQuestion.parts.map((part, index) => ({ key: text(part.key), label: text(part.label), answer: text(lines[index] || '').replace(new RegExp(`^${text(part.label).replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')}\\s*`, 'u'), '') }));
    }
    if (!parts) { const answer = create('section', 'reading-submission-answer'); answer.innerHTML = '<span>你的答案</span><pre></pre>'; renderReadingRichText(answer.querySelector('pre'), text(question.answer), feedbackRow?.answerRuns); if (typeof question.isCorrect === 'boolean') answer.dataset.result = question.isCorrect ? 'correct' : 'wrong'; appendResult(answer, question); return answer; }
    const group = create('section', 'reading-submission-subquestions'); group.append(create('h4', '', '分題答案與評語'));
    parts.forEach((part, index) => { const saved = feedbackRow?.partFeedback?.find((item) => text(item.key) === text(part.key)) || {}; const sourcePart = sourceQuestion?.parts?.find((item) => text(item.key) === text(part.key)); const panel = create('article', 'reading-submission-subquestion'); panel.append(create('strong', '', text(part.label || sourcePart?.label || `分題 ${index + 1}`))); const answer = create('p', 'reading-submission-subquestion__answer'); answer.append(create('span', '', '你的答案：')); const copy = create('span'); renderReadingRichText(copy, text(part.answer), saved.answerRuns); answer.append(copy); panel.append(answer); const feedback = create('div', 'reading-submission-teacher-feedback'); feedback.append(create('span', '', 'Edmund 老師評語')); const paragraph = create('p'); renderReadingRichText(paragraph, text(saved.feedback || feedbackRow?.feedback) || '老師尚未發表本分題評語。', saved.feedbackRuns || feedbackRow?.feedbackRuns); feedback.append(paragraph); if (!saved.feedback && !feedbackRow?.feedback) feedback.classList.add('is-pending'); panel.append(feedback); group.append(panel); }); appendResult(group, question); return group;
  }

  async function toggleQuestionBookmark(button, submission, question) { button.disabled = true; try { const active = await toggleBookmark({ submission, question }); button.classList.toggle('is-bookmarked', active); button.textContent = active ? '★ 已收藏' : '☆ 收藏'; } catch (error) { showToast(error.message || '未能更新收藏。'); } finally { button.disabled = false; } }

  function renderDetail(submission, source) {
    if (!detail) return; detail.replaceChildren(); activeSubmission = submission; activeSource = source; passageButton.disabled = !source;
    const heading = create('header', 'reading-submission-detail__heading'); heading.innerHTML = '<p class="eyebrow">STUDENT SUBMISSION</p><h2></h2><p></p>'; heading.querySelector('h2').textContent = text(submission.title || submission.sourceId); heading.querySelector('p:last-child').textContent = [text(submission.system).toUpperCase(), submission.examYear, formatDate(submission.submittedAt)].filter(Boolean).join(' · '); detail.append(heading);
    const overall = create('section', 'reading-submission-overall panel'); overall.innerHTML = '<p class="eyebrow">OVERALL FEEDBACK</p><h3>整體評語</h3><p></p>'; overall.querySelector('p:last-child').textContent = text(submission.feedback?.overallComment || '老師尚未發表整體評語。'); detail.append(overall);
    const feedbackRows = new Map((submission.feedback?.questionFeedback || []).map((item) => [text(item.key), item])); let previousGroup = '';
    (submission.questions || []).forEach((question, index) => {
      const sourceQuestion = questionSource(source, question.number); if (sourceQuestion?.group && sourceQuestion.group !== previousGroup) { appendReadingGroupIntro(detail, source, sourceQuestion); previousGroup = sourceQuestion.group; }
      const card = create('article', 'reading-submission-question-card'); card.id = `reading-feedback-question-${Number(question.number)}`; const title = create('h3'); const titleLabel = create('span', '', `Question ${Number(question.number || 0)}`); const bookmarked = isBookmarked({ submission, question }); const bookmark = create('button', `reading-question-bookmark${bookmarked ? ' is-bookmarked' : ''}`, bookmarked ? '★ 已收藏' : '☆ 收藏'); bookmark.type = 'button'; bookmark.addEventListener('click', () => void toggleQuestionBookmark(bookmark, submission, question)); title.append(createReadingHorseBadge(index, titleLabel.textContent), titleLabel, bookmark); card.append(title);
      card.append(create('p', 'reading-submission-question-card__prompt', text(sourceQuestion?.prompt || question.prompt))); appendReadingQuestionStructure(card, sourceQuestion); if (question.context) card.append(create('blockquote', '', text(question.context)));
      const feedbackRow = feedbackRows.get(text(question.key)) || {}; const hasParts = (question.parts?.length || sourceQuestion?.parts?.length || 0) > 1; card.append(renderAnswerPanel(question, feedbackRow, sourceQuestion)); if (!hasParts) { const teacher = create('section', 'reading-submission-teacher-feedback'); teacher.append(create('span', '', 'Edmund 老師逐題評語')); const paragraph = create('p'); const feedbackText = text(feedbackRow.feedback); renderReadingRichText(paragraph, feedbackText || '老師尚未發表本題評語。', feedbackText ? feedbackRow.feedbackRuns : []); teacher.append(paragraph); if (!feedbackText) teacher.classList.add('is-pending'); card.append(teacher); }
      if (feedbackRow.evidence) { const evidence = create('aside', 'reading-feedback-evidence'); evidence.append(create('strong', '', '文章證據')); evidence.append(create('blockquote', '', text(feedbackRow.evidence))); card.append(evidence); } detail.append(card);
    });
    progress.hidden = false; progressBar.value = 0; progressLabel.textContent = 'Feedback · 評語 0%'; renderList(); requestAnimationFrame(updateProgress);
  }

  async function openDetail(id) { const generation = ++requestGeneration; detail?.replaceChildren(empty('正在載入提交內容…')); try { const submission = await rpc('reading_submission_detail', { p_token: getToken(), p_submission_id: id }); const source = await loadReadingSubmissionSource(submission); if (generation !== requestGeneration) return; renderDetail(submission, source); } catch (error) { if (generation === requestGeneration) detail?.replaceChildren(empty(error.message || '未能載入提交內容。')); } }
  async function refresh() { setStatus('正在載入提交記錄…'); activeSubmission = null; activeSource = null; progress.hidden = true; passageButton.disabled = true; list?.replaceChildren(empty('正在載入…')); try { const payload = await rpc('reading_submission_list', { p_token: getToken() }); submissions = Array.isArray(payload) ? payload : []; renderList(); detail?.replaceChildren(empty(submissions.length ? '請選擇一份提交查看逐題答案及老師評語。' : '完成閱讀題目後，提交內容會在這裡顯示。')); setStatus(''); } catch (error) { submissions = []; renderList(); setStatus(error.message || '未能載入提交記錄。', 'error'); } }
  async function open() { showView('student-submissions'); await refresh(); }
  async function capture({ attemptId, system, sourceId, sourceRevision = 'v1', title, examYear = null, questions }) { if (!attemptId || !Array.isArray(questions) || !questions.length) return null; try { return await rpc('reading_submission_capture', { p_token: getToken(), p_attempt_id: attemptId, p_system: system, p_source_id: sourceId, p_source_revision: sourceRevision, p_title: title, p_exam_year: examYear, p_questions: questions }); } catch (error) { console.warn('Reading submission transfer failed', error); showToast('答案已送出，但暫時未能同步到 Student’s Submission；請稍後重試。'); return null; } }

  list?.addEventListener('click', (event) => { const button = event.target.closest('[data-reading-submission-id]'); if (button) void openDetail(button.dataset.readingSubmissionId); }); listToggle?.addEventListener('click', () => { listCollapsed = !listCollapsed; layout?.classList.toggle('is-list-collapsed', listCollapsed); listToggle.setAttribute('aria-expanded', String(!listCollapsed)); listToggle.textContent = listCollapsed ? '顯示提交記錄' : '隱藏提交記錄'; });
  passageButton?.addEventListener('click', () => { if (!activeSource) return; appendReadingPassage(passageContent, activeSource); passageTitle.textContent = activeSubmission?.title || activeSubmission?.sourceId || '文章'; passageWindow.hidden = false; }); document.querySelector('[data-close-reading-passage]')?.addEventListener('click', () => { passageWindow.hidden = true; }); window.addEventListener('scroll', updateProgress, { passive: true }); window.addEventListener('resize', updateProgress, { passive: true });
  const drag = document.querySelector('[data-reading-passage-drag]'); let interaction = null; const move = (event) => { if (!interaction) return; event.preventDefault(); const dx = event.clientX - interaction.x; const dy = event.clientY - interaction.y; const minW = 320; const minH = 260; let { left, top, width, height } = interaction.rect; if (interaction.kind === 'drag') { left += dx; top += dy; } else { if (interaction.kind.includes('e')) width = Math.max(minW, width + dx); if (interaction.kind.includes('s')) height = Math.max(minH, height + dy); if (interaction.kind.includes('w')) { const next = Math.max(minW, width - dx); left += width - next; width = next; } if (interaction.kind.includes('n')) { const next = Math.max(minH, height - dy); top += height - next; height = next; } } left = Math.max(0, Math.min(innerWidth - width, left)); top = Math.max(0, Math.min(innerHeight - height, top)); Object.assign(passageWindow.style, { left: `${left}px`, top: `${top}px`, width: `${Math.min(width, innerWidth)}px`, height: `${Math.min(height, innerHeight)}px`, right: 'auto', bottom: 'auto' }); };
  const start = (event, kind) => { if (event.button !== 0) return; const rect = passageWindow.getBoundingClientRect(); interaction = { kind, x: event.clientX, y: event.clientY, rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height } }; document.addEventListener('pointermove', move); document.addEventListener('pointerup', () => { interaction = null; document.removeEventListener('pointermove', move); }, { once: true }); };
  drag?.addEventListener('pointerdown', (event) => { if (!event.target.closest('button')) start(event, 'drag'); }); document.querySelectorAll('[data-reading-passage-resize]').forEach((handle) => handle.addEventListener('pointerdown', (event) => start(event, handle.dataset.readingPassageResize)));
  return { open, refresh, capture };
}
