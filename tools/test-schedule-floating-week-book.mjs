import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../schedule-system.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../schedule-week-book-launcher.css', import.meta.url), 'utf8');
const js = await readFile(new URL('../schedule-system.js', import.meta.url), 'utf8');
const handAsset = new URL('../homework-eddy/eddy-week-book-hands-v1.webp', import.meta.url);

test('replaces the schedule help launcher with an accessible week book', () => {
  assert.match(html, /data-floating-week-chart/);
  assert.match(html, /aria-label="營地週曆 · 選擇星期"/);
  assert.match(html, /aria-controls="week-chart"/);
  assert.match(css, /\.learning-question-launcher\s*\{[\s\S]*display:\s*none\s*!important/);
  assert.match(js, /legacy\.onclick=null;legacy\.remove\(\)/);
});

test('uses the existing shared week-chart dialog controller', () => {
  assert.equal((html.match(/<dialog id="week-chart"/g) || []).length, 1);
  assert.match(js, /floatingChartTrigger\?\.addEventListener\('click',\(\)=>\{[\s\S]*openWeekChart\(floatingChartTrigger\)/);
  assert.match(js, /if\(chart\.open\|\|chartOpening\)return/);
  assert.match(js, /requestAnimationFrame\(\(\)=>returnTarget\?\.focus/);
  assert.match(js, /floatingOpenTimer=window\.setTimeout\([\s\S]*190\)/);
});

test('includes hand-led cover motion, discoverability and reduced-motion fallback', async () => {
  assert.match(html, /eddy-week-book-hands-v1\.webp/);
  assert.match(css, /rotateY\(-72deg\)/);
  assert.match(css, /week-book-micro-peek/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /opacity:\s*\.18/);
  assert.ok((await stat(handAsset)).size > 1_000);
  assert.ok((await stat(handAsset)).size < 250_000);
});

test('keeps safe-area spacing and hides behind the calendar backdrop', () => {
  assert.match(css, /env\(safe-area-inset-left\)/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /\.week-book-launcher\.is-calendar-open[\s\S]*visibility:\s*hidden/);
  assert.match(js, /setWeekChartExpanded\(true\)/);
  assert.match(js, /setWeekChartExpanded\(false\)/);
});
