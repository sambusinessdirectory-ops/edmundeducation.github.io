import {createReadingQuestionRenderer} from './reading-question-controls.mjs?v=20261024-curation1';
import { calculateAnswerProgress, scanningSections, BOOKMARK_LABELS, bookmarkTarget, readingBookmarkLink, validateReadingAudioTimings } from './reading-comprehension-features.mjs?v=20261018-dse-word-bookmarks1';
import { buildReadingSubmissionQuestions, createReadingSubmissionsController } from './reading-student-submissions.mjs?v=20261229-ielts1';
import { usefulReadingInstruction } from './reading-submission-source.mjs?v=20261219-review1';

import { DEEP_ANALYSIS_ARTICLES, createDeepAnalysisReader } from './dse-deep-analysis.mjs?v=20261227-nine1';
const questionRenderer = createReadingQuestionRenderer({escapeHtml,dseTranslationCopy,isDse:()=>state.system==='dse',getChinese:(...args)=>window.DseReadingTranslations?.get(...args),interactiveWords});
let deepReader;
let superReader;
let superReaderUserId;
let superReaderLoading = false;

const CONFIG = window.EDMUND_SUPABASE || {};
const SESSION_KEY = "edmund-reading-comprehension-session-v1";
const MOCK_EXAM_KEY = "edmund-ielts-reading-mock-exams-v1";
let ARTICLE_ID = "p1-069-albert-einstein";
const CATALOGUE_VERSION = '20260829-audio1';
const DSE_CATALOGUE_VERSION = '20261001-dse-2024-a-native-v1';
const DSE_PAPER_SCANS_VERSION = '20260930-native-paper1';
const DSE_PAGE_LAYOUT_VERSION = '20261001-dse-2024-a-native-v1';
const AUDIO_MANIFEST = window.EDMUND_READING_AUDIO || {};
const QUESTION_TYPE_INDEX = window.EDMUND_IELTS_READING_QUESTION_TYPES || { taxonomy: [], articles: [] };
const audioTimingCache = new Map();
let dsePaperScansPromise;
let dsePageLayoutsPromise;
let reconstructedPaperNodes = null;

const state = {
  supabase: null, token: "", user: null, view: "login", data: null, analysis: null,
  system: 'ielts', dseCatalogue: [], dseCataloguePromise: null, dseSort: 'desc', dsePaperMode: 'practice',
  dseTypes: null, dseTypesPromise: null, dseSelectedType: '',
  dseAttemptId: null, dseSubmitted: false, dseRemoteReady: false, dseSavePromise: null, dseSaveTimer: 0,
  attemptId: null, answers: {}, results: {}, bookmarks: new Set(), bookmarkItems: new Map(), pendingBookmarks: new Set(), bookmarkError: false, activeAnalysis: 0, activeSkimming: 0, analysisMode: 'analysis',
  timerRunning: false, durationMs: 0, timerStartedAt: 0, timerHandle: 0, autosaveHandle: 0,
  timerMode: "stopwatch", countdownMinutes: 20, forceSubmit: false, submitting: false,
  answerTimings: {}, scanAssignments: {}, wordIndex: 0, toastHandle: 0, dashboard: null,
  audioItem: null, audioSetup: false, audioStopAt: null, passageTab: 1, exerciseReady: false,
  catalogue: [], cataloguePage: 0, cataloguePromise: null, opening: false, savePromise: null,
  questionType: "", questionTypeQuery: "", mockExam: null, fullExam: null, fullExamSavePromise: null, fullExamSaveTimer: 0, fullExamFinishing: false, lastResultPayload: null
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const el = {
  views: $$('[data-view]'), connection: $('[data-connection]'), user: $('[data-user]'), logout: $('[data-logout]'), home: $('[data-home]'),
  loginForm: $('[data-login-form]'), loginStatus: $('[data-login-status]'), loginButton: $('[data-login-button]'), welcome: $('[data-welcome]'),
  progressToggle: $('[data-progress-toggle]'), progressPanel: $('[data-progress-panel]'), progressLabel: $('[data-progress-label]'),
  questionChart: $('[data-question-chart]'), timeChart: $('[data-time-chart]'), questionTotal: $('[data-question-total]'), timeTotal: $('[data-time-total]'), history: $('[data-history-list]'),
  passage: $('[data-passage]'), questions: $('[data-questions]'), questionForm: $('[data-question-form]'), submissionStatus: $('[data-submission-status]'),
  timer: $('[data-timer]'), timerToggle: $('[data-timer-toggle]'), timerMode: $('[data-timer-mode]'), timerModeLabel: $('[data-timer-mode-label]'), countdownLabel: $('[data-countdown-label]'), countdownMinutes: $('[data-countdown-minutes]'), forceLabel: $('[data-force-label]'), forceSubmit: $('[data-force-submit]'),
  translationButton: $('[data-translation-menu]'), translationPanel: $('[data-translation-panel]'), translationAll: $('[data-translation-all]'),
  audio: $('[data-reading-audio]'), audioToggle: $('[data-audio-toggle]'), audioBack: $('[data-audio-back]'), audioSeek: $('[data-audio-seek]'), audioTime: $('[data-audio-time]'), audioRate: $('[data-audio-rate]'), sync: $('[data-sync-highlight]'),
  skimmingDialog: $('[data-skimming-dialog]'), analysisDialog: $('[data-analysis-dialog]'), toast: $('[data-toast]'),
  questionTypeSearch: $('[data-question-type-search]'), questionTypeResultCount: $('[data-question-type-result-count]'),
  questionTypeChips: $('[data-question-type-chips]'), questionTypeSelection: $('[data-question-type-selection]'),
  questionTypeResults: $('[data-question-type-results]'), questionTypeEmpty: $('[data-question-type-empty]'),
  dseYearGrid: $('[data-dse-year-grid]'), dseCatalogueStatus: $('[data-dse-catalogue-status]')
};

function escapeHtml(value) { return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"); }
function listFrom(value) { if (Array.isArray(value)) return value; if (typeof value === 'string' && value.trim()) return [value]; if (value && typeof value === 'object') return Object.values(value); return []; }
function normaliseSearch(value) { return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase(); }
function createNode(tagName, className = '', text = '') { const node = document.createElement(tagName); if (className) node.className = className; if (text) node.textContent = text; return node; }

const questionTypes = listFrom(QUESTION_TYPE_INDEX.types || QUESTION_TYPE_INDEX.taxonomy).map((type) => ({
  key: String(type?.key || type?.id || '').trim(),
  en: String(type?.en || type?.nameEn || type?.titleEn || type?.title || '').trim(),
  zh: String(type?.zh || type?.nameZh || type?.titleZh || type?.translation || '').trim(),
  aliases: listFrom(type?.aliases).map((alias) => String(alias || '').trim()).filter(Boolean)
})).filter((type) => type.key && type.en && type.zh);
const questionTypesByKey = new Map(questionTypes.map((type) => [type.key, type]));
const questionTypeUmbrellas = listFrom(QUESTION_TYPE_INDEX.umbrellaAliases).map((umbrella) => ({
  key: String(umbrella?.key || umbrella?.id || '').trim(),
  en: String(umbrella?.en || umbrella?.nameEn || '').trim(),
  zh: String(umbrella?.zh || umbrella?.nameZh || '').trim(),
  aliases: listFrom(umbrella?.aliases).map((alias) => String(alias || '').trim()).filter(Boolean),
  typeKeys: listFrom(umbrella?.typeKeys || umbrella?.typeIds).map((key) => String(key || '').trim())
})).filter((umbrella) => umbrella.key && umbrella.typeKeys.length);
const questionTypeArticles = listFrom(Array.isArray(QUESTION_TYPE_INDEX.articles) ? QUESTION_TYPE_INDEX.articles : QUESTION_TYPE_INDEX.articlesById || QUESTION_TYPE_INDEX.articles).filter((article) => article && typeof article === 'object');

function questionTypeKeysForArticle(article) {
  let raw = article?.types || article?.questionTypes || article?.typeKeys || [];
  if (!listFrom(raw).length && article?.questionsByType && typeof article.questionsByType === 'object') raw = Object.keys(article.questionsByType);
  return listFrom(raw).map((entry) => String(entry?.key || entry?.id || entry || '').trim()).filter((key, index, keys) => questionTypesByKey.has(key) && keys.indexOf(key) === index);
}
function matchingQuestionTypes(query) {
  const needle = normaliseSearch(query); if (!needle) return questionTypes;
  const compactNeedle = needle.replace(/\s+/g, ''); const matchingKeys = new Set();
  questionTypes.forEach((type) => {
    const haystack = normaliseSearch([type.key, type.en, type.zh, ...type.aliases].join(' ')); const compactHaystack = haystack.replace(/\s+/g, '');
    if (haystack.includes(needle) || needle.includes(haystack) || compactHaystack.includes(compactNeedle) || compactNeedle.includes(compactHaystack)) matchingKeys.add(type.key);
  });
  questionTypeUmbrellas.forEach((umbrella) => {
    const haystack = normaliseSearch([umbrella.key, umbrella.en, umbrella.zh, ...umbrella.aliases].join(' ')); const compactHaystack = haystack.replace(/\s+/g, '');
    if (haystack.includes(needle) || needle.includes(haystack) || compactHaystack.includes(compactNeedle) || compactNeedle.includes(compactHaystack)) umbrella.typeKeys.forEach((key) => matchingKeys.add(key));
  });
  return questionTypes.filter((type) => matchingKeys.has(type.key));
}
function numericQuestions(value) {
  if (Array.isArray(value)) return value.flatMap(numericQuestions).filter((number, index, numbers) => numbers.indexOf(number) === index).sort((a, b) => a - b);
  if (Number.isInteger(value)) return [value]; const numbers = [];
  for (const match of String(value || '').matchAll(/(\d{1,2})(?:\s*[–—-]\s*(\d{1,2}))?/g)) { const from = Number(match[1]); const to = Number(match[2] || match[1]); if (from < 1 || to < from || to > 99) continue; for (let number = from; number <= to; number++) numbers.push(number); }
  return numbers.filter((number, index) => numbers.indexOf(number) === index).sort((a, b) => a - b);
}
function compactQuestionRanges(value) {
  const numbers = numericQuestions(value); if (!numbers.length) return ''; const ranges = []; let start = numbers[0]; let end = start;
  for (const number of numbers.slice(1)) { if (number === end + 1) end = number; else { ranges.push(start === end ? String(start) : `${start}–${end}`); start = number; end = number; } }
  ranges.push(start === end ? String(start) : `${start}–${end}`); return ranges.join('、');
}
function articleQuestionsForType(article, typeKey) {
  const articleType = listFrom(article?.types).find((entry) => String(entry?.key || entry?.id || '').trim() === typeKey);
  return compactQuestionRanges(article?.questionsByType?.[typeKey] ?? article?.questionRanges?.[typeKey] ?? article?.rangesByType?.[typeKey] ?? articleType?.questionNumbers ?? articleType?.ranges);
}
function articleHasQuestionType(article, typeKey) { return questionTypeKeysForArticle(article).includes(typeKey); }
function questionTypeArticleCount(typeKey) { return questionTypeArticles.reduce((count, article) => count + (articleHasQuestionType(article, typeKey) ? 1 : 0), 0); }
function setConnection(text, status) { el.connection.textContent = text; el.connection.dataset.state = status; }
function setStatus(text = "", status = "") { el.loginStatus.textContent = text; el.loginStatus.dataset.state = status; }
function showToast(message) { clearTimeout(state.toastHandle); el.toast.textContent = message; el.toast.hidden = false; state.toastHandle = setTimeout(() => { el.toast.hidden = true; }, 3600); }
const dseActivity = { ms: 0, started: 0 };
function pauseDseActivity() {
  if (dseActivity.started) dseActivity.ms += Date.now() - dseActivity.started;
  dseActivity.started = 0;
}
function resumeDseActivity() {
  if (document.querySelector('.deep-reader[data-whole][open]')) return;
  if (state.system === 'dse' && state.view === 'exercise' && !state.dseSubmitted && !document.hidden && !document.body.classList.contains('rc-open') && !dseActivity.started) dseActivity.started = Date.now();
}
function dsePracticeDuration() { return Math.min(86400000, Math.round(dseActivity.ms + (dseActivity.started ? Date.now() - dseActivity.started : 0))); }
function showView(view) {
  closeIeltsMotion();
  superReader?.close();
  deepReader?.close();
  if (view !== 'exercise') closeInteractiveFlashcards({ clearFrame: true });
  pauseDseActivity();
  const sharedDestination = view === 'dse-dashboard' ? $('[data-view="dse-dashboard"] [data-dse-year-grid]') : view === 'dashboard' ? $('[data-view="dashboard"] .mock-exam-panel') : null;
  if (typeof sharedDestination?.before === 'function') {
    sharedDestination.before(el.progressToggle, el.progressPanel);
    const library = $('[data-bookmark-library]')?.closest('.bookmark-library');
    const libraryDestination = view === 'dashboard' ? $('[data-view="dashboard"] .catalogue-tools') : sharedDestination;
    if (library && typeof libraryDestination?.before === 'function') libraryDestination.before(library);
  }
  state.view = view; el.views.forEach((node) => { node.hidden = node.dataset.view !== view; });
  const feedbackHeaderTools = document.querySelector('[data-reading-feedback-header-tools]');
  if (feedbackHeaderTools) feedbackHeaderTools.hidden = view !== 'student-submissions';
  resumeDseActivity();
  const signedIn = Boolean(state.user && state.token); el.user.hidden = !signedIn; el.logout.hidden = !signedIn; el.home.hidden = !signedIn || view === "login" || view === "reading-home";
  if (signedIn) el.user.textContent = `${state.user.name} · 學生`;
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  requestAnimationFrame(() => {
    updateFloatingOffsets();
    const heading = el.views.find((node) => node.dataset.view === view)?.querySelector('h1, h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true });
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
  });
}

function initialiseSupabase() {
  if (state.supabase) return state.supabase;
  if (!window.supabase?.createClient || !CONFIG.url || !CONFIG.anonKey) throw new Error("登入服務暫時未能載入，請重新整理頁面。");
  let storage; try { storage = sessionStorage; } catch { storage = undefined; }
  state.supabase = window.supabase.createClient(CONFIG.url, CONFIG.anonKey, { auth: { persistSession: Boolean(storage), ...(storage ? { storage } : {}), autoRefreshToken: true, detectSessionInUrl: false } });
  return state.supabase;
}
async function ensureSession() {
  const client = initialiseSupabase(); const current = await client.auth.getSession(); if (current.error) throw current.error;
  if (current.data?.session?.user?.id) return client;
  const created = await client.auth.signInAnonymously(); if (created.error) throw created.error;
  if (!created.data?.session?.user?.id) throw new Error("未能建立安全登入連線。"); return client;
}
async function rpc(name, args) { const client = await ensureSession(); const { data, error } = await client.rpc(name, args); if (error) throw error; return data; }
const readingSubmissions = createReadingSubmissionsController({
  rpc,
  getToken: () => state.token,
  showView,
  showToast,
  isBookmarked: ({ submission, question }) => state.bookmarks.has(`${submission.sourceId}:question:${Number(question.number)}`),
  toggleBookmark: async ({ submission, question }) => {
    const key = `${submission.sourceId}:question:${Number(question.number)}`;
    const item = {
      key,
      title: `[題目] ${submission.title || submission.sourceId} · Question ${Number(question.number)}`,
      detail: String(question.prompt || '').slice(0, 2800),
      href: readingBookmarkLink({ article: submission.sourceId, kind: 'question', number: Number(question.number) }),
      label: `Question ${Number(question.number)}`
    };
    await toggleReadingBookmark(item);
    return state.bookmarks.has(key);
  }
});

async function transferCurrentReadingSubmission(resultPayload = null) {
  const questions = buildReadingSubmissionQuestions(state.data, state.answers, resultPayload);
  if (!questions.length) return null;
  const yearMatch = String(ARTICLE_ID || '').match(/20\d{2}/u);
  const year = Number(state.data?.year || yearMatch?.[0] || 0) || null;
  return readingSubmissions.capture({
    attemptId: state.system === 'dse' ? state.dseAttemptId : state.attemptId,
    system: state.system,
    sourceId: ARTICLE_ID,
    sourceRevision: state.data?.questionRevision || 'v1',
    title: state.data?.title || ARTICLE_ID,
    examYear: year,
    questions
  });
}
function saveSession() { try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...state.user, token: state.token, role: "student" })); } catch {} }
function clearSession() { closeIeltsMotion(); deepReader?.close(); superReader?.destroy(); superReader = null; superReaderUserId = null; state.token = ""; state.user = null; state.mockExam = null; state.fullExam = null; state.dseRemoteReady = false; clearTimeout(state.dseSaveTimer); state.bookmarks.clear(); state.bookmarkItems.clear(); state.exerciseReady = false; state.bookmarkError = false; closePopovers(); clearInterval(state.timerHandle); clearInterval(state.autosaveHandle); setBookmarkLibraryOpen(false); updateBookmarkControls(); try { sessionStorage.removeItem(SESSION_KEY); } catch {} }
function readSession() { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch { return null; } }
async function validateToken(token) {
  const rows = await rpc("flashcard_student_session_profile", { p_token: token }); const row = Array.isArray(rows) ? rows[0] : null;
  if (!row?.id || !row?.name || !row?.session_token) return false;
  state.token = String(row.session_token); state.user = { id: String(row.id), name: String(row.name), role: "student" }; saveSession();
  window.EdmundSystemNav?.rememberStudentSession({ token: state.token, id: state.user.id, name: state.user.name, role: "student" }); return true;
}
async function login(username, password) { const rows = await rpc("flashcard_student_login", { p_name: username, p_password: password }); const row = Array.isArray(rows) ? rows[0] : null; return row?.session_token ? validateToken(String(row.session_token)) : false; }
async function loadCatalogue() {
  if (state.catalogue.length) return state.catalogue;
  if (!state.cataloguePromise) state.cataloguePromise = (async () => {
    const response = await fetch(`reading-comprehension-catalogue.json?v=${CATALOGUE_VERSION}`);
    if (!response.ok) throw new Error('未能載入文章目錄。');
    const payload = await response.json();
    if (!Array.isArray(payload.articles) || !payload.articles.length) throw new Error('文章目錄資料有誤。');
    state.catalogue = payload.articles; $('[data-catalogue-count]').textContent = String(state.catalogue.length); return state.catalogue;
  })().finally(() => { state.cataloguePromise = null; });
  return state.cataloguePromise;
}
async function loadDseCatalogue() {
  if (state.dseCatalogue.length) return state.dseCatalogue;
  if (!state.dseCataloguePromise) state.dseCataloguePromise = (async () => {
    const response = await fetch(`dse-reading-catalogue.json?v=${DSE_CATALOGUE_VERSION}`);
    if (!response.ok) throw new Error('未能載入 DSE 年份目錄。');
    const payload = await response.json();
    if (!Array.isArray(payload.years) || payload.years.length !== 15) throw new Error('DSE 年份目錄資料有誤。');
    state.dseCatalogue = payload.years;
    return state.dseCatalogue;
  })().finally(() => { state.dseCataloguePromise = null; });
  return state.dseCataloguePromise;
}
async function loadDseQuestionTypes() {
  if (state.dseTypes) return state.dseTypes;
  if (!state.dseTypesPromise) state.dseTypesPromise = (async () => {
    const response = await fetch('dse-reading-question-types.json?v=20261021-dse-types1');
    if (!response.ok) throw new Error('未能載入 DSE 題型索引。');
    const payload = await response.json();
    if (payload.paperCount !== 45 || !Array.isArray(payload.papers) || payload.papers.length !== 45 ||
        payload.questionCount !== payload.papers.reduce((count, paper) => count + (paper.questions?.length || 0), 0))
      throw new Error('DSE 題型索引資料有誤。');
    state.dseTypes = payload;
    return payload;
  })().finally(() => { state.dseTypesPromise = null; });
  return state.dseTypesPromise;
}
function renderDseQuestionTypes() {
  const index = state.dseTypes;
  const chips = $('[data-dse-question-type-chips]');
  const results = $('[data-dse-question-type-results]');
  const status = $('[data-dse-question-type-status]');
  if (!index || !chips || !results || !status) return;
  const query = normaliseSearch($('[data-dse-question-type-search]').value);
  const types = index.types.filter(type => !query || [type.en, type.zh, ...type.aliases].some(term => normaliseSearch(term).includes(query)));
  if (query && !types.some(type => type.id === state.dseSelectedType)) state.dseSelectedType = '';
  chips.innerHTML = types.map(type => {
    const count = index.papers.reduce((total, paper) => total + paper.questions.filter(question => question.types.includes(type.id)).length, 0);
    return `<button type="button" data-dse-question-type="${escapeHtml(type.id)}" aria-pressed="${state.dseSelectedType === type.id}"><strong>${escapeHtml(type.en)}</strong><span>${escapeHtml(type.zh)}</span><small>${count} 題</small></button>`;
  }).join('');
  const selected = index.types.find(type => type.id === state.dseSelectedType);
  if (!selected) {
    status.textContent = query ? `找到 ${types.length} 種題型；請選擇一種。` : `45 份試卷、${index.questionCount} 題；請選擇題型。`;
    results.replaceChildren();
    return;
  }
  const papers = index.papers.map(paper => ({...paper, matches:paper.questions.filter(question => question.types.includes(selected.id))}))
    .filter(paper => paper.matches.length)
    .sort((a,b) => b.year - a.year || ({A:0,B1:1,B2:2}[a.section] - {A:0,B1:1,B2:2}[b.section]));
  const count = papers.reduce((total,paper) => total + paper.matches.length,0);
  status.textContent = `${selected.en} · ${selected.zh}：${count} 題，分佈於 ${papers.length} 份試卷。點選題號即可開始。`;
  results.innerHTML = papers.map(paper => `<section class="dse-question-type-paper" data-part="${escapeHtml(paper.section)}"><div class="dse-question-type-paper__stone"><strong>${paper.year} Part ${escapeHtml(paper.section)}</strong><span>${escapeHtml(paper.title)}</span></div><div class="dse-question-type-numbers">${paper.matches.map(question => `<button type="button" data-dse-type-paper="${escapeHtml(paper.id)}" data-dse-type-question="${question.number}" aria-label="${paper.year} Part ${escapeHtml(paper.section)} 第 ${question.number} 題">Q${question.number}</button>`).join('')}</div></section>`).join('');
}
async function loadArticleData(id = ARTICLE_ID) {
  await loadCatalogue();
  const entry = state.catalogue.find((item) => item.id === id);
  if (!entry) throw new Error('這篇練習暫未開放。');
  if (state.data?.id === id && state.analysis) return;
  const analysisFile = entry.analysisId.startsWith('analysis-') || ['mungo-man','if-you-can-get-used-to-the-taste'].includes(entry.analysisId)
    ? `reading-comprehension-data/${entry.analysisId.startsWith('analysis-') ? entry.analysisId : `analysis-${entry.analysisId}`}.json`
    : `ielts-reading-analysis-data/${entry.analysisId}.json`;
  const [dataResponse, analysisResponse] = await Promise.all([fetch(`reading-comprehension-data/${id}.json?v=${entry.version}`), fetch(`${analysisFile}?v=${entry.version}`)]);
  if (!dataResponse.ok || !analysisResponse.ok) throw new Error("未能載入閱讀練習資料。");
  const [data, analysis] = await Promise.all([dataResponse.json(), analysisResponse.json()]);
  if (data.id !== id || !Array.isArray(data.questions) || !data.paragraphs?.length) throw new Error('文章資料不符。');
  if (state.token && !data.paragraphs.every((p) => p.translation)) {
    try {
      const translation = await rpc('reading_comprehension_article_translation', { p_token: state.token, p_article_id: id });
      applyArticleTranslation(data, translation);
    } catch (error) {
      // Optional support must never prevent the English exercise from opening.
      data.translationLoadFailed = true;
      console.warn('Reading translation unavailable', error);
    }
  }
  ARTICLE_ID = id; state.data = data; state.analysis = analysis;
  state.activeAnalysis = 0; state.activeSkimming = 0;
}
async function loadDseArticleData(id) {
  const years = await loadDseCatalogue();
  const entry = years.flatMap((year) => Object.values(year.sections || {}).filter(Boolean)).find((item) => item.id === id);
  if (!entry) throw new Error('這份 DSE 練習尚未加入。');
  if (state.data?.id === id && state.system === 'dse') return entry;
  const response = await fetch(`dse-reading-data/${id}.json?v=${entry.version}`);
  if (!response.ok) throw new Error('未能載入 DSE 閱讀練習資料。');
  const data = await response.json();
  if (data.id !== id || !Array.isArray(data.questions) || !data.paragraphs?.length || data.displayMode) throw new Error('DSE 閱讀練習資料不符。');
  if (state.token) {
    try {
      const translation = await rpc('dse_reading_article_translation', { p_token: state.token, p_article_id: id });
      if (translation && !window.DseReadingTranslations?.apply(data, translation)) throw new Error('Translation source mismatch');
    } catch (error) {
      data.translationLoadFailed = true;
      console.warn('DSE translation unavailable', error);
    }
  }
  ARTICLE_ID = id; state.data = data; state.analysis = null;
  state.activeAnalysis = 0; state.activeSkimming = 0;
  return entry;
}
function applyArticleTranslation(data, translation) {
  if (!translation || translation.articleId !== data.id || translation.locale !== 'zh-Hant'
      || translation.sourceTitle !== data.title || translation.sourceHeading !== (data.sourceHeading || '')
      || typeof translation.title !== 'string' || !translation.title.trim()
      || typeof translation.heading !== 'string'
      || !Array.isArray(translation.paragraphs) || translation.paragraphs.length !== data.paragraphs.length) return false;
  // Reject the entire payload on source drift: never attach Chinese to a
  // different English paragraph or silently show an incomplete translation.
  if (!data.paragraphs.every((paragraph, index) => {
    const copy = translation.paragraphs[index];
    return copy?.number === paragraph.number && copy.source === paragraph.text
      && typeof copy.translation === 'string' && copy.translation.trim();
  })) return false;
  data.paragraphs.forEach((paragraph, index) => { paragraph.translation = translation.paragraphs[index].translation; });
  data.titleTranslation = translation.title; data.headingTranslation = translation.heading;
  return true;
}
async function loadBookmarks() {
  const token = state.token;
  try {
    const rows = await rpc("learning_portal_list_bookmarks", { p_token: token, p_system_key: "reading-comprehension" });
    if (token !== state.token) return;
    state.bookmarkItems = new Map((Array.isArray(rows) ? rows : []).map((row) => [String(row.item_key), { ...row, key: String(row.item_key) }]));
    state.bookmarks = new Set(state.bookmarkItems.keys()); state.bookmarkError = false; updateBookmarkControls();
  } catch (error) { if (token !== state.token) return; console.warn("Reading bookmarks unavailable", error); state.bookmarkError = true; renderBookmarkLibrary(); }
}
async function handleLogin(event) {
  event.preventDefault(); const form = new FormData(el.loginForm); const username = String(form.get("username") || "").trim(); const password = String(form.get("password") || "");
  if (!username || !password) return setStatus("請輸入用戶名稱及密碼。", "error");
  el.loginButton.disabled = true; setStatus("正在核對帳戶…");
  try { if (!await login(username, password)) throw new Error("用戶名稱或密碼不正確。"); await Promise.all([loadCatalogue(), loadBookmarks()]); el.loginForm.reset(); setStatus(); setConnection("已安全連接", "online"); await openInitialView({ afterLogin: true }); showToast(`您好，${state.user.name}！`); }
  catch (error) { console.warn(error); setStatus(error.message || "登入失敗，請稍後再試。", "error"); setConnection("連線失敗", "error"); }
  finally { el.loginButton.disabled = false; }
}
async function restoreSession() {
  const universal = window.EdmundSystemNav?.getStudentSession?.(); const local = readSession(); const candidate = universal?.role === "student" ? universal : local?.role === "student" ? local : null;
  if (!candidate?.token) return false; try { return await validateToken(String(candidate.token)); } catch { clearSession(); return false; }
}
async function logout() { pauseTimer(); el.audio.pause(); await saveAttempt(false, false, true); window.EdmundSystemNav?.forgetStudentSession(); clearSession(); try { await state.supabase?.auth.signOut(); } catch {} const url = clearReadingRoute(new URL(location.href)); history.replaceState({}, '', url); document.title = '閱讀理解學習系統｜EdmundEducation'; setConnection("已連線", "online"); showView("login"); }

