import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";

import worker, { __test } from "../src/index.js";

const ORIGIN = "https://edmundeducation.com";
const ADMIN_TOKEN = "11111111-1111-4111-8111-111111111111";
const ADMIN_ID = "22222222-2222-4222-8222-222222222222";
const STUDENT_TOKEN = "33333333-3333-4333-8333-333333333333";
const STUDENT_ID = "44444444-4444-4444-8444-444444444444";
const LESSON_A = "55555555-5555-4555-8555-555555555555";
const LESSON_B = "66666666-6666-4666-8666-666666666666";
const PLAYBACK_ID = "77777777-7777-4777-8777-777777777777";
const DELETE_JOB_ID = "88888888-8888-4888-8888-888888888888";
const OFFICIAL_SERIES_ID = "99999999-9999-4999-8999-999999999999";

function makeBucket(overrides = {}) {
  return {
    list: async () => ({ objects: [], truncated: false }),
    head: async () => null,
    get: async () => null,
    delete: async () => {},
    createMultipartUpload: async () => { throw new Error("not used"); },
    resumeMultipartUpload: () => { throw new Error("not used"); },
    ...overrides
  };
}

function makeEnv(bucket = makeBucket()) {
  return {
    ALLOWED_ORIGIN: ORIGIN,
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_ANON_KEY: "test-anon-key",
    VIDEO_CLASS_SERVICE_SECRET: "s".repeat(48),
    VIDEO_CLASS_SIGNING_KEY: "k".repeat(64),
    VIDEO_CLASSES: bucket
  };
}

function request(path, method, token, body) {
  return new Request(`${ORIGIN}${path}`, {
    method,
    headers: {
      Origin: ORIGIN,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "video-class-worker-test"
    },
    body: body == null ? undefined : JSON.stringify(body)
  });
}

function joinBytes(...parts) {
  const bytes = new Uint8Array(parts.reduce((total, part) => total + part.byteLength, 0));
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.byteLength;
  }
  return bytes;
}

function isoBox(type, ...payloadParts) {
  const payload = joinBytes(...payloadParts);
  const bytes = new Uint8Array(8 + payload.byteLength);
  new DataView(bytes.buffer).setUint32(0, bytes.byteLength);
  bytes.set(new TextEncoder().encode(type), 4);
  bytes.set(payload, 8);
  return bytes;
}

function isoVideo(codec, fastStart = true) {
  const handlerPayload = new Uint8Array(12);
  handlerPayload.set(new TextEncoder().encode("vide"), 8);
  const sampleDescriptionHeader = new Uint8Array(8);
  new DataView(sampleDescriptionHeader.buffer).setUint32(4, 1);
  const sampleDescription = isoBox(
    "stsd",
    sampleDescriptionHeader,
    isoBox(codec, new Uint8Array(78))
  );
  const movie = isoBox(
    "moov",
    isoBox("trak", isoBox(
      "mdia",
      isoBox("hdlr", handlerPayload),
      isoBox("minf", isoBox("stbl", sampleDescription))
    ))
  );
  const fileType = isoBox("ftyp", new TextEncoder().encode("isom"));
  const mediaData = isoBox("mdat", new Uint8Array(32));
  return fastStart ? joinBytes(fileType, movie, mediaData) : joinBytes(fileType, mediaData, movie);
}

function videoBucketObject(key, bytes) {
  return makeBucket({
    head: async candidate => candidate === key ? {
      key,
      size: bytes.byteLength,
      httpMetadata: { contentType: "video/mp4" },
      customMetadata: {}
    } : null,
    get: async (candidate, options = {}) => {
      if (candidate !== key) return null;
      const offset = Number(options.range?.offset ?? 0);
      const length = Number(options.range?.length ?? bytes.byteLength - offset);
      return { body: bytes.slice(offset, offset + length) };
    }
  });
}

