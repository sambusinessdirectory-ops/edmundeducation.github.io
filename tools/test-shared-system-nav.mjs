import { sharedNavCss, sharedNavJs } from "./shared-nav-release.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const scriptSource = fs.readFileSync(path.join(root, "shared-system-nav.js"), "utf8");
const cssSource = fs.readFileSync(path.join(root, "shared-system-nav.css"), "utf8");

test("the night-return message explicitly stays white over its dark background", () => {
  assert.match(cssSource, /\.edmund-night-return #edmund-night-return-title\s*\{\s*color:\s*#fff;\s*\}/);
});

test("successful student login sound follows a real login submission", () => {
  assert.ok(fs.statSync(path.join(root, "shared-student-login-success.mp3")).size < 50_000);
  assert.match(scriptSource, /shared-student-login-success\.mp3\?v=20261118-1/);
  assert.match(scriptSource, /document\.addEventListener\("submit", watchStudentLoginSubmission, true\)/);
  assert.match(scriptSource, /bridgeStudentSession\(normalized, true\);\s*completePendingStudentLoginSound\(normalized\)/);
  assert.doesNotMatch(scriptSource, /restorePersistentDeviceSession[\s\S]*?playSuccessfulStudentLoginSound\(\)/);
});

test("the supplied wrong-password sound survives the first audio-unlock race", () => {
  const wrongLoginSound = path.join(root, "ui-sounds", "wrong-login.mp3");
  assert.ok(fs.statSync(wrongLoginSound).size > 0);
  assert.ok(fs.statSync(wrongLoginSound).size < 50_000);
  assert.match(scriptSource, /const WRONG_LOGIN_SOUND = "\/ui-sounds\/wrong-login\.mp3";/);
  assert.match(scriptSource, /armWrongLoginSound\(\);\s*const attempt = \{ form \};/);
  assert.match(scriptSource, /wrongLoginPlayer\.volume = 0;[\s\S]*?wrongLoginPlayer\.play\(\)/);
  assert.match(scriptSource, /wrongLoginPlayer\.currentTime = 0;\s*wrongLoginPlayer\.volume = 1;\s*const attempt = wrongLoginPlayer\.play\(\)/);
  assert.match(scriptSource, /let priming = false;/);
  assert.match(scriptSource, /playing \|\| priming \|\| !queue\.length/);
  assert.match(scriptSource, /priming = false;\s*playNext\(\);/);
  assert.doesNotMatch(scriptSource, /UklGRigAAABXQVZF/, "the too-short four-sample unlock clip must not return");
});

class MemoryStorage {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(String(key), String(value)); }
  removeItem(key) { this.values.delete(String(key)); }
}

function navigationRuntime() {
  const sessionStorage = new MemoryStorage();
  const localStorage = new MemoryStorage();
  const location = {
    href: "https://edmundeducation.com/spelling-system.html",
    origin: "https://edmundeducation.com",
    protocol: "https:",
    pathname: "/spelling-system.html",
    search: "",
    assign() {},
    reload() {}
  };
  const document = {
    activeElement: null,
    readyState: "loading",
    addEventListener() {},
    createElement(tagName) {
      assert.equal(tagName, "audio");
      return {
        addEventListener() {},
        pause() {},
        play() { return Promise.resolve(); }
      };
    },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
  const events = [];
  const window = {
    addEventListener() {},
    dispatchEvent(event) { events.push(event.type); return true; },
    document,
    sessionStorage,
    localStorage,
    clearTimeout,
    location,
    matchMedia() { return { matches: false }; },
    setInterval() {},
    setTimeout
  };
  vm.runInNewContext(scriptSource, {
    CustomEvent: class { constructor(type) { this.type = type; } },
    Image: class {},
    URL,
    URLSearchParams,
    console,
    document,
    location,
    window,
    clearTimeout,
    setTimeout
  }, { filename: "shared-system-nav.js" });
  return { api: window.EdmundSystemNav, localStorage, sessionStorage, events };
}

function read(storage, key) {
  return JSON.parse(storage.getItem(key) || "null");
}

test("wardrobe listeners are notified on student changes and logout, not unchanged saves", () => {
  const {api, events} = navigationRuntime();
  const student = {id:'student-one',token:'token-one',name:'One',role:'student'};
  api.rememberStudentSession(student);
  api.rememberStudentSession(student);
  api.rememberStudentSession({...student,id:'student-two',token:'token-two',name:'Two'});
  api.forgetStudentSession();
  assert.deepEqual(events, Array(3).fill('edmund-student-session-change'));
});

test("shared student login safely bridges every Flashcard-token portal", () => {
  const { api, sessionStorage } = navigationRuntime();
  assert.equal(api.rememberStudentSession({
    token: "11111111-1111-4111-8111-111111111111",
    id: "22222222-2222-4222-8222-222222222222",
    name: "Student One",
    role: "student",
    access: { ielts: true, bookmarks: false }
  }), true);

  assert.equal(read(sessionStorage, "edmund-student-progress-session-v1").token, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmundSpeakingSessionV1").token, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmund-listening-session-v1").token, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmund-writing-submission-session-v1").token, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmund-sentence-structure-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-idiom-system-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-proverb-system-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-phrasal-verb-system-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-dse-paper3-analysis-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-speaking-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-written-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-rhetorical-speaking-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-rhetorical-writing-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-professional-message-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-common-expression-business-speaking-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-quotes-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-english-joke-collection-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-argument-learning-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-fragmented-reading-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-song-appreciation-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-precise-language-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-false-friends-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-english-in-shows-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-ted-talk-english-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-learning-portal-poem-english-session-v1").name, "Student One");
  assert.equal(read(sessionStorage, "edmund-schedule-session-v1").studentToken, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmundModelEssayDownloadSession").sessionToken, "11111111-1111-4111-8111-111111111111");
  assert.equal(read(sessionStorage, "edmund-excellent-learning-session-v1").token, "11111111-1111-4111-8111-111111111111");
  assert.equal(sessionStorage.getItem("edmundFlashcardSession"), null);
  assert.equal(read(sessionStorage, "edmund-universal-student-session-v1").access, undefined);
});

