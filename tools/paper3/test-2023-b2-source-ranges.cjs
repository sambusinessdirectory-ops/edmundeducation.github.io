#!/usr/bin/env node
// Run with Playwright installed. Supply a curation URL to check a specific build.
// All projections below use detached copies. No live progress is written or cleared.
'use strict';

const assert = require('node:assert/strict');
const {chromium, webkit, firefox} = require('playwright');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const url = process.argv[2] || pathToFileURL(path.resolve(__dirname, '../../paper3/2023-b2/curation/index.html')).href + '?curation=1';
const engine = process.env.PAPER3_ENGINE || 'chromium';

async function check(page) {
  await page.goto(url, {waitUntil: 'domcontentloaded'});
  await page.locator('#curation-step-jump').first().waitFor();
  return page.evaluate(() => {
    const scratch = document.createElement('div');
    const printed = new Map(rows.filter(row => row.stage === 3 && row.sourceUnitId).map(row => [row.sourceUnitId,row]));
    const output = {readings:0, clauses:0, visuals:0, trips:0, essayVisits:0, rejections:0, issues:[]};
    const original = () => JSON.stringify([i, rows.length, cueIndex, [...completed], readerStore23.getItem('cur23-stable')]);
    const initial = original();
    const copy = page => {
      scratch.innerHTML = nativePages23[page-1];
      return scratch.firstElementChild;
    };
    const combined = marks => Array.from(marks, mark => mark.textContent).join('');
    const expect = (id, observed, wanted) => {
      if (observed !== wanted) output.issues.push({id, observed, wanted});
    };
    for (const [id,row] of printed) {
      const root = copy(row.p);
      const pre = root.textContent, through = rows.indexOf(row);
      const result = annotateNativePage23(root, row.p, row, {through});
      output.issues.push(...result.unresolved);
      expect(id + ' unchanged text', root.textContent, pre);
      expect(id + ' focus', combined(result.targets), row.q);
      if (row.t === 6) expect(id + ' full rejection', combined(result.targets.filter(mark => mark.querySelector('.curation-pen-line'))), row.q);
      expect(id + ' tab stops', root.querySelectorAll('mark[data-paper-unit="' + id + '"][tabindex="0"]').length, 1);
      expect(id + ' leaks', root.querySelectorAll(':is(.translation,header,textarea,details) mark[data-paper-unit]').length, 0);
      expect(id + ' future', [...root.querySelectorAll('mark[data-step-index]')].some(mark => Number(mark.dataset.stepIndex) > through), false);
      for (const selector of row.relatedVisualSelectors) {
        const visual = root.querySelector(selector);
        expect(id + ' ' + selector, visual?.dataset.paperVisual, id);
        output.visuals++;
      }
      for (const clause of row.componentMarks) {
        const clauses = [...root.querySelectorAll('mark[data-component-id="' + clause.id + '"]')];
        expect(clause.id + ' print', combined(clauses), clause.paperText || clause.q);
        for (const mark of clauses) {
          expect(clause.id + ' type', mark.dataset.curationType, String(clause.t));
          if (clause.t === 6) expect(clause.id + ' strike', mark.querySelector('.curation-pen-line')?.textContent, mark.textContent);
          if (clause.t >= 1 && clause.t <= 3)
            expect(clause.id + ' colour', mark.classList.contains('curation-mark-' + 'ABC'[clause.t-1]), true);
        }
        output.clauses++;
      }
      output.readings++;
    }

    for (const row of rows) {
      const visit = row.mode === 'visit' && row.ref.startsWith('p');
      if (row.mode !== 'compare' && row.mode !== 'back' && !visit) continue;
      const id = visit ? row.ref : row.mode === 'compare' ? row.target : row.from;
      const source = printed.get(id), through = rows.indexOf(row);
      const root = copy(source.p);
      const focus = visit ? {id, quote:row.unit.spans[id].quote} : {id,quote:source.q};
      const result = annotateNativePage23(root, source.p, row, {
        through, interactive:false, focus, reject:lesson23.rejected(through), currentUse:visit ? focus : null
      });
      output.issues.push(...result.unresolved);
      expect(row.lessonId + ' focus', combined(result.targets), focus.quote);
      expect(row.lessonId + ' read only', root.querySelectorAll('mark[data-step-index]').length, 0);
      if (visit) {
        expect(row.lessonId + ' navy ink', combined(result.uses), focus.quote);
        output.essayVisits++;
      } else {
        if (row.mode === 'compare' && row.reject) {
          const crossed = root.querySelectorAll('mark[data-paper-unit="' + id + '"] .curation-pen-line');
          expect(row.lessonId + ' strike', combined(crossed), row.quote || source.q);
          output.rejections++;
        }
        output.trips++;
      }
    }

    const priorReadings = [...printed.values()].slice(0,219);
    const historicalIds = priorReadings.map(row => row.sourceUnitId);
    const legacyClauses = priorReadings.flatMap(row => row.componentIds);
    expect('legacy clauses', legacyClauses.length, 424);
    expect('all original readings survive', JSON.stringify(migrateGuideDoneKeys23(historicalIds)), JSON.stringify(historicalIds));
    expect('legacy components form whole readings', JSON.stringify(migrateGuideDoneKeys23(legacyClauses)), JSON.stringify(historicalIds));
    expect('partial remains incomplete', migrateGuideDoneKeys23(printed.get('p10-u51').componentIds.slice(0,3)).length, 0);
    expect('acknowledgement complete', migrateGuideDoneKeys23(printed.get('p10-u51').componentIds).join(), 'p10-u51');
    for (const [id,row] of printed) {
      for (const clause of row.componentIds) expect('bookmark ' + clause, migrateGuideKey23(clause), id);
    }

    // Project a previously used line, a new partial use, and an independent
    // obsolete phrase. Rewind on the same copy and prove no later ink survives.
    const root = copy(6), pre = root.textContent, prior = printed.get('p6-u4');
    const obsolete = {id:'p6-u5',quote:'one mystery guest each week'};
    const overlay = annotateNativePage23(root, 6, {stage:4}, {
      through:rows.length-1, interactive:false, focus:'p6-u5', reject:[obsolete],
      used:['p6-u3'], currentUse:{id:'p6-u5',quote:'Our regular chef'}
    });
    output.issues.push(...overlay.unresolved);
    expect('current use', combined(overlay.uses), 'Our regular chef');
    expect('previous use', combined(root.querySelectorAll('[data-paper-unit="p6-u3"] .curation-navy-ink')), printed.get('p6-u3').q);
    expect('rejected', combined(root.querySelectorAll('[data-paper-unit="p6-u5"] .curation-pen-line')), obsolete.quote);
    const back = annotateNativePage23(root, 6, prior, {through:rows.indexOf(prior),interactive:false});
    output.issues.push(...back.unresolved);
    expect('rewind focus', combined(back.targets), prior.q);
    expect('rewind text', root.textContent, pre);
    expect('rewind future', root.querySelectorAll('[data-paper-unit="p6-u5"],[data-paper-visual="p6-u5"],.curation-navy-ink').length, 0);
    expect('reader state', original(), initial);
    return output;
  });
}

(async () => {
  const browser = await ({chromium, webkit, firefox})[engine].launch({headless:true});
  try {
    const page = await browser.newPage({reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    const result = await check(page);
    assert.deepEqual(errors, []);
    assert.deepEqual(result.issues, []);
    assert.equal(result.readings, 220);
    assert.equal(result.clauses, 414);
    assert.equal(result.visuals, 14);
    assert.equal(result.trips, 16);
    assert.equal(result.rejections, 5);
    assert.equal(result.essayVisits, 59);
    console.log(engine, result);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
