import { appendAuthoredLessons } from "./build-sentence-structure-expansion.mjs";
import { PAPER3_WRITING_TOPICS } from '../paper3-writing-topics.mjs';
import { speakingTopicLabel } from '../writing-speaking-topics.mjs';
import { writingFormats, practiceMissions } from '../dse-practical-writing-data.mjs';
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const toolsDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(toolsDirectory, "..");
const outputArgument = process.argv.indexOf("--output");
const outputPath = outputArgument >= 0 && process.argv[outputArgument + 1]
  ? path.resolve(process.cwd(), process.argv[outputArgument + 1])
  : path.join(root, "homework-resource-catalog.mjs");

const context = () => {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  return sandbox;
};

async function evaluateFiles(files) {
  const sandbox = context();
  for (const file of files) {
    const source = await readFile(path.join(root, file), "utf8");
    vm.runInContext(source, sandbox, { filename: file, timeout: 20_000 });
  }
  return sandbox.window;
}

async function portalDataFiles(htmlFile, pattern) {
  const html = await readFile(path.join(root, htmlFile), "utf8");
  const sources = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)]
    .map((match) => match[1].split("?", 1)[0])
    .filter((source) => !source.includes("://") && pattern.test(source));
  return [...new Set(sources)];
}

function humanizeDeckId(deckId) {
  const preserved = new Map([
    ["dse", "DSE"],
    ["ielts", "IELTS"],
    ["hkfsd", "HKFSD"],
    ["hkpf", "HKPF"],
    ["toeic", "TOEIC"],
    ["toefl", "TOEFL"],
    ["pte", "PTE"],
    ["q", "Question"]
  ]);
  return String(deckId || "")
    .split("/")
    .filter(Boolean)
    .map((part) => {
      const lower = part.toLowerCase();
      if (preserved.has(lower)) return preserved.get(lower);
      if (/^q\d+$/i.test(part)) return part.toUpperCase();
      if (/^\d{4}$/.test(part) || /^\d+(?:\.\d+)*$/.test(part)) return part;
      return part.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    })
    .join(" / ");
}

function compactText(value, limit = 180) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, limit);
}

function straightApostrophes(value) {
  return String(value || "").replaceAll("’", "'");
}

function numericMatch(value, patterns) {
  for (const pattern of patterns) {
    const match = String(value || "").match(pattern);
    const number = Number(match?.[1]);
    if (Number.isSafeInteger(number) && number >= 0) return number;
  }
  return null;
}

function flashcardOrdinal(deckId) {
  const lastSegment = String(deckId || "").split("/").filter(Boolean).at(-1) || "";
  return numericMatch(lastSegment, [
    /(?:^|[-_ ])q(?:uestion)?[-_ ]?(\d+)(?:\D|$)/i,
    /(?:^|[-_ ])practice[-_ ]?(\d+)(?:\D|$)/i,
    /(?:^|[-_ ])exercise[-_ ]?(\d+)(?:\D|$)/i,
    /(?:^|[-_ ])model[-_ ]?essay[-_ ]?(\d+)(?:\D|$)/i,
    /(?:^|\D)(\d{4})(?:\D|$)/,
    /(?:^|\D)(\d+)(?:\D|$)/
  ]);
}

function writingOrdinal(exercise) {
  return numericMatch(exercise?.id, [
    /(?:^|-)model-essay-(\d+)(?:-|$)/i,
    /(?:^|-)q(?:uestion)?-?(\d+)(?:-|$)/i,
    /(?:^|-)exercise-?(\d+)(?:-|$)/i,
    /(?:^|-)composition-?(\d+)(?:-|$)/i,
    /(?:^|\D)(\d{4})(?:\D|$)/,
    /(?:^|\D)(\d+)(?:\D|$)/
  ]);
}

function writingSectionKey(exercise) {
  const id = String(exercise?.id || "").toLowerCase();
  const exam = String(exercise?.exam || "").toLowerCase();
  if (id.startsWith("business-english-") || /business english|商務英語/.test(exam)) return "business-english";
  if (id.startsWith("dse-") || /\bdse\b/.test(exam)) return "dse-writing";
  if (id.startsWith("hkpf-") || id.startsWith("hkfsd-") || /civil servant|government|hkpf|hkfsd/.test(exam)) return "government-writing";
  if (/\bielts\b/.test(exam) || id.includes("ielts")) return "ielts-writing";
  if (/\btoeic\b/.test(exam) || id.includes("toeic")) return "toeic-writing";
  if (/\btoefl\b/.test(exam) || id.includes("toefl")) return "toefl-writing";
  if (/\bpte\b/.test(exam) || id.includes("pte")) return "pte-writing";
  return "";
}

function writingQuestionPrompt(exercise) {
  const prompt = Array.isArray(exercise?.questionPrompt)
    ? exercise.questionPrompt
    : exercise?.questionPrompt
      ? [exercise.questionPrompt]
      : [];
  return prompt.map((line) => String(line || "").trim()).filter(Boolean);
}

function writingQuestionImages(exercise) {
  const images = Array.isArray(exercise?.questionImages) ? exercise.questionImages : [];
  return images.map((image) => {
    if (typeof image === "string") return { src: String(image).trim(), alt: "" };
    return {
      src: String(image?.src || "").trim(),
      alt: compactText(image?.alt || "", 240)
    };
  }).filter((image) => image.src);
}