test("switching students overwrites compatible sessions without borrowing permissions", () => {
  const { api, sessionStorage } = navigationRuntime();
  api.rememberStudentSession({
    token: "11111111-1111-4111-8111-111111111111",
    name: "Student One",
    role: "student",
    access: { ielts: true }
  });
  api.rememberStudentSession({
    token: "33333333-3333-4333-8333-333333333333",
    name: "Student Two",
    role: "student"
  });
  assert.equal(read(sessionStorage, "edmund-student-progress-session-v1").name, "Student Two");
  assert.equal(read(sessionStorage, "edmundSpeakingSessionV1").name, "Student Two");
  assert.equal(sessionStorage.getItem("edmundFlashcardSession"), null);
  assert.equal(read(sessionStorage, "edmund-universal-student-session-v1").access, undefined);
});

test("a newer universal student replaces stale target-portal student state", () => {
  const { api, sessionStorage } = navigationRuntime();
  sessionStorage.setItem("edmundSpeakingSessionV1", JSON.stringify({
    token: "11111111-1111-4111-8111-111111111111",
    name: "Student A",
    role: "student"
  }));
  sessionStorage.setItem("edmund-universal-student-session-v1", JSON.stringify({
    token: "22222222-2222-4222-8222-222222222222",
    name: "Student B",
    role: "student"
  }));
  assert.equal(api.getStudentSession().name, "Student B");
  api.bridgeStudentSession();
  assert.equal(read(sessionStorage, "edmundSpeakingSessionV1").name, "Student B");
});

test("student logout removes the universal and app-specific browser sessions", () => {
  const { api, localStorage, sessionStorage } = navigationRuntime();
  api.rememberStudentSession({
    token: "11111111-1111-4111-8111-111111111111",
    name: "Student One",
    role: "student",
    access: { ielts: true }
  });
  localStorage.setItem("edmundWritingSession", JSON.stringify({ name: "Student One", role: "student" }));
  api.forgetStudentSession();
  [
    "edmund-universal-student-session-v1",
    "edmund-student-progress-session-v1",
    "edmundFlashcardSession",
    "edmund-writing-submission-session-v1",
    "edmundSpeakingSessionV1",
    "edmund-listening-session-v1",
    "edmund-sentence-structure-session-v1",
    "edmund-idiom-system-session-v1",
    "edmund-proverb-system-session-v1",
    "edmund-phrasal-verb-system-session-v1",
    "edmund-dse-paper3-analysis-session-v1",
    "edmund-song-appreciation-session-v1",
    "edmund-learning-portal-false-friends-session-v1",
    "edmund-learning-portal-english-in-shows-session-v1",
    "edmund-learning-portal-ted-talk-english-session-v1",
    "edmund-learning-portal-poem-english-session-v1",
    "edmund-common-expression-speaking-session-v1",
    "edmund-common-expression-written-session-v1",
    "edmund-common-expression-rhetorical-speaking-session-v1",
    "edmund-common-expression-rhetorical-writing-session-v1",
    "edmund-common-expression-professional-message-session-v1",
    "edmund-common-expression-business-speaking-session-v1",
    "edmund-schedule-session-v1",
    "edmundModelEssayDownloadSession",
    "edmund-excellent-learning-session-v1"
  ].forEach(key => assert.equal(sessionStorage.getItem(key), null));
  assert.equal(localStorage.getItem("edmundWritingSession"), null);
});

