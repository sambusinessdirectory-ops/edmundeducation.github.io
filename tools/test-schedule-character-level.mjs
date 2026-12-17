import * as profile from "../schedule-companion-wardrobe.mjs";
import { models } from "../schedule-character-assets.mjs";
import { CHARACTER_LEVEL_ASSETS, SCARVES, emotesFor, readOutfit, saveOutfit } from "../schedule-character-wardrobe.mjs";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const html = await readFile(new URL("../schedule-system.html", import.meta.url), "utf8");
const script = await readFile(new URL("../schedule-system.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../schedule-character-level.css", import.meta.url), "utf8");

const renderer = await readFile(new URL("../schedule-companion-portrait.mjs", import.meta.url), "utf8");
for (const [source, moduleName] of [[script, "portrait"], [script, "wardrobe"], [renderer, "wardrobe"]]) {
  assert.ok(source.includes("schedule-companion-" + moduleName + ".mjs?v=20261217-wardrobe2"), "Load the touch-compatible portrait modules");
}

assert.match(html, /data-character-level hidden/, "Character panel must be hidden before authentication");
assert.match(html, /data-character-level-mode="3d" aria-pressed="true">經典模式/, "3D Eddy must be labeled Classic and selected by default");
assert.match(html, /data-character-level-mode="adventure"/, "Adventure Eddy mode is missing");
assert.deepEqual([...html.matchAll(/<button[^>]+data-character-level-mode="([^"]+)"/g)].map((m) => m[1]), ["3d", "adventure"]);
assert.doesNotMatch(html, /(?:src|href)="[^"]*(?:eddy-(?:classic|upright)-3d|schedule-character-3d|vendor\/three|eddy-level-adventure-v1\.gif)/, "Mode artwork must load on selection only");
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
await access(new URL("../schedule-character-level/eddy-level-classic-camera-v2-master.png", import.meta.url));
await access(new URL("../schedule-character-level/eddy-level-classic-camera-v2-blink.png", import.meta.url));
function glb(relative) {
  return readFile(new URL("../" + relative, import.meta.url)).then(bytes => {
    assert.equal(bytes.toString("ascii", 0, 4), "glTF");
    assert.equal(bytes.readUInt32LE(4), 2);
    assert.equal(bytes.readUInt32LE(8), bytes.length);
    return JSON.parse(bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)));
  });
}
assert.match(html, /data-eddy-picker="emotes"[^>]+aria-controls="eddy-emotes"/);
assert.match(html, /data-eddy-picker="accessories"[^>]+aria-controls="companion-accessories"/);
assert.match(html, /data-eddy-picker="clothes"[^>]+aria-controls="companion-clothes"/);
assert.match(html, /data-eddy-tools hidden/);
assert.equal(new Set(SCARVES.map(s => s.id)).size, 6);
assert(SCARVES.some(s => s.id === "christmas" && s.material === "Original Christmas"));
assert(styles.includes('[data-swatch="christmas"]'));
assert.deepEqual(emotesFor(["Idle","NewGesture"]).map(x => x.label), ["New Gesture"]);

const stored = new Map();
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
  getItem: key => stored.get(key) ?? null,
  setItem: (key, value) => stored.set(key, value)
} });
const inherited = { scarf: "oat-mist", sweater: true };
const festive = { scarf: "christmas", sweater: false };
const plain = { scarf: "none", sweater: false };
stored.set("edmund-schedule-character-outfit-v1:student-a", JSON.stringify(inherited));
assert.deepEqual(readOutfit("student-a", "3d"), inherited);
saveOutfit("student-a", "3d", festive);
assert.deepEqual(readOutfit("student-a", "adventure"), inherited);
saveOutfit("student-a", "adventure", plain);
assert.deepEqual(readOutfit("student-a", "3d"), festive);
assert.deepEqual(readOutfit("student-a", "adventure"), plain);
assert.deepEqual(readOutfit("student-b", "3d"), plain);
assert.deepEqual(readOutfit("student-b", "adventure"), plain);
Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("Storage unavailable"); } });
saveOutfit("private-session", "adventure", festive);
assert.deepEqual(readOutfit("private-session", "adventure"), festive);
assert.deepEqual(readOutfit("private-session", "3d"), plain);

