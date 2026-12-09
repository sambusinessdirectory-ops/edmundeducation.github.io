import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const html = await readFile(new URL("../schedule-system.html", import.meta.url), "utf8");
const script = await readFile(new URL("../schedule-system.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../schedule-character-level.css", import.meta.url), "utf8");

assert.match(html, /data-character-level hidden/, "Character panel must be hidden before authentication");
assert.match(html, /data-character-level-mode="classic"/, "Classic Eddy mode is missing");
assert.match(html, /data-character-level-mode="adventure"/, "Adventure Eddy mode is missing");
assert.match(script, /state\.currentUser\?\.role === "student"[\s\S]*CHARACTER_LEVEL_TEST_STUDENT_IDS\.has\(String\(state\.currentUser\.id\)\)/, "Panel must require a student login with an allowlisted UUID");
assert.match(script, /9aa7f9cd-38b9-4c83-8014-b7a36b8d1342/, "The designated Test account UUID is missing");
assert.match(script, /panel\.hidden = !isTestStudent/, "Non-test accounts must keep the panel hidden");
assert.match(styles, /@media \(max-width: 850px\)/, "Tablet layout is missing");
assert.match(styles, /@media \(max-width: 560px\)/, "Phone layout is missing");

await access(new URL("../schedule-character-level/eddy-level-classic-v1.gif", import.meta.url));
await access(new URL("../schedule-character-level/eddy-level-adventure-v1.gif", import.meta.url));

console.log("Schedule character-level test-account gate checks passed.");
