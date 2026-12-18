import { createReadingHighlightToolbar, createReadingHorseBadge, readReadingRichText, renderReadingRichText } from './reading-submission-rich-text.mjs?v=20261204-2';
import { appendReadingGroupIntro, appendReadingQuestionStructure, loadReadingSubmissionSource, questionSource } from './reading-submission-source.mjs?v=20261205-feedback-header3';

const CONFIG = window.EDMUND_SUPABASE || {};
const SESSION_KEY = 'edmund-reading-submission-admin-v1';
const state = { supabase: null, token: '', adminName: '', students: [], submissions: [], selectedStudentId: '', selectedSubmissionId: '', currentDetail: null, currentSource: null, busy: false };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const ui = {
  loginView: $('[data-admin-login-view]'), app: $('[data-admin-app]'), loginForm: $('[data-admin-login-form]'), loginStatus: $('[data-admin-login-status]'),
  adminName: $('[data-admin-name]'), students: $('[data-admin-students]'), submissions: $('[data-admin-submissions]'), detail: $('[data-admin-detail]'),
  search: $('[data-admin-search]'), statusFilter: $('[data-admin-status-filter]'), submissionCount: $('[data-admin-submission-count]'), toast: $('[data-admin-toast]'),
  proxyForm: $('[data-proxy-form]'), proxyStudent: $('[data-proxy-student]'), proxySystem: $('[data-proxy-system]'), proxyYear: $('[data-proxy-year]'),
  proxyQuestions: $('[data-proxy-questions]'), proxyStatus: $('[data-proxy-status]')
};

function create(tag, className = '', value = '') { const node = document.createElement(tag); if (className) node.className = className; if (value) node.textContent = value; return node; }
function formatDate(value) { const date = new Date(value); return Number.isNaN(date.valueOf()) ? '' : date.toLocaleString('zh-HK', { dateStyle: 'medium', timeStyle: 'short' }); }
function empty(message) { return create('p', 'rsa-empty', message); }
function setStatus(node, message = '', kind = '') { if (!node) return; node.textContent = message; node.dataset.state = kind; }
let toastTimer = 0;
function toast(message) { clearTimeout(toastTimer); ui.toast.textContent = message; ui.toast.hidden = false; toastTimer = setTimeout(() => { ui.toast.hidden = true; }, 3600); }

function initialiseSupabase() {
  if (state.supabase) return state.supabase;
  if (!window.supabase?.createClient || !CONFIG.url || !CONFIG.anonKey) throw new Error('管理員登入服務暫時未能載入。');
  state.supabase = window.supabase.createClient(CONFIG.url, CONFIG.anonKey, { auth: { persistSession: true, storage: sessionStorage, autoRefreshToken: true, detectSessionInUrl: false } });
  return state.supabase;
}
async function ensureSession() {
  const client = initialiseSupabase();
  const current = await client.auth.getSession();
  if (current.error) throw current.error;
  if (current.data?.session?.user?.id) return client;
  const created = await client.auth.signInAnonymously();
  if (created.error) throw created.error;
  return client;
}
async function rpc(name, args) { const client = await ensureSession(); const { data, error } = await client.rpc(name, args); if (error) throw error; return data; }
function remember() { try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token: state.token, adminName: state.adminName })); } catch {} }
function forget() { try { sessionStorage.removeItem(SESSION_KEY); } catch {} }

function showLogin(message = '') {
  state.token = ''; state.adminName = ''; state.students = []; state.submissions = []; state.currentDetail = null; forget();
  ui.loginView.hidden = false; ui.app.hidden = true; setStatus(ui.loginStatus, message, message ? 'error' : '');
}
function showApp() { ui.loginView.hidden = true; ui.app.hidden = false; setStatus(ui.loginStatus); ui.adminName.textContent = `${state.adminName} · 管理員`; }

