import { models } from "./schedule-character-assets.mjs?v=20261218-friends360-1";

export const characters = ["Eddy", "Noir", "Phoebe", "Celeste", "Elsie"];
export const modes = {
  "3d": { stance: "Classic", label: "經典模式" },
  adventure: { stance: "Upright", label: "冒險模式" }
};

const fabrics = [
  ["Midnight Blue", "午夜藍"], ["Magical Purple", "魔法紫"], ["Mysterious Brown", "神秘棕"],
  ["Darker Navy Blue", "深海軍藍"], ["Red Moon", "紅月黑"], ["Burgundy Red", "酒紅"], ["Ghosty Gray", "幽靈灰"]
];
export const items = {
  scarf: { slot: "neck", label: "圍巾", colours: [
    ["Original Christmas", "聖誕圍巾"], ["Oat & Mist", "燕麥霧灰"], ["Plum & Lilac", "深紫丁香"],
    ["Black & Cream", "墨黑奶油"], ["Midnight Navy", "午夜深藍"]
  ] },
  bow: { slot: "neck", label: "領結", colours: [
    ["Velvet Red", "絲絨紅"], ["Burgundy Red", "酒紅"], ["Black", "黑色"], ["Navy Blue", "海軍藍"], ["Orange", "橙色"]
  ] },
  edmund: { slot: "sweater", label: "針織毛衣", colours: [
    ["Edmund Navy", "Edmund 校徽"], ["Christmas Snowflake", "聖誕雪花"], ["Santa and Tree", "聖誕老人與樹"]
  ] },
  cowboy: { slot: "hat", label: "牛仔帽", colours: [["Sable Brown", "棕色"]] },
  wizard: { slot: "hat", label: "巫師帽", colours: fabrics },
  cape: { slot: "cape", label: "巫師披風", colours: fabrics }
};
export const slots = { neck: "頸飾", hat: "帽子", sweater: "毛衣", cape: "披風" };
const options = new Map();
for (const [part, item] of Object.entries(items)) {
  for (const [material, label] of item.colours) {
    const id = part + ":" + material;
    options.set(id, { id, material, label, part, slot: item.slot });
  }
}

export function choiceFor(slot, id) {
  const choice = options.get(id);
  return choice?.slot === slot ? choice : null;
}

export function assetFor(character, mode) {
  const { stance, label } = modes[mode];
  if (stance === "Upright") return { character, mode, label, upright360: true };
  const model = models[character + "-" + stance];
  return { character, mode, label, camera: model.camera, bodyHash: model.body, url(part) {
    if (!model?.[part]) throw new Error("Missing fitted asset " + part);
    return "https://edmund-companion-wardrobe.edmundeducation.workers.dev/v1/" + model[part] + ".glb";
  } };
}

const titles = {
  Walk: "快樂漫步", Run: "輕快慢跑", DiscoStrut: "的士高舞步",
  HappyJump: "跳一下", ForehoofWave: "揮揮蹄", HappyDance: "開心跳舞", WateryEyes: "淚眼汪汪",
  CheekyTongue: "調皮吐舌", FroggyDance: "青蛙舞", VictoryCircles: "勝利轉圈", DiscoDance: "的士高舞",
  VictoryJump: "勝利跳躍", HypeCheer: "歡呼打氣", Groove: "跟著節拍", Sway: "輕輕搖擺",
  Applause: "拍拍手", TakeABow: "鞠躬", HeartEyes: "心心眼", LaidBack: "悠然自得",
  WinkStep: "眨眼舞步", StarHop: "星光跳躍", ShuffleSpin: "滑步轉圈",
  DiscoStrutPart1: "的士高舞步（一）", DiscoStrutPart2: "的士高舞步（二）", HappyStroll: "快樂漫步", HappyJog: "輕快慢跑"
};
export function emotesFor(names) {
  return [...new Set(names)].filter(name => name !== "Idle")
    .map(name => ({ name, label: titles[name] || name.replace(/([a-z])([A-Z])/g, "$1 $2") }));
}

