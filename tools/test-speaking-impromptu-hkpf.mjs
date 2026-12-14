import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const [html, script, styles, scriptsSource, audioSource, dataSource, uiSource] = await Promise.all([
  readFile(new URL("speaking-system.html", root), "utf8"),
  readFile(new URL("speaking-system.js", root), "utf8"),
  readFile(new URL("speaking-system.css", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-scripts.js", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-audio-manifest.js", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-data.js", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-ui.js", root), "utf8")
]);

const context = { window: { EDMUND_AUDIO_URL: path => `https://edmund-neural-audio.edmundeducation.workers.dev/${path}` }, Math };
vm.createContext(context);
vm.runInContext(scriptsSource, context);
vm.runInContext(audioSource, context);
vm.runInContext(dataSource, context);
vm.runInContext(uiSource, context);

const data = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF;
const ui = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_UI;

assert.equal(data.singleWord.length, 344, "all Single Word PDF rows must be present");
assert.equal(data.shortPhrase.length, 380, "all Short Phrase PDF rows must be present");
assert.ok([...data.singleWord, ...data.shortPhrase].every(item => /^[A-E]$/.test(item.type)), "every prompt needs a PDF Type A-E classification");
assert.ok([...data.singleWord, ...data.shortPhrase].every(item => item.question && item.ideas.includes("→")), "each prompt needs a question and thinking path");
assert.equal(data.singleWord.filter(item => item.script).length, 333, "the supplied Sheet1 PDF must populate 333 Single Word passages");
assert.equal(data.singleWord.filter(item => !item.script).length, 11, "questions absent from the supplied sheet must remain blank");
assert.deepEqual(Array.from(data.shortPhrase.filter(item => !item.script), item => item.question), ["Ministerial System"]);
assert.ok(data.shortPhrase.filter(item => item.script).every(item =>
  item.script.startsWith("Good morning,") && item.script.length > 1500 &&
  !/Topic Type|思路|世界衛生組織/.test(item.script) && item.audio));
assert.ok(data.shortPhrase.filter(item => !item.script).every(item => !item.audio && !item.timings.length));
assert.ok(data.singleWord.filter(item => item.script).every(item => item.script.startsWith("Good morning, everyone.")), "every supplied passage needs the authored opening");
assert.ok(data.singleWord.filter(item => item.script).every(item => item.script.length > 900), "every supplied passage must be complete");
assert.ok(data.singleWord.filter(item => item.script).every(item => !/Edmund Education|highest dividends|instagram\.com/.test(item.script)), "PDF headers and footers must not leak into passages");
assert.equal(data.singleWord[0].question, "Loyalty");
assert.equal(data.shortPhrase[0].question, "Blind Loyalty");
assert.equal(data.singleWord.at(-1).question, "Purpose");
assert.equal(data.shortPhrase.at(-1).question, "Drinking Culture");

const agencies = ui.agenciesHtml();
assert.match(agencies, /HKPF/);
for (const code of ["GOVT", "HKFSD", "CSD", "ImmD", "C&amp;ED"]) assert.match(agencies, new RegExp(code));
assert.equal((agencies.match(/aria-disabled="true"/g) || []).length, 5, "only HKPF is available in this release");

const categories = ui.categoriesHtml();
for (const label of ["單字題", "Single Word", "短句題", "Short Phrase", "練習模式", "Practice Mode"]) assert.match(categories, new RegExp(label));
const singleRows = ui.questionRowsHtml("single", "Integrity");
assert.match(singleRows, /Integrity/);
assert.match(singleRows, /data-impromptu-details/, "question guides should render lazily when opened");
const integrityGuide = ui.detailsHtml(data.singleWord.find(item => item.question === "Integrity"));
assert.match(integrityGuide, /Type A/);
assert.match(integrityGuide, /完整講稿/);
assert.match(integrityGuide.replace(/<[^>]+>/g, ""), /Good morning, everyone/);
assert.match(integrityGuide, /<audio controls preload="none"/, "completed passages need a Kokoro player");
assert.match(integrityGuide, /edmund-neural-audio\.edmundeducation\.workers\.dev/);
assert.match(ui.detailsHtml(data.singleWord.find(item => item.question === "Blockchain")), /impromptu-script-blank[^>]*><\/div>/, "questions absent from Sheet1 must remain blank");

