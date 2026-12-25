import { restoreOriginalAnswers, saveOriginalAnswers } from './dse-listening-original-paper.mjs?v=20260917-dse-all-years1';
import { render2016DigitalPaper } from './dse-listening-2016-paper-layout.mjs?v=20260917-dse-all-years1';
import { createHorseyTrophies } from './horsey-trophies.mjs?v=20260915-phoebe2';
import { createListeningTrophyProgress } from './listening-trophy-progress.mjs?v=20260915-companions1';
import { mountFloatingWindow } from './floating-window.mjs?v=20260911';
import { mountListeningTypes } from './listening-question-types.mjs?v=20261104-dse1';
import { mountDseListeningTypes } from './dse-listening-question-types.mjs?v=20261104-dse1';
import { createListeningStudy } from './listening-study.js?v=20260904-guide1-boost1';
import { safeBookmarkHref } from './listening-study-core.mjs?v=20260904-guide1';
import { createDseStudy, getDseGuide, hasDseGuide, loadDseGuide, dseGuideFailed, dseAnswerReplayStart } from './dse-listening-study.mjs?v=20260917-dse-all-years1';
import { loadPractice } from './listening-practice-loader.mjs?v=20260827-import1';
import { answerTokens, nativeBlock, questionNumbers, handleNativeInput, handleMazeClick } from './dse-listening-question-ui.mjs?v=20260904-nativequestions1';
import { mountListeningSearch } from './listening-search.mjs?v=20260904-archiveguides1';
import { upgradeDseImages } from './dse-listening-images.mjs?v=20260904-reconstruct3';

import { createListeningBoost } from './listening-volume-boost.mjs?v=lessons1';

const boost = createListeningBoost(showToast, selectedAudio);
const SUPABASE_CONFIG = window.EDMUND_SUPABASE || {};
const CATALOGUE = window.EDMUND_LISTENING_CATALOG || { practices: [] };
const registeredPractices = new Set(CATALOGUE.practices.map(item => item.practice));
const SESSION_KEY = "edmund-listening-session-v1";
const AUDIO_CATALOGUE_URL = "https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/public-audio-relay/v1/listening/catalog";
const SPEEDS = Object.freeze([0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]);
const TEXT_SCALES = Object.freeze(Array.from({length:20},(_,i)=>(i+1)*.25));
const DSE_CONTENT = new Map([
  [2012, window.EDMUND_DSE_LISTENING_2012 || null],
  [2013, window.EDMUND_DSE_LISTENING_2013 || null],
  [2014, window.EDMUND_DSE_LISTENING_2014 || null],
  [2015, window.EDMUND_DSE_LISTENING_2015 || null],
  [2016, window.EDMUND_DSE_LISTENING_2016 || null],
  [2017, window.EDMUND_DSE_LISTENING_2017 || null],
  [2018, window.EDMUND_DSE_LISTENING_2018 || null],
  [2019, window.EDMUND_DSE_LISTENING_2019 || null],
  [2020, window.EDMUND_DSE_LISTENING_2020 || null],
  [2021, window.EDMUND_DSE_LISTENING_2021 || null],
  [2022, window.EDMUND_DSE_LISTENING_2022 || null],
  [2023, window.EDMUND_DSE_LISTENING_2023 || null],
  [2024, window.EDMUND_DSE_LISTENING_2024 || null],
  [2025, window.EDMUND_DSE_LISTENING_2025 || null],
  [2026, window.EDMUND_DSE_LISTENING_2026 || null]
].filter(([, content]) => Boolean(content)));

const state = {
  supabase: null,
  user: null,
  token: "",
  view: "login",
  practice: 0,
  content: null,
  answers: new Map(),
  requestedPart: 0,
  sort: restorePreference("edmund-listening-sort", "asc") === "desc" ? "desc" : "asc",
  speed: normalizeSpeed(restorePreference("edmund-listening-speed", "1")),
  tracks: new Map(),
  dseTracks: new Map(),
  cataloguePromise: null,
  toastTimer: 0,
  practicePart: 1,
  listeningBookmarks: new Set(),
  visibleAnswerParts: new Set(),
  visibleAnswerQuestions: new Set(),
  syncHighlights: true,
  textScale: normalizeTextScale(restorePreference("edmund-listening-text-scale", "1")),
  dseSort: restorePreference("edmund-listening-dse-sort", "desc") === "asc" ? "asc" : "desc",
  dseYear: 0,
  dseTask: 1,
  dseFocusQuestion: 0,
  dseLayout: "digital",
  dse2016Page: 3,
  dseZoom: 1,
  dseTranslations: restorePreference("edmund-listening-dse-translations", restorePreference("edmund-listening-2016-translations", "show")) !== "hide",
  dseAnswers: new Map()
};

let analysisHideTimer = 0;
let ieltsMap = null;
let ieltsMapLoad = null;

const elements = {
  views: [...document.querySelectorAll("[data-view]")],
  connection: document.querySelector("[data-connection]"),
  user: document.querySelector("[data-user]"),
  logout: document.querySelector("[data-logout]"),
  loginForm: document.querySelector("[data-login-form]"),
  loginStatus: document.querySelector("[data-login-status]"),
  loginButton: document.querySelector("[data-login-button]"),
  sort: document.querySelector("[data-sort]"),
  practiceGrid: document.querySelector("[data-practice-grid]"),
  practiceTitle: document.querySelector("[data-practice-title]"),
  catalogueStatus: document.querySelector("[data-catalogue-status]"),
  trackGrid: document.querySelector("[data-track-grid]"),
  welcome: document.querySelector("[data-welcome]"),
  toast: document.querySelector("[data-toast]"),
  workspace: document.querySelector("[data-practice-workspace]"),
  dseSort: document.querySelector("[data-dse-sort]"),
  dseYearGrid: document.querySelector("[data-dse-year-grid]"),
  dseWorkspace: document.querySelector("[data-dse-workspace]")
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function restorePreference(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, String(value)); } catch { /* Preferences are optional. */ }
}

function normalizeSpeed(value) {
  const number = Number(value);
  return SPEEDS.includes(number) ? number : 1;
}

function normalizeTextScale(value) {
  const number = Number(value);
  return TEXT_SCALES.includes(number) ? number : 1;
}

function normaliseAnswer(value) {
  return String(value ?? "").normalize("NFKC").trim().replace(/[.?!]+$/g, "").replace(/\s+/g, " ").toLocaleLowerCase("en");
}

function wordButtons(text, sourceKey, context) {
  let index = 0;
  // Keep Practice 1's historical word indexes so existing bookmarks still work.
  // New imports tokenize before HTML escaping: apostrophes and ampersands must
  // never become extra words or broken HTML entities.
  const renderWord = (word) => {
    index += 1;
    const source = `${sourceKey}:${index}`;
    const active = state.listeningBookmarks.has(`practice${state.practice}:${source}:${normaliseAnswer(word)}`);
    return `<button class="bookmark-word" type="button" data-bookmark-word="${escapeHtml(word)}" data-bookmark-source="${escapeHtml(source)}" data-bookmark-context="${escapeHtml(context)}" data-bookmarked="${active}" title="收藏 ${escapeHtml(word)}">${escapeHtml(word)}</button>`;
  };
  if (state.practice === 1) return escapeHtml(text).replace(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g, renderWord);
  return String(text ?? '').split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g)
    .map((fragment, i) => i % 2 ? renderWord(fragment) : escapeHtml(fragment)).join('');
}

function bookmarkHref(part, anchor = "") {
  return `listening-system.html?section=ielts&practice=${state.practice}&part=${part}${anchor ? `#${anchor}` : ""}`;
}

async function setListeningBookmark(button) {
  if (!state.token) return showToast("請先登入才可收藏內容。");
  const ownerToken = state.token;
  const word = String(button.dataset.bookmarkWord || "");
  const source = String(button.dataset.bookmarkSource || "");
  const context = String(button.dataset.bookmarkContext || "");
  const itemKey = String(button.dataset.bookmarkItem || `practice${state.practice}:${source}:${normaliseAnswer(word)}`).slice(0, 180);
  const title = String(button.dataset.bookmarkTitle || word).slice(0, 300);
  const detail = String(button.dataset.bookmarkDetail || `IELTS Listening Practice ${state.practice} · ${context}`).slice(0, 3000);
  const part = Number(button.dataset.bookmarkPart) || state.practicePart;
  const anchor = String(button.dataset.bookmarkAnchor || "");
  const href = button.dataset.bookmarkHref ? safeBookmarkHref(button.dataset.bookmarkHref) : bookmarkHref(part, anchor);
  const bookmarked = !state.listeningBookmarks.has(itemKey);
  button.disabled = true;
  try {
    await rpc("learning_portal_set_bookmark", {
      p_token: state.token, p_system_key: "listening", p_item_key: itemKey,
      p_title: title, p_detail: detail,
      p_href: href, p_bookmarked: bookmarked
    });
    if (state.token !== ownerToken) return;
    if (bookmarked) state.listeningBookmarks.add(itemKey); else state.listeningBookmarks.delete(itemKey);
    study.updateLocalBookmark({ item_key: itemKey, title, detail, href }, bookmarked);
    if (source) document.querySelectorAll(`[data-bookmark-source="${CSS.escape(source)}"]`).forEach((item) => item.dataset.bookmarked = String(bookmarked));
    document.querySelectorAll(`[data-bookmark-item="${CSS.escape(itemKey)}"]`).forEach((item) => item.dataset.bookmarked = String(bookmarked));
    document.querySelectorAll(`[data-analysis-dialog-bookmark][data-bookmark-item="${CSS.escape(itemKey)}"]`).forEach((item) => { item.textContent = bookmarked ? "★ 已收藏解析" : "☆ 收藏解析"; });
    showToast(bookmarked ? `已收藏「${title}」` : `已移除「${title}」書簽`);
  } catch (error) {
    console.warn("Listening bookmark save failed", error);
    showToast("書簽暫時未能儲存。");
  } finally { button.disabled = false; }
}

async function loadListeningBookmarks() {
  if (!state.token) return;
  try {
    await study.loadBookmarks();
  } catch (error) { console.warn("Listening bookmarks load failed", error); }
}

function setConnection(label, status) {
  elements.connection.textContent = label;
  elements.connection.dataset.state = status;
}

function setLoginStatus(message = "", status = "") {
  elements.loginStatus.textContent = message;
  elements.loginStatus.dataset.state = status;
}

function setCatalogueStatus(message, status = "") {
  elements.catalogueStatus.textContent = message;
  elements.catalogueStatus.dataset.state = status;
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  state.toastTimer = window.setTimeout(() => { elements.toast.hidden = true; }, 3500);
}

function showView(name, { scroll = true } = {}) {
  if (state.view !== name) boost.reset();
  state.view = name;
  ieltsMap?.setActive(name === 'ielts');
  elements.views.forEach((view) => { view.hidden = view.dataset.view !== name; });
  const adminView = name === 'admin' && Boolean(state.listeningAdminName);
  const signedIn = adminView || Boolean(state.user && state.token);
  elements.user.hidden = !signedIn;
  elements.logout.hidden = !signedIn;
  document.querySelectorAll("[data-home]").forEach((button) => { button.hidden = adminView || !signedIn || name === "dashboard"; });
  if (signedIn) elements.user.textContent = adminView ? `${state.listeningAdminName} · 管理員` : `${state.user.name} · 學生`;
  if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

function initialiseSupabase() {
  if (state.supabase) return state.supabase;
  if (!window.supabase?.createClient || !SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) {
    throw new Error("登入服務暫時未能載入，請重新整理頁面。");
  }
  let storage;
  try { storage = window.sessionStorage; } catch { storage = undefined; }
  state.supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
    auth: { persistSession: Boolean(storage), ...(storage ? { storage } : {}), autoRefreshToken: true, detectSessionInUrl: false }
  });
  return state.supabase;
}

async function ensureSupabaseSession() {
  const client = initialiseSupabase();
  const current = await client.auth.getSession();
  if (current.error) throw current.error;
  if (current.data?.session?.user?.id) return client;
  const signIn = await client.auth.signInAnonymously();
  if (signIn.error) throw signIn.error;
  if (!signIn.data?.session?.user?.id) throw new Error("未能建立安全登入連線。");
  return client;
}

async function rpc(name, args) {
  const client = await ensureSupabaseSession();
  const { data, error } = await client.rpc(name, args);
  if (error) throw error;
  return data;
}

function saveSession() {
  try {
    if (!state.user || !state.token) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...state.user, token: state.token, role: "student" }));
  } catch { /* The server session remains authoritative. */ }
}

function readSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
}

function clearSession() {
  listeningTrophyProgress.reset();
  ieltsMap?.reset();
  state.answers.clear();
  state.dseAnswers.clear();
  state.dseYear = 0;
  document.querySelector(".original-paper-dialog")?.close();
  state.user = null;
  state.token = "";
  try { sessionStorage.removeItem(SESSION_KEY); } catch { /* Ignore unavailable storage. */ }
}

async function validateToken(token) {
  const rows = await rpc("flashcard_student_session_profile", { p_token: token });
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row?.id || !row?.name || !row?.session_token) return false;
  state.token = String(row.session_token);
  state.user = { id: String(row.id), name: String(row.name), role: "student" };
  saveSession();
  listeningTrophyProgress.restore().catch(()=>console.warn("IELTS progress is saved on this device; cloud sync will retry after checking answers."));
  window.EdmundSystemNav?.rememberStudentSession({ token: state.token, id: state.user.id, name: state.user.name, role: "student" });
  return true;
}

async function login(username, password) {
  const rows = await rpc("flashcard_student_login", { p_name: username, p_password: password });
  const row = Array.isArray(rows) ? rows[0] : null;
  return row?.session_token ? validateToken(String(row.session_token)) : false;
}

async function handleLogin(event) {
  event.preventDefault();
  const form = new FormData(elements.loginForm);
  const username = String(form.get("username") || "").trim();
  const password = String(form.get("password") || "");
  if (!username || !password) return setLoginStatus("請輸入用戶名稱及密碼。", "error");
  elements.loginButton.disabled = true;
  setLoginStatus("正在核對帳戶…");
  try {
    if (!await login(username, password)) throw new Error("用戶名稱或密碼不正確。");
    elements.loginForm.reset();
    setLoginStatus();
    setConnection("已安全連接", "online");
    await loadListeningBookmarks();
    openRequestedRoute();
    showToast(`您好，${state.user.name}！`);
  } catch (error) {
    console.warn("Listening login failed", error);
    setLoginStatus(error?.message || "登入失敗，請稍後再試。", "error");
    setConnection("連線失敗", "error");
  } finally {
    elements.loginButton.disabled = false;
  }
}

async function restoreSession() {
  const universal = window.EdmundSystemNav?.getStudentSession?.();
  const local = readSession();
  const candidate = universal?.role === "student" ? universal : local?.role === "student" ? local : null;
  if (!candidate?.token) return false;
  try { return await validateToken(String(candidate.token)); }
  catch (error) {
    console.warn("Listening session restore failed", error);
    clearSession();
    return false;
  }
}

async function logout() {
  if (!await study.logout()) return;
  pauseAllAudio();
  const floating = document.querySelector("[data-floating-audio]");
  if (floating) floating.hidden = true;
  window.EdmundSystemNav?.forgetStudentSession();
  clearSession();
  try { await state.supabase?.auth.signOut(); } catch { /* Best effort for anonymous Auth. */ }
  setConnection("已連線", "online");
  showView("login");
}

function routeParams() {
  const params = new URLSearchParams(location.search);
  const section = params.get("section") === "dse" ? "dse" : params.get("section") === "ielts" ? "ielts" : "";
  const practice = Number(params.get("practice"));
  const part = Number(params.get("part"));
  const year = Number(params.get("year"));
  const task = Number(params.get("task"));
  const question = Number(params.get("question"));
  return {
    section,
    practice: registeredPractices.has(practice) ? practice : 0,
    part: Number.isInteger(part) && part >= 1 && part <= 4 ? part : 0,
    year: Number.isInteger(year) && year >= 2012 && year <= 2026 ? year : 0,
    task: Number.isInteger(task) && task >= 1 && task <= 4 ? task : 0,
    question: Number.isInteger(question) && question >= 1 && question <= 80 ? question : 0
  };
}

