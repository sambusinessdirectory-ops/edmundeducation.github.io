import assert from "node:assert/strict";

let chromium;
try {
  ({ chromium } = await import(process.env.PROFESSIONAL_QA_PLAYWRIGHT || "playwright"));
} catch {
  ({ chromium } = await import("/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs"));
}

const base = process.env.SPELLING_QA_BASE || "http://127.0.0.1:8765";
const browser = await chromium.launch({ headless: true, executablePath: process.env.PROFESSIONAL_QA_BROWSER || undefined });
const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

const supabaseShim = `window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:null},error:null}),signInAnonymously:async()=>({data:{session:{user:{id:'qa'}}},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})},rpc:()=>Promise.resolve({data:[],error:null})})};`;
await context.route("**/*", async (route) => {
  const url = new URL(route.request().url());
  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("supabase")) {
    return route.fulfill({ contentType: "application/javascript", body: supabaseShim });
  }
  if (url.origin !== base) return route.abort();
  if (url.pathname === "/spelling-practice.js") {
    const response = await route.fetch();
    const source = await response.text();
    return route.fulfill({ response, body: `${source}\nwindow.__jaydenDecemberSpellingQa={activateUser:(user)=>{document.querySelector('[data-learning-portal-root] [data-view="login"]')?.setAttribute('hidden','');document.querySelector('[data-learning-portal-root] [data-view="dashboard"]')?.removeAttribute('hidden');activate(user);},state:()=>structuredClone(appState),capitalHint:()=>{const entry=VOCABULARY.find(row=>row.word==='Raphael');appState.phase='practice';appState.selectedIds=[entry.id];appState.currentId=entry.id;appState.queue=[entry.id];appState.mask=[1,2,3,4,5,6];appState.draftLetters={};appState.feedback='';appState.awaitingNext=false;render();}};` });
  }
  return route.continue();
});

try {
  await page.goto(`${base}/spelling-system.html`);
  await page.waitForFunction(() => window.__jaydenDecemberSpellingQa);
  await page.evaluate(() => __jaydenDecemberSpellingQa.activateUser({ id: "other-student", name: "Other Student" }));
  assert.equal(await page.locator("[data-library-id]").count(), 4, "Other accounts must not see 學生特製.");
  assert.equal(await page.locator('[data-library-id="student-custom"]').count(), 0);

  await page.evaluate(() => __jaydenDecemberSpellingQa.activateUser({ id: "jayden-student", name: "  JAYDEN  " }));
  assert.equal(await page.locator("[data-library-id]").count(), 5);
  const custom = page.locator('[data-library-id="student-custom"]');
  await custom.click();
  assert.match(await custom.innerText(), /05[\s\S]*學生特製[\s\S]*Student Custom/);
  const december = page.locator('[data-deck-id="jayden-december-spelling-2026"]');
  await december.waitFor();
  assert.match(await december.innerText(), /December Spelling[\s\S]*114 項/);
  await december.click();
  assert.equal((await page.evaluate(() => __jaydenDecemberSpellingQa.state())).selectedIds.length, 114);
  assert.equal(await page.locator("[data-word-row]").count(), 114);
  await page.evaluate(() => __jaydenDecemberSpellingQa.capitalHint());
  const capitalHint = page.locator('.spelling-slot:not(.spelling-slot--blank)').first();
  assert.equal(await capitalHint.textContent(), 'R', 'Raphael hint must display an uppercase R');
  assert.equal(await capitalHint.evaluate((slot) => getComputedStyle(slot).textTransform), 'none');
  assert.equal(await page.locator('.spelling-slot--blank input').first().evaluate((input) => getComputedStyle(input).textTransform), 'none');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, "Mobile layout must not overflow.");
  if (process.env.SPELLING_QA_SCREENSHOT) await page.screenshot({ path: process.env.SPELLING_QA_SCREENSHOT, fullPage: true });

  await page.evaluate(() => __jaydenDecemberSpellingQa.activateUser({ id: "second-student", name: "Someone Else" }));
  assert.equal(await page.locator('[data-library-id="student-custom"]').count(), 0, "Switching accounts must remove the private library immediately.");
  assert.equal((await page.evaluate(() => __jaydenDecemberSpellingQa.state())).libraryId, "core");
  assert.deepEqual(errors, []);
  console.log("PASS: Jayden-only fifth library, direct December Spelling deck, 114 selected terms, account switch and mobile layout.");
} finally {
  await browser.close();
}