async function flashcardResources(allFiles) {
  const sandbox = context();
  const coreSource = await readFile(path.join(root, "flashcards-core-data.js"), "utf8");
  vm.runInContext(coreSource, sandbox, {
    filename: "flashcards-core-data.js",
    timeout: 20_000
  });
  vm.runInContext(await readFile(path.join(root, "dse-writing-part-b-topics.js"), "utf8"), sandbox);
  const dataFiles = allFiles
    .filter((file) => file !== "flashcards-core-data.js" && /^flashcards-.*-data\.js$/.test(file))
    .sort();
  for (const file of dataFiles) {
    const source = await readFile(path.join(root, file), "utf8");
    vm.runInContext(source, sandbox, { filename: file, timeout: 20_000 });
  }

  const taskTwoTitles = new Map();
  Object.entries(sandbox.window.EDMUND_IELTS_WRITING_TASK2 || {}).forEach(([type, rows]) => {
    (Array.isArray(rows) ? rows : []).forEach((row) => {
      if (!row?.ref || !row?.question) return;
      taskTwoTitles.set(`ielts/writing/task-2/${type}/${row.ref}`, compactText(row.question, 180));
    });
  });
  const readingTitlesByPassage = new Map([
    ["1", { "Practice 1": "Andrea Palladio - Italian Architect", ...(sandbox.window.EDMUND_IELTS_READING_PASSAGE_1_TITLES || {}) }],
    ["2", { "Practice 1": "Such a Fascinating Game", ...(sandbox.window.EDMUND_IELTS_READING_PASSAGE_2_TITLES || {}) }],
    ["3", { "Practice 1": "ARE WE MANAGING TO DESTROY SCIENCE?", ...(sandbox.window.EDMUND_IELTS_READING_PASSAGE_3_TITLES || {}) }]
  ]);
  const civicsBookOneTitles = new Map([
    ["government/concept-vocabulary/book-1/a-core-policy-group-discussion", "A. Core Policy & Group Discussion 政策及小組討論"],
    ["government/concept-vocabulary/book-1/b-housing-living-conditions", "B. Housing & Living Conditions 房屋及居住環境"],
    ["government/concept-vocabulary/book-1/c-healthcare-mental-health", "C. Healthcare & Mental Health 醫療及精神健康"],
    ["government/concept-vocabulary/book-1/d-elderly-people-carers", "D. Elderly People & Carers 長者及照顧者"],
    ["government/concept-vocabulary/book-1/e-families-children-working-parents", "E. Families, Children & Working Parents 家庭、兒童及在職父母"],
    ["government/concept-vocabulary/book-1/f-jobs-wages-employment", "F. Jobs, Wages & Employment 就業、工資及勞工"],
    ["government/concept-vocabulary/book-1/g-education-young-people", "G. Education & Young People 教育及青年"],
    ["government/concept-vocabulary/book-1/h-transport-getting-around", "H. Transport & Getting Around 交通及市民出行"],
    ["government/concept-vocabulary/book-1/i-welfare-poverty-helping-people-in-need", "I. Welfare, Poverty & Helping People in Need 社會福利、扶貧及支援有需要人士"],
    ["government/concept-vocabulary/book-1/j-cost-of-living-peoples-financial-burden", "J. Cost of Living & People's Financial Burden 生活成本及市民經濟負擔"],
    ["government/concept-vocabulary/book-1/k-environment-everyday-green-living", "K. Environment & Everyday Green Living 環境及日常綠色生活"],
    ["government/concept-vocabulary/book-1/l-scams-online-safety-technology", "L. Scams, Online Safety & Technology 騙案、網絡安全及科技"]
  ]);
  const civicsBookTwoTitles = new Map([
    ["government/concept-vocabulary/book-2/a-core-policy-group-discussion", "A. Core Policy & Group Discussion 政策及小組討論"],
    ["government/concept-vocabulary/book-2/b-housing-living-conditions", "B. Housing & Living Conditions 房屋及居住環境"],
    ["government/concept-vocabulary/book-2/c-healthcare-mental-health", "C. Healthcare & Mental Health 醫療及精神健康"],
    ["government/concept-vocabulary/book-2/d-elderly-people-carers", "D. Elderly People & Carers 長者及照顧者"],
    ["government/concept-vocabulary/book-2/e-families-children-working-parents", "E. Families, Children & Working Parents 家庭、兒童及在職父母"],
    ["government/concept-vocabulary/book-2/f-jobs-wages-employment", "F. Jobs, Wages & Employment 就業、工資及勞工"],
    ["government/concept-vocabulary/book-2/g-education-young-people", "G. Education & Young People 教育及青年"],
    ["government/concept-vocabulary/book-2/h-transport-getting-around", "H. Transport & Getting Around 交通及市民出行"],
    ["government/concept-vocabulary/book-2/i-welfare-poverty-helping-people-in-need", "I. Welfare, Poverty & Helping People in Need 社會福利、扶貧及支援有需要人士"],
    ["government/concept-vocabulary/book-2/j-cost-of-living-peoples-financial-burden", "J. Cost of Living & People’s Financial Burden 生活成本及市民經濟負擔"],
    ["government/concept-vocabulary/book-2/k-environment-everyday-green-living", "K. Environment & Everyday Green Living 環境及日常綠色生活"],
    ["government/concept-vocabulary/book-2/l-scams-online-safety-technology", "L. Scams, Online Safety & Technology 騙案、網絡安全及科技"],
    ["government/concept-vocabulary/book-2/m-economy-tourism-small-businesses", "M. Economy, Tourism & Small Businesses 經濟、旅遊及中小企"],
    ["government/concept-vocabulary/book-2/n-public-safety-emergency-preparedness-building-safety", "N. Public Safety, Emergency Preparedness & Building Safety 公共安全、應急準備及樓宇安全"]
  ]);
  const civicsBookThreeTitles = new Map([
    ["government/concept-vocabulary/book-3/a-core-policy-group-discussion", "A. 政策及小組討論"],
    ["government/concept-vocabulary/book-3/b-housing-living-conditions", "B. 房屋及居住環境"],
    ["government/concept-vocabulary/book-3/c-healthcare-mental-health", "C. 醫療及精神健康"],
    ["government/concept-vocabulary/book-3/d-elderly-people-carers", "D. 長者及照顧者"],
    ["government/concept-vocabulary/book-3/e-families-children-working-parents", "E. 家庭、兒童及在職父母"],
    ["government/concept-vocabulary/book-3/f-jobs-wages-employment", "F. 就業、工資及勞工"],
    ["government/concept-vocabulary/book-3/g-education-young-people", "G. 教育及青年"],
    ["government/concept-vocabulary/book-3/h-transport-getting-around", "H. 交通及市民出行"],
    ["government/concept-vocabulary/book-3/i-welfare-poverty-helping-people-in-need", "I. 社會福利、扶貧及支援有需要人士"],
    ["government/concept-vocabulary/book-3/j-cost-of-living-peoples-financial-burden", "J. 生活成本及市民經濟負擔"],
    ["government/concept-vocabulary/book-3/k-public-safety-emergency-preparedness-building-safety", "K. 公共安全、應急準備及樓宇安全"]
  ]);
  const hkfsdBookOneTitles = new Map([
    ["government/hkfsd/concept-vocabulary/book-1/a-core-fire-service-emergency-fundamentals", "A. Core Fire Service & Emergency Fundamentals 消防及緊急應變基本詞彙"],
    ["government/hkfsd/concept-vocabulary/book-1/b-fire-station-personnel-duty", "B. Fire Station, Personnel & Duty 消防局、人員及值勤"],
    ["government/hkfsd/concept-vocabulary/book-1/c-ppe-breathing-apparatus", "C. PPE & Breathing Apparatus 個人防護裝備及呼吸器"],
    ["government/hkfsd/concept-vocabulary/book-1/d-fire-appliances-emergency-vehicles", "D. Fire Appliances & Emergency Vehicles 消防車輛及緊急車輛"],
    ["government/hkfsd/concept-vocabulary/book-1/e-firefighting-tools-equipment", "E. Firefighting Tools & Equipment 滅火工具及器材"],
    ["government/hkfsd/concept-vocabulary/book-1/f-hoses-hydrants-pumps-water-supply", "F. Hoses, Hydrants, Pumps & Water Supply 消防喉、消防栓、消防泵及供水"],
    ["government/hkfsd/concept-vocabulary/book-1/g-fire-heat-smoke-basic-fire-behaviour", "G. Fire, Heat, Smoke & Basic Fire Behaviour 火、熱、煙及基本火災行為"],
    ["government/hkfsd/concept-vocabulary/book-1/h-buildings-fire-protection-fire-safety", "H. Buildings, Fire Protection & Fire Safety 樓宇、防火系統及消防安全"],
    ["government/hkfsd/concept-vocabulary/book-1/i-fireground-operations-basic-tactics", "I. Fireground Operations & Basic Tactics 火場行動及基本戰術"],
    ["government/hkfsd/concept-vocabulary/book-1/j-search-rescue-casualty-handling", "J. Search, Rescue & Casualty Handling 搜索、救援及傷者處理"],
    ["government/hkfsd/concept-vocabulary/book-1/k-road-traffic-railway-rescue", "K. Road Traffic & Railway Rescue 道路交通及鐵路救援"],
    ["government/hkfsd/concept-vocabulary/book-1/l-ambulance-first-aid-medical-response", "L. Ambulance, First Aid & Medical Response 救護、急救及醫療應變"],
    ["government/hkfsd/concept-vocabulary/book-1/m-communications-mobilising-incident-command", "M. Communications, Mobilising & Incident Command 通訊、調派及事故指揮"],
    ["government/hkfsd/concept-vocabulary/book-1/n-hazardous-materials-chemical-safety", "N. Hazardous Materials & Chemical Safety 危險品及化學安全"]
  ]);
  const hkfsdIncidentReportTitles = new Map([
    ["government/hkfsd/incident-reports/incident-report-3", "HKFSD Incident Report 3 事故報告 3"]
  ]);
  const businessConceptBookOneTitles = new Map([
    ["business-english/business-concepts-standard-response/q1-uncertainty", "Q1 - 你如何理解「不確定性」（uncertainty）對商業決策的影響？"],
    ["business-english/business-concepts-standard-response/q2-inflation-interest-rates-rising-rent-and-rising-wages", "Q2 - 通脹、利率、租金或人工上升，哪一項對企業壓力最大？為甚麼？"],
    ["business-english/business-concepts-standard-response/q3-core-management-capabilities", "Q3 - 管理最核心的三個能力是甚麼？"],
    ["business-english/business-concepts-standard-response/q4-problems-of-micromanagement", "Q4 - 微觀管理（micromanagement）會帶來哪些問題？"],
    ["business-english/business-concepts-standard-response/q5-function-feeling-or-identity", "Q5 - 消費者真正購買的是功能、感受，還是身份認同？"],
    ["business-english/business-concepts-standard-response/q6-what-to-do-or-what-not-to-do", "Q6 - 企業最重要的策略問題，是「做甚麼」還是「不做甚麼」？"],
    ["business-english/business-concepts-standard-response/q7-process-people-or-management", "Q7 - 一間公司執行力差，通常是流程問題、人才問題，還是管理問題？"],
    ["business-english/business-concepts-standard-response/q8-high-ability-but-difficult-to-work-with", "Q8 - 應否聘用高能力但難合作的人？"],
    ["business-english/business-concepts-standard-response/q9-high-profit-and-company-health", "Q9 - 利潤高是否代表公司一定健康？為甚麼？"],
    ["business-english/business-concepts-standard-response/q10-innovation-and-conservatism", "Q10 - 企業為何常說要創新，實際上卻很保守？"]
  ]);

  const sunnyBookPrefix = "custom-setup/sunny-s3-grammar-book";
  const sunnyPagePattern = /^custom-setup\/sunny-s3-grammar-book\/page-([1-9]|[1-3][0-9]|4[0-7])$/;
  const resources = Object.entries(sandbox.window.EDMUND_FLASHCARD_SEED || {})
    .filter(([deckId, cards]) => Array.isArray(cards) && (cards.length > 0 || sunnyPagePattern.test(deckId)))
    .map(([deckId, cards]) => {
      const readingMatch = deckId.match(/^ielts\/reading\/passage-([123])\/(Practice \d+)$/);
      const readingPassage = readingMatch?.[1] || "";
      const readingPractice = readingMatch?.[2] || "";
      const readingTitle = readingTitlesByPassage.get(readingPassage)?.[readingPractice] || "";
      const sunnyPage = sunnyPagePattern.exec(deckId);
      const dseWriting = /^dse\/writing\/part-b\/(20\d{2})\/(Q\d+)$/.exec(deckId);
      const dseWritingTitle = dseWriting ? sandbox.window.EDMUND_DSE_WRITING_PART_B_TITLES?.[dseWriting[1]]?.[dseWriting[2]] : "";
      const exactTitle = (dseWritingTitle ? `DSE Writing Part B ${dseWriting[1]} / ${dseWritingTitle}` : "")
        || (sunnyPage ? `S3 Grammar Book / Page ${sunnyPage[1]} (Sunny)` : "")
        || businessConceptBookOneTitles.get(deckId)
        || hkfsdIncidentReportTitles.get(deckId)
        || hkfsdBookOneTitles.get(deckId)
        || civicsBookThreeTitles.get(deckId)
        || civicsBookTwoTitles.get(deckId)
        || civicsBookOneTitles.get(deckId)
        || taskTwoTitles.get(deckId)
        || (readingPractice && readingTitle
          ? `IELTS / Reading / Passage ${readingPassage} / ${readingPractice} — ${readingTitle}`
          : "");
      return {
        id: `flash:${deckId}`,
        type: "flashcards",
        ordinal: flashcardOrdinal(deckId),
        label: exactTitle || humanizeDeckId(deckId),
        detail: `${humanizeDeckId(deckId)} · ${cards.length} cards`,
        url: `flashcards.html?deck=${encodeURIComponent(deckId)}`
      };
    });
  if (resources.some(resource => resource.id.startsWith(`flash:${sunnyBookPrefix}/`))) {
    resources.push({
      id: `flash:${sunnyBookPrefix}`,
      type: "flashcards",
      ordinal: null,
      label: "S3 Grammar Book (Sunny)",
      detail: "S3 Grammar Book · 47 page decks · Sunny 專屬卡組",
      url: `flashcards.html?deck=${encodeURIComponent(sunnyBookPrefix)}`
    });
  }
  return resources;
}