function formatDuration(ms) { const seconds = Math.max(0, Math.floor(Number(ms || 0) / 1000)); return `${Math.floor(seconds / 60)} 分 ${String(seconds % 60).padStart(2, "0")} 秒`; }
function formatClock(ms) { const seconds = Math.max(0, Math.floor(Number(ms || 0) / 1000)); return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`; }
function currentDuration() { return state.durationMs + (state.timerRunning ? Date.now() - state.timerStartedAt : 0); }
function isFullExamOpen() { return state.fullExam?.status === 'active' && state.view === 'exercise' && $('[data-view="exercise"]').classList.contains('full-exam-active'); }
function updateTimer() {
  if (isFullExamOpen()) {
    const remaining = Math.max(0, Date.parse(state.fullExam.endsAt) - Date.now());
    el.timer.textContent = formatClock(remaining);
    el.timerModeLabel.textContent = `${state.fullExam.examType === 'ielts' ? 'IELTS' : 'DSE'} 完整試卷倒數`;
    if (!remaining && !state.fullExamFinishing) void finishFullExam(true);
    return;
  }
  const expectedMockArticle = state.mockExam?.articles?.[state.mockExam.index]?.id;
  if (['active', 'time-up'].includes(state.mockExam?.status) && expectedMockArticle === ARTICLE_ID) {
    const remaining = Math.max(0, Number(state.mockExam.endsAt) - Date.now());
    el.timer.textContent = formatClock(remaining);
    el.timerModeLabel.textContent = `模擬試倒數 · Passage ${state.mockExam.index + 1}/3`;
    if (remaining <= 0 && state.mockExam.status === 'active' && !state.submitting && !state.results.finalized) { state.mockExam.status = 'time-up'; persistActiveMockExam(); showToast("模擬試時間已到，系統正在提交目前答案。"); submitAnswers(true, true); }
    return;
  }
  const elapsed = currentDuration(); const limit = state.countdownMinutes * 60000; const shown = state.timerMode === "countdown" ? Math.max(0, limit - elapsed) : elapsed; el.timer.textContent = formatClock(shown);
  if (state.timerMode === "countdown" && elapsed >= limit && state.timerRunning) { pauseTimer(); if (state.forceSubmit) { showToast("時間已到，系統正在自動提交答案。"); submitAnswers(true, true); } else showToast("時間已到；你仍可繼續完成或自行提交。"); }
}
function startTimer() { if (state.timerRunning || state.results.finalized) return; state.timerRunning = true; state.timerStartedAt = Date.now(); el.timerToggle.textContent = "❚❚ 暫停"; el.timerToggle.classList.add("is-running"); updateTimer(); }
function pauseTimer() { if (!state.timerRunning) { el.timerToggle.textContent = state.durationMs ? "▶ 繼續" : "▶ 開始"; return; } state.durationMs += Date.now() - state.timerStartedAt; state.timerRunning = false; state.timerStartedAt = 0; el.timerToggle.textContent = state.durationMs ? "▶ 繼續" : "▶ 開始"; el.timerToggle.classList.remove("is-running"); updateTimer(); }
function resetAttemptState() { const correction = $('[data-correct-answers]'); if (correction) correction.hidden = true; state.lastResultPayload = null; state.attemptId = null; state.answers = {}; state.results = {}; state.answerTimings = {}; state.durationMs = 0; state.timerStartedAt = 0; state.timerRunning = false; state.audioStopAt = null; el.timerToggle.textContent = "▶ 開始"; el.timerToggle.classList.remove("is-running"); clearInterval(state.timerHandle); clearInterval(state.autosaveHandle); }

function mockExamStorageKey() { return `${MOCK_EXAM_KEY}:${state.user?.id || 'student'}`; }
function readMockExamStore() { try { return JSON.parse(localStorage.getItem(mockExamStorageKey()) || '{"attempts":[]}'); } catch { return { attempts: [] }; } }
function writeMockExamStore(value) { try { localStorage.setItem(mockExamStorageKey(), JSON.stringify(value)); } catch {} }
function persistActiveMockExam() { const store = readMockExamStore(); store.active = state.mockExam; writeMockExamStore(store); }
function relativeAttemptTime(value) { const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86400000)); return days === 0 ? '今天' : days === 1 ? '1 天前' : `${days} 天前`; }
function renderMockExamLog() {
  const root = $('[data-mock-exam-log]'); if (!root) return;
  const store = readMockExamStore(); const rows = Array.isArray(store.attempts) ? store.attempts : [];
  root.innerHTML = rows.length ? rows.map((attempt) => {
    const correct = Number(attempt.correct || 0), total = Number(attempt.total || 0), rate = total ? Math.round(correct / total * 100) : 0;
    const passages = (attempt.passages || []).map((row) => `<span><b>Passage ${row.passage}</b>${escapeHtml(row.title)}<strong>${Number(row.correct || 0)} / ${Number(row.total || 0)}</strong></span>`).join('');
    return `<article class="mock-attempt"><header><div><strong>${correct} / ${total} 題</strong><small>${rate}% 正確率</small></div><time datetime="${escapeHtml(attempt.completedAt)}">${escapeHtml(new Date(attempt.completedAt).toLocaleString('zh-HK'))}<small>${relativeAttemptTime(attempt.completedAt)}</small></time></header><div>${passages}</div></article>`;
  }).join('') : '<p class="empty-state">尚未有模擬試記錄。</p>';
  const active = store.active;
  const start = $('[data-start-mock-exam]');
  if (active?.status === 'active' && Number(active.endsAt) > Date.now()) { state.mockExam = active; start.textContent = `繼續模擬試 · Passage ${Number(active.index) + 1}/3`; }
  else { if (active && Number(active.endsAt) <= Date.now()) { delete store.active; writeMockExamStore(store); } start.textContent = '開始隨機模擬試 · Start'; }
}
async function startOrResumeMockExam() {
  const store = readMockExamStore();
  if (store.active?.status === 'active' && Number(store.active.endsAt) > Date.now()) state.mockExam = store.active;
  else {
    const articles = [1,2,3].map((passage) => { const pool = state.catalogue.filter((entry) => entry.passage === passage); return pool[Math.floor(Math.random() * pool.length)]; }).filter(Boolean);
    if (articles.length !== 3) return showToast('暫時未能建立三篇模擬試，請重新整理後再試。');
    state.mockExam = { id: crypto.randomUUID?.() || `mock-${Date.now()}`, status: 'active', startedAt: new Date().toISOString(), endsAt: Date.now() + 3600000, index: 0, articles: articles.map(({id,title,passage,practice,questionCount}) => ({id,title,passage,practice,questionCount})), results: [] };
    persistActiveMockExam();
  }
  await openExercise(state.mockExam.articles[state.mockExam.index].id); activateMockExamTimer();
}
function restoreRegularTimerControls() {
  state.timerMode = 'stopwatch'; state.forceSubmit = false; el.timerMode.value = 'stopwatch'; el.forceSubmit.checked = false; el.timerMode.disabled = false; el.timerToggle.disabled = false; el.countdownLabel.hidden = true; el.forceLabel.hidden = true; el.timerModeLabel.textContent = '計時（選用）';
}
function activateMockExamTimer() {
  if (state.mockExam?.status !== 'active') return;
  state.timerRunning = true; state.timerStartedAt = Date.now(); state.timerMode = 'countdown'; state.forceSubmit = true;
  el.timerMode.value = 'countdown'; el.timerMode.disabled = true; el.timerToggle.disabled = true; el.timerToggle.textContent = '60 分鐘模擬試'; el.countdownLabel.hidden = true; el.forceLabel.hidden = true; updateTimer();
  $('[data-mock-exam-step]').hidden = true;
}
function finishMockExam() {
  const exam = state.mockExam; if (!exam) return;
  const passages = exam.results || []; const attempt = { id: exam.id, startedAt: exam.startedAt, completedAt: new Date().toISOString(), correct: passages.reduce((sum,row)=>sum+Number(row.correct||0),0), total: passages.reduce((sum,row)=>sum+Number(row.total||0),0), passages };
  const store = readMockExamStore(); store.attempts = [attempt, ...(store.attempts || [])].slice(0,30); delete store.active; writeMockExamStore(store); state.mockExam = null;
  restoreRegularTimerControls();
  const step = $('[data-mock-exam-step]'); step.hidden = false; $('[data-mock-exam-step-title]').textContent = `模擬試完成 · ${attempt.correct} / ${attempt.total}`; $('[data-mock-exam-step-score]').textContent = `${attempt.total ? Math.round(attempt.correct / attempt.total * 100) : 0}% 正確率 · 已儲存至模擬試記錄`; $('[data-mock-exam-next]').textContent = '查看模擬試記錄'; $('[data-mock-exam-next]').dataset.action = 'dashboard';
}
function recordMockExamResult(payload) {
  const exam = state.mockExam; if (!exam || !['active','time-up'].includes(exam.status) || exam.articles[exam.index]?.id !== ARTICLE_ID) return;
  if (exam.results.some((row) => row.articleId === ARTICLE_ID)) return;
  const entry = exam.articles[exam.index]; exam.results.push({ articleId: ARTICLE_ID, passage: entry.passage, title: entry.title, correct: Number(payload.correct_count || 0), total: Number(entry.questionCount || payload.answered_count || 0) });
  if (exam.index >= exam.articles.length - 1 || exam.status === 'time-up') { finishMockExam(); return; }
  persistActiveMockExam(); const step = $('[data-mock-exam-step]'); step.hidden = false; $('[data-mock-exam-step-title]').textContent = `Passage ${entry.passage} 完成`; $('[data-mock-exam-step-score]').textContent = `${Number(payload.correct_count || 0)} / ${Number(payload.answered_count || entry.questionCount || 0)} 題正確 · 倒數繼續`; $('[data-mock-exam-next]').textContent = `前往 Passage ${exam.articles[exam.index + 1].passage}`; $('[data-mock-exam-next]').dataset.action = 'next';
}
async function advanceMockExam() { if (!state.mockExam) return openDashboard(); state.mockExam.index += 1; persistActiveMockExam(); await openExercise(state.mockExam.articles[state.mockExam.index].id); activateMockExamTimer(); }
async function fullExamRpc(action, args = {}) { return rpc('reading_full_exam', { p_token: state.token, p_action: action, p_args: args }); }
function randomFrom(items) { return items[Math.floor(Math.random() * items.length)]; }
function chooseIeltsFullPaper() {
  const pools = [1, 2, 3].map((passage) => state.catalogue.filter((entry) => entry.passage === passage && Number(entry.questionCount) > 0));
  const combinations = [];
  for (const count1 of new Set(pools[0].map((item) => item.questionCount)))
    for (const count2 of new Set(pools[1].map((item) => item.questionCount))) {
      const count3 = 40 - Number(count1) - Number(count2);
      if (pools[2].some((item) => Number(item.questionCount) === count3)) combinations.push([Number(count1), Number(count2), count3]);
    }
  const counts = randomFrom(combinations);
  if (!counts) throw new Error('暫時未能組成 40 題試卷。');
  return pools.map((pool, index) => { const entry = randomFrom(pool.filter((item) => Number(item.questionCount) === counts[index])); return { id: entry.id, section: `Passage ${index + 1}`, title: entry.title, questionCount: entry.questionCount }; });
}
function availableDseExamYears(path = $('[data-dse-exam-path]').value) {
  return state.dseCatalogue.filter((year) => year.sections?.A && year.sections?.[path]);
}
function renderDseExamYears() {
  const select = $('[data-dse-exam-year]'); const selected = select.value;
  select.innerHTML = [...availableDseExamYears()].reverse().map((year) => `<option value="${year.year}">${year.year}</option>`).join('');
  if ([...select.options].some((option) => option.value === selected)) select.value = selected;
  $('[data-dse-exam-year-label]').hidden = $('[data-dse-exam-mode]').value === 'mixed-year';
}
function chooseDseFullPaper() {
  const path = $('[data-dse-exam-path]').value;
  const mode = $('[data-dse-exam-mode]').value;
  const years = availableDseExamYears(path);
  const aYear = mode === 'same-year' ? years.find((year) => String(year.year) === $('[data-dse-exam-year]').value) : randomFrom(years);
  const bYear = mode === 'same-year' ? aYear : randomFrom(state.dseCatalogue.filter((year) => year.year !== aYear?.year && year.sections?.[path]));
  if (!aYear?.sections?.A || !bYear?.sections?.[path]) throw new Error('暫時未能組成這份 DSE 試卷。');
  return { mode, path, articles: [
    { id: aYear.sections.A.id, section: 'A', year: aYear.year, title: aYear.sections.A.title, questionCount: aYear.sections.A.questionCount },
    { id: bYear.sections[path].id, section: path, year: bYear.year, title: bYear.sections[path].title, questionCount: bYear.sections[path].questionCount }
  ] };
}
function renderFullExamLaunch(active) {
  const ielts = $('[data-start-mock-exam]'); const dse = $('[data-start-dse-full-exam]'); const resume = $('[data-resume-dse-full-exam]');
  ielts.textContent = active?.examType === 'ielts' ? '繼續完整模擬試' : '開始 40 題完整模擬試';
  ielts.disabled = Boolean(active && active.examType !== 'ielts');
  dse.disabled = Boolean(active);
  resume.hidden = active?.examType !== 'dse';
  if (active?.examType === 'dse') resume.textContent = `繼續 ${active.articles?.[0]?.year} A + ${active.articles?.[1]?.year} ${active.path}`;
}
async function refreshFullExamLaunch() {
  if (!state.token) return;
  try {
    const active = await fullExamRpc('active');
    if (active?.status === 'active' && Date.parse(active.endsAt) <= Date.now()) {
      await fullExamRpc('finish', { id: active.id });
      state.fullExam = null;
    } else if (active?.status === 'active') state.fullExam = active;
    else state.fullExam = null;
    renderFullExamLaunch(state.fullExam?.status === 'active' ? state.fullExam : null);
  } catch (error) { console.warn('Exam availability could not be loaded', error); }
}
async function renderFullExamHistory(type) {
  const root = type === 'ielts' ? $('[data-mock-exam-log]') : $('[data-dse-full-exam-log]');
  try {
    const entries = (await fullExamRpc('history')).filter((entry) => entry.examType === type);
    if (type === 'ielts') for (const old of (readMockExamStore().attempts || [])) {
      entries.push({ id: old.id, examType: 'ielts', articles: (old.passages || []).map((part) => ({ section: `Passage ${part.passage}` })), result: { correct: old.correct, total: old.total }, completedAt: old.completedAt });
    }
    entries.sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
    root.innerHTML = entries.length ? entries.map((entry) => {
      const score = type === 'ielts' ? `${Number(entry.result?.correct || 0)} / ${Number(entry.result?.total || 40)}` : '已交卷 · 答案已保存';
      const parts = (entry.articles || []).map((part) => `${escapeHtml(part.section)}${part.year ? ` · ${part.year}` : ''}`).join(' + ');
      return `<article class="mock-attempt"><header><div><strong>${score}</strong><small>${parts}</small></div><time>${escapeHtml(new Date(entry.completedAt).toLocaleString('zh-HK'))}</time></header></article>`;
    }).join('') : '<p class="empty-state">尚未有完整模擬試記錄。</p>';
  } catch (error) { root.textContent = '暫時未能載入模擬試記錄。'; console.warn(error); }
}
async function startFullExam(type) {
  if (state.opening || state.fullExamFinishing) return;
  try {
    if (type === 'ielts') await loadCatalogue(); else await loadDseCatalogue();
    const active = await fullExamRpc('active');
    if (active?.status === 'active' && Date.parse(active.endsAt) > Date.now()) {
      state.fullExam = active;
      if (active.examType !== type) return showToast('你已有另一份完整試卷進行中，請先完成該試卷。');
    } else {
      const paper = type === 'ielts' ? { mode: 'random', articles: chooseIeltsFullPaper() } : chooseDseFullPaper();
      state.fullExam = await fullExamRpc('start', { examType: type, ...paper });
    }
    await openFullExamSection(0, false);
  } catch (error) { console.warn('Full exam could not start', error); showToast(error.message || '暫時未能開始模擬試。'); }
}
function renderFullExamNavigation() {
  const exam = state.fullExam; if (!exam) return;
  const nav = $('[data-full-exam-navigation]'); nav.hidden = false;
  $('[data-full-exam-heading]').textContent = `${exam.examType === 'ielts' ? 'IELTS · 40 題' : 'DSE · Part A + ' + exam.path} · ${exam.examType === 'ielts' ? '60' : '90'} 分鐘`;
  $('[data-full-exam-sections]').innerHTML = exam.articles.map((entry, index) => {
    const saved = Object.keys(exam.answers?.[entry.id] || {}).length;
    return `<button type="button" data-full-exam-section="${index}" aria-current="${index === exam.index ? 'page' : 'false'}">${escapeHtml(entry.section)}${entry.year ? ` · ${entry.year}` : ''}<small> ${saved} 已答</small></button>`;
  }).join('');
}
async function saveFullExam() {
  const exam = state.fullExam;
  if (!exam || exam.status !== 'active') return true;
  if (isFullExamOpen() && state.data?.id === exam.articles[exam.index]?.id) {
    collectAnswers(); exam.answers = { ...(exam.answers || {}), [ARTICLE_ID]: { ...state.answers } };
  }
  const snapshot = structuredClone(exam.answers || {});
  const previous = state.fullExamSavePromise;
  const task = (async () => {
    if (previous) await previous.catch(() => {});
    return fullExamRpc('save', { id: exam.id, answers: snapshot });
  })();
  state.fullExamSavePromise = task;
  $('[data-full-exam-save-status]').textContent = '正在儲存…';
  try {
    const saved = await task;
    if (saved?.status !== 'active') { state.fullExam = { ...exam, ...saved }; return true; }
    $('[data-full-exam-save-status]').textContent = '答案已安全儲存';
    if (isFullExamOpen()) renderFullExamNavigation();
    return true;
  } catch (error) {
    console.warn('Full exam save failed', error);
    $('[data-full-exam-save-status]').textContent = '未能儲存，請檢查連線';
    return false;
  } finally { if (state.fullExamSavePromise === task) state.fullExamSavePromise = null; }
}
function scheduleFullExamSave() {
  clearTimeout(state.fullExamSaveTimer);
  state.fullExamSaveTimer = setTimeout(() => { void saveFullExam(); }, 900);
}
async function openFullExamSection(index, saveCurrent = true) {
  const exam = state.fullExam;
  if (!exam || exam.status !== 'active' || !exam.articles[index] || state.opening) return;
  if (saveCurrent) { clearTimeout(state.fullExamSaveTimer); if (!await saveFullExam()) return showToast('答案未能儲存；請檢查連線後再切換。'); }
  state.opening = true;
  try {
    const entry = exam.articles[index];
    setExerciseSystem(exam.examType);
    if (exam.examType === 'ielts') await loadArticleData(entry.id);
    else await loadDseArticleData(entry.id);
    resetAttemptState();
    exam.index = index;
    state.answers = { ...(exam.answers?.[entry.id] || {}) };
    renderPassage(); renderQuestions(); setupAudio(); lockQuestionForm(false);
    if (exam.examType === 'dse') await configureDsePaperViews();
    $$('[data-answer-part]', el.questionForm).forEach((control) => {
      const value = state.answers[control.name] || '';
      if (control.type === 'radio') control.checked = control.value === value;
      else if (control.type === 'checkbox') control.checked = value.split(',').map((part) => part.trim()).includes(control.value);
      else control.value = value;
    });
    $('[data-exercise-title]').textContent = entry.title;
    $('#passage-title').textContent = entry.title;
    $('[data-exercise-kicker]').textContent = exam.examType === 'ielts' ? `IELTS FULL PAPER · ${entry.section.toUpperCase()}` : `DSE FULL PAPER · ${entry.year} PART ${entry.section}`;
    $('.questions-panel .pane-heading > .eyebrow').textContent = exam.examType === 'ielts' ? `${entry.questionCount} QUESTIONS` : `PART ${entry.section} · ${entry.year}`;
    $('[data-view="exercise"]').classList.add('full-exam-active');
    $('[data-full-exam-result]').hidden = true;
    el.timerToggle.disabled = true;
    const url = clearReadingRoute(new URL(location.href)); url.searchParams.set('view','full-exam'); url.searchParams.set('article',entry.id);
    history.replaceState({},'',url); document.title = `${entry.section}｜完整閱讀模擬試`;
    showView('exercise'); renderFullExamNavigation(); updateAnswerProgress();
    state.timerHandle = setInterval(updateTimer,250); updateTimer();
  } catch (error) { console.warn('Could not open exam section',error); showToast(error.message || '未能載入試卷部分。'); }
  finally { state.opening = false; }
}
function renderFullExamResult(exam) {
  const root = $('[data-full-exam-result]'); root.hidden = false;
  if (exam.examType === 'ielts') {
    const result = exam.result || {};
    root.innerHTML = `<h2>完整試卷已交卷 · ${Number(result.correct || 0)} / ${Number(result.total || 40)}</h2><p>${exam.status === 'time_up' ? '時間已到，自動交卷。' : '已提交全部三篇閱讀文章。'}成績已存入模擬試記錄。</p><ul>${(result.sections || []).map((part) => `<li>${escapeHtml(part.section)}：${Number(part.correct || 0)} / ${Number(part.total || 0)}</li>`).join('')}</ul>`;
  } else root.innerHTML = `<h2>DSE 完整試卷已交卷</h2><p>${exam.status === 'time_up' ? '時間已到，自動交卷。' : 'Part A 及 Part ' + escapeHtml(exam.path) + ' 的答案已保存。'}目前尚未有完整核實的 DSE 答案鍵，暫不提供分數。</p>`;
  $('[data-full-exam-navigation]').hidden = true;
  $('[data-view="exercise"]').classList.remove('full-exam-active');
  state.exerciseReady = false;
  lockQuestionForm(true); clearInterval(state.timerHandle);
  root.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
async function finishFullExam(expired = false) {
  const exam = state.fullExam;
  if (!exam || exam.status !== 'active' || state.fullExamFinishing) return;
  state.fullExamFinishing = true; clearTimeout(state.fullExamSaveTimer);
  const button = $('[data-full-exam-finish]'); button.disabled = true;
  try {
    if (!expired && !await saveFullExam()) throw new Error('答案尚未儲存，請檢查連線後再試。');
    const completed = await fullExamRpc('finish', { id: exam.id });
    state.fullExam = { ...exam, ...completed };
    renderFullExamResult(state.fullExam);
  } catch (error) { console.warn('Full exam submission failed',error); showToast(error.message || '未能交卷，請重試。'); }
  finally { state.fullExamFinishing = false; button.disabled = false; }
}
function recordAnswerTime(number, value) {
  if (!state.timerRunning || state.answerTimings[number] || !String(value || "").trim()) return;
  const timestamp = Math.round(currentDuration()); const previous = state.answerTimings[number - 1]?.timestamp || 0;
  state.answerTimings[number] = { timestamp, questionMs: Math.max(0, timestamp - previous) }; renderAnswerTime(number);
}
function renderAnswerTime(number) { const row = state.answerTimings[number]; const node = $(`[data-answer-time="${number}"]`); if (node && row) { node.hidden = false; node.textContent = `作答時間 ${formatClock(row.timestamp)} · 本題用時 ${formatClock(row.questionMs)}`; } }

function renderChart(container, days, metric, formatter) {
  const rows = Array.isArray(days) ? days.slice(-31) : []; if (!rows.length) { container.innerHTML = '<p class="empty-state">暫未有記錄。</p>'; return; }
  const max = Math.max(...rows.map((row) => Number(row[metric] || 0)), 1);
  container.innerHTML = rows.map((row) => { const value = Number(row[metric] || 0); const date = String(row.date || row.activity_date || "").slice(5); return `<span class="chart-bar" title="${escapeHtml(String(row.date || ""))} · ${escapeHtml(formatter(value))}"><i style="--height:${Math.max(value ? 6 : 0, Math.round(value / max * 155))}px"></i><small>${escapeHtml(date)}</small></span>`; }).join("");
}
async function loadDashboard() {
  const isDse = state.system === 'dse';
  $('[data-dse-progress-note]').hidden = !isDse;
  try { state.dashboard = await rpc(isDse ? "dse_reading_student_dashboard" : "reading_comprehension_student_dashboard", { p_token: state.token }); }
  catch (error) { console.warn("Reading dashboard unavailable", error); state.dashboard = { attempts: [], activityDays: [], timeDays: [], totals: {} }; }
  const snapshot = state.dashboard || {}; const activity = snapshot.activityDays || snapshot.activity_days || []; const time = snapshot.timeDays || snapshot.time_days || [];
  renderChart(el.questionChart, activity, "questions", (v) => `${v} 題`); renderChart(el.timeChart, time, "duration_ms", formatDuration);
  el.questionTotal.textContent = String(snapshot.totals?.questions || activity.reduce((sum, row) => sum + Number(row.questions || 0), 0));
  el.timeTotal.textContent = formatDuration(snapshot.totals?.duration_ms || time.reduce((sum, row) => sum + Number(row.duration_ms || 0), 0));
  const attempts = Array.isArray(snapshot.attempts) ? snapshot.attempts : [];
  el.history.innerHTML = attempts.length ? attempts.map((row) => `<article class="history-row"><span><strong>${escapeHtml(row.title || "Albert Einstein")}</strong><br><small>${escapeHtml(new Date(row.started_at).toLocaleString("zh-HK"))}</small></span><span>${Number(row.correct_count || 0)} / ${Number(row.answered_count || 0)} 題正確<br><small>${escapeHtml(formatDuration(row.duration_ms))} · ${row.status === "in_progress" ? "進行中" : "已提交"}</small></span></article>`).join("") : '<p class="empty-state">尚未有練習記錄。</p>';
}
function selectPassageTab(number, updateUrl = true) {
  if (state.passageTab !== number) state.cataloguePage = 0;
  state.passageTab = number; $$('[data-passage-tab]').forEach((button) => button.setAttribute("aria-selected", String(Number(button.dataset.passageTab) === number))); renderCatalogue();
  if (updateUrl) { const url = new URL(location.href); url.searchParams.set("passage", String(number)); history.replaceState({}, "", url); }
}
function catalogueBookmark(entry) {
  return { key: `${entry.id}:passage`, title: `[文章] ${entry.title}`, detail: `IELTS Reading · Passage ${entry.passage} · Practice ${entry.practice} · 閱讀文章及 ${entry.questionCount} 題練習`, href: readingBookmarkLink({ article: entry.id, kind: 'passage' }) };
}
function renderCatalogue() {
  if (!state.catalogue.length) return;
  const query = $('[data-catalogue-search]').value.trim().toLocaleLowerCase();
  const matches = state.catalogue.filter((entry) => entry.passage === state.passageTab && (!query || `${entry.title} practice ${entry.practice}`.toLocaleLowerCase().includes(query)));
  const pages = Math.max(1, Math.ceil(matches.length / 18)); state.cataloguePage = Math.max(0, Math.min(state.cataloguePage, pages - 1));
  $('[data-exercise-catalogue]').innerHTML = matches.slice(state.cataloguePage * 18, (state.cataloguePage + 1) * 18).map((entry) => {
    const saved = state.bookmarks.has(`${entry.id}:passage`);
    const deck = `ielts/reading/passage-${entry.passage}/Practice ${entry.practice}`;
    return `<section class="exercise-list panel"><div><p class="eyebrow">IELTS READING · PASSAGE ${entry.passage}</p><h2>${escapeHtml(entry.title)}</h2><p>Practice ${entry.practice} · ${entry.paragraphCount} 個段落 · ${entry.questionCount} 題</p></div><div class="exercise-actions"><button class="secondary-button" type="button" data-catalogue-bookmark="${escapeHtml(entry.id)}" aria-pressed="${saved}">${saved ? '★ 已收藏文章與題目組' : '☆ 收藏文章與題目組'}</button><a class="secondary-button button-link" href="flashcards.html?deck=${encodeURIComponent(deck)}">溫習 Flash Cards</a><button class="secondary-button interactive-flashcards-button" type="button" data-interactive-flashcards="${escapeHtml(deck)}">Interactive Flashcards · 互動字卡</button>${entry.downloadId ? `<a class="secondary-button button-link" href="model-essay-downloads.html?catalog=reading-passage-${entry.passage}&amp;item=${encodeURIComponent(entry.downloadId)}">下載練習 PDF</a>` : ''}<button class="primary-button" type="button" data-open-exercise="${escapeHtml(entry.id)}">開始閱讀練習</button></div></section>`;
  }).join('') || '<p class="panel empty-state">找不到符合的文章，請試試其他名稱或編號。</p>';
  $('[data-catalogue-status]').textContent = `Passage ${state.passageTab} · ${matches.length} 篇文章`;
  $('[data-catalogue-page]').textContent = `${state.cataloguePage + 1} / ${pages}`;
  $('[data-catalogue-previous]').disabled = state.cataloguePage === 0; $('[data-catalogue-next]').disabled = state.cataloguePage >= pages - 1;
}
function questionTypeUrl(type = state.questionType, query = state.questionTypeQuery) {
  const url = new URL(location.href); ['article', 'question', 'paragraph', 'section'].forEach((key) => url.searchParams.delete(key)); url.hash = ''; url.searchParams.set('passage', String([1, 2, 3].includes(state.passageTab) ? state.passageTab : 1)); url.searchParams.set('view', 'question-types');
  if (type) url.searchParams.set('type', type); else url.searchParams.delete('type'); if (query) url.searchParams.set('q', query); else url.searchParams.delete('q'); return url;
}
function renderQuestionTypeChip(type) {
  const button = createNode('button', 'question-type-chip'); button.type = 'button'; button.dataset.questionType = type.key; button.setAttribute('aria-pressed', state.questionType === type.key ? 'true' : 'false'); button.setAttribute('aria-label', `${type.en}，${type.zh}，${questionTypeArticleCount(type.key)} 篇練習`);
  button.append(createNode('strong', '', type.en), createNode('span', '', type.zh), createNode('small', '', `${questionTypeArticleCount(type.key)} 篇`)); button.addEventListener('click', () => openQuestionTypeDirectory(type.key, '', true)); return button;
}
function sortedQuestionTypeArticles(articles) { return [...articles].sort((left, right) => (Number(left.passage) || 99) - (Number(right.passage) || 99) || (Number(left.practice) || 999) - (Number(right.practice) || 999) || String(left.title || '').localeCompare(String(right.title || ''), 'en', { numeric: true, sensitivity: 'base' })); }
function renderQuestionTypeTag(article, type, matchedKeys) { const range = articleQuestionsForType(article, type.key); const tag = createNode('span', `question-type-result-tag${matchedKeys.has(type.key) ? ' is-match' : ''}`); tag.append(createNode('strong', '', type.en), createNode('span', '', type.zh)); if (range) tag.append(createNode('small', '', `Q${range}`)); return tag; }
function renderQuestionTypeResult(article, matchedKeys) {
  const card = createNode('article', 'question-type-result-card'); card.setAttribute('role', 'listitem'); const passage = Number(article.passage); const practice = Number(article.practice); const title = String(article.title || `IELTS Reading Practice ${practice || ''}`).trim(); const meta = [1, 2, 3].includes(passage) ? [`Passage ${passage}`] : []; if (Number.isFinite(practice) && practice > 0) meta.push(`Practice ${practice}`);
  const tags = createNode('div', 'question-type-result-tags'); tags.setAttribute('aria-label', '本篇練習題型及題號'); tags.append(...questionTypeKeysForArticle(article).map((key) => questionTypesByKey.get(key)).filter(Boolean).map((type) => renderQuestionTypeTag(article, type, matchedKeys)));
  const action = createNode('div', 'question-type-result-action'); const articleId = String(article.id || article.articleId || '').trim(); if (articleId && [1, 2, 3].includes(passage)) { const button = createNode('button', 'question-type-practice-button', '開始閱讀練習'); button.type = 'button'; button.dataset.openExercise = articleId; button.setAttribute('aria-label', `開始 ${title} 閱讀練習`); action.append(button); }
  card.append(createNode('p', 'question-type-result-meta', meta.join(' · ')), createNode('h2', '', title), tags, action); return card;
}
function setQuestionTypeEmpty(title, message, visible) { $('strong', el.questionTypeEmpty).textContent = title; $('p', el.questionTypeEmpty).textContent = message; el.questionTypeEmpty.hidden = !visible; }
function renderQuestionTypeSelection(types, articleCount) {
  el.questionTypeSelection.hidden = false;
  if (state.questionType && types.length === 1) { const type = types[0]; el.questionTypeSelection.replaceChildren(createNode('h2', '', `${type.en} · ${type.zh}`), createNode('p', '', `找到 ${articleCount} 篇含有這種題型的完整閱讀練習。`)); return; }
  if (normaliseSearch(state.questionTypeQuery)) { el.questionTypeSelection.replaceChildren(createNode('h2', '', `找到 ${types.length} 種相符題型`), createNode('p', '', types.length ? types.map((type) => `${type.en}（${type.zh}）`).join('、') : '請嘗試英文題型、中文名稱或較短的關鍵字。')); return; }
  el.questionTypeSelection.replaceChildren(createNode('h2', '', '選擇一種題型'), createNode('p', '', '點選下方題型，或輸入英文／中文名稱，即可找到對應的完整閱讀練習。'));
}
function renderQuestionTypeView() {
  const requestedType = questionTypesByKey.get(state.questionType); const hasQuery = Boolean(normaliseSearch(state.questionTypeQuery)); const matchedTypes = requestedType ? [requestedType] : matchingQuestionTypes(state.questionTypeQuery); const matchedKeys = new Set(matchedTypes.map((type) => type.key)); const shouldShowResults = Boolean(requestedType || hasQuery); const matches = shouldShowResults && matchedKeys.size ? sortedQuestionTypeArticles(questionTypeArticles.filter((article) => questionTypeKeysForArticle(article).some((key) => matchedKeys.has(key)))) : [];
  el.questionTypeSearch.value = state.questionTypeQuery; el.questionTypeChips.replaceChildren(...(hasQuery ? matchedTypes : questionTypes).map(renderQuestionTypeChip)); el.questionTypeResults.setAttribute('role', 'list'); el.questionTypeResults.replaceChildren(...matches.map((article) => renderQuestionTypeResult(article, matchedKeys))); renderQuestionTypeSelection(matchedTypes, matches.length);
  if (!questionTypes.length || !questionTypeArticles.length) { el.questionTypeResultCount.textContent = '題型索引暫時未能載入'; setQuestionTypeEmpty('題型索引暫時未能載入', '請重新整理頁面；Passage 文章目錄仍可正常使用。', true); return; }
  if (!shouldShowResults) { el.questionTypeResultCount.textContent = `共 ${questionTypes.length} 種題型，涵蓋 ${questionTypeArticles.length} 篇閱讀練習`; setQuestionTypeEmpty('', '', false); return; }
  el.questionTypeResultCount.textContent = matchedTypes.length ? `找到 ${matchedTypes.length} 種相符題型、${matches.length} 篇閱讀練習` : '找不到相符題型'; setQuestionTypeEmpty('找不到相符題型', '請嘗試英文題型、中文名稱或較短的關鍵字。', matchedTypes.length === 0);
}
function openQuestionTypeDirectory(type = '', query = '', push = false) { state.questionType = questionTypesByKey.has(type) ? type : ''; state.questionTypeQuery = state.questionType ? '' : String(query || ''); renderQuestionTypeView(); showView('question-types'); document.title = 'By Question Type｜閱讀理解學習系統'; history[push ? 'pushState' : 'replaceState']({}, '', questionTypeUrl()); }
async function prepareForReadingNavigation() {
  pauseTimer(); el.audio.pause();
  if (isFullExamOpen()) {
    clearTimeout(state.fullExamSaveTimer);
    if (!await saveFullExam()) { showToast('答案未能儲存，請檢查連線後再離開。'); return false; }
    $('[data-view="exercise"]').classList.remove('full-exam-active');
    $('[data-full-exam-navigation]').hidden = true;
    state.exerciseReady = false;
    return true;
  }
  if (state.system === 'dse' && state.view === 'exercise') {
    saveDseDraft();
    clearTimeout(state.dseSaveTimer);
    if (!state.dseSubmitted && !await saveDseAttempt('save', true)) {
      showToast('答案未能同步到帳戶，請檢查連線後再切換。');
      return false;
    }
  }
  if (state.system === 'ielts' && state.view === 'exercise' && state.exerciseReady && !state.results.finalized) {
    collectAnswers();
    const needsSave = state.attemptId || Object.keys(state.answers).length || currentDuration();
    if (needsSave && !await saveAttempt(false, false, true)) {
      showToast('未能儲存目前的練習，請檢查連線後再切換頁面。');
      return false;
    }
  }
  closePopovers();
  return true;
}
function clearReadingRoute(url, { keepPassage = false } = {}) {
  ['article', 'view', 'type', 'q', 'question', 'paragraph', 'section', 'year'].forEach((key) => url.searchParams.delete(key));
  if (!keepPassage) url.searchParams.delete('passage');
  url.hash = '';
  return url;
}
async function openReadingHome() {
  if (!await prepareForReadingNavigation()) return;
  const url = clearReadingRoute(new URL(location.href));
  history.replaceState({}, '', url);
  document.title = '選擇閱讀理解系統｜EdmundEducation';
  showView('reading-home');
}
function renderDseCatalogue() {
  const years = [...state.dseCatalogue].sort((left, right) => state.dseSort === 'asc' ? left.year - right.year : right.year - left.year);
  el.dseYearGrid.innerHTML = years.map((year) => {
    const readyCount = Object.values(year.sections || {}).filter(Boolean).length;
    const sections = ['A', 'B1', 'B2'].map((section) => {
      const entry = year.sections?.[section];
      const label = entry ? `${year.year} Part ${section}：${entry.title}` : `${year.year} Part ${section} 尚未加入`;
      return `<button class="dse-section-button${entry ? ' is-ready' : ''}" type="button" data-open-dse-exercise="${escapeHtml(entry?.id || '')}" aria-label="${escapeHtml(label)}"${entry ? '' : ' disabled'}>${section}</button>`;
    }).join('');
    return `<section class="dse-year-card${readyCount ? ' is-ready' : ''}"><div class="dse-year-card-header"><h2>${year.year}</h2></div><div class="dse-section-buttons">${sections}</div></section>`;
  }).join('');
  const readyParts = years.reduce((total, year) => total + Object.values(year.sections || {}).filter(Boolean).length, 0);
  el.dseCatalogueStatus.textContent = `2012–2026 · 共 ${years.length} 個年份 · ${readyParts} 份試卷現已開放`;
  $$('[data-dse-sort]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.dseSort === state.dseSort)));
}
async function openDseDashboard() {
  if (!await prepareForReadingNavigation()) return;
  state.system = 'dse';
  await loadDseCatalogue();
  const url = clearReadingRoute(new URL(location.href));
  url.searchParams.set('view', 'dse');
  history.replaceState({}, '', url);
  renderDseCatalogue();
  renderDseExamYears();
  document.title = 'DSE 閱讀理解｜EdmundEducation';
  showView('dse-dashboard');
  await Promise.all([loadDashboard(), loadBookmarks()]);
  void refreshFullExamLaunch();
}
async function enterIeltsReading() {
  state.system = 'ielts';
  const url = clearReadingRoute(new URL(location.href));
  url.searchParams.set('passage', '1');
  history.replaceState({}, '', url);
  state.passageTab = 1;
  await openDashboard();
}
async function openDashboard() {
  if (!await prepareForReadingNavigation()) return;
  state.system = 'ielts';
  await loadCatalogue(); showView("dashboard"); el.welcome.textContent = `您好，${state.user.name}！請選擇 IELTS 閱讀練習。`;
  selectPassageTab(Math.max(1, Math.min(3, Number(new URLSearchParams(location.search).get("passage")) || state.passageTab)), false);
  const url = new URL(location.href); ['article', 'view', 'type', 'q', 'question', 'paragraph', 'section'].forEach((key) => url.searchParams.delete(key)); url.hash = ''; history.replaceState({}, '', url);
  document.title = 'IELTS 閱讀理解｜EdmundEducation';
  await Promise.all([loadDashboard(), loadBookmarks()]); updateBookmarkControls();
  void refreshFullExamLaunch();
}

function setExerciseSystem(system) {
  $('[data-reading-super-entry]').hidden = true;
  $('[data-b1-course]').hidden = true;
  closeIeltsMotion();
  $('[data-ielts-course]').hidden = true;
  if (system !== 'dse') restoreDsePaperReader();
  const dse = system === 'dse'; state.system = system;
  const exercise = $('[data-view="exercise"]');
  exercise.classList.toggle('dse-exercise', dse);
  if (!dse) {
    document.body.classList.remove('dse-paper-mode');
    exercise.classList.remove('dse-paper-view', 'dse-scan-view');
    $('[data-dse-paper-view-switch]').hidden = true;
    $('[data-dse-scan-gallery]').hidden = true;
  }
  $$('[data-ielts-only]').forEach((node) => { node.hidden = dse; });
  $('[data-dse-tools-notice]').hidden = !dse;
  $('[data-dse-draft-note]').hidden = !dse;
  $('[data-dse-submit-bar]').hidden = !dse;
  if (dse) { el.forceSubmit.checked = false; state.forceSubmit = false; el.forceLabel.hidden = true; }
}

async function loadDsePaperScans() {
  if (!dsePaperScansPromise) dsePaperScansPromise = fetch(`dse-reading-paper-scans.json?v=${DSE_PAPER_SCANS_VERSION}`)
    .then((response) => { if (!response.ok) throw new Error('Original scan manifest unavailable'); return response.json(); })
    .catch((error) => { console.warn(error); dsePaperScansPromise = null; return {}; });
  return dsePaperScansPromise;
}

async function loadDsePageLayouts() {
  if (!dsePageLayoutsPromise) dsePageLayoutsPromise = fetch(`dse-reading-page-layout.json?v=${DSE_PAGE_LAYOUT_VERSION}`)
    .then((response) => { if (!response.ok) throw new Error('Source page layout unavailable'); return response.json(); })
    .catch((error) => { console.warn(error); dsePageLayoutsPromise = null; return {}; });
  return dsePageLayoutsPromise;
}

function restoreDsePaperReader() {
  if (!reconstructedPaperNodes) return;
  reconstructedPaperNodes.passage.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE || !node.dataset.originalPaperLabel) return;
    const label = node.querySelector('.paragraph-label');
    if (label?.firstChild?.nodeType === Node.TEXT_NODE) label.firstChild.textContent = node.dataset.originalPaperLabel;
    delete node.dataset.originalPaperLabel;
  });
  el.passage.replaceChildren(...reconstructedPaperNodes.passage);
  el.questions.replaceChildren(...reconstructedPaperNodes.questions);
  reconstructedPaperNodes = null;
}

function buildDsePaperReader() {
  const layout = state.dsePaperLayout;
  if (!layout || reconstructedPaperNodes) return;
  const passage = [...el.passage.childNodes];
  const questions = [...el.questions.childNodes];
  const passagePageByNumber = new Map(layout.passagePages.flatMap((page, index) => page.paragraphs.map((number) => [Number(number), index])));
  const questionPageByNumber = new Map(layout.questionPages.flatMap((page, index) => page.questions.map((number) => [Number(number), index])));
  if (passagePageByNumber.size !== state.data.paragraphs.length || questionPageByNumber.size !== state.data.questions.length) return;
  reconstructedPaperNodes = { passage, questions };
  const year = escapeHtml(state.data.year);
  const section = escapeHtml(state.data.section);
  const createPage = (kind, page, index, count) => {
    const sheet = createNode('section', 'dse-source-page');
    if (page.layout === 'two-column' || page.layout === 'slide-grid') sheet.classList.add(`is-${page.layout}`);
    sheet.dataset.paperPage = `${kind}-${index + 1}`;
    sheet.setAttribute('aria-label', `${kind === 'passage' ? '閱讀篇章' : '題目'}第 ${index + 1} 頁`);
    sheet.innerHTML = `<header class="dse-source-page-header"><span>HONG KONG DIPLOMA OF SECONDARY EDUCATION EXAMINATION ${year}</span><strong>ENGLISH LANGUAGE · PAPER 1 · PART ${section}</strong><span>${kind === 'passage' ? 'READING PASSAGES' : 'QUESTION-ANSWER BOOK'} · ${index + 1} / ${count}</span></header><div class="dse-source-page-body"></div><footer class="dse-source-page-footer"><span>HKDSE ${year} · PART ${section}</span><span>數碼重繪 · ${index + 1} / ${count}</span></footer>`;
    if (page.cover) {
      const cover = page.cover;
      const instructions = (items) => items.map((item, instructionIndex) => `<li><span>(${instructionIndex + 1})</span><span>${escapeHtml(item)}</span></li>`).join('');
      sheet.classList.add('dse-source-cover');
      sheet.querySelector('.dse-source-page-body').innerHTML = `<div class="dse-cover-emblem">HONG KONG EXAMINATIONS AND ASSESSMENT AUTHORITY</div><div class="dse-cover-part">PART ${escapeHtml(cover.part)} <span>${escapeHtml(cover.sectionLabel)}</span></div><h2>ENGLISH LANGUAGE PAPER 1<br>PART ${escapeHtml(cover.part)}</h2><p class="dse-cover-booklet">Reading Passages</p><p class="dse-cover-time">${escapeHtml(cover.time)}</p><h3>GENERAL INSTRUCTIONS</h3><ol class="dse-cover-instructions">${instructions(cover.generalInstructions || [])}</ol><h3>INSTRUCTIONS FOR PART ${escapeHtml(cover.part)}</h3><ol class="dse-cover-instructions">${instructions(cover.partInstructions || [])}</ol><p class="dse-cover-custody">Not to be taken away before the end of the examination session</p>`;
    }
    return sheet;
  };
  const passagePages = layout.passagePages.map((page, index) => createPage('passage', page, index, layout.passagePages.length));
  const questionPages = layout.questionPages.map((page, index) => createPage('questions', page, index, layout.questionPages.length));
  const pageBody = (pages, index) => pages[index]?.querySelector('.dse-source-page-body');
  const firstTextPage = layout.passagePages.findIndex((page) => page.paragraphs.length);
  const lastTextPage = Math.max(0, layout.passagePages.length - 1);
  let previousTextNumber = null;
  passage.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return pageBody(passagePages, Math.max(0, firstTextPage))?.append(node);
    if (node.classList.contains('passage-paragraph')) {
      const number = Number(node.id.replace('paragraph-', ''));
      const body = pageBody(passagePages, passagePageByNumber.get(number) ?? lastTextPage);
      const paragraph = state.data.paragraphs.find((item) => Number(item.number) === number);
      const label = String(paragraph?.label || '');
      const textNumber = label.match(/^Text\s+(\d+)\b/i);
      if (textNumber && previousTextNumber && textNumber[1] !== previousTextNumber) {
        const title = label.match(/^Text\s+\d+\s*[-–·•]\s*(.*?)(?:\s*[-–·•]\s*Paragraph\s+\d+|\s*[-–·•]\s*Lines?\s+\d+|$)/i)?.[1]?.trim();
        body?.append(createNode('h2', 'dse-source-text-divider', `Text ${textNumber[1]}${title && !/^\d+$/.test(title) ? ` · ${title}` : ''}`));
      }
      if (textNumber) previousTextNumber = textNumber[1];
      const match = label.match(/^(.*?)\s*[-–]\s*Paragraph\s+\d+\s*(?:[·•]\s*(.*))?$/i);
      const heading = match ? (match[2] || (match[1].startsWith('Text ') ? '' : match[1])).trim()
        : /^(?:Comments?\s*[-–]|Text\s+\d+\s*[-–]\s*(?:JOB\s+|Witness Statement))/i.test(label) ? label.replace(/^Text\s+\d+\s*[-–]\s*/i, '') : '';
      if (heading) body?.append(createNode('h3', 'dse-source-subheading', heading));
      const sourceParagraph = label.match(/\bParagraph\s+(\d+)\b/i);
      const slide = label.match(/\bSlide\s+(\d+)\b/i);
      const numberedTextItem = label.match(/^Text\s+\d+\s*[·•]\s*(\d+)\s*$/i);
      const marker = sourceParagraph ? `[${sourceParagraph[1]}]` : state.data.id === 'dse-2012-a' || /^Section\s+[A-Z]\b/i.test(label) || /^\d+$/.test(label) ? `[${number}]` : slide ? `Slide ${slide[1]}` : numberedTextItem ? `[${numberedTextItem[1]}]` : '';
      const labelNode = node.querySelector('.paragraph-label');
      if (labelNode?.firstChild?.nodeType === Node.TEXT_NODE) {
        node.dataset.originalPaperLabel = labelNode.firstChild.textContent;
        labelNode.firstChild.textContent = marker;
      }
      body?.append(node);
    } else if (node.classList.contains('dse-source-note')) {
      pageBody(passagePages, lastTextPage)?.append(node);
    } else {
      pageBody(passagePages, Math.max(0, firstTextPage))?.append(node);
    }
  });
  let pending = [];
  questions.forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains('question-card')) {
      const number = Number(node.dataset.question);
      const body = pageBody(questionPages, questionPageByNumber.get(number) ?? 0);
      body?.append(...pending, node);
      pending = [];
      const options = [...node.querySelectorAll('.choice-list label')];
      node.classList.toggle('dse-compact-choices', options.length > 1 && options.every((option) => option.textContent.trim().length < 74));
      node.classList.toggle('dse-choice-parts', Boolean(node.querySelector('.question-parts .choice-list')));
    } else pending.push(node);
  });
  if (pending.length) pageBody(questionPages, questionPages.length - 1)?.append(...pending);
  const nav = createNode('nav', 'dse-source-page-nav');
  nav.setAttribute('aria-label', '試卷頁面導覽');
  [...passagePages, ...questionPages].forEach((page, index) => {
    page.id = `dse-source-page-${index + 1}`;
    const link = createNode('a', '', `${index < passagePages.length ? '文章' : '題目'} ${index < passagePages.length ? index + 1 : index - passagePages.length + 1}`);
    link.href = `#${page.id}`;
    nav.append(link);
  });
  el.questions.replaceChildren(nav, ...passagePages, ...questionPages);
}

