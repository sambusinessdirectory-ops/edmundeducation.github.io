import { appendAuthoredLessons, PUBLISHED_THROUGH } from "../../../tools/build-sentence-structure-expansion.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

import { ACCEPTED_ANSWERS } from "../src/catalog.js";
import worker from "../src/index.js";

const ORIGIN = "https://edmundeducation.github.io";
const STUDENT_TOKEN = "11111111-1111-4111-8111-111111111111";
const STUDENT_ID = "22222222-2222-4222-8222-222222222222";
const ATTEMPT_ID = "33333333-3333-4333-8333-333333333333";
const ALL_BOOKMARK_ROWS = Array.from({ length: PUBLISHED_THROUGH * 50 }, (_, index) => {
  const lessonNumber = Math.floor(index / 50) + 1;
  const questionNumber = (index % 50) + 1;
  return {
    lesson_id: `ss${lessonNumber}`,
    question_id: `ss${lessonNumber}-q${String(questionNumber).padStart(2, "0")}`,
    include_answer: index % 2 === 0,
    created_at: new Date(Date.UTC(2026, 0, 1, 0, 0, index)).toISOString()
  };
});

function environment() {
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
    }
  };
}

function jsonResponse(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

test("the Worker answer catalog exactly matches the published lesson data", async () => {
  const expansionPath = new URL("../../../sentence-structure-lessons-5-345.js", import.meta.url);
  const dataPath = new URL("../../../sentence-structure-data.js", import.meta.url);
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(expansionPath, "utf8"), context);
  vm.runInContext(fs.readFileSync(dataPath, "utf8"), context);
  const published = context.window.EDMUND_SENTENCE_STRUCTURE_DATA;
  await appendAuthoredLessons(published.lessons);
  const expected = {};
  for (const lesson of published.lessons) {
    for (const question of lesson.questions) {
      expected[question.id] = [question.answer, ...Array.from(question.acceptedAnswers || [])];
    }
  }
  assert.equal(Object.keys(expected).length, PUBLISHED_THROUGH * 50);
  assert.deepEqual(ACCEPTED_ANSWERS, expected);
});

test("Supabase server credentials are trimmed before becoming HTTP headers", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  const key = "s".repeat(64);
  const env = environment();
  delete env.SUPABASE_SERVICE_ROLE_KEY;
  env.SUPABASE_SECRET_KEY = `  ${key}\n`;

  globalThis.fetch = async (_input, init = {}) => {
    const headers = new Headers(init.headers);
    assert.equal(headers.get("apikey"), key);
    assert.equal(headers.get("Authorization"), `Bearer ${key}`);
    return jsonResponse([]);
  };

  const request = new Request("https://worker.example/v1/student/me", {
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`
    }
  });
  const response = await worker.fetch(request, env);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).code, "STUDENT_AUTH_REQUIRED");
});

test("a valid new-lesson correctIds array reaches the attempt RPC unchanged", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let upsertPayload = null;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = JSON.parse(String(init.body || "{}"));

    if (functionName === "sentence_structure_student_profile") {
      assert.equal(body.p_token, STUDENT_TOKEN);
      return jsonResponse([{
        id: STUDENT_ID,
        name: "Test Student",
        session_expires_at: "2026-07-23T00:00:00.000Z"
      }]);
    }
    if (functionName === "sentence_structure_upsert_attempt") {
      upsertPayload = body;
      return jsonResponse([{
        id: ATTEMPT_ID,
        lesson_id: body.p_lesson_id,
        lesson_version: body.p_lesson_version,
        status: body.p_status,
        round_number: body.p_round_number,
        correct_count: body.p_correct_count,
        total_count: body.p_total_count,
        duration_ms: body.p_duration_ms,
        started_at: body.p_started_at,
        completed_at: null,
        updated_at: "2026-07-22T00:01:00.000Z",
        result: body.p_result
      }]);
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  };

  const startedAt = new Date().toISOString();
  const lessonId = `ss${PUBLISHED_THROUGH}`;
  const questionId = `${lessonId}-q01`;
  const answer = ACCEPTED_ANSWERS[questionId]?.[0];
  assert.ok(answer, `${questionId} must exist in the generated catalogue`);
  const request = new Request(`https://worker.example/v1/attempts/${ATTEMPT_ID}`, {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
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
    })
  });

  const response = await worker.fetch(request, environment());
  const responseText = await response.text();
  assert.equal(response.status, 200, responseText);
  assert.deepEqual(upsertPayload.p_result.correctIds, [questionId]);
  assert.equal(upsertPayload.p_result.correctIds.length, 1);
  assert.deepEqual(upsertPayload.p_result.collapsedCorrectIds, [questionId]);
  const responseBody = JSON.parse(responseText);
  assert.deepEqual(responseBody.attempt.result.correctIds, [questionId]);
});