function updateRoute(section = "", practice = 0, part = 0, year = 0, task = 0, question = 0) {
  const url = new URL(location.href);
  url.search = "";
  if (section) url.searchParams.set("section", section);
  if (practice) url.searchParams.set("practice", String(practice));
  if (part) url.searchParams.set("part", String(part));
  if (year) url.searchParams.set("year", String(year));
  if (task) url.searchParams.set("task", String(task));
  if (section === "dse" && question) url.searchParams.set("question", String(question));
  history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

function openRequestedRoute() {
  const requested = routeParams();
  elements.welcome.textContent = `您好，${state.user.name}！請選擇聆聽練習。`;
  if (new URL(location.href).searchParams.get('section') === 'bookmarks') return study.openBookmarks();
  if (requested.section === "dse") return openSection("dse", { update: false, year: requested.year, task: requested.task, question: requested.question });
  if (requested.section === "ielts" && requested.practice) return openPractice(requested.practice, requested.part, { update: false });
  if (requested.section === "ielts") return openSection("ielts", { update: false });
  openDashboard();
}

function openDashboard() {
  pauseAllAudio();
  const floating = document.querySelector("[data-floating-audio]");
  if (floating) floating.hidden = true;
  updateRoute();
  showView("dashboard");
}

function openSection(section, options = {}) {
  pauseAllAudio();
  const floating = document.querySelector("[data-floating-audio]");
  if (floating) floating.hidden = true;
  if (options.update !== false) updateRoute(section);
  if (section === "ielts") {
    renderPracticeGrid();
    showView("ielts");
    syncIeltsMap();
  } else {
    const requestedYear = Number(options.year);
    if (!DSE_CONTENT.has(requestedYear)) {
      boost.reset();
      state.dseYear = 0;
      elements.dseYearGrid.hidden = false;
      elements.dseWorkspace.hidden = true;
      boost.release(elements.dseWorkspace);
      elements.dseWorkspace.replaceChildren();
    }
    renderDseYearGrid();
    showView("dse");
    if (DSE_CONTENT.has(requestedYear)) openDseYear(requestedYear, Number(options.task) || 1, { update: false, question: options.question });
    void loadAudioCatalogue().then(() => {
      renderDseYearGrid();
      if (DSE_CONTENT.has(state.dseYear)) renderDseTask(state.dseTask);
    }).catch((error) => console.warn("DSE listening catalogue failed", error));
  }
}

function renderPracticeGrid() {
  elements.sort.value = state.sort;
  const numbers = [...registeredPractices];
  elements.sort.options[0].textContent = `Practice ${Math.min(...numbers)} → ${Math.max(...numbers)}`;
  elements.sort.options[1].textContent = `Practice ${Math.max(...numbers)} → ${Math.min(...numbers)}`;
  const practices = [...CATALOGUE.practices].sort((left, right) => state.sort === "desc" ? right.practice - left.practice : left.practice - right.practice);
  elements.practiceGrid.innerHTML = practices.map((item) => `
    <button class="practice-card" type="button" data-open-practice="${item.practice}">
      <span>${String(item.practice).padStart(2, "0")}</span>
      <strong>Practice ${item.practice}</strong>
      <small>Part 1 · Part 2 · Part 3 · Part 4</small>
    </button>`).join("");
}

let horseyTrophies = null;
const listeningTrophyProgress = createListeningTrophyProgress({rpc,getOwner:()=>state.user?.id,getToken:()=>state.token,onChange:()=>{syncHorseyTrophies();ieltsMap?.update(String(state.user?.id || ''));}});
function trophyLessons() {
  return [...CATALOGUE.practices].sort((a,b)=>a.practice-b.practice).map(p=>({id:p.id,order:p.practice,titleEn:'IELTS Listening Practice '+p.practice,questions:Array.from({length:40},(_,i)=>({id:String(i+1)}))}));
}
function syncHorseyTrophies() {
  const root = document.querySelector('[data-ielts-map]');
  if(!root) return;
  horseyTrophies ||= createHorseyTrophies({systemKey:'ielts-listening',root,getLessons:trophyLessons,getOwner:()=>state.user?.id,answersFor:listeningTrophyProgress.answersFor,openLesson:id=>{const p=CATALOGUE.practices.find(p=>p.id===id);if(p)openPractice(p.practice);}});
  horseyTrophies.sync();
}
function syncIeltsMap() {
  syncHorseyTrophies();
  const root = document.querySelector('[data-ielts-map]');
  const toggle = document.querySelector('[data-ielts-map-toggle]');
  if (!root || !toggle || !state.user || !CATALOGUE.practices.length) return;
  if (ieltsMap) {
    ieltsMap.update(String(state.user.id));
    ieltsMap.setActive(state.view === 'ielts');
    return;
  }
  // Keep the real practice list usable until all decorative artwork is ready.
  if (!ieltsMapLoad) ieltsMapLoad = import('./ielts-puzzle-map.mjs?v=20261017-r2-cors2')
    .then(async ({ mountIeltsMap }) => {
      if (!state.user) return;
      const map = await mountIeltsMap({ root, toggle, grid: elements.practiceGrid,
        practices: CATALOGUE.practices,
        getCompleted:id=>Object.keys(listeningTrophyProgress.answersFor(id)).length,
        openPractice: practice => openPractice(practice) });
      if (!state.user) { map.destroy(); return; }
      ieltsMap = map;
      toggle.hidden = false;
      syncIeltsMap();
    }).catch(error => {
      console.warn('IELTS map artwork unavailable', error);
      root.hidden = true;
      toggle.hidden = true;
      elements.practiceGrid.hidden = false;
    }).finally(() => { ieltsMapLoad = null; });
}

function renderDseYearGrid() {
  if (!elements.dseYearGrid) return;
  elements.dseSort.value = state.dseSort;
  const years = [...(CATALOGUE.dseYears || [])].sort((left, right) => state.dseSort === "asc" ? left.year - right.year : right.year - left.year);
  elements.dseYearGrid.innerHTML = years.map((item) => {
    const content = DSE_CONTENT.get(item.year);
    const available = Boolean(content);
    const uploaded = [1, 2, 3, 4].filter((task) => state.dseTracks.has(`${item.year}:part-a:${task}`)).length;
    return `<button class="dse-year-card${available ? " is-available" : ""}" type="button" data-open-dse-year="${item.year}" aria-label="${item.year} DSE Paper 3 Part A">
      <span>${item.year}</span><strong>Paper 3 Part A</strong>
      <small>${available ? `4 個 Tasks · ${content.questionCount} 題${uploaded ? ` · ${uploaded}/4 段錄音` : ""}${hasDseGuide(item.year) ? " · 答案、解析及雙語錄音稿" : ""}` : "教材尚未加入"}</small>
      <em>${available ? "開始練習 →" : "COMING SOON"}</em>
    </button>`;
  }).join("");
}

function dseAnswerInput(number) {
  const value = state.dseAnswers.get(Number(number)) || "";
  return `<label class="dse-answer-gap"><b>${number}</b><input data-dse-answer-q="${number}" value="${escapeHtml(value)}" autocomplete="off" spellcheck="false" aria-label="第 ${number} 題答案"></label>`;
}

function replaceDseTokens(html) {
  return answerTokens(html, state.dseAnswers);
}

function renderDseBlock(block) {
  return upgradeDseImages(renderDseOriginalBlock(block));
}

function renderDseOriginalBlock(block) {
  const native = nativeBlock(block, state.dseAnswers);
  if (native !== null) return native;
  if (block.type === "template") return `<div class="dse-question-block">${replaceDseTokens(block.html)}</div>`;
  if (block.type === "heading") return `<h3 class="dse-question-heading">${escapeHtml(block.text)}</h3>`;
  if (block.type === "image") return `<figure class="dse-question-image"><a class="dse-figure-link" href="${escapeHtml(block.src)}" target="_blank" rel="noopener" aria-label="${escapeHtml(block.alt)} — 放大原圖（新分頁）"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" loading="lazy" decoding="async"></a>${block.caption?`<figcaption>${escapeHtml(block.caption)}</figcaption>`:''}</figure>`;
  if (block.type === "multiple-choice") {
    const saved = state.dseAnswers.get(Number(block.number)) || "";
    return `<article class="dse-multiple-choice"><div class="dse-question-number">${block.number}</div><div><p>${escapeHtml(block.prompt)}</p><div class="listening-options">${block.options.map((option, index) => {
      const key = String.fromCharCode(65 + index);
      return `<label><input type="radio" name="dse-q${block.number}" data-dse-answer-q="${block.number}" value="${key}"${saved === key ? " checked" : ""}><strong>${key}</strong><span>${escapeHtml(option)}</span></label>`;
    }).join("")}</div></div></article>`;
  }
  if (block.type === "multiple-select") {
    const saved = new Set(String(state.dseAnswers.get(Number(block.number)) || "").split(",").filter(Boolean));
    return `<article class="dse-multiple-choice"><div class="dse-question-number">${block.number}</div><div><p>${escapeHtml(block.prompt)}</p><div class="listening-options">${block.options.map((option, index) => {
      const key = String.fromCharCode(65 + index);
      return `<label><input type="checkbox" name="dse-q${block.number}" data-dse-answer-q="${block.number}" data-dse-choice-limit="${block.limit || ''}" value="${key}"${saved.has(key) ? " checked" : ""}><strong>${key}</strong><span>${escapeHtml(option)}</span></label>`;
    }).join("")}</div></div></article>`;
  }
  if (block.type === "event-table") return `<div class="listening-table-wrap"><table class="dse-event-table"><thead><tr><th>Event</th><th>Human version</th><th>Marble version</th></tr></thead><tbody>${block.rows.map((row) => `<tr><th>${escapeHtml(row.event)}</th><td><img src="${escapeHtml(row.image)}" alt="${escapeHtml(row.alt)}" loading="lazy"></td><td>${replaceDseTokens(row.copy)}</td></tr>`).join("")}</tbody></table></div>`;
  if (block.type === "concern-table") return `<div class="listening-table-wrap"><table class="dse-concern-table"><thead><tr><th>Concern</th><th>Consequence</th></tr></thead><tbody>${block.rows.map((row) => `<tr><td>${replaceDseTokens(row.concern)}</td><td>${replaceDseTokens(row.consequence)}</td></tr>`).join("")}</tbody></table></div>`;
  return "";
}

function dseTaskQuestionNumbers(task) {
  return questionNumbers(task);
}

function dseAllQuestionNumbers() {
  const content = DSE_CONTENT.get(state.dseYear);
  return content ? content.tasks.flatMap(dseTaskQuestionNumbers) : [];
}

function updateDseProgress() {
  if (!elements.dseWorkspace || !DSE_CONTENT.has(state.dseYear)) return;
  const all = dseAllQuestionNumbers();
  const answered = all.filter((number) => String(state.dseAnswers.get(number) || "").trim()).length;
  const percent = Math.round((answered / all.length) * 100);
  const bar = elements.dseWorkspace.querySelector("[data-dse-progress-bar]");
  const copy = elements.dseWorkspace.querySelector("[data-dse-progress-copy]");
  if (bar) bar.style.width = `${percent}%`;
  if (copy) copy.textContent = `${answered} / ${all.length} 題已填寫 · ${percent}%`;
}

const DSE_2016_TASK_PAGES = Object.freeze({1: [3], 2: [4], 3: [5, 6], 4: [7, 8]});

function render2016PaperWorkspace(task) {
  const guideReady = Boolean(getDseGuide(2016));
  const pageLabels = {3: 'Task 1', 4: 'Task 2', 5: 'Task 3 · 1', 6: 'Task 3 · 2', 7: 'Task 4 · 1', 8: 'Task 4 · 2'};
  const options = DSE_2016_TASK_PAGES[task.number].map(number => [number, pageLabels[number]]);
  return `<section class="dse-digital-paper-frame" aria-label="2016 DSE 數碼原卷作答">
    <header class="dse-digital-paper-toolbar">
      <div><strong>2016 DSE · Task ${task.number} · 數碼原卷作答</strong><small>每個 Task 獨立顯示 · Default view</small></div>
      <label${options.length === 1 ? ' hidden' : ''}>頁面<select data-dse-paper-page>${options.map(([number, label]) => `<option value="${number}"${number === state.dse2016Page ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
      <label>大小<select data-dse-paper-zoom>${[1, 1.25, 1.5, 2].map(zoom => `<option value="${zoom}"${zoom === state.dseZoom ? ' selected' : ''}>${Math.round(zoom * 100)}%</option>`).join('')}</select></label>
      <button class="secondary-button" type="button" data-toggle-dse-digital-zh aria-pressed="${state.dseTranslations}">${state.dseTranslations ? '隱藏' : '顯示'}中文翻譯</button>
      <button class="primary-button" type="button" data-check-dse-task${guideReady ? '' : ' disabled'}>檢查 Task ${task.number} 答案</button>
      <button class="secondary-button" type="button" data-toggle-dse-layout>選用自訂練習版 · Optional</button>
    </header>
    <p class="dse-digital-paper-help">直接在原卷版面輸入答案。中文翻譯緊貼每段英文；「看答案」及解析按鈕就在相應題目旁。</p>
    <output class="dse-digital-paper-score" data-dse-paper-score hidden></output>
    <div class="dse-digital-paper-scroll"><div class="original-paper-pages dse-paper-sheet dse-digital-paper-pages" data-show-translation="${state.dseTranslations}" style="--paper-zoom:${state.dseZoom}">${render2016DigitalPaper(state.dseAnswers, task.number)}</div></div>
  </section>`;
}

const DSE_TASK_SOURCE_PAGES = Object.freeze({
  2012:{1:[3],2:[4,5],3:[6,7],4:[8,9]}, 2013:{1:[3,4],2:[5],3:[6],4:[7,8]},
  2014:{1:[3],2:[4],3:[5,6],4:[7,8]}, 2015:{1:[4,5],2:[6,7],3:[8,9],4:[10,11]},
  2017:{1:[3,4],2:[5],3:[6,7],4:[8,9]}, 2018:{1:[3,4],2:[5],3:[6,7],4:[8,9]},
  2019:{1:[3,4],2:[5,6],3:[7,8],4:[9,10,11]}, 2020:{1:[3,4],2:[5,6],3:[7,8],4:[9,10,11]},
  2021:{1:[3,4],2:[5],3:[6],4:[7]}, 2022:{1:[4,5],2:[6,7],3:[8,9],4:[10,11]},
  2023:{1:[3,4],2:[5,6],3:[7,8],4:[9,10,11]}, 2024:{1:[4,5],2:[6,7],3:[8,9],4:[10,11]},
  2025:{1:[4,5],2:[6,7],3:[8,9],4:[10,11]}, 2026:{1:[4,5],2:[6,7],3:[8,9],4:[10,11]}
});

function renderArchivePaperWorkspace(task) {
  const guide = getDseGuide(state.dseYear);
  const translations = guide?.questions?.[task.number];
  const guidePages = [...new Set(Object.values(guide?.analysis || {}).filter(row => row.task === task.number).flatMap(row => row.questionSourcePages || []))].sort((a,b) => a-b);
  const sourcePages = guidePages.length ? guidePages : DSE_TASK_SOURCE_PAGES[state.dseYear]?.[task.number] || [];
  const pageLabel = sourcePages.length ? `原卷頁 ${sourcePages.join('、')}` : `Task ${task.number}`;
  const blocks = task.blocks.map((block, index) => { const zh = translations?.blocks?.[index] || block.translation; return `<section class="archive-paper-block" data-dse-source-block="${index}">${renderDseBlock(block)}${zh ? `<div class="digital-paper-translation archive-paper-translation" lang="zh-Hant">${escapeHtml(zh)}</div>` : ''}</section>`; }).join('');
  return `<section class="dse-digital-paper-frame" aria-label="${state.dseYear} DSE 數碼原卷作答">
    <header class="dse-digital-paper-toolbar">
      <div><strong>${state.dseYear} DSE · Task ${task.number} · 數碼原卷作答</strong><small>${pageLabel} · 每個 Task 獨立顯示</small></div>
      <label>大小<select data-dse-paper-zoom>${[1, 1.25, 1.5, 2].map(zoom => `<option value="${zoom}"${zoom === state.dseZoom ? ' selected' : ''}>${Math.round(zoom * 100)}%</option>`).join('')}</select></label>
      <button class="secondary-button" type="button" data-toggle-dse-digital-zh aria-pressed="${state.dseTranslations}">${state.dseTranslations ? '隱藏' : '顯示'}中文翻譯</button>
      <button class="primary-button" type="button" data-check-dse-task${guide ? '' : ' disabled'}>檢查 Task ${task.number} 答案</button>
      <button class="secondary-button" type="button" data-toggle-dse-layout>選用自訂練習版 · Optional</button>
    </header>
    <p class="dse-digital-paper-help">直接在重建的原卷結構內作答。中文翻譯在相應英文下方；每題的「看答案」及解析按鈕貼近作答位置。</p>
    <output class="dse-digital-paper-score" data-dse-paper-score hidden></output>
    <div class="dse-digital-paper-scroll"><div class="original-paper-pages dse-paper-sheet dse-digital-paper-pages archive-digital-paper-pages" data-show-translation="${state.dseTranslations}" style="--paper-zoom:${state.dseZoom}">
      <section class="original-paper-page digital-paper-page archive-digital-paper-page" id="original-paper-${state.dseYear}-${task.number}" aria-label="${state.dseYear} Task ${task.number} 重建原卷">
        <div class="digital-paper-sheet"><header class="digital-paper-task-header"><h2>Task ${task.number} <em>(${task.marks} marks)</em></h2>${translations?.title || task.titleZh ? `<span class="digital-paper-translation" lang="zh-Hant">${escapeHtml(translations?.title || task.titleZh)}（${task.marks} 分）</span>` : ''}<p>${escapeHtml(task.instruction)}</p>${translations?.instruction || task.instructionZh ? `<span class="digital-paper-translation" lang="zh-Hant">${escapeHtml(translations?.instruction || task.instructionZh)}</span>` : ''}</header><div class="digital-paper-box archive-paper-content">${blocks}</div><p class="digital-paper-task-end">END OF TASK ${task.number}</p></div>
        <footer><span>${state.dseYear}-DSE-ENG LANG 3-A · ${pageLabel}</span><strong>${task.number}</strong></footer>
      </section>
    </div></div>
  </section>`;
}

function mount2016PaperWorkspace() {
  const frame = elements.dseWorkspace?.querySelector('.dse-digital-paper-frame');
  if (!frame) return;
  const scroll = frame.querySelector('.dse-digital-paper-scroll');
  const pages = frame.querySelector('.original-paper-pages');
  const pageSelect = frame.querySelector('[data-dse-paper-page]');
  const zoomSelect = frame.querySelector('[data-dse-paper-zoom]');
  const translationToggle = frame.querySelector('[data-toggle-dse-digital-zh]');
  const goToPage = (behavior = 'auto') => {
    const page = frame.querySelector(`#original-paper-${state.dse2016Page}`);
    if (page) scroll.scrollTo({top: Math.max(0, page.offsetTop - 12), behavior});
  };
  pageSelect.onchange = () => {
    state.dse2016Page = Number(pageSelect.value) || 3;
    goToPage('smooth');
  };
  zoomSelect.onchange = () => {
    state.dseZoom = [1, 1.25, 1.5, 2].includes(Number(zoomSelect.value)) ? Number(zoomSelect.value) : 1;
    pages.style.setProperty('--paper-zoom', state.dseZoom);
    requestAnimationFrame(() => goToPage());
  };
  translationToggle.onclick = () => {
    state.dseTranslations = !state.dseTranslations;
    savePreference("edmund-listening-dse-translations", state.dseTranslations ? "show" : "hide");
    pages.dataset.showTranslation = String(state.dseTranslations);
    translationToggle.setAttribute('aria-pressed', String(state.dseTranslations));
    translationToggle.textContent = `${state.dseTranslations ? '隱藏' : '顯示'}中文翻譯`;
  };
  requestAnimationFrame(() => goToPage());
}

function mountArchivePaperWorkspace() {
  const frame = elements.dseWorkspace?.querySelector('.dse-digital-paper-frame');
  if (!frame) return;
  const pages = frame.querySelector('.original-paper-pages');
  const zoomSelect = frame.querySelector('[data-dse-paper-zoom]');
  const translationToggle = frame.querySelector('[data-toggle-dse-digital-zh]');
  zoomSelect.onchange = () => {
    state.dseZoom = [1, 1.25, 1.5, 2].includes(Number(zoomSelect.value)) ? Number(zoomSelect.value) : 1;
    pages.style.setProperty('--paper-zoom', state.dseZoom);
  };
  translationToggle.onclick = () => {
    state.dseTranslations = !state.dseTranslations;
    savePreference('edmund-listening-dse-translations', state.dseTranslations ? 'show' : 'hide');
    pages.dataset.showTranslation = String(state.dseTranslations);
    translationToggle.setAttribute('aria-pressed', String(state.dseTranslations));
    translationToggle.textContent = `${state.dseTranslations ? '隱藏' : '顯示'}中文翻譯`;
  };
}

function dseAnswerBlock(task, number) {
  return task?.blocks?.find(block => Number(block.number) === number || (block.numbers || []).includes(number) || [block.html, block.copy, ...(block.rows || []).flatMap(row => [row.copy, row.concern, row.consequence])].some(source => new RegExp(`\\{\\{${number}(?:\\||\\})`).test(String(source || ''))));
}

function dseAnswerIsCorrect(number, actual, expected, task) {
  const value = String(actual || '').trim();
  if (!value) return false;
  if (state.dseYear === 2016 && [10, 11, 12].includes(number)) return ({A: 'yes', B: 'no'})[value] === normaliseAnswer(expected);
  const expectedText = String(expected || '').trim();
  const actualSet = value.split(',').map(item => item.trim()).filter(Boolean).sort();
  const expectedKeys = expectedText.match(/\b[A-H]\b/g) || [];
  if (actualSet.length > 1 && expectedKeys.length) return actualSet.join(',') === [...new Set(expectedKeys)].sort().join(',');
  const block = dseAnswerBlock(task, number);
  if (/^[A-H]$/.test(value)) {
    if (expectedKeys.includes(value)) return true;
    const option = block?.options?.[value.charCodeAt(0) - 65];
    const label = typeof option === 'string' ? option : option?.text;
    if (label && (normaliseAnswer(expectedText).includes(normaliseAnswer(label)) || normaliseAnswer(label).includes(normaliseAnswer(expectedText)))) return true;
  }
  const alternatives = expectedText.split(/\s+\/{1,2}\s+/).map(normaliseAnswer);
  const normalized = normaliseAnswer(value);
  return alternatives.some(answer => answer === normalized);
}

function checkDseTaskAnswers() {
  const guide = getDseGuide(state.dseYear);
  if (!guide) return showToast('答案及解析仍在載入，請稍後再試。');
  const entries = Object.entries(guide.analysis).filter(([, row]) => row.task === state.dseTask);
  const task = DSE_CONTENT.get(state.dseYear)?.tasks?.find(item => item.number === state.dseTask);
  let correct = 0;
  for (const [key, row] of entries) {
    const number = Number(key), ok = dseAnswerIsCorrect(number, state.dseAnswers.get(number), row.answer, task);
    if (ok) correct += 1;
    elements.dseWorkspace.querySelectorAll(`[data-dse-answer-q="${number}"]`).forEach(input => {
      input.dataset.state = ok ? 'correct' : 'wrong';
      input.closest('.digital-paper-answer,.digital-paper-choices,.dse-answer-gap,.dse-answer-group,.dse-multiple-choice')?.setAttribute('data-state', ok ? 'correct' : 'wrong');
    });
  }
  const score = elements.dseWorkspace.querySelector('[data-dse-paper-score]');
  if (score) { score.hidden = false; score.textContent = `Task ${state.dseTask}：${correct} / ${entries.length} 題正確。可在下方逐題查看答案與解析。`; }
  showToast(`Task ${state.dseTask}：${correct} / ${entries.length} 題正確。`);
}

function renderDseTranscript(taskNumber) {
  if (getDseGuide(state.dseYear)) return dseStudy.renderTranscript(state.dseYear, taskNumber);
  const rows = DSE_CONTENT.get(state.dseYear)?.transcript?.partA?.[taskNumber] || [];
  if (!rows.length) return '';
  return `<section class="listening-transcript dse-transcript" aria-labelledby="dse-transcript-title"><div class="listening-transcript__head"><div><p class="eyebrow">TIMESTAMPED TRANSCRIPT</p><div class="transcript-title-row"><h3 id="dse-transcript-title">Task ${taskNumber} 錄音稿</h3><button class="transcript-sync-toggle" type="button" data-toggle-transcript-sync aria-pressed="${state.syncHighlights}">同步高亮：${state.syncHighlights ? "開" : "關"}</button></div></div><p>按一下任何一行可跳到該句；題目中文翻譯可在數碼原卷切換。</p></div><div class="transcript-lines" data-dse-transcript>${rows.map((row, index) => `<div class="transcript-line" role="button" tabindex="0" data-dse-transcript-line="${index}" data-start="${row.start}"><strong class="dse-speaker">${escapeHtml(row.speaker)}</strong><span>${escapeHtml(row.text)}</span></div>`).join("")}</div></section>`;
}

function bindDseTranscriptSync(taskNumber) {
  const audio = elements.dseWorkspace.querySelector(`audio[data-dse-audio-task="${taskNumber}"]`);
  const host = elements.dseWorkspace.querySelector("[data-dse-transcript]");
  if (!audio || !host) return;
  const lines = [...host.querySelectorAll("[data-dse-transcript-line]")];
  lines.forEach((line,index)=>{line.dataset.end=lines[index+1]?.dataset.start||String(audio.duration||Number(line.dataset.start)+30);});
  const activate = () => {
    const time = Number(audio.currentTime) || 0;
    let current = -1;
    lines.forEach((line, index) => { if (time >= Number(line.dataset.start)) current = index; });
    lines.forEach((line, index) => line.classList.toggle("is-current", state.syncHighlights && index === current));
  };
  audio.addEventListener("timeupdate", activate);
  audio.addEventListener("play", () => {
    document.querySelectorAll("audio").forEach((other) => { if (other !== audio) other.pause(); });
    updateFloatingAudio(audio);
  });
  ["pause", "durationchange", "ended"].forEach((name) => audio.addEventListener(name, () => updateFloatingAudio(audio)));
  host.addEventListener("click", (event) => {
    if (event.target.closest('button, a')) return;
    const line = event.target.closest("[data-dse-transcript-line]");
    if (!line) return;
    audio.currentTime = Number(line.dataset.start) || 0;
    audio.play().catch(() => showToast("請先在頁面中按一下，再開始播放。"));
  });
  host.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-dse-transcript-line]")) {
      event.preventDefault();
      event.target.click();
    }
  });
}