function setDsePaperMode(mode, remember = false) {
  if (state.system !== 'dse') return;
  const scanAvailable = !$('[data-dse-display-mode="scan"]').hidden;
  const next = ['practice', 'paper', 'scan'].includes(mode) && (mode !== 'scan' || scanAvailable) && (mode !== 'paper' || state.dsePaperLayout) ? mode : 'practice';
  if (next === 'paper') buildDsePaperReader();
  else restoreDsePaperReader();
  state.dsePaperMode = next;
  document.body.classList.toggle('dse-paper-mode', next === 'paper');
  const exercise = $('[data-view="exercise"]');
  exercise.classList.toggle('dse-paper-view', next === 'paper');
  exercise.classList.toggle('dse-scan-view', next === 'scan');
  $('[data-dse-scan-gallery]').hidden = next !== 'scan';
  $$('[data-dse-display-mode]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.dseDisplayMode === next)));
  if (remember && next !== 'scan') {
    try { localStorage.setItem('edmund-dse-reading-view-v1', next); } catch {}
  }
  requestAnimationFrame(updateFloatingOffsets);
}

async function configureDsePaperViews() {
  const [manifest, layouts] = await Promise.all([loadDsePaperScans(), loadDsePageLayouts()]);
  state.dsePaperLayout = layouts[ARTICLE_ID] || null;
  const pages = Array.isArray(manifest[ARTICLE_ID]) ? manifest[ARTICLE_ID].filter((page) =>
    /^(?:passage|questions)$/.test(page.kind) && Number.isInteger(page.number) &&
    /^assets\/reading-comprehension\/dse\/papers\/\d{4}\/(?:a|b1|b2)\/(?:passage|questions)-\d+\.webp$/.test(page.src)
  ) : [];
  const gallery = $('[data-dse-scan-pages]');
  gallery.innerHTML = pages.map((page) => `<figure class="dse-scan-page"><figcaption>${page.kind === 'passage' ? '文章' : '題目'} · 原卷第 ${page.number} 頁</figcaption><a href="${escapeHtml(page.src)}" target="_blank" rel="noopener"><img src="${escapeHtml(page.src)}" alt="${escapeHtml(state.data.year)} Part ${escapeHtml(state.data.section)} ${page.kind === 'passage' ? '文章' : '題目'}原卷第 ${page.number} 頁" loading="lazy"></a></figure>`).join('');
  $('[data-dse-display-mode="scan"]').hidden = !pages.length;
  $('[data-dse-display-mode="paper"]').hidden = !state.dsePaperLayout;
  $('[data-dse-paper-view-switch]').hidden = false;
  let preferred = state.dsePaperMode;
  if (preferred === 'practice') {
    try { preferred = localStorage.getItem('edmund-dse-reading-view-v1') || preferred; } catch {}
  }
  setDsePaperMode(preferred === 'paper' && !state.dsePaperLayout ? 'practice' : preferred);
}

function updateAnswerProgress() {
  const controls = $$('[data-answer-part]', el.questionForm).map((input) => ({ part: input.dataset.answerPart, name: input.name, type: input.type, value: input.value, checked: input.checked, slots: input.dataset.answerSlots }));
  const progress = calculateAnswerProgress(controls);
  const text = `${progress.answered} / ${progress.total} 個作答部分 · ${progress.percent}%`;
  $('[data-answer-progress]').value = progress.percent;
  $('[data-answer-progress]').textContent = `${progress.percent}%`;
  $('[data-answer-progress]').setAttribute('aria-valuetext', text);
  if ($('[data-answer-progress-text]').textContent !== text) $('[data-answer-progress-text]').textContent = text;
  return progress;
}
function setAnswerProgressVisible(visible, remember = false) {
  $('[data-answer-progress-content]').hidden = !visible;
  $('[data-answer-progress-dock]').classList.toggle('is-collapsed', !visible);
  const button = $('[data-answer-progress-toggle]'); button.textContent = visible ? '隱藏進度' : '顯示答題進度'; button.setAttribute('aria-expanded', String(visible));
  if (remember) { try { localStorage.setItem('edmund-reading-progress-hidden', String(!visible)); } catch {} }
  requestAnimationFrame(updateFloatingOffsets);
}
function updateFloatingOffsets() {
  const headerHeight = $('.edmund-system-header')?.offsetHeight || 76;
  const progressHeight = state.view === 'exercise' ? $('[data-answer-progress-dock]').offsetHeight + 10 : 0;
  const toolbar = $('.study-toolbar');
  const toolbarHeight = isFullExamOpen() ? $('[data-full-exam-navigation]').offsetHeight + 12
    : state.view === 'exercise' && getComputedStyle(toolbar).position === 'sticky' ? toolbar.offsetHeight + 12 : 0;
  document.documentElement.style.setProperty('--reading-header-height', `${headerHeight + 8}px`);
  document.documentElement.style.setProperty('--reading-progress-height', `${progressHeight}px`);
  document.documentElement.style.setProperty('--reading-tools-height', `${toolbarHeight}px`);
}

function interactiveWords(text, context, spoken = false) {
  let html = ""; let last = 0; let localIndex = 0; const regex = /[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*/gu; let match;
  while ((match = regex.exec(text))) {
    const key = `word:${ARTICLE_ID}:${context}:w${localIndex++}`; const classes = ["interactive-word", spoken ? "spoken-word" : "", state.bookmarks.has(key) ? "is-bookmarked" : ""].filter(Boolean).join(" ");
    html += escapeHtml(text.slice(last, match.index)); html += `<span class="${classes}" data-word-key="${escapeHtml(key)}" data-word-context="${escapeHtml(context)}"${spoken ? ` data-word-index="${state.wordIndex++}"` : ""}>${escapeHtml(match[0])}</span>`; last = regex.lastIndex;
  }
  return html + escapeHtml(text.slice(last));
}
function dseTranslationCopy(object, key, scope = 'question', paragraphNumber = null) {
  if (state.system !== 'dse') return '';
  const text = window.DseReadingTranslations?.get(object, key);
  if (!text) return '';
  const attribute = scope === 'question' ? 'data-question-translation' : paragraphNumber == null ? 'data-translation-heading' : `data-translation-copy="${paragraphNumber}"`;
  return `<span class="dse-translation-copy" ${attribute} hidden lang="zh-Hant">${escapeHtml(text)}</span>`;
}
function renderContentFigures(figures, className, scope = 'question', paragraphNumber = null) {
  return (figures || []).map((figure) => `<figure class="${className}${figure.wide ? ' is-wide' : ''}${figure.small ? ' is-small' : ''}"><img src="${escapeHtml(figure.src)}" alt="${escapeHtml(figure.alt || '')}" loading="lazy">${figure.caption ? `<figcaption>${escapeHtml(figure.caption)}${dseTranslationCopy(figure, 'caption', scope, paragraphNumber)}</figcaption>` : ''}${figure.alt !== figure.caption ? dseTranslationCopy(figure, 'alt', scope, paragraphNumber) : ''}</figure>`).join('');
}
function renderPassage() {
  restoreDsePaperReader();
  const dse = state.system === 'dse';
  const sourceImage = state.data.sourceImage ? `<figure class="dse-passage-figure"><img src="${escapeHtml(state.data.sourceImage.src)}" alt="${escapeHtml(state.data.sourceImage.alt || '')}" loading="eager">${dseTranslationCopy(state.data.sourceImage, 'alt', 'passage')}</figure>` : '';
  const sourceHeader = `${state.data.sourceLabel ? `<p class="eyebrow">${escapeHtml(state.data.sourceLabel)}</p>` : ''}${state.data.sourceHeading ? `<p class="source-heading">${escapeHtml(state.data.sourceHeading)}</p>${state.data.headingTranslation ? `<p class="translation-copy" data-translation-heading hidden lang="zh-Hant">${escapeHtml(state.data.headingTranslation)}</p>` : ''}` : ''}${sourceImage}${state.data.titleTranslation && !state.data.headingTranslation ? `<p class="translation-copy" data-translation-heading hidden lang="zh-Hant">${escapeHtml(state.data.titleTranslation)}</p>` : ''}${state.data.sourceNote ? `<p class="dse-source-note">${escapeHtml(state.data.sourceNote)}</p>` : ''}`;
  const sourceNotes = state.data.passageNotes?.length ? `<section class="dse-source-note"><strong>Notes</strong><br>${state.data.passageNotes.map((note, index) => escapeHtml(note) + dseTranslationCopy(state.data.passageNotes, index, 'passage')).join('<br>')}</section>` : '';
  const headerKeys = ['title', 'sourceLabel', 'sourceHeading', 'sourceNote'];
  const translatedHeader = headerKeys.filter((key, index) => !headerKeys.slice(0, index).some(previous => state.data[previous] === state.data[key])).map(key => dseTranslationCopy(state.data, key, 'passage')).join('');
  state.wordIndex = 0; el.passage.innerHTML = sourceHeader + translatedHeader + state.data.paragraphs.map((paragraph) => { const paragraphImage = renderContentFigures(paragraph.images || (paragraph.image ? [paragraph.image] : []), 'dse-paragraph-figure', 'passage', paragraph.number); return `<section class="passage-paragraph" id="paragraph-${paragraph.number}"><div class="paragraph-heading"><span class="paragraph-label">${dse ? '' : 'PARAGRAPH '}${escapeHtml(paragraph.label || paragraph.number)}${dseTranslationCopy(paragraph, 'label', 'passage', paragraph.number)}</span>${dse ? '' : `<span class="scan-tags" data-scan-tags="${paragraph.number}" aria-label="已選擇此段的題目"></span>`}<button class="paragraph-audio-button" type="button" data-play-paragraph="${paragraph.number}" aria-label="朗讀第 ${paragraph.number} 段">▶ 朗讀本段</button>${dse ? '' : readingBookmarkButton('paragraph', paragraph.number)}</div>${paragraphImage}<div class="passage-text-block">${interactiveWords(paragraph.text, `p${paragraph.number}`, true)}${dse && paragraph.table ? renderSourceTable(paragraph.table, null, 'passage', paragraph.number) : ''}</div>${paragraph.translation ? `<div class="translation-copy" data-translation-copy="${paragraph.number}" hidden lang="zh-Hant">${escapeHtml(paragraph.translation)}</div>` : ''}${dse ? '' : `<button class="skimming-button" type="button" data-skimming="${paragraph.number}">Skimming Tips · ${escapeHtml(paragraph.label || paragraph.number)}</button>`}</section>`; }).join("") + sourceNotes;
  $('[data-translation-options]').innerHTML = '<legend>或選擇指定段落</legend>' + state.data.paragraphs.filter((p) => p.translation).map((p) => `<label><input type="checkbox" data-translation-paragraph="${p.number}"> ${dse ? escapeHtml(window.DseReadingTranslations?.get(p, 'label') || p.label || `第 ${p.number} 段`) : `第 ${escapeHtml(p.label || p.number)} 段`}</label>`).join('');
  const translated = state.data.paragraphs.some((p) => p.translation); el.translationAll.disabled = !translated; el.translationAll.checked = false; $('[data-translation-availability]').hidden = translated;
  $('[data-translation-availability]').textContent = state.data.translationLoadFailed ? '中文翻譯暫時未能載入；你仍可閱讀英文及作答，請稍後重新整理。' : '這篇文章的完整中文翻譯正在逐篇整理中。';
  renderScanTags();
}
function normalizedOption(option) { return typeof option === "string" ? { value: option, label: option, translation: "" } : option; }
function renderAnswerControl(...args) { return questionRenderer.renderAnswerControl(...args); }
function renderQuestionControls(...args) { return questionRenderer.renderQuestionControls(...args); }
function renderSourceTable(...args) { return questionRenderer.renderSourceTable(...args); }
function updateQuestionTranslations() {
  const visible = $('[data-question-translations]').checked;
  $$('[data-question-translation]').forEach(node => { node.hidden = !visible; });
  $$('option[data-chinese-label]').forEach(option => { option.textContent = visible ? `${option.dataset.englishLabel} · ${option.dataset.chineseLabel}` : option.dataset.englishLabel; });
}
function renderQuestions() {
  const groupLabels = state.data.instructions || {}; let group = "";
  el.questions.innerHTML = state.data.questions.map((question) => {
    const sourceGroup = state.data.questionGroups?.find((item) => item.id === question.group);
    const newGroup = group !== question.group;
    const instruction = usefulReadingInstruction(groupLabels[question.group]);
    const heading = (newGroup && instruction ? `<p class="question-group-heading">${escapeHtml(instruction)}${dseTranslationCopy(groupLabels, question.group)}</p>` : '') +
      (newGroup && usefulReadingInstruction(sourceGroup?.text) ? `<div class="original-question-group">${state.system === 'dse' ? escapeHtml(sourceGroup.text) : interactiveWords(sourceGroup.text, `g${sourceGroup.start}`)}${dseTranslationCopy(sourceGroup, 'text')}</div>` : '');
    group = question.group;
    const controls = renderQuestionControls(question);
    const scanButtons = state.data.paragraphs.map((p) => `<button type="button" data-scan-choice="${question.number}:${p.number}">P${escapeHtml(p.label || p.number)}</button>`).join("");
    const figure = renderContentFigures(question.figures || (question.figure ? [question.figure] : []), 'question-figure');
    const marks = question.marks ? `<p class="question-meta">${question.marks} marks</p>` : '';
    const context = question.context ? `<div class="original-question-group">${state.system === 'dse' ? escapeHtml(question.context) : interactiveWords(question.context, `q${question.number}`)}${dseTranslationCopy(question, 'context')}</div>` : '';
    const optionBank = question.optionBank ? `<div class="question-option-bank">${Array.isArray(question.optionBank) ? question.optionBank.map((option, index) => `<div>${escapeHtml(option)}${dseTranslationCopy(question.optionBank, index)}</div>`).join('') : escapeHtml(question.optionBank) + dseTranslationCopy(question, 'optionBank')}</div>` : '';
    const translation = (question.translation ? `<p class="question-translation" data-question-translation hidden>${escapeHtml(question.translation)}</p>` : '') + dseTranslationCopy(question, 'prompt');
    const bookmark = state.system === 'dse' ? '' : readingBookmarkButton('question', question.number);
    const actions = state.system === 'dse' ? (DEEP_ANALYSIS_ARTICLES.has(ARTICLE_ID) ? `<div class="deep-entry"><button type="button" data-deep-analysis="${question.number}">查看答案 · 深度研讀 ↗</button>${DEEP_ANALYSIS_ARTICLES.has(ARTICLE_ID)&&!state.fullExam ? '<button type="button" class="deep-motion-go" data-b1-lesson="'+question.number+'">▶ 動態精讀</button>' : ''}<small>完成本題後，逐步拆解證據、推理與陷阱；原書內容完整保留。</small></div>` : '') : `<div class="question-actions"><button class="scan-button" type="button" data-scan-question="${question.number}">Scan：選擇段落</button><button class="scanning-tip-button" type="button" data-scanning-tip="${question.number}">Scanning 提示</button><button class="reveal-button" type="button" data-reveal="${question.number}">顯示答案及分析</button>${ieltsPractice() ? '<button type="button" class="scan-button" aria-haspopup="dialog" data-ielts-lesson="'+question.number+'">▶ 動態精讀</button>' : ''}${bookmark}<span class="question-result" data-question-result="${question.number}"></span></div><div class="scan-chooser" data-scan-chooser="${question.number}" hidden><span>答案最可能在哪一段？</span>${scanButtons}</div><small class="answer-timestamp" data-answer-time="${question.number}" hidden></small>`;
    return `${heading}<section class="question-card" id="question-${question.number}" data-question="${question.number}"><p class="question-prompt"><span class="question-number">${question.number}</span>${state.system === 'dse' ? escapeHtml(question.prompt) : interactiveWords(question.prompt, `q${question.number}`)}</p>${marks}${translation}${context}${question.figuresAfterControls ? '' : figure}${optionBank}${controls}${question.figuresAfterControls ? figure : ''}${actions}</section>`;
  }).join("");
  if (state.system !== 'dse' && state.data.questionPages?.length) el.questions.insertAdjacentHTML('afterbegin', `<details class="original-pages"><summary>查看原題完整排版、圖表及選項</summary>${state.data.questionPages.map((src) => `<a href="${escapeHtml(src)}" target="_blank" rel="noopener"><img src="${escapeHtml(src)}" alt="原題頁面（可開啟放大）" loading="lazy"></a>`).join('')}</details>`);
  state.data.questions.filter((q) => q.requiresReview).forEach((q) => $(`[data-question="${q.number}"]`).insertAdjacentHTML('afterbegin','<p class="review-notice">原題或答案需教師核對；本題可儲存，但暫不自動計分。</p>'));
  if (state.system === 'ielts') updateScanControls();
  const questionTranslationsAvailable = state.system !== 'dse' || Boolean(state.data.dseTranslation);
  $('[data-question-translations]').disabled = !questionTranslationsAvailable;
  $('[data-question-translation-availability]').hidden = questionTranslationsAvailable;
  $('[data-question-translation-availability]').textContent = state.data.translationLoadFailed ? '題目中文翻譯暫時未能載入，請稍後重新整理。' : '這份試卷的題目中文翻譯尚未加入。';
  updateQuestionTranslations();
  updateAnswerProgress();
}
function collectAnswers() {
  const form = new FormData(el.questionForm);
  const names = new Set(state.data.questions.flatMap((question) => question.parts?.length
    ? question.parts.map((part) => `q${question.number}_${part.key}`)
    : [`q${question.number}`]));
  $$('[data-answer-part]', el.questionForm).forEach((control) => names.add(control.name));
  names.forEach((name) => { const value = form.getAll(name).map(String).map((entry) => entry.trim()).filter(Boolean).sort().join(', '); if (value) state.answers[name] = value; else delete state.answers[name]; });
  return state.answers;
}
function dseDraftKey() {
  const base = `edmund-dse-reading-draft-v1:${state.user?.id || 'student'}:${ARTICLE_ID}`;
  return state.data?.questionRevision ? `${base}:${state.data.questionRevision}` : base;
}
function saveDseDraft() {
  if (state.system !== 'dse' || state.dseSubmitted) return;
  collectAnswers();
  try {
    localStorage.setItem(dseDraftKey(), JSON.stringify(state.answers));
    localStorage.setItem(dseDraftKey() + ':updated', new Date().toISOString());
  } catch {}
  if (state.dseRemoteReady) {
    clearTimeout(state.dseSaveTimer);
    state.dseSaveTimer = setTimeout(() => { void saveDseAttempt('save', true); }, 900);
  }
}
function showDseAttemptState() {
  const submitted = state.dseSubmitted;
  lockQuestionForm(submitted);
  $('[data-dse-submit]').hidden = submitted;
  $('[data-dse-submit]').disabled = !state.dseRemoteReady;
  $('[data-dse-new-attempt]').hidden = !submitted;
  $('[data-dse-draft-note]').textContent = submitted
    ? '這份試卷已提交並儲存到帳戶。已提供的參考答案可從題目解析開啟。'
    : '作答會自動儲存到帳戶。提交後可在此查看紀錄；已提供的參考答案可從題目解析開啟。';
}
async function saveDseAttempt(action = 'save', silent = false) {
  if (state.system !== 'dse') return true;
  if (!state.dseRemoteReady) return false;
  if (state.dseSubmitted) return true;
  if (state.dseSavePromise) { await state.dseSavePromise; return saveDseAttempt(action, silent); }
  collectAnswers();
  if (action === 'save' && !state.dseAttemptId && !Object.keys(state.answers).length) return true;
  const paperId = ARTICLE_ID;
  const revision = state.data.questionRevision || 'v1';
  const answers = { ...state.answers };
  const task = rpc('dse_reading_timed_attempt', {
    p_token: state.token, p_paper_id: paperId, p_revision: revision,
    p_action: action, p_attempt_id: state.dseAttemptId, p_answers: answers,
    p_duration_ms: dsePracticeDuration()
  });
  state.dseSavePromise = task;
  try {
    const result = await task;
    if (state.system !== 'dse' || ARTICLE_ID !== paperId) return true;
    state.dseAttemptId = result.attempt_id;
    if (action === 'submit') {
      pauseDseActivity();
      state.dseSubmitted = true;
      showDseAttemptState();
      el.submissionStatus.textContent = '試卷已正式提交並儲存到帳戶。此卷暫未提供自動評分；可在已有解析的題目查看參考答案。';
      showToast('試卷已提交。');
      await transferCurrentReadingSubmission();
    } else if (!silent) showToast('答案已儲存到帳戶。');
    return true;
  } catch (error) {
    console.warn('DSE attempt save failed', error);
    if (!silent) showToast('未能儲存到帳戶，請檢查連線後再試。');
    el.submissionStatus.textContent = '帳戶儲存暫時失敗；本機草稿仍保留。請檢查連線後重試。';
    return false;
  } finally {
    if (state.dseSavePromise === task) state.dseSavePromise = null;
  }
}
async function loadDseAttempt() {
  const paperId = ARTICLE_ID;
  const revision = state.data.questionRevision || 'v1';
  const localAnswers = { ...state.answers };
  let localUpdated = 0;
  try { localUpdated = Date.parse(localStorage.getItem(dseDraftKey() + ':updated') || '') || 0; } catch {}
  try {
    const result = await rpc('dse_reading_timed_attempt', {
      p_token: state.token, p_paper_id: paperId, p_revision: revision,
      p_action: 'get', p_attempt_id: null, p_answers: null, p_duration_ms: 0
    });
    if (ARTICLE_ID !== paperId || state.system !== 'dse') return;
    state.dseAttemptId = result?.attempt_id || null;
    dseActivity.ms = Number(result?.duration_ms || 0); dseActivity.started = 0;
    state.dseSubmitted = result?.status === 'submitted';
    if (result && (state.dseSubmitted || Date.parse(result.updated_at || '') >= localUpdated)) {
      state.answers = result.answers || {};
      $$('[data-answer-part]', el.questionForm).forEach((control) => {
        const value = state.answers[control.name] || '';
        if (control.type === 'radio' || control.type === 'checkbox') control.checked = value.split(',').map((entry) => entry.trim()).includes(control.value);
        else control.value = value;
      });
    } else state.answers = localAnswers;
    state.dseRemoteReady = true;
    showDseAttemptState();
    updateAnswerProgress();
    el.submissionStatus.textContent = state.dseSubmitted
      ? '已提交的試卷已從帳戶載入。這份試卷暫未提供自動評分。'
      : '作答已連接帳戶，會自動儲存。';
    if (!state.dseSubmitted && Object.keys(state.answers).length && (!result || localUpdated > Date.parse(result.updated_at || ''))) {
      void saveDseAttempt('save', true);
    }
  } catch (error) {
    console.warn('Could not load DSE attempt', error);
    state.dseRemoteReady = false;
    el.submissionStatus.textContent = '暫時無法連接帳戶；本機草稿仍保留。請重新整理後再提交。';
    $('[data-dse-draft-note]').textContent = '帳戶同步暫時無法使用；本機草稿仍保留，請重新整理後再試。';
    $('[data-dse-submit]').disabled = true;
  }
}
async function startNewDseAttempt() {
  if (!state.dseSubmitted) return;
  try {
    const result = await rpc('dse_reading_timed_attempt', {
      p_token: state.token, p_paper_id: ARTICLE_ID,
      p_revision: state.data.questionRevision || 'v1', p_action: 'new',
      p_attempt_id: null, p_answers: null, p_duration_ms: 0
    });
    state.dseAttemptId = result.attempt_id;
    state.dseSubmitted = false;
    dseActivity.ms = 0; dseActivity.started = 0; resumeDseActivity();
    state.answers = {};
    $$('[data-answer-part]', el.questionForm).forEach((control) => {
      if (control.type === 'radio' || control.type === 'checkbox') control.checked = false;
      else control.value = '';
    });
    try { localStorage.removeItem(dseDraftKey()); localStorage.removeItem(dseDraftKey() + ':updated'); } catch {}
    showDseAttemptState();
    updateAnswerProgress();
    el.submissionStatus.textContent = '已開始新的作答；答案會自動儲存到帳戶。';
  } catch (error) {
    console.warn('Could not start DSE attempt', error);
    showToast('暫時無法開始新的作答，請稍後再試。');
  }
}
async function verifyDeepAnalysisSourceAdmin() {
  // A local role flag alone is not proof of administrator identity.
  // Revalidate the existing Flashcard admin credentials; never store new ones.
  try {
    const saved = JSON.parse(sessionStorage.getItem('edmundFlashcardSession') || 'null');
    if (saved?.role !== 'admin' && saved?.impersonatedByAdmin !== true) return false;
    const password = sessionStorage.getItem('edmundFlashcardAdminPassword');
    if (!password) return false;
    const name = saved.role === 'admin' ? saved.name : 'Sam';
    const rows = await rpc('flashcard_admin_login', { p_name: name, p_password: password });
    return Array.isArray(rows) && rows.some(row => row.role === 'admin' && row.name === name);
  } catch { return false; }
}
function openDseDeepAnalysis(number, trigger) {
  if (state.system !== 'dse' || !DEEP_ANALYSIS_ARTICLES.has(ARTICLE_ID)) return;
  const question = state.data.questions.find(q => q.number === number);
  const panel = $(`[data-question="${number}"]`, el.questionForm);
  if (!question || !panel) return;
  const inputs = $$('[data-answer-part]', panel);
  const progress = calculateAnswerProgress(inputs.map(input => ({ part: input.dataset.answerPart, name: input.name, type: input.type, value: input.value, checked: input.checked, slots: input.dataset.answerSlots })));
  if (progress.answered < progress.total) {
    showToast('請先完成本題各部分，再查看答案及完整解說。');
    inputs.find(input => !input.value || ((input.type === 'radio' || input.type === 'checkbox') && !inputs.some(other => other.name === input.name && other.checked)))?.focus();
    return;
  }
  saveDseDraft(); pauseTimer(); el.audio.pause(); closePopovers();
  const names = [...new Set(inputs.map(input => input.name))];
  const answer = names.map(name => {
    const part = question.parts?.find(part => name === `q${number}_${part.key}`);
    return `${part?.label ? part.label + ': ' : ''}${state.answers[name] || ''}`;
  }).join('\n');
  ensureDeepReader();
  deepReader.open(state.data, number, state.user.id, answer, trigger);
}
let ieltsMotion=null, ieltsOpening=0;
function closeIeltsMotion() {
  ieltsOpening++;
  ieltsMotion?.close();
  ieltsMotion=null;
}
function ieltsPractice() {
  return state.system==='ielts' && !state.fullExamFinishing && state.fullExam?.status!=='active'
      && !['active','time-up'].includes(state.mockExam?.status) && !!state.analysis;
}
async function openIeltsMotion(trigger,number) {
  const {data:article,analysis,token, user}=state;
  const opening=++ieltsOpening;
  const active=()=>opening===ieltsOpening && ieltsPractice() && state.view==='exercise' && state.exerciseReady
      && !!user?.id && !!token && state.token===token && state.user?.id===user.id && state.data===article && state.analysis===analysis;
  if (!active() || ieltsMotion || trigger.disabled) return;
  pauseTimer(); el.audio.pause(); closePopovers();
  trigger.disabled=true;
  trigger.setAttribute('aria-busy','true');
  try {
    const {openIelts}=await import('./reading-motion/ielts-player.mjs?v=1');
    if(!active())return;
    const ticket=async q=>{
      if(!active())throw Error('Reading session changed');
      const result=await rpc('ielts_reading_motion_open',{p_token:token,p_article:article.id,p_question:q});
      if(!active())throw Error('Reading session changed');
      return result;
    };
    const player=await openIelts({article,analysis,number,userId:user.id,ticket,active,
      onClose(){if(active()){ieltsMotion=null;trigger.focus({preventScroll:true})}}});
    if(active())ieltsMotion=player;
    else player?.close();
  } catch(error) {
    if(active()){console.warn('IELTS motion unavailable',error);showToast('未能開啟動態精讀。請檢查連線後重試，或使用原有分析。')}
  } finally {trigger.disabled=false;trigger.removeAttribute('aria-busy')}
}
$('[data-ielts-all]').addEventListener('click',event=>openIeltsMotion(event.currentTarget));
function ensureDeepReader() {
  deepReader ||= createDeepAnalysisReader({
    verifySourceAdmin: verifyDeepAnalysisSourceAdmin,
    onCourseClose: resumeDseActivity,
    async getReadingMark(owner, item, q) {
      if (state.fullExam || state.user?.id !== owner || state.data !== item || !DEEP_ANALYSIS_ARTICLES.has(item.id)) throw Error('Reading session changed');
      const session = state.token;
      const ticket = item.id==='dse-2025-b1'
        ? await rpc('dse_b1_motion_open', {p_token:session,p_question:q})
        : await rpc('dse_reading_motion_open', {p_token:session,p_article:item.id,p_question:q});
      if (state.token !== session || state.fullExam || state.data !== item) throw Error('Reading session changed');
      return ticket;
    }
  });
}
$('[data-b1-all]').addEventListener('click', event => {
  if (state.system !== 'dse' || state.view !== 'exercise' || state.fullExam || !state.user || !state.token ||
      !DEEP_ANALYSIS_ARTICLES.has(state.data?.id) || !state.exerciseReady) return;
  pauseTimer(); pauseDseActivity(); el.audio.pause(); closePopovers();
  ensureDeepReader();
  deepReader.openCourse(state.data, state.user.id, event.currentTarget);
});
function restoreDseDraft() {
  if (state.system !== 'dse') return;
  try { state.answers = JSON.parse(localStorage.getItem(dseDraftKey()) || '{}') || {}; } catch { state.answers = {}; }
  $$('[data-answer-part]', el.questionForm).forEach((control) => { const value = state.answers[control.name] || ''; if (control.type === 'radio' || control.type === 'checkbox') control.checked = value.split(',').map((entry) => entry.trim()).includes(control.value); else control.value = value; });
}
function lockQuestionForm(locked) { $$('[name^="q"]', el.questionForm).forEach((node) => { node.disabled = locked; }); $('[data-submit-partial]').disabled = locked; $('[type="submit"]', el.questionForm).disabled = locked; }
function applyResults(payload) {
  const list = payload?.question_results || payload?.results || []; const mapped = Array.isArray(list) ? Object.fromEntries(list.map((row) => [Number(row.question_number), row])) : {};
  $$('[data-question-result]').forEach((target) => { target.textContent = ''; target.className = 'question-result'; });
  Object.entries(mapped).forEach(([number, row]) => { const target = $(`[data-question-result="${number}"]`); if (!target) return; target.textContent = row.correct ? `✓ 正確 · ${row.correct_answer}` : `✗ 答案：${row.correct_answer}`; target.className = `question-result ${row.correct ? "is-correct" : "is-wrong"}`; });
  state.lastResultPayload = payload;
  if (payload?.status && payload.status !== "in_progress") { state.results.finalized = true; pauseTimer(); lockQuestionForm(true); const wrong = Object.values(mapped).filter((row) => row.correct === false).length; const correction = $('[data-correct-answers]'); correction.hidden = !wrong || Boolean(state.mockExam); correction.textContent = `訂正 ${wrong} 題錯誤答案`; el.submissionStatus.textContent = `已提交：${payload.correct_count || 0} / ${payload.answered_count || 0} 題正確。${wrong && !state.mockExam ? '可按「訂正錯誤答案」修改並重新提交。' : ''}${payload.review_count ? `另有 ${payload.review_count} 題待教師核對，不列入評分。` : ''}`; recordMockExamResult(payload); }
}
function beginAnswerCorrection() { if (!state.results.finalized) return; state.results.finalized = false; state.attemptId = null; lockQuestionForm(false); $('[data-correct-answers]').hidden = true; el.submissionStatus.textContent = '訂正模式：請修改誤選答案，再提交一次。修正後的新成績會另存為一次練習記錄。'; showToast('已解鎖答案，現在可以修正誤選。'); }
async function saveAttempt(submit = false, force = false, silent = false, retry = true) {
  if (isFullExamOpen()) { await saveFullExam(); return null; }
  if (state.system !== 'ielts') { saveDseDraft(); return null; }
  if (state.savePromise) { try { await state.savePromise; } catch { return null; } return saveAttempt(submit, force, silent, retry); }
  if (!state.token || !state.data || state.submitting || state.results.finalized) return null; collectAnswers(); if (!submit && !state.attemptId && !Object.keys(state.answers).length && currentDuration() === 0) return null; state.submitting = true;
  const article = ARTICLE_ID; const token = state.token;
  const request = { p_token: token, p_attempt_id: state.attemptId, p_article_id: article, p_answers: { ...state.answers }, p_duration_ms: Math.round(currentDuration()), p_submit: submit, p_force_submit: force };
  try {
    state.savePromise = rpc("reading_comprehension_save_attempt", request);
    const payload = await state.savePromise;
    if (token !== state.token || article !== ARTICLE_ID) return payload;
    if (payload?.attempt_id) state.attemptId = String(payload.attempt_id); applyResults(payload); if (!silent) showToast(submit ? "答案已安全提交。" : "進度已儲存。"); return payload;
  } catch (error) {
    if (retry && state.attemptId && error?.code === "P0002") { state.attemptId = null; state.submitting = false; state.savePromise = null; return saveAttempt(submit, force, silent, false); }
    console.warn("Attempt save failed", error); if (!silent) showToast("暫時未能儲存，請檢查連線後再試。"); return null;
  } finally { state.submitting = false; state.savePromise = null; }
}
async function submitAnswers(partial = false, force = false) {
  collectAnswers(); const count = Object.keys(state.answers).length;
  const incompleteMultiple = state.data.questions.find((q) => q.type === 'multiple' && q.selectionLimit !== false && state.answers[`q${q.number}`] && state.answers[`q${q.number}`].split(',').length !== q.slots);
  if (incompleteMultiple && !force) return showToast(`第 ${incompleteMultiple.number} 題需要選擇 ${incompleteMultiple.slots} 項。`);
  if (!count) return showToast("請先作答至少一題。"); if (!partial && !force && count < state.data.questions.length) return showToast(`尚有 ${state.data.questions.length - count} 題未作答；可先提交已作答題目。`);
  el.submissionStatus.textContent = "正在提交答案…"; const payload = await saveAttempt(true, force); if (payload && payload.status === "in_progress") el.submissionStatus.textContent = `已批改 ${payload.answered_count ?? count} 題；可繼續完成其餘題目。${payload.review_count ? `另有 ${payload.review_count} 題待教師核對。` : ''}`;
  if (payload) await transferCurrentReadingSubmission(payload);
  const graded=(payload?.question_results||payload?.results||[]).filter(row=>typeof row.correct==='boolean');if(graded.length)window.EdmundAnswerSound?.play(graded.every(row=>row.correct));
  if (!payload) el.submissionStatus.textContent = '未能提交；目前答案仍保留在此頁，請稍後再試。';
}

function showPopover(node) { closePopovers(node); node.hidden = false; requestAnimationFrame(() => node.classList.add("is-visible")); }
function closePopover(node) { if (!node || node.hidden) return; node.classList.remove("is-visible"); node.hidden = true; }
function closePopovers(except = null) { [el.skimmingDialog, el.analysisDialog].forEach((node) => { if (node !== except) closePopover(node); }); }
function overviewForParagraph(number) {
  const paragraph = state.data?.paragraphs.find((p) => p.number === number);
  return state.analysis?.paragraphOverview?.paragraphs?.find((item) => String(item.number) === String(paragraph?.label || number));
}
function analysisForQuestion(number) { return state.analysis?.questions.find((item) => (item.numbers || [item.number]).includes(number)); }
function openSkimming(number) {
  if (!state.data?.paragraphs.some((p) => p.number === number)) return;
  state.activeSkimming = number; const overview = overviewForParagraph(number); $('[data-skimming-kicker]').textContent = `PARAGRAPH ${state.data.paragraphs.find((p) => p.number === number)?.label || number}`; $('[data-skimming-title]').textContent = `Skimming Tips · 第 ${number} 段`; $('[data-skimming-content]').innerHTML = `<p>${escapeHtml(overview?.summary || "這段暫未有獨立 Skimming 提示；可開啟相關題目的 Scanning 及完整分析。")}</p>`; $('[data-skimming-bookmark]').textContent = state.bookmarks.has(`${ARTICLE_ID}:skimming:${number}`) ? "★ 已收藏這段提示" : "☆ 收藏這段提示"; showPopover(el.skimmingDialog);
}
function renderAnalysisBlocks(sections) { return (sections || []).map((section) => `<section class="analysis-section"><div class="analysis-section-heading"><h3>${escapeHtml(section.title)}</h3>${section.id ? readingBookmarkButton('section', state.activeAnalysis, section.id) : ''}</div>${(section.blocks || []).map((block) => block.kind === "quote" ? `<blockquote class="analysis-quote">${escapeHtml(block.text)}</blockquote>` : block.kind === "label" ? `<strong>${escapeHtml(block.text)}</strong>` : `<p>${escapeHtml(block.text)}</p>`).join("")}</section>`).join(""); }
function openAnalysis(number, mode = 'analysis', sectionId = '') {
  const question = analysisForQuestion(number); if (!question) return;
  state.activeAnalysis = number; state.analysisMode = mode === 'scanning' ? 'scanning' : sectionId ? 'section' : 'analysis'; state.analysisSection = sectionId;
  const sections = mode === 'scanning' ? scanningSections(question) : sectionId ? question.sections.filter((section) => section.id === sectionId) : question.sections;
  $('[data-analysis-kicker]').textContent = `QUESTION ${number}`;
  $('[data-analysis-title]').textContent = `第 ${number} 題 · ${mode === 'scanning' ? 'Scanning 提示' : sectionId ? sections[0]?.title || '分析小節' : '答案解析'}`;
  const answerBanner = $('[data-analysis-answer]'); answerBanner.hidden = state.analysisMode !== 'analysis'; answerBanner.textContent = answerBanner.hidden ? '' : `正確答案：${question.answer}`;
  $('[data-analysis-content]').innerHTML = sections.length ? renderAnalysisBlocks(sections) : '<p class="empty-state">這題暫未提供此部分提示。</p>';
  updateBookmarkControls(); showPopover(el.analysisDialog);
}
async function setBookmark(item, bookmarked) {
  const token = state.token;
  await rpc("learning_portal_set_bookmark", { p_token: token, p_system_key: "reading-comprehension", p_item_key: item.key, p_title: item.title, p_detail: item.detail, p_href: item.href, p_bookmarked: bookmarked });
  if (token !== state.token) return;
  if (bookmarked) { state.bookmarks.add(item.key); state.bookmarkItems.set(item.key, { ...item, created_at: state.bookmarkItems.get(item.key)?.created_at || new Date().toISOString() }); }
  else { state.bookmarks.delete(item.key); state.bookmarkItems.delete(item.key); }
  updateBookmarkControls();
}
function readingBookmarkItem(kind, number = 0, sectionId = '') {
  if (kind === 'section' && /^(scan|scanning)$/i.test(sectionId)) kind = 'scanning';
  const title = state.data?.title || 'Albert Einstein';
  const paragraph = state.data?.paragraphs.find((item) => Number(item.number) === number);
  const question = state.data?.questions.find((item) => Number(item.number) === number);
  const analysis = analysisForQuestion(number);
  const section = analysis?.sections.find((item) => item.id === sectionId);
  const overview = overviewForParagraph(number);
  const blocksText = (sections) => (sections || []).flatMap((item) => (item.blocks || []).map((block) => block.text)).join(' ');
  const keys = { passage: 'passage', questions: 'questions', paragraph: `paragraph:${number}`, question: `question:${number}`, skimming: `skimming:${number}`, scanning: `scanning:${number}`, analysis: `q${number}`, section: `analysis:${number}:${sectionId}` };
  const labels = { passage: '文章與題目組', questions: '整組題目', paragraph: `第 ${number} 段`, question: `第 ${number} 題`, skimming: `Skimming · 第 ${number} 段`, scanning: `Scanning · 第 ${number} 題`, analysis: `第 ${number} 題解析`, section: `第 ${number} 題 · ${section?.title || '分析小節'}` };
  const prefixes = { passage: '文章', questions: '題目組', paragraph: '段落', question: '題目', skimming: 'Skimming', scanning: 'Scanning', analysis: '答案解析', section: '分析小節' };
  const entry = state.catalogue.find((item) => item.id === ARTICLE_ID);
  const details = { passage: `IELTS Reading · Passage ${entry?.passage || 1} · Practice ${entry?.practice || 69} · 閱讀文章及 ${state.data?.questions.length || 13} 題練習`, questions: `${title} · 完整題目組`, paragraph: paragraph?.text, question: question?.prompt, skimming: overview?.summary, scanning: blocksText(scanningSections(analysis)), analysis: `參考答案：${analysis?.answer || ''}。${blocksText(analysis?.sections.slice(0, 1))}`, section: blocksText(section ? [section] : []) };
  return { key: `${ARTICLE_ID}:${keys[kind]}`, title: `[${prefixes[kind]}] ${title}${number ? ` · ${labels[kind]}` : ''}`, detail: String(details[kind] || '').slice(0, 2800), href: readingBookmarkLink({ article: ARTICLE_ID, kind, number, section: kind === 'section' ? sectionId : '' }), label: labels[kind] };
}
function readingBookmarkButton(kind, number, sectionId = '') {
  const item = readingBookmarkItem(kind, number, sectionId); const saved = state.bookmarks.has(item.key);
  const label = kind === 'paragraph' ? '本段' : kind === 'question' ? '本題' : '此小節';
  return `<button class="reading-bookmark-button" type="button" data-bookmark-kind="${kind}" data-bookmark-number="${number}" data-bookmark-section="${escapeHtml(sectionId)}" aria-label="${escapeHtml(`收藏${item.label}`)}" aria-pressed="${saved}">${saved ? '★ 已收藏' : `☆ 收藏${label}`}</button>`;
}
function updateBookmarkControls() {
  const update = (button, item, label) => {
    const saved = state.bookmarks.has(item.key); button.textContent = saved ? `★ 已收藏${label}` : `☆ 收藏${label}`; button.setAttribute('aria-pressed', String(saved)); button.disabled = state.pendingBookmarks.has(item.key);
    button.setAttribute('aria-label', `${saved ? '移除' : '收藏'}${item.label || label}書簽`);
  };
  $$('[data-passage-bookmark]').forEach((button) => update(button, readingBookmarkItem('passage'), '文章與題目組'));
  $$('[data-catalogue-bookmark]').forEach((button) => {
    const entry = state.catalogue.find((item) => item.id === button.dataset.catalogueBookmark);
    if (entry) update(button, catalogueBookmark(entry), '文章與題目組');
  });
  $$('[data-bookmark-kind]').forEach((button) => {
    const kind = button.dataset.bookmarkKind;
    update(button, readingBookmarkItem(kind, Number(button.dataset.bookmarkNumber || 0), button.dataset.bookmarkSection || ''), { paragraph: '本段', question: '本題', questions: '整組題目', section: '此小節' }[kind] || '提示');
  });
  if (state.activeAnalysis) update($('[data-analysis-bookmark]'), readingBookmarkItem(state.analysisMode, state.activeAnalysis, state.analysisSection), state.analysisMode === 'scanning' ? 'Scanning 提示' : state.analysisMode === 'section' ? '此小節' : '這題解析');
  if (state.activeSkimming) update($('[data-skimming-bookmark]'), readingBookmarkItem('skimming', state.activeSkimming), '這段提示');
  $$('[data-word-key]').forEach((word) => word.classList.toggle('is-bookmarked', state.bookmarks.has(word.dataset.wordKey)));
  renderBookmarkLibrary();
}
async function toggleReadingBookmark(item, forceRemove = false) {
  if (!item || state.pendingBookmarks.has(item.key)) return;
  const bookmarked = !forceRemove && !state.bookmarks.has(item.key);
  state.pendingBookmarks.add(item.key); updateBookmarkControls();
  try { await setBookmark(item, bookmarked); showToast(bookmarked ? '已收藏，書簽會跟隨學生帳戶同步。' : '已移除書簽。'); }
  catch (error) { console.warn(error); showToast('書簽暫時未能儲存，請稍後再試。'); }
  finally { state.pendingBookmarks.delete(item.key); updateBookmarkControls(); }
}
function togglePassageBookmark() { return toggleReadingBookmark(readingBookmarkItem('passage')); }
function toggleSkimmingBookmark() { return toggleReadingBookmark(readingBookmarkItem('skimming', state.activeSkimming)); }
function toggleAnalysisBookmark() { return toggleReadingBookmark(readingBookmarkItem(state.analysisMode, state.activeAnalysis, state.analysisSection)); }

function setBookmarkLibraryOpen(open) {
  $('[data-bookmark-library]').hidden = !open;
  $('[data-bookmark-library-toggle]').setAttribute('aria-expanded', String(open));
  $('[data-bookmark-library-label]').textContent = open ? '收合 −' : '展開 ＋';
}
function renderBookmarkLibrary() {
  $('[data-bookmark-count]').textContent = String(state.bookmarkItems.size);
  $('[data-bookmark-status]').textContent = state.bookmarkError ? '未能同步最新書簽，請按「重新整理書簽」再試。' : 'DSE 與 IELTS 閱讀書簽 · 按收藏日期排列';
  const filter = $('[data-bookmark-filter]').value;
  const items = [...state.bookmarkItems.values()].sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || ''))).filter((item) => {
    const kind = bookmarkTarget(item.key)?.kind; return filter === 'all' || kind === filter || (filter === 'analysis' && kind === 'section');
  });
  $('[data-reading-bookmark-list]').innerHTML = items.length ? items.map((item) => {
    const target = bookmarkTarget(item.key); const pending = state.pendingBookmarks.has(item.key);
    const word = target?.kind === 'word';
    const title = word ? String(item.title || '').replace(/^\[閱讀重點\]\s*/, '').trim() : item.title;
    const detail = word ? String(item.detail || '').replace(/\s*·\s*點選字詞\s*$/, '') : item.detail;
    return `<article class="reading-bookmark-card${word ? ' is-word' : ''}"><div><span class="reading-bookmark-type">${escapeHtml(BOOKMARK_LABELS[target?.kind] || '閱讀書簽')}</span><h3>${escapeHtml(title)}</h3>${detail ? `<p${word ? ' class="reading-bookmark-source"' : ''}>${word ? '出處：' : ''}${escapeHtml(detail)}</p>` : ''}</div><div class="reading-bookmark-actions"><button type="button" class="primary-button" data-open-reading-bookmark="${escapeHtml(item.key)}"${target ? '' : ' disabled'}>開啟書簽 →</button><button type="button" class="secondary-button" data-remove-reading-bookmark="${escapeHtml(item.key)}"${pending ? ' disabled' : ''}>${pending ? '儲存中…' : '移除'}</button></div></article>`;
  }).join('') : `<p class="empty-state">${state.bookmarkError ? '連線恢復後即可顯示已收藏的內容。' : state.bookmarkItems.size ? '此類型暫未有書簽。' : '尚未有閱讀書簽。在文章、段落、題目或提示旁按 ☆ 即可收藏。'}</p>`;
}
async function openReadingBookmark(key) {
  const target = bookmarkTarget(key); if (!target) return showToast('這篇練習暫未開放。');
  if (target.article.startsWith('dse-')) {
    history.replaceState({}, '', readingBookmarkLink(target));
    return openDseExercise(target.article);
  }
  if (!state.catalogue.some((item) => item.id === target.article)) return showToast('這篇練習暫未開放。');
  history.replaceState({}, '', readingBookmarkLink(target));
  await openExercise(target.article);
}
const wordRemoveDialog = $('[data-word-remove-dialog]');
let pendingWordRemoval = null;
function confirmWordRemoval(label) {
  if (pendingWordRemoval) return Promise.resolve(false);
  $('[data-word-remove-description]').textContent = `確定移除「${label}」？移除後，這個字詞將不再出現在我的閱讀書簽。`;
  return new Promise((resolve) => {
    pendingWordRemoval = resolve;
    if (typeof wordRemoveDialog.showModal === 'function') wordRemoveDialog.showModal();
    else wordRemoveDialog.setAttribute('open', '');
  });
}
function finishWordRemoval(confirmed) {
  if (!pendingWordRemoval) return;
  const resolve = pendingWordRemoval; pendingWordRemoval = null;
  if (typeof wordRemoveDialog.close === 'function' && wordRemoveDialog.open) wordRemoveDialog.close();
  else wordRemoveDialog.removeAttribute('open');
  resolve(confirmed);
}
async function toggleWordBookmark(word) {
  if (word.classList.contains('is-pending')) return;
  const key = word.dataset.wordKey; const bookmarked = !state.bookmarks.has(key); const context = word.dataset.wordContext; const label = word.textContent.trim();
  if (!bookmarked && !await confirmWordRemoval(label)) return;
  word.classList.toggle("is-pending", true);
  const paragraphNumber = context.startsWith("p") ? Number(context.slice(1)) : 0;
  const questionNumber = context.startsWith("q") ? Number(context.slice(1)) : 0;
  const paragraph = state.data.paragraphs.find(item => Number(item.number) === paragraphNumber);
  const question = state.data.questions.find(item => Number(item.number) === questionNumber);
  const href = `reading-comprehension.html?article=${ARTICLE_ID}#${paragraphNumber ? `paragraph-${paragraphNumber}` : `question-${questionNumber || 1}`}`;
  try {
    await window.EdmundWordBookmarks.setWordBookmark({
      rpc,
      token: state.token,
      systemKey: "reading-comprehension",
      itemKey: key,
      phrase: label,
      contextEn: paragraph?.text || question?.prompt || "",
      contextZh: paragraph?.translation || question?.translation || "",
      href,
      bookmarked
    });
    await setBookmark({ key, title: label, detail: `${state.data.title} · ${paragraphNumber ? `第 ${paragraphNumber} 段` : `第 ${questionNumber} 題`}`, href }, bookmarked);
    word.classList.toggle("is-bookmarked", bookmarked);
    showToast(bookmarked ? `已收藏「${label}」，並加入「寫作系統生字」。` : `已移除重點字詞「${label}」。`);
  } catch (error) { console.warn(error); showToast("字詞書簽暫時未能儲存。"); }
  finally { word.classList.remove("is-pending"); }
}

