const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const assert = require("node:assert/strict");
const { chromium } = require(process.env.HOME + "/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const root = path.resolve(__dirname, "..");
const types = { ".mjs": "text/javascript", ".css": "text/css", ".webp": "image/webp" };
const server = http.createServer((request, response) => {
  const file = path.resolve(root, "." + decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (!file.startsWith(root + path.sep)) return response.writeHead(403).end();
  fs.readFile(file, (error, body) => {
    if (error) return response.writeHead(404).end();
    response.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
    response.end(body);
  });
});

let browser;
(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1180, height: 820 } });
  await page.goto(origin + "/sentence-trophy-milestones.mjs");
  await page.setContent(`<link rel="stylesheet" href="${origin}/sentence-trophy-milestones.css"><main><button id="exercise">Exercise remains usable</button></main>`);
  await page.evaluate(async moduleUrl => {
    const module = await import(moduleUrl);
    window.milestones = module;
    window.lessonFixture = { id: "ss-test", questions: Array.from({ length: 50 }, (_, index) => ({ id: String(index + 1) })) };
  }, origin + "/sentence-trophy-milestones.mjs");

  await page.evaluate(() => milestones.syncSentenceTrophyMilestones({ owner: "jump-user", lesson: lessonFixture, correctCount: 50 }));
  const card = page.locator("[data-trophy-milestone=bronze] .sentence-milestone-card");
  await card.waitFor();
  assert.equal(await page.locator("[data-trophy-milestone]").count(), 1, "Only one tier is presented at a time");
  assert.equal(await page.locator("[data-trophy-milestone=bronze]").evaluate(node => getComputedStyle(node).pointerEvents), "none", "The milestone backdrop is non-blocking");
  assert.equal(await card.evaluate(node => getComputedStyle(node).pointerEvents), "auto", "The card itself supports click-to-dismiss");
  assert.match(await card.innerText(), /50% MILESTONE.*銅獎盃已解鎖/s);
  assert.equal(await card.locator("img").getAttribute("src"), "assets/sentence-structure/rewards/golden-eddie-v1.webp");
  await card.click();

  const polishDialogue = page.locator("[data-trophy-dialogue=bronze-polish]");
  await polishDialogue.waitFor();
  assert.match(await polishDialogue.innerText(), /等我把它擦得亮晶晶～/);
  await polishDialogue.locator("button").click();
  const trophyDialogue = page.locator("[data-trophy-dialogue=bronze-trophy]");
  await trophyDialogue.waitFor();
  assert.match(await trophyDialogue.innerText(), /銅獎盃！/);
  await trophyDialogue.locator("button").click();

  const silverCard = page.locator("[data-trophy-milestone=silver] .sentence-milestone-card");
  await silverCard.waitFor();
  assert.match(await silverCard.innerText(), /80% MILESTONE.*銀獎盃已解鎖/s);
  await silverCard.click();
  for (const kind of ["polish", "trophy"]) {
    const frame = page.locator(`[data-trophy-dialogue=silver-${kind}]`);
    await frame.waitFor();
    await frame.locator("img").evaluate(image => image.decode());
    await frame.locator("button").click();
  }

  const goldCard = page.locator("[data-trophy-milestone=gold] .sentence-milestone-card");
  await goldCard.waitFor();
  assert.match(await goldCard.innerText(), /100% MILESTONE.*金獎盃已解鎖/s);
  await goldCard.click();
  for (const kind of ["polish", "trophy"]) {
    const frame = page.locator(`[data-trophy-dialogue=gold-${kind}]`);
    await frame.waitFor();
    await frame.locator("img").evaluate(image => image.decode());
    await frame.locator("button").click();
  }
  await page.waitForFunction(() => !document.querySelector("[data-trophy-dialogue],[data-trophy-milestone]"));

  await page.evaluate(() => milestones.syncSentenceTrophyMilestones({ owner: "jump-user", lesson: lessonFixture, correctCount: 50 }));
  await page.waitForTimeout(250);
  assert.equal(await page.locator("[data-trophy-milestone]").count(), 0, "Rapid renders and completed presentations do not duplicate rewards");

  const stored = await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes("jump-user") && key.includes("ss-test")).map(key => JSON.parse(localStorage.getItem(key))));
  assert.equal(stored.length, 3);
  assert.ok(stored.every(record => record.unlockedAt && record.presentedAt));

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => milestones.syncSentenceTrophyMilestones({ owner: "reduced-user", lesson: lessonFixture, correctCount: 25 }));
  const reducedCard = page.locator("[data-trophy-milestone=bronze] .sentence-milestone-card");
  await reducedCard.waitFor();
  assert.equal(await reducedCard.evaluate(node => getComputedStyle(node).animationName), "none");
  assert.equal(await reducedCard.locator(".sentence-milestone-card__sheen").evaluate(node => getComputedStyle(node).display), "none");
  await reducedCard.click();
  await page.locator("[data-trophy-dialogue=bronze-polish] button").click();
  await page.locator("[data-trophy-dialogue=bronze-trophy] button").click();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => milestones.syncSentenceTrophyMilestones({ owner: "phone-user", lesson: lessonFixture, correctCount: 25 }));
  await page.locator("[data-trophy-milestone=bronze] .sentence-milestone-card").waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "The milestone presentation must not overflow a phone viewport");
  console.log("Sentence trophy milestone animation, tier ordering, dialogue frames, persistence, reduced motion and phone layout passed.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  await browser?.close();
  server.closeAllConnections();
  server.close();
});