function renderDseTask(taskNumber) {
  const content = DSE_CONTENT.get(state.dseYear);
  const task = content?.tasks?.find((item) => item.number === Number(taskNumber));
  if (!task || !elements.dseWorkspace) return;
  boost.release(elements.dseWorkspace);
  state.dseTask = task.number;
  elements.dseWorkspace.querySelectorAll("[data-dse-task-tab]").forEach((button) => button.setAttribute("aria-selected", String(Number(button.dataset.dseTaskTab) === task.number)));
  const track = state.dseTracks.get(`${state.dseYear}:part-a:${task.number}`);
  const host = elements.dseWorkspace.querySelector("[data-dse-task-host]");
  const digitalPaper = state.dseLayout === 'digital';
  if (digitalPaper && state.dseYear === 2016 && !(DSE_2016_TASK_PAGES[task.number] || []).includes(state.dse2016Page)) state.dse2016Page = DSE_2016_TASK_PAGES[task.number][0];
  const questionArea = digitalPaper
    ? (state.dseYear === 2016 ? render2016PaperWorkspace(task) : renderArchivePaperWorkspace(task))
    : `<p class="dse-layout-switch"><button class="secondary-button" type="button" data-toggle-dse-layout>📄 返回數碼原卷 · Digital paper</button><span>目前使用選用的自訂練習版。</span></p><div class="dse-paper-sheet">${task.blocks.map(renderDseBlock).join("")}</div>`;
  host.innerHTML = `<article class="dse-task"><header class="dse-task__head"><div><p class="eyebrow">TASK ${task.number} · ${task.marks} MARKS</p><h2>${escapeHtml(task.title)}</h2><p>${escapeHtml(task.instruction)}</p></div></header>
    <section class="dse-task-audio"><div><strong>Task ${task.number} 錄音</strong><small>${track ? "已按題冊 Task 精準分段" : "錄音暫時未能載入"}</small></div>${track ? `<audio controls preload="metadata" crossorigin="anonymous" data-dse-audio-task="${task.number}" src="${escapeHtml(track.url)}">您的瀏覽器不支援音訊播放器。</audio><label>播放速度<select data-dse-speed>${SPEEDS.map((speed) => `<option value="${speed}"${speed === state.speed ? " selected" : ""}>${speed}×</option>`).join("")}</select></label>` : ""}</section>
    ${questionArea}
    ${getDseGuide(state.dseYear) ? dseStudy.renderAnalysis(state.dseYear, task.number) : hasDseGuide(state.dseYear) ? `<aside class="dse-no-analysis" role="status">${dseGuideFailed(state.dseYear) ? '<strong>題解書暫時未能載入</strong><button type="button" class="secondary-button" data-dse-retry-guide>重新載入答案及雙語錄音稿</button>' : '<strong>正在載入答案、解析及雙語錄音稿…</strong>'}</aside>` : '<aside class="dse-no-analysis"><strong>答案與解析尚未加入</strong><span>目前可完成題目、播放分段錄音及閱讀角色錄音稿；系統不會顯示或猜測答案。</span></aside>'}
    ${renderDseTranscript(task.number)}</article>`;
  if (state.dseYear === 2018 && getDseGuide(2018)) {
    const launch = document.createElement('button');
    launch.type = 'button'; launch.className = 'isc-launch';
    launch.innerHTML = '✦ Super Curation<small>2018 Part A · 四個 Task · 逐題聆聽、暫停與解析</small>';
    launch.addEventListener('click', async () => {
      launch.disabled = true;
      try {
        const { openDseSuperCuration } = await import('./dse-super-curation.mjs?v=20261026-dse1-boost1');
        if (!launch.isConnected || state.dseYear !== 2018) return;
        pauseAllAudio(); study.stopReplay();
        saveOriginalAnswers(state.user?.id, state.dseAnswers, state.dseYear);
        await openDseSuperCuration({boost, data: content, guide: getDseGuide(2018), tracks: state.dseTracks, task: state.dseTask, storageScope: state.user?.id || 'local'});
      } catch (error) {
        console.warn('DSE curation could not open', error);
        showToast(error.message || 'Super Curation 暫時未能載入，請再試一次。');
      } finally { launch.disabled = false; }
    });
    host.querySelector('.dse-task__head').append(launch);
  }
  dseStudy.mount(host, state.dseYear, task.number);
  if (digitalPaper) (state.dseYear === 2016 ? mount2016PaperWorkspace() : mountArchivePaperWorkspace());
  boost.bind(host.querySelector("audio[data-dse-audio-task]"));
  bindDseTranscriptSync(task.number);
  setFloatingAudioPart(task.number);
  updateDseProgress();
  if (state.dseFocusQuestion) requestAnimationFrame(() => focusDseQuestion(state.dseFocusQuestion));
}

async function ensureDseGuide(year) {
  if (!hasDseGuide(year) || getDseGuide(year)) return;
  try { await loadDseGuide(year); }
  catch (error) { console.warn('DSE answer guide load failed', error); }
  if (state.dseYear !== year || state.view !== 'dse') return;
  const active = document.activeElement;
  const question = active?.dataset.dseAnswerQ;
  const selection = question ? [active.selectionStart, active.selectionEnd] : null;
  renderDseTask(state.dseTask);
  if (question) {
    const input = elements.dseWorkspace.querySelector(`[data-dse-answer-q="${question}"]`);
    input?.focus({preventScroll: true});
    if (input && selection[0] !== null) input.setSelectionRange(...selection);
  }
}

function focusDseQuestion(number) {
  if (!number || !elements.dseWorkspace || state.view !== 'dse') return;
  const root = elements.dseWorkspace;
  root.querySelectorAll('.dse-question-type-target').forEach(node => node.classList.remove('dse-question-type-target'));
  const answer = root.querySelector(`[data-dse-answer-q="${number}"], [data-dse-maze-q="${number}"], [data-dse-ranking="${number}"]`)
    || [...root.querySelectorAll('[data-dse-answer-group], [data-dse-order-group]')]
      .find(node => (node.dataset.dseAnswerGroup || node.dataset.dseOrderGroup || '').split(',').includes(String(number)));
  if (!answer) return;
  const page = answer.closest('.original-paper-page');
  if (state.dseYear === 2016 && page) {
    const pageNumber = Number(page.id.replace('original-paper-', ''));
    if (DSE_2016_TASK_PAGES[state.dseTask]?.includes(pageNumber)) {
      state.dse2016Page = pageNumber;
      const select = root.querySelector('[data-dse-paper-page]');
      if (select) select.value = String(pageNumber);
    }
  }
  const target = answer.closest('.dse-answer-gap, .dse-multiple-choice, .dse-answer-group, .dse-maze, .digital-paper-choice-row, .archive-paper-block, label') || answer;
  target.classList.add('dse-question-type-target');
  target.scrollIntoView({behavior:'smooth', block:'center', inline:'nearest'});
}

