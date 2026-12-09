const STORAGE_PREFIX = "edmund-sentence-trophy-milestones-v1";
const ART_BASE = "sentence-trophy-assets/";

export const SENTENCE_TROPHY_MILESTONES = Object.freeze([
  Object.freeze({ tier: "bronze", ratio: 0.5, label: "銅色里程碑", title: "銅獎盃已解鎖！", trophyText: "銅獎盃！", polishText: "等我把它擦得亮晶晶～" }),
  Object.freeze({ tier: "silver", ratio: 0.8, label: "銀色里程碑", title: "銀獎盃已解鎖！", trophyText: "銀獎盃！", polishText: "等我把它擦得亮晶晶～" }),
  Object.freeze({ tier: "gold", ratio: 1, label: "金色里程碑", title: "金獎盃已解鎖！", trophyText: "金獎盃！", polishText: "等我把它擦得亮晶晶～" })
]);

const runtime = {
  active: false,
  owner: "",
  queue: [],
  queued: new Set(),
  timers: new Set(),
  node: null
};

const storageKey = (owner, lessonId, tier) => `${STORAGE_PREFIX}:${encodeURIComponent(owner)}:${encodeURIComponent(lessonId)}:${tier}`;
const itemKey = item => storageKey(item.owner, item.lessonId, item.tier);

function safeRead(storage, key) {
  try {
    const value = JSON.parse(storage?.getItem(key) || "null");
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

function safeWrite(storage, key, value) {
  try {
    storage?.setItem(key, JSON.stringify(value));
  } catch {
    // The in-memory queue still prevents repeats for the current page session.
  }
}

function later(callback, delay) {
  const timer = window.setTimeout(() => {
    runtime.timers.delete(timer);
    callback();
  }, delay);
  runtime.timers.add(timer);
  return timer;
}

function wait(delay) {
  return new Promise(resolve => later(resolve, delay));
}

function removeCurrentNode() {
  runtime.node?.remove();
  runtime.node = null;
}

function clearTimers() {
  runtime.timers.forEach(timer => window.clearTimeout(timer));
  runtime.timers.clear();
}

export function milestoneThresholds(totalCount) {
  const total = Number(totalCount);
  if (!Number.isInteger(total) || total <= 0) return [];
  return SENTENCE_TROPHY_MILESTONES.map(item => ({ ...item, threshold: Math.ceil(total * item.ratio) }));
}

export function unlockSentenceTrophyMilestones({ owner, lessonId, correctCount, totalCount, storage = globalThis.localStorage, now = () => new Date().toISOString() }) {
  const count = Number(correctCount);
  if (!owner || !lessonId || !Number.isInteger(count) || count < 0) return [];
  const unlocked = [];
  for (const milestone of milestoneThresholds(totalCount)) {
    if (count < milestone.threshold) continue;
    const key = storageKey(owner, lessonId, milestone.tier);
    let record = safeRead(storage, key);
    if (!record?.unlockedAt) {
      record = { unlockedAt: now(), presentedAt: "" };
      // Persist every crossed threshold before any animation is scheduled.
      safeWrite(storage, key, record);
    }
    if (!record.presentedAt) unlocked.push({ ...milestone, owner, lessonId, key });
  }
  return unlocked;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function milestoneCard(item) {
  const overlay = document.createElement("div");
  overlay.className = "sentence-milestone-overlay";
  overlay.dataset.trophyMilestone = item.tier;
  overlay.innerHTML = `<button class="sentence-milestone-card" type="button" data-dismiss-trophy-milestone aria-label="${escapeHtml(item.title)}，按一下略過動畫">
    <span class="sentence-milestone-card__sheen" aria-hidden="true"></span>
    <span class="sentence-milestone-card__badge" data-trophy-tier="${item.tier}"><img src="https://edmund-site-assets.edmundeducation.workers.dev/site-assets/v1/assets/sentence-structure/rewards/golden-eddie-v1.webp" alt="" width="768" height="768" draggable="false"></span>
    <span class="sentence-milestone-card__copy"><small>${Math.round(item.ratio * 100)}% MILESTONE · ${escapeHtml(item.label)}</small><strong>${escapeHtml(item.title)}</strong><span>HORSEY TROPHY · ${item.tier.toUpperCase()}</span></span>
  </button>`;
  document.body.append(overlay);
  runtime.node = overlay;
  return overlay;
}

function dialogueFrame(item, kind) {
  const isTrophy = kind === "trophy";
  const overlay = document.createElement("div");
  overlay.className = "sentence-milestone-dialogue";
  overlay.dataset.trophyDialogue = `${item.tier}-${kind}`;
  const text = isTrophy ? item.trophyText : item.polishText;
  overlay.innerHTML = `<button class="sentence-milestone-dialogue__button" type="button" aria-label="Eddy 說：${escapeHtml(text)}。按一下繼續">
    <img src="${ART_BASE}${item.tier}-${kind}.webp" alt="Eddy ${isTrophy ? `拿着${item.label.slice(0, 2)}獎盃` : `把${item.label.slice(0, 2)}獎盃擦亮`}" draggable="false">
    <span class="sentence-milestone-dialogue__text">${escapeHtml(text)}</span>
    <span class="sentence-milestone-dialogue__hint">按一下繼續</span>
  </button>`;
  document.body.append(overlay);
  runtime.node = overlay;
  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
    if (isTrophy && item.tier === "bronze") window.EdmundUISounds?.play("/ui-sounds/bronze-trophy-obtained.mp3");
  });
  return overlay;
}

function showDialogue(item, kind) {
  return new Promise(resolve => {
    const overlay = dialogueFrame(item, kind);
    const finish = () => {
      overlay.classList.remove("is-visible");
      overlay.classList.add("is-leaving");
      later(() => {
        if (runtime.node === overlay) runtime.node = null;
        overlay.remove();
        resolve();
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 220);
    };
    overlay.querySelector("button")?.addEventListener("click", finish, { once: true });
    overlay.querySelector("button")?.focus({ preventScroll: true });
  });
}

async function showDialogueSequence(item) {
  await showDialogue(item, "polish");
  await showDialogue(item, "trophy");
}

function showMilestoneCard(item) {
  return new Promise(resolve => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = milestoneCard(item);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      overlay.classList.add("is-leaving");
      later(() => {
        if (runtime.node === overlay) runtime.node = null;
        overlay.remove();
        resolve();
      }, reduced ? 1 : 450);
    };
    overlay.querySelector("button")?.addEventListener("click", finish, { once: true });
    requestAnimationFrame(() => overlay.classList.add("is-visible"));
    // Roughly 700 ms entrance, followed by a three-second hold.
    later(finish, reduced ? 3000 : 3700);
  });
}

