import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const spellingHtml = fs.readFileSync(new URL("../spelling-system.html", import.meta.url), "utf8");
assert.match(spellingHtml, /spelling-practice\.js\?v=20261210-case-focus1/, "The case-toggle focus fix needs a fresh browser cache pin.");

const deckSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL("../flashcards-jayden-test-november-2026-data.js", import.meta.url), "utf8"), deckSandbox);
globalThis.window = deckSandbox.window;

const {
  VOCABULARY,
  characterLabel,
  compactDeckLabel,
  createMask,
  isAnswerCorrect,
  letterForKeyboardCase,
  letterPositions,
  normalizeSpellingAnswer,
  parseSpellingHomeworkAssignment,
  searchMatches,
  searchTokens,
  selectRandomIds,
  selectRangeIds,
  summarizeAttempts,
  requiredCorrectTotal,
  testedPositionCount
} = await import("../spelling-practice-core.mjs?jayden-deck");

assert.equal(VOCABULARY.length, 183, "The spelling bank must contain every unique Jayden deck entry.");
assert.equal(new Set(VOCABULARY.map((entry) => entry.word)).size, VOCABULARY.length, "Spelling entries must be unique.");
assert.ok(VOCABULARY.every((entry) => entry.word && entry.meaning && entry.characters.length === [...entry.word].length), "Every word needs a meaning and character array.");
assert.equal(characterLabel("alien"), "a · l · i · e · n");
assert.equal(characterLabel("graphic novel"), "g · r · a · p · h · i · c · / · n · o · v · e · l");
assert.deepEqual(letterPositions("a b"), [0, 2], "Spaces must never become tested positions.");
assert.equal(testedPositionCount("alien", 50), 3, "Odd letter counts must round upward.");
assert.equal(testedPositionCount("ghosts", 50), 3);
assert.equal(testedPositionCount("alien", 100), 5);
assert.equal(createMask("alien", 50, () => 0).length, 3);
assert.ok(createMask("supernatural being", 100, () => 0).every((position) => position !== 12), "The phrase space must remain visible.");
assert.ok(VOCABULARY.some((entry) => entry.word === "landmines everywhere"), "Multi-word vocabulary must be available.");
assert.ok(VOCABULARY.some((entry) => entry.word === "it is important to note that…"), "Long phrase entries must be available.");
const audioSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL("../spelling-jayden-audio-manifest.js", import.meta.url), "utf8"), audioSandbox);
assert.ok(VOCABULARY.every((entry) => audioSandbox.window.EDMUND_SPELLING_AUDIO[entry.word]), "Every spelling entry needs a mapped recording.");