test("British and American spellings validate identically on the Worker", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let upsertPayload = null;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "sentence_structure_student_profile") {
      return jsonResponse([{ id: STUDENT_ID, name: "Test Student", session_expires_at: "2026-07-23T00:00:00.000Z" }]);
    }
    if (functionName === "sentence_structure_upsert_attempt") {
      upsertPayload = body;
      return jsonResponse([{
        id: ATTEMPT_ID,
        lesson_id: body.p_lesson_id,
        lesson_version: body.p_lesson_version,
        status: body.p_status,
        round_number: body.p_round_number,
        correct_count: body.p_correct_count,
        total_count: body.p_total_count,
        duration_ms: body.p_duration_ms,
        started_at: body.p_started_at,
        completed_at: null,
        updated_at: body.p_started_at,
        result: body.p_result
      }]);
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  };

  const questionId = "ss1-q10";
  const british = ACCEPTED_ANSWERS[questionId][0];
  assert.match(british, /practised/i);
  const american = british.replace(/practised/gi, "practiced");
  const startedAt = new Date().toISOString();
  const request = new Request(`https://worker.example/v1/attempts/${ATTEMPT_ID}`, {
    method: "PUT",
    headers: { Origin: ORIGIN, Authorization: `Bearer ${STUDENT_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      lessonId: "ss1",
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
        questionState: { [questionId]: { status: "correct", lastAnswer: american, reveal: true } },
        rounds: [{ round: 1, kind: "partial", checkedIds: [questionId], correctIds: [questionId], incorrectIds: [], submittedAt: startedAt }],
        awaitingNextRound: false,
        correctionMode: false,
        correctionIds: [],
        collapsedCorrectIds: [],
        contentVersion: "1"
      }
    })
  });
  const response = await worker.fetch(request, environment());
  assert.equal(response.status, 200);
  assert.equal(upsertPayload.p_result.questionState[questionId].lastAnswer, american);
});

test("bookmark replacement reloads every page instead of truncating at PostgREST limits", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  const pageOffsets = [];
  let replacedCount = 0;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = JSON.parse(String(init.body || "{}"));

    if (functionName === "sentence_structure_student_profile") {
      return jsonResponse([{
        id: STUDENT_ID,
        name: "Test Student",
        session_expires_at: "2026-07-23T00:00:00.000Z"
      }]);
    }
    if (functionName === "sentence_structure_replace_bookmarks") {
      replacedCount = body.p_bookmarks.length;
      return jsonResponse(ALL_BOOKMARK_ROWS.slice(0, 1000));
    }
    if (functionName === "sentence_structure_list_bookmarks_page") {
      pageOffsets.push(body.p_offset);
      assert.equal(body.p_limit, 900);
      return jsonResponse(ALL_BOOKMARK_ROWS.slice(body.p_offset, body.p_offset + body.p_limit));
    }
    throw new Error(`Unexpected RPC: ${functionName}`);
  };

  const request = new Request("https://worker.example/v1/bookmarks", {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      bookmarks: ALL_BOOKMARK_ROWS.map(row => ({
        lessonId: row.lesson_id,
        questionId: row.question_id,
        includeAnswer: row.include_answer
      }))
    })
  });

  const response = await worker.fetch(request, environment());
  const responseText = await response.text();
  assert.equal(response.status, 200, responseText);
  assert.equal(replacedCount, PUBLISHED_THROUGH * 50);
  assert.deepEqual(
    pageOffsets,
    Array.from({ length: Math.ceil(ALL_BOOKMARK_ROWS.length / 900) }, (_, index) => index * 900)
  );
  const body = JSON.parse(responseText);
  assert.equal(body.bookmarks.length, PUBLISHED_THROUGH * 50);
  assert.equal(body.bookmarks.at(-1).questionId, `ss${PUBLISHED_THROUGH}-q50`);
});

test("lesson-level bookmarks are accepted without exposing a synthetic answer", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let replaceCalls = 0;
  const sectionRow = {
    lesson_id: "ss7",
    question_id: "__section__",
    include_answer: false,
    created_at: "2026-07-26T00:00:00.000Z"
  };
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = JSON.parse(String(init.body || "{}"));
    if (functionName === "sentence_structure_student_profile") {
      return jsonResponse([{ id: STUDENT_ID, name: "Test Student", session_expires_at: "2026-07-27T00:00:00.000Z" }]);
    }
    if (functionName === "sentence_structure_replace_bookmarks") {
      replaceCalls += 1;
      assert.deepEqual(body.p_bookmarks, [{ lessonId: "ss7", questionId: "__section__", includeAnswer: false }]);
      return jsonResponse([sectionRow]);
    }
    if (functionName === "sentence_structure_list_bookmarks_page") return jsonResponse([sectionRow]);
    throw new Error(`Unexpected RPC: ${functionName}`);
  };

  const valid = new Request("https://worker.example/v1/bookmarks", {
    method: "PUT",
    headers: { Origin: ORIGIN, Authorization: `Bearer ${STUDENT_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      bookmarks: [{ lessonId: "ss7", questionId: "__section__", includeAnswer: false }]
    })
  });
  const validResponse = await worker.fetch(valid, environment());
  assert.equal(validResponse.status, 200);
  assert.deepEqual((await validResponse.json()).bookmarks, [{
    lessonId: "ss7", questionId: "__section__", includeAnswer: false, createdAt: sectionRow.created_at
  }]);

  const invalid = new Request("https://worker.example/v1/bookmarks", {
    method: "PUT",
    headers: { Origin: ORIGIN, Authorization: `Bearer ${STUDENT_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      bookmarks: [{ lessonId: "ss7", questionId: "__section__", includeAnswer: true }]
    })
  });
  const invalidResponse = await worker.fetch(invalid, environment());
  assert.equal(invalidResponse.status, 400);
  assert.equal((await invalidResponse.json()).code, "INVALID_BOOKMARKS");
  assert.equal(replaceCalls, 1, "invalid lesson bookmarks must be rejected before the replacement RPC");
});

test("attempt byte validation matches PostgreSQL jsonb text spacing", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let upsertCalled = false;
  globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    if (functionName === "sentence_structure_student_profile") {
      return jsonResponse([{
        id: STUDENT_ID,
        name: "Test Student",
        session_expires_at: "2026-07-23T00:00:00.000Z"
      }]);
    }
    if (functionName === "sentence_structure_upsert_attempt") upsertCalled = true;
    throw new Error(`Unexpected RPC: ${functionName}`);
  };

  const startedAt = new Date().toISOString();
  const questionIds = Array.from(
    { length: 50 },
    (_, index) => `ss114-q${String(index + 1).padStart(2, "0")}`
  );
  const result = {
    round: 71,
    correctIds: [],
    questionState: Object.fromEntries(questionIds.map(id => [
      id,
      { status: "wrong", lastAnswer: "not correct", reveal: true }
    ])),
    rounds: Array.from({ length: 71 }, (_, index) => ({
      round: index + 1,
      kind: "all",
      checkedIds: questionIds,
      correctIds: [],
      incorrectIds: questionIds,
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
    "fixture must fit the old compact-JSON check"
  );

  const request = new Request(`https://worker.example/v1/attempts/${ATTEMPT_ID}`, {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      lessonId: "ss114",
      lessonVersion: "1",
      status: "in_progress",
      roundNumber: 71,
      correctCount: 0,
      totalCount: 50,
      durationMs: 72000,
      startedAt,
      completedAt: null,
      result
    })
  });

  const response = await worker.fetch(request, environment());
  assert.equal(response.status, 413);
  assert.equal(upsertCalled, false);
  assert.equal((await response.json()).code, "ATTEMPT_TOO_LARGE");
});

