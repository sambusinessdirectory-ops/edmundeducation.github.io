import {
  AnimationMixer, DirectionalLight, HemisphereLight, OrthographicCamera,
  Scene, SRGBColorSpace, Vector3, WebGLRenderer
} from "./vendor/three/three.module.js";
import { GLTFLoader } from "./vendor/three/loaders/GLTFLoader.js";
import { CompanionPlayback, mountControls } from "./schedule-companion-wardrobe.mjs?v=20261218-friends360-1";

import { bindOriginal } from "./schedule-companion-binding.mjs?v=20261218-friends360-1";

const variants = "KHR_materials_variants";

async function readGLB(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Character media returned HTTP " + response.status);
  let data = await response.arrayBuffer();
  // Some intermediaries return the stored gzip body after removing its encoding header.
  const magic = new Uint8Array(data, 0, Math.min(data.byteLength, 4));
  if (magic[0] === 0x1f && magic[1] === 0x8b) {
    const decoded = new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"));
    data = await new Response(decoded).arrayBuffer();
  }
  signal.throwIfAborted();
  return { data, path: new URL(".", response.url).href };
}

function parseGLB({ data, path }) {
  return new GLTFLoader().parseAsync(data, path);
}

async function loadGLB(url, signal) {
  return parseGLB(await readGLB(url, signal));
}

// Track materials loaded later by a colour change as well as the initial meshes.
function resources(gltf) {
  const materials = new Set(), geometries = new Set(), skeletons = new Set();
  gltf.scene.traverse(mesh => {
    if (!mesh.isMesh) return;
    mesh.frustumCulled = false;
    materials.add(mesh.material);
    geometries.add(mesh.geometry);
    if (mesh.skeleton) skeletons.add(mesh.skeleton);
  });
  return { materials, dispose() {
    gltf.scene.removeFromParent();
    const textures = new Set(), images = new Set();
    for (const mat of materials) {
      for (const value of Object.values(mat)) if (value?.isTexture) textures.add(value);
      mat.dispose();
    }
    for (const texture of textures) { images.add(texture.source?.data); texture.dispose(); }
    for (const image of images) image?.close?.();
    for (const geom of geometries) geom.dispose();
    // A wearable owns only the skeleton it arrived with. Its live joints belong to the body.
    for (const skeleton of skeletons) skeleton.dispose();
  } };
}

function sampler(root, clips) {
  const mixer = new AnimationMixer(root);
  const byName = new Map(clips.map(c => [c.name, c]));
  const rest = byName.get("Idle");
  const idle = rest ? mixer.clipAction(rest).play() : null;
  if (idle) idle.paused = true;
  let playing = null;
  return {
    pose(name, seconds, idleSeconds, weight) {
      const clip = name === "Idle" ? null : byName.get(name);
      if (playing?.getClip() !== clip) {
        playing?.stop();
        playing = clip ? mixer.clipAction(clip).reset().play() : null;
        if (playing) playing.paused = true;
      }
      if (idle) {
        idle.time = (name === "Idle" ? seconds : idleSeconds) % rest.duration;
        idle.setEffectiveWeight(name === "Idle" ? 1 : playing ? 1 - weight : 0);
      }
      if (playing) {
        playing.time = Math.min(seconds, clip.duration);
        playing.setEffectiveWeight(weight);
      }
      mixer.update(0);
      return Boolean(playing || (idle && name === "Idle"));
    },
    dispose() { mixer.stopAllAction(); mixer.uncacheRoot(root); }
  };
}