test("student bridging and logout never overwrite active admin sessions", () => {
  const { api, localStorage, sessionStorage } = navigationRuntime();
  const adminSessions = {
    "edmund-student-progress-session-v1": { name: "Progress Admin", role: "admin", token: "admin-progress" },
    edmundFlashcardSession: { name: "Student Preview", role: "student", impersonatedByAdmin: true },
    "edmund-writing-submission-session-v1": { name: "Submission Admin", role: "admin", token: "admin-submission" },
    edmundSpeakingSessionV1: { name: "Speaking Admin", role: "admin", token: "admin-speaking" },
    "edmund-sentence-structure-session-v1": { name: "Sentence Admin", role: "admin", token: "admin-sentence" },
    "edmund-idiom-system-session-v1": { name: "Idiom Admin", role: "admin", token: "admin-idiom" },
    "edmund-proverb-system-session-v1": { name: "Proverb Admin", role: "admin", token: "admin-proverb" },
    "edmund-phrasal-verb-system-session-v1": { name: "Phrasal Verb Admin", role: "admin", token: "admin-phrasal" },
    "edmund-dse-paper3-analysis-session-v1": { name: "Paper 3 Admin", role: "admin", token: "admin-paper3" },
    "edmund-song-appreciation-session-v1": { name: "Song Admin", role: "admin", token: "admin-song" },
    "edmund-schedule-session-v1": { name: "Schedule Admin", role: "admin", adminToken: "admin-schedule" },
    edmundModelEssayDownloadSession: { name: "Download Admin", role: "admin", adminToken: "admin-download" }
  };
  Object.entries(adminSessions).forEach(([key, value]) => sessionStorage.setItem(key, JSON.stringify(value)));
  localStorage.setItem("edmundWritingSession", JSON.stringify({ name: "Writing Preview", role: "student", impersonatedByAdmin: true }));

  api.rememberStudentSession({
    token: "11111111-1111-4111-8111-111111111111",
    name: "Student One",
    role: "student",
    access: { ielts: true }
  });
  api.forgetStudentSession();

  Object.entries(adminSessions).forEach(([key, value]) => assert.deepEqual(read(sessionStorage, key), value));
  assert.deepEqual(read(localStorage, "edmundWritingSession"), { name: "Writing Preview", role: "student", impersonatedByAdmin: true });
});

test("all established student portals load the shared accessible switcher", () => {
  const pages = {
    "student-progress.html": "progress",
    "flashcards.html": "flashcards",
    "writing-practice.html": "writing",
    "writing-submission.html": "writing-submission",
    "speaking-system.html": "speaking",
    "listening-system.html": "listening",
    "sentence-structure.html": "sentence",
    "idiom-system.html": "idioms",
    "proverb-system.html": "proverbs",
    "phrasal-verb-system.html": "phrasal-verbs",
    "dse-paper3-analysis.html": "dse-paper3-analysis",
    "ielts-reading-analysis.html": "ielts-reading-analysis",
    "schedule-system.html": "schedule",
    "model-essay-downloads.html": "downloads",
    "video-class.html": "video-class",
    "parent-communication.html": "parent-communication",
    "common-expression-speaking.html": "common-expression-speaking",
    "common-expression-written.html": "common-expression-written",
    "common-expression-rhetorical-speaking.html": "common-expression-rhetorical-speaking",
    "common-expression-rhetorical-writing.html": "common-expression-rhetorical-writing",
    "common-expression-professional-message.html": "common-expression-professional-message",
    "common-expression-business-speaking.html": "common-expression-business-speaking",
    "song-appreciation.html": "song-appreciation",
    "excellent-learning-system.html": "excellent-learning"
  };
  Object.entries(pages).forEach(([file, system]) => {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    assert.match(html, sharedNavCss);
    assert.match(html, sharedNavJs, `${file} must load the latest shared navigation JavaScript release`);
    assert.match(html, new RegExp(`data-edmund-system-switcher data-system="${system}"`));
    assert.match(html, /data-system-switcher-trigger aria-label="開啟 EdmundEducation 系統快速切換"/);
  });
});

