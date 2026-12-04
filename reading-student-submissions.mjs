import { createReadingHorseBadge, renderReadingRichText } from './reading-submission-rich-text.mjs?v=20261204-1';

export function buildReadingSubmissionQuestions(data, answers = {}, resultPayload = null) {
  const results = resultPayload?.question_results || resultPayload?.results || [];
  const resultByNumber = new Map((Array.isArray(results) ? results : []).map((row) => [Number(row.question_number), row]));
  return (Array.isArray(data?.questions) ? data.questions : []).flatMap((question) => {
    const number = Number(question?.number);
    if (!Number.isInteger(number) || number < 1 || number > 999) return [];
    const parts = Array.isArray(question.parts) && question.parts.length
      ? question.parts.map((part) => ({ key: String(part.key || ''), label: String(part.label || part.key || '').trim() }))
      : [{ key: '', label: '' }];
    const answerLines = parts.flatMap((part) => {
      const name = part.key ? `q${number}_${part.key}` : `q${number}`;
      const value = String(answers[name] || '').trim();
      return value ? [`${part.label ? `${part.label} ` : ''}${value}`.trim()] : [];
    });
    if (!answerLines.length) return [];
    const result = resultByNumber.get(number);
    return [{
      key: `q${number}`,
      number,
      prompt: String(question.prompt || `Question ${number}`).trim(),
      context: String(question.context || '').trim(),
      type: String(question.type || '').trim(),
      answer: answerLines.join('\n'),
      correctAnswer: String(result?.correct_answer || '').trim(),
      isCorrect: typeof result?.correct === 'boolean' ? result.correct : null
    }];
  });
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? '' : date.toLocaleString('zh-HK', { dateStyle: 'medium', timeStyle: 'short' });
}

function text(value) { return String(value ?? ''); }