async function withRpcStub(resolver, callback) {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options = {}) => {
    const name = new URL(String(url)).pathname.split("/").pop();
    const body = options.body ? JSON.parse(String(options.body)) : null;
    calls.push({ name, body });
    const value = await resolver(name, body);
    return new Response(JSON.stringify(value), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  };
  try {
    await callback(calls);
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("multi-course private-video publish forwards the complete course selection", async () => {
  const sourceKey = "admin-uploads/videos/writing-class.mp4";
  const bucket = videoBucketObject(sourceKey, isoVideo("avc1"));

  await withRpcStub((name, body) => {
    if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
    if (name === "video_class_admin_publish_r2_object") {
      return {
        lesson_id: LESSON_A,
        slug: "writing-class",
        title: "Writing class",
        description: "Shared lesson",
        course_code: "dse",
        course_codes: ["dse", "ielts"],
        course_label: "錄影班",
        duration_seconds: 90,
        sort_order: 0
      };
    }
    throw new Error(`Unexpected RPC ${name}`);
  }, async calls => {
    const response = await worker.fetch(request("/v1/admin/r2/publish", "POST", ADMIN_TOKEN, {
      objectKey: sourceKey,
      title: "Writing class",
      description: "Shared lesson",
      courseCodes: ["dse", "ielts"],
      durationSeconds: 90
    }), makeEnv(bucket), {});

    assert.equal(response.status, 201);
    const publish = calls.find(call => call.name === "video_class_admin_publish_r2_object");
    assert.ok(publish);
    assert.equal(publish.body.p_course_code, "dse");
    assert.deepEqual(publish.body.p_course_codes, ["dse", "ielts"]);
    assert.equal(publish.body.p_service_secret, "s".repeat(48));
  });
});

test("homework catalogue exposes only normalized official series and videos as exact deep links", async () => {
  await withRpcStub((name, body) => {
    if (name !== "video_class_homework_resource_catalog") throw new Error(`Unexpected RPC ${name}`);
    assert.equal(body.p_service_secret, "s".repeat(48));
    return {
      series: [{
        id: OFFICIAL_SERIES_ID,
        title: " IELTS Official Series ",
        lesson_count: 3,
        course_codes: ["ielts"]
      }, {
        id: "not-a-uuid",
        title: "Malformed series must stay out"
      }],
      videos: [{
        id: LESSON_A,
        title: "Lesson A",
        duration_seconds: 125,
        course_codes: ["ielts", "invalid course code"]
      }, {
        id: LESSON_B,
        title: "   "
      }]
    };
  }, async calls => {
    const response = await worker.fetch(request("/v1/homework-resources", "GET", "", null), makeEnv(), {});
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      resources: [{
        id: `video-class-series:${OFFICIAL_SERIES_ID}`,
        type: "video-class-series",
        label: "IELTS Official Series",
        detail: "官方影片系列 · 3 部影片 · IELTS",
        url: `video-class.html?series=${OFFICIAL_SERIES_ID}`
      }, {
        id: `video-class-video:${LESSON_A}`,
        type: "video-class-video",
        label: "Lesson A",
        detail: "官方課堂影片 · 2:05 · IELTS",
        url: `video-class.html?video=${LESSON_A}`
      }]
    });
    assert.deepEqual(calls.map(call => call.name), ["video_class_homework_resource_catalog"]);
  });
});

test("student homework target is resolved server-side and unavailable targets remain inaccessible", async () => {
  for (const target of [
    { type: "series", id: OFFICIAL_SERIES_ID },
    { type: "video", id: LESSON_A }
  ]) {
    await withRpcStub((name, body) => {
      if (name === "video_class_student_me") return [{ student_id: STUDENT_ID }];
      if (name === "video_class_student_resolve_homework_target") {
        assert.equal(body.p_student_token, STUDENT_TOKEN);
        assert.equal(body.p_target_type, target.type);
        assert.equal(body.p_target_id, target.id);
        return { type: target.type, id: target.id };
      }
      throw new Error(`Unexpected RPC ${name}`);
    }, async () => {
      const response = await worker.fetch(request(
        `/v1/student/homework-target?type=${target.type}&id=${target.id}`,
        "GET",
        STUDENT_TOKEN
      ), makeEnv(), {});
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { target: { type: target.type, id: target.id } });
    });
  }

  await withRpcStub((name) => {
    if (name === "video_class_student_me") return [{ student_id: STUDENT_ID }];
    if (name === "video_class_student_resolve_homework_target") return null;
    throw new Error(`Unexpected RPC ${name}`);
  }, async () => {
    const response = await worker.fetch(request(
      `/v1/student/homework-target?type=series&id=${OFFICIAL_SERIES_ID}`,
      "GET",
      STUDENT_TOKEN
    ), makeEnv(), {});
    assert.equal(response.status, 404);
    const payload = await response.json();
    assert.equal(payload.error.code, "HOMEWORK_TARGET_UNAVAILABLE");
  });
});

