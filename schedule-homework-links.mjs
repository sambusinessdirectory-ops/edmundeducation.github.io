const MARKER_PREFIX = "[[@edmund-homework:v1:";
const MARKER_PATTERN = /^\[\[@edmund-homework:v1:([A-Za-z0-9_-]+)\]\]$/gm;
const TAG_MARKER_PREFIX = "[[@edmund-homework-tag:v1:";
const TAG_MARKER_PATTERN = /^\[\[@edmund-homework-tag:v1:([a-z0-9-]+)\]\]$/gm;
export const MAX_HOMEWORK_RESOURCES = 12;
export const SCHEDULE_MESSAGE_MAX_LENGTH = 2000;

export const HOMEWORK_ENTRY_TAGS = Object.freeze([
  Object.freeze({ key: "reluctant", label: "唔想做...", color: "#ab12e6", textColor: "#ffffff" }),
  Object.freeze({ key: "favourite", label: "我最喜愛功課", color: "#ff3473", textColor: "#25182b" }),
  Object.freeze({ key: "teacher-added", label: "老師新加", color: "#920909", textColor: "#ffffff" }),
  Object.freeze({ key: "well-done", label: "Well done!", color: "#ffd591", textColor: "#25182b" }),
  Object.freeze({ key: "break-15", label: "每15分鐘休息一次", color: "#a1ff80", textColor: "#25182b" }),
  Object.freeze({ key: "prepare-materials", label: "準備材料", color: "#32cd32", textColor: "#143714" }),
  Object.freeze({ key: "hardest-today", label: "本日最難", color: "#7f1734", textColor: "#ffffff" }),
  Object.freeze({ key: "easiest-today", label: "本日最簡單", color: "#74c9f1", textColor: "#173b51" })
]);

const HOMEWORK_ENTRY_TAG_BY_KEY = new Map(HOMEWORK_ENTRY_TAGS.map((tag) => [tag.key, tag]));