function initializeReadingWordBrush() {
  const helper = window.EdmundWordBookmarks;
  if (!helper?.createSelectionBrush) return;
  helper.createSelectionBrush({
    systemKey: "reading-comprehension",
    root: () => document.querySelector('[data-view="exercise"]'),
    getToken: () => state.token,
    rpc,
    describe({ element, phrase }) {
      if (state.view !== "exercise" || !state.token) return false;
      const source = element.closest(".passage-text-block,.question-prompt,.original-question-group,.choice-list span");
      if (!source) return false;
      const paragraphNode = source.closest(".passage-paragraph");
      const questionNode = source.closest(".question-card");
      const paragraphNumber = Number(paragraphNode?.id?.replace("paragraph-", "") || 0);
      const questionNumber = Number(questionNode?.dataset.question || 0);
      const paragraph = state.data?.paragraphs.find(item => Number(item.number) === paragraphNumber);
      const question = state.data?.questions.find(item => Number(item.number) === questionNumber);
      return {
        scope: `${ARTICLE_ID}:${paragraphNumber ? `p${paragraphNumber}` : `q${questionNumber || "group"}`}`,
        phrase,
        contextEn: paragraph?.text || question?.prompt || String(source.textContent || ""),
        contextZh: paragraph?.translation || question?.translation || "",
        href: `reading-comprehension.html?article=${encodeURIComponent(ARTICLE_ID)}#${paragraphNumber ? `paragraph-${paragraphNumber}` : `question-${questionNumber || 1}`}`
      };
    },
    onSaved({ phrase }) { showToast(`已收藏「${phrase}」，並加入「寫作系統生字」。`); },
    onError(error) { console.warn(error); showToast("字詞暫時未能收藏，請稍後再試。"); }
  });
}

