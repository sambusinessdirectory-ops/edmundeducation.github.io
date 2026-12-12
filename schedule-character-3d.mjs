import {
  AnimationMixer, DirectionalLight, HemisphereLight, OrthographicCamera, Scene,
  SRGBColorSpace, Vector3, WebGLRenderer
} from "./vendor/three/three.module.js";
import { MeshoptDecoder } from "./schedule-character-level/wardrobe-v1/meshopt-decoder.mjs";
import { GLTFLoader } from "./vendor/three/loaders/GLTFLoader.js";
import { mountPortraitControls, SCARVES } from "./schedule-character-wardrobe.mjs?v=20261212-outfits2";

const yaw = 33.4 * Math.PI / 180;
const elevation = 5.5 * Math.PI / 180;
const VARIANTS = "KHR_materials_variants";

async function loadPart(url, signal, bodySkeleton = null) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Eddy asset returned HTTP ${response.status}`);
  const bytes = await response.arrayBuffer();
  signal.throwIfAborted();
  const { scene: root, animations, parser } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes, new URL(".", response.url).href);
  const mixer = new AnimationMixer(root);
  const actions = new Map(animations.map(clip => [clip.name, mixer.clipAction(clip)]));
  const skins = new Set(), materials = new Set(), geometries = new Set();
  const meshes = [], covered = [], layers = [], slots = [];
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    meshes.push(mesh);
    mesh.frustumCulled = false;
    geometries.add(mesh.geometry);
    materials.add(mesh.material);
    if (mesh.skeleton) skins.add(mesh.skeleton);
    if (mesh.material.userData.eddyCoveredBySweater) covered.push(mesh);
    const layer = mesh.morphTargetDictionary?.["Over sweater"];
    if (layer !== undefined) {
      const indices = Object.entries(mesh.morphTargetDictionary)
        .filter(([name]) => name.startsWith("Pullover clearance ")).map(([, index]) => index);
      layers.push({ mesh, layer, indices, saved: null });
    }
  });

  function dispose() {
    mixer.stopAllAction();
    mixer.uncacheRoot(root);
    root.removeFromParent();
    const textures = new Set();
    for (const mat of materials) {
      for (const prop of Object.values(mat)) if (prop?.isTexture) textures.add(prop);
      mat.dispose();
    }
    // Transformed texture instances can use the same decoded image.
    const bitmaps = new Set();
    for (const tex of textures) { bitmaps.add(tex.source?.data); tex.dispose(); }
    for (const bitmap of bitmaps) bitmap?.close?.();
    for (const geometry of geometries) geometry.dispose();
    for (const skin of skins) skin.dispose();
  }

  try {
    signal.throwIfAborted();
    const variantNames = parser.json.extensions?.[VARIANTS]?.variants || [];
    // Resolve the material slots once, including the materials for the yarn fringe.
    for (const mesh of meshes) {
      if (bodySkeleton && mesh.isSkinnedMesh) {
        const sourceBones = mesh.skeleton.bones;
        if (sourceBones.length !== bodySkeleton.bones.length || sourceBones.some((bone, i) => bone.name !== bodySkeleton.bones[i].name)) {
          throw new Error("The garment has a different armature from this Eddy");
        }
        mesh.bind(bodySkeleton, mesh.bindMatrix);
      }
      const association = parser.associations.get(mesh);
      const primitive = parser.json.meshes[association?.meshes]?.primitives[association?.primitives];
      const mappings = primitive?.extensions?.[VARIANTS]?.mappings;
      if (!mappings) continue;
      const original = mesh.material;
      const byName = new Map();
      for (const { material, variants } of mappings) {
        const raw = await parser.getDependency("material", material);
        materials.add(raw);
        mesh.material = raw;
        parser.assignFinalMaterial(mesh);
        materials.add(mesh.material);
        for (const index of variants) byName.set(variantNames[index].name, mesh.material);
      }
      mesh.material = original;
      slots.push({ mesh, original, byName });
    }
    signal.throwIfAborted();
    const available = new Set(slots.flatMap(slot => [...slot.byName.keys()]));
    let previousVariant;
    function applyVariant(name) {
      if (name === previousVariant) return;
      for (const { mesh, original, byName } of slots) {
        mesh.material = byName.get(name) || original;
        mesh.visible = !(mesh.material.alphaTest > 0 && mesh.material.opacity === 0);
      }
      previousVariant = name;
    }

    // Every part reads the same clocks, including a garment loaded halfway through a jump.
    const idle = actions.get("Idle");
    if (!idle) throw new Error("The Idle clip is missing");
    idle.play();
    idle.paused = true;
    let previousAction;
    function pose(idleTime, emote, emoteTime, blend, overSweater = false) {
      const action = actions.get(emote);
      if (previousAction !== action) {
        previousAction?.stop();
        if (action) { action.reset().play(); action.paused = true; }
        previousAction = action;
      }
      idle.time = idleTime % idle.getClip().duration;
      idle.setEffectiveWeight(action ? 1 - blend : 1);
      if (action) {
        action.time = Math.min(emoteTime, action.getClip().duration);
        action.setEffectiveWeight(blend);
      }
      // Restore mixer-owned values before sampling. A paused clock can reuse its previous sample.
      for (const group of layers) {
        if (group.saved) group.indices.forEach((index, k) => { group.mesh.morphTargetInfluences[index] = group.saved[k]; });
      }
      mixer.update(0);
      for (const group of layers) {
        const weights = group.mesh.morphTargetInfluences;
        weights[group.layer] = Number(overSweater);
        group.saved = overSweater ? null : group.indices.map(index => weights[index]);
        if (!overSweater) for (const index of group.indices) weights[index] = 0;
      }
    }
    return { root, actions, available, covered, pose, applyVariant, dispose, skeleton: meshes.find(mesh => mesh.isSkinnedMesh)?.skeleton };
  } catch (error) {
    dispose();
    throw error;
  }
}

export async function playEddyIdle(host, asset, signal, studentId) {
  signal.throwIfAborted();
  const body = await loadPart(asset.model, signal);
  if (signal.aborted) { body.dispose(); return; }
  const art = host.closest("[data-character-level-art]");
  const stage = art?.closest(".character-level-stage");
  const lifetime = new AbortController();
  const alive = lifetime.signal;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const parts = new Map(), pending = new Map();
  let renderer, resize, intersection, frame = 0, previous = 0, onScreen = true, outfitRequest = 0;
  let emote = null, emoteTime = 0, idleTime = 0, sweaterOn = false;

  function close() {
    if (alive.aborted) return;
    lifetime.abort();
    signal.removeEventListener("abort", close);
    cancelAnimationFrame(frame);
    resize?.disconnect();
    intersection?.disconnect();
    for (const part of parts.values()) part.dispose();
    body.dispose();
    if (renderer) {
      renderer.domElement.remove();
      renderer.dispose();
      renderer.forceContextLoss();
    }
    for (const key of ["ready", "playing", "scarf", "sweater"]) delete host.dataset[key];
  }
  signal.addEventListener("abort", close, { once: true });

  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.addEventListener("webglcontextlost", () => {
      close();
      art?.toggleAttribute("data-eddy-fallback", true);
    }, { signal: alive });
    host.append(renderer.domElement);
    art?.removeAttribute("data-eddy-fallback");

    const scene = new Scene();
    const target = new Vector3(...asset.cameraTarget);
    const camera = new OrthographicCamera(-1, 1, asset.viewHeight / 2, -asset.viewHeight / 2, .01, 12);
    camera.position.set(Math.sin(yaw) * Math.cos(elevation), Math.sin(elevation), Math.cos(yaw) * Math.cos(elevation))
      .multiplyScalar(4).add(target);
    camera.lookAt(target);
    scene.add(body.root, new HemisphereLight(0xfff4e6, 0xd6c7cc, 1.5));
    const key = new DirectionalLight(0xfff1e4, 2.1);
    key.position.set(-2, 4, 3);
    const rim = new DirectionalLight(0xffedda, .8);
    rim.position.set(2, 2, -3);
    scene.add(key, rim);

    function garment(kind) {
      if (!pending.has(kind)) {
        const task = loadPart(asset[kind], alive, body.skeleton).then(part => {
          if (alive.aborted) { part.dispose(); alive.throwIfAborted(); }
          part.root.visible = false;
          scene.add(part.root);
          parts.set(kind, part);
          return part;
        }).catch(error => { pending.delete(kind); throw error; });
        pending.set(kind, task);
      }
      return pending.get(kind);
    }
    async function dress(outfit) {
      const request = ++outfitRequest;
      const style = SCARVES.find(s => s.id === outfit.scarf);
      const [scarf, sweater] = await Promise.all([
        style?.material ? garment("scarf") : null,
        outfit.sweater ? garment("sweater") : null
      ]);
      if (request !== outfitRequest || alive.aborted) return;
      if (scarf && !scarf.available.has(style.material)) throw new Error("The selected fabric is missing");
      if (scarf) scarf.applyVariant(style.material);
      for (const [kind, part] of parts) part.root.visible = Boolean(kind === "scarf" ? scarf : sweater);
      sweaterOn = Boolean(sweater);
      for (const mesh of body.covered) mesh.visible = !sweaterOn;
      host.dataset.scarf = outfit.scarf;
      host.dataset.sweater = String(sweaterOn);
      draw();
    }

    // Leave space above the hooves for the upright jump while keeping the idle portrait close.
    let cameraFrame = -1;
    function frameJump(duration) {
      const t = emote === "VictoryJump" ? Math.max(0, Math.min(1, emoteTime / .32, (duration - emoteTime) / .34)) : 0;
      const amount = t * t * (3 - 2 * t);
      if (amount === cameraFrame) return;
      cameraFrame = amount;
      const halfHeight = asset.viewHeight / 2 + amount * .25;
      const halfWidth = halfHeight * host.clientWidth / (host.clientHeight || 1);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfHeight + amount * .23;
      camera.bottom = -halfHeight + amount * .23;
      camera.updateProjectionMatrix();
    }
    function draw() {
      const duration = emote ? body.actions.get(emote).getClip().duration : 0;
      const blend = emote ? Math.min(1, emoteTime / .10, Math.max(0, duration - emoteTime) / .12) : 0;
      frameJump(duration);
      body.pose(idleTime, emote, emoteTime, blend);
      body.applyVariant(emote);
      for (const part of parts.values()) {
        if (!part.root.visible) continue;
        part.pose(idleTime, emote, emoteTime, blend, sweaterOn);
      }
      renderer.render(scene, camera);
      host.dataset.ready = "";
    }
    function fit() {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      cameraFrame = -1;
      renderer.setSize(width, height, false);
      draw();
    }
    function tick(time) {
      const dt = previous ? Math.min((time - previous) / 1000, .1) : 0;
      previous = time;
      if (!motion.matches) idleTime += dt;
      if (emote) {
        emoteTime += dt;
        if (emoteTime >= body.actions.get(emote).getClip().duration) {
          emote = null;
          host.dataset.playing = "Idle";
        }
      }
      draw();
      if (!motion.matches || emote) frame = requestAnimationFrame(tick);
    }
    function syncPlayback() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (document.hidden || !onScreen) return;
      if (motion.matches) idleTime = 0;
      if (motion.matches && !emote) { draw(); return; }
      frame = requestAnimationFrame(tick);
    }
    function play(name) {
      if (!body.actions.has(name) || name === "Idle") return;
      emote = name;
      emoteTime = 0;
      host.dataset.playing = name;
      syncPlayback();
    }
    resize = new ResizeObserver(fit);
    resize.observe(host);
    intersection = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; syncPlayback(); });
    intersection.observe(host);
    motion.addEventListener("change", syncPlayback, { signal: alive });
    document.addEventListener("visibilitychange", syncPlayback, { signal: alive });
    host.dataset.playing = "Idle";
    fit();
    if (stage && studentId) {
      mountPortraitControls(stage, {
        studentId, mode: art.dataset.characterLevelModeState, asset,
        clips: [...body.actions.keys()], play, dress, signal: alive
      });
    }
    syncPlayback();
  } catch (error) {
    close();
    throw error;
  }
}