const practice = ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, false);
assert.match(practice, /Blind Loyalty/);
assert.doesNotMatch(practice, /Thinking Path/, "practice hints stay hidden initially");
assert.match(ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, true), /Thinking Path/);
assert.match(ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, true), /<audio controls/);
const picker = ui.practiceModePickerHtml("");
for (const label of ["Single Word", "Short Phrase", "Single Word and Short Phrase"]) assert.match(picker, new RegExp(label));
assert.equal(ui.drawQuestion("", "single").kind, "single");
assert.equal(ui.drawQuestion("", "phrase").kind, "phrase");
const timedGuide = ui.detailsHtml({
  ...data.singleWord[0],
  timings: [["Good", 0.12, 0.35], ["morning", 0.36, 0.8], ["everyone", 0.81, 1.2]]
});
assert.match(timedGuide, /data-impromptu-rate="0\.75" aria-pressed="true"/);
assert.match(timedGuide, /data-impromptu-highlight/);
assert.match(timedGuide, /data-impromptu-timing-index="0" data-start="0\.120"/);
assert.match(timedGuide, /role="button" tabindex="0"/);
assert.match(timedGuide, /<option value="5">5X<\/option>/);

assert.ok(html.indexOf("speaking-impromptu-hkpf-scripts.js") < html.indexOf("speaking-impromptu-hkpf-data.js"), "scripts must load before data normalization");
assert.ok(html.indexOf("speaking-impromptu-hkpf-audio-manifest.js") < html.indexOf("speaking-impromptu-hkpf-data.js"), "audio must load before data normalization");
assert.ok(html.indexOf("speaking-impromptu-hkpf-data.js") < html.indexOf("speaking-system.js"), "data must load before the main application");
assert.ok(html.indexOf("speaking-impromptu-hkpf-ui.js") < html.indexOf("speaking-system.js"), "UI helpers must load before the main application");
for (const view of ["impromptu-agencies", "impromptu-hkpf", "impromptu-list", "impromptu-practice"]) assert.match(script, new RegExp(`case "${view}"`));
assert.match(script, /data-impromptu-search/);
assert.match(script, /data-impromptu-hint/);
assert.match(styles, /\.choice-card-wrap:has\(\[data-exam="impromptu"\]\)\s*\{\s*order:\s*8/);
assert.match(styles, /@media \(max-width: 680px\)[\s\S]*\.impromptu-agency-grid,[\s\S]*grid-template-columns:\s*1fr/);
assert.match(styles, /\.impromptu-script-copy/);
assert.match(styles, /\.impromptu-script-audio/);
assert.match(styles, /\.impromptu-reader-controls/);
assert.match(styles, /\.impromptu-timed-word\.is-spoken/);
assert.match(styles, /\.impromptu-practice-picker/);

const audio = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO;
const audioMeta = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_META;
const audioTimings = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_TIMINGS;
assert.equal(audioMeta.engine, "Kokoro-82M");
assert.equal(audioMeta.voice, "bm_fable");
assert.equal(audioMeta.language, "en-gb");
assert.equal(audioMeta.count, 712);
assert.equal(audioMeta.complete, true);
assert.equal(Object.keys(audio).length, 712);
assert.equal(new Set(Object.values(audio)).size, 712);
assert.ok(Object.values(audio).every(path => path.startsWith("assets/speaking-system/audio/edmund-neural/part3/impromptu-hkpf/v1/") && path.endsWith(".mp3")));
assert.equal(Object.keys(audioTimings).length, 712, "every completed passage needs audio-derived synchronization timings");
assert.equal(Object.values(audioTimings).reduce((total, rows) => total + rows.length, 0), 101304 + 115396);
const visibleWordPattern = /[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*/gu;
for (const question of [...data.singleWord, ...data.shortPhrase].filter(item => item.script)) {
  assert.equal(question.timings.length, question.script.match(visibleWordPattern)?.length || 0, `${question.question}: timing count must match visible words`);
  assert.ok(question.timings.every((row, index) => row[0] && Number.isFinite(row[1]) && Number.isFinite(row[2]) && row[2] > row[1] && (!index || row[1] >= question.timings[index - 1][2])), `${question.question}: timings must be positive and monotonic`);
}

console.log("HKPF Impromptu: 712 synchronized Kokoro passages, lazy reveal guides, playback/text controls, filtered random practice and responsive styling passed.");