function openDseYear(year, task = 1, options = {}) {
  const selectedYear = Number(year);
  const content = DSE_CONTENT.get(selectedYear);
  if (!content) {
    showToast(`${year} 年教材尚未加入。`);
    return;
  }
  if (state.dseYear !== selectedYear) {
    state.dseAnswers.clear();
    restoreOriginalAnswers(state.user?.id, state.dseAnswers, selectedYear, content.questionCount);
  }
  if (state.dseYear !== selectedYear) boost.reset();
  boost.release(elements.dseWorkspace);
  state.dseYear = selectedYear;
  state.dseTask = Number(task) >= 1 && Number(task) <= 4 ? Number(task) : 1;
  const selectedTask = content.tasks.find(item => item.number === state.dseTask);
  const requestedQuestion = Number(options.question);
  state.dseFocusQuestion = dseTaskQuestionNumbers(selectedTask).includes(requestedQuestion) ? requestedQuestion : 0;
  state.dseLayout = 'digital';
  if (selectedYear === 2016) {
    state.dse2016Page = DSE_2016_TASK_PAGES[state.dseTask][0];
  }
  if (options.update !== false) updateRoute("dse", 0, 0, selectedYear, state.dseTask, state.dseFocusQuestion);
  elements.dseYearGrid.hidden = true;
  elements.dseWorkspace.hidden = false;
  elements.dseWorkspace.innerHTML = `<header class="dse-workspace__head"><div><p class="eyebrow">${selectedYear} DSE PAPER 3 · PART A</p><h2 id="dse-workspace-title">${selectedYear} Part A 聆聽練習</h2><p>先閱讀整體情境，再開始 Task 1–4。</p></div><button class="secondary-button" type="button" data-back-dse-years>返回年份</button></header>
    <section class="dse-main-situation" aria-labelledby="dse-main-situation-title"><div class="dse-main-situation__label"><span>00</span><div><p class="eyebrow">BEFORE TASKS 1–4</p><h3 id="dse-main-situation-title">Main Situation <small>整體情境</small></h3></div></div><div class="dse-main-situation__copy"><strong>Situation</strong><p>${escapeHtml(content.situation)}</p><p class="dse-situation-translation" lang="zh-Hant">${escapeHtml(content.situationZh)}</p><hr><p>${escapeHtml(content.instructions)}</p><p class="dse-situation-translation" lang="zh-Hant">${escapeHtml(content.instructionsZh || "")}</p><div class="dse-familiarisation"><strong>${escapeHtml(content.familiarisation || "")}</strong><span lang="zh-Hant">${escapeHtml(content.familiarisationZh || "")}</span></div></div></section>
    <div class="dse-progress"><div><span data-dse-progress-bar></span></div><strong data-dse-progress-copy>0 / ${content.questionCount} 題已填寫</strong></div>
    <div class="listening-part-tabs" role="tablist" aria-label="選擇 Part A Task">${content.tasks.map((item) => `<button type="button" role="tab" data-dse-task-tab="${item.number}" aria-selected="${item.number === state.dseTask}">Task ${item.number}<small>Q${dseTaskQuestionNumbers(item)[0]}–${dseTaskQuestionNumbers(item).at(-1)}</small></button>`).join("")}</div><div data-dse-task-host></div>`;
  renderDseTask(state.dseTask);
  void ensureDseGuide(selectedYear);
  if (!state.dseFocusQuestion) elements.dseWorkspace.scrollIntoView({ behavior: "smooth", block: "start" });
}

