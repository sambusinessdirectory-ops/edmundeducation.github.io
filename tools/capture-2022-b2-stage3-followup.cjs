const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || process.env.HOME + '/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'docs/paper3/screenshots/2022-b2-stage3-followup');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' };
const bundle = '<link rel="stylesheet" href="/paper3/2022-b2/super-curation.css?v=stage4"><script defer src="/paper3/2022-b2/curation-data.js?v=stage4"></script><script defer src="/paper3/2022-b2/sentence-analysis-data.js?v=stage4"></script><script defer src="/paper3/2022-b2/stage4-data.js?v=stage4"></script><script defer src="/paper3/2022-b2/super-curation-v4.js?v=stage4"></script>';
fs.mkdirSync(output, { recursive: true });

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://local');
  const requestPath = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
  const file = path.resolve(root, '.' + decodeURIComponent(requestPath));
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return res.writeHead(404).end();
    let body = data;
    if (requestPath === '/paper3/2022-b2/index.html') body = Buffer.from(data.toString().replace('</head>', bundle + '</head>'));
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Content-Length': body.length });
    res.end(body);
  });
});

async function shot(page, file) {
  await page.waitForTimeout(80);
  await page.screenshot({ path: path.join(output, file), fullPage: false });
}

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1800, height: 1100 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await page.route('https://**/*', (route) => route.abort());
    await page.goto('http://127.0.0.1:' + server.address().port + '/paper3/2022-b2/?curation=1', { waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    await page.locator('[data-chapter="podcast"]').click();
    await page.waitForFunction(() => {
      const sheet = document.querySelector('#page-3 .conference-notes');
      const stage = document.querySelector('#curation-stage');
      if (!sheet || !stage) return false;
      const top = sheet.getBoundingClientRect().top;
      const bottom = stage.getBoundingClientRect().bottom;
      return top >= bottom - 2 && top <= bottom + 42;
    });
    await page.evaluate(() => {
      const audio = document.querySelector('#curation-2022-audio');
      Object.defineProperty(audio, 'paused', { configurable: true, get: () => true });
      Object.defineProperty(audio, 'currentTime', { configurable: true, writable: true, value: 0 });
      Object.defineProperty(audio, 'duration', { configurable: true, get: () => 445.37 });
    });
    await shot(page, '01-stage3-first-step.png');

    await page.locator('.curation-player-pins-toggle').click();
    await shot(page, '02-floating-audio-controls.png');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const step = api.steps.podcast.find((item) => item.cue?.id === 'awards');
      api.state().positions.podcast = step.index;
      document.querySelector('#curation-2022-audio').currentTime = step.cue.from + 0.1;
      api.render(false, true);
    });
    await shot(page, '03-active-cue-before-playback.png');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const audio = document.querySelector('#curation-2022-audio');
      const cue = EDMUND_2022_B2_CURATION.podcast.cues.find((item) => item.id === 'awards');
      audio.currentTime = cue.at + 0.02;
      audio.dispatchEvent(new Event('seeked'));
      const step = api.steps.podcast.find((item) => item.cue?.id === 'awards');
      api.state().positions.podcast = step.index;
      api.render(false, true);
    });
    await shot(page, '04-answer-boundary-paused.png');

    await page.locator('[data-note="3-1"]').scrollIntoViewIfNeeded();
    await shot(page, '05-generated-note.png');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const step = api.steps.podcast.find((item) => item.transcript);
      api.state().positions.podcast = step.index;
      api.render();
    });
    await shot(page, '06-transcript-review.png');

    await page.locator('.curation-transcript-translate').click();
    await shot(page, '07-chinese-transcript.png');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const audio = document.querySelector('#curation-2022-audio');
      audio.currentTime = 443.52;
      audio.dispatchEvent(new Event('seeked'));
      api.state().positions.podcast = api.steps.podcast.length - 1;
      api.render();
    });
    await shot(page, '08-final-stage3-step.png');

    await page.locator('#curation-spotlight').uncheck();
    await shot(page, '09-non-spotlight.png');
    console.log('PASS captured 9 Stage 3 screenshots in ' + output);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => {
  console.error(error);
  server.close();
  process.exitCode = 1;
});