async function writingResources() {
  const files = await portalDataFiles("writing-practice.html", /^writing-practice-.*-data\.js$/);
  const globals = await evaluateFiles(files);
  const exercises = new Map();
  for (const value of Object.values(globals)) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    for (const exercise of Object.values(value)) {
      if (!exercise?.id || !exercise?.title) continue;
      exercises.set(String(exercise.id), exercise);
    }
  }
  return [...exercises.values()].map((exercise) => ({
    id: `fill:${exercise.id}`,
    type: "fill-blanks",
    ordinal: writingOrdinal(exercise),
    label: compactText(exercise.title),
    detail: compactText([exercise.exam, exercise.taskType].filter(Boolean).join(" · "), 140),
    url: `writing-practice.html?exercise=${encodeURIComponent(exercise.id)}`,
    sectionKey: writingSectionKey(exercise),
    questionPrompt: writingQuestionPrompt(exercise),
    questionImages: writingQuestionImages(exercise)
  }));
}

function writingSubmissionResources(writingPracticeResources) {
  return writingPracticeResources.map((resource) => {
    const exerciseId = String(resource.id || "").replace(/^fill:/, "");
    if (!exerciseId || resource.id !== `fill:${exerciseId}`) {
      throw new Error(`Invalid Writing Practice resource id: ${resource.id || "missing"}`);
    }
    return {
      id: `writing-submission:${exerciseId}`,
      type: "writing-submission",
      ordinal: resource.ordinal,
      label: resource.label,
      detail: compactText(`Writing Submission · ${resource.detail || "Writing Practice"}`, 180),
      url: `writing-submission.html?exercise=${encodeURIComponent(exerciseId)}`,
      sectionKey: resource.sectionKey,
      questionPrompt: resource.questionPrompt,
      questionImages: resource.questionImages
    };
  });
}

async function dseWritingPartADownloadResources() {
  const globals = await evaluateFiles(["dse-writing-part-a-downloads.js"]);
  const items = Array.isArray(globals.EDMUND_DSE_WRITING_PART_A_DOWNLOADS)
    ? globals.EDMUND_DSE_WRITING_PART_A_DOWNLOADS
    : [];
  if (!items.length) throw new Error("DSE Writing Part A download catalogue is empty");
  return items.map((item) => {
    const year = Number(item?.year || item?.number || 0);
    if (!Number.isSafeInteger(year) || year < 2012 || year > 2100 || !item?.id) {
      throw new Error(`Invalid DSE Writing Part A download item: ${JSON.stringify(item)}`);
    }
    return {
      id: `download:dse-writing-part-a:${item.id}`,
      type: "model-essay-download",
      ordinal: year,
      label: `DSE Writing Part A Download - ${year} 5** Model Answer`,
      detail: `DSE Writing Part A · ${year} · PDF Model Answer`,
      url: `model-essay-downloads.html?catalog=dse-writing-part-a&item=${encodeURIComponent(item.id)}`
    };
  });
}

