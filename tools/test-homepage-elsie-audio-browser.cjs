const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.HOME + '/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const root = path.resolve(__dirname, '..');
const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(`<html data-homepage-loading-variant="${url.searchParams.get('variant') || 'elsie'}"><head><link rel="stylesheet" href="/homepage-loading.css"></head><body class="is-homepage-loading"><div class="homepage-loader" data-homepage-loader aria-busy="true"><div class="homepage-loader__art"><div class="homepage-loader__scene" data-homepage-loading-scene></div></div></div><script src="/homepage-loading.js"></script></body></html>`);
    return;
  }
  const file = path.join(root, url.pathname);
  const send = () => {
    fs.readFile(file, (error, data) => {
      if (error) { response.writeHead(404).end(); return; }
      response.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : file.endsWith('.mp3') ? 'audio/mpeg' : 'image/svg+xml');
      response.end(data);
    });
  };
  send();
});
let browser;
async function setup(policy, { muted = false, delayAudio = 0, badAudio = false, variant = 'elsie', viewport } = {}) {
  browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=' + policy] });
  const page = await browser.newPage({ viewport: viewport || { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(muted => {
    if (muted) localStorage.setItem('edmund-answer-sounds-v1', 'off');
    window.audioLog = [];
    const original = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function() {
      window.elsieAudio = this;
      this.addEventListener('playing', () => audioLog.push({ kind: 'playing', at: performance.now(), hidden: !document.querySelector('[data-homepage-loader]') || document.querySelector('[data-homepage-loader]').classList.contains('is-hidden') }), { once: true });
      this.addEventListener('ended', () => audioLog.push({ kind: 'ended', at: performance.now() }), { once: true });
      return original.call(this).catch(error => { audioLog.push({ kind: error.name, at: performance.now() }); throw error; });
    };
  }, muted);
  if (delayAudio || badAudio) await page.route('**/ui-sounds/elsie-loading.mp3', async route => {
    if (delayAudio) await new Promise(resolve => setTimeout(resolve, delayAudio));
    if (badAudio) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ contentType: 'audio/mpeg', body: fs.readFileSync(path.join(root, 'ui-sounds/elsie-loading.mp3')) });
  });
  await page.goto(origin + '/?variant=' + variant, { waitUntil: 'domcontentloaded' });
  return { page, errors };
}
let origin;
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = 'http://127.0.0.1:' + server.address().port;
  {
    const { page, errors } = await setup('document-user-activation-required');
    await page.waitForFunction(() => audioLog.some(event => event.kind === 'NotAllowedError'));
    assert.equal(await page.locator('button').count(), 0, 'Never create playback controls');
    assert.ok(await page.locator('[data-homepage-loading-scene]').evaluate(node => node.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')), 'Animation autoplays even when audio is blocked');
    await page.locator('[data-homepage-loader]').waitFor({ state: 'detached' });
    assert.ok(await page.evaluate(() => !audioLog.some(event => event.kind === 'playing')));
    await page.mouse.click(10, 10);
    await page.waitForTimeout(100);
    assert.ok(await page.evaluate(() => !audioLog.some(event => event.kind === 'playing')), 'No late audio after animation ends');
    assert.deepEqual(errors, []);
    console.log('PASS: blocked audio never freezes animation, creates buttons, or plays late');
    await browser.close();
  }
  {
    const { page, errors } = await setup('no-user-gesture-required');
    await page.waitForFunction(() => window.elsieAudio?.currentTime > .05 && !elsieAudio.paused);
    assert.ok(await page.evaluate(() => !elsieAudio.muted && elsieAudio.volume > 0));
    assert.ok(await page.locator('[data-homepage-loading-scene]').evaluate(node => node.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')));
    assert.equal(await page.locator('button').count(), 0);
    await page.locator('[data-homepage-loader]').waitFor({ state: 'detached' });
    const log = await page.evaluate(() => audioLog);
    assert.ok(log.some(event => event.kind === 'ended'), 'Complete sound plays automatically');
    assert.ok(log.filter(event => event.kind === 'playing').every(event => !event.hidden));
    assert.deepEqual(errors, []);
    console.log('PASS: actual unmuted audio and animation play automatically, without clicks');
    await browser.close();
  }
  {
    const { page, errors } = await setup('document-user-activation-required');
    await page.waitForFunction(() => audioLog.some(event => event.kind === 'NotAllowedError'));
    await page.mouse.click(180, 300);
    await page.waitForFunction(() => window.elsieAudio?.currentTime > .05 && !elsieAudio.paused);
    assert.equal(await page.locator('button').count(), 0);
    await page.locator('[data-homepage-loader]').waitFor({ state: 'detached' });
    assert.ok(await page.evaluate(() => audioLog.some(event => event.kind === 'ended')));
    assert.deepEqual(errors, []);
    console.log('PASS: normal interaction can unlock sound during the animation without playback controls');
    await browser.close();
  }
  {
    const { page, errors } = await setup('no-user-gesture-required', { delayAudio: 2200 });
    await page.waitForTimeout(1600);
    assert.equal(await page.locator('[data-homepage-loader]').count(), 1);
    assert.ok(await page.locator('[data-homepage-loading-scene]').evaluate(node => node.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')), 'Slow media never pauses animation');
    await page.waitForFunction(() => window.elsieAudio?.currentTime > .05 && !elsieAudio.paused);
    assert.equal(await page.locator('button').count(), 0);
    await page.locator('[data-homepage-loader]').waitFor({ state: 'detached' });
    assert.ok(await page.evaluate(() => audioLog.some(event => event.kind === 'ended')));
    assert.deepEqual(errors, []);
    console.log('PASS: slow audio loads and plays automatically while animation remains running');
    await browser.close();
  }
  for (const options of [{ muted: true }, { badAudio: true }, { variant: 'eddy' }]) {
    const { page, errors } = await setup('no-user-gesture-required', options);
    await page.locator('[data-homepage-loader]').waitFor({ state: 'detached' });
    assert.equal(await page.locator('button').count(), 0);
    assert.ok(await page.evaluate(() => !audioLog.some(event => event.kind === 'playing')));
    assert.deepEqual(errors, []);
    await browser.close();
  }
  console.log('PASS: mute preference, unavailable audio and other loaders continue automatically');
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
  await browser?.close();
  server.closeAllConnections();
  server.close();
});