for (const [mode, asset] of Object.entries(CHARACTER_LEVEL_ASSETS)) {
  const expected = mode === "3d" ? ["HappyDance", "HappyJump", "ForehoofWave"] : ["HypeCheer", "VictoryJump"];
  assert(styles.includes(`[data-character-level-mode-state="${mode}"] .character-level-3d`));
  await access(new URL("../" + asset.poster.split("?")[0], import.meta.url));
  const [body, scarf, sweater] = await Promise.all([asset.model, asset.scarf, asset.sweater].map(glb));
  const jointNames = model => model.skins[0].joints.map(i => model.nodes[i].name);
  assert.deepEqual(emotesFor(body.animations.map(a => a.name)).map(x => x.name), expected);
  assert(body.materials.some(m => m.extras?.eddyCoveredBySweater && !m.alphaMode), "Uncovered fur must be visible without the sweater");
  assert.deepEqual(body.materials.find(m => m.extras?.eddyCoveredBySweater).pbrMetallicRoughness,
    body.materials.find(m => m.name === "Eddy · Coat").pbrMetallicRoughness, "Removing the sweater must restore Eddy’s coat colour");
  if (mode === "adventure") {
    const reference = await glb("schedule-character-level/eddy-upright-3d-v1.glb");
    const originalCoat = reference.materials.find(m => m.name === "Eddy · Coat");
    const fur = body.meshes.flatMap(mesh => mesh.primitives).filter(primitive => {
      const mat = body.materials[primitive.material];
      return mat.name === "Eddy · Coat" || mat.extras?.eddyCoveredBySweater;
    });
    assert.equal(fur.length, 2);
    for (const { material, attributes } of fur) {
      assert.deepEqual(body.materials[material].pbrMetallicRoughness, originalCoat.pbrMetallicRoughness);
      assert.equal(body.accessors[attributes.COLOR_0]?.count, body.accessors[attributes.POSITION].count,
        "Both sections of the articulated fur must carry the original painted pigment on every vertex");
    }
  }
  const idle = body.animations.find(a => a.name === "Idle");
  assert(idle.channels.some(({ target }) => target.path === "weights"), "The face must blink");
  if (mode === "adventure") assert(idle.channels.some(({ target }) => body.nodes[target.node].name === "Hand.R"));
  for (const part of [scarf, sweater]) {
    assert.deepEqual(jointNames(part), jointNames(body), "The two assets must share the exact joint order");
    assert.equal(part.meshes.length, 1, "Garments must not ship another character");
    assert.deepEqual(part.animations.map(a => a.name).sort(), ["Idle", ...expected].sort());
    for (const clip of part.animations) {
      assert.equal(clip.channels.length, 1);
      assert.equal(clip.channels[0].target.path, "weights", "Garment correctives must animate independently from the shared bones");
      const a = clip.samplers[0];
      assert.equal(part.accessors[a.output].count, part.accessors[a.input].count * part.meshes[0].weights.length);
    }
  }
  const variantNames = scarf.extensions.KHR_materials_variants.variants.map(v => v.name);
  assert.deepEqual([...variantNames].sort(), SCARVES.filter(s => s.material).map(s => s.material).sort());
  const christmas = variantNames.indexOf("Original Christmas");
  const christmasMaterials = scarf.meshes[0].primitives.map(primitive => {
    const mapping = primitive.extensions.KHR_materials_variants.mappings.find(row => row.variants.includes(christmas));
    return scarf.materials[mapping.material];
  });
  const yarn = christmasMaterials[0].pbrMetallicRoughness.baseColorTexture;
  assert.equal(scarf.images[scarf.textures[yarn.index].source].name, "Christmas-wool");
  assert.equal(christmasMaterials[0].normalTexture.texCoord, 1);
  assert.deepEqual(christmasMaterials.slice(1).map(m => m.name), ["Fringe • Cranberry", "Fringe • Warm ivory", "Fringe • Pine"]);
  assert(scarf.meshes[0].extras.targetNames.includes("Over sweater"));
  for (const primitive of scarf.meshes[0].primitives) {
    assert.deepEqual(primitive.extensions.KHR_materials_variants.mappings.flatMap(row => row.variants).sort(), variantNames.map((_, index) => index));
  }
  assert(sweater.materials.some(m => m.name.includes("chest intarsia") && m.pbrMetallicRoughness.baseColorTexture));
}

