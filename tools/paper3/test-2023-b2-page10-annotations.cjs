#!/usr/bin/env node
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '../..');
  const url = pathToFileURL(path.join(root, 'paper3/2023-b2/curation/index.html')).href + '?curation=1&page10-regression=1';
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:2048,height:1100}});
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(url, {waitUntil:'load'});
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.reload({waitUntil:'load'});
  await page.locator('#curation-step-jump').waitFor();

  const result = await page.evaluate(async () => {
    shell.querySelector('[data-chapter=data]').click();
    const routeIndex = rows.findIndex(row => row.stage === 3 && row.sourceUnitId === 'p6-u21');
    const finalIndex = rows.findIndex(row => row.stage === 3 && row.sourceUnitId === 'p10-u50');
    jump23(routeIndex);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const arrow = shell.querySelector('#curation-route-arrow');
    const routeWasDrawn = !arrow.hidden && Boolean(arrow.querySelector('path').getAttribute('d'));
    await shell.querySelector('#curation-next').onclick();
    await new Promise(resolve => setTimeout(resolve, 950));
    await shell.querySelector('#curation-next').onclick();
    await new Promise(resolve => setTimeout(resolve, 950));
    jump23(finalIndex);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const marks = [...native.querySelectorAll('#page-10 mark.is-revealed')];
    const find = text => marks.find(mark => mark.textContent.includes(text));
    return {
      routeWasDrawn,
      arrowHidden: arrow.hidden,
      arrowPath: arrow.querySelector('path').getAttribute('d'),
      calloutHidden: shell.querySelector('.curation-route-callout').hidden,
      taskB: marks.filter(mark => mark.classList.contains('curation-mark-B')).length,
      context: marks.filter(mark => mark.classList.contains('curation-mark-hint')).length,
      rejected: marks.filter(mark => mark.classList.contains('curation-strike')).length,
      foodSafeTaskB: find('Great tips on how to have a food-safe kitchen')?.classList.contains('curation-mark-B'),
      meetingsTaskB: find('I had real trouble communicating in work meetings')?.classList.contains('curation-mark-B'),
      illnessRejected: find('I was feeling really under the weather')?.classList.contains('curation-strike'),
      prContext: find('I work in PR')?.classList.contains('curation-mark-hint'),
      finalRowType: rows[finalIndex].t,
    };
  });

  assert.equal(errors.length, 0, errors.join('\n'));
  assert.equal(result.routeWasDrawn, true, 'route arrow was not exercised before the final-page check');
  assert.equal(result.arrowHidden, true);
  assert.equal(result.arrowPath, null);
  assert.equal(result.calloutHidden, true);
  assert.ok(result.taskB > 0 && result.context > 0 && result.rejected > 0, JSON.stringify(result));
  assert.equal(result.foodSafeTaskB, true);
  assert.equal(result.meetingsTaskB, true);
  assert.equal(result.illnessRejected, true);
  assert.equal(result.prContext, true);
  assert.equal(result.finalRowType, 6);
  console.log('PASS: page 10 preserves clause-level Task B/context/rejection marks and clears the route arrow.');
  await browser.close();
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
