import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "speaking-system.html"), "utf8");
const script = readFileSync(resolve(root, "speaking-system.js"), "utf8");
const styles = readFileSync(resolve(root, "speaking-system.css"), "utf8");

assert.doesNotMatch(html, /speaking-performance-indicator\.(?:css|js)/, "performance indicator assets must not load");
assert.match(script, /class="recorder-dock" data-recorder-dock/, "practice views need a recorder dock");
assert.match(script, /data-recorder-panel-toggle aria-expanded="false"/, "the compact launcher must be collapsed initially");
assert.match(script, /data-recorder-card hidden/, "the full recorder must be hidden initially");
assert.match(script, /setRecorderDockExpanded\(true\)/, "the launcher must expand the recorder");
assert.match(script, /setRecorderDockExpanded\(false\)/, "the close control must collapse the recorder");
assert.doesNotMatch(script, /renderAttemptPerformanceChecklist/, "recording previews must not render performance indicators");
assert.match(styles, /\.recorder-dock\s*\{[^}]*position:\s*fixed/s, "the launcher must stay at the viewport edge");
assert.match(styles, /\.recorder-card\[hidden\][^{]*\{[^}]*display:\s*none/s, "hidden recorder panels must not occupy the view");

console.log("Speaking recorder dock checks passed.");