async function login(event) {
  event.preventDefault();
  const fields = new FormData(ui.loginForm); const button = $('button[type="submit"]', ui.loginForm);
  button.disabled = true; setStatus(ui.loginStatus, '正在安全登入…');
  try {
    const rows = await rpc('reading_submission_admin_login', { p_name: String(fields.get('username') || '').trim(), p_password: String(fields.get('password') || '') });
    const row = Array.isArray(rows) ? rows[0] : null;
    if (!row?.admin_token) throw new Error('管理員用戶名稱或密碼不正確。');
    state.token = String(row.admin_token); state.adminName = String(row.admin_name || fields.get('username') || 'Admin'); remember(); showApp(); await refreshDashboard();
  } catch (error) { setStatus(ui.loginStatus, error.message || '登入失敗。', 'error'); }
  finally { button.disabled = false; }
}

async function restore() {
  let saved = null; try { saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch {}
  if (!saved?.token) return showLogin();
  try {
    const rows = await rpc('reading_submission_admin_profile', { p_token: saved.token }); const row = Array.isArray(rows) ? rows[0] : null;
    if (!row?.admin_token) return showLogin();
    state.token = String(row.admin_token); state.adminName = String(row.admin_name || saved.adminName || 'Admin'); remember(); showApp(); await refreshDashboard();
  } catch { showLogin(); }
}

function renderProxyStudents() {
  const current = ui.proxyStudent.value;
  ui.proxyStudent.replaceChildren(new Option('請選擇學生', ''));
  state.students.forEach((student) => ui.proxyStudent.append(new Option(student.name, student.id)));
  if (state.students.some((student) => student.id === current)) ui.proxyStudent.value = current;
}

function addProxyQuestion(values = {}) {
  const row = create('article', 'rsa-proxy-question');
  row.innerHTML = '<label>題號<input data-proxy-question-number type="number" min="1" max="999" required></label><label>題目<textarea data-proxy-question-prompt required maxlength="10000"></textarea></label><label>學生答案<textarea data-proxy-question-answer required maxlength="10000"></textarea></label><button type="button" data-remove-proxy-question>移除</button>';
  $('[data-proxy-question-number]', row).value = values.number || ui.proxyQuestions.children.length + 1;
  $('[data-proxy-question-prompt]', row).value = values.prompt || '';
  $('[data-proxy-question-answer]', row).value = values.answer || '';
  $('[data-remove-proxy-question]', row).addEventListener('click', () => { if (ui.proxyQuestions.children.length > 1) row.remove(); });
  ui.proxyQuestions.append(row);
}

function proxyQuestionsPayload() {
  return $$('.rsa-proxy-question', ui.proxyQuestions).map((row) => {
    const number = Number($('[data-proxy-question-number]', row).value);
    return { key: `q${number}`, number, prompt: $('[data-proxy-question-prompt]', row).value.trim(), context: '', type: 'admin-entry', answer: $('[data-proxy-question-answer]', row).value.trim(), correctAnswer: '', isCorrect: null };
  });
}

async function proxySubmit(event) {
  event.preventDefault();
  if (state.busy) return;
  const fields = new FormData(ui.proxyForm); const system = String(fields.get('system') || 'dse'); const year = Number(fields.get('examYear') || 0) || null;
  if (system === 'dse' && !year) { setStatus(ui.proxyStatus, 'DSE 代交前請先選擇正確年份。', 'error'); ui.proxyYear.focus(); return; }
  const questions = proxyQuestionsPayload();
  if (!questions.length || questions.some((item) => !item.number || !item.prompt || !item.answer)) { setStatus(ui.proxyStatus, '請完整填寫每一題的題號、題目及學生答案。', 'error'); return; }
  state.busy = true; $$('button,input,select,textarea', ui.proxyForm).forEach((node) => { node.disabled = true; }); setStatus(ui.proxyStatus, '正在代學生安全提交…');
  try {
    const result = await rpc('reading_submission_admin_proxy_submit', {
      p_token: state.token, p_student_id: String(fields.get('studentId') || ''), p_system: system,
      p_source_id: String(fields.get('sourceId') || '').trim(), p_source_revision: 'admin-v1', p_title: String(fields.get('title') || '').trim(),
      p_exam_year: year, p_questions: questions
    });
    setStatus(ui.proxyStatus, '已代學生提交並加入 Student’s Submission。', 'success');
    ui.proxyQuestions.replaceChildren(); addProxyQuestion(); $('[name="sourceId"]', ui.proxyForm).value = ''; $('[name="title"]', ui.proxyForm).value = '';
    await refreshDashboard();
    if (result?.id) await openSubmission(result.id);
  } catch (error) { setStatus(ui.proxyStatus, error.message || '未能代交。', 'error'); }
  finally { state.busy = false; $$('button,input,select,textarea', ui.proxyForm).forEach((node) => { node.disabled = false; }); }
}

function renderStudents() {
  ui.students.replaceChildren();
  const all = create('button', `rsa-student-row${state.selectedStudentId ? '' : ' is-selected'}`);
  all.type = 'button'; all.innerHTML = '<strong>全部學生</strong><small></small>'; $('small', all).textContent = `${state.submissions.length} 份提交`; all.addEventListener('click', () => { state.selectedStudentId = ''; renderStudents(); renderSubmissions(); }); ui.students.append(all);
  state.students.forEach((student) => {
    const button = create('button', `rsa-student-row${state.selectedStudentId === student.id ? ' is-selected' : ''}`); button.type = 'button';
    button.innerHTML = '<strong></strong><small></small>'; $('strong', button).textContent = student.name; $('small', button).textContent = `${Number(student.submissionCount || 0)} 份提交`;
    button.addEventListener('click', () => { state.selectedStudentId = student.id; renderStudents(); renderSubmissions(); }); ui.students.append(button);
  });
}

function filteredSubmissions() {
  const query = String(ui.search.value || '').trim().toLocaleLowerCase(); const status = ui.statusFilter.value;
  return state.submissions.filter((submission) => (!state.selectedStudentId || submission.studentId === state.selectedStudentId)
    && (status === 'all' || submission.feedbackStatus === status)
    && (!query || `${submission.studentName} ${submission.title} ${submission.sourceId} ${submission.examYear || ''} ${submission.system}`.toLocaleLowerCase().includes(query)));
}

function renderSubmissions() {
  const rows = filteredSubmissions(); ui.submissionCount.textContent = String(rows.length); ui.submissions.replaceChildren();
  if (!rows.length) return ui.submissions.append(empty('找不到符合條件的提交。'));
  rows.forEach((submission) => {
    const button = create('button', `rsa-submission-row${state.selectedSubmissionId === submission.id ? ' is-selected' : ''}`); button.type = 'button'; button.dataset.status = submission.feedbackStatus;
    button.innerHTML = '<strong></strong><small></small><em></em>'; $('strong', button).textContent = submission.title || submission.sourceId;
    $('small', button).textContent = `${submission.studentName} · ${String(submission.system).toUpperCase()}${submission.examYear ? ` ${submission.examYear}` : ''} · ${formatDate(submission.submittedAt)}`;
    $('em', button).textContent = submission.feedbackStatus === 'published' ? '已發表評語' : submission.feedbackStatus === 'draft' ? '評語草稿' : '未開始評改';
    button.addEventListener('click', () => void openSubmission(submission.id)); ui.submissions.append(button);
  });
}

async function refreshDashboard() {
  ui.students.replaceChildren(empty('正在載入…')); ui.submissions.replaceChildren(empty('正在載入…'));
  const payload = await rpc('reading_submission_admin_dashboard', { p_token: state.token });
  state.students = Array.isArray(payload?.students) ? payload.students : []; state.submissions = Array.isArray(payload?.submissions) ? payload.submissions : [];
  if (state.selectedStudentId && !state.students.some((student) => student.id === state.selectedStudentId)) state.selectedStudentId = '';
  renderProxyStudents(); renderStudents(); renderSubmissions();
}

function feedbackMap(detail) { return new Map((detail.feedback?.questionFeedback || []).map((item) => [String(item.key), item])); }
function createFeedbackEditor(key, row = {}, partKey = '') {
  const section = create('section', partKey ? 'rsa-feedback-editor rsa-part-feedback-editor' : 'rsa-feedback-editor');
  section.append(create('strong', '', partKey ? `Edmund 分題評語 · ${partKey}` : 'Edmund 評語'));
  const editor = create('div', 'reading-rich-editor'); editor.contentEditable = 'true'; editor.role = 'textbox'; editor.dataset.questionFeedback = key; if (partKey) editor.dataset.questionFeedbackPart = partKey;
  editor.dataset.placeholder = '分析學生的理解、取證、選項判斷或文字答案；可逐步指出問題及改善方法。'; renderReadingRichText(editor, row.feedback || '', row.feedbackRuns);
  if (row.feedbackLayout === 'skill-practice') editor.dataset.feedbackLayout = row.feedbackLayout;
  if (Array.isArray(row.passageRefs)) editor.passageRefs = row.passageRefs;
  section.append(createReadingHighlightToolbar(editor, { onMissingSelection: () => toast('請先選取評語中的文字。') }), editor); return section;
}

function renderDetail(detail, source = null) {
  state.currentDetail = detail; ui.detail.replaceChildren();
  const header = create('header', 'rsa-detail-header'); header.innerHTML = '<p class="rsa-eyebrow">STUDENT SUBMISSION</p><h2></h2><p></p>';
  $('h2', header).textContent = detail.title || detail.sourceId; $('p:last-child', header).textContent = `${detail.studentName} · ${String(detail.system).toUpperCase()}${detail.examYear ? ` ${detail.examYear}` : ''} · ${formatDate(detail.submittedAt)}`; ui.detail.append(header);
  const overall = create('section', 'rsa-overall-feedback');
  const overallText = create('div', 'reading-rich-editor');
  overallText.contentEditable = 'true';
  overallText.dataset.overallFeedback = '';
  overallText.setAttribute('role', 'textbox');
  overallText.setAttribute('aria-label', '整體評語');
  overallText.setAttribute('aria-multiline', 'true');
  overallText.dataset.placeholder = '總結這份閱讀練習的優點、常見問題及下一步。';
  renderReadingRichText(overallText, detail.feedback?.overallComment || '', detail.feedback?.questionFeedback?.[0]?.overallRuns);
  overall.append(create('strong', '', '整體評語'), createReadingHighlightToolbar(overallText, {
    onMissingSelection: () => toast('請先選取評語中的文字。')
  }), overallText);
  const saved = feedbackMap(detail); let previousGroup = ''; (detail.questions || []).forEach((question, index) => {
    const sourceQuestion = questionSource(source, question.number); if (sourceQuestion?.group && sourceQuestion.group !== previousGroup) { appendReadingGroupIntro(ui.detail, source, sourceQuestion); previousGroup = sourceQuestion.group; }
    const card = create('article', 'rsa-feedback-question'); card.dataset.questionKey = question.key;
    const title = create('h3'); title.append(createReadingHorseBadge(index, `Question ${Number(question.number || 0)}`), document.createTextNode(`Question ${Number(question.number || 0)}`)); const prompt = create('p', 'rsa-feedback-question__prompt', sourceQuestion?.prompt || question.prompt || ''); card.append(title, prompt); appendReadingQuestionStructure(card, sourceQuestion);
    if (question.context) card.append(create('blockquote', '', question.context));
    const row = saved.get(String(question.key)) || {};
    const answer = create('section', 'rsa-student-answer'); answer.innerHTML = '<strong>學生答案 · 可選取文字標記</strong><div class="reading-rich-editor rsa-answer-editor" contenteditable="true" role="textbox"></div>';
    const answerEditor = $('.rsa-answer-editor', answer); answerEditor.dataset.answerHighlight = question.key; renderReadingRichText(answerEditor, question.answer || '', row.answerRuns); answerEditor.addEventListener('beforeinput', (event) => event.preventDefault()); answerEditor.addEventListener('paste', (event) => event.preventDefault()); answer.append(createReadingHighlightToolbar(answerEditor, { onMissingSelection: () => toast('請先選取學生答案中的文字。') })); card.append(answer);
    const grading = create('section', 'rsa-answer-grading'); grading.innerHTML = '<strong>答案結果</strong><label>判定<select data-question-correctness><option value="">尚未評定</option><option value="correct">正確 ✓</option><option value="wrong">錯誤 ✕</option></select></label><label>參考答案（選填）<input data-question-correct-answer maxlength="10000"></label>';
    const savedCorrectness = typeof row.isCorrect === 'boolean' ? row.isCorrect : question.isCorrect;
    $('[data-question-correctness]', grading).value = savedCorrectness === true ? 'correct' : savedCorrectness === false ? 'wrong' : '';
    $('[data-question-correct-answer]', grading).value = row.correctAnswer || question.correctAnswer || ''; card.append(grading);
    card.append(createFeedbackEditor(question.key, row));
    let submittedParts = Array.isArray(question.parts) ? question.parts : []; if (submittedParts.length <= 1 && Array.isArray(sourceQuestion?.parts) && sourceQuestion.parts.length > 1) { const lines = String(question.answer || '').split(/\n/u); submittedParts = sourceQuestion.parts.map((part, partIndex) => ({ key: String(part.key || partIndex + 1), label: String(part.label || ''), answer: String(lines[partIndex] || '') })); }
    if (submittedParts.length > 1) { const partWrap = create('section', 'rsa-part-feedbacks'); partWrap.append(create('h4', '', '分題評語')); submittedParts.forEach((part, partIndex) => { const savedPart = row.partFeedback?.find((item) => String(item.key) === String(part.key)) || {}; const panel = create('article', 'rsa-part-feedback-panel'); panel.append(create('strong', '', part.label || `分題 ${partIndex + 1}`), create('p', '', `學生答案：${part.answer || ''}`), createFeedbackEditor(question.key, savedPart, String(part.key || partIndex + 1))); partWrap.append(panel); }); card.append(partWrap); }
    const evidence = create('label', 'rsa-evidence-editor'); evidence.textContent = '引用文章證據'; const evidenceText = create('textarea'); evidenceText.dataset.questionEvidence = question.key; evidenceText.placeholder = '貼上文章中的相關句子；學生端會以置中矩形證據框顯示。'; evidenceText.value = row.evidence || ''; evidence.append(evidenceText); card.append(evidence); ui.detail.append(card);
  });
  ui.detail.append(overall);
  const actions = create('div', 'rsa-feedback-actions'); const status = create('span', 'rsa-feedback-status', detail.feedback ? `目前：${detail.feedback.status === 'published' ? '已發表' : '草稿'}${detail.feedback.studentReadAt ? ' · 學生已閱讀' : ''}` : '尚未儲存評語');
  const draft = create('button', '', '儲存草稿'); draft.type = 'button'; draft.addEventListener('click', () => void saveFeedback('draft')); const publish = create('button', 'rsa-primary', '發表給學生'); publish.type = 'button'; publish.addEventListener('click', () => void saveFeedback('published')); actions.append(status, draft, publish); ui.detail.append(actions);
}

async function openSubmission(id) {
  state.selectedSubmissionId = id; renderSubmissions(); ui.detail.replaceChildren(empty('正在載入提交及評語…'));
  try { const detail = await rpc('reading_submission_admin_detail', { p_token: state.token, p_submission_id: id }); const source = await loadReadingSubmissionSource(detail); if (state.selectedSubmissionId === id) { state.currentSource = source; renderDetail(detail, source); } }
  catch (error) { if (state.selectedSubmissionId === id) ui.detail.replaceChildren(empty(error.message || '未能載入提交。')); }
}

function commentFields(editor) {
  const rich = readReadingRichText(editor);
  const feedback = rich.text.trim();
  const offset = rich.text.length - rich.text.trimStart().length;
  const feedbackRuns = rich.runs.map(run => ({
    ...run, start: Math.max(0, run.start - offset), end: Math.min(feedback.length, run.end - offset)
  })).filter(run => run.end > run.start);
  const result = { feedback, feedbackRuns };
  if (editor.dataset.feedbackLayout) result.feedbackLayout = editor.dataset.feedbackLayout;
  if (editor.passageRefs) result.passageRefs = editor.passageRefs;
  return result;
}

async function saveFeedback(status) {
  if (!state.currentDetail || state.busy) return;
  const feedback = $$('[data-question-key]', ui.detail).map((card) => {
    const key = card.dataset.questionKey; const editor = card.querySelector(`[data-question-feedback="${CSS.escape(key)}"]:not([data-question-feedback-part])`); const answerEditor = card.querySelector(`[data-answer-highlight="${CSS.escape(key)}"]`); const richAnswer = answerEditor ? readReadingRichText(answerEditor) : { runs: [] };
    const partFeedback = $$('[data-question-feedback-part]', card).map(partEditor => ({
      key: partEditor.dataset.questionFeedbackPart, ...commentFields(partEditor)
    }));
    const correctness = card.querySelector('[data-question-correctness]')?.value || '';
    return { key, ...commentFields(editor), answerRuns: richAnswer.runs, evidence: card.querySelector(`[data-question-evidence="${CSS.escape(key)}"]`)?.value.trim() || '', partFeedback, isCorrect: correctness === 'correct' ? true : correctness === 'wrong' ? false : null, correctAnswer: card.querySelector('[data-question-correct-answer]')?.value.trim() || '' };
  });
  const overallRich = readReadingRichText($('[data-overall-feedback]', ui.detail));
  const overall = overallRich.text.trim();
  // The RPC keeps the overall comment as plain text. Store its optional styling
  // once on the first feedback row so legacy readers still get clean text.
  if (feedback.length && overallRich.runs.length) {
    const offset = overallRich.text.length - overallRich.text.trimStart().length;
    feedback[0].overallRuns = overallRich.runs.map(run => ({
      ...run, start: Math.max(0, run.start - offset), end: Math.min(overall.length, run.end - offset)
    })).filter(run => run.end > run.start);
  }
  state.busy = true; $$('button,textarea,[contenteditable]', ui.detail).forEach((node) => { if ('disabled' in node) node.disabled = true; else node.contentEditable = 'false'; });
  try {
    await rpc('reading_submission_admin_save_feedback', { p_token: state.token, p_submission_id: state.currentDetail.id, p_question_feedback: feedback, p_overall_comment: overall, p_status: status });
    toast(status === 'published' ? '逐題評語已發表給學生。' : '評語草稿已安全儲存。'); await refreshDashboard(); await openSubmission(state.currentDetail.id);
  } catch (error) { toast(error.message || '未能儲存評語。'); }
  finally { state.busy = false; $$('button,textarea,[contenteditable]', ui.detail).forEach((node) => { if ('disabled' in node) node.disabled = false; else node.contentEditable = 'true'; }); }
}

async function logout() { try { if (state.token) await rpc('reading_submission_admin_logout', { p_token: state.token }); } catch {} showLogin(); }

ui.loginForm.addEventListener('submit', login);
$('[data-admin-refresh]').addEventListener('click', () => void refreshDashboard().catch((error) => toast(error.message || '重新整理失敗。')));
$('[data-admin-logout]').addEventListener('click', () => void logout());
ui.search.addEventListener('input', renderSubmissions); ui.statusFilter.addEventListener('change', renderSubmissions);
ui.proxyForm.addEventListener('submit', proxySubmit); $('[data-add-proxy-question]').addEventListener('click', () => addProxyQuestion());
ui.proxySystem.addEventListener('change', () => { ui.proxyYear.required = ui.proxySystem.value === 'dse'; });
addProxyQuestion(); void restore();
