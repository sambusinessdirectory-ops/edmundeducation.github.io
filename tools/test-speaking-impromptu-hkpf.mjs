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
assert.ok(data.shortPhrase.every(item => item.script === ""), "Short Phrase scripts are outside this release");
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
assert.match(singleRows, /Type A/);
assert.match(singleRows, /完整講稿/);
assert.match(singleRows, /Good morning, everyone/);
assert.match(singleRows, /<audio controls preload="none"/, "completed passages need a Kokoro player");
assert.match(singleRows, /edmund-neural-audio\.edmundeducation\.workers\.dev/);
assert.match(ui.questionRowsHtml("single", "Blockchain"), /impromptu-script-blank[^>]*><\/div>/, "questions absent from Sheet1 must remain blank");

const practice = ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, false);
assert.match(practice, /Blind Loyalty/);
assert.doesNotMatch(practice, /Thinking Path/, "practice hints stay hidden initially");
assert.match(ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, true), /Thinking Path/);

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

const audio = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO;
const audioMeta = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_META;
assert.equal(audioMeta.engine, "Kokoro-82M");
assert.equal(audioMeta.voice, "bm_fable");
assert.equal(audioMeta.language, "en-gb");
assert.equal(audioMeta.count, 333);
assert.equal(audioMeta.complete, true);
assert.equal(Object.keys(audio).length, 333);
assert.equal(new Set(Object.values(audio)).size, 333);
assert.ok(Object.values(audio).every(path => path.startsWith("assets/speaking-system/audio/edmund-neural/part3/impromptu-hkpf/v1/") && path.endsWith(".mp3")));

console.log("HKPF Impromptu: 333 Sheet1 passages, 333 young British male Kokoro clips, reveal-on-click guides, random practice hinting and responsive styling passed.");
