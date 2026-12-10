import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../schedule-system.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../schedule-week-book-launcher.css', import.meta.url), 'utf8');
const js = await readFile(new URL('../schedule-system.js', import.meta.url), 'utf8');
const hoofAsset = new URL('../homework-eddy/eddy-week-book-hooves-wide-v2.webp', import.meta.url);

test('replaces the schedule help launcher with an accessible week book', () => {
  const launcher = html.match(/<button class="week-book-launcher"[\s\S]*?<\/button>/)?.[0] || '';
  assert.match(html, /data-floating-week-chart/);
  assert.match(html, /aria-label="營地週曆 · 選擇星期"/);
  assert.match(html, /aria-controls="week-chart"/);
  assert.doesNotMatch(launcher, /<img|hands|hooves/, 'the bottom-left book must not contain hands or hooves');
  assert.match(css, /\.learning-question-launcher\s*\{[\s\S]*display:\s*none\s*!important/);
  assert.match(js, /legacy\.onclick=null;legacy\.remove\(\)/);
});

test('uses the existing shared week-chart dialog controller', () => {
  assert.equal((html.match(/<dialog id="week-chart"/g) || []).length, 1);
  assert.match(js, /floatingChartTrigger\?\.addEventListener\('click',openFloatingWeekBook\)/);
  assert.match(js, /chartOpening=false;openWeekChart\(floatingChartTrigger,\{fromBook:true,prepared:true\}\)/);
  assert.match(js, /if\(chart\.open\|\|chartOpening\)return/);
  assert.match(js, /requestAnimationFrame\(\(\)=>returnTarget\?\.focus/);
  assert.match(js, /WEEK_BOOK_OPENING_MS=980/);
  assert.match(js, /if\(chart\.open\|\|chartOpening\|\|weekBookOpeningTimer\)return/);
});

test('keeps assigned-week animations connected while the book is opening', () => {
  assert.match(js, /\(!chart\.open&&!chartOpening\)/);
  assert.doesNotMatch(js, /\|\|!chart\.open\|\|state\.currentUser/);
  assert.match(js, /chart\.addEventListener\('close',\(\)=>\{assignedWeekRequest\+\+;\}\)/);
  assert.match(js, /drawAssignedWeekRing\(button\)/);
});

test('uses first-person Eddy hooves only in the centred full-page opening sequence', async () => {
  assert.match(html, /data-week-book-opening/);
  assert.match(html, /eddy-week-book-hooves-wide-v2\.webp/);
  assert.match(html, /class="week-book-opening-hooves"/);
  assert.match(css, /@keyframes week-book-first-person-hooves/);
  assert.match(css, /@keyframes week-book-centre-flight/);
  assert.match(css, /@keyframes week-book-centre-cover-open/);
  assert.match(css, /\.week-book-opening-page/);
  assert.match(css, /width:\s*var\(--week-book-target-width\)/);
  assert.match(css, /height:\s*var\(--week-book-target-height\)/);
  assert.match(css, /rotateY\(-112deg\)/);
  assert.match(js, /--week-book-from-x/);
  assert.match(js, /function sizeWeekBookOpening\(\)/);
  assert.match(js, /--week-book-target-width/);
  assert.match(js, /--week-book-target-height/);
  assert.match(js, /document\.documentElement\.clientWidth-38/);
  assert.match(js, /targetWidth\+'px'/);
  assert.match(js, /targetRect\.height\+'px'/);
  assert.match(html, /is-opening-from-book/);
  assert.match(html, /week-journal-from-book/);
  assert.match(js, /weekBookOpeningStage\.hidden=false/);
  assert.ok((await stat(hoofAsset)).size > 1_000);
  assert.ok((await stat(hoofAsset)).size < 250_000);
});

test('keeps book discoverability and a reduced-motion fallback', () => {
  assert.match(css, /rotateY\(-72deg\)/);
  assert.match(css, /week-book-micro-peek/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /opacity:\s*\.18/);
  assert.match(css, /week-book-stage-reduced/);
});

test('keeps safe-area spacing and hides behind the calendar backdrop', () => {
  assert.match(css, /env\(safe-area-inset-left\)/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /\.week-book-launcher\.is-calendar-open[\s\S]*visibility:\s*hidden/);
  assert.match(js, /setWeekChartExpanded\(true\)/);
  assert.match(js, /setWeekChartExpanded\(false\)/);
  assert.match(js, /classList\.toggle\('week-chart-open',open\)/);
  assert.match(css, /html\.week-chart-open[\s\S]*overflow:\s*hidden/);
});

test('cache-busts the centred opening assets together', () => {
  assert.match(html, /schedule-week-book-launcher\.css\?v=20261202-fullpage1/);
  assert.match(html, /schedule-system\.js\?v=20261210-character-level-idle-rig1/);
});