function backToDseYears() {
  boost.reset();
  pauseAllAudio();
  state.dseYear = 0;
  state.dseFocusQuestion = 0;
  elements.dseWorkspace.hidden = true;
  boost.release(elements.dseWorkspace);
  elements.dseWorkspace.replaceChildren();
  elements.dseYearGrid.hidden = false;
  updateRoute("dse");
  setFloatingAudioPart(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadAudioCatalogue() {
  if (state.cataloguePromise) return state.cataloguePromise;
  state.cataloguePromise = (async () => {
    const response = await fetch(AUDIO_CATALOGUE_URL, { mode: "cors", credentials: "omit", cache: "no-cache" });
    if (!response.ok) throw new Error(`錄音庫回應錯誤（${response.status}）`);
    const payload = await response.json();
    if (!Array.isArray(payload?.tracks)) throw new Error("錄音庫資料格式不正確。");
    state.tracks.clear();
    state.dseTracks.clear();
    for (const raw of payload.tracks) {
      const practice = Number(raw?.practice);
      const part = Number(raw?.part);
      const url = String(raw?.url || "");
      if (registeredPractices.has(practice) && part >= 1 && part <= 4 && /^https:\/\//i.test(url)) {
        state.tracks.set(`${practice}:${part}`, { practice, part, url });
      }
    }
    for (const raw of Array.isArray(payload?.dseTracks) ? payload.dseTracks : []) {
      const year = Number(raw?.year);
      const section = String(raw?.section || "");
      const task = Number(raw?.task) || 0;
      const url = String(raw?.url || "");
      if (year >= 2012 && year <= 2026 && ["part-a", "part-b"].includes(section) && /^https:\/\//i.test(url)) {
        state.dseTracks.set(`${year}:${section}:${task}`, { year, section, task, url });
      }
    }
    return payload;
  })().catch((error) => {
    state.cataloguePromise = null;
    throw error;
  });
  return state.cataloguePromise;
}

function renderTrackCards() {
  elements.trackGrid.innerHTML = [1, 2, 3, 4].map((part) => {
    const track = state.tracks.get(`${state.practice}:${part}`);
    const requested = state.requestedPart === part ? " is-requested" : "";
    return `<article class="track-card${requested}" id="part-${part}" data-track-part="${part}">
      <div class="track-heading"><div><p class="eyebrow">RECORDING ${part}</p><h2>Part ${part}</h2></div><span>0${part}</span></div>
      ${track ? `<audio controls preload="metadata" crossorigin="anonymous" data-audio-part="${part}" src="${escapeHtml(track.url)}">您的瀏覽器不支援音訊播放器。</audio>
        <div class="speed-row"><label>播放速度<select data-speed-part="${part}">${SPEEDS.map((speed) => `<option value="${speed}"${speed === state.speed ? " selected" : ""}>${speed}×</option>`).join("")}</select></label><button class="secondary-button" type="button" data-record-part="${part}">● 朗讀錄音練習</button></div>`
        : `<div class="track-unavailable"><strong>暫時未能找到 Part ${part} 錄音。</strong><br>請稍後再試，或通知老師檢查 Practice ${state.practice} 的 Part ${part}。</div>`}
    </article>`;
  }).join("");
  document.querySelectorAll("audio[data-audio-part]").forEach((audio) => {
    boost.bind(audio);
    audio.defaultPlaybackRate = state.speed;
    audio.playbackRate = state.speed;
    audio.addEventListener("play", () => {
      document.querySelectorAll("audio[data-audio-part]").forEach((other) => { if (other !== audio) other.pause(); });
      updateFloatingAudio(audio);
    });
    ["pause", "timeupdate", "durationchange", "ended"].forEach((eventName) => audio.addEventListener(eventName, () => updateFloatingAudio(audio)));
  });
}

function analysisFor(number) {
  return state.content.analysis[String(number)] || state.content.analysis[number] || { answer: "", explanation: "解析整理中。" };
}

function officialAnswer(number) {
  const analysis = analysisFor(number);
  return `<span class="single-answer-tools"><button class="single-answer-reveal" type="button" data-reveal-answer-q="${number}" aria-pressed="false">看答案</button><button class="listening-official-answer" type="button" data-official-answer data-analysis-q="${number}" hidden aria-label="查看第 ${number} 題解析">正確答案：<strong>${escapeHtml(analysis.answer)}</strong><span>移至此處查看解析</span></button></span>`;
}

function answerInput(number, compact = false) {
  return `<span class="listening-gap-unit${compact ? " listening-gap-unit--table" : ""}"><label class="listening-gap${compact ? " listening-gap--table" : ""}"><b>${number}</b><input data-answer-q="${number}" autocomplete="off" spellcheck="false" aria-label="答案 ${number}"></label>${officialAnswer(number)}</span>`;
}

function renderPartOneTable(part) {
  const replaceTokens = (text, rowIndex, cellIndex) => {
    const rawText = String(text ?? "");
    const bookmarkContext = rawText.replace(/\{\{\d+\}\}/g, "____");
    return rawText.split(/(\{\{\d+\}\})/g).map((segment, segmentIndex) => {
      const token = segment.match(/^\{\{(\d+)\}\}$/);
      if (token) return answerInput(token[1], true);
      return wordButtons(segment, `p1:table:r${rowIndex}:c${cellIndex}:s${segmentIndex}`, bookmarkContext);
    }).join("");
  };
  const translateTokens = (text) => escapeHtml(text).replace(/\{\{(\d+)\}\}/g, (_, number) => `<span class="listening-translated-blank">第 ${number} 題</span>`);
  return `<div class="listening-table-wrap"><table class="listening-question-table"><caption>${escapeHtml(part.table.caption)}</caption><thead><tr>${part.table.headers.map((header, index) => `<th>${wordButtons(header, `p1:header:${index}`, header)}<small data-zh hidden>${escapeHtml(part.table.headersZh[index])}</small></th>`).join("")}</tr></thead><tbody>${part.table.rows.map((row, rowIndex) => `<tr>${row.map((cell, cellIndex) => `<td>${replaceTokens(cell, rowIndex, cellIndex)}<small data-zh hidden>${translateTokens(part.table.rowsZh[rowIndex][cellIndex])}</small></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function renderQuestion(question) {
  if (question.type === "gap") return `<article class="listening-question-card" data-question-card="${question.number}"><div class="listening-question-card__number">${question.number}</div><div class="listening-question-card__body"><p>${wordButtons(question.prompt, `p${question.part}:q${question.number}`, `Part ${question.part} · Question ${question.number}: ${question.prompt}`)}</p><p class="listening-question-zh" data-zh hidden>${escapeHtml(question.translation)}</p>${answerInput(question.number)}</div><p class="listening-result" data-result-q="${question.number}" hidden></p></article>`;
  if (question.type === "choice") return `<article class="listening-question-card" data-question-card="${question.number}"><div class="listening-question-card__number">${question.number}</div><div class="listening-question-card__body"><p>${wordButtons(question.prompt, `p${question.part}:q${question.number}`, `Part ${question.part} · Question ${question.number}: ${question.prompt}`)}</p><p class="listening-question-zh" data-zh hidden>${escapeHtml(question.translation)}</p><div class="listening-options">${question.options.map((item) => `<label><input type="radio" name="q${question.number}" value="${item.key}"><strong>${item.key}</strong><span>${wordButtons(item.en, `p${question.part}:q${question.number}:${item.key}`, `Part ${question.part} · Question ${question.number}: ${item.en}`)}<small data-zh hidden>${escapeHtml(item.zh)}</small></span></label>`).join("")}</div>${officialAnswer(question.number)}</div><p class="listening-result" data-result-q="${question.number}" hidden></p></article>`;
  const label = question.numbers.join(" & ");
  return `<article class="listening-question-card listening-question-card--multi" data-question-card="${label}"><div class="listening-question-card__number">${label}</div><div class="listening-question-card__body"><p>${wordButtons(question.prompt, `p${question.part}:q${label}`, `Part ${question.part} · Questions ${label}: ${question.prompt}`)}</p><p class="listening-question-zh" data-zh hidden>${escapeHtml(question.translation)}</p><p class="listening-select-count">請選擇兩項</p><div class="listening-options">${question.options.map((item) => `<label><input type="checkbox" data-multi-group="${label}" value="${item.key}"><strong>${item.key}</strong><span>${wordButtons(item.en, `p${question.part}:q${label}:${item.key}`, `Part ${question.part} · Questions ${label}: ${item.en}`)}<small data-zh hidden>${escapeHtml(item.zh)}</small></span></label>`).join("")}</div><div class="listening-official-answer-list">${question.numbers.map(officialAnswer).join("")}</div></div><p class="listening-result" data-result-q="${label}" hidden></p></article>`;
}

function renderSourcePaper(part) {
  if (!part.sourceBlocks) return '';
  return `<section class="listening-source-paper" aria-label="原題與作答指示"><h3>原題 · Question paper</h3><p class="source-paper-help">請先閱讀原題的字數限制及圖表，再在下方作答。點擊圖片可放大查看。</p>${part.sourceBlocks.map((block, index) => block.type === 'image'
    ? `<figure><a href="${escapeHtml(block.src)}" target="_blank" rel="noopener"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" loading="lazy"></a><figcaption>原題圖表 · PDF 第 ${block.page} 頁</figcaption>${block.text ? `<details><summary>圖片文字</summary><p>${wordButtons(block.text, `p${part.part}:source:${index}`, block.text)}</p></details>` : ''}</figure>`
    : `<div class="source-paper-text">${wordButtons(block.text, `p${part.part}:source:${index}`, block.text)}</div>`).join('')}</section><h3 class="listening-answer-heading">作答區 · Your answers</h3>`;
}

function renderTranscript(partNumber) {
  const rows = Array.isArray(state.content.transcript[String(partNumber)]) ? state.content.transcript[String(partNumber)] : [];
  return `<section class="listening-transcript" aria-labelledby="transcript-title-${partNumber}"><div class="listening-transcript__head"><div><p class="eyebrow">AUTHORED-TIMESTAMP TRANSCRIPT</p><div class="transcript-title-row"><h3 id="transcript-title-${partNumber}">Part ${partNumber} 錄音稿</h3><button class="transcript-sync-toggle" type="button" data-toggle-transcript-sync aria-pressed="${state.syncHighlights}">同步高亮：${state.syncHighlights ? "開" : "關"}</button></div></div><p>高亮位置由錄音逐字時間校準。點擊一行可跳到該句開頭；畫面不會被強制捲動。</p></div><div class="transcript-lines" data-transcript-part="${partNumber}">${rows.map((row, index) => { const itemKey = `practice${state.practice}:transcript:p${partNumber}:line:${index}`; const active = state.listeningBookmarks.has(itemKey); return `<div class="transcript-line" role="button" tabindex="0" data-transcript-line="${index}"><div class="transcript-line__top"><span>${wordButtons(row.en, `p${partNumber}:t${index}`, `Part ${partNumber} transcript: ${row.en}`)}</span><button class="bookmark-entry" type="button" data-bookmark-item="${itemKey}" data-bookmark-title="Part ${partNumber} 錄音稿第 ${index + 1} 行" data-bookmark-detail="${escapeHtml(`${row.en}\n${row.zh}`)}" data-bookmark-part="${partNumber}" data-bookmark-anchor="transcript-title-${partNumber}" data-bookmarked="${active}" aria-label="收藏此行">☆ 收藏此行</button></div><small data-zh hidden>${escapeHtml(row.zh)}</small></div>`; }).join("")}</div></section>`;
}

function renderAnalysisSection(partNumber) {
  const part = state.content.parts.find((item) => item.part === partNumber);
  const numbers = part.questions.flatMap((question) => question.type === "multi" ? question.numbers : [question.number]);
  const notes = [...new Set(numbers.map(n => analysisFor(n).editorialNote).filter(Boolean))];
  return `<section class="listening-analysis" aria-labelledby="analysis-title-${partNumber}"><div class="listening-analysis__head"><p class="eyebrow">ANSWER ANALYSIS</p><h3 id="analysis-title-${partNumber}">Part ${partNumber} 完整答案解析</h3><p>以下解析按原題及錄音稿逐題整理；每題均可獨立收藏。</p>${notes.map(note => `<p class="source-paper-help">核對註記：${escapeHtml(note)}</p>`).join('')}</div><div class="listening-analysis__grid">${numbers.map((number) => {
    const analysis = analysisFor(number);
    const itemKey = `practice${state.practice}:analysis:q${number}`;
    return `<article class="listening-analysis-card" id="analysis-q${number}"><div class="listening-analysis-card__head"><span>${number}</span><div><small>正確答案</small><strong>${escapeHtml(analysis.answer)}</strong></div><button class="bookmark-entry" type="button" data-bookmark-item="${itemKey}" data-bookmark-title="IELTS Listening Practice ${state.practice} · 第 ${number} 題解析" data-bookmark-detail="${escapeHtml(analysis.explanation)}" data-bookmark-part="${partNumber}" data-bookmark-anchor="analysis-q${number}" data-bookmarked="${state.listeningBookmarks.has(itemKey)}" aria-label="收藏第 ${number} 題解析">☆ 收藏解析</button></div><p>${escapeHtml(analysis.explanation)}</p></article>`;
  }).join("")}</div></section>`;
}

function renderPracticePart(partNumber) {
  saveCurrentAnswers();
  study.stopReplay();
  document.querySelectorAll('audio[data-audio-part]').forEach(audio => audio.pause());
  const part = state.content.parts.find((item) => item.part === partNumber);
  if (!part) return;
  state.practicePart = partNumber;
  elements.workspace.querySelectorAll("[data-part-tab]").forEach((button) => button.setAttribute("aria-selected", String(Number(button.dataset.partTab) === partNumber)));
  const host = elements.workspace.querySelector("[data-practice-part-host]");
  host.innerHTML = `<section class="listening-part"><div class="listening-part__head"><div><p class="eyebrow">QUESTIONS ${partNumber === 1 ? "1–10" : partNumber === 2 ? "11–20" : partNumber === 3 ? "21–30" : "31–40"}</p><h2>Part ${partNumber}</h2><p>${wordButtons(part.instruction, `p${partNumber}:instruction`, `Part ${partNumber}: ${part.instruction}`)}</p><p data-zh hidden>${escapeHtml(part.instructionZh)}</p></div><div class="listening-part__actions"><button class="secondary-button" type="button" data-toggle-translation aria-pressed="false">顯示中文翻譯</button><button class="secondary-button" type="button" data-show-part-answers aria-pressed="false">顯示答案</button><button class="primary-button" type="button" data-check-part>檢查答案</button></div></div>${renderSourcePaper(part)}${part.table ? renderPartOneTable(part) : ""}<div class="listening-question-list">${part.table ? "" : part.questions.map(renderQuestion).join("")}</div><div class="listening-part-score" data-part-score hidden></div>${renderTranscript(partNumber)}${renderAnalysisSection(partNumber)}</section>`;
  refreshAnswerVisibility();
  restoreCurrentAnswers();
  bindTranscriptSync(partNumber);
  bindAnswerAnalysisDialogs();
  setFloatingAudioPart(partNumber);
}

function saveCurrentAnswers() {
  if (!state.content || !state.user) return;
  const fields = [...elements.workspace.querySelectorAll('input[data-answer-q], input[name^="q"], input[data-multi-group]')];
  if (!fields.length) return;
  state.answers.set(`${state.user.id}:${state.practice}:${state.practicePart}`, fields.map(input => ({
    number: input.dataset.answerQ, name: input.name, group: input.dataset.multiGroup,
    value: input.value, checked: input.checked
  })));
}

function restoreCurrentAnswers() {
  const saved = state.answers.get(`${state.user?.id}:${state.practice}:${state.practicePart}`) || [];
  for (const field of saved) {
    const selector = field.number ? `[data-answer-q="${CSS.escape(field.number)}"]` : field.group
      ? `[data-multi-group="${CSS.escape(field.group)}"][value="${CSS.escape(field.value)}"]`
      : `[name="${CSS.escape(field.name)}"][value="${CSS.escape(field.value)}"]`;
    const input = elements.workspace.querySelector(selector);
    if (input) { input.value = field.value; input.checked = field.checked; }
  }
}

function renderPracticeWorkspace() {
  if (!state.content) {
    elements.workspace.hidden = true;
    elements.workspace.replaceChildren();
    return;
  }
  elements.workspace.hidden = false;
  elements.workspace.style.setProperty("--listening-text-scale", "1");
  elements.workspace.innerHTML = `<div class="practice-workspace__head"><div><p class="eyebrow">INTERACTIVE PRACTICE</p><h2 id="practice-workspace-title">作答系統、答案與同步錄音稿</h2><p>作答後可立即檢查或顯示答案。單字、錄音稿每一行及逐題解析均可加入書簽。</p></div><label class="text-scale-control">文字大小<select data-text-scale aria-label="練習文字大小">${TEXT_SCALES.map((scale) => `<option value="${scale}"${scale === state.textScale ? " selected" : ""}>${scale}×</option>`).join("")}</select></label></div><div class="listening-part-tabs" role="tablist" aria-label="選擇錄音部分">${[1,2,3,4].map((part) => `<button type="button" role="tab" data-part-tab="${part}" aria-selected="${part === state.practicePart}">Part ${part}</button>`).join("")}</div><div data-practice-part-host></div>`;
  if (state.practice >= 1 && state.practice <= 20) {
    const launch = document.createElement('button');
    launch.type = 'button'; launch.className = 'isc-launch';
    launch.innerHTML = '✦ Super Curation<small>四部分逐題聆聽 · 自動暫停 · 證據與筆記</small>';
    launch.addEventListener('click', async () => {
      launch.disabled = true;
      try {
        const { openSuperCuration } = await import('./ielts-super-curation.mjs?v=20261026-dse1-boost1');
        if (!state.content || !launch.isConnected) return;
        pauseAllAudio(); study.stopReplay(); saveCurrentAnswers();
        await openSuperCuration({ boost, content: state.content, part: state.practicePart, storageScope: state.user?.id || 'local' });
      } catch (error) {
        console.warn('IELTS curation could not open', error);
        showToast('Super Curation 暫時未能載入，請再試一次。');
      } finally { launch.disabled = false; }
    });
    elements.workspace.querySelector('.practice-workspace__head').append(launch);
  }
  renderPracticePart(state.requestedPart || state.practicePart || 1);
}

function questionValue(question) {
  if (question.type === "gap") return elements.workspace.querySelector(`[data-answer-q="${question.number}"]`)?.value || "";
  if (question.type === "choice") return elements.workspace.querySelector(`input[name="q${question.number}"]:checked`)?.value || "";
  return [...elements.workspace.querySelectorAll(`[data-multi-group="${question.numbers.join(" & ")}"]:checked`)].map((input) => input.value).sort();
}

function questionCorrect(question) {
  const value = questionValue(question);
  if (question.type === "multi") return value.join("") === [...question.answers].sort().join("");
  const accepted = [question.answer, ...(question.alternatives || [])].map(normaliseAnswer);
  return accepted.includes(normaliseAnswer(value));
}

function partQuestionNumbers(partNumber = state.practicePart) {
  const part = state.content.parts.find((item) => item.part === partNumber);
  return part ? part.questions.flatMap((question) => question.type === "multi" ? question.numbers : [question.number]) : [];
}

function refreshAnswerVisibility() {
  const showAll = state.visibleAnswerParts.has(state.practicePart);
  const button = elements.workspace.querySelector("[data-show-part-answers]");
  elements.workspace.querySelectorAll("[data-official-answer]").forEach((answer) => {
    const number = Number(answer.dataset.analysisQ);
    answer.hidden = !(showAll || state.visibleAnswerQuestions.has(number));
  });
  elements.workspace.querySelectorAll("[data-reveal-answer-q]").forEach((reveal) => {
    const number = Number(reveal.dataset.revealAnswerQ);
    const showing = showAll || state.visibleAnswerQuestions.has(number);
    reveal.setAttribute("aria-pressed", String(showing));
    reveal.textContent = showing ? "收起答案" : "看答案";
  });
  if (button) {
    button.setAttribute("aria-pressed", String(showAll));
    button.textContent = showAll ? "隱藏全部答案" : "顯示全部答案";
  }
}

function setPartAnswersVisibility(show) {
  if (show) state.visibleAnswerParts.add(state.practicePart);
  else {
    state.visibleAnswerParts.delete(state.practicePart);
    partQuestionNumbers().forEach((number) => state.visibleAnswerQuestions.delete(number));
  }
  refreshAnswerVisibility();
}

function toggleQuestionAnswer(number) {
  if (state.visibleAnswerQuestions.has(number)) state.visibleAnswerQuestions.delete(number);
  else state.visibleAnswerQuestions.add(number);
  refreshAnswerVisibility();
}

function togglePartAnswers() {
  setPartAnswersVisibility(!state.visibleAnswerParts.has(state.practicePart));
}

function markPartAnswers() {
  const part = state.content.parts.find((item) => item.part === state.practicePart);
  const submitted = {};
  const checkedIds = [];
  let correct = 0;
  part.questions.forEach((question) => {
    const ok = questionCorrect(question);
    const answer = questionValue(question);
    if (question.type === "multi") {
      question.numbers.forEach((number, index) => { if (answer[index]) submitted[number] = answer[index]; });
    } else if (String(answer).trim()) submitted[question.number] = String(answer).trim();
    if (ok) { correct += question.type === "multi" ? question.numbers.length : 1; checkedIds.push(...(question.type === "multi" ? question.numbers : [question.number])); }
    const key = question.type === "multi" ? question.numbers.join(" & ") : question.number;
    const card = elements.workspace.querySelector(`[data-question-card="${CSS.escape(String(key))}"]`);
    const result = elements.workspace.querySelector(`[data-result-q="${CSS.escape(String(key))}"]`);
    if (card) card.dataset.state = ok ? "correct" : "wrong";
    if (result) {
      result.textContent = ok ? "✓ 正確！" : "✗ 需要再試。您可修改答案後再次檢查，或使用「顯示答案」。";
      result.hidden = false;
    }
    if (question.type === "gap") {
      const input = elements.workspace.querySelector(`[data-answer-q="${question.number}"]`);
      if (input) input.dataset.state = ok ? "correct" : "wrong";
    }
  });
  const score = elements.workspace.querySelector("[data-part-score]");
  const total = part.questions.reduce((sum, question) => sum + (question.type === "multi" ? question.numbers.length : 1), 0);
  score.textContent = `Part ${part.part}：${correct} / ${total} 題正確`;
  score.hidden = false;
  window.EdmundAnswerSound?.play(correct === total);
  listeningTrophyProgress.record(state.practice,checkedIds).catch(()=>{if(score.isConnected)score.textContent += ' · 獎座進度已儲存於此裝置，請再次檢查以重試雲端同步。';});
  const trophyLesson = trophyLessons().find(l=>l.id==='ielts-listening-practice-'+state.practice);
  if(trophyLesson) horseyTrophies?.celebrate(elements.workspace,trophyLesson,Object.keys(listeningTrophyProgress.answersFor(trophyLesson.id)));
  // This existing rewards endpoint only knows Practice 1. Never overwrite its
  // answers with identically numbered questions from a different practice.
  if (state.practice === 1 && state.token && Object.keys(submitted).length) {
    rpc("eddie_farm_listening_submit", { p_token: state.token, p_answers: submitted }).catch(() => {
      score.textContent += " · Progress could not sync. Check your connection and press Check again.";
    });
  }
}

function showAnswerAnalysis(number, anchor) {
  const dialog = document.querySelector("[data-answer-analysis-dialog]");
  if (!dialog) return;
  window.clearTimeout(analysisHideTimer);
  const analysis = analysisFor(number);
  const timing = state.content.timings.questions[String(number)] || state.content.timings.questions[number] || {};
  dialog.querySelector("[data-analysis-dialog-number]").textContent = `第 ${number} 題`;
  dialog.querySelector("[data-analysis-dialog-answer]").textContent = analysis.answer;
  dialog.querySelector("[data-analysis-dialog-copy]").textContent = analysis.explanation;
  const audioButton = dialog.querySelector("[data-analysis-dialog-audio]");
  if (audioButton) {
    audioButton.dataset.analysisDialogAudio = String(number);
    audioButton.disabled = !Number.isFinite(Number(timing.time));
  }
  const bookmarkButton = dialog.querySelector("[data-analysis-dialog-bookmark]");
  if (bookmarkButton) {
    const itemKey = `practice${state.practice}:analysis:q${number}`;
    bookmarkButton.dataset.bookmarkItem = itemKey;
    bookmarkButton.dataset.bookmarkTitle = `IELTS Listening Practice ${state.practice} · 第 ${number} 題解析`;
    bookmarkButton.dataset.bookmarkDetail = analysis.explanation;
    bookmarkButton.dataset.bookmarkPart = String(timing.part || state.practicePart);
    bookmarkButton.dataset.bookmarkAnchor = `analysis-q${number}`;
    bookmarkButton.dataset.bookmarked = String(state.listeningBookmarks.has(itemKey));
    bookmarkButton.textContent = state.listeningBookmarks.has(itemKey) ? "★ 已收藏解析" : "☆ 收藏解析";
  }
  dialog.hidden = false;
  const rect = anchor.getBoundingClientRect();
  const width = Math.min(480, window.innerWidth - 24);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.max(12, Math.min(window.innerWidth - width - 12, rect.left))}px`;
  dialog.style.top = `${Math.max(12, Math.min(window.innerHeight - dialog.offsetHeight - 12, rect.bottom + 8))}px`;
}

function hideAnswerAnalysis() {
  window.clearTimeout(analysisHideTimer);
  const dialog = document.querySelector("[data-answer-analysis-dialog]");
  if (dialog) dialog.hidden = true;
}

function scheduleAnswerAnalysisHide() {
  window.clearTimeout(analysisHideTimer);
  analysisHideTimer = window.setTimeout(hideAnswerAnalysis, 140);
}

function bindAnswerAnalysisDialogs() {
  const dialog = document.querySelector("[data-answer-analysis-dialog]");
  elements.workspace.querySelectorAll("[data-official-answer]").forEach((button) => {
    button.addEventListener("mouseenter", () => showAnswerAnalysis(Number(button.dataset.analysisQ), button));
    button.addEventListener("focus", () => showAnswerAnalysis(Number(button.dataset.analysisQ), button));
    button.addEventListener("mouseleave", scheduleAnswerAnalysisHide);
    button.addEventListener("blur", scheduleAnswerAnalysisHide);
  });
  if (dialog) {
    dialog.onmouseenter = () => window.clearTimeout(analysisHideTimer);
    dialog.onmouseleave = hideAnswerAnalysis;
  }
}

function bindTranscriptSync(partNumber) {
  const audio = document.querySelector(`audio[data-audio-part="${partNumber}"]`);
  const host = elements.workspace.querySelector(`[data-transcript-part="${partNumber}"]`);
  if (!audio || !host) return;
  const lines = [...host.querySelectorAll("[data-transcript-line]")];
  const timingPart = state.content.timings.parts[String(partNumber)] || state.content.timings.parts[partNumber] || {};
  const authoredLines = Array.isArray(timingPart.lines) && timingPart.lines.length === lines.length ? timingPart.lines : [];
  const hasTiming = index => Number.isFinite(authoredLines[index]?.start) && Number.isFinite(authoredLines[index]?.end);
  lines.forEach((line, index) => {
    if(hasTiming(index)){line.dataset.start=authoredLines[index].start;line.dataset.end=authoredLines[index].end;}
    line.insertAdjacentHTML('beforeend', `<div class="transcript-row-actions">${hasTiming(index) ? `<time>${formatAudioTime(authoredLines[index].start)} – ${formatAudioTime(authoredLines[index].end)}</time>` : '<small>此行暫未有可用的錄音時間。</small>'}<button type="button" class="secondary-button" data-replay-row="${index}" ${!hasTiming(index) ? 'disabled' : ''}>▶ 只重聽這一行</button><button type="button" class="secondary-button" data-record-row="${index}" ${!hasTiming(index) ? 'disabled' : ''}>● 朗讀練習</button></div>`);
  });
  const activate = () => {
    if (!state.syncHighlights || !authoredLines.length) {
      lines.forEach((line) => line.classList.remove("is-current"));
      return;
    }
    const time = Number(audio.currentTime) || 0;
    const index = authoredLines.findIndex((range) => Number.isFinite(range.start) && time >= range.start && time < range.end);
    lines.forEach((line, lineIndex) => line.classList.toggle("is-current", lineIndex === index));
  };
  if (audio.listeningSyncHandler) audio.removeEventListener('timeupdate', audio.listeningSyncHandler);
  audio.listeningSyncHandler = activate;
  audio.addEventListener("timeupdate", activate);
  host.addEventListener("click", (event) => {
    const line = event.target.closest("[data-transcript-line]");
    if (!line || event.target.closest("button")) return;
    const index = Number(line.dataset.transcriptLine);
    if (!hasTiming(index)) return;
    const startTime = authoredLines[index].start;
    audio.currentTime = startTime;
    audio.play().catch(() => {});
  });
  host.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-transcript-line]")) {
      event.preventDefault();
      event.target.click();
    }
  });
}