async function drainQueue(storage) {
  if (runtime.active) return;
  runtime.active = true;
  while (runtime.queue.length) {
    const item = runtime.queue.shift();
    const key = itemKey(item);
    if (item.owner !== runtime.owner) {
      runtime.queued.delete(key);
      continue;
    }
    const record = safeRead(storage, key) || { unlockedAt: new Date().toISOString(), presentedAt: "" };
    if (record.presentedAt) {
      runtime.queued.delete(key);
      continue;
    }
    // Claim presentation before adding any UI, preventing reloads or rapid
    // render cycles from showing this reward twice.
    safeWrite(storage, key, { ...record, presentedAt: new Date().toISOString() });
    await showMilestoneCard(item);
    await showDialogueSequence(item);
    runtime.queued.delete(key);
    await wait(80);
  }
  runtime.active = false;
}

export function syncSentenceTrophyMilestones({ owner, lesson, correctCount, storage = globalThis.localStorage }) {
  const lessonId = String(lesson?.id || "");
  const totalCount = lesson?.questions?.length || 0;
  if (!owner || !lessonId || totalCount !== 50) return [];
  if (runtime.owner && runtime.owner !== owner) resetSentenceTrophyMilestones();
  runtime.owner = owner;
  const unlocked = unlockSentenceTrophyMilestones({ owner, lessonId, correctCount, totalCount, storage });
  for (const item of unlocked) {
    const key = itemKey(item);
    if (runtime.queued.has(key)) continue;
    runtime.queued.add(key);
    runtime.queue.push(item);
  }
  void drainQueue(storage);
  return unlocked;
}

export function resetSentenceTrophyMilestones() {
  clearTimers();
  removeCurrentNode();
  runtime.active = false;
  runtime.owner = "";
  runtime.queue.length = 0;
  runtime.queued.clear();
}