const downloadMaterialSources = Object.freeze([
  Object.freeze({
    file: "dse-writing-part-b-downloads.js",
    globalName: "EDMUND_DSE_WRITING_PART_B_DOWNLOADS",
    catalogKey: () => "dse-writing-part-b",
    sectionLabel: "DSE Writing Part B"
  }),
  Object.freeze({
    file: "dse-writing-part-a-downloads.js",
    globalName: "EDMUND_DSE_WRITING_PART_A_DOWNLOADS",
    catalogKey: () => "dse-writing-part-a",
    sectionLabel: "DSE Writing Part A"
  }),
  Object.freeze({
    file: "ielts-task1-downloads.js",
    globalName: "EDMUND_IELTS_TASK1_DOWNLOADS",
    catalogKey: () => "task1",
    sectionLabel: "IELTS Writing Task 1"
  }),
  Object.freeze({
    file: "ielts-task2-model-essays.js",
    globalName: "EDMUND_MODEL_ESSAYS",
    catalogKey: () => "task2",
    sectionLabel: "IELTS Writing Task 2"
  }),
  Object.freeze({
    file: "ielts-speaking-downloads.js",
    globalName: "EDMUND_IELTS_SPEAKING_DOWNLOADS",
    catalogKey: () => "speaking",
    sectionLabel: "IELTS Speaking"
  }),
  Object.freeze({
    file: "ielts-reading-downloads.js",
    globalName: "EDMUND_IELTS_READING_DOWNLOADS",
    catalogKey: (item) => `reading-passage-${Number(item?.passage)}`,
    sectionLabel: "IELTS Reading"
  }),
  Object.freeze({
    file: "ielts-listening-downloads.js",
    globalName: "EDMUND_IELTS_LISTENING_DOWNLOADS",
    catalogKey: () => "listening",
    sectionLabel: "IELTS Listening"
  })
]);

function downloadMaterialLabel(source, item) {
  const number = Number(item?.year || item?.number || 0);
  const passage = Number(item?.passage || 0);
  const title = compactText(item?.title || String(item?.filename || "").replace(/\.pdf$/i, ""), 180);
  if (source.globalName === "EDMUND_IELTS_READING_DOWNLOADS") {
    return compactText(`IELTS Reading · Passage ${passage} · Practice ${number} · ${title}`, 180);
  }
  if (source.globalName === "EDMUND_IELTS_LISTENING_DOWNLOADS") {
    return compactText(`IELTS Listening · Practice ${number} · ${title}`, 180);
  }
  if (source.globalName === "EDMUND_IELTS_SPEAKING_DOWNLOADS") {
    return compactText(`IELTS Speaking · Part ${Number(item?.part)} · Book ${Number(item?.book)} · ${title}`, 180);
  }
  return compactText(`${source.sectionLabel} · ${title}`, 180);
}

async function downloadMaterialResources() {
  const globals = await evaluateFiles(downloadMaterialSources.map((source) => source.file));
  const resources = [];
  for (const source of downloadMaterialSources) {
    const items = globals[source.globalName];
    if (!Array.isArray(items) || !items.length) {
      throw new Error(`${source.sectionLabel} download catalogue is empty`);
    }
    for (const item of items) {
      const itemId = String(item?.id || "");
      const ordinal = Number(item?.year || item?.number || 0);
      const catalogKey = source.catalogKey(item);
      if (!/^[a-f0-9]{16}$/i.test(itemId) || !Number.isSafeInteger(ordinal) || ordinal < 1) {
        throw new Error(`Invalid ${source.sectionLabel} download item: ${JSON.stringify(item)}`);
      }
      if (!/^(?:dse-writing-part-[ab]|task1|task2|speaking|reading-passage-[123]|listening)$/.test(catalogKey)) {
        throw new Error(`Invalid download catalogue route for ${itemId}: ${catalogKey}`);
      }
      const detailParts = [
        source.sectionLabel,
        item?.categoryLabel,
        item?.filename,
        Number(item?.pages) > 0 ? `${Number(item.pages)} pages` : ""
      ].filter(Boolean);
      resources.push({
        id: `download-material:${catalogKey}:${itemId}`,
        type: "download-material",
        ordinal,
        label: downloadMaterialLabel(source, item),
        detail: compactText(detailParts.join(" · "), 180),
        url: `model-essay-downloads.html?catalog=${encodeURIComponent(catalogKey)}&item=${encodeURIComponent(itemId)}`
      });
    }
  }
  return resources;
}

async function readingAnalysisResources() {
  const globals = await evaluateFiles([
    "ielts-reading-analysis-index.js",
    "ielts-reading-analysis-availability.js"
  ]);
  const index = globals.EDMUND_IELTS_READING_ANALYSIS_INDEX;
  const availability = globals.EDMUND_IELTS_READING_ANALYSIS_AVAILABILITY;
  const indexRecords = Object.values(index?.passages || {}).flat();
  const indexById = new Map(indexRecords.map((record) => [String(record?.id || ""), record]));
  const articles = Object.entries(availability?.articles || {});

  if (!articles.length) throw new Error("IELTS Reading analysis availability index is empty");

  return articles.map(([articleId, article]) => {
    if (String(article?.id || "") !== articleId) {
      throw new Error(`IELTS Reading analysis id mismatch: key=${articleId}, value=${article?.id || "missing"}`);
    }
    const catalogueIds = Array.isArray(article?.catalogueIds)
      ? article.catalogueIds.map(String)
      : article?.catalogueId
        ? [String(article.catalogueId)]
        : [];
    if (!catalogueIds.length) {
      throw new Error(`IELTS Reading analysis has no catalogue id: ${articleId}`);
    }
    const catalogueRecords = catalogueIds.map((catalogueId) => {
      const record = indexById.get(catalogueId);
      if (!record) throw new Error(`IELTS Reading analysis catalogue id is missing from the index: ${catalogueId}`);
      if (Number(record.passage) !== Number(article.passage)) {
        throw new Error(`IELTS Reading analysis passage mismatch for ${articleId}: ${catalogueId}`);
      }
      return record;
    }).sort((left, right) => Number(left.sourceOrder || 0) - Number(right.sourceOrder || 0));
    const normalizedTitles = new Set(catalogueRecords.map((record) => straightApostrophes(compactText(record.title))));
    if (normalizedTitles.size !== 1) {
      throw new Error(`IELTS Reading analysis aliases have different titles: ${articleId}`);
    }
    const primary = catalogueRecords[0];
    const title = [...normalizedTitles][0];
    return {
      id: `reading-analysis:${articleId}`,
      type: "reading-analysis",
      ordinal: Number(primary.sourceOrder) || null,
      label: `Answer Analysis - IELTS Reading - ${title}`,
      detail: `IELTS Reading · Passage ${Number(article.passage)} · Answer Analysis`,
      url: `ielts-reading-analysis.html?article=${encodeURIComponent(articleId)}`
    };
  });
}

async function readingComprehensionResources() {
  const catalogue = JSON.parse(await readFile(path.join(root, "reading-comprehension-catalogue.json"), "utf8"));
  const articles = Array.isArray(catalogue?.articles) ? catalogue.articles : [];
  if (!articles.length) throw new Error("Reading Comprehension catalogue is empty");

  return articles.map((article) => {
    const articleId = String(article?.id || "");
    const passage = Number(article?.passage);
    const practice = Number(article?.practice);
    const paragraphCount = Number(article?.paragraphCount);
    const questionCount = Number(article?.questionCount);
    const title = straightApostrophes(compactText(article?.title));
    if (
      !/^p[123]-\d{3}(?:-[a-z0-9]+)*$/i.test(articleId)
      || !Number.isSafeInteger(passage) || passage < 1 || passage > 3
      || !Number.isSafeInteger(practice) || practice < 1
      || !Number.isSafeInteger(paragraphCount) || paragraphCount < 1
      || !Number.isSafeInteger(questionCount) || questionCount < 1
      || !title
    ) {
      throw new Error(`Invalid Reading Comprehension article: ${JSON.stringify(article)}`);
    }
    if (!articleId.startsWith(`p${passage}-`)) {
      throw new Error(`Reading Comprehension passage mismatch: ${articleId}`);
    }
    return {
      id: `reading-comprehension:${articleId}`,
      type: "reading-comprehension",
      ordinal: practice,
      label: compactText(`Passage ${passage} · Practice ${practice} · ${title}`, 180),
      detail: `IELTS Reading Comprehension · Passage ${passage} · ${paragraphCount} paragraphs · ${questionCount} questions`,
      url: `reading-comprehension.html?article=${encodeURIComponent(articleId)}`
    };
  });
}