function updateTranscriptSyncControls() {
  document.querySelectorAll("[data-toggle-transcript-sync]").forEach((button) => {
    button.setAttribute("aria-pressed", String(state.syncHighlights));
    button.textContent = `同步高亮：${state.syncHighlights ? "開" : "關"}`;
  });
  if (!state.syncHighlights) document.querySelectorAll("[data-transcript-line], [data-dse-transcript-line]").forEach((line) => line.classList.remove("is-current"));
}

function playQuestionCue(number) {
  const timing = state.content.timings.questions[String(number)] || state.content.timings.questions[number];
  if (!timing) return showToast("這題的錄音時間仍在整理中。");
  const partNumber = Number(timing.part);
  if (partNumber !== state.practicePart) renderPracticePart(partNumber);
  const audio = document.querySelector(`audio[data-audio-part="${partNumber}"]`);
  if (!audio) return showToast("暫時未能載入這一段錄音。");
  audio.currentTime = Math.max(0, Number(timing.time) - 15);
  audio.playbackRate = state.speed;
  audio.play().catch(() => showToast("請先在頁面中按一下，再開始播放。"));
  updateFloatingAudio(audio);
}

function playDseQuestionCue(year, task, number) {
  const row = getDseGuide(year)?.analysis?.[number];
  const start = dseAnswerReplayStart(row?.audioTime);
  if (start === null || row.task !== task || state.dseYear !== year) return showToast("這題的錄音時間仍在整理中。");
  if (state.dseTask !== task) renderDseTask(task);
  const audio = elements.dseWorkspace.querySelector(`audio[data-dse-audio-task="${task}"]`);
  if (!audio) return showToast("暫時未能載入這一段錄音，請稍後再試。");
  document.querySelectorAll('audio').forEach(other => { if (other !== audio) other.pause(); });
  const seek = () => {
    if (!audio.isConnected || state.dseYear !== year || state.dseTask !== task) return;
    audio.currentTime = Number.isFinite(audio.duration) ? Math.min(start, Math.max(0, audio.duration - .1)) : start;
  };
  if (audio.readyState < 1) audio.addEventListener('loadedmetadata', seek, {once: true});
  try { seek(); } catch { /* Safari can defer seeking until metadata is ready. */ }
  audio.playbackRate = state.speed;
  audio.play().catch(() => showToast("錄音暫時未能播放，請稍後再按一次播放。"));
  updateFloatingAudio(audio);
}

