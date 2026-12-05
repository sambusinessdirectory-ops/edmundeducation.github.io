import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const [html, script, styles, dataSource, uiSource] = await Promise.all([
  readFile(new URL("speaking-system.html", root), "utf8"),
  readFile(new URL("speaking-system.js", root), "utf8"),
  readFile(new URL("speaking-system.css", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-data.js", root), "utf8"),
  readFile(new URL("speaking-impromptu-hkpf-ui.js", root), "utf8")
]);

const context = { window: {}, Math };
vm.createContext(context);
vm.runInContext(dataSource, context);
vm.runInContext(uiSource, context);

const data = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF;
const ui = context.window.EDMUND_SPEAKING_IMPROMPTU_HKPF_UI;

assert.equal(data.singleWord.length, 344, "all Single Word PDF rows must be present");
assert.equal(data.shortPhrase.length, 380, "all Short Phrase PDF rows must be present");
assert.ok([...data.singleWord, ...data.shortPhrase].every(item => /^[A-E]$/.test(item.type)), "every prompt needs a PDF Type A-E classification");
assert.ok([...data.singleWord, ...data.shortPhrase].every(item => item.question && item.ideas.includes("→") && item.script === ""), "each prompt needs a question and thinking path while scripts remain blank");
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
assert.match(singleRows, /impromptu-script-blank[^>]*><\/div>/, "the full script body must remain blank");

const practice = ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, false);
assert.match(practice, /Blind Loyalty/);
assert.doesNotMatch(practice, /Thinking Path/, "practice hints stay hidden initially");
assert.match(ui.practiceHtml({ ...data.shortPhrase[0], kind: "phrase" }, true), /Thinking Path/);

assert.ok(html.indexOf("speaking-impromptu-hkpf-data.js") < html.indexOf("speaking-system.js"), "data must load before the main application");
assert.ok(html.indexOf("speaking-impromptu-hkpf-ui.js") < html.indexOf("speaking-system.js"), "UI helpers must load before the main application");
for (const view of ["impromptu-agencies", "impromptu-hkpf", "impromptu-list", "impromptu-practice"]) assert.match(script, new RegExp(`case "${view}"`));
assert.match(script, /data-impromptu-search/);
assert.match(script, /data-impromptu-hint/);
assert.match(styles, /\.choice-card-wrap:has\(\[data-exam="impromptu"\]\)\s*\{\s*order:\s*8/);
assert.match(styles, /@media \(max-width: 680px\)[\s\S]*\.impromptu-agency-grid,[\s\S]*grid-template-columns:\s*1fr/);

console.log("HKPF Impromptu: 724 PDF prompts, agency/category navigation, reveal-on-click guides, blank scripts, random practice hinting and responsive styling passed.");