async function dseReadingResources() {
  const catalogue = JSON.parse(await readFile(path.join(root, "dse-reading-catalogue.json"), "utf8"));
  const years = Array.isArray(catalogue?.years) ? catalogue.years : [];
  if (years.length !== 15) throw new Error(`DSE Reading catalogue should contain 15 years, found ${years.length}`);
  return years.flatMap((yearRecord) => {
    const year = Number(yearRecord?.year);
    if (!Number.isSafeInteger(year) || year < 2012 || year > 2026) {
      throw new Error(`Invalid DSE Reading year: ${yearRecord?.year}`);
    }
    return Object.entries(yearRecord.sections || {}).filter(([, section]) => section).map(([part, section]) => {
      const articleId = String(section.id || "");
      if (!["A", "B1", "B2"].includes(part) || articleId !== `dse-${year}-${part.toLowerCase()}` || !section.title) {
        throw new Error(`Invalid DSE Reading section: ${year} ${part}`);
      }
      return {
        id: `dse-reading-comprehension:${articleId}`,
        type: "dse-reading-comprehension",
        ordinal: year,
        label: `DSE ${year} · Part ${part} · ${compactText(section.title, 130)}`,
        detail: `DSE Reading Comprehension · ${year} · Part ${part}`,
        url: `reading-comprehension.html?article=${articleId}`
      };
    });
  });
}

async function speakingResources() {
  const files = await portalDataFiles("speaking-system.html", /^speaking-system(?:-.*)?-data\.js$/);
  const globals = await evaluateFiles(files);
  const applicationSource = await readFile(path.join(root, "speaking-system.js"), "utf8");
  const configuredLimits = applicationSource.match(/const\s+VISIBLE_BOOK_LIMITS\s*=\s*({[^;]+})\s*;/)?.[1];
  const visibleBookLimits = configuredLimits
    ? vm.runInNewContext(`(${configuredLimits})`, Object.create(null), { timeout: 1_000 })
    : {};
  const exercises = [];
  for (const value of Object.values(globals)) {
    if (!Array.isArray(value?.books)) continue;
    for (const book of value.books) {
      const part = Number(book?.part || value?.metadata?.part || 0);
      const bookNumber = Number(book?.book || 0);
      const visibleBookLimit = Number(visibleBookLimits[part] || Number.POSITIVE_INFINITY);
      if (!part || !bookNumber || bookNumber > visibleBookLimit) continue;
      for (const exercise of Array.isArray(book?.exercises) ? book.exercises : []) {
        if (!exercise?.id) continue;
        exercises.push({
          id: `speaking:${exercise.id}`,
          type: "speaking",
          ordinal: Number(exercise.index || 0) || null,
          label: compactText(exercise.title || exercise.topic || `Exercise ${exercise.index || ""}`),
          detail: `IELTS Speaking · Part ${part} · Book ${bookNumber} · Exercise ${Number(exercise.index || 0) || "—"}`,
          url: `speaking-system.html?exercise=${encodeURIComponent(exercise.id)}`
        });
      }
    }
  }
  const ieltsMockModes = [
    ["p1", "只練習 Part 1"],
    ["p2", "只練習 Part 2"],
    ["p3", "只練習 Part 3"],
    ["p1-p2", "Part 1 + Part 2"],
    ["p1-p3", "Part 1 + Part 3"],
    ["p2-p3", "Part 2 + Part 3"]
  ].map(([mode, label], index) => ({
    id: `speaking:mock:ielts:${mode}`,
    type: "speaking",
    ordinal: index + 1,
    label: `IELTS Speaking Mock Exam · ${label}`,
    detail: "IELTS Speaking · 模擬考試模式",
    url: `speaking-system.html?exam=ielts&mode=${mode}`
  }));
  const dseMockModes = [
    ["dse-combined", "小組討論 + 個人發言"],
    ["dse-group", "只練習小組討論"],
    ["dse-individual", "只練習個人發言"]
  ].map(([mode, label], index) => ({
    id: `speaking:mock:dse:${mode}`,
    type: "speaking",
    ordinal: index + 1,
    label: `DSE Speaking Mock Exam · ${label}`,
    detail: "DSE Speaking · 模擬考試模式",
    url: `speaking-system.html?exam=dse&mode=${mode}`
  }));
  return [...ieltsMockModes, ...dseMockModes, ...exercises];
}

async function sentenceResources() {
  // The portal now downloads individual lessons after login; index the canonical build sources.
  const files = ["sentence-structure-lessons-5-345.js", "sentence-structure-data.js"];
  const globals = await evaluateFiles(files);
  const lessons = await appendAuthoredLessons(globals.EDMUND_SENTENCE_STRUCTURE_DATA.lessons);
  return lessons.map((lesson, index) => {
    const ordinal = index + 1;
    if (String(lesson.id || "") !== `ss${ordinal}`) {
      throw new Error(`Sentence Structure lesson numbering mismatch at option #${ordinal}: ${lesson.id || "missing id"}`);
    }
    const title = compactText(lesson.titleZh || lesson.title || lesson.titleEn || `Sentence Structure ${ordinal}`);
    const detail = compactText(lesson.titleEn || title, 140);
    return {
      id: `sentence:${lesson.id}`,
      type: "sentence-structure",
      ordinal,
      label: `#${ordinal} · ${title}`,
      detail: `Sentence Structure #${ordinal} · ${detail}`,
      url: `sentence-structure.html?lesson=${encodeURIComponent(lesson.id)}`
    };
  });
}

async function commonExpressionResources() {
  const globals = await evaluateFiles([
    "common-expression-system-data.js",
    "common-expression-system-imported-data.js"
  ]);
  const systems = Object.values(globals.EDMUND_COMMON_EXPRESSION_DATA?.systems || {});
  if (!systems.length) throw new Error("Common Expression system catalogue is empty");

  return systems.flatMap((system) => {
    const lessons = Array.isArray(system?.lessons) ? system.lessons : [];
    return lessons.map((lesson, index) => {
      const ordinal = index + 1;
      if (Number(lesson?.order) !== ordinal || !lesson?.id) {
        throw new Error(`Common Expression lesson order mismatch: ${system?.key || "unknown"} #${ordinal}`);
      }
      return {
        id: `common-expression:${system.key}:${lesson.id}`,
        type: "common-expression",
        ordinal,
        label: `Common Expression - ${compactText(system.titleZh)} ${compactText(system.titleEn)} - #${ordinal} · ${compactText(lesson.titleEn || lesson.titleZh)}`,
        detail: `${compactText(system.titleZh)} ${compactText(system.titleEn)} · ${compactText(lesson.titleZh || lesson.titleEn, 120)}`,
        url: `${system.href}?lesson=${encodeURIComponent(lesson.id)}`
      };
    });
  });
}