function paragraphAudioRange(number) {
  if (!state.audioItem) return null; const explicit = state.audioItem.paragraphs?.find((row) => Number(row.number) === number); if (explicit) return explicit;
  const counts = state.data.paragraphs.map((p) => (p.text.match(/[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*/gu) || []).length); const from = counts.slice(0, number - 1).reduce((a, b) => a + b, 0); const to = from + counts[number - 1] - 1; const words = state.audioItem.words || []; return words[from] && words[to] ? { number, start: words[from].start, end: words[to].end } : null;
}
function playParagraph(number) { const range = paragraphAudioRange(number); if (!range) return showToast("本段朗讀暫時未能載入。"); state.audioStopAt = Number(range.end); el.audio.currentTime = Number(range.start); el.audio.play().catch(() => showToast("瀏覽器未能開始播放，請再按一次。")); }
async function loadAudioTimings(item, article) {
  const key = item.timingsSrc;
  if (!audioTimingCache.has(key)) audioTimingCache.set(key, (async () => {
    const response = await fetch(key);
    if (!response.ok) throw new Error(`Reading word timings: HTTP ${response.status}`);
    return response.json();
  })().catch((error) => { audioTimingCache.delete(key); throw error; }));
  const payload = await audioTimingCache.get(key);
  if (!validateReadingAudioTimings(payload, item, article)) {
    audioTimingCache.delete(key);
    throw new Error('Reading word timings do not match this article');
  }
  if (state.audioItem !== item || state.data !== article) return;
  item.words = payload.words;
  el.sync.disabled = false;
  syncWord(item);
}
function setupAudio() {
  const manifest = state.system === 'dse' ? window.EDMUND_DSE_READING_AUDIO || {} : AUDIO_MANIFEST;
  const item = manifest[ARTICLE_ID] || manifest.items?.[ARTICLE_ID];
  state.audioItem = item ? { ...item } : null; el.audio.pause(); el.audio.currentTime = 0;
  $$('.spoken-word.is-active').forEach((node) => node.classList.remove('is-active'));
  [el.audioToggle,el.audioBack,el.audioSeek,el.audioRate,el.sync].forEach((node) => { node.disabled = !item?.src; });
  $$('[data-play-paragraph]').forEach((node) => { node.hidden = !item?.src; });
  $('[data-audio-availability]').hidden = Boolean(item?.src);
  if (!item?.src) { el.audio.removeAttribute('src'); el.audio.load(); updateAudioDisplay(); return; }
  el.audio.src = item.src; el.audioToggle.textContent = '▶ 朗讀全文';
  if (item.timingsSrc && !item.words) {
    el.sync.disabled = true;
    const pendingItem = state.audioItem;
    loadAudioTimings(pendingItem, state.data).catch((error) => {
      console.warn('Reading word highlighting unavailable', error);
      if (state.audioItem === pendingItem) showToast('逐字標示暫時未能載入；全文及分段朗讀仍可使用。');
    });
  }
  if (state.audioSetup) return; state.audioSetup = true;
  el.audio.addEventListener("loadedmetadata", () => { el.audioSeek.max = String(el.audio.duration || 1); updateAudioDisplay(); });
  el.audio.addEventListener("timeupdate", () => { if (state.audioStopAt !== null && el.audio.currentTime >= state.audioStopAt) { state.audioStopAt = null; el.audio.pause(); } el.audioSeek.value = String(el.audio.currentTime); updateAudioDisplay(); if (state.audioItem) syncWord(state.audioItem); });
  el.audio.addEventListener("play", () => { el.audioToggle.textContent = "❚❚ 暫停朗讀"; }); el.audio.addEventListener("pause", () => { el.audioToggle.textContent = "▶ 朗讀全文"; });
  el.audio.addEventListener("ended", () => { state.audioStopAt = null; $$('.spoken-word.is-active').forEach((node) => node.classList.remove("is-active")); });
}
function updateAudioDisplay() { el.audioTime.textContent = `${formatClock(el.audio.currentTime * 1000)} / ${formatClock((el.audio.duration || 0) * 1000)}`; }
function syncWord(item) { if (!el.sync.checked) return; const words = item.words || []; const time = el.audio.currentTime; const index = words.findIndex((word) => time >= Number(word.start) && time < Number(word.end)); if (index < 0) return; const current = $('.spoken-word.is-active'); const target = $(`[data-word-index="${index}"]`); if (current !== target) { current?.classList.remove("is-active"); target?.classList.add("is-active"); } }

function scanStorageKey() { return `edmund-reading-scan-v1:${state.user?.id || "student"}:${ARTICLE_ID}`; }
function loadScanAssignments() { try { state.scanAssignments = JSON.parse(localStorage.getItem(scanStorageKey()) || "{}") || {}; } catch { state.scanAssignments = {}; } }
function saveScanAssignments() { try { localStorage.setItem(scanStorageKey(), JSON.stringify(state.scanAssignments)); } catch {} }
function assignScan(question, paragraph) { state.scanAssignments[question] = paragraph; saveScanAssignments(); updateScanControls(); renderScanTags(); }
function updateScanControls() { $$('[data-scan-question]').forEach((button) => { const p = state.scanAssignments[button.dataset.scanQuestion]; button.textContent = p ? `Scan：P${p}` : "Scan：選擇段落"; button.classList.toggle("has-scan", Boolean(p)); }); $$('[data-scan-choice]').forEach((button) => { const [q, p] = button.dataset.scanChoice.split(":"); button.classList.toggle("is-selected", Number(state.scanAssignments[q]) === Number(p)); }); }
function renderScanTags() { $$('[data-scan-tags]').forEach((container) => { const paragraph = Number(container.dataset.scanTags); const questions = Object.entries(state.scanAssignments).filter(([, p]) => Number(p) === paragraph).map(([q]) => Number(q)).sort((a, b) => a - b); container.innerHTML = questions.map((q) => `<span class="scan-question-tag" title="第 ${q} 題的 Scan 段落">${q}</span>`).join(""); }); }

function updateReadingFlashcardLink(deck) { const link = document.querySelector('[data-reading-flashcards]'); const popup = document.querySelector('[data-reading-flashcards-popup]'); const hidden = /^dse\/reading\/.*\/2026$/.test(deck); link.href = `flashcards.html?deck=${encodeURIComponent(deck)}`; link.hidden = hidden; popup.dataset.interactiveFlashcards = deck; popup.hidden = hidden; }
function openInteractiveFlashcards(deck) {
  const panel = document.querySelector('[data-interactive-flashcards-panel]');
  const frame = document.querySelector('[data-interactive-flashcards-frame]');
  if (!panel || !frame) return;
  const url = new URL('flashcards.html', location.href);
  url.searchParams.set('deck', deck);
  url.searchParams.set('embedded', '1');
  url.searchParams.set('source', 'reading');
  if (frame.dataset.deck !== deck) { frame.src = url.href; frame.dataset.deck = deck; }
  panel.hidden = false;
  restoreInteractiveFlashcards(panel);
  panel.classList.remove('is-snapping');
  document.body.classList.add('interactive-flashcards-open');
  requestAnimationFrame(() => keepInteractiveFlashcardsOnScreen(panel));
  panel.querySelector('[data-interactive-flashcards-close]')?.focus();
}

function closeInteractiveFlashcards({ clearFrame = false } = {}) {
  const panel = document.querySelector('[data-interactive-flashcards-panel]');
  const frame = document.querySelector('[data-interactive-flashcards-frame]');
  if (!panel) return;
  panel.hidden = true;
  panel.classList.remove('is-minimized', 'is-expanded', 'is-snapping');
  document.body.classList.remove('interactive-flashcards-open');
  if (clearFrame && frame) { frame.src = 'about:blank'; delete frame.dataset.deck; }
}

function rememberInteractiveFlashcardsGeometry(panel) {
  if (!panel || panel.hidden || panel.classList.contains('is-minimized') || panel.classList.contains('is-expanded')) return;
  const rect = panel.getBoundingClientRect();
  panel.dataset.restoreGeometry = JSON.stringify({ left: rect.left, top: rect.top, width: rect.width, height: rect.height });
}

function applyInteractiveFlashcardsGeometry(panel, geometry) {
  const gap = innerWidth <= 720 ? 8 : 18;
  const availableWidth = Math.max(0, innerWidth - gap * 2);
  const availableHeight = Math.max(0, innerHeight - gap * 2);
  const minWidth = Math.min(280, availableWidth);
  const minHeight = Math.min(260, availableHeight);
  const width = Math.min(availableWidth, Math.max(minWidth, Number(geometry.width) || minWidth));
  const height = Math.min(availableHeight, Math.max(minHeight, Number(geometry.height) || minHeight));
  const left = Math.min(innerWidth - gap - width, Math.max(gap, Number(geometry.left) || gap));
  const top = Math.min(innerHeight - gap - height, Math.max(gap, Number(geometry.top) || gap));
  panel.style.left = `${left}px`; panel.style.top = `${top}px`;
  panel.style.width = `${width}px`; panel.style.height = `${height}px`;
  panel.style.right = 'auto'; panel.style.bottom = 'auto';
}

function keepInteractiveFlashcardsOnScreen(panel) {
  if (!panel || panel.hidden || panel.classList.contains('is-expanded') || panel.classList.contains('is-minimized')) return;
  const rect = panel.getBoundingClientRect();
  applyInteractiveFlashcardsGeometry(panel, rect);
}

function restoreInteractiveFlashcards(panel) {
  if (!panel) return;
  panel.classList.remove('is-minimized', 'is-expanded');
  let geometry = null;
  try { geometry = JSON.parse(panel.dataset.restoreGeometry || 'null'); } catch {}
  if (geometry) applyInteractiveFlashcardsGeometry(panel, geometry);
}

function minimizeInteractiveFlashcards(panel) {
  rememberInteractiveFlashcardsGeometry(panel);
  panel.classList.remove('is-expanded');
  panel.classList.add('is-minimized');
  panel.style.removeProperty('left'); panel.style.removeProperty('top');
  panel.style.removeProperty('width'); panel.style.removeProperty('height');
  panel.style.removeProperty('right'); panel.style.removeProperty('bottom');
}

function snapInteractiveFlashcards(panel) {
  if (!panel || panel.classList.contains('is-expanded') || matchMedia('(max-width: 720px)').matches) return;
  const rect = panel.getBoundingClientRect();
  const gap = 18;
  const threshold = 120;
  const nearLeft = rect.left <= threshold;
  const nearRight = innerWidth - rect.right <= threshold;
  const nearTop = rect.top <= threshold;
  const nearBottom = innerHeight - rect.bottom <= threshold;
  if (!(nearLeft || nearRight) || !(nearTop || nearBottom)) return;
  panel.classList.add('is-snapping');
  panel.style.left = nearLeft ? `${gap}px` : 'auto';
  panel.style.right = nearRight ? `${gap}px` : 'auto';
  panel.style.top = nearTop ? `${gap}px` : 'auto';
  panel.style.bottom = nearBottom ? `${gap}px` : 'auto';
  window.setTimeout(() => panel.classList.remove('is-snapping'), 230);
}

function setupInteractiveFlashcardsPanel() {
  const panel = document.querySelector('[data-interactive-flashcards-panel]');
  const frame = document.querySelector('[data-interactive-flashcards-frame]');
  const drag = document.querySelector('[data-interactive-flashcards-drag]');
  const resizeHandles = [...document.querySelectorAll('[data-interactive-flashcards-resize]')];
  if (!panel || !frame || !drag || !resizeHandles.length || panel.dataset.ready === 'true') return;
  panel.dataset.ready = 'true';
  panel.querySelector('[data-interactive-flashcards-close]')?.addEventListener('click', () => {
    closeInteractiveFlashcards();
  });
  panel.querySelector('[data-interactive-flashcards-minimize]')?.addEventListener('click', () => {
    if (panel.classList.contains('is-minimized')) restoreInteractiveFlashcards(panel);
    else minimizeInteractiveFlashcards(panel);
  });
  panel.querySelector('[data-interactive-flashcards-expand]')?.addEventListener('click', () => {
    if (panel.classList.contains('is-expanded')) { restoreInteractiveFlashcards(panel); return; }
    if (panel.classList.contains('is-minimized')) restoreInteractiveFlashcards(panel);
    rememberInteractiveFlashcardsGeometry(panel);
    panel.classList.add('is-expanded');
    panel.style.removeProperty('left'); panel.style.removeProperty('top');
    panel.style.removeProperty('right'); panel.style.removeProperty('bottom');
    panel.style.removeProperty('width'); panel.style.removeProperty('height');
  });
  drag.addEventListener('pointerdown', event => {
    if (event.target.closest('button') || panel.classList.contains('is-expanded') || matchMedia('(max-width: 720px)').matches) return;
    const rect = panel.getBoundingClientRect();
    const start = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    drag.setPointerCapture(event.pointerId);
    const move = moveEvent => {
      const left = Math.min(innerWidth - 180, Math.max(0, start.left + moveEvent.clientX - start.x));
      const top = Math.min(innerHeight - 80, Math.max(0, start.top + moveEvent.clientY - start.y));
      panel.style.left = `${left}px`; panel.style.top = `${top}px`; panel.style.right = 'auto'; panel.style.bottom = 'auto';
    };
    const stop = () => { drag.removeEventListener('pointermove', move); drag.removeEventListener('pointerup', stop); drag.removeEventListener('pointercancel', stop); snapInteractiveFlashcards(panel); };
    drag.addEventListener('pointermove', move); drag.addEventListener('pointerup', stop); drag.addEventListener('pointercancel', stop);
  });
  resizeHandles.forEach(resize => resize.addEventListener('pointerdown', event => {
    if (panel.classList.contains('is-expanded') || panel.classList.contains('is-minimized')) return;
    event.preventDefault(); event.stopPropagation();
    const corner = resize.dataset.resizeCorner || 'se';
    const rect = panel.getBoundingClientRect();
    const start = { x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, right:rect.right, bottom:rect.bottom };
    resize.setPointerCapture(event.pointerId);
    const move = moveEvent => {
      const gap = innerWidth <= 720 ? 8 : 18;
      const minWidth = Math.min(280, innerWidth - gap * 2);
      const minHeight = Math.min(260, innerHeight - gap * 2);
      const dx = moveEvent.clientX - start.x;
      const dy = moveEvent.clientY - start.y;
      const left = corner.includes('w') ? Math.min(start.right - minWidth, Math.max(gap, start.left + dx)) : start.left;
      const right = corner.includes('e') ? Math.max(start.left + minWidth, Math.min(innerWidth - gap, start.right + dx)) : start.right;
      const top = corner.includes('n') ? Math.min(start.bottom - minHeight, Math.max(gap, start.top + dy)) : start.top;
      const bottom = corner.includes('s') ? Math.max(start.top + minHeight, Math.min(innerHeight - gap, start.bottom + dy)) : start.bottom;
      applyInteractiveFlashcardsGeometry(panel, { left, top, width:right - left, height:bottom - top });
    };
    const stop = () => {
      resize.removeEventListener('pointermove', move); resize.removeEventListener('pointerup', stop); resize.removeEventListener('pointercancel', stop);
      rememberInteractiveFlashcardsGeometry(panel); snapInteractiveFlashcards(panel);
    };
    resize.addEventListener('pointermove', move); resize.addEventListener('pointerup', stop); resize.addEventListener('pointercancel', stop);
  }));
  window.addEventListener('resize', () => requestAnimationFrame(() => keepInteractiveFlashcardsOnScreen(panel)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) closeInteractiveFlashcards();
  });
}


