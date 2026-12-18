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
  assert.ok(source.includes("schedule-companion-" + moduleName + ".mjs?v=20261218-friends360-1"), "Load the touch-compatible portrait modules");
}

assert.match(html, /data-character-level hidden/, "Character panel must be hidden before authentication");
assert.match(html, /data-character-level-mode="3d" aria-pressed="true">經典模式/, "3D Eddy must be labeled Classic and selected by default");
assert.match(html, /data-character-level-mode="adventure"/, "Adventure Eddy mode is missing");
assert.deepEqual([...html.matchAll(/<button[^>]+data-character-level-mode="([^"]+)"/g)].map((m) => m[1]), ["3d", "adventure"]);
assert.doesNotMatch(html, /(?:src|href)="[^"]*(?:eddy-(?:classic|upright)-3d|schedule-character-3d|vendor\/three|eddy-level-adventure-v1\.gif)/, "Mode artwork must load on selection only");
assert.match(html, /data-character-level-mode-state="3d"/, "Classic rig must be the initial mode");
assert.match(script, /art\.dataset\.characterLevelModeState = normalized/, "Mode switch must control the rig state");
assert.match(script, /function canShowCharacterLevel\(\) \{\s*return Boolean\(activeStudent\(\)\)/, "Companion counters must be available for the active student");
assert.match(script, /Object\.hasOwn\(CHARACTER_LEVEL_ASSETS, value\) \? value : "3d"/, "New users default to 3D while saved opt-out modes are respected");
assert.doesNotMatch(script, /CHARACTER_LEVEL_TEST_STUDENT_IDS/, "Companion access must not use a Test account allowlist");
assert.match(script, /panel\.hidden = !hasStudent/, "Every active student should see the companion panel");
assert.doesNotMatch(html, /data-character-level-3d-poster/, "Mode switches must not show the frozen portrait");
assert.match(styles, /@media \(max-width: 850px\)/, "Tablet layout is missing");
assert.match(styles, /@media \(max-width: 560px\)/, "Phone layout is missing");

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

const stageHTML = html.split('class="character-level-stage"')[1].split('class="character-level-content"')[0];
assert.doesNotMatch(stageHTML, /<img\b|data-character-level-rig/);
assert.doesNotMatch(styles + script, /--eddy-poster/);
assert.match(renderer, /new HemisphereLight\(0xfff4e6, 0xd6c7cc, 1\.65\)/);
assert.match(renderer, /new DirectionalLight\(0xfff1e4, 2\.31\)/);
assert.match(renderer, /new DirectionalLight\(0xffedda, \.88\)/);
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
const approved = JSON.parse(await readFile(new URL("../workers/schedule-system/companion-media/originals.json", import.meta.url)));
for (const name of profile.characters) for (const mode of Object.keys(profile.modes)) {
  const asset = profile.assetFor(name, mode);
  assert.equal(asset.poster, undefined);
  if (mode === "adventure") {
    assert.equal(asset.upright360, true);
    assert.equal(asset.url, undefined);
    const manifest = JSON.parse(await readFile(new URL("../workers/eddy-mansion-assets/src/friends.json", import.meta.url)));
    const entry = manifest.cast[name];
    const module = await readFile(new URL("../schedule-companion-upright.mjs", import.meta.url),"utf8");
    for (const pack of [entry.model, entry.outfit]) {
      assert.match(pack.sha, /^[a-f0-9]{64}$/);
      assert.ok(manifest.assets[pack.file] > 0);
      assert.ok(module.includes(pack.file));
      assert.notEqual(pack.sha, approved[name + "-Upright"].sha256);
    }
    continue;
  }
  const original = approved[name + "-" + profile.modes[mode].stance];
  assert.ok(asset.url("body").endsWith("/" + original.sha256 + ".glb"));
  assert.deepEqual(asset.camera, original.camera);
  assert.equal(asset.bodyHash, original.sha256);
  assert.notEqual(asset.url("body"), asset.url("rig"));
  for (const part of ["body", "rig", ...Object.keys(profile.items)]) {
    assert.match(asset.url(part), /^https:\/\/edmund-companion-wardrobe\.edmundeducation\.workers\.dev\/v1\/[a-f0-9]{64}\.glb$/);
  }
}
assert.equal(Object.keys(models).length, 10);
assert.deepEqual(profile.emotesFor(["WinkStep","Idle","NewGesture","WinkStep"]).map(c => c.name), ["WinkStep","NewGesture"]);

// A character exported as a static sculpt must gain emotes and clothing on its own geometry.
{
  const { Bone, BufferAttribute, BufferGeometry, Float32BufferAttribute, Group, Matrix4, Mesh, MeshBasicMaterial, Skeleton, Vector3 } = await import("../vendor/three/three.module.js");
  const { bindOriginal } = await import("../schedule-companion-binding.mjs");
  const geometry = new BufferGeometry();
  const authoredFaces = [0, 1, 2, 0, 2, 3];
  geometry.setAttribute("position", new Float32BufferAttribute([0,0,0, 1,0,0, 1,1,0, 0,1,0], 3));
  geometry.setIndex(authoredFaces);
  const positions = geometry.attributes.position;
  const mesh = new Mesh(geometry, new MeshBasicMaterial());
  const original = { scene: new Group(), parser: { associations: new Map([[mesh, { meshes: 0, primitives: 0 }]]) } };
  original.scene.add(mesh);
  const root = new Bone();
  const skeleton = new Skeleton([root]);
  const binding = { original: "original-file", garmentInverses: 0, faceActions: { Idle: {} }, outfits: {},
    primitives: [{ mesh: 0, primitive: 0, count: 4, joints: 1, weights: 2, sweaterFaces: 3 }] };
  const data = [
    new Float32BufferAttribute(new Matrix4().elements, 16),
    new BufferAttribute(new Uint16Array(16), 4),
    new Float32BufferAttribute(Array.from({ length: 16 }, (_, i) => Number(i % 4 === 0)), 4),
    new BufferAttribute(new Uint32Array([0]), 1)
  ];
  const motion = { scene: new Group(), animations: [{ name: "Idle", tracks: [] }], parser: {
    json: { asset: { extras: { binding } } }, getDependency: (type, i) => type === "skin" ? skeleton : data[i]
  } };
  motion.scene.add(root);
  const signal = new AbortController().signal;
  await assert.rejects(bindOriginal(original, motion, "different-file", signal), /does not match/);
  const attached = await bindOriginal(original, motion, "original-file", signal);
  const visible = original.scene.children.find(o => o.isSkinnedMesh);
  assert.equal(visible.geometry.attributes.position, positions);
  assert.equal(visible.material, mesh.material);
  assert.deepEqual([...geometry.index.array], authoredFaces);
  attached.sweater(true);
  assert.equal(geometry.drawRange.count, 3);
  assert.deepEqual([...geometry.index.array.slice(0, 3)], [0, 2, 3]);
  attached.sweater(false);
  assert.deepEqual([...geometry.index.array], authoredFaces);
  assert.equal(geometry.drawRange.count, 6);
  root.position.x = 2;
  original.scene.updateMatrixWorld(true);
  assert.deepEqual(visible.applyBoneTransform(1, new Vector3(1, 0, 0)).toArray(), [3, 0, 0]);
  attached.dispose();
}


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
