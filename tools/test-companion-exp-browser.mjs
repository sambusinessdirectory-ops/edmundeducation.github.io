import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || '/Users/sammak/Documents/Codex/2026-11-16/you-are-implementing-a-2012-dse/work/edmundeducation-site/node_modules/playwright');
const base = process.env.EXP_TEST_URL || 'http://localhost:8876';
const id = '11111111-1111-4111-8111-111111111111';
const token = '22222222-2222-4222-8222-222222222222';
const user = { id, aud: 'authenticated', role: 'authenticated', is_anonymous: true, app_metadata: {}, user_metadata: {} };
const jwt = [Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url'), Buffer.from(JSON.stringify({ ...user, sub: id, exp: Math.floor(Date.now()/1000)+3600 })).toString('base64url'), 'fixture'].join('.');
let selected = 7;
const profile = () => ({ id, name: 'EXP Browser Fixture', level: 7, totalXp: 6250, levelXp: 250, xpPerLevel: 1000, highestLevel: 7, selectedTitle: selected, title: selected === 3 ? '初試蹄聲' : '勤學旅人', revision: 1 });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (url.includes('/auth/v1/signup') || url.includes('/auth/v1/token')) return route.fulfill({ json: { access_token: jwt, refresh_token: 'fixture', expires_in: 3600, token_type: 'bearer', user } });
    if (url.includes('/auth/v1/user')) return route.fulfill({ json: user });
    if (url.includes('/rest/v1/rpc/')) {
      const name = url.split('/').at(-1), args = route.request().postDataJSON();
      if (name === 'flashcard_student_login') return route.fulfill({ json: [{ id, name: 'EXP Browser Fixture', session_token: token, access: {} }] });
      if (name === 'companion_exp_student') { if (args.p_title) { assert.ok(args.p_title <= 7); selected = args.p_title; } return route.fulfill({ json: profile() }); }
      return route.fulfill({ json: [] });
    }
    if (url.startsWith(base) || url.startsWith('https://cdn.jsdelivr.net/')) return route.continue();
    return route.abort();
  });
  await page.goto(`${base}/companion-exp-system.html`, { waitUntil: 'domcontentloaded' });
  await page.locator('[name=username]').fill('Fixture');
  await page.locator('[name=password]').fill('fixture-only');
  await page.locator('#exp-login-form button').click();
  await page.locator('#exp-student').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#exp-progress-text').textContent(), '250 / 1,000 XP');
  await page.locator('#exp-title').click();
  assert.equal(await page.locator('.companion-title-list button').count(), 100);
  assert.equal(await page.locator('.companion-title-list button:enabled').count(), 4);
  assert.equal(await page.locator('.companion-title-list button:disabled').count(), 96);
  await page.getByRole('button', { name: '初試蹄聲 · LV. 3', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('#exp-title').textContent.includes('初試蹄聲'));
  await page.reload();
  await page.locator('#exp-student').waitFor({ state: 'visible' });
  assert.match(await page.locator('#exp-title').textContent(), /初試蹄聲/);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`);
    await page.screenshot({ path: `/private/tmp/companion-exp-student-${width}.png`, fullPage: true });
  }
  await page.locator('#exp-logout').click();
  await page.locator('#exp-login').waitFor({ state: 'visible' });
  selected = 7;
  const scheduleSource = await (await page.request.get(`${base}/schedule-system.js`)).text();
  const renderer = scheduleSource.slice(scheduleSource.indexOf('function renderCharacterLevelView()'), scheduleSource.indexOf('function renderMetrics()'));
  await page.goto(`${base}/schedule-system.html`, { waitUntil: 'networkidle' });
  await page.evaluate(async ({ renderer, data }) => {
    const { mountHomeworkExp } = await import('/companion-exp-connector.mjs?v=20261212-1');
    const { titleForLevel, EXP_TITLES } = await import('/companion-exp-titles.mjs');
    let companionExpView;
    const state = { currentUser: { role: 'student', id: data.id, name: data.name, studentToken: 'fixture' }, weekPayload: { metrics: { weekCompleted: 0, totalCompleted: 5 } }, learningDaySummary: { streak: 0, total: 50 } };
    const activeStudent = () => state.currentUser;
    const canShowCharacterLevel = () => true;
    const setCharacterLevelMode = () => {};
    const readCharacterLevelMode = () => '3d';
    const characterLevelRank = level => titleForLevel(level).name;
    const callRpc = async (_name, args) => { if (args.p_title) { data.selectedTitle = args.p_title; data.title = titleForLevel(args.p_title).name; } return { ...data }; };
    document.querySelector('[data-view="calendar"]').hidden = false;
    eval(`${renderer};renderCharacterLevelView();`);
  }, { renderer, data: profile() });
  await page.waitForFunction(() => document.querySelector('[data-character-level-xp-current]').textContent === '250');
  assert.equal(await page.locator('[data-character-level-xp-next]').textContent(), '1000');
  assert.equal(await page.locator('[data-character-level-progress]').getAttribute('aria-valuemax'), '1000');
  await page.locator('[data-character-level-rank]').click();
  assert.equal(await page.locator('.companion-title-list button:enabled').count(), 4);
  await page.getByRole('button', { name: '初試蹄聲 · LV. 3', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[data-character-level-rank]').textContent === '初試蹄聲');
  console.log('EXP browser: 250/1000 XP, 100 titles, locked thresholds, title save/reload, shared student session, mobile layout and logout passed.');
  console.log('Homework renderer: central snapshot, scaled progress and earned-title selection passed.');
  await page.goto(`${base}/index.html`, { waitUntil: 'domcontentloaded' });
  assert.equal(await page.locator('.category.companion-exp-card').first().getAttribute('href'), 'companion-exp-system.html');
  assert.equal(await page.locator('.category.companion-exp-card').first().evaluate(el => getComputedStyle(el, '::before').content), '"94"');
  assert.equal(await page.locator('.system-card-deck .companion-exp-card').getAttribute('data-card-number'), '94');
  console.log('Homepage: regular card and deck card both show number 94 and link to EXP.');
} finally { await browser.close(); }
