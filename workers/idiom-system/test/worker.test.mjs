import { webcrypto } from "node:crypto";
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

import { ACCEPTED_ANSWERS } from "../src/catalog.js";
import worker from "../src/index.js";
import { SERIES } from "../src/series.js";

const ORIGIN = "https://edmundeducation.github.io";
const STUDENT_TOKEN = "11111111-1111-4111-8111-111111111111";
const STUDENT_ID = "22222222-2222-4222-8222-222222222222";
const ATTEMPT_ID = "33333333-3333-4333-8333-333333333333";
const lessonDataContext = { window: {} };
vm.runInNewContext(
  fs.readFileSync(new URL("../../../idiom-system-data.js", import.meta.url), "utf8"),
  lessonDataContext,
  { filename: "idiom-system-data.js" }
);
const LESSON_DATA = lessonDataContext.window.EDMUND_IDIOM_SYSTEM_DATA;
const LESSON_IDS = Array.from(
  { length: 138 },
  (_, index) => `idiom-${String(index + 1).padStart(2, "0")}`
);
const LESSON_ID = "idiom-01";
const QUESTION_IDS = Array.from(
  { length: 50 },
  (_, index) => `${LESSON_ID}-q${String(index + 1).padStart(2, "0")}`
);
const ALL_QUESTION_IDS = LESSON_IDS.flatMap((lessonId) => Array.from(
  { length: 50 },
  (_, index) => `${lessonId}-q${String(index + 1).padStart(2, "0")}`
));
const MAX_BOOKMARKS = 138 * 51;

function environment(overrides = {}) {
  return {
    ALLOWED_ORIGINS: ORIGIN,
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY: "x".repeat(64),
    ADMIN_LOGIN_RATE_LIMITER: {
      async limit() {
        return { success: true };
      }
    },
    ATTEMPT_WRITE_RATE_LIMITER: {
      async limit() {
        return { success: true };
      }
    },
    ...overrides
  };
}

