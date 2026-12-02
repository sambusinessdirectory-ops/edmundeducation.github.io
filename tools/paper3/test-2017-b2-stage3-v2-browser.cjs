const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const runtime = '/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const { chromium } = require(runtime);

const output = path.resolve(__dirname, '../../tmp/2017-b2-stage3-v3-screenshots');
fs.mkdirSync(output, { recursive: true });
const url = process.env.CURATION_URL || 'http://127.0.0.1:8766/paper3/2017-b2/?curation=1';

const seek = (page, time) => page.locator('#curation-audio-seek').evaluate((input, value) => {
  input.value = String(value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}, time);

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1680, height: 1050 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    await page.evaluate(() => localStorage.removeItem('edmund-paper3-2017-b2-curation'));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    await page.locator('[data-stage-id="podcast"]').click();

    assert.match(await page.locator('#curation-step-count').innerText(), /^1 \/ 20$/);
    assert.equal(await page.locator('.curation-transcript-row').count(), 93);
    assert.equal(await page.locator('.curation-transcript-en').count(), 93);
    assert.equal(await page.locator('.curation-transcript-zh').count(), 93);
    assert.equal(await page.locator('.curation-transcript-zh:not([hidden])').count(), 0);

    await page.locator('#curation-transcript-translate').click();
    assert.equal(await page.locator('.curation-transcript-zh:not([hidden])').count(), 93);
    assert.equal(await page.locator('#curation-transcript-translate').getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('#curation-transcript-language').innerText(), /繁體中文/);
    await page.screenshot({ path: path.join(output, 'bilingual-transcript-and-heading-strikes.png'), fullPage: false });

    for (const selector of ['#notes-heading-2017-jade-facts', '#notes-heading-2017-jade-problems']) {
      const strike = await page.locator(selector).evaluate(element => {
        const style = getComputedStyle(element, '::after');
        return { content: style.content, backgroundColor: style.backgroundColor, height: style.height };
      });
      assert.notEqual(strike.content, 'none');
      assert.equal(strike.backgroundColor, 'rgb(199, 34, 44)');
      assert.equal(strike.height, '4px');
    }

    await seek(page, 815);
    const forwardType6Count = await page.locator('.curation-transcript-noise.is-revealed').count();
    assert.ok(forwardType6Count > 0, 'forward seek reveals passed Type 6 transcript strikes');
    let saved = await page.evaluate(() => JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.equal(saved.heardCueIds.length, 13, 'forward seek reveals every passed cue through 813.40');
    assert.match(await page.locator('#notes-2017-jade-facts').inputValue(), /Completed in four years/);
    assert.match(await page.locator('#notes-2017-jade-problems').inputValue(), /rain washes litter into the sea/);
    assert.match(await page.locator('#notes-2017-mall').inputValue(), /Original plan: 40-metre waterfall/);
    assert.match(await page.locator('#notes-2017-island').inputValue(), /Wall of vegetation/);
    assert.equal(await page.locator('#notes-2017-island').inputValue().then(value => value.split('\n').filter(Boolean).length), 4);

    const rejectedInk = await page.locator('[id="2017-partb-segment-079"]').evaluate(row => ({
      english: getComputedStyle(row.querySelector('.curation-transcript-en')).textDecorationLine,
      chinese: getComputedStyle(row.querySelector('.curation-transcript-zh')).textDecorationLine
    }));
    assert.match(rejectedInk.english, /line-through/);
    assert.doesNotMatch(rejectedInk.chinese, /line-through/);

    const bilingualHighlight = await page.locator('[id="2017-partb-segment-056"]').evaluate(row => ({
      english: getComputedStyle(row.querySelector('.curation-transcript-en')).backgroundColor,
      chinese: getComputedStyle(row.querySelector('.curation-transcript-zh')).backgroundColor,
      container: getComputedStyle(row.querySelector('.curation-transcript-copy')).backgroundImage
    }));
    assert.equal(bilingualHighlight.english, 'rgb(255, 240, 168)');
    assert.equal(bilingualHighlight.chinese, 'rgba(0, 0, 0, 0)');
    assert.equal(bilingualHighlight.container, 'none');
    await page.screenshot({ path: path.join(output, 'forward-seek-notes.png'), fullPage: false });

    await page.locator('[data-pin-cue="2017-cue-mall-uk-clouds-power-failure"]').click();
    await page.waitForTimeout(250);
    saved = await page.evaluate(() => JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.equal(saved.heardCueIds.length, 5, 'cue-pin rewind removes the selected and every later cue');
    assert.equal(await page.locator('#notes-2017-island').inputValue(), '');
    assert.doesNotMatch(await page.locator('#notes-2017-mall').inputValue(), /power failure|prevent a repeat/);

    await page.locator('#curation-audio-play').click();
    const pausedAt = await page.locator('#curation-audio').evaluate(audio => ({ paused: audio.paused, time: audio.currentTime }));
    assert.equal(pausedAt.paused, true, 'pause immediately stops pin replay');
    await page.waitForTimeout(800);
    const stillPaused = await page.locator('#curation-audio').evaluate(audio => ({ paused: audio.paused, time: audio.currentTime }));
    assert.equal(stillPaused.paused, true, 'pause remains authoritative after delayed media events');
    assert.ok(Math.abs(stillPaused.time - pausedAt.time) < 0.1, `paused audio drifted from ${pausedAt.time} to ${stillPaused.time}`);
    assert.match(await page.locator('#curation-audio-play').innerText(), /播放/);
    await page.screenshot({ path: path.join(output, 'pin-rewind-and-pause.png'), fullPage: false });

    await seek(page, 815);
    await seek(page, 600);
    const rewindType6Count = await page.locator('.curation-transcript-noise.is-revealed').count();
    assert.ok(rewindType6Count < forwardType6Count, 'rewind removes later Type 6 transcript strikes');
    saved = await page.evaluate(() => JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.equal(saved.heardCueIds.length, 5, 'backward seek removes future cue state');
    assert.equal(await page.locator('#notes-2017-island').inputValue(), '');
    assert.doesNotMatch(await page.locator('#notes-2017-mall').inputValue(), /power failure/);

    await page.evaluate(() => localStorage.removeItem('edmund-paper3-2017-b2-curation'));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    await page.locator('[data-stage-id="podcast"]').click();
    await page.locator('#curation-next').click();
    await page.locator('#curation-next').click();
    await seek(page, 878.57);
    assert.match(await page.locator('#curation-step-count').innerText(), /^19 \/ 20$/);
    await page.locator('#curation-next').click();
    assert.match(await page.locator('#curation-step-count').innerText(), /^20 \/ 20$/);
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="podcast"] .curation-stage-status').innerText(), '完成');
    assert.equal(await page.locator('[data-stage-id="data"]').isEnabled(), true);
    assert.equal(await page.locator('[data-stage-id="writing"]').isEnabled(), true);
    await page.locator('[data-stage-id="writing"]').click();
    assert.equal(await page.locator('#curation-writing-workspace').isVisible(), true);
    assert.equal(await page.locator('#curation-writing-step-count').innerText(), '1 / 45');
    assert.equal(await page.locator('[data-stage-id="writing"]').getAttribute('aria-current'), 'step');
    saved = await page.evaluate(() => JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.equal(saved.stageComplete && saved.stage2Complete && saved.stage3Complete && saved.stage4Complete, true);
    assert.deepEqual([saved.completedIds.length,saved.categoryCompletedIds.length,saved.podcastCompletedIds.length,saved.dataCompletedIds.length],[44,16,20,240]);
    assert.equal(saved.stage3Complete, true);
    assert.equal(saved.podcastCompletedIds.length, 20);
    assert.equal(saved.heardCueIds.length, 16);
    assert.equal(saved.podcastCompletedIds.some(id => id.startsWith('2017-transcript-review-')), false);
    assert.ok(!errors.length, errors.join('\n'));
    await page.screenshot({ path: path.join(output, 'stage3-complete-20-of-20.png'), fullPage: false });
    console.log(`2017 B2 Stage 3 v3 browser regression passed; screenshots: ${output}`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
