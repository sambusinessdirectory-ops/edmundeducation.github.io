#!/usr/bin/env node

import assert from "node:assert/strict";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const args = new Set(process.argv.slice(2));
const check = args.has("--check");
assert.ok([...args].every((arg) => arg === "--check"), "usage: generate-system-pwa-manifests.mjs [--check]");
const protectedHtml = new Set(["schedule-system.html", "writing-submission.html"]);
const navSource = await readFile(new URL("shared-system-nav.js", root), "utf8");
const systemPattern = /\{\s*id:\s*"([^"]+)",\s*href:\s*"([^"]+)",\s*zh:\s*"([^"]+)",\s*en:\s*"([^"]+)"(?:,\s*homepageCard:\s*\d+)?\s*\}/g;
const systems = Array.from(navSource.matchAll(systemPattern), ([, id, href, zh, en]) => ({ id, href, zh, en }));

assert.ok(systems.length >= 43, "shared system catalogue unexpectedly lost entries");
assert.equal(new Set(systems.map(({ id }) => id)).size, systems.length, "system ids must be unique");
assert.equal(new Set(systems.map(({ href }) => href)).size, systems.length, "system start pages must be unique");

const shortNames = Object.freeze({
  "eddy-review": "Eddy 考考您！",
  "companion-exp": "Companian EXP",
  "summary-practice": "文章大綱寫作",
  "question-collection": "提問集", "background-music": "背景音樂系統",
  progress: "Edmund 英文發展進度表", flashcards: "Flashcards", writing: "寫作練習", "writing-submission": "Writing 交文",
  speaking: "Edmund 英語說話", listening: "Edmund 英語聆聽", sentence: "句子結構", idioms: "Edmund 英文成語",
  proverbs: "Edmund 諺語系統", "phrasal-verbs": "動詞片語系統", "dse-paper3-analysis": "DSE 卷3分析",
  "ielts-reading-analysis": "IELTS 閱讀分析", schedule: "Edmund 每週功課安排系統", downloads: "教材下載",
  "video-class": "Edmund 錄影班", "parent-communication": "Edmund 家長溝通", "common-expression-speaking": "常用語會話",
  "common-expression-written": "常用語寫作", "common-expression-rhetorical-speaking": "修辭常用語會話",
  "common-expression-rhetorical-writing": "修辭常用語寫作", "common-expression-professional-message": "商業訊息常用語",
  "common-expression-business-speaking": "商務會話常用語", quotes: "英文語錄", grammar: "英文語法",
  collocation: "英文配詞", "irregular-verb": "不規則動詞", "thematic-vocabulary": "主題生字",
  "part-of-speech": "詞性練習", synonyms: "同義詞", "error-identifier": "錯因分析",
  "learning-roadmap": "英文學習路線", spelling: "拼寫練習", "reading-logic": "閱讀題型邏輯",
  "translation-skills": "英譯中學習", "business-school": "商學院英文", "complex-questions": "英文複雜問句",
  "leisurely-reading": "英文導讀", "english-humour-speaking": "英文幽默會話",
  "english-humour-writing": "英文幽默寫作", "english-joke-collection": "英文笑話", "argument-learning": "論證學習",
  "fragmented-reading": "碎片閱讀", "song-appreciation": "英文歌聆聽", "precise-language": "精準措詞",
  "false-friends": "同形異義詞", "english-in-shows": "影視英文", "ted-talk-english": "Ted Talk 英文",
  "poem-english": "詩句賞識", "junior-exam-prep": "考試溫習", "bookmark-directory": "學生書簽總目錄", execution: "執行動力",
  "reading-comprehension": "閱讀理解", "eddie-farm": "Eddie Farm 積分",
  "polysemy-lab": "一詞多義",
  "natural-english": "自然英文",
  "excellent-learning": "英文口音",
  "country-name-spelling": "國家名稱拼寫", "speech-curation": "名人演講精選", "chip-course": "晶片設計課程",
  "junior-quiz-review": "測驗溫習", "news-discussion": "熱議新聞討論", "news-reader": "日常聆聽系統", liaison: "英文連音", "daily-reading": "日常閱讀理解", "ielts-writing-preview": "IELTS 寫作預覽",
  "ielts-chart-teaching": "IELTS 圖表教學", "literary-device": "修辭手法系統", "dse-practical-writing": "DSE 實用文練習",
  "policy-discussion": "政策討論", "dse-argument-bank": "DSE 論點大全",
  abbreviation: "英文縮寫", "adults-stories": "成人故事", "childrens-stories": "兒童故事", cre: "CRE 練習",
  "eddy-dialogue-index": "Eddy 對話圖鑑", homonomy: "同音詞學習", "mock-exam": "模擬考試",
  "teens-stories": "青少年故事", "thematic-vocabulary-learning": "主題詞彙學習"
});
assert.deepEqual(Object.keys(shortNames).sort(), systems.map(({ id }) => id).sort(), "every app needs an intentional short name");
assert.equal(new Set(Object.values(shortNames)).size, systems.length, "installed app short names must be distinct");

const appNames = Object.freeze({
  schedule: "Edmund 每週功課安排系統",
  progress: "Edmund 英文發展進度表",
  "parent-communication": "Edmund 家長溝通",
  listening: "Edmund 英語聆聽",
  speaking: "Edmund 英語說話",
  "phrasal-verbs": "動詞片語系統",
  proverbs: "Edmund 諺語系統",
  idioms: "Edmund 英文成語"
});

const customIconApps = new Set(Object.keys(appNames));
const themeColors = Object.freeze({ "eddy-review": "#1b112d", "natural-english": "#81543d", "polysemy-lab": "#173e48", "parent-communication": "#72598f", execution: "#221d36", "reading-comprehension": "#153f3a", liaison: "#0d7f78", "daily-reading": "#173f3a", "excellent-learning": "#10362f" });
const backgroundColors = Object.freeze({ "eddy-review": "#180f28", "natural-english": "#fbf6ee", "polysemy-lab": "#f5f5ef", "parent-communication": "#f3edfb", execution: "#f4f0e9", "reading-comprehension": "#f2f6f3", liaison: "#f3f7f5", "daily-reading": "#eef2ea", "excellent-learning": "#f4f2e9" });
const defaultIcons = Object.freeze([
  { src: "/assets/icons/icon-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
  { src: "/assets/icons/edmundeducation-logo-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
  { src: "/assets/icons/icon-maskable-192x192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
  { src: "/assets/icons/icon-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
]);

function iconsFor(id) {
  if (!customIconApps.has(id)) return defaultIcons;
  const base = `/assets/icons/apps/${id}`;
  return [
    { src: `${base}/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
    { src: `${base}/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
    { src: `${base}/icon-maskable-192.png`, sizes: "192x192", type: "image/png", purpose: "maskable" },
    { src: `${base}/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" }
  ];
}

function nameFor(system) {
  return appNames[system.id] || `${system.zh}｜EdmundEducation`;
}

const manifests = systems.map((system) => ({
  system,
  path: `pwa-manifests/${system.id}.webmanifest`,
  content: `${JSON.stringify({
    id: `/apps/${system.id}`,
    name: nameFor(system),
    short_name: shortNames[system.id],
    description: `${system.zh}（${system.en}）EdmundEducation 學習系統。`,
    lang: "zh-Hant-HK", dir: "ltr", start_url: `/${system.href}?source=pwa`, scope: "/",
    display: "standalone", orientation: "any",
    background_color: backgroundColors[system.id] || "#f4f6fb",
    theme_color: themeColors[system.id] || "#20283d",
    categories: ["education", "productivity"], prefer_related_applications: false, icons: iconsFor(system.id)
  }, null, 2)}\n`
}));
const catalogueContent = `// Generated by tools/generate-system-pwa-manifests.mjs.\nexport const EDMUND_PWA_APPS = Object.freeze(${JSON.stringify(systems.map((system) => ({
  ...system, name: nameFor(system), shortName: shortNames[system.id],
  manifest: `/pwa-manifests/${system.id}.webmanifest`
})), null, 2)}.map(Object.freeze));\n`;

const stale = [];
async function expectOrWrite(path, content) {
  const url = new URL(path, root);
  if (check) {
    const actual = await readFile(url, "utf8").catch(error => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
    if (actual !== content) stale.push(path);
  } else {
    await writeFile(url, content, "utf8");
  }
}

if (!check) await mkdir(new URL("pwa-manifests/", root), { recursive: true });
for (const { system, path, content } of manifests) {
  if (check && !await stat(new URL(system.href, root)).catch(error => {
    if (error.code === "ENOENT") return null;
    throw error;
  })) {
    stale.push(system.href);
    continue;
  }
  await expectOrWrite(path, content);
  const htmlUrl = new URL(system.href, root);
  const html = await readFile(htmlUrl, "utf8");
  const expectedHref = `/pwa-manifests/${system.id}.webmanifest`;
  if (protectedHtml.has(system.href)) {
    if (check && !new RegExp(`<link rel="manifest" href="${expectedHref.replaceAll("/", "\\/")}">`).test(html)) stale.push(system.href);
    continue;
  }
  const manifestPattern = /<link rel="manifest" href="[^"]+">/;
  let next = manifestPattern.test(html)
    ? html.replace(manifestPattern, `<link rel="manifest" href="${expectedHref}">`)
    : html.replace(/<\/head>/, `  <link rel="manifest" href="${expectedHref}">\n</head>`);
  assert.ok(html.includes(`href="${expectedHref}"`) || next !== html, `${system.href}: missing </head> insertion point for manifest link`);
  next = next.replace(/(<meta name="viewport" content=")([^"]*)(">)/i, (match, before, content, after) => (
    content.includes("viewport-fit=cover") ? match : `${before}${content},viewport-fit=cover${after}`
  ));
  next = next.replace(/(<meta name="apple-mobile-web-app-status-bar-style" content=")[^"]*(">)/i, "$1default$2");
  const appTitleTag = `<meta name="apple-mobile-web-app-title" content="${shortNames[system.id]}">`;
  let appTitleSeen = false;
  next = next.replace(/<meta name="apple-mobile-web-app-title" content="[^"]*">/gi, () => {
    if (appTitleSeen) return "";
    appTitleSeen = true;
    return appTitleTag;
  });
  const appleIcons = customIconApps.has(system.id)
    ? [180, 167, 152].map((size) => `<link rel="apple-touch-icon" sizes="${size}x${size}" href="/assets/icons/apps/${system.id}/apple-touch-icon-${size}.png">`)
    : [
        '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
        '<link rel="apple-touch-icon" sizes="167x167" href="/assets/icons/apple-touch-icon-167x167.png">',
        '<link rel="apple-touch-icon" sizes="152x152" href="/assets/icons/apple-touch-icon-152x152.png">'
      ];
  const requiredHeadSnippets = [
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" type="image/png" sizes="48x48" href="/assets/icons/favicon-48x48.png">',
    '<meta name="mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    appTitleTag,
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
    ...appleIcons,
    '<link rel="stylesheet" href="/pwa-ui.css">'
  ];
  if (!/<meta name="theme-color"/i.test(next)) {
    requiredHeadSnippets.unshift(`<meta name="theme-color" content="${themeColors[system.id] || "#20283d"}">`);
  }
  const missingHeadSnippets = requiredHeadSnippets.filter((snippet) => !next.includes(snippet));
  if (missingHeadSnippets.length) {
    next = next.replace(/<\/head>/, `  ${missingHeadSnippets.join("\n  ")}\n</head>`);
  }
  if (!next.includes('src="/pwa-register.js"')) {
    next = next.replace(/<\/head>/, `  <script defer src="/pwa-register.js"></script>\n</head>`);
  }
  assert.ok(next.includes('src="/pwa-register.js"'), `${system.href}: missing </head> insertion point for PWA runtime`);
  if (check && html !== next) stale.push(system.href);
  else if (!check && next !== html) await writeFile(htmlUrl, next, "utf8");
}
await expectOrWrite("pwa-app-catalog.mjs", catalogueContent);

if (stale.length) throw new Error(`Regenerate PWA files: ${stale.join(", ")}`);
console.log(`${check ? "Verified" : "Generated"} ${systems.length} distinct system manifests and static page links${protectedHtml.size ? " (two protected page links are managed separately)" : ""}.`);