export const HOMEWORK_RESOURCE_TYPES = Object.freeze([
  Object.freeze({type:"logic-reading",trigger:"Logic Reading",label:"Logic Reading",color:"#176f67"}),
  Object.freeze({
    type: "dse-practical-writing",
    trigger: "DSE Practical Writing",
    aliases: Object.freeze(["DSE 實用文"]),
    label: "DSE Practical Writing",
    pickerTitle: "選擇 DSE 實用文學習或練習",
    pickerNoun: "DSE 實用文項目",
    color: "#8f3028"
  }),
  Object.freeze({ type: "ielts-question-types", trigger: "IELTS Question Types", label: "IELTS Question Types", color: "#5b6364" }),
  Object.freeze({ type: "flashcards", trigger: "Flash Cards", label: "Flash Cards", color: "#3f73d8" }),
  Object.freeze({
    type: "spelling",
    trigger: "Spelling",
    aliases: Object.freeze(["Spelling System", "拼寫"]),
    label: "Spelling",
    pickerTitle: "選擇 Spelling 模組及卡片模式",
    pickerNoun: "拼寫模組",
    color: "#244a7a"
  }),
  Object.freeze({ type: "fill-blanks", trigger: "Fill in the blanks", label: "Fill in the blanks", color: "#e49a31" }),
  Object.freeze({
    type: "model-essay-memorization",
    trigger: "memorization model essay",
    label: "Model Essay Memorization",
    pickerTitle: "選擇範文背誦練習",
    pickerNoun: "範文背誦練習",
    color: "#a3473b"
  }),
  Object.freeze({
    type: "writing-submission",
    trigger: "Submission Writing",
    aliases: Object.freeze(["Writing Submission"]),
    label: "Writing Submission",
    color: "#b75ac7"
  }),
  Object.freeze({ type: "idiom", trigger: "Idiom", label: "Idiom", color: "#e65b3d" }),
  Object.freeze({ type: "proverb", trigger: "Proverb", label: "Proverb", color: "#94613c" }),
  Object.freeze({ type: "phrasal-verb", trigger: "Phrasal Verbs", label: "Phrasal Verbs", color: "#31966a" }),
  Object.freeze({ type: "speaking", trigger: "Speaking", label: "Speaking", color: "#2b9caf" }),
  Object.freeze({ type: "sentence-structure", trigger: "Sentence Structure", label: "Sentence Structure", color: "#6e62c9" }),
  Object.freeze({
    type: "reading-comprehension",
    trigger: "Reading Comprehension",
    aliases: Object.freeze(["IELTS Reading Exercise"]),
    label: "Reading Comprehension",
    pickerTitle: "選擇 DSE / IELTS Reading 閱讀理解練習",
    pickerNoun: "閱讀理解練習",
    color: "#176f67"
  }),
  Object.freeze({ type: "reading-analysis", trigger: "Answer Analysis - IELTS Reading", label: "Answer Analysis - IELTS Reading", color: "#8b5fbf" }),
  Object.freeze({
    type: "video-class-series",
    trigger: "Series Video Class",
    label: "Series Video Class",
    pickerTitle: "選擇官方 Video Class 系列",
    pickerNoun: "官方影片系列",
    color: "#ef4f78"
  }),
  Object.freeze({
    type: "video-class-video",
    trigger: "Video Video Class",
    label: "Video Video Class",
    pickerTitle: "選擇官方 Video Class 影片",
    pickerNoun: "官方課堂影片",
    color: "#c84167"
  }),
  Object.freeze({ type: "model-essay-download", trigger: "DSE Writing Part A Download", label: "DSE Writing Part A Download", color: "#d08b3e" }),
  Object.freeze({
    type: "download-material",
    trigger: "Download materials",
    aliases: Object.freeze(["Download material", "Downloads"]),
    label: "Download materials",
    pickerTitle: "選擇 Download materials 下載檔案",
    pickerNoun: "下載檔案",
    color: "#5b86d6"
  }),
  Object.freeze({ type: "common-expression", trigger: "Common Expression", label: "Common Expression", color: "#7b65c8" }),
  Object.freeze({ type: "listening", trigger: "IELTS Listening", label: "IELTS Listening", color: "#218e9b" }),
  Object.freeze({
    type: "dse-reading-comprehension",
    trigger: "DSE Reading Comprehension",
    label: "DSE Reading Comprehension",
    pickerTitle: "選擇 DSE Reading 閱讀理解練習",
    pickerNoun: "DSE 閱讀理解練習",
    color: "#176f67"
  }),
  Object.freeze({
    type: "dse-listening",
    trigger: "DSE Listening",
    label: "DSE Listening",
    pickerTitle: "選擇 DSE Listening 年份及 Task",
    pickerNoun: "DSE 聆聽 Task",
    color: "#218e9b"
  }),
  Object.freeze({
    type: "polysemy",
    trigger: "Polysemy",
    label: "Polysemy",
    pickerTitle: "選擇 Polysemy 一詞多義課程",
    pickerNoun: "Polysemy 課程",
    color: "#173e48"
  }),
  Object.freeze({
    type: "native-english",
    trigger: "Native English",
    aliases: Object.freeze(["Natural English"]),
    label: "Native English",
    pickerTitle: "選擇 Native English 自然英文課程",
    pickerNoun: "Native English 課程",
    color: "#81543d"
  }),
  Object.freeze({
    type: "advanced-native",
    trigger: "Advanced Native English",
    label: "Advanced Native English",
    pickerTitle: "選擇 Advanced Native 高級自然英文課程",
    pickerNoun: "Advanced Native 課程",
    color: "#65477f"
  }),
  Object.freeze({
    type: "synonym",
    trigger: "Synonyms",
    aliases: Object.freeze(["Synonym", "Synonym System"]),
    label: "Synonyms",
    pickerTitle: "選擇 Synonyms 同義詞模組",
    pickerNoun: "同義詞模組",
    color: "#244a7a"
  }),
  Object.freeze({ type: "grammar", trigger: "Grammar", aliases: Object.freeze(["Grammar Practice"]), label: "Grammar", pickerTitle: "選擇語法模組或題目", pickerNoun: "語法練習", color: "#244a7a" }),
  Object.freeze({ type: "error-identification", trigger: "Error Identification", aliases: Object.freeze(["Error Identifier", "Proofreading"]), label: "Error Identification", pickerTitle: "選擇 Module 或 Passage Mode", pickerNoun: "校對模式", color: "#754e82" }),
  Object.freeze({ type: "junior-exam-prep", trigger: "Junior Exam Prep", aliases: Object.freeze(["Jayden Homework", "Jayden Exam Prep"]), label: "Junior Exam Prep", pickerTitle: "選擇 Jayden 的考試溫習模組或文章", pickerNoun: "考試溫習", color: "#244e65" }),
  Object.freeze({ type: "song-appreciation", trigger: "Song appreciation", label: "Song appreciation", pickerTitle: "選擇歌曲教學模組", pickerNoun: "歌曲", color: "#d92364" }),
  Object.freeze({ type: "learning-portal", trigger: "Learning Portal", label: "Learning Portal", color: "#356f9f" })
]);