async function openReadingSuperCuration() {
  if (superReaderLoading || state.system !== 'dse' || state.data?.id !== 'dse-2023-a' || state.fullExam || !state.user) return;
  superReaderLoading = true;
  const launch = $('[data-reading-super-open]');
  const status = $('[data-reading-super-status]');
  const owner = state.user.id;
  launch.disabled = true; status.textContent = '正在載入完整導讀與原稿解說…';
  try {
    saveDseDraft();
    pauseTimer(); pauseDseActivity(); el.audio.pause(); closePopovers();
    if (superReader && superReaderUserId !== owner) { superReader.destroy(); superReader = null; }
    if (!superReader) {
      const { createReadingSuperCuration } = await import('./reading-super-curation.mjs?v=20261030-super6');
      superReader = await createReadingSuperCuration({
        article: state.data, userId: owner,
        onClose: () => {
          const url = new URL(location.href); url.searchParams.delete('curation'); history.replaceState({}, '', url);
          resumeDseActivity();
        },
        onHome: () => { window.location.href = 'reading-comprehension.html'; }
      });
      superReaderUserId = owner;
    }
    if (state.user?.id !== owner || state.view !== 'exercise' || state.data?.id !== 'dse-2023-a' || state.fullExam) return;
    const url = new URL(location.href); url.searchParams.set('curation', '1'); history.replaceState({}, '', url);
    superReader.open(launch); status.textContent = '';
  } catch (error) { status.textContent = error.message || '導讀載入失敗，請再試。'; resumeDseActivity(); }
  finally { launch.disabled = false; superReaderLoading = false; }
}
$('[data-reading-super-open]').addEventListener('click', openReadingSuperCuration);