async function loadWearable(asset, part, rig, signal) {
  const gltf = await loadGLB(asset.url(part), signal);
  const owned = resources(gltf);
  try {
    signal.throwIfAborted();
    let item;
    gltf.scene.traverse(o => { if (o.userData.wardrobeItem === part) item = o; });
    if (!item) throw new Error("The selected garment is missing");
    const meshes = [];
    item.traverse(mesh => { if (mesh.isSkinnedMesh) meshes.push(mesh); });
    if (!meshes.length) throw new Error("Garment has no fitted geometry");
    await Promise.all(meshes.map(mesh => rig.fit(mesh, part, gltf.parser.associations.get(mesh).primitives)));
    signal.throwIfAborted();
    const animation = sampler(item, gltf.animations);
    const palette = gltf.parser.json.extensions?.[variants]?.variants || [];
    let readers = 0, retired = false;
    async function fabric(label) {
      if (!item.userData.colours.includes(label)) throw new Error("Unknown fabric " + label);
      readers++;
      try {
        const i = palette.findIndex(v => v.name === label);
        return await Promise.all(meshes.map(async mesh => {
          const ref = gltf.parser.associations.get(mesh);
          const primitive = gltf.parser.json.meshes[ref.meshes].primitives[ref.primitives];
          const map = primitive.extensions?.[variants]?.mappings.find(m => m.variants.includes(i));
          const material = await gltf.parser.getDependency("material", map?.material ?? primitive.material);
          owned.materials.add(material);
          return [mesh, material];
        }));
      } finally {
        if (--readers === 0 && retired) owned.dispose();
      }
    }
    return { item, part, fabric, apply(assignments) {
      for (const [mesh, mat] of assignments) {
        mesh.material = mat;
        gltf.parser.assignFinalMaterial(mesh);
        owned.materials.add(mesh.material);
      }
    }, pose(action, time, idleSeconds, weight) {
      animation.pose(action, time, idleSeconds, weight);
    }, dispose() {
      if (retired) return;
      retired = true;
      item.removeFromParent();
      animation.dispose();
      if (!readers) owned.dispose();
    } };
  } catch (error) { owned.dispose(); throw error; }
}

const lift = { VictoryJump: .27, HypeCheer: .08, StarHop: .20, HeartEyes: .11, DiscoDance: .20,
  HappyJump: .17, FroggyDance: .23, VictoryCircles: .20, DiscoStrutPart1: .07, DiscoStrutPart2: .07, ShuffleSpin: .08 };

