import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(toolsDir, "..");
const source = readFileSync(path.join(siteDir, "speaking-system.js"), "utf8");
const css = readFileSync(path.join(siteDir, "speaking-system.css"), "utf8");
const html = readFileSync(path.join(siteDir, "speaking-system.html"), "utf8");
const transcription = readFileSync(path.join(siteDir, "speaking-transcription-controls.mjs"), "utf8");
const worker = readFileSync(path.join(siteDir, "workers/speaking-system/src/index.js"), "utf8");
const sql = readFileSync(path.join(siteDir, "supabase-speaking-system.sql"), "utf8");

function sourceBetween(startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Missing source marker: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Missing source marker: ${endMarker}`);
  return source.slice(start, end);
}

assert.match(source, /const PAGE_RECORDING_HISTORY_LIMIT = 20;/);
assert.match(source, /pageRecordings: \[\]/);
assert.match(source, /function archiveSavedPageRecording\(recording, context\)/);
assert.match(source, /archiveSavedPageRecording\(response\?\.recording, context\)/);
assert.match(source, /data-page-recording-list/);
assert.match(source, /data-download-page-recording/);
assert.match(source, /儲存這段錄音/);
assert.match(source, /＋ 再錄一段/);
assert.match(source, /if \(!\(await preflightRecordingQuota\(\)\)\) return;/, "every new recording must retain the per-student quota preflight");
assert.doesNotMatch(html, /speaking-performance-indicator\.(?:css|js)/, "practice and recording views must not load the performance indicator");
assert.doesNotMatch(source, /renderAttemptPerformanceChecklist/, "My Recordings must not render performance indicators");

const part1 = sourceBetween("function renderPart1Exercise(", "function renderPart3Model(");
assert.ok(part1.indexOf("${renderRecorderCard(exercise)}") < part1.indexOf('<section class="part1-dialogue-stage"'), "Part 1 recorder should be reachable before its long dialogue");
const part3 = sourceBetween("function renderPart3Exercise(", "function focusRoutedQuestion(");
assert.ok(part3.indexOf("${renderRecorderCard(exercise)}") < part3.indexOf('<section class="part3-response-section"'), "Part 3 recorder should be reachable before its long response content");
const standard = sourceBetween("function renderExercise(", "function currentAudioContext(");
assert.ok(standard.indexOf("${renderRecorderCard(exercise)}") < standard.indexOf('<div class="response-grid"'), "standard recorder should be reachable before the model-answer grid");

const baseRecorderCss = css.match(/\.recorder-card \{([\s\S]*?)\n\}/)?.[1] || "";
assert.ok(baseRecorderCss, "base recorder styles must remain available");
assert.doesNotMatch(baseRecorderCss, /position:\s*sticky/, "the Speaking recorder must not use sticky positioning");
assert.match(css, /\.recorder-dock \{[\s\S]*?position: fixed;[\s\S]*?right: max\(18px, env\(safe-area-inset-right\)\);[\s\S]*?bottom: calc\(18px \+ env\(safe-area-inset-bottom\)\);/, "the compact recorder launcher must stay at the bottom right");
assert.match(css, /\.recorder-dock-launcher \{[\s\S]*?min-width: 94px;[\s\S]*?min-height: 48px;/, "the initial recording control must remain compact");
assert.match(css, /\.recorder-card\[hidden\][\s\S]*?display: none;/, "the full recorder must not block model answers before users open it");
assert.match(css, /\.recorder-dock \.recorder-card \{[\s\S]*?width: min\(420px,[\s\S]*?grid-template-columns: minmax\(0, 1fr\);[\s\S]*?overflow-x: hidden;/, "the expanded recorder must be a bounded single-column sheet");
assert.match(css, /\.recorder-dock \.recorder-card > \* \{[\s\S]*?grid-column: 1 \/ -1;[\s\S]*?min-width: 0;/, "every direct recorder control must occupy the full resilient grid track");
assert.match(css, /\.recorder-dock \[data-reading-model\] \{[\s\S]*?width: 100%;[\s\S]*?max-width: 100%;[\s\S]*?min-width: 0;/, "long read-aloud options must not widen or crush the recorder grid");
assert.match(css, /\.recorder-dock \[data-transcription-control\] \{[\s\S]*?grid-column: 1 \/ -1;[\s\S]*?min-width: 0;/, "transcription must not collapse into a vertical strip");
assert.match(transcription, /const history=host\.querySelector\('\.page-recording-history'\);[\s\S]*?history\.before\(section\)/, "transcription belongs before recording history in the sheet");
assert.doesNotMatch(css, /\.recorder-card\.is-floating/, "the recorder must not auto-expand into a floating overlay");
assert.match(css, /\.page-recording-list \{[\s\S]*?max-height: 260px;[\s\S]*?overflow: auto;/);
assert.match(css, /@media \(max-width: 820px\) \{[\s\S]*?\.recorder-dock \{[\s\S]*?right: max\(7px, env\(safe-area-inset-right\)\);[\s\S]*?bottom: calc\(7px \+ env\(safe-area-inset-bottom\)\);/);
assert.match(source, /data-recorder-panel-toggle aria-expanded="false"/, "the recording launcher must start collapsed");
assert.match(source, /data-recorder-card hidden/, "the full recording panel must start hidden");
assert.match(source, /function setRecorderDockExpanded\(expanded,[\s\S]*?card\.hidden = !expanded;[\s\S]*?launcher\.hidden = expanded;/, "the launcher must control the full recording panel");
assert.match(source, /if \(!expanded && recordingBusy\)[\s\S]*?return false;/, "active recording steps must keep their controls visible");
assert.doesNotMatch(source, /function updateFloatingRecorder\(/, "scrolling must not auto-expand the recorder");

const makeClassList = () => {
  const values = new Set();
  return {
    add: (...names) => names.forEach(name => values.add(name)),
    remove: (...names) => names.forEach(name => values.delete(name)),
    contains: name => values.has(name),
    toggle: (name, force) => {
      const enabled = force === undefined ? !values.has(name) : Boolean(force);
      if (enabled) values.add(name); else values.delete(name);
      return enabled;
    }
  };
};
const makeStyle = () => {
  const values = new Map();
  return {
    setProperty: (name, value) => values.set(name, value),
    removeProperty: name => values.delete(name),
    getPropertyValue: name => values.get(name) || "",
    set height(value) { values.set("height", value); },
    get height() { return values.get("height") || ""; }
  };
};
const focusLog = [];
const recordButtonMock = { focus: () => focusLog.push("record") };
const cardMock = {
  classList: makeClassList(),
  style: makeStyle(),
  hidden: true,
  querySelector: selector => selector === "[data-record-toggle]" ? recordButtonMock : null
};
const launcherAttributes = new Map();
const launcherMock = {
  classList: makeClassList(),
  hidden: false,
  setAttribute: (name, value) => launcherAttributes.set(name, value),
  focus: () => focusLog.push("launcher")
};
const dockMock = {
  classList: makeClassList(),
  querySelector: selector => selector === "[data-recorder-card]" ? cardMock : selector === "[data-recorder-panel-toggle]" ? launcherMock : null
};
const dockState = {
  mediaRecorder: null,
  recordingPermissionPending: false,
  recordingProcessing: false,
  recordingTransition: "",
  practiceUploadBusy: false
};
const toastMessages = [];
const dockHelpers = Function(
  "state", "window", "document", "toast",
  `${sourceBetween("function setRecorderDockExpanded(", "function setupFloatingRecorder(")}; return { setRecorderDockExpanded };`
)(dockState, { requestAnimationFrame: callback => callback() }, { querySelector: selector => selector === "[data-recorder-dock]" ? dockMock : null }, message => toastMessages.push(message));

assert.equal(dockHelpers.setRecorderDockExpanded(true), true);
assert.equal(cardMock.hidden, false);
assert.equal(launcherMock.hidden, true);
assert.equal(launcherAttributes.get("aria-expanded"), "true");
assert.equal(focusLog.at(-1), "record");

assert.equal(dockHelpers.setRecorderDockExpanded(false), true);
assert.equal(cardMock.hidden, true);
assert.equal(launcherMock.hidden, false);
assert.equal(launcherAttributes.get("aria-expanded"), "false");
assert.equal(focusLog.at(-1), "launcher");

dockState.mediaRecorder = { state: "recording" };
assert.equal(dockHelpers.setRecorderDockExpanded(false), false, "active recording controls must not be hidden");
assert.equal(toastMessages.length, 1);

assert.match(sql, /Ordinary non-exam practice is repeatable/, "ordinary practice recordings must remain repeatable in the database");
assert.match(worker, /const attemptId = crypto\.randomUUID\(\)/, "each ordinary upload must receive its own recording ID");
assert.match(worker, /rpc\(env, "speaking_reserve_recording_attempt"/, "uploads must retain the atomic quota reservation");
assert.match(worker, /rpc\(env, "speaking_set_recording_performance_checklist"/, "the Worker must persist the checklist before uploading audio");
assert.match(sql, /performance_checklist jsonb/, "recording attempts must store a checklist snapshot");
assert.match(sql, /speaking_set_recording_performance_checklist/, "the schema must include the private checklist mutation RPC");

console.log("Speaking compact recorder multi-recording workflow checks passed.");