function formatAudioTime(value) {
  const seconds = Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : 0;
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function selectedAudio() {
  if (state.view === "dse" && DSE_CONTENT.has(state.dseYear)) return elements.dseWorkspace?.querySelector(`audio[data-dse-audio-task="${state.dseTask}"]`) || null;
  return document.querySelector(`audio[data-audio-part="${state.practicePart}"]`);
}

function setFloatingAudioPart(partNumber) {
  const player = document.querySelector("[data-floating-audio]");
  if (!player) return;
  const audio = selectedAudio();
  const dseActive = Boolean(audio) && state.view === "dse" && DSE_CONTENT.has(state.dseYear) && Number(partNumber) >= 1 && Number(partNumber) <= 4;
  const ieltsActive = Boolean(audio) && state.content && state.view === "practice" && Number(partNumber) >= 1 && Number(partNumber) <= 4;
  player.hidden = !(dseActive || ieltsActive);
  player.querySelector("[data-floating-part]").textContent = dseActive ? `${state.dseYear} · Task ${partNumber}` : `Part ${partNumber}`;
  player.querySelectorAll("button, input").forEach((control) => { control.disabled = !audio; });
  boost.sync();
  updateFloatingAudio(audio);
}

function updateFloatingAudio(audio = selectedAudio()) {
  const player = document.querySelector("[data-floating-audio]");
  const isCurrentDse = state.view === "dse" && Number(audio?.dataset.dseAudioTask) === state.dseTask;
  const isCurrentIelts = state.view === "practice" && Number(audio?.dataset.audioPart) === state.practicePart;
  if (!player || !audio || (!isCurrentDse && !isCurrentIelts)) return;
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  const range = player.querySelector("[data-floating-seek]");
  range.max = String(duration || 1);
  if (!range.matches(":active")) range.value = String(current);
  player.querySelector("[data-floating-toggle]").textContent = audio.paused ? "▶ 播放" : "❚❚ 暫停";
  player.querySelector("[data-floating-time]").textContent = `${formatAudioTime(current)} / ${formatAudioTime(duration)}`;
}

async function openPractice(practice, part = 0, options = {}) {
  const number = Number(practice);
  if (!registeredPractices.has(number)) return;
  const requestedQuestion = Number(options.question ?? new URL(location.href).searchParams.get('question'));
  pauseAllAudio();
  saveCurrentAnswers();
  state.practice = number;
  state.content = null;
  state.practicePart = Number(part) >= 1 && Number(part) <= 4 ? Number(part) : 1;
  state.visibleAnswerParts.clear();
  state.visibleAnswerQuestions.clear();
  elements.workspace.replaceChildren();
  elements.workspace.hidden = true;
  document.querySelector('[data-floating-audio]').hidden = true;
  hideAnswerAnalysis();
  state.requestedPart = Number(part) >= 1 && Number(part) <= 4 ? Number(part) : 0;
  if (options.update !== false) {
    updateRoute("ielts", state.practice, state.requestedPart);
    if (requestedQuestion >= 1 && requestedQuestion <= 40) {
      const url = new URL(location.href); url.searchParams.set('question', requestedQuestion); history.replaceState(null, '', url);
    }
  }
  elements.practiceTitle.textContent = `Practice ${state.practice}`;
  boost.reset();
  boost.release(elements.trackGrid);
  elements.trackGrid.innerHTML = "";
  setCatalogueStatus("正在載入錄音…");
  showView("practice");
  try {
    const [content] = await Promise.all([loadPractice(number), loadAudioCatalogue()]);
    if (state.practice !== number || state.view !== 'practice') return;
    state.content = content;
    const available = [1, 2, 3, 4].filter((partNumber) => state.tracks.has(`${state.practice}:${partNumber}`)).length;
    renderTrackCards();
    renderPracticeWorkspace();
    if (available === 4) setCatalogueStatus("四段錄音已準備好。", "ready");
    else setCatalogueStatus(`已找到 ${available}/4 段錄音；缺少的 Part 已在下方清楚標示。`, "warning");
    if (requestedQuestion >= (state.practicePart-1)*10+1 && requestedQuestion <= state.practicePart*10) {
      const group = content.parts.find(p=>p.part===state.practicePart).questions.find(q=>(q.numbers||[q.number]).includes(requestedQuestion));
      const key = group?.numbers?.join(' & ') || String(requestedQuestion);
      const target = elements.workspace.querySelector(`[data-question-card="${key}"]`) || elements.workspace.querySelector(`[data-answer-q="${requestedQuestion}"]`)?.closest('td,label');
      if (target) { target.classList.add('qtf-target'); target.tabIndex=-1; window.setTimeout(()=>{target.scrollIntoView({behavior:'smooth',block:'center'});target.focus({preventScroll:true});},150); }
    } else if (state.requestedPart) window.setTimeout(() => document.querySelector(`[data-track-part="${state.requestedPart}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  } catch (error) {
    console.warn("Listening catalogue failed", error);
    if (state.practice !== number || state.view !== 'practice') return;
    setCatalogueStatus(error?.message || "暫時未能載入練習。", "error");
    elements.catalogueStatus.insertAdjacentHTML('beforeend', ` <button class="secondary-button" data-open-practice="${number}">重試</button>`);
    renderTrackCards();
    renderPracticeWorkspace();
  }
}

function pauseAllAudio() {
  study.stopReplay();
  document.querySelectorAll("audio").forEach((audio) => audio.pause());
}

boost.bind(document.querySelector("[data-row-audio]"));
const study = createListeningStudy({ state, rpc, escapeHtml, showView, updateRoute, pauseAllAudio, loadAudioCatalogue, toast: showToast, openPractice });
const dseStudy = createDseStudy({state, escapeHtml, playCue: playDseQuestionCue});
document.querySelectorAll('[data-listening-search]').forEach(root=>mountListeningSearch(root,{
  onOpen(entry){
    if(entry.section==='dse'){
      pauseAllAudio();openDseYear(entry.year,entry.part);
      elements.dseWorkspace.scrollIntoView({behavior:'smooth',block:'start'});
    }else void openPractice(entry.practice,entry.part);
  }
}));

document.addEventListener("click", (event) => {
  if (handleMazeClick(event.target, state.dseAnswers)) {
    updateDseProgress();
    return;
  }
  const bookmark = event.target.closest("[data-bookmark-word], [data-bookmark-item]");
  if (bookmark) {
    event.preventDefault();
    event.stopPropagation();
    void setListeningBookmark(bookmark);
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  if (button.matches("[data-password-toggle]")) {
    const input = elements.loginForm.elements.password;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "隱藏" : "顯示";
    button.setAttribute("aria-pressed", String(show));
  } else if (button.matches("[data-logout]")) logout();
  else if (button.matches("[data-home]")) openDashboard();
  else if (button.matches("[data-back-ielts]")) openSection("ielts");
  else if (button.matches("[data-back-dse-years]")) backToDseYears();
  else if (button.matches("[data-dse-retry-guide]")) void ensureDseGuide(state.dseYear);
  else if (button.matches("[data-dse-task-tab]")) {
    const task = Number(button.dataset.dseTaskTab);
    if (state.dseYear === 2016 && state.dseLayout === 'digital') state.dse2016Page = DSE_2016_TASK_PAGES[task][0];
    state.dseFocusQuestion = 0;
    updateRoute("dse", 0, 0, state.dseYear, task);
    renderDseTask(task);
  }
  else if (button.matches('[data-toggle-dse-layout]')) {
    state.dseLayout = state.dseLayout === 'digital' ? 'custom' : 'digital';
    if (state.dseLayout === 'digital' && state.dseYear === 2016) state.dse2016Page = DSE_2016_TASK_PAGES[state.dseTask][0];
    renderDseTask(state.dseTask);
  }
  else if (button.matches('[data-check-dse-task]')) checkDseTaskAnswers();
  else if (button.matches("[data-part-tab]")) renderPracticePart(Number(button.dataset.partTab));
  else if (button.matches("[data-toggle-translation]")) {
    const showing = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(showing));
    button.textContent = showing ? "隱藏中文翻譯" : "顯示中文翻譯";
    elements.workspace.querySelectorAll("[data-zh]").forEach((item) => { item.hidden = !showing; });
  }
  else if (button.matches("[data-check-part]")) markPartAnswers();
  else if (button.matches("[data-show-part-answers]")) togglePartAnswers();
  else if (button.matches("[data-reveal-answer-q]")) toggleQuestionAnswer(Number(button.dataset.revealAnswerQ));
  else if (button.matches("[data-toggle-transcript-sync]")) {
    state.syncHighlights = !state.syncHighlights;
    updateTranscriptSyncControls();
    selectedAudio()?.dispatchEvent(new Event("timeupdate"));
    showToast(`錄音稿同步高亮已${state.syncHighlights ? "開啟" : "關閉"}。`);
  }
  else if (button.matches("[data-analysis-dialog-close]")) hideAnswerAnalysis();
  else if (button.matches("[data-analysis-dialog-audio]")) playQuestionCue(Number(button.dataset.analysisDialogAudio));
  else if (button.matches("[data-floating-toggle]")) {
    const audio = selectedAudio();
    if (audio?.paused) audio.play().catch(() => showToast("請先在頁面中按一下，再開始播放。")); else audio?.pause();
  }
  else if (button.matches("[data-floating-back]")) {
    const audio = selectedAudio();
    if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5);
  }
  else if (button.matches("[data-floating-forward]")) {
    const audio = selectedAudio();
    if (audio) audio.currentTime = Math.min(Number.isFinite(audio.duration) ? audio.duration : audio.currentTime + 5, audio.currentTime + 5);
  }
  else if (button.dataset.openSection) openSection(button.dataset.openSection);
  else if (button.dataset.openPractice) openPractice(Number(button.dataset.openPractice));
  else if (button.dataset.openDseYear) openDseYear(Number(button.dataset.openDseYear));
});

document.addEventListener("change", (event) => {
  const select = event.target;
  if (select.matches("[data-multi-group]") && select.checked) {
    const selected = [...document.querySelectorAll(`[data-multi-group="${CSS.escape(select.dataset.multiGroup)}"]:checked`)];
    if (selected.length > 2) {
      select.checked = false;
      showToast("這組題目只可選擇兩項。");
    }
    return;
  }
  if (select.matches("[data-sort]")) {
    state.sort = select.value === "desc" ? "desc" : "asc";
    savePreference("edmund-listening-sort", state.sort);
    renderPracticeGrid();
  } else if (select.matches("[data-dse-sort]")) {
    state.dseSort = select.value === "asc" ? "asc" : "desc";
    savePreference("edmund-listening-dse-sort", state.dseSort);
    renderDseYearGrid();
  } else if (select.matches("[data-speed-part], [data-dse-speed], [data-floating-speed]")) {
    state.speed = normalizeSpeed(select.value);
    savePreference("edmund-listening-speed", state.speed);
    document.querySelectorAll("audio[data-audio-part], audio[data-dse-audio-task]").forEach((audio) => {
      audio.defaultPlaybackRate = state.speed;
      audio.playbackRate = state.speed;
    });
    document.querySelectorAll("[data-speed-part], [data-dse-speed], [data-floating-speed]").forEach((control) => { control.value = String(state.speed); });
    showToast(`播放速度已設為 ${state.speed}×`);
  } else if (select.matches("[data-text-scale]")) {
    state.textScale = normalizeTextScale(select.value);
    savePreference("edmund-listening-text-scale", state.textScale);
    elements.workspace.style.setProperty("--listening-text-scale", "1");
    showToast(`練習文字已調整為 ${state.textScale}×`);
  }
});

document.addEventListener("input", (event) => {
  if (handleNativeInput(event.target, document, state.dseAnswers, showToast)) {
    updateDseProgress();
    return;
  }
  if (event.target.matches("[data-dse-answer-q]")) {
    const number = Number(event.target.dataset.dseAnswerQ);
    let value;
    if (event.target.type === "checkbox") {
      const limit = Number(event.target.dataset.dseChoiceLimit);
      if (limit && document.querySelectorAll(`input[type="checkbox"][data-dse-answer-q="${number}"]:checked`).length > limit) {
        event.target.checked = false;
        showToast(`最多選擇 ${limit} 項。`);
      }
      value = [...document.querySelectorAll(`input[type="checkbox"][data-dse-answer-q="${number}"]:checked`)].map((input) => input.value).join(",");
    } else if (event.target.type === "radio") {
      value = event.target.checked ? event.target.value : state.dseAnswers.get(number) || "";
    } else value = event.target.value;
    state.dseAnswers.set(number, value);
    elements.dseWorkspace.querySelectorAll(`[data-dse-answer-q="${number}"]`).forEach(input => {
      delete input.dataset.state;
      input.closest('.digital-paper-answer,.digital-paper-choices')?.removeAttribute('data-state');
    });
    const score = elements.dseWorkspace.querySelector('[data-dse-paper-score]');
    if (score) score.hidden = true;
    if (state.dseYear && !saveOriginalAnswers(state.user?.id,state.dseAnswers,state.dseYear)) showToast("答案未能儲存於此瀏覽器；請保留此頁。");
    updateDseProgress();
    return;
  }
  if (event.target.matches("[data-floating-seek]")) {
    const audio = selectedAudio();
    if (audio) audio.currentTime = Number(event.target.value) || 0;
  }
});

elements.loginForm.addEventListener("submit", handleLogin);

async function initialise() {
  if (new URL(location.href).searchParams.get('section') === 'admin') {
    setConnection('管理員登入', 'online');
    await study.restoreAdmin();
    return;
  }
  setConnection("正在連接", "checking");
  try {
    await ensureSupabaseSession();
    setConnection("已連線", "online");
  } catch (error) {
    console.warn("Listening data initialization failed", error);
    setConnection("連線失敗", "error");
  }
  if (await restoreSession()) {
    setConnection("已安全連接", "online");
    await loadListeningBookmarks();
    openRequestedRoute();
  } else {
    showView("login", { scroll: false });
  }
}

initialise();

mountListeningTypes(document.querySelector('[data-listening-types]'), (practice, part, question) => openPractice(practice, part, {question}));
mountDseListeningTypes(document.querySelector('[data-dse-listening-types]'), (year, task, question) => openDseYear(year, task, {question}));

window.EdmundListeningTools={audio:selectedAudio,context:()=>state.view==='dse'?{system:'listening',section:'DSE',year:state.dseYear,part:state.dseTask,url:`listening-system.html?section=dse&year=${state.dseYear}&task=${state.dseTask}`}:{system:'listening',section:'IELTS',practice:state.practice,part:state.practicePart,url:`listening-system.html?practice=${state.practice}&part=${state.practicePart}`}};

for (const selector of ['[data-row-player]', '[data-floating-audio]']) {
  const panel = document.querySelector(selector);
  mountFloatingWindow(panel, { dragHandle:panel?.querySelector('div'), minHeight:180 });
}
