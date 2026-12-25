import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

const { chromium, webkit } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const base = process.env.STUDY_TEST_URL || 'http://127.0.0.1:8873';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const speech = await readFile(new URL('../assets/speaking-system/audio/edmund-neural/v1/61/ielts-part-2-book-3-exercise-01-61bfc7e72f4d6af363eff7c3.mp3', import.meta.url));
const browser = await (process.env.WEBKIT ? webkit : chromium).launch({ headless: true });
try {
  const page = await browser.newPage({ serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(10000);
  let blocked = false;
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === base) return route.continue();
    if (url.pathname === '/v1/listening/catalog') {
      const dseTracks = [1,2].map(task => ({ year: 2025, section: 'part-a', task, url: 'https://edmund-neural-audio.edmundeducation.workers.dev/' + task + '.mp3' }));
      return route.fulfill({ json: { tracks: dseTracks.map(({task,url}) => ({practice:1,part:task,url})), dseTracks }, headers: { 'Access-Control-Allow-Origin': '*' } });
    }
    if (url.host === 'edmund-neural-audio.edmundeducation.workers.dev') {
      return route.fulfill({ body: speech, contentType: 'audio/mpeg',
        headers: { 'Access-Control-Allow-Origin': blocked ? 'https://other.example' : '*' } });
    }
    return route.abort();
  });
  await page.addInitScript(() => {
    sessionStorage.setItem('edmund-listening-session-v1', JSON.stringify({ id:'boost-test', name:'Test', token:'test-token', role:'student' }));
    window.supabase = { createClient: () => ({
      auth: { getSession: async () => ({ data: { session: { user: { id:'auth-test' } } } }) },
      rpc: async name => ({ data: name === 'flashcard_student_session_profile' ? [{ id:'boost-test', name:'Test', session_token:'test-token' }] : [] })
    }) };
    // Monitor the real, unmodified audio graph after compression.
    const makeCompressor = AudioContext.prototype.createDynamicsCompressor;
    AudioContext.prototype.createDynamicsCompressor = function () {
      const node = makeCompressor.call(this);
      window.level = this.createAnalyser();
      node.connect(window.level);
      return node;
    };
    const makeGain = AudioContext.prototype.createGain;
    AudioContext.prototype.createGain = function () {
      return window.testGain = makeGain.call(this);
    };
  });
  const open = async () => {
    await page.goto(base + '/listening-system.html?section=dse&year=2025&task=1', { waitUntil:'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('audio[data-dse-audio-task]')?.readyState > 0);
  };
  await open();
  const bars = page.locator('[data-listening-boost]:visible input');
  assert.equal(await bars.count(), 2);
  assert.equal(await bars.first().inputValue(), '100');
  await page.locator('[data-floating-toggle]').click();
  await bars.first().press('End');
  await page.waitForFunction(() => window.testGain?.gain.value > 2.99);
  assert.equal(await bars.last().inputValue(), '300');
  await page.waitForFunction(() => {
    const samples = new Float32Array(window.level.fftSize);
    window.level.getFloatTimeDomainData(samples);
    return samples.some(x => Math.abs(x) > 0.001);
  });
  await bars.last().press('ArrowLeft');
  assert.equal(await bars.first().inputValue(), '290');
  await page.locator('[data-dse-task-tab="2"]').evaluate(tab => tab.scrollIntoView({ block:"center", behavior:"instant" }));
  await page.locator('[data-dse-task-tab="2"]').click();
  await page.waitForFunction(() => Math.abs(window.testGain.gain.value - 2.9) < 0.01);
  await page.locator('[data-floating-audio] [data-listening-boost] button').click();
  await page.waitForFunction(() => window.testGain.gain.value < 1.01);
  await page.locator('[data-dse-speed]').selectOption('1.25');
  assert.equal(await page.locator('audio[data-dse-audio-task]').evaluate(a => a.playbackRate), 1.25);
  for (const width of [1360,375,320]) {
    await page.setViewportSize({ width, height:840 });
    assert.ok(await bars.evaluateAll(nodes => nodes.every(input =>
      input.offsetWidth >= 80 && input.parentElement.parentElement.scrollWidth <= input.parentElement.parentElement.clientWidth)));
  }
  await page.locator('[data-back-dse-years]').click();
  assert.equal(await page.locator('[data-listening-boost]:visible').count(), 0);
  await page.goto(base + '/listening-system.html?section=ielts&practice=1&part=1', { waitUntil:'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('audio[data-audio-part]')?.readyState > 0);
  const part = page.locator('[data-track-part="1"] [data-listening-boost] input');
  assert.equal(await part.inputValue(), '100');
  await part.press('End');
  assert.equal(await page.locator('[data-floating-audio] [data-listening-boost] input').inputValue(), '300');
  await page.locator('[data-replay-row]').first().evaluate(b => b.click());
  const row = page.locator('[data-row-player] [data-listening-boost] input');
  await row.waitFor();
  assert.equal(await row.inputValue(), '300');
  await row.press('Home');
  assert.equal(await part.inputValue(), '100');
  assert.equal(await page.locator('[data-recording-preview]').getAttribute('crossorigin'), null);
  await page.locator('[data-row-close]').evaluate(button => button.click());
  await page.locator('.isc-launch').evaluate(button => button.click());
  const curated = page.locator('.isc-player [data-listening-boost] input');
  await curated.waitFor();
  await curated.press('End');
  assert.equal(await part.inputValue(), '300');
  await page.locator('.isc-exit').click();
  blocked = true;
  await open();
  assert.equal(await page.locator('[data-listening-boost]:visible').count(), 0);
  assert.equal(await page.locator('audio[data-dse-audio-task]').getAttribute('crossorigin'), null);
  assert.deepEqual(errors, []);
  console.log('DSE gain, speech, controls, responsive layout and native fallback passed.');
} finally {
  await browser.close();
}