export function createReadingSubmissionsController({ rpc, getToken, showView, showToast }) {
  const list = document.querySelector('[data-reading-submission-list]');
  const detail = document.querySelector('[data-reading-submission-detail]');
  const count = document.querySelector('[data-reading-submission-count]');
  const status = document.querySelector('[data-reading-submission-status]');
  let submissions = [];
  let requestGeneration = 0;

  const setStatus = (message = '', kind = '') => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = kind;
  };

  function empty(message) {
    const node = document.createElement('p');
    node.className = 'reading-submission-empty';
    node.textContent = message;
    return node;
  }

  function renderList() {
    if (!list) return;
    list.replaceChildren();
    if (count) count.textContent = String(submissions.length);
    if (!submissions.length) {
      list.append(empty('尚未有閱讀答案提交。完成 DSE 或 IELTS 題目後，答案會自動出現在這裡。'));
      return;
    }
    const fragment = document.createDocumentFragment();
    submissions.forEach((submission, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'reading-submission-row';
      button.dataset.readingSubmissionId = text(submission.id);
      const system = text(submission.system).toUpperCase();
      const year = submission.examYear ? ` · ${submission.examYear}` : '';
      button.innerHTML = '<span class="reading-submission-row__number"></span><span><strong></strong><small></small></span><b></b>';
      button.querySelector('.reading-submission-row__number').append(createReadingHorseBadge(index, `第 ${index + 1} 份提交`));
      button.querySelector('strong').textContent = text(submission.title || submission.sourceId);
      button.querySelector('small').textContent = `${system}${year} · ${Number(submission.questionCount || 0)} 題 · ${formatDate(submission.submittedAt)}`;
      button.querySelector('b').textContent = submission.feedbackPublished ? '已收到評語' : '等待評語';
      if (submission.feedbackPublished) button.classList.add('has-feedback');
      fragment.append(button);
    });
    list.append(fragment);
  }

  function renderDetail(submission) {
    if (!detail) return;
    detail.replaceChildren();
    const heading = document.createElement('header');
    heading.className = 'reading-submission-detail__heading';
    const meta = [text(submission.system).toUpperCase(), submission.examYear, formatDate(submission.submittedAt)].filter(Boolean).join(' · ');
    heading.innerHTML = '<p class="eyebrow">STUDENT SUBMISSION</p><h2></h2><p></p>';
    heading.querySelector('h2').textContent = text(submission.title || submission.sourceId);
    heading.querySelector('p:last-child').textContent = meta;
    detail.append(heading);

    const feedbackRows = new Map((submission.feedback?.questionFeedback || []).map((item) => [text(item.key), item]));
    const questions = Array.isArray(submission.questions) ? submission.questions : [];
    questions.forEach((question, index) => {
      const card = document.createElement('article');
      card.className = 'reading-submission-question-card';
      const title = document.createElement('h3');
      title.append(createReadingHorseBadge(index, `Question ${Number(question.number || 0)}`), document.createTextNode(`Question ${Number(question.number || 0)}`));
      const prompt = document.createElement('p');
      prompt.className = 'reading-submission-question-card__prompt';
      prompt.textContent = text(question.prompt);
      card.append(title, prompt);
      if (question.context) {
        const context = document.createElement('blockquote');
        context.textContent = text(question.context);
        card.append(context);
      }
      const answer = document.createElement('section');
      answer.className = 'reading-submission-answer';
      answer.innerHTML = '<span>你的答案</span><pre></pre>';
      const feedbackRow = feedbackRows.get(text(question.key));
      renderReadingRichText(answer.querySelector('pre'), text(question.answer), feedbackRow?.answerRuns);
      if (question.isCorrect === true) answer.dataset.result = 'correct';
      if (question.isCorrect === false) answer.dataset.result = 'wrong';
      const result = document.createElement('small');
      result.textContent = question.isCorrect === true ? '✓ 正確' : question.isCorrect === false ? `✗ 需修正${question.correctAnswer ? ` · 參考答案：${question.correctAnswer}` : ''}` : '已提交';
      answer.append(result);
      card.append(answer);

      const teacher = document.createElement('section');
      teacher.className = 'reading-submission-teacher-feedback';
      teacher.innerHTML = '<span>Edmund 老師逐題評語</span><p></p>';
      const feedbackText = text(feedbackRow?.feedback);
      renderReadingRichText(teacher.querySelector('p'), feedbackText || '老師尚未發表本題評語。', feedbackText ? feedbackRow?.feedbackRuns : []);
      if (!feedbackText) teacher.classList.add('is-pending');
      card.append(teacher);
      detail.append(card);
    });

    const overall = document.createElement('section');
    overall.className = 'reading-submission-overall panel';
    overall.innerHTML = '<p class="eyebrow">OVERALL FEEDBACK</p><h3>整體評語</h3><p></p>';
    overall.querySelector('p:last-child').textContent = text(submission.feedback?.overallComment || '老師尚未發表整體評語。');
    detail.append(overall);
  }

  async function openDetail(id) {
    const generation = ++requestGeneration;
    detail?.replaceChildren(empty('正在載入提交內容…'));
    try {
      const submission = await rpc('reading_submission_detail', { p_token: getToken(), p_submission_id: id });
      if (generation !== requestGeneration) return;
      renderDetail(submission);
    } catch (error) {
      if (generation !== requestGeneration) return;
      detail?.replaceChildren(empty(error.message || '未能載入提交內容。'));
    }
  }

  async function refresh() {
    setStatus('正在載入提交記錄…');
    list?.replaceChildren(empty('正在載入…'));
    try {
      const payload = await rpc('reading_submission_list', { p_token: getToken() });
      submissions = Array.isArray(payload) ? payload : [];
      renderList();
      detail?.replaceChildren(empty(submissions.length ? '請選擇一份提交查看逐題答案及老師評語。' : '完成閱讀題目後，提交內容會在這裡顯示。'));
      setStatus('');
    } catch (error) {
      submissions = [];
      renderList();
      setStatus(error.message || '未能載入提交記錄。', 'error');
    }
  }

  async function open() {
    showView('student-submissions');
    await refresh();
  }

  async function capture({ attemptId, system, sourceId, sourceRevision = 'v1', title, examYear = null, questions }) {
    if (!attemptId || !Array.isArray(questions) || !questions.length) return null;
    try {
      const result = await rpc('reading_submission_capture', {
        p_token: getToken(), p_attempt_id: attemptId, p_system: system, p_source_id: sourceId,
        p_source_revision: sourceRevision, p_title: title, p_exam_year: examYear, p_questions: questions
      });
      return result;
    } catch (error) {
      console.warn('Reading submission transfer failed', error);
      showToast('答案已提交，但暫時未能同步到 Student’s Submission；請稍後重試提交。');
      return null;
    }
  }

  list?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-reading-submission-id]');
    if (button) void openDetail(button.dataset.readingSubmissionId);
  });

  return { open, refresh, capture };
}