test("an out-of-catalog question ID is rejected before the attempt RPC", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let upsertCalled = false;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const functionName = decodeURIComponent(url.pathname.split("/").at(-1));
    if (functionName === "sentence_structure_student_profile") {
      return jsonResponse([{
        id: STUDENT_ID,
        name: "Test Student",
        session_expires_at: "2026-07-23T00:00:00.000Z"
      }]);
    }
    if (functionName === "sentence_structure_upsert_attempt") upsertCalled = true;
    throw new Error(`Unexpected RPC: ${functionName}; body=${String(init.body || "")}`);
  };

  const startedAt = new Date().toISOString();
  const request = new Request(`https://worker.example/v1/attempts/${ATTEMPT_ID}`, {
    method: "PUT",
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${STUDENT_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      lessonId: "ss1",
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
        correctIds: ["ss1-q51"],
        questionState: {
          "ss1-q51": { status: "correct", lastAnswer: "Invalid catalog entry.", reveal: true }
        },
        rounds: [],
        awaitingNextRound: false,
        contentVersion: "1"
      }
    })
  });

  const response = await worker.fetch(request, environment());
  assert.equal(response.status, 400);
  assert.equal(upsertCalled, false);
  assert.equal((await response.json()).code, "INVALID_ATTEMPT");
});
