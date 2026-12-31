import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { sharedNavCss as navVersion } from "./shared-nav-release.mjs";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const homepage = read("index.html");
const loginScript = read("homepage-student-login.js");
const sharedNav = read("shared-system-nav.js");
const sharedNavCss = read("shared-system-nav.css");
const migration = read("supabase/migrations/20261111075201_homepage_persistent_student_sessions.sql");
const rlsMigration = read("supabase/migrations/20261111075924_homepage_student_device_sessions_rls.sql");

test("homepage exposes an in-place student login and signed-in greeting", () => {
  assert.match(homepage, /data-homepage-student-login/);
  assert.match(homepage, /data-homepage-login-dialog/);
  assert.match(homepage, /data-homepage-student-greeting/);
  assert.match(homepage, /homepage-student-login\.js\?v=20261231-recovery1/);
  assert.match(homepage, /@supabase\/supabase-js@2\.110\.8/);
  assert.match(loginScript, /return "早晨"/);
  assert.match(loginScript, /return "午安"/);
  assert.match(loginScript, /return "晚安"/);
  assert.match(homepage, /homepage-login-ornament/);
  assert.match(homepage, /src="homepage-login-eddy\.png"/);
  assert.ok(fs.statSync(path.join(root, "homepage-login-eddy.png")).size > 100_000);
});

test("device login uses the persistent Supabase auth session without persisting a student bearer token", () => {
  assert.match(loginScript, /persistSession: true/);
  assert.match(loginScript, /signInAnonymously\(\)/);
  assert.match(loginScript, /rpc\("homepage_student_login"/);
  assert.match(loginScript, /rpc\("homepage_student_resume"/);
  assert.match(loginScript, /rpc\("homepage_student_forget_device"/);
  assert.doesNotMatch(loginScript, /localStorage/);
  assert.doesNotMatch(sharedNav, /localStorage\.setItem\([^\n]*universal/i);
});

test("private device binding is password-change aware, authenticated-only, and protected by RLS", () => {
  assert.match(migration, /create schema if not exists student_device_private/);
  assert.match(migration, /password_hash_snapshot/);
  assert.match(migration, /auth\.uid\(\)/);
  assert.match(migration, /revoke all on function public\.homepage_student_login\(text, text\) from public, anon/);
  assert.match(migration, /grant execute on function public\.homepage_student_login\(text, text\) to authenticated/);
  assert.match(rlsMigration, /enable row level security/);
});

test("shared navigation restores a persistent device login with the current transition-free header", () => {
  assert.match(sharedNav, /homepage_student_resume/);
  assert.match(sharedNav, /restorePersistentDeviceSession/);
  assert.match(homepage, navVersion);
  assert.match(sharedNav, /if \(!student\?\.session_token \|\| !student\?\.name\)/);
  assert.doesNotMatch(sharedNav, /running-horse-loader\.webp/);
  assert.match(sharedNav, /location\?\.reload\(\)/);
  assert.doesNotMatch(sharedNavCss, /\.edmund-student-access-transition/);
  assert.doesNotMatch(sharedNavCss, /edmund-student-access-progress/);
});

const outage = { error: { code: "PGRST002", message: "Could not query the database for the schema cache. Retrying." } };
const success = { data: [{ name: "Example", session_token: "fixture" }] };
function fixture(replies, restore = false) {
  let onDelay, onRemember;
  const delayed = new Promise(resolve => { onDelay = resolve; });
  const remembered = new Promise(resolve => { onRemember = resolve; });
  const elements = new Map(), requests = [], saved = [], delays = [];
  const get = selector => {
    if (!elements.has(selector)) elements.set(selector, {
      dataset: {}, handlers: {}, querySelector: get, hasAttribute: () => false,
      addEventListener(type, fn) { this.handlers[type] = fn; },
      close() { this.open = false; this.handlers.close(); },
      showModal() { this.open = true; }, reset() {}, focus() {}
    });
    return elements.get(selector);
  };
  const dialog = get("[data-homepage-login-dialog]");
  const form = get("[data-homepage-login-form]");
  form.elements = {username: {value: "Example", focus() {}}, password: {value: "test"}};
  const client = {
    auth: {
      getSession: async () => ({data: {session: restore ? {user:{id:"fixture"}} : null}}),
      signInAnonymously: async () => ({data:{session:{user:{id:"fixture"}}}})
    },
    rpc(name) {
      requests.push(name);
      return { abortSignal: async () => replies.shift() || outage };
    }
  };
  vm.runInNewContext(loginScript, {
    document: {querySelector:get}, AbortController, clearTimeout, setInterval() {}, console,
    setTimeout(fn, delay) {
      if (!(delay >= 1000)) return;
      delays.push(delay);
      onDelay();
      return setTimeout(fn, 2);
    },
    window: {
      addEventListener() {}, EDMUND_SUPABASE:{url:"test",anonKey:"test"},
      supabase:{createClient:()=>client},
      EdmundSystemNav:{rememberStudentSession(s) { saved.push(s); onRemember(); return true; }}
    }
  });
  if (!restore) get("[data-homepage-student-login]").handlers.click();
  return { delayed, remembered, dialog, requests, saved, delays, form,
    status: get("[data-homepage-login-status]"), button:get("[data-homepage-login-submit]"),
    submit: () => form.handlers.submit({preventDefault(){}}) };
}

test("temporary cache failure recovers once with one outstanding submit", async () => {
  const f = fixture([outage, success]);
  await Promise.all([f.submit(), f.submit()]);
  assert.deepEqual(f.requests, ["homepage_student_login","homepage_student_login"]);
  assert.equal(f.saved.length, 1);
  assert.equal(f.dialog.open, false);
});

test("persistent outage backs off and leaves the form available without leaking database errors", async () => {
  const f = fixture([]);
  await f.submit();
  assert.equal(f.requests.length, 4);
  assert.ok(f.delays[0] < f.delays[1] && f.delays[1] < f.delays[2]);
  assert.equal(f.saved.length, 0);
  assert.equal(f.button.disabled, false);
  assert.equal(f.dialog.open, true);
  assert.match(f.status.textContent, /稍後/);
  assert.doesNotMatch(f.status.textContent, /schema|PGRST|密碼不正確/i);
});

test("wrong password and ambiguous transport failures are never replayed", async () => {
  for (const result of [{data:[]}, {error:{message:"Failed to fetch"}}, {error:{code:"57014"}}]) {
    const f = fixture([result, success]);
    await f.submit();
    assert.equal(f.requests.length, 1);
    assert.equal(f.saved.length, 0);
    assert.match(f.status.textContent, result.error ? /稍後/ : /密碼不正確/);
  }
});

test("closing or editing during backoff prevents another login", async () => {
  for (const close of [true,false]) {
    const f = fixture([outage, success]);
    const pending = f.submit();
    await f.delayed;
    assert.match(f.status.textContent,/自動重試/);
    if (close) f.dialog.close(); else f.form.handlers.input();
    await pending;
    assert.equal(f.requests.length, 1);
    assert.equal(f.saved.length, 0);
  }
});

test("device restore can also recover after a cold schema cache", async () => {
  const f = fixture([outage, success], true);
  await f.remembered;
  assert.deepEqual(f.requests, ["homepage_student_resume","homepage_student_resume"]);
  assert.equal(f.saved.length, 1);
});
