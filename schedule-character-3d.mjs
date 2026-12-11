import {
  AnimationMixer, DirectionalLight, HemisphereLight, LoopOnce, OrthographicCamera, Scene,
  SRGBColorSpace, Vector3, WebGLRenderer
} from "./vendor/three/three.module.js";
import { GLTFLoader } from "./vendor/three/loaders/GLTFLoader.js";

// Both portraits share a fixed three-quarter viewing angle.
const yaw = 33.4 * Math.PI / 180;
const elevation = 5.5 * Math.PI / 180;

function disposeModel(root) {
  const materials = new Set();
  const textures = new Set();
  const geometries = new Set();
  const skeletons = new Set();
  root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.skeleton) skeletons.add(object.skeleton);
    if (object.material) {
      for (const material of [].concat(object.material)) materials.add(material);
    }
  });
  for (const material of materials) {
    for (const property of Object.values(material)) {
      if (property?.isTexture) textures.add(property);
    }
    material.dispose();
  }
  for (const texture of textures) {
    texture.dispose();
    texture.source?.data?.close?.();
  }
  for (const geometry of geometries) geometry.dispose();
  for (const skeleton of skeletons) skeleton.dispose();
}

export async function playEddyIdle(host, { model: url, cameraTarget, viewHeight }, signal, controls = null) {
  signal.throwIfAborted();
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Eddy model returned HTTP ${response.status}`);
  const bytes = await response.arrayBuffer();
  signal.throwIfAborted();
  const gltf = await new GLTFLoader().parseAsync(bytes, new URL(".", response.url).href);
  const model = gltf.scene;
  if (signal.aborted) {
    disposeModel(model);
    return;
  }

  const lifetime = new AbortController();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let renderer, mixer, resize, intersection, frame = 0, previous = 0, onScreen = true;
  function close() {
    if (lifetime.signal.aborted) return;
    lifetime.abort();
    signal.removeEventListener("abort", close);
    cancelAnimationFrame(frame);
    resize?.disconnect();
    intersection?.disconnect();
    mixer?.stopAllAction();
    mixer?.uncacheRoot(model);
    disposeModel(model);
    if (renderer) {
      renderer.domElement.remove();
      renderer.dispose();
      renderer.forceContextLoss();
    }
    if (controls) controls.hidden = true;
    delete host.dataset.playing;
    delete host.dataset.ready;
  }
  signal.addEventListener("abort", close, { once: true });

  try {
    const clip = gltf.animations.find((animation) => animation.name === "Idle");
    if (!clip) throw new Error("Eddy's Idle clip is missing");
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.addEventListener("webglcontextlost", close, { signal: lifetime.signal });
    host.append(renderer.domElement);

    const scene = new Scene();
    const portraitTarget = new Vector3(...cameraTarget);
    const camera = new OrthographicCamera(-1, 1, viewHeight / 2, -viewHeight / 2, .01, 12);
    camera.position.set(Math.sin(yaw) * Math.cos(elevation), Math.sin(elevation), Math.cos(yaw) * Math.cos(elevation))
      .multiplyScalar(4).add(portraitTarget);
    camera.lookAt(portraitTarget);
    scene.add(model, new HemisphereLight(0xfff4e6, 0xd6c7cc, 1.5));
    const key = new DirectionalLight(0xfff1e4, 2.1);
    key.position.set(-2, 4, 3);
    const rim = new DirectionalLight(0xffedda, .8);
    rim.position.set(2, 2, -3);
    scene.add(key, rim);
    mixer = new AnimationMixer(model);
    const idle = mixer.clipAction(clip).play();
    let oneShot = null;
    let returnToIdle = false;
    const buttons = controls ? [...controls.querySelectorAll("[data-character-action]")] : [];
    const clips = new Map(gltf.animations.map((animation) => [animation.name, animation]));
    function markPlaying(name) {
      host.dataset.playing = name;
      for (const button of buttons) button.disabled = name !== "Idle";
    }
    markPlaying("Idle");
    if (buttons.length && buttons.every((button) => clips.has(button.dataset.characterAction))) {
      for (const button of buttons) {
        button.addEventListener("click", () => {
          if (oneShot) return;
          const name = button.dataset.characterAction;
          oneShot = mixer.clipAction(clips.get(name)).reset().setLoop(LoopOnce, 1);
          oneShot.clampWhenFinished = true;
          oneShot.play();
          idle.crossFadeTo(oneShot, .1, false);
          markPlaying(name);
          syncPlayback();
        }, { signal: lifetime.signal });
      }
      mixer.addEventListener("finished", (event) => {
        if (event.action === oneShot) returnToIdle = true;
      });
      controls.hidden = false;
    }
    mixer.update(0);

    function draw() {
      renderer.render(scene, camera);
      host.dataset.ready = "";
    }
    function fit() {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      const halfWidth = viewHeight * width / height / 2;
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    }
    function tick(time) {
      if (previous) mixer.update(Math.min((time - previous) / 1000, .08));
      if (returnToIdle) {
        returnToIdle = false;
        oneShot.stop();
        oneShot = null;
        idle.reset().setEffectiveWeight(1).play();
        mixer.update(0);
        markPlaying("Idle");
      }
      previous = time;
      draw();
      if (!motion.matches || oneShot) frame = requestAnimationFrame(tick);
    }
    function syncPlayback() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (document.hidden || !onScreen) return;
      if (motion.matches && !oneShot) {
        idle.time = 0;
        mixer.update(0);
        draw();
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    resize = new ResizeObserver(fit);
    resize.observe(host);
    intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncPlayback();
    });
    intersection.observe(host);
    motion.addEventListener("change", syncPlayback, { signal: lifetime.signal });
    document.addEventListener("visibilitychange", syncPlayback, { signal: lifetime.signal });
    fit();
    syncPlayback();
  } catch (error) {
    close();
    throw error;
  }
}