const TYPE_BY_NAME = new Map(HOMEWORK_RESOURCE_TYPES.map((item) => [item.type, item]));
const ALLOWED_PAGES_BY_TYPE = Object.freeze({
  "song-appreciation": Object.freeze(["/song-appreciation.html"]),
  "dse-practical-writing": Object.freeze(["/dse-practical-writing.html"]),
  "ielts-question-types": Object.freeze(["/ielts-writing-question-preview.html"]),
  flashcards: Object.freeze(["/flashcards.html"]),
  spelling: Object.freeze(["/spelling-system.html"]),
  "fill-blanks": Object.freeze(["/writing-practice.html"]),
  "model-essay-memorization": Object.freeze(["/essay-memorization.html"]),
  "writing-submission": Object.freeze(["/writing-submission.html"]),
  idiom: Object.freeze(["/idiom-system.html"]),
  proverb: Object.freeze(["/proverb-system.html"]),
  "phrasal-verb": Object.freeze(["/phrasal-verb-system.html"]),
  "logic-reading": Object.freeze(Array.from({length:6},(_,i)=>`/reading-logic-module-${i+1}.html`)),
  speaking: Object.freeze(["/speaking-system.html"]),
  "sentence-structure": Object.freeze(["/sentence-structure.html"]),
  "reading-comprehension": Object.freeze(["/reading-comprehension.html"]),
  "dse-reading-comprehension": Object.freeze(["/reading-comprehension.html"]),
  "reading-analysis": Object.freeze(["/ielts-reading-analysis.html"]),
  "video-class-series": Object.freeze(["/video-class.html"]),
  "video-class-video": Object.freeze(["/video-class.html"]),
  "model-essay-download": Object.freeze(["/model-essay-downloads.html"]),
  "download-material": Object.freeze(["/model-essay-downloads.html"]),
  "common-expression": Object.freeze([
    "/common-expression-speaking.html",
    "/common-expression-written.html",
    "/common-expression-rhetorical-speaking.html",
    "/common-expression-rhetorical-writing.html",
    "/common-expression-professional-message.html",
    "/common-expression-business-speaking.html"
  ]),
  listening: Object.freeze(["/listening-system.html"]),
  "dse-listening": Object.freeze(["/listening-system.html"]),
  polysemy: Object.freeze(["/polysemy-lab.html"]),
  "native-english": Object.freeze(["/natural-english.html"]),
  "advanced-native": Object.freeze(["/advanced-native.html"]),
  synonym: Object.freeze(["/synonyms-system.html"]),
  grammar: Object.freeze(["/grammar-system.html"]),
  "error-identification": Object.freeze(["/error-identifier-system.html"]),
  "junior-exam-prep": Object.freeze(["/junior-exam-prep.html"]),
  "learning-portal": Object.freeze([
    "/abbreviation-system.html",
    "/adults-stories-system.html",
    "/childrens-stories-system.html",
    "/cre-system.html",
    "/homonomy-system.html",
    "/mock-exam-system.html",
    "/teens-stories-system.html",
    "/thematic-vocabulary-learning-system.html",
    "/quotes-system.html",
    "/grammar-system.html",
    "/collocation-system.html",
    "/irregular-verb-system.html",
    "/thematic-vocabulary-system.html",
    "/part-of-speech-system.html",
    "/synonyms-system.html",
    "/error-identifier-system.html",
    "/learning-roadmap.html",
    "/spelling-system.html",
    "/reading-logic-system.html",
    "/translation-skills-system.html",
    "/business-school-system.html",
    "/complex-questions-system.html",
    "/leisurely-reading.html",
    "/english-humour-speaking.html",
    "/english-humour-writing.html",
    "/english-joke-collection.html"
  ])
});

export const HOMEWORK_HOT_KEY_REFERENCE = Object.freeze(
  HOMEWORK_RESOURCE_TYPES.map((definition) => Object.freeze({
    type: definition.type,
    trigger: definition.trigger,
    aliases: Object.freeze([...(definition.aliases || [])]),
    label: definition.label,
    color: definition.color,
    pages: Object.freeze([...(ALLOWED_PAGES_BY_TYPE[definition.type] || [])])
  }))
);
const DOWNLOAD_CATALOG_KEYS = Object.freeze([
  "dse-writing-part-a",
  "dse-writing-part-b",
  "task1",
  "task2",
  "speaking",
  "reading-passage-1",
  "reading-passage-2",
  "reading-passage-3",
  "listening"
]);
const DOWNLOAD_CATALOG_KEY_SET = new Set(DOWNLOAD_CATALOG_KEYS);
const EXPECTED_PARAMETERS_BY_PAGE = Object.freeze({
  "/song-appreciation.html": Object.freeze(["song"]),
  "/dse-practical-writing.html": Object.freeze(["mode", "item"]),
  "/flashcards.html": Object.freeze(["deck"]),
  "/writing-practice.html": Object.freeze(["exercise"]),
  "/essay-memorization.html": Object.freeze(["essay"]),
  "/writing-submission.html": Object.freeze(["exercise", "manualTopic", "speakingTopic"]),
  "/idiom-system.html": Object.freeze(["lesson"]),
  "/proverb-system.html": Object.freeze(["lesson"]),
  "/phrasal-verb-system.html": Object.freeze(["lesson"]),
  "/speaking-system.html": Object.freeze(["exercise", "exam", "mode"]),
  "/sentence-structure.html": Object.freeze(["lesson"]),
  "/reading-comprehension.html": Object.freeze(["article"]),
  "/ielts-reading-analysis.html": Object.freeze(["article"]),
  "/video-class.html": Object.freeze([]),
  "/model-essay-downloads.html": Object.freeze(["catalog", "item"]),
  "/common-expression-speaking.html": Object.freeze(["lesson"]),
  "/common-expression-written.html": Object.freeze(["lesson"]),
  "/common-expression-rhetorical-speaking.html": Object.freeze(["lesson"]),
  "/common-expression-rhetorical-writing.html": Object.freeze(["lesson"]),
  "/common-expression-professional-message.html": Object.freeze(["lesson"]),
  "/common-expression-business-speaking.html": Object.freeze(["lesson"]),
  "/listening-system.html": Object.freeze(["section", "practice", "part"]),
  "/polysemy-lab.html": Object.freeze(["module"]),
  "/natural-english.html": Object.freeze(["module"]),
  "/advanced-native.html": Object.freeze(["module"]),
  "/synonyms-system.html": Object.freeze(["module"]),
  "/abbreviation-system.html": Object.freeze([]),
  "/adults-stories-system.html": Object.freeze([]),
  "/childrens-stories-system.html": Object.freeze([]),
  "/cre-system.html": Object.freeze([]),
  "/homonomy-system.html": Object.freeze([]),
  "/mock-exam-system.html": Object.freeze([]),
  "/teens-stories-system.html": Object.freeze([]),
  "/thematic-vocabulary-learning-system.html": Object.freeze([]),
  "/quotes-system.html": Object.freeze([]),
  "/grammar-system.html": Object.freeze([]),
  "/junior-exam-prep.html": Object.freeze([]),
  "/collocation-system.html": Object.freeze([]),
  "/irregular-verb-system.html": Object.freeze([]),
  "/thematic-vocabulary-system.html": Object.freeze([]),
  "/part-of-speech-system.html": Object.freeze([]),
  "/error-identifier-system.html": Object.freeze([]),
  "/learning-roadmap.html": Object.freeze([]),
  "/spelling-system.html": Object.freeze(["deck", "mode"]),
  "/reading-logic-system.html": Object.freeze([]),
  "/translation-skills-system.html": Object.freeze([]),
  "/business-school-system.html": Object.freeze([]),
  "/complex-questions-system.html": Object.freeze([]),
  "/leisurely-reading.html": Object.freeze([]),
  "/english-humour-speaking.html": Object.freeze([]),
  "/english-humour-writing.html": Object.freeze([]),
  "/english-joke-collection.html": Object.freeze([])
});