async function listeningResources() {
  const globals = await evaluateFiles(["listening-system-catalog.js"]);
  const practices = Array.isArray(globals.EDMUND_LISTENING_CATALOG?.practices)
    ? globals.EDMUND_LISTENING_CATALOG.practices
    : [];
  if (practices.length !== 20) throw new Error(`IELTS Listening catalogue should contain 20 practices, found ${practices.length}`);

  const ielts = practices.flatMap((practice, practiceIndex) => {
    const practiceNumber = practiceIndex + 1;
    if (Number(practice?.practice) !== practiceNumber || !Array.isArray(practice?.parts) || practice.parts.length !== 4) {
      throw new Error(`Invalid IELTS Listening Practice ${practiceNumber} catalogue record`);
    }
    return practice.parts.map((part, partIndex) => {
      const partNumber = partIndex + 1;
      if (Number(part?.part) !== partNumber || !part?.id) {
        throw new Error(`Invalid IELTS Listening Practice ${practiceNumber} Part ${partNumber} catalogue record`);
      }
      return {
        id: `listening:${part.id}`,
        type: "listening",
        ordinal: practiceNumber,
        label: `IELTS Listening Practice ${practiceNumber} - Part ${partNumber}`,
        detail: `IELTS Listening · Practice ${practiceNumber} · Part ${partNumber}`,
        url: `listening-system.html?section=ielts&practice=${practiceNumber}&part=${partNumber}`
      };
    });
  });
  const dseYears = Array.isArray(globals.EDMUND_LISTENING_CATALOG?.dseYears)
    ? globals.EDMUND_LISTENING_CATALOG.dseYears : [];
  if (dseYears.length !== 15) throw new Error(`DSE Listening catalogue should contain 15 years, found ${dseYears.length}`);
  const dse = dseYears.filter((yearRecord) => yearRecord.available).flatMap((yearRecord) => {
    const year = Number(yearRecord.year);
    if (!Number.isSafeInteger(year) || year < 2012 || year > 2026) {
      throw new Error(`Invalid DSE Listening year: ${yearRecord.year}`);
    }
    return [1, 2, 3, 4].map((task) => ({
      id: `dse-listening:dse-listening-${year}-task-${task}`,
      type: "dse-listening",
      ordinal: year,
      label: `DSE Listening ${year} · Task ${task}`,
      detail: `DSE Paper 3 Part A · ${year} · Task ${task}`,
      url: `listening-system.html?section=dse&year=${year}&task=${task}`
    }));
  });
  return [...ielts, ...dse];
}

async function learningPortalResources() {
  const globals = await evaluateFiles(["learning-portal-config.js"]);
  const resources = globals.EDMUND_HOMEWORK_RESOURCES;
  if (!Array.isArray(resources) || resources.length !== 26) {
    throw new Error(`Learning portal catalogue should contain 26 portals, found ${resources?.length || 0}`);
  }
  return resources.map((resource) => ({ ...resource }));
}

async function spellingHomeworkResources() {
  const globals = await evaluateFiles(["spelling-selection-catalog.js"]);
  const decks = globals.SPELLING_SELECTION_CATALOG?.decks;
  if (!Array.isArray(decks) || decks.length !== 320) {
    throw new Error(`Spelling catalogue should contain 320 modules, found ${decks?.length || 0}`);
  }
  return decks.map((deck) => {
    const cards = Array.isArray(deck.entryIds) ? deck.entryIds.length : 0;
    if (!cards || !/^[a-z0-9][a-z0-9-]{0,79}$/i.test(String(deck.id || ""))) {
      throw new Error(`Invalid Spelling module: ${deck.id || "missing id"}`);
    }
    const modelEssay = String(deck.label || "").match(/Model Essay\s+(\d+)/i);
    const label = deck.libraryId === "ielts" && modelEssay
      ? `IELTS ${compactText(deck.sectionLabel || deck.groupId, 80)} · Model Essay ${modelEssay[1]}`
      : compactText(deck.label || deck.sourceKey || deck.id, 170);
    const ordinal = Number(modelEssay?.[1]) || numericMatch(deck.label, [/(?:^|\D)(\d{4})(?:\D|$)/, /(?:^|\D)(\d+)(?:\D|$)/]);
    return {
      id: `spelling:${deck.id}:standard`,
      type: "spelling",
      ordinal,
      label,
      detail: `Spelling · ${compactText(deck.sectionLabel || deck.groupId, 80)} · ${cards} cards · Standard`,
      cards,
      url: `spelling-system.html?deck=${encodeURIComponent(deck.id)}&mode=standard`
    };
  });
}

async function grammarHomeworkResources() {
  const files = await portalDataFiles("grammar-system.html", /^grammar-(?:tense|articles|advanced-articles)(?:-[a-z]+)*-data\.js$/);
  const globals = await evaluateFiles(files);
  const modules = [
    ["tense", "Tense 時態", globals.EDMUND_GRAMMAR_TENSE_QUESTIONS],
    ["articles", "Articles 冠詞", globals.EDMUND_GRAMMAR_ARTICLES_DATA?.questions],
    ["advanced-articles", "Advanced Articles 進階冠詞", globals.EDMUND_GRAMMAR_ADVANCED_ARTICLES_DATA?.questions]
  ];
  return modules.flatMap(([lesson, label, questions], index) => {
    if (!questions?.length) throw new Error(`Grammar module is empty: ${lesson}`);
    return [
      {id:`grammar:${lesson}:curation`,type:"grammar",ordinal:0,label:`${label} · 教學導讀`,detail:`Grammar · ${questions.length} 題配套練習`,url:`grammar-system.html?lesson=${lesson}&view=curation`},
      ...questions.map(question => ({id:`grammar:${lesson}:q${question.number}`,type:"grammar",ordinal:question.number,label:`${label} · 第 ${question.number} 題`,detail:compactText(question.prompt),url:`grammar-system.html?lesson=${lesson}&view=practice&question=${question.number}`}))
    ];
  });
}
async function errorHomeworkResources() {
  const data = await evaluateFiles(["error-identifier-questions.js", "error-identifier-passages.js", "error-identifier-jayden-questions.js", "error-identifier-relative-clauses-questions.js", "grammar-indefinite-pronouns-data.js"]);
  const questions = data.ERROR_IDENTIFIER_QUESTIONS;
  const passages = data.ERROR_IDENTIFIER_PASSAGES;
  const indefiniteQuestions = data.EDMUND_INDEFINITE_PRONOUNS?.passages?.flatMap(passage => passage.questions);
  const grammarQuestions = data.ERROR_IDENTIFIER_JAYDEN_QUESTIONS;
  const relativeClauseQuestions = data.ERROR_IDENTIFIER_RELATIVE_CLAUSES_QUESTIONS;
  if (questions?.length !== 344 || indefiniteQuestions?.length !== 200 || grammarQuestions?.length !== 300 || relativeClauseQuestions?.length !== 400 || passages?.length !== 11) throw new Error("Error Identification module data is incomplete");
  return [
    {id:"error-identification:module-1",type:"error-identification",ordinal:1,label:"Module 1 · 單句校對",detail:`Single Sentence · Error Identification · ${questions.length} 題 · 自動接續未完成題目`,url:"error-identifier-system.html?mode=single"},
    {id:"error-identification:module-2",type:"error-identification",ordinal:2,label:"Module 2 · 不定代名詞單句校對",detail:`Indefinite Pronouns · Error Identification · ${indefiniteQuestions.length} 題 · 自動接續未完成題目`,url:"error-identifier-system.html?mode=indefinite"},
    {id:"error-identification:module-3",type:"error-identification",ordinal:3,label:"Module 3 · 文法與用法單句校對",detail:`Grammar & Usage · Error Identification · ${grammarQuestions.length} 題 · 自動接續未完成題目`,url:"error-identifier-system.html?mode=jayden"},
    {id:"error-identification:module-4",type:"error-identification",ordinal:4,label:"Module 4 · Relative Clause · 關係子句單句校對",detail:`Relative Clauses · Error Identification · ${relativeClauseQuestions.length} 題 · 自動接續未完成題目`,url:"error-identifier-system.html?mode=relative-clauses"},
    {id:"error-identification:passage",type:"error-identification",ordinal:5,label:"Passage Mode · 文章校對",detail:`Error Identification · ${passages.length} 篇文章`,url:"error-identifier-system.html?mode=passage"}
  ];
}
async function juniorHomeworkResources() {
  const {MODULES} = await import(pathToFileURL(path.join(root,"junior-exam-prep/modules.mjs")).href);
  const resources = [];
  for (const [index, module] of MODULES.entries()) {
    if (module.href) {
      resources.push({id:`junior-exam-prep:${module.key}`,type:"junior-exam-prep",ordinal:0,label:module.title,detail:`Jayden · ${module.total} 題 · 需以獲分配的學生帳戶登入`,url:`junior-exam-prep.html?module=${module.key}`});
      continue;
    }
    const data = JSON.parse(await readFile(path.join(root,"junior-exam-prep",module.file),"utf8"));
    if (data.module !== module.key || data.questions.length !== 50 || data.passages.length !== 5) throw new Error(`Invalid Junior module: ${module.key}`);
    resources.push({id:`junior-exam-prep:${module.key}`,type:"junior-exam-prep",ordinal:0,label:module.title,detail:"Jayden · 全部 5 篇文章 · 50 題 · 需以獲分配的學生帳戶登入",url:`junior-exam-prep.html?module=${module.key}`});
    for (const passage of data.passages) {
      const question = (passage.number - 1) * 10 + 1;
      resources.push({id:`junior-exam-prep:${module.key}:q${question}`,type:"junior-exam-prep",ordinal:passage.number,label:`${module.title} · Passage ${passage.number}`,detail:`Jayden · ${passage.title} · 第 ${question}–${question+9} 題`,url:`junior-exam-prep.html?module=${module.key}&question=${question}`});
    }
  }
  return resources;
}