async function openDseExercise(id) {
  if (state.opening) return; state.opening = true;
  try {
    pauseDseActivity();
    const requestedHash = new URL(location.href).hash;
    const requestedCuration = new URL(location.href).searchParams.get('curation') === '1';
    if (state.system === 'dse' && state.view === 'exercise') {
      saveDseDraft();
      clearTimeout(state.dseSaveTimer);
      if (!state.dseSubmitted && !await saveDseAttempt('save', true)) throw new Error('目前試卷未能儲存到帳戶，請檢查連線後再切換。');
    }
    setExerciseSystem('dse');
    const entry = await loadDseArticleData(id);
    $('[data-dse-tools-notice]').textContent = DEEP_ANALYSIS_ARTICLES.has(id) && !state.fullExam
      ? '可在頁首直接開啟完整動態精讀。完成個別題目後，亦可在題下核對答案及研讀解說。'
      : DEEP_ANALYSIS_ARTICLES.has(id) ? '完成每題後，可查看參考答案及完整深度解析。' : '答案及分析會稍後加入。';
    updateReadingFlashcardLink(`dse/reading/part-${state.data.section.toLowerCase()}/${state.data.year}`);
    resetAttemptState();
    state.dseAttemptId = null; state.dseSubmitted = false; state.dseRemoteReady = false;
    clearTimeout(state.dseSaveTimer);
    renderPassage(); renderQuestions(); setupAudio(); restoreDseDraft(); updateAnswerProgress();
    await loadDseAttempt();
    await configureDsePaperViews();
    state.exerciseReady = true;
    state.timerHandle = setInterval(updateTimer, 250);
    state.autosaveHandle = setInterval(() => {
      if (state.view === 'exercise' && state.system === 'dse' && state.dseRemoteReady && !state.dseSubmitted)
        void saveDseAttempt('save', true);
    }, 15000);
    $('[data-exercise-title]').textContent = entry.title; $('#passage-title').textContent = entry.title;
    $('[data-exercise-kicker]').textContent = `${state.data.year} DSE · PAPER 1 · PART ${state.data.section}`;
    $('.questions-panel .pane-heading > .eyebrow').textContent = `QUESTIONS ${entry.questionStart}–${entry.questionEnd}`;
    const url = clearReadingRoute(new URL(location.href));
    url.searchParams.set('view', 'dse'); url.searchParams.set('year', String(state.data.year)); url.searchParams.set('section', state.data.section); url.searchParams.set('article', id);
    if (requestedHash && /^#(?:paragraph|question)-\d+$/.test(requestedHash)) url.hash = requestedHash;
    history.replaceState({}, '', url); document.title = `${entry.title}｜DSE 閱讀理解`;
    showView('exercise'); updateTimer(); updateFloatingOffsets();
    $('[data-reading-super-entry]').hidden = id !== 'dse-2023-a' || Boolean(state.fullExam);
    const course=$('[data-b1-course]');
    course.hidden = !DEEP_ANALYSIS_ARTICLES.has(id) || Boolean(state.fullExam);
    if (!course.hidden) {
      const items=state.data.questions;
      course.querySelector('button span').textContent='Q'+items[0].number+'–'+items.at(-1).number;
      course.querySelector('p').textContent='毋須先作答，可連播全部 '+items.length+' 題或直接選題。';
    }
    if (requestedCuration && id === 'dse-2023-a' && !state.fullExam) void openReadingSuperCuration();
    if (url.hash) requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView({ block: 'start' }));
  } catch (error) {
    console.warn('Could not open DSE Reading exercise', error); showToast(error.message || '未能載入 DSE 練習，請稍後再試。');
    await openDseDashboard();
  } finally { state.opening = false; }
}