test("every portal with the shared switcher loads one consistent navigation CSS and JS release", () => {
  const { api } = navigationRuntime();
  for (const system of Array.from(api.systems)) {
    const html = fs.readFileSync(path.join(root, system.href), "utf8");
    if (!html.includes("data-edmund-system-switcher")) continue;
    assert.match(html, sharedNavCss, `${system.href} must load shared navigation CSS`);
    assert.match(html, sharedNavJs, `${system.href} must load shared navigation JS`);
  }
  const homepage = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(homepage, sharedNavJs);
});

test("every portal can create the shared password control before login and reveal it after login", () => {
  assert.match(scriptSource, /const candidate = studentSessionCandidate\(\)/);
  assert.match(scriptSource, /button\.hidden = !candidate/);
  assert.match(scriptSource, /existing\.hidden = !candidate/);
  assert.doesNotMatch(scriptSource, /if \(!studentSessionCandidate\(\) \|\| document\.querySelector/);
  assert.match(scriptSource, /shared_student_change_password/);
  assert.match(scriptSource, /更改用戶系統 Password/);
});

test("every system header receives one shared account-aware Pomodoro controller", () => {
  const { api } = navigationRuntime();
  assert.equal(api.pomodoro.formatRemaining(61_000), "01:01");
  assert.deepEqual({ ...api.pomodoro.normalizeSettings({ enabled: true, workMinutes: 30, shortBreakMinutes: 7 }) }, {
    enabled: true,
    allowSkipBreak: false,
    workMinutes: 30,
    shortBreakMinutes: 7,
    longBreakMinutes: 25,
    sessionsBeforeLongBreak: 4,
    taskLabel: "英文學習"
  });
  assert.equal(api.pomodoro.nextPhase({
    phase: "work",
    completedSessions: 3,
    settings: { sessionsBeforeLongBreak: 4 }
  }).phase, "long-break");
  assert.match(scriptSource, /function ensurePomodoro\(\)/);
  assert.match(scriptSource, /switcher\.insertAdjacentElement\("afterend", button\)/,
    "the shared header order must be switcher + Homework, then Pomodoro");
  assert.doesNotMatch(cssSource, /\.edmund-pomodoro-header-button\s*\{[^}]*order:\s*-1/s,
    "Pomodoro must not visually jump ahead of the Edmund switcher and Homework shortcut");
  assert.match(scriptSource, /data-edmund-pomodoro-header/);
  assert.match(scriptSource, /data-edmund-pomodoro-dialog/);
  assert.match(scriptSource, /data-edmund-pomodoro-break-lock/);
  assert.match(scriptSource, /edmund-schedule-pomodoro-v1/);
  assert.match(scriptSource, /POMODORO_DEVICE_STORAGE_KEY/);
  assert.match(scriptSource, /function readPortablePomodoroState\(\)/);
  assert.match(scriptSource, /function clearLegacyPomodoroStates\(\)/);
  assert.match(scriptSource, /staleKeys\.forEach\(key => window\.localStorage\.removeItem\(key\)\)/);
  assert.match(scriptSource, /function stopPomodoro\(\)[\s\S]*?endsAt:\s*0[\s\S]*?writePomodoroState\(\)/,
    "stopping must persist a disabled device-level tombstone so refresh cannot revive a stale legacy timer");
  assert.match(scriptSource, /return POMODORO_DEVICE_STORAGE_KEY/,
    "the active Pomodoro must use one stable browser key across login and portal navigation");
  assert.match(scriptSource, /studentSessionCandidate\(\)/);
  assert.match(scriptSource, /window\.addEventListener\("storage"/);
  assert.match(cssSource, /\.edmund-pomodoro-header-button/);
  assert.match(cssSource, /html\.edmund-pomodoro-page-locked/);

  const schedule = fs.readFileSync(path.join(root, "schedule-system.html"), "utf8");
  assert.doesNotMatch(schedule, /data-pomodoro-header|data-pomodoro-dialog|data-pomodoro-break-lock/,
    "Homework must use the shared Pomodoro instead of rendering a duplicate local controller");
});

test("menu behavior covers hover, focus, Escape and click-outside", () => {
  const { api } = navigationRuntime();
  const systemHrefs = Array.from(api.systems, system => system.href);
  assert.equal(new Set(systemHrefs).size, systemHrefs.length);
  assert.ok(systemHrefs.length >= 70, "the shared switcher must retain the complete system catalogue");
  assert.deepEqual(systemHrefs.slice(0, 2), ["question-collection.html", "background-music.html"]);
  for (const href of [
    "country-name-spelling.html", "speech-curation.html", "chip-course.html",
    "junior-exam-prep.html", "junior-quiz-review.html", "news-discussion.html",
    "news-reader.html", "ielts-writing-question-preview.html", "ielts-chart-teaching.html",
    "literary-device.html", "dse-practical-writing.html", "policy-discussion.html",
    "dse-argument-bank.html"
  ]) assert.ok(systemHrefs.includes(href), `${href} must remain available in the shared switcher`);
  const progressSystem = api.systems.find(({ id }) => id === "progress");
  assert.equal(progressSystem?.zh, "全面英文能力發展進度表");
  assert.equal(progressSystem?.en, "Student Progress");
  const proverbSystem = api.systems.find(({ id }) => id === "proverbs");
  assert.equal(proverbSystem?.zh, "(學生使用) 諺語");
  assert.equal(proverbSystem?.en, "學生使用系統");
  const phrasalVerbSystem = api.systems.find(({ id }) => id === "phrasal-verbs");
  assert.equal(phrasalVerbSystem?.zh, "Phrasal Verb 動詞片語");
  assert.equal(phrasalVerbSystem?.en, "學習系統");
  const paper3System = api.systems.find(({ id }) => id === "dse-paper3-analysis");
  assert.equal(paper3System?.zh, "DSE 卷3 綜合能力分析");
  assert.equal(paper3System?.en, "Integrated Skills Analysis");
  assert.match(scriptSource, /pointerenter/);
  assert.match(scriptSource, /event\.pointerType === "mouse"/);
  assert.match(scriptSource, /trigger\.addEventListener\("click"/);
  assert.match(scriptSource, /openSwitcher\(switcher, \{ pinned: true \}\)/);
  assert.match(scriptSource, /switcher\.dataset\.pinned === "true"/);
  assert.match(scriptSource, /focusin/);
  assert.match(scriptSource, /document\.addEventListener\("focusin"/);
  assert.match(scriptSource, /suppressFocusOpen/);
  assert.match(scriptSource, /event\.key !== "Escape"/);
  assert.match(scriptSource, /if \(!switcher\.contains\(event\.target\)\) closeSwitcher/);
  assert.match(scriptSource, /aria-current="page"/);
  assert.doesNotMatch(scriptSource, /target=["']_blank/);
  assert.doesNotMatch(cssSource, /\.edmund-system-switcher:(?:hover|focus-within)\s+\.edmund-system-switcher__menu/, "closed click and Escape state must not be overridden by CSS focus/hover selectors");
  assert.match(cssSource, /max-height:\s*min\(78vh,\s*690px\)/, "the nineteen-link menu must fit small screens");
  assert.match(cssSource, /overflow-y:\s*auto/, "the nineteen-link menu must scroll when needed");
});

test("compact quick switch supports searchable systems and a homework homebase shortcut", () => {
  const { api } = navigationRuntime();
  assert.deepEqual(Array.from(api.searchSystems("flash"), system => system.id), ["flashcards"]);
  assert.deepEqual(Array.from(api.searchSystems("功課"), system => system.id), ["schedule"]);
  assert.deepEqual(Array.from(api.searchSystems("parent communication"), system => system.id), ["parent-communication"]);
  assert.equal(api.searchSystems("definitely missing").length, 0);
  assert.match(scriptSource, /data-system-switcher-search/);
  assert.match(scriptSource, /搜尋中文或英文名稱/);
  assert.match(scriptSource, /filterSwitcherLinks/);
  assert.match(scriptSource, /找到 \$\{matchCount\} 個系統/);
  assert.match(scriptSource, /aria-label="快速返回 - 溫習營地"/);
  assert.match(scriptSource, /href="schedule-system\.html"/);
  assert.match(cssSource, /\.edmund-system-switcher__link\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(cssSource, /\.edmund-system-switcher__homebase/);
});

test("homepage cards 11 through 30 retain their familiar quick-switch themes while newer cards remain catalogued", () => {
  const { api } = navigationRuntime();
  const themedCards = Array.from(api.systems)
    .map(system => system.homepageCard)
    .filter(card => Number.isInteger(card) && card >= 11 && card <= 30)
    .sort((left, right) => left - right);
  assert.deepEqual(themedCards, Array.from({ length: 20 }, (_, index) => index + 11));
  assert.equal(api.systems.find(system => system.id === "schedule")?.homepageCard, 11);
  assert.equal(api.systems.find(system => system.id === "progress")?.homepageCard, 24);
  assert.equal(api.systems.find(system => system.id === "common-expression-business-speaking")?.homepageCard, 30);
  assert.equal(api.systems.find(system => system.id === "video-class")?.homepageCard, undefined);
  assert.equal(api.systems.find(system => system.id === "news-reader")?.homepageCard, 82);
  assert.equal(api.systems.find(system => system.id === "liaison")?.homepageCard, 83);
  assert.equal(api.systems.find(system => system.id === "daily-reading")?.homepageCard, 84);
  assert.equal(api.systems.find(system => system.id === "eddy-review")?.homepageCard, 96);
  for (let card = 11; card <= 30; card += 1) {
    assert.match(cssSource, new RegExp(`data-homepage-card=["']${card}["']`), `homepage card ${card} must have a quick-switch theme`);
  }
  assert.match(scriptSource, /edmund-system-switcher__link--homepage/);
  assert.match(scriptSource, /data-homepage-card/);
});

test("Writing Practice exchanges the shared token without handling a password again", () => {
  const writing = fs.readFileSync(path.join(root, "writing-practice.html"), "utf8");
  const migration = fs.readFileSync(path.join(root, "supabase-universal-system-session.sql"), "utf8");
  assert.match(writing, /writing_student_session_from_flashcard/);
  assert.match(writing, /restoreUniversalStudentSession/);
  assert.match(migration, /flashcard_session_student_id\(p_token\)/);
  assert.match(migration, /revoke all on function public\.writing_student_session_from_flashcard\(uuid\)/);
  assert.match(migration, /grant execute on function public\.writing_student_session_from_flashcard\(uuid\) to authenticated/);
});

test("Flashcards validates the universal token server-side before restoring permissions", () => {
  const flashcards = fs.readFileSync(path.join(root, "flashcards.html"), "utf8");
  const migration = fs.readFileSync(path.join(root, "supabase-universal-system-session.sql"), "utf8");
  assert.match(flashcards, /restoreUniversalFlashcardSession/);
  assert.match(flashcards, /flashcard_student_session_profile/);
  assert.match(flashcards, /access: \{ \.\.\.defaultAccess\(\), \.\.\.\(student\.access \|\| \{\}\) \}/);
  assert.match(flashcards, /currentUser\?\.role !== "student"\s*\|\| currentUser\.impersonatedByAdmin/);
  assert.match(migration, /where session_row\.token = p_token\s+and session_row\.expires_at > now\(\)/);
  assert.match(migration, /revoke all on function public\.flashcard_student_session_profile\(uuid\)/);
  assert.match(migration, /grant execute on function public\.flashcard_student_session_profile\(uuid\) to authenticated/);
  assert.doesNotMatch(scriptSource, /SESSION_KEYS\.flashcards, \{\s*id: universal\.id/);
});

test("a newer universal student cannot be shadowed by an older persisted Writing student", () => {
  const writing = fs.readFileSync(path.join(root, "writing-practice.html"), "utf8");
  assert.match(writing, /function restoredWritingStudentMatches\(shared\)/);
  assert.match(writing, /currentUser\?\.role !== "student" \|\| currentUser\.impersonatedByAdmin/);
  assert.doesNotMatch(writing.match(/function restoredWritingStudentMatches[\s\S]*?\n    \}/)?.[0] || "", /sharedId|writingId/);
  assert.match(writing, /if \(restored && !restoredWritingStudentMatches\(shared\)\)/);
  assert.match(writing, /clearSessionValue\(SESSION_KEY\);\s*restored = false;/);
  assert.match(writing, /currentUser\?\.role === "student" && !currentUser\.impersonatedByAdmin/);
  assert.match(writing, /const refreshed = await restoreUniversalStudentSession\(shared\)/);
  assert.match(writing, /else if \(refreshed === false\)[\s\S]*?forgetStudentSession\(\)/);
});