function encodeBase64Url(value) {
  const bytes = new TextEncoder().encode(String(value));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value) {
  const normalized = String(value).replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(binary, (character) => character.charCodeAt(0)));
}

function spellingHomeworkIdentity(parsed) {
  if (parsed.pathname !== "/spelling-system.html") return null;
  const deck = parsed.searchParams.get("deck") || "";
  const mode = parsed.searchParams.get("mode") || "";
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/i.test(deck) || !["standard", "ordered", "random", "range"].includes(mode)) return null;
  const expected = mode === "random"
    ? ["deck", "mode", "count"]
    : mode === "range"
      ? ["deck", "mode", "start", "count"]
      : ["deck", "mode"];
  const actual = [...parsed.searchParams.keys()];
  if (new Set(actual).size !== actual.length || actual.length !== expected.length || actual.some((key) => !expected.includes(key))) return null;
  const positive = (key) => /^[1-9]\d{0,3}$/.test(parsed.searchParams.get(key) || "") ? Number(parsed.searchParams.get(key)) : 0;
  const count = ["random", "range"].includes(mode) ? positive("count") : 0;
  const start = mode === "range" ? positive("start") : 0;
  if ((mode === "random" && !count) || (mode === "range" && (!start || !count))) return null;
  const suffix = mode === "random" ? `${mode}:${count}` : mode === "range" ? `${mode}:${start}:${count}` : mode;
  const canonical = new URLSearchParams({ deck, mode });
  if (mode === "range") canonical.set("start", String(start));
  if (["random", "range"].includes(mode)) canonical.set("count", String(count));
  return Object.freeze({ id: `spelling:${deck}:${suffix}`, href: `spelling-system.html?${canonical.toString()}` });
}

