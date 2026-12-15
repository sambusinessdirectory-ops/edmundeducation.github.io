// The Pages publisher rewrites indexed media URLs to the school’s verified media origin.
export const CHARACTER_LEVEL_ASSETS = Object.freeze({
  "3d": {
    modeLabel: "經典模式",
    model: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/classic-eddy.glb",
    scarf: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/classic-scarf-v2.glb",
    sweater: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/classic-sweater.glb",
    poster: "schedule-character-level/eddy-classic-3d-v1.webp?v=20261212-posture1",
    cameraTarget: [.0951, .726, .0059],
    viewHeight: 1.74
  },
  adventure: {
    modeLabel: "冒險模式",
    model: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/upright-eddy-v2.glb",
    scarf: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/upright-scarf-v2.glb",
    sweater: "https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/upright-sweater.glb",
    poster: "schedule-character-level/eddy-upright-3d-v1.webp?v=20261212-posture1",
    cameraTarget: [.049, .671, -.110],
    viewHeight: 1.54
  }
});

export const SCARVES = [
  { id: "none", label: "不戴圍巾" },
  { id: "christmas", label: "聖誕圍巾", material: "Original Christmas" },
  { id: "oat-mist", label: "燕麥霧灰", material: "Oat & Mist" },
  { id: "plum-lilac", label: "深紫丁香", material: "Plum & Lilac" },
  { id: "black-cream", label: "墨黑奶油", material: "Black & Cream" },
  { id: "midnight-navy", label: "午夜深藍", material: "Midnight Navy" }
];
const gestures = new Map([
  ["HappyDance", "開心跳舞"], ["HypeCheer", "歡呼打氣"], ["VictoryJump", "勝利跳躍"],
  ["HappyJump", "跳一下"], ["ForehoofWave", "揮揮蹄"]
]);

export function emotesFor(names) {
  const available = new Set(names);
  available.delete("Idle");
  return [...new Set([...gestures.keys(), ...available])].filter(name => available.has(name))
    .map(name => ({ name, label: gestures.get(name) || name.replace(/([a-z])([A-Z])/g, "$1 $2") }));
}

const outfits = new Map();
function cleanOutfit(value) {
  return { scarf: SCARVES.some(s => s.id === value?.scarf) ? value.scarf : "none", sweater: value?.sweater === true };
}
function outfitKey(studentId, mode) {
  return `edmund-schedule-character-outfit-v2:${mode}:${studentId}`;
}

export function readOutfit(studentId, mode) {
  const key = outfitKey(studentId, mode);
  if (outfits.has(key)) return outfits.get(key);
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null) return cleanOutfit(JSON.parse(saved));
    const legacy = localStorage.getItem(`edmund-schedule-character-outfit-v1:${studentId}`);
    if (legacy !== null) {
      const inherited = cleanOutfit(JSON.parse(legacy));
      saveOutfit(studentId, mode, inherited);
      return inherited;
    }
  } catch { /* A missing or unreadable preference opens the default outfit. */ }
  return cleanOutfit(null);
}

export function saveOutfit(studentId, mode, outfit) {
  const key = outfitKey(studentId, mode);
  try {
    localStorage.setItem(key, JSON.stringify(outfit));
    outfits.delete(key);
  } catch {
    outfits.set(key, outfit);
  }
}

