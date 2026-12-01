import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { milestoneThresholds, unlockSentenceTrophyMilestones } from "../sentence-trophy-milestones.mjs";

const moduleSource = readFileSync(new URL("../sentence-trophy-milestones.mjs", import.meta.url), "utf8");
assert.match(moduleSource, /const ART_BASE = "sentence-trophy-assets\/";/, "Milestone art must live outside the Pages-excluded root assets directory");

class MemoryStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
}

const storage = new MemoryStorage();
const base = { owner: "student-1", lessonId: "ss4", totalCount: 50, storage, now: () => "2026-12-02T00:00:00.000Z" };

assert.deepEqual(milestoneThresholds(50).map(item => [item.tier, item.threshold]), [
  ["bronze", 25],
  ["silver", 40],
  ["gold", 50]
]);
assert.deepEqual(unlockSentenceTrophyMilestones({ ...base, correctCount: 24 }), []);

const bronze = unlockSentenceTrophyMilestones({ ...base, correctCount: 25 });
assert.deepEqual(bronze.map(item => item.tier), ["bronze"]);
assert.equal(JSON.parse(storage.values.values().next().value).unlockedAt, "2026-12-02T00:00:00.000Z", "The unlock flag is persisted synchronously");

const jumpStorage = new MemoryStorage();
const jumped = unlockSentenceTrophyMilestones({ ...base, storage: jumpStorage, correctCount: 50 });
assert.deepEqual(jumped.map(item => item.tier), ["bronze", "silver", "gold"], "A progress jump queues every crossed tier in order");
assert.equal(jumpStorage.values.size, 3, "Every crossed unlock is persisted immediately");

const bronzeKey = [...jumpStorage.values.keys()].find(key => key.endsWith(":bronze"));
const bronzeRecord = JSON.parse(jumpStorage.getItem(bronzeKey));
jumpStorage.setItem(bronzeKey, JSON.stringify({ ...bronzeRecord, presentedAt: "2026-12-02T00:00:01.000Z" }));
assert.deepEqual(
  unlockSentenceTrophyMilestones({ ...base, storage: jumpStorage, correctCount: 50 }).map(item => item.tier),
  ["silver", "gold"],
  "A reload never duplicates a presentation that was already claimed"
);

assert.deepEqual(unlockSentenceTrophyMilestones({ ...base, owner: "", correctCount: 50 }), []);
assert.deepEqual(unlockSentenceTrophyMilestones({ ...base, correctCount: Number.NaN }), []);
console.log("Sentence trophy milestone thresholds, immediate persistence, jump ordering and reload deduplication passed.");