export function normalizeHomeworkResource(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const type = String(value.type || "");
  if (!TYPE_BY_NAME.has(type)) return null;
  const id = String(value.id || "").trim().slice(0, 240);
  const label = String(value.label || "").replace(/\s+/g, " ").trim().slice(0, 180);
  const idPrefix = type === "flashcards"
    ? "flash"
    : type === "fill-blanks"
      ? "fill"
      : type === "sentence-structure"
        ? "sentence"
        : type === "model-essay-download"
          ? "download"
        : type;
  if (!id || !label || !id.startsWith(`${idPrefix}:`)) return null;

  const url = normalizeHomeworkHref(value.url);
  if (!url) return null;
  const parsed = new URL(url, "https://edmundeducation.com/");
  if (!ALLOWED_PAGES_BY_TYPE[type]?.includes(parsed.pathname)) return null;
  if (type === "spelling" && id !== spellingHomeworkIdentity(parsed)?.id) return null;
  if (type === "advanced-native" && id !== `advanced-native:${parsed.searchParams.get("module")}`) return null;
  if (type === "ielts-question-types" && id !== `ielts-question-types:${parsed.hash.slice(1)}`) return null;
  if (type === "dse-practical-writing") {
    const mode = parsed.searchParams.get("mode");
    const item = parsed.searchParams.get("item");
    if (!["learning", "practice"].includes(mode) || id !== `dse-practical-writing:${mode}:${item}`) return null;
  }
  if (
    (type === "video-class-series" && !parsed.searchParams.get("series"))
    || (type === "video-class-video" && !parsed.searchParams.get("video"))
  ) return null;
  if (
    type === "model-essay-download"
    && parsed.searchParams.get("catalog") !== "dse-writing-part-a"
  ) return null;
  if (
    type === "model-essay-memorization"
    && id !== `${type}:${parsed.searchParams.get("essay")}`
  ) return null;
  const article = parsed.searchParams.get("article") || "";
  const section = parsed.searchParams.get("section") || "";
  if (type === "reading-comprehension" && article.startsWith("dse-")) return null;
  if (type === "dse-reading-comprehension" && (!article.startsWith("dse-") || id !== `${type}:${article}`)) return null;
  if (type === "listening" && section !== "ielts") return null;
  if (type === "dse-listening" && (
    section !== "dse"
    || id !== `${type}:dse-listening-${parsed.searchParams.get("year")}-task-${parsed.searchParams.get("task")}`
  )) return null;
  if (type === "synonym" && id !== `synonym:${parsed.searchParams.get("module")}`) return null;
  if (type === "grammar") {
    const lesson = parsed.searchParams.get("lesson"), view = parsed.searchParams.get("view"), question = parsed.searchParams.get("question");
    if (!lesson || !view) return null;
    if (id !== `grammar:${lesson}:${view === "practice" ? `q${question}` : "curation"}`) return null;
  }
  if (type === "error-identification") {
    const mode = parsed.searchParams.get("mode"), question = parsed.searchParams.get("question"), passage = parsed.searchParams.get("passage");
    if (!["single", "indefinite", "jayden", "relative-clauses", "passage"].includes(mode)) return null;
    const moduleByMode = { single: "module-1", indefinite: "module-2", jayden: "module-3", "relative-clauses": "module-4", passage: "passage" };
    const target = question ? `q${question}` : passage ? `passage-${passage}` : moduleByMode[mode];
    const acceptedIds = [`error-identification:${target}`];
    if (mode === "single" && !question) acceptedIds.push("error-identification:single");
    if (!acceptedIds.includes(id)) return null;
  }
  if (type === "junior-exam-prep") {
    const module = parsed.searchParams.get("module"), question = parsed.searchParams.get("question");
    if (id !== `junior-exam-prep:${module}${question ? `:q${question}` : ""}`) return null;
  }

  return Object.freeze({ id, type, label, url });
}