async function openExercise(id = ARTICLE_ID) {
  if (state.opening) return; state.opening = true;
  try {
  const currentIsIelts = state.system === 'ielts' && !String(state.data?.id || '').startsWith('dse-');
  setExerciseSystem('ielts');
  await loadCatalogue();
  if (!state.catalogue.some((item) => item.id === id)) throw new Error('這篇練習暫未開放。');
  const changing = id !== ARTICLE_ID;
  if (changing && state.exerciseReady && currentIsIelts) {
    pauseTimer(); el.audio.pause();
    if (!state.results.finalized) {
      collectAnswers(); const needsSave = state.attemptId || Object.keys(state.answers).length || currentDuration();
      if (needsSave && !await saveAttempt(false, false, true)) throw new Error('未能儲存目前的練習，請稍後再切換文章。');
    }
  }
  await loadArticleData(id);
  // Opening another saved item in the same unfinished exercise must not erase answers.
  if (changing || !state.exerciseReady || state.results.finalized) {
    state.exerciseReady = false; resetAttemptState(); loadScanAssignments(); renderPassage(); renderQuestions(); setupAudio(); lockQuestionForm(false);
    const draft = await rpc('reading_comprehension_current_attempt', { p_token: state.token, p_article_id: ARTICLE_ID });
    if (draft?.attempt_id) {
      state.attemptId = draft.attempt_id; state.answers = draft.answers || {}; state.durationMs = Number(draft.duration_ms || 0);
      $$('input[name^="q"]', el.questionForm).forEach((input) => { const value = state.answers[input.name] || ''; if (input.type === 'radio') input.checked = input.value === value; else if (input.type === 'checkbox') input.checked = value.split(',').map((v) => v.trim()).includes(input.value); else input.value = value; });
      applyResults(draft);
    }
    state.exerciseReady = true;
    updateTranslations(); updateQuestionTranslations(); el.submissionStatus.textContent = '';
    state.timerHandle = setInterval(updateTimer, 250); state.autosaveHandle = setInterval(() => { if (state.view === 'exercise') saveAttempt(false, false, true); }, 15000);
  }
  const entry = state.catalogue.find((item) => item.id === ARTICLE_ID);
  $('[data-exercise-title]').textContent = entry.title; $('#passage-title').textContent = entry.title;
  updateReadingFlashcardLink(`ielts/reading/passage-${entry.passage}/Practice ${entry.practice}`);
  $('[data-exercise-kicker]').textContent = `PRACTICE ${entry.practice} · IELTS READING · PASSAGE ${entry.passage}`;
  $('.questions-panel .pane-heading > .eyebrow').textContent = `QUESTIONS ${entry.questionStart}–${entry.questionEnd}`;
  document.title = `${entry.title}｜閱讀理解學習系統`;
  const params = new URLSearchParams(location.search); const requestedView = params.get('view');
  const url = new URL(location.href); ['type', 'q'].forEach((key) => url.searchParams.delete(key));
  if (!['skimming', 'scanning', 'analysis'].includes(requestedView)) url.searchParams.delete('view');
  url.searchParams.set('article',ARTICLE_ID); url.searchParams.set('passage',String(entry.passage)); history.replaceState({},'',url);
  updateBookmarkControls(); showView("exercise"); updateTimer(); updateAnswerProgress();
  $('[data-ielts-course]').hidden=!ieltsPractice();
  $('[data-ielts-all] span').textContent='Q'+entry.questionStart+'–'+entry.questionEnd;
  $$('[data-ielts-lesson]').forEach(button=>{button.hidden=!ieltsPractice()});
  if (state.mockExam?.status === 'active' && state.mockExam.articles?.[state.mockExam.index]?.id === ARTICLE_ID) activateMockExamTimer();
  else if (el.timerMode.disabled) restoreRegularTimerControls();
  if (requestedView === 'skimming') openSkimming(Number(params.get('paragraph')));
  else if (requestedView === 'scanning' || requestedView === 'analysis') openAnalysis(Number(params.get('question')), requestedView, params.get('section') || '');
  const hashTarget = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (hashTarget) setTimeout(() => {
    hashTarget.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    hashTarget.setAttribute('tabindex', '-1'); hashTarget.focus({ preventScroll: true });
  }, 200);
  } catch (error) { console.warn('Could not open Reading exercise',error); if (state.view === 'login' && state.user) await openDashboard(); showToast(error.message || '未能載入練習，請稍後再試。'); }
  finally { state.opening = false; }
}
async function openThemeDirectory(kind) {
  if(!await prepareForReadingNavigation())return;
  state.system=kind;showView('themes');
  const url=new URL(location.href);url.search='?view=themes&system='+kind;url.hash='';history.replaceState(null,'',url);
  const root=$('[data-reading-theme-finder]');root.innerHTML='正在載入主題目錄…';
  try {
    const [module,response]=await Promise.all([import('./theme-finder.mjs?v=20261028-grouped'),fetch(kind+'-reading-themes.json?v=20261028')]);
    if(!response.ok)throw Error('load');const data=await response.json();
    if(state.view!=='themes'||state.system!==kind)return;
    module.mountThemeFinder(root,{data,onOpen:r=>kind==='dse'?openDseExercise(r.id):openExercise(r.id)});
  } catch {root.innerHTML='<p>主題目錄未能載入，請返回目錄重試。</p>';}
}
$$('[data-open-reading-themes]').forEach(b=>b.addEventListener('click',()=>openThemeDirectory(b.dataset.openReadingThemes)));
$('[data-theme-back]').addEventListener('click',()=>state.system==='dse'?openDseDashboard():openDashboard());
async function openInitialView({ afterLogin = false } = {}) {
  const params = new URLSearchParams(location.search); const id = params.get('article');
  if (params.get('view') === 'full-exam') {
    const active = await fullExamRpc('active');
    if (active?.status === 'active') { state.fullExam = active; await openFullExamSection(Math.max(0,active.articles.findIndex((part) => part.id === id)),false); }
    else await openReadingHome();
  }
  else if (id?.startsWith('dse-')) await openDseExercise(id);
  else if (state.catalogue.some((item) => item.id === id)) await openExercise(id);
  else if (params.get('view') === 'question-types') { if (await prepareForReadingNavigation()) openQuestionTypeDirectory(params.get('type') || '', params.get('q') || '', false); }
  else if (params.get('view') === 'themes') await openThemeDirectory(params.get('system')==='dse'?'dse':'ielts');
  else if (params.get('view') === 'dse') await openDseDashboard();
  else if (!afterLogin && [1, 2, 3].includes(Number(params.get('passage')))) await openDashboard();
  else await openReadingHome();
}

el.loginForm.addEventListener("submit", handleLogin); el.logout.addEventListener("click", logout); el.home.addEventListener("click", openReadingHome); $('[data-back-dashboard]').addEventListener("click", () => state.system === 'dse' ? openDseDashboard() : openDashboard()); $('[data-refresh-dashboard]').addEventListener("click", loadDashboard);
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseDseActivity(); else resumeDseActivity(); });
$('[data-word-remove-cancel]').addEventListener('click', () => finishWordRemoval(false));
$('[data-word-remove-confirm]').addEventListener('click', () => finishWordRemoval(true));
wordRemoveDialog.addEventListener('cancel', (event) => { event.preventDefault(); finishWordRemoval(false); });
wordRemoveDialog.addEventListener('click', (event) => { if (event.target === wordRemoveDialog) finishWordRemoval(false); });
$('[data-enter-ielts]').addEventListener('click', enterIeltsReading);
$('[data-enter-dse]').addEventListener('click', openDseDashboard);
$('[data-enter-student-submissions]').addEventListener('click', () => void readingSubmissions.open());
$('[data-open-dse-question-finder]')?.addEventListener('click', async () => {
  await openDseDashboard();
  dseFinder.open = true;
  dseFinder.scrollIntoView({block:'start'});
});
$$('[data-back-reading-home]').forEach((button) => button.addEventListener('click', openReadingHome));
$$('[data-dse-sort]').forEach((button) => button.addEventListener('click', () => { state.dseSort = button.dataset.dseSort === 'asc' ? 'asc' : 'desc'; renderDseCatalogue(); }));
const dseFinder = $('[data-dse-question-finder]');
dseFinder.addEventListener('toggle', async () => {
  if (!dseFinder.open) return;
  try { await loadDseQuestionTypes(); renderDseQuestionTypes(); }
  catch (error) { $('[data-dse-question-type-status]').textContent = error.message || '題型索引暫時未能載入。'; }
});
$('[data-dse-question-type-search]').addEventListener('input', renderDseQuestionTypes);
dseFinder.addEventListener('click', event => {
  const type = event.target.closest('[data-dse-question-type]');
  if (type) { state.dseSelectedType = state.dseSelectedType === type.dataset.dseQuestionType ? '' : type.dataset.dseQuestionType; renderDseQuestionTypes(); return; }
  const question = event.target.closest('[data-dse-type-paper][data-dse-type-question]');
  if (!question) return;
  const index = state.dseTypes;
  const paper = index?.papers.find(item => item.id === question.dataset.dseTypePaper);
  const number = Number(question.dataset.dseTypeQuestion);
  if (!paper?.questions.some(item => item.number === number && item.types.includes(state.dseSelectedType))) return;
  const route = new URL(location.href); route.hash = `question-${number}`; history.replaceState({}, '', route);
  void openDseExercise(paper.id);
});
$('[data-password-toggle]').addEventListener("click", (event) => { const input = $('input[name="password"]', el.loginForm); const shown = input.type === "text"; input.type = shown ? "password" : "text"; event.currentTarget.textContent = shown ? "顯示" : "隱藏"; event.currentTarget.setAttribute("aria-pressed", String(!shown)); });
el.progressToggle.addEventListener("click", () => { const open = el.progressToggle.getAttribute("aria-expanded") === "true"; el.progressToggle.setAttribute("aria-expanded", String(!open)); el.progressPanel.hidden = open; el.progressLabel.textContent = open ? "展開 ＋" : "收合 −"; });
$('[data-open-question-types]').addEventListener('click', () => openQuestionTypeDirectory('', '', true));
$('[data-start-mock-exam]').addEventListener('click', () => startFullExam('ielts'));
$('[data-start-dse-full-exam]').addEventListener('click', () => startFullExam('dse'));
$('[data-resume-dse-full-exam]').addEventListener('click', () => startFullExam('dse'));
$('[data-dse-exam-mode]').addEventListener('change', renderDseExamYears);
$('[data-dse-exam-path]').addEventListener('change', renderDseExamYears);
$('[data-toggle-mock-log]').addEventListener('click', (event) => { const root = $('[data-mock-exam-log]'); root.hidden = !root.hidden; event.currentTarget.setAttribute('aria-expanded', String(!root.hidden)); event.currentTarget.textContent = root.hidden ? '查看模擬試記錄' : '收起模擬試記錄'; if (!root.hidden) void renderFullExamHistory('ielts'); });
$('[data-toggle-dse-full-exam-log]').addEventListener('click', (event) => { const root = $('[data-dse-full-exam-log]'); root.hidden = !root.hidden; event.currentTarget.setAttribute('aria-expanded', String(!root.hidden)); event.currentTarget.textContent = root.hidden ? '查看模擬試記錄' : '收起模擬試記錄'; if (!root.hidden) void renderFullExamHistory('dse'); });
$('[data-full-exam-sections]').addEventListener('click', (event) => { const button = event.target.closest('[data-full-exam-section]'); if (button) void openFullExamSection(Number(button.dataset.fullExamSection)); });
$('[data-full-exam-finish]').addEventListener('click', () => void finishFullExam(false));
$('[data-mock-exam-next]').addEventListener('click', (event) => event.currentTarget.dataset.action === 'next' ? advanceMockExam() : openDashboard());
$('[data-correct-answers]').addEventListener('click', beginAnswerCorrection);
$('[data-question-types-back]').addEventListener('click', openDashboard);
el.questionTypeSearch.addEventListener('input', (event) => { state.questionType = ''; state.questionTypeQuery = event.target.value; history.replaceState({}, '', questionTypeUrl()); renderQuestionTypeView(); });
$('[data-clear-question-type-search]').addEventListener('click', () => { state.questionType = ''; state.questionTypeQuery = ''; history.replaceState({}, '', questionTypeUrl()); renderQuestionTypeView(); el.questionTypeSearch.focus(); });
$$('[data-passage-tab]').forEach((button) => button.addEventListener("click", () => selectPassageTab(Number(button.dataset.passageTab))));
document.addEventListener("click", (event) => {
  const ieltsButton=event.target.closest('[data-ielts-lesson]');
  if(ieltsButton)return openIeltsMotion(ieltsButton,Number(ieltsButton.dataset.ieltsLesson));
  const motionButton = event.target.closest('[data-b1-lesson]');
  if (motionButton && !state.fullExam && DEEP_ANALYSIS_ARTICLES.has(ARTICLE_ID)) return openDseDeepAnalysis(Number(motionButton.dataset.b1Lesson), motionButton);
  const deepButton = event.target.closest('[data-deep-analysis]'); if (deepButton) return openDseDeepAnalysis(Number(deepButton.dataset.deepAnalysis), deepButton);
  const dseExerciseButton = event.target.closest('[data-open-dse-exercise]'); if (dseExerciseButton?.dataset.openDseExercise) return openDseExercise(dseExerciseButton.dataset.openDseExercise);
  const displayMode = event.target.closest('[data-dse-display-mode]');
  if (displayMode) {
    if (isFullExamOpen()) scheduleFullExamSave(); else saveDseDraft();
    return setDsePaperMode(displayMode.dataset.dseDisplayMode, true);
  }
  const exerciseButton = event.target.closest('[data-open-exercise]'); if (exerciseButton) return openExercise(exerciseButton.dataset.openExercise || ARTICLE_ID);
  const interactive = event.target.closest('[data-interactive-flashcards]'); if (interactive) return openInteractiveFlashcards(interactive.dataset.interactiveFlashcards);
  const catalogueButton = event.target.closest('[data-catalogue-bookmark]'); if (catalogueButton) { const entry = state.catalogue.find((item) => item.id === catalogueButton.dataset.catalogueBookmark); if (entry) return toggleReadingBookmark(catalogueBookmark(entry)).then(renderCatalogue); }
  const passageButton = event.target.closest('[data-passage-bookmark]'); if (passageButton) return togglePassageBookmark();
  const button = event.target.closest('[data-bookmark-kind]'); if (button) return toggleReadingBookmark(readingBookmarkItem(button.dataset.bookmarkKind, Number(button.dataset.bookmarkNumber || 0), button.dataset.bookmarkSection || ''));
  const openButton = event.target.closest('[data-open-reading-bookmark]'); if (openButton) return openReadingBookmark(openButton.dataset.openReadingBookmark);
  const removeButton = event.target.closest('[data-remove-reading-bookmark]'); if (removeButton) {
    const item = state.bookmarkItems.get(removeButton.dataset.removeReadingBookmark);
    if (!item) return;
    if (bookmarkTarget(item.key)?.kind !== 'word') return toggleReadingBookmark(item, true);
    const label = String(item.title || '').replace(/^\[閱讀重點\]\s*/, '').trim();
    return confirmWordRemoval(label).then((confirmed) => { if (confirmed) return toggleReadingBookmark(item, true); });
  }
});
$('[data-catalogue-search]').addEventListener('input', () => { state.cataloguePage = 0; renderCatalogue(); });
$('[data-catalogue-previous]').addEventListener('click', () => { state.cataloguePage--; renderCatalogue(); });
$('[data-catalogue-next]').addEventListener('click', () => { state.cataloguePage++; renderCatalogue(); });
$('[data-bookmark-library-toggle]').addEventListener('click', () => setBookmarkLibraryOpen($('[data-bookmark-library]').hidden));
$('[data-bookmark-filter]').addEventListener('change', renderBookmarkLibrary);
$('[data-refresh-bookmarks]').addEventListener('click', async (event) => { const button = event.currentTarget; button.disabled = true; try { await loadBookmarks(); } finally { button.disabled = false; } });
$('[data-answer-progress-toggle]').addEventListener('click', () => setAnswerProgressVisible($('[data-answer-progress-content]').hidden, true));
el.translationButton.addEventListener("click", () => { const open = el.translationButton.getAttribute("aria-expanded") === "true"; el.translationButton.setAttribute("aria-expanded", String(!open)); el.translationPanel.hidden = open; });
function updateTranslations() { const all = el.translationAll.checked; $$('[data-translation-paragraph]').forEach((checkbox) => { if (all) checkbox.checked = true; checkbox.disabled = all; }); $$('[data-translation-copy]').forEach((copy) => { const selected = $(`[data-translation-paragraph="${copy.dataset.translationCopy}"]`)?.checked; copy.hidden = !(all || selected); }); $$('[data-translation-heading]').forEach((copy) => { copy.hidden = !(all || $$('[data-translation-paragraph]').some((checkbox) => checkbox.checked)); }); }
el.translationAll.addEventListener("change", updateTranslations); $('[data-translation-options]').addEventListener('change', updateTranslations);
$('[data-hide-translations]').addEventListener("click", () => { el.translationAll.checked = false; $$('[data-translation-paragraph]').forEach((checkbox) => { checkbox.checked = false; checkbox.disabled = false; }); updateTranslations(); showToast("已隱藏所有文章翻譯。"); });
$('[data-question-translations]').addEventListener('change', updateQuestionTranslations);
el.passage.addEventListener("click", (event) => { const paragraphAudio = event.target.closest('[data-play-paragraph]'); if (paragraphAudio) return playParagraph(Number(paragraphAudio.dataset.playParagraph)); const button = event.target.closest('[data-skimming]'); if (button) return openSkimming(Number(button.dataset.skimming)); const word = event.target.closest('[data-word-key]'); if (word) toggleWordBookmark(word); });
el.questions.addEventListener("click", (event) => {
  const paragraphAudio = event.target.closest('[data-play-paragraph]'); if (paragraphAudio) return playParagraph(Number(paragraphAudio.dataset.playParagraph));
  const word = event.target.closest('[data-word-key]'); if (word) return toggleWordBookmark(word);
  const choice = event.target.closest('[data-scan-choice]'); if (choice) { const [q, p] = choice.dataset.scanChoice.split(":").map(Number); assignScan(q, p); return; }
  const scan = event.target.closest('[data-scan-question]'); if (scan) { const chooser = $(`[data-scan-chooser="${scan.dataset.scanQuestion}"]`); chooser.hidden = !chooser.hidden; return; }
  const scanning = event.target.closest('[data-scanning-tip]'); if (scanning) return openAnalysis(Number(scanning.dataset.scanningTip), 'scanning');
  const reveal = event.target.closest('[data-reveal]'); if (reveal) return openAnalysis(Number(reveal.dataset.reveal));
  const row = event.target.closest('.choice-list label'); if (row) { const radio = $('input[type="radio"]', row); if (radio && !radio.disabled && !radio.checked) { radio.checked = true; radio.dispatchEvent(new Event("change", { bubbles: true })); } }
});
function handleAnswerInput(event) {
  if (!event.target.matches('[data-answer-part]')) return;
  const match = event.target.name?.match(/^q(\d+)/);
  if (event.target.type === 'checkbox' && event.target.checked) {
    const question = state.data.questions.find((item) => item.number === Number(match?.[1]));
    const control = question?.parts?.find((part) => `q${question.number}_${part.key}` === event.target.name) || question;
    const slots = control?.slots || 1;
    if (control?.selectionLimit !== false && $$(`input[name="${event.target.name}"]:checked`, el.questionForm).length > slots) {
      event.target.checked = false;
      showToast(`本題最多選擇 ${slots} 項。`);
    }
  }
  if (match) recordAnswerTime(Number(match[1]), event.target.value);
  if (isFullExamOpen()) scheduleFullExamSave();
  else if (state.system === 'dse') saveDseDraft();
  updateAnswerProgress();
}
el.questionForm.addEventListener("input", handleAnswerInput);
el.questionForm.addEventListener("change", handleAnswerInput);
el.questionForm.addEventListener("submit", (event) => { event.preventDefault(); if (isFullExamOpen()) { void finishFullExam(false); return; } if (state.system === 'dse') { saveDseDraft(); void saveDseAttempt('submit'); return; } submitAnswers(false, false); }); $('[data-submit-partial]').addEventListener("click", () => submitAnswers(true, false)); $('[data-dse-submit]').addEventListener('click', () => { saveDseDraft(); clearTimeout(state.dseSaveTimer); if (!Object.keys(state.answers).length) return showToast('請先作答至少一題。'); void saveDseAttempt('submit'); }); $('[data-dse-new-attempt]').addEventListener('click', () => void startNewDseAttempt()); $('[data-analysis-bookmark]').addEventListener("click", toggleAnalysisBookmark); $('[data-skimming-bookmark]').addEventListener("click", toggleSkimmingBookmark);
el.timerToggle.addEventListener("click", () => state.timerRunning ? pauseTimer() : startTimer());
el.timerMode.addEventListener("change", () => { state.timerMode = el.timerMode.value; const countdown = state.timerMode === "countdown"; el.countdownLabel.hidden = !countdown; el.forceLabel.hidden = !countdown || state.system === 'dse'; el.timerModeLabel.textContent = countdown ? "倒數計時（選用）" : "計時（選用）"; updateTimer(); });
el.countdownMinutes.addEventListener("change", () => { state.countdownMinutes = Math.max(1, Math.min(180, Number(el.countdownMinutes.value) || 20)); el.countdownMinutes.value = String(state.countdownMinutes); updateTimer(); }); el.forceSubmit.addEventListener("change", () => { state.forceSubmit = el.forceSubmit.checked; });
el.audioToggle.addEventListener("click", () => { state.audioStopAt = null; if (el.audio.ended) el.audio.currentTime = 0; return el.audio.paused ? el.audio.play().catch(() => showToast("瀏覽器未能開始播放，請再按一次。")) : el.audio.pause(); }); el.audioBack.addEventListener("click", () => { state.audioStopAt = null; el.audio.currentTime = Math.max(0, el.audio.currentTime - 5); }); el.audioSeek.addEventListener("input", () => { state.audioStopAt = null; el.audio.currentTime = Number(el.audioSeek.value); }); el.audioRate.addEventListener("change", () => { el.audio.playbackRate = Number(el.audioRate.value); });
$$('[data-close-popover]').forEach((button) => button.addEventListener("click", () => closePopover(button.closest('[role="dialog"]'))));
document.addEventListener("pointerdown", (event) => { [el.skimmingDialog, el.analysisDialog].forEach((popover) => { if (!popover.hidden && !popover.contains(event.target) && !event.target.closest('[data-skimming],[data-reveal],[data-scanning-tip]')) closePopover(popover); }); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closePopovers(); });
function saveWhenLeavingPage() {
  if (isFullExamOpen()) { void saveFullExam(); return; }
  pauseTimer();
  if (state.system === 'dse' && state.view === 'exercise') {
    pauseDseActivity();
    if (!state.dseSubmitted) void saveDseAttempt('save', true);
  } else void saveAttempt(false, false, true);
}
document.addEventListener("visibilitychange", () => { if (document.hidden) saveWhenLeavingPage(); });
window.addEventListener("pagehide", saveWhenLeavingPage);
window.addEventListener('popstate', () => { if (state.user && state.token) void openInitialView(); });

(async function init() {
  initializeReadingWordBrush();
  setupInteractiveFlashcardsPanel();
  let progressVisible = true; try { progressVisible = localStorage.getItem('edmund-reading-progress-hidden') !== 'true'; } catch {}
  setAnswerProgressVisible(progressVisible);
  if (typeof ResizeObserver !== 'undefined') { const observer = new ResizeObserver(updateFloatingOffsets); ['.edmund-system-header', '[data-answer-progress-dock]', '.study-toolbar'].forEach((selector) => observer.observe($(selector))); }
  window.addEventListener('resize', updateFloatingOffsets);
  setConnection("正在連接", "checking");
  try { await ensureSession(); setConnection("已連線", "online"); if (await restoreSession()) { await Promise.all([loadCatalogue(), loadBookmarks()]); await openInitialView(); } else showView("login"); }
  catch (error) { console.warn(error); setConnection("連線失敗", "error"); setStatus("登入服務暫時未能連線，請稍後再試。", "error"); }
})();
