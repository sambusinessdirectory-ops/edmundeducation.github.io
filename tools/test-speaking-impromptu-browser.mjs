import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || "playwright");
const base = process.env.IMPROMPTU_TEST_URL || "http://127.0.0.1:8648";
const output = process.env.IMPROMPTU_QA_DIR || "/private/tmp/impromptu-speaking-qa";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 950 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === base) return route.continue();
    if (url.hostname.includes("edmund-speaking-system")) {
      return route.fulfill({
        json: url.pathname.endsWith("/student/me")
          ? { student: { id: "impromptu-test", name: "Test Student" }, access: {} }
          : url.pathname.endsWith("/bookmarks") ? { bookmarks: [] } : {}
      });
    }
    return route.abort();
  });
  await page.addInitScript(() => {
    sessionStorage.setItem("edmundSpeakingSessionV1", JSON.stringify({
      id: "impromptu-test", name: "Test Student", role: "student", token: "test-token"
    }));
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    localStorage.setItem(`edmund-night-return-v1:seen:student:impromptu-test:${today}`, "1");
    window.supabase = { createClient: () => ({
      auth: { getSession: async () => ({ data: { session: { user: { id: "auth-test" } } } }) },
      rpc: async () => ({ data: [] })
    }) };
  });

  await page.goto(`${base}/speaking-system.html`, { waitUntil: "domcontentloaded" });
  await page.locator('[data-exam="impromptu"]').click();
  await page.locator('[data-impromptu-agency="hkpf"]').click();
  await page.locator('[data-impromptu-category="single"]').click();
  const list = page.locator("[data-impromptu-question-list]");
  await list.waitFor();
  assert.equal(await page.locator(".impromptu-question-card").count(), 344);

  const loyalty = page.locator('[data-impromptu-question="single-001"]');
  assert.equal(await loyalty.locator(".impromptu-script-copy").isVisible(), false);
  await loyalty.locator("summary").click();
  assert.match(await loyalty.locator(".impromptu-script-copy").innerText(), /^Good morning, everyone\./);
  assert.equal(await loyalty.locator("audio").count(), 1);
  assert.match(await loyalty.locator("audio").getAttribute("src"), /impromptu-hkpf\/v1\/.+\.mp3$/);

  const search = page.locator("[data-impromptu-search]");
  await search.fill("Blockchain");
  const blockchain = page.locator('[data-impromptu-question="single-197"]');
  await blockchain.locator("summary").click();
  assert.equal(await blockchain.locator(".impromptu-script-blank").count(), 1);
  assert.equal(await blockchain.locator("audio").count(), 0);

  await search.fill("Loyalty");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-impromptu-question="single-001"] summary').click();
  const audioBox = await page.locator(".impromptu-script-audio").boundingBox();
  assert.ok(audioBox && audioBox.x >= 0 && audioBox.x + audioBox.width <= 390);
  await page.screenshot({ path: `${output}/single-word-script-mobile.png`, fullPage: true });
  assert.deepEqual(errors, []);
  console.log("HKPF Impromptu browser: navigation, 344-question list, Sheet1 script reveal, Kokoro player, blank fallback and mobile layout passed.");
} finally {
  await browser.close();
}