export function normalizeHomeworkHref(value) {
  let parsed;
  try {
    parsed = new URL(String(value || ""), "https://edmundeducation.com/");
  } catch {
    return null;
  }
  if (parsed.origin !== "https://edmundeducation.com" || parsed.username || parsed.password) return null;
  if (parsed.pathname === "/ielts-writing-question-preview.html") {
    if (parsed.search || !["#task1", "#task2"].includes(parsed.hash)) return null;
    return `ielts-writing-question-preview.html${parsed.hash}`;
  }
  if (parsed.hash) return null;
  if (parsed.pathname === "/spelling-system.html") {
    if (!parsed.search) return "spelling-system.html";
    return spellingHomeworkIdentity(parsed)?.href || null;
  }
  if (/^\/reading-logic-module-[1-6]\.html$/.test(parsed.pathname)) return parsed.search ? null : parsed.pathname.slice(1);
  if (!Object.hasOwn(EXPECTED_PARAMETERS_BY_PAGE, parsed.pathname)) return null;
  if (["/grammar-system.html", "/error-identifier-system.html", "/junior-exam-prep.html"].includes(parsed.pathname)) {
    const keys = [...parsed.searchParams.keys()];
    if (new Set(keys).size !== keys.length) return null;
    const positive = (key, max) => /^[1-9]\d*$/.test(parsed.searchParams.get(key) || "") && Number(parsed.searchParams.get(key)) <= max;
    if (!keys.length) return parsed.pathname === "/junior-exam-prep.html" ? null : parsed.pathname.slice(1);
    if (parsed.pathname === "/grammar-system.html") {
      const lesson = parsed.searchParams.get("lesson"), view = parsed.searchParams.get("view");
      if (!["tense", "articles", "advanced-articles"].includes(lesson) || !["curation", "practice"].includes(view)) return null;
      if (keys.some(key => !["lesson", "view", "question"].includes(key))) return null;
      if (view === "curation" && keys.length !== 2) return null;
      if (view === "practice" && (keys.length !== 3 || !positive("question", 1000000) || (lesson === "advanced-articles" && Number(parsed.searchParams.get("question")) < 151))) return null;
    } else if (parsed.pathname === "/error-identifier-system.html") {
      const mode = parsed.searchParams.get("mode");
      if (!["single", "indefinite", "jayden", "relative-clauses", "passage"].includes(mode)) return null;
      const target = mode === "single" ? "question" : mode === "passage" ? "passage" : "";
      if (!target && keys.length !== 1) return null;
      if (target && (keys.some(key => !["mode", target].includes(key)) || keys.length > 2)) return null;
      if (target && keys.length === 2 && !positive(target, 1000000)) return null;
    } else {
      const module = parsed.searchParams.get("module");
      if (!["dec-exam-prep", "s2-exam-prep-oct-2026", "s2-exam-prep-advanced-tense", "s2-exam-prep-advanced-articles", "s2-exam-prep-advanced-non-tense-non-articles"].includes(module)) return null;
      if (keys.some(key => !["module", "question"].includes(key)) || keys.length > 2) return null;
      if (keys.length === 2 && (["dec-exam-prep", "s2-exam-prep-oct-2026"].includes(module) || !positive("question", 50))) return null;
    }
    return `${parsed.pathname.slice(1)}?${parsed.searchParams.toString()}`;
  }
  if (parsed.pathname === "/video-class.html") {
    const actualParameters = [...parsed.searchParams.keys()];
    if (actualParameters.length !== 1 || !["series", "video"].includes(actualParameters[0])) return null;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(parsed.searchParams.get(actualParameters[0]) || "")) return null;
    return `video-class.html?${parsed.searchParams.toString()}`;
  }
  if (/^\/reading-logic-module-[1-6]\.html$/.test(parsed.pathname)) return parsed.search || parsed.hash ? null : parsed.pathname.slice(1);
  const expectedParameters = EXPECTED_PARAMETERS_BY_PAGE[parsed.pathname];
  const actualParameters = [...parsed.searchParams.keys()];
  // Older Schedule entries linked to the Writing Submission landing page
  // before exercise-specific assignments existed. Keep that exact, queryless
  // route valid so stored markers continue to render, while all new deep links
  // below remain restricted to one allow-listed `exercise` parameter.
  if (parsed.pathname === "/writing-submission.html" && actualParameters.length === 0) {
    return "writing-submission.html";
  }
  if (parsed.pathname === "/synonyms-system.html" && actualParameters.length === 0) {
    return "synonyms-system.html";
  }
  if (parsed.pathname === "/writing-submission.html") {
    if (actualParameters.length !== 1 || !["exercise", "manualTopic", "speakingTopic"].includes(actualParameters[0])) return null;
    const exercise = parsed.searchParams.get("exercise") || "";
    const manualTopic = parsed.searchParams.get("manualTopic") || "";
    const speakingTopic = parsed.searchParams.get("speakingTopic") || "";
    if (speakingTopic && !/^[a-z0-9.-]{1,240}$/.test(speakingTopic)) return null;
    if (exercise && !/^[a-z0-9][a-z0-9._~-]{0,239}$/i.test(exercise)) return null;
    if (manualTopic && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(manualTopic)) return null;
    return `writing-submission.html?${parsed.searchParams.toString()}`;
  }
  if (parsed.pathname === "/speaking-system.html") {
    if (actualParameters.length === 1 && actualParameters[0] === "exercise") {
      const exercise = parsed.searchParams.get("exercise") || "";
      if (!/^[a-z0-9][a-z0-9._~-]{0,239}$/i.test(exercise)) return null;
      return `speaking-system.html?${parsed.searchParams.toString()}`;
    }
    if (actualParameters.length !== 2 || !actualParameters.includes("exam") || !actualParameters.includes("mode")) return null;
    const exam = parsed.searchParams.get("exam") || "";
    const mode = parsed.searchParams.get("mode") || "";
    const allowedModes = exam === "ielts"
      ? new Set(["p1", "p2", "p3", "p1-p2", "p1-p3", "p2-p3"])
      : exam === "dse"
        ? new Set(["dse-combined", "dse-group", "dse-individual"])
        : null;
    if (!allowedModes?.has(mode)) return null;
    return `speaking-system.html?${parsed.searchParams.toString()}`;
  }
  if (parsed.pathname === "/dse-practical-writing.html") {
    if (actualParameters.length !== 2 || !actualParameters.includes("mode") || !actualParameters.includes("item")) return null;
    const mode = parsed.searchParams.get("mode") || "";
    const item = parsed.searchParams.get("item") || "";
    if (!["learning", "practice"].includes(mode) || !/^[a-z0-9][a-z0-9-]{0,79}$/i.test(item)) return null;
    return `dse-practical-writing.html?${parsed.searchParams.toString()}`;
  }
  if (parsed.pathname === "/listening-system.html") {
    const section = parsed.searchParams.get("section");
    const expected = section === "ielts" ? ["section", "practice", "part"]
      : section === "dse" ? ["section", "year", "task"] : [];
    if (actualParameters.length !== 3 || expected.some((key) => !parsed.searchParams.get(key))
      || actualParameters.some((key) => !expected.includes(key))) return null;
    const first = Number(parsed.searchParams.get(section === "ielts" ? "practice" : "year"));
    const second = Number(parsed.searchParams.get(section === "ielts" ? "part" : "task"));
    if (!Number.isSafeInteger(first) || !Number.isSafeInteger(second) || second < 1 || second > 4) return null;
    if (section === "ielts" && (first < 1 || first > 20)) return null;
    if (section === "dse" && (first < 2012 || first > 2026)) return null;
    return `listening-system.html?${parsed.searchParams.toString()}`;
  }
  if (actualParameters.length !== expectedParameters.length) return null;
  if (expectedParameters.some((key) => !parsed.searchParams.get(key))) return null;
  if (actualParameters.some((key) => !expectedParameters.includes(key))) return null;
  if (parsed.pathname === "/model-essay-downloads.html") {
    if (!DOWNLOAD_CATALOG_KEY_SET.has(parsed.searchParams.get("catalog") || "")) return null;
    if (!/^[a-f0-9]{16}$/i.test(parsed.searchParams.get("item") || "")) return null;
  }
  if (parsed.pathname === "/essay-memorization.html") {
    if (!/^[a-z0-9-]+:[1-9]\d*$/i.test(parsed.searchParams.get("essay") || "")) return null;
  }
  if (parsed.pathname.startsWith("/common-expression-")) {
    if (!/^common-expression-\d+$/i.test(parsed.searchParams.get("lesson") || "")) return null;
  }
  if (parsed.pathname === "/reading-comprehension.html") {
    if (!/^(?:p[123]-\d{3}(?:-[a-z0-9]+)*|dse-20(?:1[2-9]|2[0-6])-(?:a|b1|b2))$/i.test(parsed.searchParams.get("article") || "")) return null;
  }
  if (parsed.pathname === "/advanced-native.html" && !/^advanced-native-[0-9]{3,4}$/.test(parsed.searchParams.get("module") || "")) return null;
  if (["/polysemy-lab.html", "/natural-english.html", "/advanced-native.html", "/synonyms-system.html"].includes(parsed.pathname)) {
    if (!/^[a-z0-9][a-z0-9-]{0,79}$/i.test(parsed.searchParams.get("module") || "")) return null;
  }
  const query = parsed.searchParams.toString();
  return `${parsed.pathname.slice(1)}${query ? `?${query}` : ""}`;
}

