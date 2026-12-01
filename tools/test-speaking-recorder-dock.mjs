import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "speaking-system.html"), "utf8");
const script = readFileSync(resolve(root, "speaking-system.js"), "utf8");
const styles = readFileSync(resolve(root, "speaking-system.css"), "utf8");
const transcription = readFileSync(resolve(root, "speaking-transcription-controls.mjs"), "utf8");

assert.doesNotMatch(html, /speaking-performance-indicator\.(?:css|js)/, "performance indicator assets must not load");
assert.match(script, /class="recorder-dock" data-recorder-dock/, "practice views need a recorder dock");
assert.match(script, /data-recorder-panel-toggle aria-expanded="false"/, "the compact launcher must be collapsed initially");
assert.match(script, /data-recorder-card hidden/, "the full recorder must be hidden initially");
assert.match(script, /setRecorderDockExpanded\(true\)/, "the launcher must expand the recorder");
assert.match(script, /setRecorderDockExpanded\(false\)/, "the close control must collapse the recorder");
assert.doesNotMatch(script, /renderAttemptPerformanceChecklist/, "recording previews must not render performance indicators");
assert.match(styles, /\.recorder-dock\s*\{[^}]*position:\s*fixed/s, "the launcher must stay at the viewport edge");
assert.match(styles, /\.recorder-card\[hidden\][^{]*\{[^}]*display:\s*none/s, "hidden recorder panels must not occupy the view");
assert.match(styles, /\.recorder-dock \.recorder-card\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s, "the expanded recorder must use one resilient column");
assert.match(styles, /\.recorder-dock \.recorder-card > \*\s*\{[^}]*grid-column:\s*1 \/ -1[^}]*min-width:\s*0/s, "injected recorder controls must span the sheet without overflowing");
assert.match(styles, /\.recorder-dock \[data-reading-model\]\s*\{[^}]*width:\s*100%[^}]*max-width:\s*100%[^}]*min-width:\s*0/s, "long model-answer options must stay inside the recorder");
assert.match(styles, /\.recorder-dock \[data-transcription-control\]\s*\{[^}]*grid-column:\s*1 \/ -1[^}]*min-width:\s*0/s, "transcription controls must not collapse into a narrow grid track");
assert.match(transcription, /if\(history\)history\.before\(section\)/, "transcription controls must appear before recording history");

console.log("Speaking recorder dock checks passed.");