// Keep the current selection usable in browsers where local storage is disabled.
const memory = new Map();
function get(key) {
  try { return memory.get(key) ?? localStorage.getItem(key); } catch { return memory.get(key); }
}
function put(key, value) {
  try { localStorage.setItem(key, value); memory.delete(key); } catch { memory.set(key, value); }
}
export function readCharacter(student) {
  const saved = get("edmund-schedule-companion-v1:" + student);
  return characters.includes(saved) ? saved : "Eddy";
}
export function saveCharacter(student, name) {
  if (student && characters.includes(name)) put("edmund-schedule-companion-v1:" + student, name);
}
function outfitKey(student, character, mode) {
  return ["edmund-schedule-character-outfit-v3", student, character, mode].join(":");
}
function readJSON(key) {
  try { return JSON.parse(get(key) || "null"); } catch { return null; }
}
function clean(outfit) {
  return Object.fromEntries(Object.keys(slots).map(s => [s, choiceFor(s, outfit?.[s])?.id || ""]));
}
export function saveOutfit(student, character, mode, outfit) {
  put(outfitKey(student, character, mode), JSON.stringify(clean(outfit)));
}
export function readOutfit(student, character, mode) {
  const saved = readJSON(outfitKey(student, character, mode));
  if (saved || character !== "Eddy") return clean(saved);
  const legacy = readJSON("edmund-schedule-character-outfit-v2:" + mode + ":" + student)
    ?? readJSON("edmund-schedule-character-outfit-v1:" + student);
  if (!legacy) return clean(null);
  const scarves = { christmas: "Original Christmas", "oat-mist": "Oat & Mist", "plum-lilac": "Plum & Lilac",
    "black-cream": "Black & Cream", "midnight-navy": "Midnight Navy" };
  const inherited = clean({ neck: "scarf:" + scarves[legacy.scarf], sweater: legacy.sweater === true ? "edmund:Edmund Navy" : "" });
  saveOutfit(student, character, mode, inherited);
  return inherited;
}