function cleanVisibleMessage(value) {
  const resources = [];
  const seen = new Set();
  const tags = [];
  const seenTags = new Set();
  const withoutResources = String(value || "").replace(MARKER_PATTERN, (marker, payload) => {
    try {
      const resource = normalizeHomeworkResource(JSON.parse(decodeBase64Url(payload)));
      if (!resource || seen.has(resource.id)) return marker;
      seen.add(resource.id);
      resources.push(resource);
      return "";
    } catch {
      return marker;
    }
  });
  const text = withoutResources.replace(TAG_MARKER_PATTERN, (marker, key) => {
    const tag = HOMEWORK_ENTRY_TAG_BY_KEY.get(String(key || ""));
    if (!tag || seenTags.has(tag.key)) return marker;
    seenTags.add(tag.key);
    tags.push(tag);
    return "";
  });
  return {
    text: text.replace(/\n{3,}/g, "\n\n").trim(),
    resources,
    tags
  };
}

export function parseScheduleMessage(value) {
  return cleanVisibleMessage(value);
}

export function serializeScheduleMessage(text, resources = [], tags = []) {
  const clean = cleanVisibleMessage(text).text;
  const normalized = [];
  const seen = new Set();
  for (const rawResource of Array.isArray(resources) ? resources : []) {
    const resource = normalizeHomeworkResource(rawResource);
    if (!resource || seen.has(resource.id)) continue;
    seen.add(resource.id);
    normalized.push(resource);
    if (normalized.length >= MAX_HOMEWORK_RESOURCES) break;
  }
  const markers = normalized.map((resource) => `${MARKER_PREFIX}${encodeBase64Url(JSON.stringify(resource))}]]`);
  const normalizedTags = [];
  const seenTags = new Set();
  for (const rawTag of Array.isArray(tags) ? tags : []) {
    const key = typeof rawTag === "string" ? rawTag : String(rawTag?.key || "");
    const tag = HOMEWORK_ENTRY_TAG_BY_KEY.get(key)
      || HOMEWORK_ENTRY_TAGS.find((candidate) => candidate.label === key);
    if (!tag || seenTags.has(tag.key)) continue;
    seenTags.add(tag.key);
    normalizedTags.push(tag);
  }
  const tagMarkers = normalizedTags.map((tag) => `${TAG_MARKER_PREFIX}${tag.key}]]`);
  return [clean, ...markers, ...tagMarkers].filter(Boolean).join("\n\n");
}

function boundaryBefore(value, index) {
  return index === 0 || /[\s,.;:!?，。；：！？()（）\[\]{}]/.test(value[index - 1]);
}

export function homeworkAutocomplete(value, cursor = String(value || "").length) {
  const text = String(value || "");
  const end = Math.max(0, Math.min(text.length, Number(cursor) || 0));
  const before = text.slice(0, end);
  const candidates = [];
  HOMEWORK_RESOURCE_TYPES.forEach((definition, priority) => {
    const triggers = [definition.trigger, ...(Array.isArray(definition.aliases) ? definition.aliases : [])];
    triggers.forEach((trigger, aliasPriority) => {
      for (let length = trigger.length; length >= 1; length -= 1) {
        const typed = before.slice(-length);
        const start = end - length;
        if (!boundaryBefore(before, start) || typed.toLocaleLowerCase("en") !== trigger.slice(0, length).toLocaleLowerCase("en")) continue;
        candidates.push({ ...definition, trigger, typed, remainder: trigger.slice(length), start, end, priority, aliasPriority });
        break;
      }
    });
  });
  return candidates.sort((left, right) => (
    right.typed.length - left.typed.length
    || left.priority - right.priority
    || left.aliasPriority - right.aliasPriority
  ))[0] || null;
}

export function acceptHomeworkAutocomplete(value, selectionStart, selectionEnd, completion) {
  const text = String(value || "");
  if (!completion || completion.start < 0 || completion.end > text.length) return null;
  const end = Number.isInteger(selectionEnd) ? selectionEnd : Number(selectionStart) || completion.end;
  const next = `${text.slice(0, completion.start)}${completion.trigger}${text.slice(end)}`;
  const cursor = completion.start + completion.trigger.length;
  return { value: next, cursor, start: completion.start, end: cursor, type: completion.type, trigger: completion.trigger };
}

