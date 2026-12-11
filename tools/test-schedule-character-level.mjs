import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const html = await readFile(new URL("../schedule-system.html", import.meta.url), "utf8");
const script = await readFile(new URL("../schedule-system.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../schedule-character-level.css", import.meta.url), "utf8");

assert.match(html, /data-character-level hidden/, "Character panel must be hidden before authentication");
assert.match(html, /data-character-level-mode="3d" aria-pressed="true">經典模式/, "3D Eddy must be labeled Classic and selected by default");
assert.match(html, /data-character-level-mode="adventure"/, "Adventure Eddy mode is missing");
assert.deepEqual([...html.matchAll(/<button[^>]+data-character-level-mode="([^"]+)"/g)].map((m) => m[1]), ["3d", "adventure"]);
assert.doesNotMatch(html, /(?:src|href)="[^"]*(?:eddy-classic-3d|schedule-character-3d|vendor\/three)/, "3D resources must load on selection only");
assert.match(html, /data-character-level-rig/, "Smooth classic Eddy rig is missing");
assert.match(html, /character-level-rig-rear-mane/, "Independent rear-mane layer is missing");
assert.match(html, /data-character-level-mode-state="classic"/, "Classic rig must be the initial mode");
assert.match(script, /art\.dataset\.characterLevelModeState = normalized/, "Mode switch must control the rig state");
assert.match(script, /function canShowCharacterLevel\(\) \{\s*return Boolean\(activeStudent\(\)\)/, "Companion counters must be available for the active student");
assert.match(script, /Object\.hasOwn\(CHARACTER_LEVEL_ASSETS, value\) \? value : "3d"/, "New users default to 3D while saved opt-out modes are respected");
assert.doesNotMatch(script, /CHARACTER_LEVEL_TEST_STUDENT_IDS/, "Companion access must not use a Test account allowlist");
assert.match(script, /panel\.hidden = !hasStudent/, "Every active student should see the companion panel");
assert.doesNotMatch(html, /data-character-level-3d-poster/, "Mode switches must not show the frozen portrait");
assert.match(styles, /@media \(max-width: 850px\)/, "Tablet layout is missing");
assert.match(styles, /@media \(max-width: 560px\)/, "Phone layout is missing");
assert.match(styles, /@keyframes eddy-idle-breathe/, "Anchored breathing animation is missing");
assert.match(styles, /@keyframes eddy-idle-head/, "Head idle animation is missing");
assert.match(styles, /@keyframes eddy-idle-mane/, "Mane idle animation is missing");
assert.match(styles, /@keyframes eddy-idle-rear-mane/, "Rear-mane idle animation is missing");
assert.match(styles, /@keyframes eddy-idle-tail/, "Tail idle animation is missing");
assert.match(styles, /@keyframes eddy-idle-blink/, "Blink animation is missing");
assert.match(styles, /transform-origin:\s*50% 92%/, "The character motion must remain anchored near the hoof baseline");
assert.match(styles, /prefers-reduced-motion:[\s\S]*character-level-rig-motion[\s\S]*animation:\s*none/, "Reduced-motion users must receive a static Eddy");

await access(new URL("../schedule-character-level/eddy-level-classic-v1.gif", import.meta.url));
await access(new URL("../schedule-character-level/eddy-level-adventure-v1.gif", import.meta.url));
await access(new URL("../schedule-character-level/eddy-level-classic-camera-v2-master.png", import.meta.url));
await access(new URL("../schedule-character-level/eddy-level-classic-camera-v2-blink.png", import.meta.url));
await access(new URL("../schedule-character-level/eddy-classic-3d-v1.webp", import.meta.url));
const glb = await readFile(new URL("../schedule-character-level/eddy-classic-3d-v1.glb", import.meta.url));
assert.equal(glb.toString("ascii", 0, 4), "glTF");
assert.equal(glb.readUInt32LE(4), 2);
assert.equal(glb.readUInt32LE(8), glb.length);
const model = JSON.parse(glb.toString("utf8", 20, 20 + glb.readUInt32LE(12)));
assert(model.skins?.length && model.animations?.some((clip) => clip.name === "Idle"), "3D mode needs the rigged Eddy idle");

console.log("Schedule character-level test-account gate checks passed.");