function jsonResponse(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function rpcName(input) {
  return decodeURIComponent(new URL(String(input)).pathname.split("/").at(-1));
}

function studentProfile() {
  return [{
    id: STUDENT_ID,
    name: "Test Student",
    session_expires_at: "2099-01-01T00:00:00.000Z"
  }];
}

function attemptRow(body) {
  return [{
    id: ATTEMPT_ID,
    lesson_id: body.p_lesson_id,
    lesson_version: body.p_lesson_version,
    status: body.p_status,
    round_number: body.p_round_number,
    correct_count: body.p_correct_count,
    total_count: body.p_total_count,
    duration_ms: body.p_duration_ms,
    started_at: body.p_started_at,
    completed_at: body.p_status === "completed" ? body.p_started_at : null,
    updated_at: body.p_started_at,
    result: body.p_result
  }];
}

function attemptPayload({
  lessonId = LESSON_ID,
  questionId = QUESTION_IDS[0],
  answer = ACCEPTED_ANSWERS[QUESTION_IDS[0]][0],
  startedAt = new Date(Date.now() - 1000).toISOString()
} = {}) {
  return {
    lessonId,
    lessonVersion: "1",
    status: "in_progress",
    roundNumber: 1,
    correctCount: 1,
    totalCount: 50,
    durationMs: 1000,
    startedAt,
    completedAt: null,
    result: {
      round: 1,
      correctIds: [questionId],
      questionState: {
        [questionId]: {
          status: "correct",
          lastAnswer: answer,
          reveal: true
        }
      },
      rounds: [{
        round: 1,
        kind: "partial",
        checkedIds: [questionId],
        correctIds: [questionId],
        incorrectIds: [],
        submittedAt: startedAt
      }],
      awaitingNextRound: false,
      correctionMode: false,
      correctionIds: [],
      collapsedCorrectIds: [questionId],
      contentVersion: "1"
    }
  };
}

function attemptRequest(payload) {
  return new Request(`https://worker.example/v1/attempts/${ATTEMPT_ID}`, {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

function installFetch(t, implementation) {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = implementation;
}

test("the protected answer catalogue contains all 6,900 PDF answers under canonical IDs", () => {
  assert.deepEqual(Object.keys(ACCEPTED_ANSWERS), ALL_QUESTION_IDS);
  const publicQuestions = new Map(
    LESSON_DATA.lessons.flatMap((lesson) => lesson.questions.map((question) => [question.id, question]))
  );
  for (const [questionId, answers] of Object.entries(ACCEPTED_ANSWERS)) {
    assert.ok(answers.length >= 1, `${questionId} must have an authoritative answer`);
    assert.equal(typeof answers[0], "string");
    assert.equal(answers[0], publicQuestions.get(questionId)?.answer);
    assert.ok(answers[0].length > 5);
  }

  assert.equal(
    ACCEPTED_ANSWERS["idiom-01-q12"][0],
    "The nurse’s first suggestion started the ball rolling on a check of how medicines were kept at the hospital."
  );
  assert.equal(
    ACCEPTED_ANSWERS["idiom-01-q25"][0],
    "The café started the ball rolling on home delivery by testing it with ten customers."
  );
  assert.equal(
    ACCEPTED_ANSWERS["idiom-01-q50"][0],
    "A local school finally started the ball rolling on the shared garden by offering a small piece of land and some tools."
  );
  assert.equal(
    ACCEPTED_ANSWERS["idiom-138-q50"][0],
    LESSON_DATA.lessons[137].questions[49].answer
  );

});

test("worker, SQL, and Wrangler contracts are independently Idiom-namespaced", () => {
  const workerSource = fs.readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  const sqlSource = fs.readFileSync(
    new URL("../../../supabase-idiom-system.sql", import.meta.url),
    "utf8"
  );
  const wrangler = JSON.parse(
    fs.readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8")
  );

  assert.match(workerSource, /Array\.from\(\{ length: 138 \}/);
  assert.match(workerSource, /idiom-\(\?:0\[1-9\]\|\[1-9\]\[0-9\]\|1\[0-2\]\[0-9\]\|13\[0-8\]\)/);
  assert.match(sqlSource, /\^idiom-\(0\[1-9\]\|\[1-9\]\[0-9\]\|1\[0-2\]\[0-9\]\|13\[0-8\]\)\$/);
  assert.match(sqlSource, /7038/);
  assert.match(sqlSource, /\^\\\$2a\\\$12\\\$/);
  assert.doesNotMatch(sqlSource, /\\\$2\[aby\]\\\$12/);
  assert.doesNotMatch(workerSource, /sentence-structure/i);
  assert.doesNotMatch(sqlSource, /sentence-structure|\^ss/i);

  const limiterIds = Object.fromEntries(
    wrangler.ratelimits.map(binding => [binding.name, binding.namespace_id])
  );
  assert.equal(wrangler.name, "edmund-idiom-system");
  assert.equal(limiterIds.ADMIN_LOGIN_RATE_LIMITER, "914072032");
  assert.equal(limiterIds.ATTEMPT_WRITE_RATE_LIMITER, "914072033");
  assert.notEqual(limiterIds.ADMIN_LOGIN_RATE_LIMITER, limiterIds.ATTEMPT_WRITE_RATE_LIMITER);
});

test("health reports the 138-lesson bookmark ceiling", async () => {
  const response = await worker.fetch(
    new Request("https://worker.example/v1/health"),
    environment()
  );
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).limits, {
    maxAttemptBodyBytes: 128 * 1024,
    maxAttemptResultBytes: 96 * 1024,
    maxBookmarks: MAX_BOOKMARKS,
    maxPageSize: 100
  });
});

test("Supabase server credentials are trimmed before becoming HTTP headers", async t => {
  const key = "s".repeat(64);
  const env = environment({ SUPABASE_SECRET_KEY: `  ${key}\n` });
  delete env.SUPABASE_SERVICE_ROLE_KEY;

  installFetch(t, async (_input, init = {}) => {
    const headers = new Headers(init.headers);
    assert.equal(headers.get("apikey"), key);
    assert.equal(headers.get("Authorization"), `Bearer ${key}`);
    return jsonResponse([]);
  });

  const response = await worker.fetch(new Request("https://worker.example/v1/student/me", {
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`
    }
  }), env);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).code, "STUDENT_AUTH_REQUIRED");
});

test("admin login uses its Idiom-specific rate-limit key", async t => {
  let limiterKey = null;
  const env = environment({
    ADMIN_LOGIN_RATE_LIMITER: {
      async limit({ key }) {
        limiterKey = key;
        return { success: true };
      }
    }
  });
  installFetch(t, async input => {
    assert.equal(rpcName(input), "idiom_system_admin_login");
    return jsonResponse([]);
  });

  const response = await worker.fetch(new Request("https://worker.example/v1/admin/login", {
    method: "POST",
    headers: {
      Origin: ORIGIN,
      "CF-Connecting-IP": "203.0.113.7",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username: "Unknown Admin", password: "test-placeholder-only" })
  }), env);
  assert.equal(response.status, 401);
  assert.equal(limiterKey, "idiom-system-admin:203.0.113.7");
});

test("a valid PDF answer reaches the Idiom attempt RPC unchanged", async t => {
  let upsertPayload = null;
  let attemptLimiterKey = null;
  installFetch(t, async (input, init = {}) => {
    const functionName = rpcName(input);
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_upsert_attempt") {
      upsertPayload = body;
      return jsonResponse(attemptRow(body));
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  });
  const env = environment({
    ATTEMPT_WRITE_RATE_LIMITER: {
      async limit({ key }) {
        attemptLimiterKey = key;
        return { success: true };
      }
    }
  });
  const payload = attemptPayload();

  const response = await worker.fetch(attemptRequest(payload), env);
  assert.equal(response.status, 200);
  assert.equal(attemptLimiterKey, `idiom-system-attempt:${STUDENT_ID}`);
  assert.equal(upsertPayload.p_lesson_id, LESSON_ID);
  assert.deepEqual(upsertPayload.p_result.correctIds, [QUESTION_IDS[0]]);
  assert.equal(
    upsertPayload.p_result.questionState[QUESTION_IDS[0]].lastAnswer,
    ACCEPTED_ANSWERS[QUESTION_IDS[0]][0]
  );
});

test("self-reviewed draft remains pending and reaches the account without claiming a correct answer", async t => {
  let upsertPayload = null;
  installFetch(t, async (input, init = {}) => {
    const functionName = rpcName(input);
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_upsert_attempt") {
      upsertPayload = body;
      return jsonResponse(attemptRow(body));
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  });
  const payload = attemptPayload();
  payload.correctCount = 0;
  payload.result.correctIds = [];
  payload.result.questionState[QUESTION_IDS[0]] = {
    status: "pending",
    lastAnswer: "I started the group discussion with a question.",
    reveal: true
  };
  payload.result.rounds = [];
  payload.result.collapsedCorrectIds = [];

  const response = await worker.fetch(attemptRequest(payload), environment());
  assert.equal(response.status, 200);
  assert.equal(upsertPayload.p_correct_count, 0);
  assert.deepEqual(upsertPayload.p_result.correctIds, []);
  assert.deepEqual(upsertPayload.p_result.questionState[QUESTION_IDS[0]], payload.result.questionState[QUESTION_IDS[0]]);
});

test("British and American spelling variants validate identically", async t => {
  let upsertPayload = null;
  installFetch(t, async (input, init = {}) => {
    const functionName = rpcName(input);
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_upsert_attempt") {
      upsertPayload = body;
      return jsonResponse(attemptRow(body));
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  });

  const questionId = "idiom-01-q22";
  const british = ACCEPTED_ANSWERS[questionId][0];
  assert.match(british, /colours/);
  const american = british.replace("colours", "colors");
  const response = await worker.fetch(
    attemptRequest(attemptPayload({ questionId, answer: american })),
    environment()
  );
  assert.equal(response.status, 200);
  assert.equal(upsertPayload.p_result.questionState[questionId].lastAnswer, american);
});

test("all 7,038 possible bookmarks round-trip and a 7,039th is rejected", async t => {
  const bookmarks = LESSON_IDS.flatMap((lessonId) => [
    { lessonId, questionId: "__section__", includeAnswer: false },
    ...Array.from({ length: 50 }, (_, index) => ({
      lessonId,
      questionId: `${lessonId}-q${String(index + 1).padStart(2, "0")}`,
      includeAnswer: index % 2 === 0
    }))
  ]);
  const rows = bookmarks.map((bookmark, index) => ({
    lesson_id: bookmark.lessonId,
    question_id: bookmark.questionId,
    include_answer: bookmark.includeAnswer,
    created_at: new Date(Date.UTC(2026, 6, 27, 0, 0, index)).toISOString()
  }));
  let replaceCalls = 0;
  const pageCalls = [];
  installFetch(t, async (input, init = {}) => {
    const functionName = rpcName(input);
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_replace_bookmarks") {
      replaceCalls += 1;
      assert.deepEqual(body.p_bookmarks, bookmarks);
      return jsonResponse(rows);
    }
    if (functionName === "idiom_system_list_bookmarks_page") {
      pageCalls.push([body.p_offset, body.p_limit]);
      return jsonResponse(rows.slice(body.p_offset, body.p_offset + body.p_limit));
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  });

  const validResponse = await worker.fetch(new Request("https://worker.example/v1/bookmarks", {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ bookmarks })
  }), environment());
  assert.equal(validResponse.status, 200);
  assert.equal((await validResponse.json()).bookmarks.length, MAX_BOOKMARKS);
  assert.deepEqual(
    pageCalls,
    Array.from({ length: Math.ceil(MAX_BOOKMARKS / 100) }, (_, index) => [index * 100, 100])
  );

  const invalidResponse = await worker.fetch(new Request("https://worker.example/v1/bookmarks", {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ bookmarks: [...bookmarks, {
      lessonId: LESSON_ID,
      questionId: "idiom-02-q01",
      includeAnswer: true
    }] })
  }), environment());
  assert.equal(invalidResponse.status, 400);
  assert.equal((await invalidResponse.json()).code, "INVALID_BOOKMARKS");
  assert.equal(replaceCalls, 1, "an oversized list must fail before the replacement RPC");
});

test("attempt byte validation matches PostgreSQL jsonb spacing", async t => {
  let upsertCalled = false;
  installFetch(t, async input => {
    const functionName = rpcName(input);
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_upsert_attempt") upsertCalled = true;
    throw new Error(`Unexpected RPC: ${functionName}`);
  });

  const startedAt = new Date(Date.now() - 1000).toISOString();
  const roundNumber = 55;
  const result = {
    round: roundNumber,
    correctIds: [],
    questionState: Object.fromEntries(QUESTION_IDS.map(questionId => [
      questionId,
      { status: "wrong", lastAnswer: "not correct", reveal: true }
    ])),
    rounds: Array.from({ length: roundNumber }, (_, index) => ({
      round: index + 1,
      kind: "all",
      checkedIds: QUESTION_IDS,
      correctIds: [],
      incorrectIds: QUESTION_IDS,
      submittedAt: startedAt
    })),
    awaitingNextRound: false,
    correctionMode: false,
    correctionIds: [],
    collapsedCorrectIds: [],
    contentVersion: "1"
  };
  assert.ok(
    Buffer.byteLength(JSON.stringify(result), "utf8") < 96 * 1024,
    "fixture must fit a compact-JSON-only check"
  );

  const response = await worker.fetch(attemptRequest({
    lessonId: LESSON_ID,
    lessonVersion: "1",
    status: "in_progress",
    roundNumber,
    correctCount: 0,
    totalCount: 50,
    durationMs: 55_000,
    startedAt,
    completedAt: null,
    result
  }), environment());
  assert.equal(response.status, 413);
  assert.equal((await response.json()).code, "ATTEMPT_TOO_LARGE");
  assert.equal(upsertCalled, false);
});

test("foreign lesson and out-of-catalog question IDs fail before upsert", async t => {
  let upsertCalls = 0;
  installFetch(t, async input => {
    const functionName = rpcName(input);
    if (functionName === "idiom_system_student_profile") return jsonResponse(studentProfile());
    if (functionName === "idiom_system_upsert_attempt") upsertCalls += 1;
    throw new Error(`Unexpected RPC: ${functionName}`);
  });

  const foreignResponse = await worker.fetch(attemptRequest(attemptPayload({
    lessonId: "ss1",
    questionId: "ss1-q01",
    answer: "Not part of the Idiom catalogue."
  })), environment());
  assert.equal(foreignResponse.status, 400);
  assert.equal((await foreignResponse.json()).code, "INVALID_ATTEMPT");

  const questionId = "idiom-01-q51";
  const outOfRangeResponse = await worker.fetch(attemptRequest(attemptPayload({
    questionId,
    answer: "Not part of the Idiom catalogue."
  })), environment());
  assert.equal(outOfRangeResponse.status, 400);
  assert.equal((await outOfRangeResponse.json()).code, "INVALID_ATTEMPT");

  const mismatchedResponse = await worker.fetch(attemptRequest(attemptPayload({
    lessonId: "idiom-02",
    questionId: "idiom-03-q01",
    answer: ACCEPTED_ANSWERS["idiom-03-q01"]?.[0] || "Mismatched lesson and question."
  })), environment());
  assert.equal(mismatchedResponse.status, 400);
  assert.equal((await mismatchedResponse.json()).code, "INVALID_ATTEMPT");
  assert.equal(upsertCalls, 0);
});

test("the new idiom series accepts only matching versions, totals and answers", async t => {
  const lessonId = "ic-0001";
  const lesson = SERIES[lessonId];
  const payload = { ...attemptPayload({ lessonId, questionId: lessonId + "-q30", answer: lesson.answers[29] }),
    lessonVersion: lesson.version, totalCount: 30 };
  let writes = 0;
  installFetch(t, async (input, init) => {
    if (rpcName(input) === "idiom_system_student_profile") return jsonResponse(studentProfile());
    assert.equal(rpcName(input), "idiom_system_upsert_attempt");
    writes++;
    return jsonResponse(attemptRow(JSON.parse(init.body)));
  });
  assert.equal((await worker.fetch(attemptRequest(payload), environment())).status, 200);
  for (const bad of [
    { ...payload, totalCount: 50 }, { ...payload, lessonVersion: "1" },
    { ...payload, lessonId: "ic-0000" },
    ...[["ic-0001-q30", "incorrect"], ["ic-0001-q31", lesson.answers[29]], ["ic-0002-q30", lesson.answers[29]]]
      .map(([questionId, answer]) => ({ ...payload, result: attemptPayload({ lessonId, questionId, answer }).result }))
  ]) {
    assert.equal((await worker.fetch(attemptRequest(bad), environment())).status, 400);
  }
  assert.equal(writes, 1);
});

test("public idiom MP3 access is restricted to the release manifest and supports seeking", async () => {
  const file = SERIES["ic-0001"].clips[0];
  const root = "https://worker.example/v1/compass/audio/0001/";
  const expected = "assets/idiom-system/audio/v1/0001/" + file;
  const meta = { size: 6, httpEtag: '"recording"' };
  const env = environment({ IDIOM_AUDIO: {
    async head(key) { assert.equal(key, expected); return meta; },
    async get(key, options) {
      assert.equal(key, expected);
      const { offset, length } = options?.range || { offset: 0, length: 6 };
      return { ...meta, body: "abcdef".slice(offset, offset + length) };
    }
  } });
  const fetchClip = (name, params) => worker.fetch(new Request(root + name, params), env);
  assert.equal((await fetchClip("q30-00000000000000.mp3")).status, 404);
  assert.equal((await fetchClip("%2F" + file)).status, 404);
  const head = await fetchClip(file, { method: "HEAD" });
  assert.equal(head.headers.get("Content-Length"), "6");
  assert.equal(await head.text(), "");
  assert.equal(await (await fetchClip(file)).text(), "abcdef");
  for (const [Range, text] of [["bytes=1-3", "bcd"], ["bytes=-2", "ef"], ["bytes=3-", "def"]]) {
    const res = await fetchClip(file, { headers: { Range } });
    assert.equal(res.status, 206);
    assert.equal(res.headers.get("Content-Type"), "audio/mpeg");
    assert.equal(await res.text(), text);
  }
  for (const Range of ["bytes=8-", "bytes=2-1", "bytes=-", "bytes=0-1,4-5"]) {
    assert.equal((await fetchClip(file, { headers: { Range } })).status, 416);
  }
});

function r2Document(key) {
  const hash = /^assets\/idiom-system\/library\/v1\/([a-f0-9]{64})\.json$/.exec(key)?.[1];
  assert.ok(hash);
  const body = fs.readFileSync(new URL("../library/" + hash + ".json", import.meta.url));
  return {body, size: body.length, httpEtag: '"test"', arrayBuffer: async () => Uint8Array.from(body).buffer};
}

test("the library serves allowlisted lessons and verifies the answer key before grading", async t => {
  const id = Object.keys(SERIES).find(key => SERIES[key].document);
  const release = SERIES[id];
  const base = "https://worker.example/v1/compass/library/";
  const env = environment({ IDIOM_AUDIO: { get: r2Document, head: r2Document } });
  for (const hash of [release.document, release.search]) {
    const req = new Request(base + hash + ".json");
    const res = await worker.fetch(req, env);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("access-control-allow-origin"), "*");
    assert.match(res.headers.get("cache-control"), /immutable/);
    const bytes = await res.arrayBuffer();
    const actual = Buffer.from(await webcrypto.subtle.digest("SHA-256", bytes)).toString("hex");
    assert.equal(actual, hash);
    const head = await worker.fetch(new Request(req.url, {method: "HEAD"}), env);
    assert.equal(head.status, 200);
    assert.equal(Number(head.headers.get("content-length")), bytes.byteLength);
    assert.equal(await head.text(), "");
  }
  for (const name of ["private.json", "0".repeat(64)+".json", release.document+".js"]) {
    assert.equal((await worker.fetch(new Request(base + name), env)).status, 404);
  }
  const {lesson} = await (await worker.fetch(new Request(base + release.document + ".json"), env)).json();
  const payload = answer => ({ ...attemptPayload({lessonId: id, questionId: id+"-q30", answer}),
    lessonVersion: release.version, totalCount: 30 });
  let writes = 0;
  installFetch(t, async (input, init) => {
    if (rpcName(input) === "idiom_system_student_profile") return jsonResponse(studentProfile());
    assert.equal(rpcName(input), "idiom_system_upsert_attempt");
    writes++;
    return jsonResponse(attemptRow(JSON.parse(init.body)));
  });
  const correct = payload(lesson.questions[29].answer);
  const corrupt = environment({IDIOM_AUDIO:{get: async () => ({arrayBuffer: async () => new Uint8Array([1]).buffer})}});
  assert.equal((await worker.fetch(attemptRequest(correct), corrupt)).status, 503);
  assert.equal((await worker.fetch(attemptRequest(payload("wrong")), env)).status, 400);
  assert.equal((await worker.fetch(attemptRequest(correct), env)).status, 200);
  assert.equal(writes, 1);
});

test("every new lesson matches the published guide, thirty answer keys and 31 recording scripts", async () => {
  const read = name => fs.readFileSync(new URL("../../../" + name, import.meta.url), "utf8");
  const html = read("idiom-system.html");
  const ctx = { window: {} };
  vm.createContext(ctx);
  const scripts = [...html.matchAll(/<script src="(idiom-compass-ic-\d{4}-\d{4}-curation\.js)\?v=[a-f0-9]+"/g)];
  assert.ok(scripts.length);
  vm.runInContext(read("idiom-system-data.js"), ctx);
  for (const [, script] of scripts) vm.runInContext(read(script), ctx);
  const libraryScripts = [...html.matchAll(/<script src="(idiom-compass-(?:library|ic-\d{4}-\d{4}-index)\.js)\?v=[a-f0-9]+"/g)];
  assert.equal(libraryScripts[0][1], "idiom-compass-library.js");
  let requests = 0;
  const seen = new Set();
  Object.assign(ctx, {crypto:webcrypto, TextDecoder, fetch: async url => {
    assert.match(url, /^https:\/\/edmund-idiom-system\.edmundeducation\.workers\.dev\/v1\/compass\/library\/[0-9a-f]{64}\.json$/);
    requests++;
    seen.add(url.split("/").pop().slice(0,64));
    return worker.fetch(new Request(url), environment({IDIOM_AUDIO:{get:r2Document}}));
  }});
  for (const [, script] of libraryScripts) vm.runInContext(read(script), ctx);
  const library = ctx.window.EDMUND_IDIOM_LIBRARY;
  const remote = Object.keys(SERIES).filter(id => SERIES[id].document);
  assert.ok(remote.length && remote.every(id => library.pending(id)));
  assert.equal(requests, 0);
  await Promise.all([library.load(remote[0]),library.load(remote[0])]);
  assert.equal(requests, 1);
  assert.ok(!library.pending(remote[0]));
  await library.loadMany(remote);
  assert.equal(requests, remote.length);
  await library.loadSearch();
  assert.ok(library.searchReady());
  const bank = ctx.window.EDMUND_IDIOM_SYSTEM_DATA;
  const guides = ctx.window.EDMUND_IDIOM_COMPASS;
  const choices = ctx.window.EDMUND_IDIOM_COMPASS_ITEMS;
  const voices = ctx.window.EDMUND_IDIOM_CLIPS;
  const ids = Object.keys(SERIES);
  assert.equal(bank.version, "1");
  assert.equal(bank.lessonCount, 138 + ids.length);
  assert.equal(bank.lessons.length, bank.lessonCount);
  assert.equal(bank.questionCount, 6900 + ids.length * 30);
  assert.equal(Object.keys(voices).length, ids.length * 31);
  assert.equal(Object.keys(choices).length, ids.length * 30);
  for (const lesson of bank.lessons.slice(138)) {
    const id = lesson.id;
    const release = SERIES[id];
    assert.match(id, /^ic-\d{4}$/);
    assert.match(lesson.version, /^[a-f0-9]{64}$/);
    assert.equal(lesson.version, release.version);
    assert.equal(lesson.questions.length, 30);
    const stored = release.document && JSON.parse(r2Document("assets/idiom-system/library/v1/"+release.document+".json").body);
    const answers = stored ? stored.lesson.questions.map(q => q.answer) : release.answers;
    assert.equal(answers.length, 30);
    if (stored) {
      assert.ok(seen.has(release.document));
      if (release.search) assert.ok(seen.has(release.search));
      assert.deepEqual(JSON.parse(JSON.stringify(lesson)), stored.lesson);
      const indexed = library.searchFor(id);
      const strings = value => {
        if (typeof value === "string") return value.trim() ? [value.trim().replace(/\s+/g, " ")] : [];
        if (!value || typeof value !== "object") return [];
        return Object.entries(value).flatMap(([k,v]) => ["source","image","illustration","src","file","sourcePage","answerSourcePage"].includes(k) ? [] : strings(v));
      };
      const g = stored.guide;
      assert.deepEqual(JSON.parse(JSON.stringify(indexed.pages)), [[g.meaningZh, g.meaningEn, g.picture], g.choices[2], g.choices[3], g.choices[5], g.choices[6], g.checks].map(strings));
      assert.deepEqual(JSON.parse(JSON.stringify(indexed.questions)), stored.lesson.questions.map(strings));
    }
    const guide = guides[id];
    assert.deepEqual(Object.keys(guide.choices), ["2", "3", "5", "6"]);
    assert.equal(guide.bonusPractice.length, 0);
    const names = [];
    function checkVoice(slot, itemId, text) {
      const clip = voices[itemId];
      const url = new URL(clip.src);
      assert.equal(clip.text, text);
      assert.equal(url.origin, "https://edmund-idiom-system.edmundeducation.workers.dev");
      const file = url.pathname.split("/").pop();
      assert.match(file, new RegExp("^" + slot + "-[a-f0-9]{14}\\.mp3$"));
      assert.equal(url.pathname, "/v1/compass/audio/" + id.slice(3) + "/" + file);
      names.push(file);
    }
    checkVoice("pocket", id + "-pocket-read-aloud", guide.readAloudEn);
    for (const [index, question] of lesson.questions.entries()) {
      const slot = "q" + String(index + 1).padStart(2, "0");
      const item = choices[question.id];
      assert.equal(question.id, id + "-" + slot);
      assert.equal(question.answer, answers[index]);
      assert.equal(item.options[item.correctAt], question.answer);
      assert.equal(new Set(item.options).size, 4);
      assert.equal(new Set(item.rationales).size, 4);
      checkVoice(slot, question.id, question.prompt);
    }
    assert.deepEqual(names.sort(), release.clips);
  }
});