export function insertHomeworkResourceTitle(value, replacement, label) {
  const text = String(value || "");
  const title = String(label || "").replace(/\s+/g, " ").trim();
  if (!title) return { value: text, cursor: text.length, inserted: false };

  const start = Number(replacement?.start);
  const end = Number(replacement?.end);
  const trigger = String(replacement?.trigger || "");
  const validReplacement = Number.isInteger(start)
    && Number.isInteger(end)
    && start >= 0
    && end >= start
    && end <= text.length
    && trigger
    && text.slice(start, end).toLocaleLowerCase("en") === trigger.toLocaleLowerCase("en");
  if (validReplacement) {
    return {
      value: `${text.slice(0, start)}${title}${text.slice(end)}`,
      cursor: start + title.length,
      inserted: true
    };
  }
  if (text.split(/\r?\n/).some((line) => line.trim() === title)) {
    return { value: text, cursor: text.length, inserted: false };
  }
  const separator = !text || /\n$/.test(text) ? "" : "\n";
  return {
    value: `${text}${separator}${title}`,
    cursor: text.length + separator.length + title.length,
    inserted: true
  };
}

export function homeworkResourceDisplayTitle(value) {
  const resource = value && typeof value === "object" ? value : null;
  const definition = TYPE_BY_NAME.get(String(resource?.type || ""));
  const label = String(resource?.label || "").replace(/\s+/g, " ").trim();
  if (!definition || !label) return label;
  const prefix = definition.label;
  const normalizedLabel = label.toLocaleLowerCase("en");
  const normalizedPrefix = prefix.toLocaleLowerCase("en");
  const nextCharacter = label.slice(prefix.length, prefix.length + 1);
  if (
    normalizedLabel.startsWith(normalizedPrefix)
    && (!nextCharacter || /[\s\-–—:：/·]/.test(nextCharacter))
  ) return label;
  return `${prefix} - ${label}`;
}

export function fullHomeworkTriggerAtCursor(value, cursor = String(value || "").length) {
  const completion = homeworkAutocomplete(value, cursor);
  return completion && completion.remainder === "" ? completion : null;
}

function homeworkResourceOrdinal(resource) {
  const raw = resource?.ordinal;
  if (raw === null || raw === undefined || raw === "" || typeof raw === "boolean") return null;
  const ordinal = Number(raw);
  return Number.isSafeInteger(ordinal) && ordinal >= 0 ? ordinal : null;
}

export function filterHomeworkResources(catalog, type, query = "", limit = 60) {
  const normalizedQuery = String(query || "").normalize("NFKC").trim().toLocaleLowerCase("en");
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const matches = (Array.isArray(catalog) ? catalog : []).filter((resource) => {
    const resourceType = resource?.type;
    if (resourceType !== type && !(type === "reading-comprehension" && resourceType === "dse-reading-comprehension")) return false;
    const normalizedOrdinal = homeworkResourceOrdinal(resource);
    const ordinal = normalizedOrdinal === null ? "" : String(normalizedOrdinal);
    const prompt = Array.isArray(resource?.questionPrompt) ? resource.questionPrompt.join(" ") : "";
    const imageAlt = Array.isArray(resource?.questionImages)
      ? resource.questionImages.map((image) => image?.alt || "").join(" ")
      : "";
    const haystack = `${ordinal} ${resource.label || ""} ${resource.detail || ""} ${resource.id || ""} ${prompt} ${imageAlt}`.normalize("NFKC").toLocaleLowerCase("en");
    return tokens.every((token) => haystack.includes(token));
  });
  if (/^\d+$/.test(normalizedQuery)) {
    const collator = new Intl.Collator(["zh-Hant", "en"], { numeric: true, sensitivity: "base" });
    matches.sort((left, right) => {
      const leftOrdinal = homeworkResourceOrdinal(left);
      const rightOrdinal = homeworkResourceOrdinal(right);
      const leftHasOrdinal = leftOrdinal !== null;
      const rightHasOrdinal = rightOrdinal !== null;
      const leftOrdinalText = leftHasOrdinal ? String(leftOrdinal) : "";
      const rightOrdinalText = rightHasOrdinal ? String(rightOrdinal) : "";
      const leftTier = leftOrdinalText === normalizedQuery ? 0 : leftOrdinalText.includes(normalizedQuery) ? 1 : 2;
      const rightTier = rightOrdinalText === normalizedQuery ? 0 : rightOrdinalText.includes(normalizedQuery) ? 1 : 2;
      return leftTier - rightTier
        || (leftHasOrdinal && rightHasOrdinal ? leftOrdinal - rightOrdinal : Number(rightHasOrdinal) - Number(leftHasOrdinal))
        || collator.compare(String(left.label || ""), String(right.label || ""))
        || collator.compare(String(left.detail || ""), String(right.detail || ""))
        || collator.compare(String(left.id || ""), String(right.id || ""));
    });
  }
  return { total: matches.length, items: matches.slice(0, Math.max(1, Number(limit) || 60)) };
}