export async function mountPortrait(host, asset, student, signal, onFailure) {
  if (asset.upright360) {
    const { mountAdventure } = await import("./schedule-companion-upright.mjs?v=20261218-friends360-1");
    if (!signal.aborted) await mountAdventure(host, asset, student, signal, onFailure, mountControls);
    return;
  }
  if (signal.aborted) return;
  let gltf, owned;
  const life = new AbortController();
  const alive = life.signal;
  const active = new Map(), loading = new Map();
  let resize, observer, renderer, animation, rig, attachmentResources, frame = 0, previous = null, inView = true;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function close() {
    if (alive.aborted) return;
    life.abort();
    signal.removeEventListener("abort", close);
    cancelAnimationFrame(frame);
    resize?.disconnect(); observer?.disconnect();
    for (const req of loading.values()) req.abort();
    for (const entry of active.values()) entry.dispose();
    animation?.dispose();
    rig?.dispose();
    attachmentResources?.dispose();
    owned?.dispose();
    if (renderer) {
      renderer.domElement.remove();
      renderer.dispose();
      renderer.forceContextLoss();
    }
    for (const key of ["ready", "interactive", "playing", "neck", "hat", "cape", "sweater"]) delete host.dataset[key];
  }
  signal.addEventListener("abort", close, { once: true });
  const bodyRequest = loadGLB(asset.url("body"), alive);
  // Download both files together. Parse and display the original character first.
  const bindingFile = readGLB(asset.url("rig"), alive).then(file => ({ file }), error => ({ error }));
  try {
    gltf = await bodyRequest;
    owned = resources(gltf);
    if (alive.aborted) { owned.dispose(); return; }
    if (gltf.animations.length) animation = sampler(gltf.scene, gltf.animations);
    let playback = new CompanionPlayback(gltf.animations);
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.addEventListener("webglcontextlost", () => {
      close();
      onFailure(new Error("The 3D context was lost"));
    }, { signal: alive });
    host.append(renderer.domElement);
    const scene = new Scene(), camera = new OrthographicCamera(-1, 1, 1, -1, .01, 12);
    const portrait = asset.camera;
    const yaw = portrait.yaw * Math.PI / 180, elev = portrait.elevation * Math.PI / 180;
    const offset = new Vector3(Math.sin(yaw) * Math.cos(elev), Math.sin(elev), Math.cos(yaw) * Math.cos(elev)).multiplyScalar(4);
    let root = gltf.scene.getObjectByName("Root");
    const rest = new Vector3(), rootPos = new Vector3(), target = new Vector3();
    const center = new Vector3(...portrait.target);
    root?.getWorldPosition(rest);
    scene.add(gltf.scene, new HemisphereLight(0xfff4e6, 0xd6c7cc, 1.65));
    const key = new DirectionalLight(0xfff1e4, 2.31), rim = new DirectionalLight(0xffedda, .88);
    key.position.set(-2, 4, 3); rim.position.set(2, 2, -3); scene.add(key, rim);
    let aspect = 1;
    function draw() {
      const { action, time } = playback;
      const duration = playback.durations.get(action) || 1;
      const idleSeconds = time < duration / 2 ? playback.departure + time : 0;
      const progress = Math.min(1, time / .24, Math.max(0, duration - time) / .28);
      const weight = progress * progress * (3 - 2 * progress);
      animation?.pose(action, time, idleSeconds, weight);
      for (const entry of active.values()) entry.pose(action, time, idleSeconds, weight);
      const hat = active.get("hat")?.part;
      const ease = Math.min(1, time / .25, Math.max(0, duration - time) / .25);
      const extra = (lift[action] || 0) * ease;
      const headroom = (hat === "wizard" ? .33 : hat === "cowboy" ? .16 : 0) + extra;
      const half = (portrait.height / 2 + headroom) / Math.min(1, aspect);
      root?.getWorldPosition(rootPos);
      target.copy(center);
      target.x += .82 * (rootPos.x - rest.x);
      target.z += .82 * (rootPos.z - rest.z);
      target.y += headroom * .85;
      camera.position.copy(target).add(offset);
      camera.lookAt(target);
      camera.top = half; camera.bottom = -half; camera.right = half * aspect; camera.left = -camera.right;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      host.dataset.ready = "";
      if (host.dataset.playing !== action) host.dataset.playing = action;
    }
    async function equip(slot, choice) {
      loading.get(slot)?.abort();
      const req = new AbortController();
      loading.set(slot, req);
      const old = active.get(slot);
      let entry;
      try {
        if (choice) {
          entry = old?.part === choice.part ? old : await loadWearable(asset, choice.part, rig, req.signal);
          const materials = await entry.fabric(choice.material);
          req.signal.throwIfAborted();
          entry.apply(materials);
          if (entry !== old) {
            (gltf.scene.getObjectByName("Character") || gltf.scene).add(entry.item);
            active.set(slot, entry);
          }
        } else {
          active.delete(slot);
        }
        if (old && old !== entry) old.dispose();
        if (slot === "sweater") rig.sweater(active.has(slot));
        host.dataset[slot] = choice?.id || "";
        draw();
      } finally {
        if (entry && entry !== old && active.get(slot) !== entry) entry.dispose();
        if (loading.get(slot) === req) loading.delete(slot);
      }
    }
    function tick(stamp) {
      const seconds = previous === null ? 0 : Math.max(0, (stamp - previous) / 1000);
      previous = stamp;
      playback.advance(seconds, !motion.matches);
      draw();
      if (!motion.matches || playback.action !== "Idle") frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      previous = null;
      if (document.hidden || !inView || alive.aborted) return;
      if (!animation || (motion.matches && playback.action === "Idle")) { playback.time = 0; draw(); return; }
      frame = requestAnimationFrame(tick);
    }
    function size() {
      if (!host.clientWidth || !host.clientHeight) return;
      aspect = host.clientWidth / host.clientHeight;
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      draw();
    }
    size();
    resize = new ResizeObserver(size); resize.observe(host);
    observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; resume(); });
    observer.observe(host);
    document.addEventListener("visibilitychange", resume, { signal: alive });
    motion.addEventListener("change", resume, { signal: alive });
    resume();
    try {
      const { file, error } = await bindingFile;
      if (error) throw error;
      alive.throwIfAborted();
      const attachment = await parseGLB(file);
      attachmentResources = resources(attachment);
      if (alive.aborted) { attachmentResources.dispose(); return; }
      animation?.dispose();
      animation = null;
      rig = await bindOriginal(gltf, attachment, asset.bodyHash, alive);
      if (alive.aborted) { rig.dispose(); return; }
      animation = sampler(attachment.scene, rig.clips);
      playback = new CompanionPlayback(rig.clips);
      root = rig.root;
      root.getWorldPosition(rest);
      mountControls(host.closest(".character-level-stage"), { asset, student, clips: playback.durations.keys(),
        equip, play(name) { playback.play(name); draw(); resume(); }, signal: alive });
      host.dataset.interactive = "";
      draw();
      resume();
    } catch (error) {
      if (!alive.aborted) { error.companionControls = true; onFailure(error); }
    }
  } catch (error) { close(); throw error; }
}