const roster = /<select data-companion-choice[^>]*>([\s\S]*?)<\/select>/.exec(html);
assert.deepEqual([...roster[1].matchAll(/<option>([^<]+)<\/option>/g)].map(m => m[1]), profile.characters);
assert.deepEqual([...html.matchAll(/data-outfit-slot="([^"]+)"/g)].map(m => m[1]).sort(), Object.keys(profile.slots).sort());
let looks = 0;
for (const [part, { slot, colours }] of Object.entries(profile.items)) {
  for (const [material] of colours) {
    assert.equal(profile.choiceFor(slot, part + ":" + material).part, part);
    looks++;
  }
}
assert.equal(looks, 28);
for (const name of profile.characters) for (const mode of Object.keys(profile.modes)) {
  const asset = profile.assetFor(name, mode);
  await access(new URL("../" + asset.poster.split("?")[0], import.meta.url));
  for (const part of ["body", ...Object.keys(profile.items)]) {
    assert.match(asset.url(part), /^https:\/\/edmund-companion-wardrobe\.edmundeducation\.workers\.dev\/v1\/[a-f0-9]{64}\.glb$/);
  }
}
assert.equal(Object.keys(models).length, 10);
assert.deepEqual(profile.emotesFor(["WinkStep","Idle","NewGesture","WinkStep"]).map(c => c.name), ["WinkStep","NewGesture"]);

const play = new profile.CompanionPlayback([{name:"Idle",duration:6},{name:"Short",duration:2},{name:"Long",duration:15}], () => .999);
play.advance(9.9, true);
assert.equal(play.action, "Idle");
play.advance(.101, true);
assert.equal(play.action, "Long");
play.advance(10, true);
assert.equal(play.action, "Long", "A long action must finish before another timer starts");
play.advance(5, true);
assert.equal(play.action, "Idle");
play.advance(9.99, true);
assert.equal(play.action, "Idle");
play.advance(.02, true);
assert.equal(play.action, "Long");
play.play("OtherStance");
assert.equal(play.action, "Long");
play.play("Short");
play.advance(2, false);
play.advance(60, false);
assert.equal(play.action, "Idle");
assert.equal(play.wait, 10);

stored.clear();
Object.defineProperty(globalThis, "localStorage", { configurable:true, value:{
  getItem: key => stored.get(key) ?? null, setItem: (key, val) => stored.set(key, val)
} });
stored.set("edmund-schedule-character-outfit-v2:3d:learner",JSON.stringify({scarf:"christmas",sweater:true}));
const festiveOutfit = profile.readOutfit("learner", "Eddy", "3d");
assert.equal(festiveOutfit.neck,"scarf:Original Christmas");
assert.equal(festiveOutfit.sweater,"edmund:Edmund Navy");
assert.equal(profile.readOutfit("learner","Elsie","3d").neck,"");
const elsieOutfit = {...festiveOutfit, hat:"wizard:Ghosty Gray",cape:"cape:Ghosty Gray"};
profile.saveOutfit("learner","Elsie","3d",elsieOutfit);
assert.deepEqual(profile.readOutfit("learner","Elsie","3d"),elsieOutfit);
assert.equal(profile.readOutfit("learner","Elsie","adventure").hat,"");
assert.equal(profile.readOutfit("someone-else","Elsie","3d").hat,"");
assert.equal(profile.readOutfit("learner","Eddy","3d").hat,"");
profile.saveCharacter("learner","Elsie");
assert.equal(profile.readCharacter("learner"),"Elsie");
assert.equal(profile.readCharacter("someone-else"),"Eddy");


console.log("Schedule companion modes, emotes, and fitted wardrobe passed.");