export function mountPortraitControls(stage, { studentId, mode, asset, clips, play, dress, signal }) {
  const toolbar = stage.querySelector("[data-eddy-tools]");
  const status = stage.querySelector("[data-eddy-status]");
  const sweater = toolbar.querySelector("[data-eddy-sweater]");
  const scarfButton = toolbar.querySelector('[data-eddy-picker="scarves"]');
  const triggers = [...toolbar.querySelectorAll("[data-eddy-picker]")];
  const scarfList = toolbar.querySelector("[data-eddy-scarf-list]");
  const emoteList = toolbar.querySelector("[data-eddy-emote-list]");
  let opened = null, revision = 0;
  let applied = cleanOutfit(null), desired = readOutfit(studentId, mode);
  const panel = trigger => document.getElementById(trigger.getAttribute("aria-controls"));

  function makeButton(text) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    return button;
  }
  toolbar.querySelector("[data-eddy-emote-title]").textContent = asset.modeLabel + "動作";
  emoteList.replaceChildren(...emotesFor(clips).map(({ name, label }) => {
    const button = makeButton(label);
    button.dataset.characterAction = name;
    return button;
  }));
  scarfList.replaceChildren(...SCARVES.map(scarf => {
    const button = makeButton(scarf.label);
    button.dataset.scarf = scarf.id;
    const swatch = document.createElement("span");
    swatch.className = "eddy-swatch";
    swatch.dataset.swatch = scarf.id;
    swatch.setAttribute("aria-hidden", "true");
    button.prepend(swatch);
    return button;
  }));

  function showSelection() {
    sweater.setAttribute("aria-pressed", String(desired.sweater));
    sweater.title = desired.sweater ? "脫下 Edmund Education 毛衣" : "穿上 Edmund Education 毛衣";
    scarfButton.toggleAttribute("data-equipped", desired.scarf !== "none");
    for (const button of scarfList.children) button.setAttribute("aria-pressed", String(button.dataset.scarf === desired.scarf));
  }
  async function selectOutfit(next, persist = true) {
    const request = ++revision;
    desired = next;
    showSelection();
    toolbar.setAttribute("aria-busy", "true");
    const delay = setTimeout(() => { if (request === revision && !signal.aborted) status.textContent = "正在試穿…"; }, 300);
    try {
      await dress(next);
      if (request !== revision || signal.aborted) return;
      applied = next;
      if (persist) saveOutfit(studentId, mode, applied);
      status.textContent = "";
    } catch (error) {
      if (request !== revision || signal.aborted) return;
      desired = applied;
      showSelection();
      status.textContent = "衣物未能載入，請再選一次。";
      console.warn("Eddy wardrobe could not load.", error);
    } finally {
      clearTimeout(delay);
      if (request === revision && !signal.aborted) toolbar.removeAttribute("aria-busy");
    }
  }
  function close(focus = false) {
    if (!opened) return;
    panel(opened).hidden = true;
    opened.setAttribute("aria-expanded", "false");
    if (focus) opened.focus({ preventScroll: true });
    opened = null;
  }
  function toggle(trigger, keyboard) {
    const repeat = opened === trigger;
    close();
    if (repeat) return;
    opened = trigger;
    const list = panel(opened);
    list.hidden = false;
    opened.setAttribute("aria-expanded", "true");
    if (keyboard) (list.querySelector('[aria-pressed="true"]') || list.querySelector("button"))?.focus({ preventScroll: true });
  }

  toolbar.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.eddyPicker) return toggle(button, event.detail === 0);
    if (button === sweater) {
      close();
      void selectOutfit({ ...desired, sweater: !desired.sweater });
    } else if (button.dataset.scarf) {
      close(true);
      void selectOutfit({ ...desired, scarf: button.dataset.scarf });
    } else if (button.dataset.characterAction) {
      close(true);
      play(button.dataset.characterAction);
    }
  }, { signal });
  document.addEventListener("pointerdown", event => { if (!toolbar.contains(event.target)) close(); }, { signal });
  // Safari can blur a button with no relatedTarget before dispatching a tap.
  // Close on actual outside focus so the tapped option stays mounted until click.
  document.addEventListener("focusin", event => { if (!toolbar.contains(event.target)) close(); }, { signal });
  toolbar.addEventListener("keydown", event => {
    if (!opened) return;
    if (event.key === "Escape") { event.preventDefault(); close(true); return; }
    const options = [...panel(opened).querySelectorAll("button")];
    if (!options.includes(event.target)) return;
    const i = options.indexOf(event.target);
    const next = { ArrowDown: (i + 1) % options.length, ArrowUp: (i + options.length - 1) % options.length, Home: 0, End: options.length - 1 };
    if (Object.hasOwn(next, event.key)) { event.preventDefault(); options[next[event.key]].focus(); }
  }, { signal });
  signal.addEventListener("abort", () => {
    ++revision;
    close();
    toolbar.hidden = true;
    toolbar.removeAttribute("aria-busy");
    status.textContent = "";
  }, { once: true });
  toolbar.hidden = false;
  void selectOutfit(desired, false);
}