export function mountControls(stage, { asset, student, clips, play, equip, signal }) {
  const toolbar = stage.querySelector("[data-eddy-tools]");
  const status = stage.querySelector("[data-eddy-status]");
  const emotes = toolbar.querySelector("[data-eddy-emote-list]");
  toolbar.querySelector("[data-eddy-emote-title]").textContent = asset.label + "動作";
  emotes.replaceChildren(...emotesFor(clips).map(({ name, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.characterAction = name;
    button.textContent = label;
    return button;
  }));

  const selects = [...toolbar.querySelectorAll("[data-outfit-slot]")];
  toolbar.querySelector(".eddy-tools-actions").hidden = !emotes.childElementCount;
  const desired = readOutfit(student, asset.character, asset.mode);
  const applied = clean(null);
  const pending = new Map();
  let opened = null;
  function panel(trigger) { return document.getElementById(trigger.getAttribute("aria-controls")); }
  function close(focus = false) {
    if (!opened) return;
    panel(opened).hidden = true;
    opened.setAttribute("aria-expanded", "false");
    if (focus) opened.focus({ preventScroll: true });
    opened = null;
  }
  function showSelection() {
    for (const select of selects) select.value = desired[select.dataset.outfitSlot];
    for (const trigger of toolbar.querySelectorAll("[data-eddy-picker]")) {
      const equipped = [...panel(trigger).querySelectorAll("select")].some(s => s.value);
      trigger.toggleAttribute("data-equipped", equipped);
    }
    toolbar.setAttribute("aria-busy", String(pending.size > 0));
  }
  async function choose(slot, id, persist) {
    const request = Symbol(slot);
    pending.set(slot, request);
    desired[slot] = id;
    showSelection();
    status.textContent = "正在試穿…";
    try {
      await equip(slot, choiceFor(slot, id));
      if (signal.aborted || pending.get(slot) !== request) return;
      applied[slot] = id;
      // Other slots may still be restoring after a character switch.
      if (persist) saveOutfit(student, asset.character, asset.mode, { ...readOutfit(student, asset.character, asset.mode), [slot]: id });
      if (pending.size === 1) status.textContent = "";
    } catch (error) {
      if (signal.aborted || pending.get(slot) !== request) return;
      desired[slot] = applied[slot];
      status.textContent = slots[slot] + "未能載入，請再選一次。";
      console.warn("Companion wardrobe", error);
    } finally {
      if (!signal.aborted && pending.get(slot) === request) {
        pending.delete(slot);
        showSelection();
      }
    }
  }
  for (const select of selects) {
    const slot = select.dataset.outfitSlot;
    select.replaceChildren(new Option("不穿戴", ""));
    for (const [part, item] of Object.entries(items)) {
      if (item.slot !== slot) continue;
      const group = document.createElement("optgroup");
      group.label = item.label;
      for (const [material, label] of item.colours) {
        group.append(new Option(item.label + " · " + label, part + ":" + material));
      }
      select.append(group);
    }
    select.addEventListener("change", () => { void choose(slot, select.value, true); }, { signal });
  }
  toolbar.addEventListener("click", event => {
    const trigger = event.target.closest("button");
    if (trigger?.dataset.eddyPicker) {
      const repeat = opened === trigger;
      close();
      if (repeat) return;
      opened = trigger;
      panel(trigger).hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (event.detail === 0) panel(trigger).querySelector("button, select")?.focus({ preventScroll: true });
    } else if (trigger?.dataset.characterAction) {
      close(true);
      play(trigger.dataset.characterAction);
    }
  }, { signal });
  for (const type of ["pointerdown", "focusin"]) {
    document.addEventListener(type, event => { if (!toolbar.contains(event.target)) close(); }, { signal });
  }
  toolbar.addEventListener("keydown", event => {
    if (!opened) return;
    if (event.key === "Escape") { event.preventDefault(); close(true); return; }
    if (!event.target.dataset.characterAction) return;
    const buttons = [...emotes.children], i = buttons.indexOf(event.target);
    const next = { ArrowDown: (i + 1) % buttons.length, ArrowUp: (i + buttons.length - 1) % buttons.length,
      Home: 0, End: buttons.length - 1 };
    if (Object.hasOwn(next, event.key)) { event.preventDefault(); buttons[next[event.key]].focus(); }
  }, { signal });
  signal.addEventListener("abort", () => { close(); toolbar.hidden = true; toolbar.removeAttribute("aria-busy"); status.textContent = ""; }, { once: true });
  toolbar.hidden = false;
  showSelection();
  for (const [slot, id] of Object.entries(desired)) if (id) void choose(slot, id, false);
}


// The idle interval starts again when the active clip reaches its own end.
export class CompanionPlayback {
  constructor(clips, random = Math.random) {
    this.durations = new Map(clips.map(c => [c.name, c.duration]));
    this.names = emotesFor(this.durations.keys()).map(e => e.name);
    this.random = random;
    this.action = "Idle";
    this.time = 0;
    this.wait = 10;
    this.departure = 0;
  }
  play(name) {
    if (name === "Idle" || !this.durations.has(name)) return;
    this.departure = this.action === "Idle" ? this.time : 0;
    this.action = name;
    this.time = 0;
  }
  advance(seconds, automatic) {
    if (this.action !== "Idle") {
      this.time += seconds;
      if (this.time >= this.durations.get(this.action)) {
        this.action = "Idle";
        this.time = 0;
        this.wait = 10;
      }
      return;
    }
    if (!automatic) return;
    const idleDuration = this.durations.get("Idle");
    if (idleDuration) this.time = (this.time + seconds) % idleDuration;
    this.wait -= seconds;
    if (this.wait <= 0 && this.names.length) this.play(this.names[Math.floor(this.random() * this.names.length)]);
  }
}