async function synonymModuleResources() {
  const { catalog, legacyCatalog } = await import(`${pathToFileURL(path.join(root, "synonyms/lesson-catalog.mjs")).href}?homework-catalogue`);
  const lessons = [...catalog, ...legacyCatalog];
  if (!lessons.length) throw new Error("Synonyms module catalogue is empty");
  const seen = new Set();
  const resources = lessons.map((lesson) => {
    const id = String(lesson.id || "");
    const rank = Number(lesson.rank);
    if (seen.has(id) || !/^[a-z0-9][a-z0-9-]{0,79}$/i.test(id) || !Number.isSafeInteger(rank) || rank < 1 || !lesson.title) {
      throw new Error(`Invalid Synonyms module: ${id || "missing id"}`);
    }
    seen.add(id);
    const label = `#${rank} · ${compactText(lesson.title, 155)}`;
    return {
      id: `synonym:${id}`,
      type: "synonym",
      ordinal: rank,
      label,
      detail: `Synonyms · ${lesson.guideCount || 0} 詞組 · ${lesson.questionCount || 0} 題${lesson.legacy ? " · 原有版本" : ""}`,
      url: `synonyms-system.html?module=${encodeURIComponent(id)}`
    };
  });
  const nextRank = Math.max(...catalog.map((lesson) => lesson.rank)) + 1;
  for (const [id, label, ordinal] of [["important", "Important", 0], ["social-media", "Social Media", nextRank]]) {
    if (seen.has(id)) throw new Error(`Duplicate featured Synonyms module: ${id}`);
    resources.push({ id: `synonym:${id}`, type: "synonym", ordinal, label, detail: "Synonyms · 精選模組", url: `synonyms-system.html?module=${id}` });
  }
  return resources;
}

async function modelEssayMemorizationResources() {
  const data = await evaluateFiles([
    "essay-memory-catalog.js",
    "essay-memory-release-manifest.js"
  ]);
  const catalogue = data.ESSAY_MEMORY_CATALOG;
  const approved = data.ESSAY_MEMORY_APPROVED;
  if (!Array.isArray(catalogue) || !catalogue.length) {
    throw new Error("Model Essay Memorization catalogue is empty");
  }
  if (!approved || typeof approved !== "object" || Array.isArray(approved)) {
    throw new Error("Model Essay Memorization release manifest is unavailable");
  }

  const catalogueKeys = new Set();
  for (const essay of catalogue) {
    const key = String(essay?.key || "");
    if (!/^[a-z0-9-]+:[1-9]\d*$/.test(key)) {
      throw new Error(`Invalid Model Essay Memorization key: ${key || "(empty)"}`);
    }
    if (catalogueKeys.has(key)) throw new Error(`Duplicate Model Essay Memorization key: ${key}`);
    if (!String(essay?.title || "").trim()) throw new Error(`Model Essay Memorization title is missing: ${key}`);
    if (!String(essay?.exam || "").trim()) throw new Error(`Model Essay Memorization exam is missing: ${key}`);
    if (!String(essay?.taskType || "").trim()) throw new Error(`Model Essay Memorization task type is missing: ${key}`);
    if (!String(essay?.question || "").trim()) throw new Error(`Model Essay Memorization question is missing: ${key}`);
    catalogueKeys.add(key);
  }
  for (const [key, value] of Object.entries(approved)) {
    if (value !== true) throw new Error(`Model Essay Memorization approval must be true: ${key}`);
    if (!catalogueKeys.has(key)) throw new Error(`Approved Model Essay Memorization key is missing from catalogue: ${key}`);
  }

  const released = catalogue.filter((essay) => approved[essay.key] === true);
  if (!released.length) throw new Error("No released Model Essay Memorization lessons were found");
  return released.map((essay) => ({
    id: `model-essay-memorization:${essay.key}`,
    type: "model-essay-memorization",
    ordinal: Number(essay.key.split(":").at(-1)),
    label: straightApostrophes(essay.title),
    detail: compactText(`${essay.exam} · ${essay.taskType} · ${straightApostrophes(essay.question)}`),
    url: `essay-memorization.html?essay=${encodeURIComponent(essay.key)}`
  }));
}

async function registeredProviderResources(allFiles) {
  const files = allFiles.filter((file) => /(?:^|-)homework-resources\.js$/i.test(file)).sort();
  const resources = [];
  for (const file of files) {
    const globals = await evaluateFiles([file]);
    const provided = globals.EDMUND_HOMEWORK_RESOURCES;
    if (!Array.isArray(provided)) {
      throw new Error(`${file} must assign an array to window.EDMUND_HOMEWORK_RESOURCES`);
    }
    for (const resource of provided) {
      if (!resource?.id || !resource?.type || !resource?.label || !resource?.url) {
        throw new Error(`${file} contains an incomplete homework resource`);
      }
      resources.push({ ...resource });
    }
  }
  return resources;
}

async function orderedLessonResources({ file, globalName, type, idPrefix, systemLabel, page }) {
  const globals = await evaluateFiles([file]);
  const data = globals[globalName];
  const lessons = Array.isArray(data?.lessons) ? data.lessons : [];
  if (Number(data?.lessonCount) !== lessons.length) {
    throw new Error(`${systemLabel} lesson count mismatch: metadata=${data?.lessonCount || 0}, lessons=${lessons.length}`);
  }
  return lessons.map((lesson, index) => {
    const ordinal = index + 1;
    if (Number(lesson?.order) !== ordinal) {
      throw new Error(`${systemLabel} lesson order mismatch at option #${ordinal}: ${lesson?.order || "missing order"}`);
    }
    const expectedId = `${idPrefix}-${String(ordinal).padStart(2, "0")}`;
    if (String(lesson?.id || "") !== expectedId) {
      throw new Error(`${systemLabel} lesson id mismatch at option #${ordinal}: ${lesson?.id || "missing id"}`);
    }
    const titleZh = compactText(lesson.titleZh || lesson.title || lesson.titleEn || `${systemLabel} ${ordinal}`);
    const titleEn = compactText(lesson.titleEn || lesson.title || titleZh, 140);
    return {
      id: `${type}:${lesson.id}`,
      type,
      ordinal,
      label: `#${ordinal} · ${titleZh}`,
      detail: `${systemLabel} #${ordinal} · ${titleEn}`,
      url: `${page}?lesson=${encodeURIComponent(lesson.id)}`
    };
  });
}

