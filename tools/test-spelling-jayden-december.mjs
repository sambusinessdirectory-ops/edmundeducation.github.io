import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const window = { SPELLING_SELECTION_CATALOG: { libraries: [], decks: [], entries: [], counts: {} } };
vm.runInNewContext(fs.readFileSync(path.join(root, "spelling-jayden-december-catalog.js"), "utf8"), { window, Object });
const catalog = window.SPELLING_SELECTION_CATALOG;
const library = catalog.libraries.find((item) => item.id === "student-custom");
const deck = catalog.decks.find((item) => item.id === "jayden-december-spelling-2026");

assert.equal(library.label, "學生特製");
assert.equal(library.studentName, "Jayden");
assert.equal(library.directDecks, true);
assert.equal(deck.label, "December Spelling");
assert.equal(deck.entryIds.length, 114);
assert.equal(catalog.entries.length, 114);
assert.equal(new Set(catalog.entries.map((entry) => entry.word)).size, 114);
for (const term of ["Diwali", "Jember Fashion Carnaval", "Australia", "Australian", "the UK", "British", "Florence", "Sun", "The Last Supper", "Ninety-Five Theses", "French Revolution"]) {
  assert.ok(catalog.entries.some((entry) => entry.word === term), `Missing photographed term: ${term}`);
}

const audioWindow = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "spelling-jayden-december-audio-manifest.js"), "utf8"), { window: audioWindow, Object });
const manifest = audioWindow.EDMUND_JAYDEN_DECEMBER_SPELLING_AUDIO;
assert.equal(Object.keys(manifest).length, 114);
assert.equal(audioWindow.EDMUND_JAYDEN_DECEMBER_SPELLING_AUDIO_META.engine, "Kokoro-82M");
assert.equal(audioWindow.EDMUND_JAYDEN_DECEMBER_SPELLING_AUDIO_META.voice, "af_heart");
for (const entry of catalog.entries) {
  const source = manifest[entry.word];
  assert.ok(source, `Missing audio mapping: ${entry.word}`);
  const audioPath = path.join(root, source);
  assert.ok(fs.existsSync(audioPath), `Missing audio file: ${source}`);
  assert.ok(fs.statSync(audioPath).size > 1000, `Implausibly small audio file: ${source}`);
}

const html = fs.readFileSync(path.join(root, "spelling-system.html"), "utf8");
const practice = fs.readFileSync(path.join(root, "spelling-practice.js"), "utf8");
assert.match(html, /spelling-jayden-december-catalog\.js\?v=20261206-1/);
assert.match(html, /spelling-jayden-december-audio-manifest\.js\?v=20261206-1/);
assert.match(practice, /function canAccessLibrary\(libraryId\)/);
assert.match(practice, /studentName === normalizeAccountName\(activeUser\?\.name\)/);
assert.match(practice, /filter\(\(library\) => canAccessLibrary\(library\.id\)\)/);
assert.match(practice, /!canAccessLibrary\(assignment\.libraryId\)/);

console.log("PASS: Jayden-only 學生特製 / December Spelling, 114 photographed terms and 114 Kokoro clips verified.");