const commonTrapSandbox = { window: { SPELLING_SELECTION_CATALOG: { libraries: [], decks: [], entries: [] } } };
vm.runInNewContext(fs.readFileSync(new URL("../spelling-common-traps-catalog.js", import.meta.url), "utf8"), commonTrapSandbox);
vm.runInNewContext(fs.readFileSync(new URL("../spelling-common-traps-audio-manifest.js", import.meta.url), "utf8"), commonTrapSandbox);
const commonTrapWords = new Set(commonTrapSandbox.window.SPELLING_SELECTION_CATALOG.entries.map((entry) => entry.word));
assert.equal(commonTrapWords.size, 494, "Common Spelling Traps must retain all unique terms.");
assert.ok([...commonTrapWords].every((word) => commonTrapSandbox.window.EDMUND_COMMON_TRAPS_AUDIO[word]), "Every Common Spelling Traps term needs a mapped recording.");
assert.equal(commonTrapSandbox.window.EDMUND_COMMON_TRAPS_AUDIO_META.voice, "af_heart", "Common traps must use the American female Kokoro voice.");
const selectionSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL("../spelling-selection-catalog.js", import.meta.url), "utf8"), selectionSandbox);
const capitalizedSelectionWords = selectionSandbox.window.SPELLING_SELECTION_CATALOG.entries.map((entry) => entry.word).filter((word) => /[A-Z]/.test(word));
assert.ok(capitalizedSelectionWords.length > 800, "The spelling catalogue must preserve its substantial set of capitalized names and phrases.");
assert.ok(capitalizedSelectionWords.includes("a big part of Chinese culture"), "Stored internal capitals must remain intact.");
assert.ok(commonTrapWords.has("January"), "Common Spelling Traps must preserve initial capitals.");
assert.equal(requiredCorrectTotal(10, 2), 20);
assert.equal(isAnswerCorrect("alien", { 0: "A", 2: "i", 4: "n" }), false, "An uppercase answer must not match a lowercase stored letter.");
assert.equal(isAnswerCorrect("Alien", { 0: "A", 2: "i", 4: "n" }), true, "The exact stored capitalization must be accepted.");
assert.equal(isAnswerCorrect("Alien", { 0: "a", 2: "i", 4: "n" }), false, "A lowercase answer must not match an uppercase stored letter.");
assert.equal(isAnswerCorrect("alien", { 0: "e", 2: "i", 4: "n" }), false);
assert.equal(normalizeSpellingAnswer("  Alien   name  "), "Alien name");
assert.notEqual(normalizeSpellingAnswer("Alien"), normalizeSpellingAnswer("alien"), "Whole-line checking must preserve case.");
assert.equal(letterForKeyboardCase("q", false), "q");
assert.equal(letterForKeyboardCase("q", true), "Q");
assert.equal(compactDeckLabel("Model Essay 20 - IELTS - Cause _ Solution Type - (Band 9 示範) - Task 2"), "Model Essay 20");
assert.equal(searchMatches("Model Essay 20 - Problem and Cause 問題與成因題", searchTokens("essay 20 成因")), true);
assert.deepEqual(selectRangeIds(["a", "b", "c", "d"], 2, 2), ["b", "c"]);
const randomSelection = selectRandomIds(["a", "b", "c", "d"], 3, () => 0);
assert.equal(randomSelection.length, 3);
assert.equal(new Set(randomSelection).size, 3);
const homeworkDecks = [{
  id: "ielts-opinion-5",
  label: "Model Essay 5 IELTS - Opinion",
  libraryId: "model-essays",
  groupId: "ielts",
  sectionId: "opinions",
  entryIds: ["a", "b", "c", "d", "e"]
}];
const standardAssignment = parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=standard", homeworkDecks);
assert.deepEqual([...standardAssignment.selectedIds], ["a", "b", "c", "d", "e"]);
assert.equal(standardAssignment.queueMode, "random", "Standard homework should retain the normal shuffled practice mode.");
assert.equal(parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=ordered", homeworkDecks).queueMode, "ordered");
const randomAssignment = parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=random&count=3", homeworkDecks, () => 0);
assert.equal(randomAssignment.selectedIds.length, 3);
assert.equal(new Set(randomAssignment.selectedIds).size, 3);
const firstTwoAssignment = parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=range&start=1&count=2", homeworkDecks);
assert.deepEqual([...firstTwoAssignment.selectedIds], ["a", "b"]);
assert.equal(firstTwoAssignment.queueMode, "ordered");
assert.equal(parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=random&count=6", homeworkDecks), null);
assert.equal(parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=range&start=5&count=2", homeworkDecks), null);
assert.equal(parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&mode=standard&count=1", homeworkDecks), null);
assert.equal(parseSpellingHomeworkAssignment("?deck=ielts-opinion-5&deck=ielts-opinion-5&mode=standard", homeworkDecks), null);
const attemptRecords = summarizeAttempts([
  { at: 10, wordId: "sp-001", word: "alien", answer: "alein", correct: false },
  { at: 20, wordId: "sp-001", word: "alien", answer: "alien", correct: true },
  { at: 30, wordId: "sp-002", word: "ghost", answer: "gost", correct: false }
]);
assert.deepEqual({ correct: attemptRecords.get("sp-001").correctCount, wrong: attemptRecords.get("sp-001").wrongCount }, { correct: 1, wrong: 1 });
assert.ok(attemptRecords.get("sp-001").lastCorrectAt > attemptRecords.get("sp-001").lastWrongAt, "A later correct answer must resolve a wrong record.");

const masks = new Set(Array.from({ length: 60 }, () => createMask("alien", 50).join(",")));
assert.ok(masks.size > 1, "Repeated presentations must support randomized masks.");

console.log(`PASS: ${VOCABULARY.length} unique words and phrases, character splitting, randomized masking, upward rounding and correct-only totals.`);