async function moduleLessonResources({ file, type, systemLabel, page, titleFor, detailFor, allowNumberGaps = false }) {
  const moduleUrl = pathToFileURL(path.join(root, file));
  const catalogue = await import(`${moduleUrl.href}?homework-catalogue`);
  // The two courses share a source catalogue but need separate homework types.
  const lessons = (Array.isArray(catalogue.modules) ? catalogue.modules : []).filter(lesson => {
    const advanced = String(lesson.id).startsWith("advanced-native-");
    return type === "advanced-native" ? advanced : type !== "native-english" || !advanced;
  });
  if (!lessons.length) throw new Error(`${systemLabel} module catalogue is empty`);
  return lessons.map((lesson, index) => {
    const ordinal = Number(lesson?.number);
    const previous = Number(lessons[index - 1]?.number || 0);
    if (!Number.isSafeInteger(ordinal) || ordinal <= previous || (!allowNumberGaps && ordinal !== index + 1) || !/^[a-z0-9][a-z0-9-]{0,79}$/i.test(String(lesson?.id || ""))) {
      throw new Error(`${systemLabel} module order or id mismatch at option #${ordinal}: ${lesson?.id || "missing id"}`);
    }
    return {
      id: `${type}:${lesson.id}`,
      type,
      ordinal,
      label: `#${ordinal} · ${compactText(titleFor(lesson), 160)}`,
      detail: compactText(detailFor(lesson), 180),
      url: `${page}?module=${encodeURIComponent(lesson.id)}`
    };
  });
}

const allFiles = await readdir(root);
const writingPracticeResources = await writingResources();
async function songHomeworkResources() {
  const songs = new Map();
  for (const file of (await readdir(path.join(root, 'tools/song-content'))).filter(f => f.endsWith('.json')).sort()) {
    const song = JSON.parse(await readFile(path.join(root, 'tools/song-content', file), 'utf8'));
    if (!song.slug || !song.title) continue;
    songs.set(song.slug, {id:`song-appreciation:${song.slug}`,type:'song-appreciation',label:`${song.title} · ${song.singer || ''}`.replace(/ · $/, ''),detail:'Song appreciation · 歌曲教學模組',url:`song-appreciation.html?song=${encodeURIComponent(song.slug)}`});
  }
  return [...songs.values()];
}

function dsePracticalWritingResources() {
  return [
    ...writingFormats.map((unit) => ({
      id: `dse-practical-writing:learning:${unit.id}`,
      type: 'dse-practical-writing',
      ordinal: Number(unit.number),
      label: `Learning ${unit.number} · ${unit.title} · ${unit.zhTitle}`,
      detail: 'DSE Practical Writing · 學習模式',
      url: `dse-practical-writing.html?mode=learning&item=${encodeURIComponent(unit.id)}`
    })),
    ...practiceMissions.map((mission) => ({
      id: `dse-practical-writing:practice:${mission.id}`,
      type: 'dse-practical-writing',
      ordinal: Number(mission.number),
      label: `Practice ${mission.number} · ${mission.title} · ${mission.zhTitle}`,
      detail: `${mission.type} · ${mission.zhType} · 練習模式`,
      url: `dse-practical-writing.html?mode=practice&item=${encodeURIComponent(mission.id)}`
    }))
  ];
}

const resources = [
  ...await songHomeworkResources(),
  ...dsePracticalWritingResources(),
  {id:'ielts-question-types:task1',type:'ielts-question-types',label:'IELTS Question Types · Task 1',detail:'IELTS Writing · Diagrams',url:'ielts-writing-question-preview.html#task1'},
  {id:'ielts-question-types:task2',type:'ielts-question-types',label:'IELTS Question Types · Task 2',detail:'IELTS Writing · Essays',url:'ielts-writing-question-preview.html#task2'},
  ...await spellingHomeworkResources(),
  ...await flashcardResources(allFiles),
  ...writingPracticeResources,
  ...await modelEssayMemorizationResources(),
  ...writingSubmissionResources(writingPracticeResources),
  ...await dseWritingPartADownloadResources(),
  ...await downloadMaterialResources(),
  ...await readingComprehensionResources(),
  ...await dseReadingResources(),
  ...await readingAnalysisResources(),
  ...await speakingResources(),
  ...await sentenceResources(),
  ...await commonExpressionResources(),
  ...await listeningResources(),
  ...await learningPortalResources(),
  ...await grammarHomeworkResources(),
  ...await errorHomeworkResources(),
  ...await juniorHomeworkResources(),
  ...await synonymModuleResources(),
  ...await moduleLessonResources({
    file: "polysemy-lab/catalogue.mjs",
    type: "polysemy",
    systemLabel: "Polysemy",
    page: "polysemy-lab.html",
    allowNumberGaps: true,
    titleFor: (lesson) => lesson.word || lesson.id,
    detailFor: (lesson) => `Polysemy #${lesson.number} · ${lesson.senses?.length || 0} meanings · ${lesson.questions?.length || 0} questions`
  }),
  ...await moduleLessonResources({
    file: "natural-english/catalogue.mjs",
    type: "native-english",
    systemLabel: "Native English",
    page: "natural-english.html",
    allowNumberGaps: true,
    titleFor: (lesson) => lesson.titleZh || lesson.titleEn || lesson.id,
    detailFor: (lesson) => `Native English #${lesson.number} · ${lesson.titleEn || lesson.id}`
  }),
  ...await moduleLessonResources({
    file: "natural-english/catalogue.mjs",
    type: "advanced-native",
    systemLabel: "Advanced Native English",
    page: "advanced-native.html",
    allowNumberGaps: true,
    titleFor: (lesson) => lesson.titleZh || lesson.titleEn || lesson.id,
    detailFor: (lesson) => `Advanced Native English #${lesson.number} · ${lesson.titleEn || lesson.id}`
  }),
  ...await orderedLessonResources({
    file: "idiom-system-data.js",
    globalName: "EDMUND_IDIOM_SYSTEM_DATA",
    type: "idiom",
    idPrefix: "idiom",
    systemLabel: "Idiom",
    page: "idiom-system.html"
  }),
  ...await orderedLessonResources({
    file: "proverb-system-data.js",
    globalName: "EDMUND_PROVERB_SYSTEM_DATA",
    type: "proverb",
    idPrefix: "proverb",
    systemLabel: "Proverb",
    page: "proverb-system.html"
  }),
  ...await orderedLessonResources({
    file: "phrasal-verb-system-data.js",
    globalName: "EDMUND_PHRASAL_VERB_SYSTEM_DATA",
    type: "phrasal-verb",
    idPrefix: "phrasal-verb",
    systemLabel: "Phrasal Verb",
    page: "phrasal-verb-system.html"
  }),
  ...Array.from({length:6},(_,i)=>({id:`logic-reading:${i+1}`,type:'logic-reading',ordinal:i+1,label:`Logic Reading · Module ${i+1}`,detail:'閱讀邏輯 · 互動教材',url:`reading-logic-module-${i+1}.html`})),
  ...PAPER3_WRITING_TOPICS.map(t=>({...t,id:t.id.replace('fill:','writing-submission:'),type:'writing-submission',url:`writing-submission.html?exercise=${t.id.slice(5)}`})),
  ...(await Promise.all(['dse-group','dse-individual','ielts-1','ielts-2','ielts-3'].map(async category=>{
    const data=JSON.parse(await readFile(path.join(root,`writing-speaking-topics-${category}.json`),'utf8'));
    return data.questions.map(t=>({id:`writing-submission:speaking:${t.id}`,type:'writing-submission',label:speakingTopicLabel(t),detail:t.question,sectionKey:category.startsWith('dse')?'dse-speaking':'ielts-speaking',speakingCategory:category,url:`writing-submission.html?speakingTopic=${t.id}`}));
  }))).flat(),
  ...await registeredProviderResources(allFiles)
]
  .sort((left, right) => left.type.localeCompare(right.type) || left.label.localeCompare(right.label, "en", { numeric: true }));

const ids = new Set();
for (const resource of resources) {
  if (ids.has(resource.id)) throw new Error(`Duplicate homework resource id: ${resource.id}`);
  ids.add(resource.id);
}

const generated = `// Generated by tools/generate-homework-resource-catalog.mjs. Do not edit by hand.\n` +
  `export const HOMEWORK_RESOURCE_CATALOG = Object.freeze(${JSON.stringify(resources, null, 2)}.map((resource) => Object.freeze(resource)));\n`;
await writeFile(outputPath, generated, "utf8");
console.log(`Wrote ${resources.length} homework resources to ${path.relative(process.cwd(), outputPath) || outputPath}`);
