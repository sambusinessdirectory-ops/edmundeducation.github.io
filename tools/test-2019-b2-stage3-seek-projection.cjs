const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const runtime = '/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const { chromium } = require(runtime);
const root = path.resolve(__dirname, '..');
const mime = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.webp': 'image/webp',
};

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://local').pathname);
  const file = path.resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`);
  if (!file.startsWith(`${root}/`)) return response.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    response.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto(`http://127.0.0.1:${server.address().port}/paper3/2019-b2/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tab="listen"]', { timeout: 60000 }).catch(error => {
      throw new Error(`${error.message}\n${errors.join('\n')}`);
    });
    await page.locator('[data-tab="listen"]').click();
    assert.equal(await page.locator('.gm-floating-cue').count(), 107);
    assert.equal(await page.locator('.gm-floating-translation').count(), 107);
    assert.equal(await page.locator('.gm-floating-translation:visible').count(), 0);
    await page.locator('[data-toggle-translation]').click();
    assert.equal(await page.locator('.gm-floating-translation:visible').count(), 107);
    assert.match(await page.locator('[data-floating-cue="0"] .gm-floating-translation').innerText(), /資料檔第 2 頁/);

    await page.locator('[data-curation-note="poster"]').fill('My own note');
    const times = await page.evaluate(() => ({
      start: Math.ceil(window.EDMUND_2019_B2_LISTENING.cues[9].start * 10) / 10,
      poster: Math.ceil(window.EDMUND_2019_B2_LISTENING.cues[28].end * 10) / 10,
      filmBudget: Math.ceil(window.EDMUND_2019_B2_LISTENING.cues[101].end * 10) / 10,
    }));
    await page.locator('[data-audio-seek]').fill(String(times.poster));
    await page.waitForTimeout(80);

    const forward = await page.evaluate(() => ({
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
      poster: document.querySelector('[data-curation-note="poster"]').value,
    }));
    assert.deepEqual(forward.state.heardCues, Array.from({ length: 20 }, (_, index) => index + 9));
    assert.ok(forward.state.listenCompleted.includes('guide-poster'));
    assert.equal(forward.state.generatedNotes.poster, 'Correct URL: www.isvms.hk;\nQR code at the bottom-left corner.');
    assert.equal(forward.poster, 'My own note\nCorrect URL: www.isvms.hk;\nQR code at the bottom-left corner.');
    assert.equal(await page.locator('[data-note-card="poster"] .gm-note-check').innerText(), 'Correct URL: www.isvms.hk;\nQR code at the bottom-left corner.');

    await page.locator('[data-audio-seek]').fill(String(times.start));
    await page.waitForTimeout(80);
    const backward = await page.evaluate(() => ({
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
      poster: document.querySelector('[data-curation-note="poster"]').value,
    }));
    assert.equal(backward.poster, 'My own note');
    assert.equal(backward.state.generatedNotes.poster, undefined);
    assert.ok(!backward.state.listenCompleted.includes('guide-poster'));
    assert.equal(backward.state.heardCues.length, 0);

    await page.locator('[data-audio-seek]').fill(String(times.poster));
    await page.waitForTimeout(80);
    const replayed = await page.locator('[data-curation-note="poster"]').inputValue();
    assert.equal(replayed.split('\n').filter(line => line.startsWith('Correct URL:')).length, 1);

    await page.locator('[data-audio-seek]').fill(String(times.filmBudget));
    await page.waitForTimeout(80);
    const expectedNotes = {
      poster: 'Correct URL: www.isvms.hk;\nQR code at the bottom-left corner.',
      deadline: 'Extended deadline: 13 May.',
      brighthouse: 'Isabel will still attend the screening in a wheelchair;\nwheelchair access and a ramp to the stage are required;\n3D headsets must be distributed quickly to avoid delays;\nat least 10 ushers are needed;\nnoodles will be given out during the metal noodles scene as a key fun element;\npermission to bring in outside food is essential.',
      prize: 'Cultural Plaza, Central;\nSaturday 22 June;\n7:30 p.m.',
      'cinema-home': 'Home VR can provide the same 360-degree experience from the sofa;\nthere is no need to go to the cinema.',
      'film-budget': 'Big studios focus more resources on expensive blockbusters;\nsuccessful blockbusters can make bigger profits;\nstudios launch enormous multi-million-dollar advertising and marketing campaigns;\nsmall low-budget filmmakers cannot compete.',
    };
    const expectedFilmBudget = expectedNotes['film-budget'];
    const multiline = await page.evaluate(() => ({
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
      field: document.querySelector('[data-curation-note="film-budget"]').value,
      evidence: document.querySelector('[data-note-card="film-budget"] .gm-note-check').innerText,
      revealHidden: document.querySelector('[data-note-card="film-budget"] [data-reveal-note]').hidden,
      notes: Object.fromEntries([...document.querySelectorAll('[data-curation-note]')].map(field => [field.dataset.curationNote, field.value])),
      hiddenButtons: [...document.querySelectorAll('[data-reveal-note]')].filter(button => button.hidden).length,
    }));
    assert.equal(multiline.state.generatedNotes['film-budget'], expectedFilmBudget);
    assert.equal(multiline.field, expectedFilmBudget);
    assert.equal(multiline.evidence, expectedFilmBudget);
    assert.equal(multiline.revealHidden, true);
    assert.deepEqual(multiline.notes, { ...expectedNotes, poster: `My own note\n${expectedNotes.poster}` }, 'seeking through the final note cue must reconstruct all six transcript notes without deleting learner writing');
    assert.equal(multiline.hiddenButtons, 6, 'every reached transcript note must be generated automatically');
    assert.equal(await page.getByText('已寫入（重播不重複）', { exact: true }).count(), 0);

    await page.evaluate(({ legacyLine }) => {
      const currentKey = 'edmund-paper3-2019-b2-curation-v10';
      const legacyKey = 'edmund-paper3-2019-b2-curation-v8';
      const envelope = JSON.parse(localStorage.getItem(currentKey));
      envelope.version = '2019-b2-super-curation-v8';
      const slot = String(envelope.activeSlot);
      envelope.slots[slot].version = '2019-b2-super-curation-v8';
      envelope.slots[slot].generatedNotes['film-budget'] = legacyLine;
      envelope.slots[slot].notes['film-budget'] = `Learner note\n${legacyLine}`;
      localStorage.setItem(legacyKey, JSON.stringify(envelope));
      localStorage.removeItem(currentKey);
    }, { legacyLine: 'Studios focus resources on blockbusters for bigger profits; huge marketing campaigns leave low-budget filmmakers unable to compete.' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-curation-note="film-budget"]');
    const migrated = await page.evaluate(() => ({
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
      field: document.querySelector('[data-curation-note="film-budget"]').value,
    }));
    assert.equal(migrated.state.generatedNotes['film-budget'], expectedFilmBudget);
    assert.equal(migrated.field, `Learner note\n${expectedFilmBudget}`);

    await page.evaluate(() => {
      const currentKey = 'edmund-paper3-2019-b2-curation-v10';
      const envelope = JSON.parse(localStorage.getItem(currentKey));
      const slot = String(envelope.activeSlot);
      envelope.slots[slot].tab = 'listen';
      envelope.slots[slot].heardCues = [69];
      delete envelope.slots[slot].generatedNotes.brighthouse;
      delete envelope.slots[slot].notes.brighthouse;
      envelope.slots[slot].noteRevealed = envelope.slots[slot].noteRevealed.filter(id => id !== 'brighthouse');
      localStorage.setItem(currentKey, JSON.stringify(envelope));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-curation-note="brighthouse"]');
    const healed = await page.evaluate(() => ({
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
      field: document.querySelector('[data-curation-note="brighthouse"]').value,
      revealHidden: document.querySelector('[data-note-card="brighthouse"] [data-reveal-note]').hidden,
    }));
    assert.equal(healed.state.generatedNotes.brighthouse, expectedNotes.brighthouse, 'a reached cue must self-heal a missing saved note');
    assert.equal(healed.field, expectedNotes.brighthouse);
    assert.equal(healed.revealHidden, true);
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ status: 'PASS', forward, backward, replayed, multiline, migrated, healed }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