test("student homework target cannot be resolved without a valid student session", async () => {
  await withRpcStub((name) => {
    if (name === "video_class_student_me") return [];
    throw new Error(`Unexpected RPC ${name}`);
  }, async calls => {
    const response = await worker.fetch(request(
      `/v1/student/homework-target?type=video&id=${LESSON_A}`,
      "GET",
      STUDENT_TOKEN
    ), makeEnv(), {});
    assert.equal(response.status, 401);
    assert.deepEqual(calls.map(call => call.name), ["video_class_student_me"]);
  });
});

test("administrator can permanently remove an official series", async () => {
  await withRpcStub((name, body) => {
    if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
    if (name === "video_class_admin_delete_official_playlist") {
      assert.equal(body.p_admin_token, ADMIN_TOKEN);
      assert.equal(body.p_playlist_id, OFFICIAL_SERIES_ID);
      return true;
    }
    throw new Error(`Unexpected RPC ${name}`);
  }, async () => {
    const response = await worker.fetch(request(
      `/v1/admin/official-playlists/${OFFICIAL_SERIES_ID}`,
      "DELETE",
      ADMIN_TOKEN
    ), makeEnv(), {});
    assert.equal(response.status, 204);
  });
});

test("Video Class homework SQL keeps service-only RPCs and permits the deletion audit action", async () => {
  const sqlPath = fileURLToPath(new URL("../../../supabase-video-class-homework-links-20260820.sql", import.meta.url));
  const resetSqlPath = fileURLToPath(new URL("../../../supabase-video-class-dashboard-reset.sql", import.meta.url));
  const [sql, resetSql] = await Promise.all([
    readFile(sqlPath, "utf8"),
    readFile(resetSqlPath, "utf8")
  ]);
  assert.match(sql, /video_class_homework_resource_catalog\s*\(\s*p_service_secret text\s*\)/);
  assert.match(sql, /video_class_student_resolve_homework_target[\s\S]*?_video_class_student_can_view_official_playlist/);
  assert.match(sql, /video_class_student_resolve_homework_target[\s\S]*?_video_class_student_can_view_lesson/);
  assert.match(sql, /video_class_student_resolve_homework_target[\s\S]*?lesson\.published = true/);
  assert.match(sql, /video_class_student_resolve_homework_target[\s\S]*?playlist\.published = true/);
  assert.match(
    sql,
    /from public\.video_class_official_playlists playlist\s+where playlist\.published = true\s+and exists \(\s+select 1\s+from public\.video_class_official_playlist_courses membership[\s\S]*?course\.published = true/,
    "the public Homework catalogue must exclude series with no published course membership"
  );
  assert.match(sql, /video_class_admin_audit_events_action_check[\s\S]*?'delete_official_playlist'/);
  assert.match(resetSql, /video_class_admin_audit_events_action_check[\s\S]*?'delete_official_playlist'/,
    "reapplying the dashboard-reset migration must preserve official-series deletion auditing");
  assert.match(sql, /video_class_admin_audit_events_action_check[\s\S]*?'reset_student_progress'/,
    "the homework migration must preserve full dashboard-reset auditing");
  assert.match(sql, /video_class_admin_audit_events_action_check[\s\S]*?'reset_student_daily_progress'/,
    "the homework migration must preserve date-scoped dashboard-reset auditing");
  for (const signature of [
    "video_class_homework_resource_catalog(text)",
    "video_class_student_resolve_homework_target(text, uuid, text, uuid)",
    "video_class_admin_delete_official_playlist(text, uuid, uuid)"
  ]) {
    assert.match(sql, new RegExp(`revoke all on function public\\.${signature.replace(/[()]/g, "\\$&")}\\s+from public, anon, authenticated`));
  }
});

test("administrator can reset all progress or one valid Hong Kong activity date", async () => {
  for (const reset of [
    { scope: "all", expectedDate: null },
    { scope: "date", activityDate: "2026-08-14", expectedDate: "2026-08-14" }
  ]) {
    await withRpcStub((name, body) => {
      if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
      if (name === "video_class_admin_reset_student_progress") {
        return {
          student_id: STUDENT_ID,
          student_name: "Test Student",
          scope: reset.scope,
          activity_date: reset.expectedDate,
          lessons_reset: 2,
          progress_rows_deleted: 1,
          daily_rows_deleted: 2,
          watched_seconds_removed: 125,
          view_count_removed: 2,
          playbacks_revoked: 1,
          reset_at: "2026-08-14T02:00:00.000Z"
        };
      }
      throw new Error(`Unexpected RPC ${name}`);
    }, async calls => {
      const response = await worker.fetch(request(
        `/v1/admin/students/${STUDENT_ID}/progress/reset`,
        "POST",
        ADMIN_TOKEN,
        reset
      ), makeEnv(), {});

      assert.equal(response.status, 200);
      const payload = await response.json();
      assert.equal(payload.reset.studentId, STUDENT_ID);
      assert.equal(payload.reset.scope, reset.scope);
      assert.equal(payload.reset.activityDate, reset.expectedDate);
      assert.equal(payload.reset.watchedSecondsRemoved, 125);
      const rpc = calls.find(call => call.name === "video_class_admin_reset_student_progress");
      assert.ok(rpc);
      assert.equal(rpc.body.p_student_id, STUDENT_ID);
      assert.equal(rpc.body.p_activity_date, reset.expectedDate);
      assert.equal(rpc.body.p_service_secret, "s".repeat(48));
    });
  }
});

test("administrator progress reset rejects impossible calendar dates before database access", async () => {
  await withRpcStub(() => {
    throw new Error("invalid date must not call the database");
  }, async calls => {
    const response = await worker.fetch(request(
      `/v1/admin/students/${STUDENT_ID}/progress/reset`,
      "POST",
      ADMIN_TOKEN,
      { scope: "date", activityDate: "2026-02-31" }
    ), makeEnv(), {});
    assert.equal(response.status, 400);
    assert.equal(calls.length, 0);
  });
});

test("private-video publish rejects both HEVC sample-entry variants with a stable error code", async () => {
  const sourceKey = "admin-uploads/videos/hevc-class.mp4";
  for (const codec of ["hvc1", "hev1"]) {
    await withRpcStub((name) => {
      if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
      throw new Error(`Unexpected RPC ${name}`);
    }, async calls => {
      const response = await worker.fetch(request("/v1/admin/r2/publish", "POST", ADMIN_TOKEN, {
        objectKey: sourceKey,
        title: "HEVC class",
        description: "Must be converted",
        courseCodes: ["ielts"],
        durationSeconds: 90
      }), makeEnv(videoBucketObject(sourceKey, isoVideo(codec))), {});

      assert.equal(response.status, 415);
      const body = await response.json();
      assert.equal(body.error.code, "VIDEO_CODEC_HEVC_UNSUPPORTED");
      assert.match(body.error.message, /H\.264/);
      assert.equal(calls.some(call => call.name === "video_class_admin_publish_r2_object"), false);
    });
  }
});

test("private-video publish rejects MP4 metadata stored after media data", async () => {
  const sourceKey = "admin-uploads/videos/not-fast-start.mp4";
  await withRpcStub((name) => {
    if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
    throw new Error(`Unexpected RPC ${name}`);
  }, async calls => {
    const response = await worker.fetch(request("/v1/admin/r2/publish", "POST", ADMIN_TOKEN, {
      objectKey: sourceKey,
      title: "Late metadata",
      description: "Must be optimized",
      courseCodes: ["ielts"],
      durationSeconds: 90
    }), makeEnv(videoBucketObject(sourceKey, isoVideo("avc1", false))), {});

    assert.equal(response.status, 415);
    const body = await response.json();
    assert.equal(body.error.code, "VIDEO_NOT_FAST_START");
    assert.match(body.error.message, /Fast Start/);
    assert.equal(calls.some(call => call.name === "video_class_admin_publish_r2_object"), false);
  });
});

test("lesson deletion removes every R2 object in batches before finalizing", async () => {
  const keys = Array.from({ length: 2_001 }, (_, index) => `lessons/${LESSON_A}/object-${index}.bin`);
  const deleteCalls = [];
  const events = [];
  const bucket = makeBucket({
    delete: async batch => {
      events.push(`delete-${batch.length}`);
      deleteCalls.push(batch);
    }
  });

  await withRpcStub((name) => {
    events.push(name);
    if (name === "video_class_admin_me") return [{ admin_id: ADMIN_ID }];
    if (name === "video_class_admin_prepare_delete_lesson") {
      return { lesson_id: LESSON_A, delete_job_id: DELETE_JOB_ID, object_keys: keys };
    }
    if (name === "video_class_admin_finish_delete_lesson") return true;
    throw new Error(`Unexpected RPC ${name}`);
  }, async () => {
    const response = await worker.fetch(request(
      `/v1/admin/lessons/${LESSON_A}?deleteObject=true`,
      "DELETE",
      ADMIN_TOKEN
    ), makeEnv(bucket), {});

    assert.equal(response.status, 204);
    assert.deepEqual(deleteCalls.map(batch => batch.length), [1000, 1000, 1]);
    assert.deepEqual(deleteCalls.flat(), keys);
    assert.ok(events.indexOf("video_class_admin_finish_delete_lesson") > events.lastIndexOf("delete-1"));
  });
});

test("slug-based playback does not scan the catalogue and rejects a mismatched lesson ID", async () => {
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  await withRpcStub((name) => {
    if (name === "video_class_student_me") return [{ student_id: STUDENT_ID }];
    if (name === "video_class_create_playback") {
      return [{
        playback_id: PLAYBACK_ID,
        student_id: STUDENT_ID,
        lesson_id: LESSON_B,
        slug: "requested-video",
        expires_at: expiresAt
      }];
    }
    throw new Error(`Unexpected RPC ${name}`);
  }, async calls => {
    const response = await worker.fetch(request("/v1/playback/refresh", "POST", STUDENT_TOKEN, {
      lessonSlug: "requested-video",
      lessonId: LESSON_A
    }), makeEnv(), {});

    assert.equal(response.status, 409);
    assert.deepEqual(calls.map(call => call.name), [
      "video_class_student_me",
      "video_class_create_playback"
    ]);
  });
});

test("official-series order mapper accepts camelCase output and preserves manual order", () => {
  const mapped = __test.mapOfficialPlaylistOrder({
    officialPlaylistOrderMode: "manual",
    officialPlaylistOrderIds: [LESSON_B, LESSON_A],
    orderUpdatedAt: "2026-08-13T12:00:00.000Z"
  });
  assert.deepEqual(mapped, {
    mode: "manual",
    playlistIds: [LESSON_B, LESSON_A],
    updatedAt: "2026-08-13T12:00:00.000Z"
  });
});

test("R2 batch deletion helper uses the service limit and is a no-op for an empty plan", async () => {
  const calls = [];
  const bucket = { delete: async keys => calls.push(keys) };
  const keys = Array.from({ length: 2_001 }, (_, index) => `key-${index}`);
  await __test.deleteR2ObjectsInBatches(bucket, keys);
  await __test.deleteR2ObjectsInBatches(bucket, []);
  assert.deepEqual(calls.map(batch => batch.length), [1000, 1000, 1]);
  assert.deepEqual(calls.flat(), keys);
});

test("listening trial isolates sessions and only streams the fixed object", async () => {
  const env = makeEnv(makeBucket({
    head: async key => {
      assert.equal(key, "trials/dse-listening/2023-task-1-stereo-20261220.mp4");
      return { size: 100 };
    },
    get: async (key, options) => {
      if (key.startsWith("settings/")) return null;
      if (key === "trials/dse-listening/2023-task-1-stereo-20261220.mp4.practice-v1.json") {
        return { body: JSON.stringify({ questions: [{ cue: 2 }] }) };
      }
      if (key === "trials/dse-listening/2023-task-1-stereo-20261220.mp4.zh-Hant.vtt") return { body: "WEBVTT\n\n" };
      return { body: new Uint8Array(options.range.length) };
    }
  }));
  // Replace the public verifier with a fixture without committing the login.
  const source = await readFile(new URL("../src/index.js", import.meta.url), "utf8");
  const salt = source.match(/const TRIAL_SALT = "([a-f0-9]+)"/)[1];
  const { pbkdf2Sync } = await import("node:crypto");
  const fixture = pbkdf2Sync("test-only", salt, 100000, 32, "sha256").toString("hex");
  const moduleText = source.replace(/const TRIAL_VERIFIER = "[a-f0-9]+"/, 'const TRIAL_VERIFIER = "' + fixture + '"');
  const { default: worker } = await import("data:text/javascript;base64," + Buffer.from(moduleText).toString("base64"));
  env.STUDENT_LOGIN_RATE_LIMITER = { limit: async () => ({ success: true }) };
  const login = password => worker.fetch(request("/v1/student/login", "POST", "", {
    username: "DSE Listening Trial Video", password
  }), env);
  assert.equal((await login("wrong")).status, 401);
  const a = await (await login("test-only")).json();
  const b = await (await login("test-only")).json();
  assert.ok(a.token);
  assert.equal(a.student.watermarkMode, "gray");
  assert.notEqual(a.student.sessionCode, b.student.sessionCode);
  assert.notEqual(a.token, b.token);
  const captions = "/v1/lessons/listening-trial/captions/zh-Hant";
  const track = await worker.fetch(request(captions, "GET", a.token), env);
  assert.equal(track.status, 200);
  assert.match(track.headers.get("content-type"), /text\/vtt/);
  assert.match(track.headers.get("cache-control"), /no-store/);
  assert.match(await track.text(), /^WEBVTT/);
  assert.ok((await worker.fetch(request(captions, "GET", ""), env)).status >= 400);
  assert.equal((await worker.fetch(request(captions.replace("listening-trial", LESSON_A), "GET", a.token), env)).status, 403);
  const practice = "/v1/lessons/listening-trial/practice";
  const bank = await worker.fetch(request(practice, "GET", a.token), env);
  assert.equal(bank.status, 200);
  assert.match(bank.headers.get("content-type"), /application\/json/);
  assert.match(bank.headers.get("cache-control"), /private, no-store/);
  assert.deepEqual(await bank.json(), { questions: [{ cue: 2 }] });
  assert.ok((await worker.fetch(request(practice, "GET", ""), env)).status >= 400);
  assert.equal((await worker.fetch(request(practice, "POST", a.token), env)).status, 403);
  assert.equal((await worker.fetch(request(practice.replace("listening-trial", LESSON_A), "GET", a.token), env)).status, 403);
  for (const { token } of [a, b]) {
    assert.equal((await worker.fetch(request("/v1/student/session", "GET", token), env)).status, 200);
    for (const path of ["lessons", "analytics", "playback/grant", "playback/heartbeat", "admin/students"]) {
      assert.equal((await worker.fetch(request("/v1/" + path, path.startsWith("playback") ? "POST" : "GET", token), env)).status, 403);
    }
  }
  const stream = token => {
    const req = request("/v1/trial/listening?token=" + token, "GET", "");
    req.headers.set("Range", "bytes=25-49");
    return worker.fetch(req, env);
  };
  assert.equal((await stream(a.token.slice(6))).status, 401);
  const res = await stream(a.student.trialMedia);
  assert.equal(res.status, 206);
  assert.equal(res.headers.get("Content-Range"), "bytes 25-49/100");
});

test("only admins set persistent, independent trial and regular lesson colours", async () => {
  let data;
  const env = makeEnv(makeBucket({
    get: async () => data && ({ etag: "tag", json: async () => JSON.parse(data) }),
    put: async (key, body, options) => {
      assert.equal(key, "settings/video-watermarks-v1.json");
      assert.deepEqual(options.onlyIf, data ? { etagMatches: "tag" } : { etagDoesNotMatch: "*" });
      data = body;
      return { etag: "tag" };
    }
  }));
  const save = (id, mode, token = ADMIN_TOKEN) =>
    worker.fetch(request("/v1/admin/watermark-mode", "PUT", token, { id, mode }), env);
  const list = async () => (await worker.fetch(request("/v1/admin/lessons", "GET", ADMIN_TOKEN), env)).json();
  await withRpcStub((name, body) => {
    if (name === "video_class_admin_me") return body.p_admin_token === ADMIN_TOKEN ? [{ admin_id: ADMIN_ID }] : [];
    if (name === "video_class_admin_list_lessons_page") return { lessons: [{ lesson_id: LESSON_A }, { lesson_id: LESSON_B }] };
    throw new Error(name);
  }, async () => {
    const first = await list();
    assert.equal(first.trialWatermarkMode, "gray");
    assert.equal(first.lessons[0].watermarkMode, "white");
    assert.equal((await save(LESSON_A, "gray", STUDENT_TOKEN)).status, 401);
    assert.equal((await save("trial", "off")).status, 400);
    assert.equal((await save(LESSON_A, "gray")).status, 200);
    assert.equal((await save("trial", "white")).status, 200);
    const next = await list();
    assert.equal(next.trialWatermarkMode, "white");
    assert.deepEqual(next.lessons.map(row => row.watermarkMode), ["gray", "white"]);
    assert.equal((await save(LESSON_A, "white")).status, 200);
    assert.equal((await list()).lessons[0].watermarkMode, "white");
  });
});

test("regular lessons bind private captions and practice to the authorised master and active playback", async () => {
  const key = "courses/dse/page-two.mp4";
  const files = new Map([[key + ".zh-Hant.vtt", "WEBVTT\n\n"], [key + ".practice-v1.json", '{"questions":[]}']]);
  const env = makeEnv(makeBucket({
    head: async path => files.has(path) ? { size: files.get(path).length } : null,
    get: async path => files.has(path) ? { body: files.get(path) } : null
  }));
  let revoked = false;
  await withRpcStub((name, body) => {
    if (name === "video_class_student_me") return [{ student_id: STUDENT_ID }];
    if (name === "video_class_create_playback") return [{
      student_id: STUDENT_ID, lesson_id: LESSON_A, playback_id: PLAYBACK_ID, slug: "page-two",
      object_key: key, expires_at: new Date(Date.now() + 3600000).toISOString()
    }];
    if (name === "video_class_playback_list_renditions") return [{ quality_code: "max", is_default: true }];
    if (name === "video_class_authorize_rendition") {
      assert.equal(body.p_quality_code, "max");
      assert.equal(body.p_playback_id, PLAYBACK_ID);
      return revoked ? [] : [{ lesson_id: LESSON_A, object_key: key }];
    }
    throw new Error(name);
  }, async () => {
    const grant = async () => (await worker.fetch(request("/v1/playback/grant", "POST", STUDENT_TOKEN,
      { lessonId: LESSON_A, lessonSlug: "page-two" }), env)).json();
    const g = await grant();
    assert.equal(g.captionLanguage, "zh-Hant");
    assert.equal(g.hasPractice, true);
    assert.ok(!JSON.stringify(g).includes(key));
    const get = (suffix, id = LESSON_A, token = g.playbackToken) =>
      worker.fetch(request("/v1/lessons/" + id + "/" + suffix, "GET", token), env);
    for (const [route, file] of [["practice", ".practice-v1.json"], ["captions/zh-Hant", ".zh-Hant.vtt"]]) {
      const r = await get(route);
      assert.equal(r.status, 200);
      assert.match(r.headers.get("cache-control"), /no-store/);
      assert.equal(await r.text(), files.get(key + file));
      assert.equal((await get(route, LESSON_B)).status, 401);
      assert.equal((await get(route, LESSON_A, STUDENT_TOKEN)).status, 401);
      revoked = true;
      assert.equal((await get(route)).status, 403);
      revoked = false;
    }
    files.delete(key + ".practice-v1.json");
    assert.equal((await grant()).hasPractice, false);
    assert.equal((await get("practice")).status, 404);
    files.clear();
    assert.equal((await grant()).captionLanguage, null);
  });
});
