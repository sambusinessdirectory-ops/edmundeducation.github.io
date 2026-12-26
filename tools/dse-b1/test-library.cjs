// Run from the repository root. All logins and RPCs stay inside this isolated browser.
// X=/path/to/reading-qa node tools/dse-b1/test-library.cjs --both
// --cdn fetches only the expected immutable course data. B1_PUBLIC can override site files.
// --book walks every source frame, transcript and figure. For offline testing, mirror
// the three CDN figures below B1_PUBLIC/assets/dse-reading-analysis/ using their original paths.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium, webkit} = require('playwright');
const flags = new Set(process.argv.slice(2));
const base = 'http://127.0.0.1:8124';
const service = 'https://edmund-dse-reading-motion.edmundeducation.workers.dev';
const root = path.resolve(process.env.B1_PUBLIC || '.');
const staged = path.resolve(process.env.X || '.', 'release');
const read = file => JSON.parse(fs.readFileSync(file));
const pilotId = 'dse-2025-b1';

function fixture({article, translation}) {
  const state = window.readingQA = {calls: [], writes: [], deny: false, enhanced: false};
  window.supabase = {createClient: () => ({
    auth: {getSession: async () => ({data: {session: {user: {id: 'local-qa'}}}})},
    rpc: async (name, args) => {
      let data = [];
      if (name === 'flashcard_student_login') data = [{session_token: 'test-only'}];
      if (name === 'flashcard_student_session_profile') data = [{id: 'local-qa', name: 'Local', session_token: 'test-only'}];
      if (name === 'dse_reading_article_translation') data = translation;
      if (name === 'dse_reading_timed_attempt' && args.p_action !== 'get') state.writes.push(args.p_action);
      if (name === 'reading_full_exam' && args.p_action === 'active') {
        data = {id: 'exam-qa', status: 'active', examType: 'dse', endsAt: new Date(Date.now() + 3600000).toISOString(),
          articles: [article], answers: {}};
      }
      if (name === 'dse_reading_motion_open' || name === 'dse_b1_motion_open') {
        state.calls.push({name, args});
        data = state.deny ? null : {account: 'A123456789', playback: 'B123456789' + String(args.p_question).padStart(2, '0'),
          enhanced: state.enhanced, started: new Date().toISOString()};
      }
      return {data, error: null};
    }
  })};
}

async function intercept(ctx, id, hash, failures) {
  await ctx.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const empty = () => route.fulfill({contentType: 'application/javascript', body: ' '});
    if (url.hostname === 'cdn.jsdelivr.net') return empty();
    if (url.origin === service) {
      const h = request.headers();
      const file = '/v1/' + hash + '.json';
      if (url.pathname !== file || url.search || request.method() !== 'GET' || h.referer || h.authorization || h.cookie) {
        failures.push('Unexpected course URL, method or identifying headers');
        return route.abort();
      }
      if (flags.has('--cdn')) return route.continue();
      return route.fulfill({path: path.join(staged, file), contentType: 'application/json',
        headers: {'access-control-allow-origin': '*'}});
    }
    let rel = decodeURIComponent(url.pathname).slice(1);
    if (url.hostname === 'edmund-site-assets.edmundeducation.workers.dev') rel = rel.replace(/^site-assets\/v1\//, '');
    else if (url.origin !== base || request.method() !== 'GET') return route.abort();
    if (!rel || rel.includes('..') || rel.startsWith('/')) return route.abort();
    // Optional paper recordings live on a separate service. This suite drives silent motion lessons.
    if (/^(dse-reading-audio-manifest|pwa-register|shared-system-nav|eddy-.*|study-support|learning-word-bookmarks)\.(m?js)$/.test(rel)) return empty();
    const candidate = path.join(root, rel);
    const file = fs.existsSync(candidate) ? candidate : rel;
    if (!fs.existsSync(file)) {
      if (request.resourceType() === 'script' || rel.startsWith('reading-motion/') || rel.includes(id)) failures.push('Missing ' + rel);
      return route.fulfill({status: 404, body: ''});
    }
    if (rel === 'reading-comprehension.html') {
      return route.fulfill({contentType: 'text/html', body: fs.readFileSync(file, 'utf8').replace(/ integrity="[^"]+"/g, '')});
    }
    return route.fulfill({path: file, .../\.m?js$/.test(rel) ? {contentType: 'application/javascript'} : {}});
  });
}

// Exercise the same controls as a student. Both the global activity counter and
// the current paper question must agree with the independent exam order.
async function throughCourse(d, {numbers, code, pilot}) {
  const el = selector => d.querySelector(selector);
  const action = name => el('[data-action="' + name + '"]');
  const check = (value, message) => {
    if (!value) throw Error([code, el('.qid').textContent, el('.ml-index span').textContent, message].join(' '));
  };
  async function ready() {
    for (let i = 0; i < 200; i++) {
      await Promise.resolve();
      if (d.dataset.running === 'false' && !d.hasAttribute('aria-busy')) return;
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    check(false, 'player did not settle');
  }
  action('route').click();
  const list = Array.from(d.querySelectorAll('[data-board]'), b => +b.dataset.board);
  check(list.length && [...new Set(list)].join() === numbers.map((_, i) => i).join(), 'chapter menu');
  el('[data-board="0"]').click();
  await ready();
  let boundaries = 0;
  for (const [i, chapter] of list.entries()) {
    const n = numbers[chapter];
    const step = String(i + 1).padStart(2, '0');
    check(el('.field.open') && el('.qid').textContent === 'Q' + n, 'wrong question or state');
    check(el('.ml-index span').textContent === step + ' / ' + list.length, 'activity counter');
    check(el('.lesson-stamp').textContent.includes('B123456789' + String(n).padStart(2, '0') + ' · ' + code + '-Q' + n + ' / ' + step), 'playback ticket');
    check(!el('.reason,.target.hit,.field [data-land],.passage-copy mark'), 'early answer');
    check(el('.field [data-passage],.field [data-source]'), 'no passage');
    check(!action('next').disabled && action('next').innerText === '看示範', 'demonstration unavailable');
    if (i && list[i - 1] !== chapter) {
      boundaries++;
      check(action('prev').innerText === '上一題', 'missing previous question');
      action('prev').click();
      await ready();
      check(el('.qid').textContent === 'Q' + numbers[chapter - 1], 'previous question');
      action('next').click();
      await ready();
      check(action('next').innerText === '下一題', 'previous question lost its boundary');
      action('next').click();
      await ready();
      check(el('.qid').textContent === 'Q' + n, 'forward after previous');
    }
    action('next').click();
    await ready();
    check(el('.field.solved') && el('.reason').innerText.trim() && el('.target.hit'), 'missing result');
    if (!pilot) check(el('.reason strong').innerText.trim() && el('.why').innerText.trim(), 'missing answer or explanation');
    check(!/undefined|NaN/.test(el('main').innerText), 'invalid copy');
    if (i + 1 < list.length) {
      check(action('next').innerText === (list[i + 1] === chapter ? '下一步' : '下一題'), 'wrong next action');
      action('next').click();
      await ready();
    } else check(action('next').disabled && action('next').innerText === '已完成', 'no final stop');
  }
  return {boards: list.length, boundaries};
}

// Check the short teaching route in addition to the independent player. Every
// activity needs a matching piece of evidence, conclusion and answer recap.
async function throughDetails(d, numbers) {
  const el = s => d.querySelector(s);
  const act = name => el('[data-action="' + name + '"]');
  const check = (value, message) => {
    if (!value) throw Error([el('.qid').textContent, el('.ml-index span').textContent, message].join(' '));
  };
  async function ready() {
    for (let n = 0; n < 60; n++) {
      await Promise.resolve();
      if (!d.hasAttribute('aria-busy') && d.dataset.running === 'false') return;
    }
    check(false, 'stalled detailed lesson');
  }
  act('learn').click();
  await ready();
  act('questions').click();
  el('[data-chapter="0"]').click();
  await ready();
  let count = 0, questions = 0, answers = 0, proofs = 0;
  for (let limit = 0; limit < 1000; limit++) {
    const type = el('main').dataset.scene;
    if (type === 'task') {
      questions++;
      check(el('.task-frame .zh')?.textContent, 'missing translated question');
    }
    check(el('.qid').textContent === 'Q' + numbers[questions - 1], 'wrong detailed question');
    check(!/undefined|NaN/.test(el('main').innerText), 'missing content');
    if (type === 'spot') {
      proofs++;
      check(el('.proof-window mark,.proof-window img'), 'no evidence');
    } else if (type === 'bridge') {
      answers++;
      check(proofs && el('.response').textContent.trim(), 'no supporting evidence or answer');
      proofs = 0;
    } else if (type === 'summary') {
      check(el('.summary-sheet [data-example]') && !el('.summary-sheet details'), 'invalid recap');
    }
    count++;
    if (act('next').disabled) {
      check(type === 'summary' && act('next').innerText === '已完成', 'premature ending');
      check(questions === numbers.length, 'missing chapter');
      return {count, answers};
    }
    check(act('next').innerText === (type === 'summary' ? '下一題' : '下一步'), 'wrong boundary label');
    act('next').click();
    await ready();
  }
  throw Error('Detailed lesson did not finish');
}

// Compare the displayed text, in order, with the independent index for each
// printed page. Rich text can add spaces at line joins. The expandable
// transcript must match the plain text exactly, including all whitespace.
async function throughBook(d, expected) {
  const el = s => d.querySelector(s);
  const act = name => el('[data-action="' + name + '"]');
  const check = (ok, msg) => {
    if (!ok) throw Error([el('.qid').textContent, el('.ml-index span').textContent, msg].join(' '));
  };
  async function ready() {
    for (let i = 0; i < 60; i++) {
      await Promise.resolve();
      if (!d.hasAttribute('aria-busy') && d.dataset.running === 'false') return;
    }
    check(false, 'stalled source frame');
  }
  const start = [d.dataset.route, el('.qid').textContent, el('.ml-index span').textContent];
  act('source').click();
  await ready();
  act('route').click();
  el('[data-jump="0"]').click();
  await ready();
  let frames = 0, figures = 0;
  for (const page of expected) {
    let text = '', image = 0;
    const units = +el('.folio-foot span').textContent.split('/')[1];
    check(Number.isInteger(units) && units > 0 && units < 100, 'source unit count');
    for (let i = 1; i <= units; i++) {
      frames++;
      check(el('.ml-index span').textContent === 'P' + page.number + '.' + i, 'source order');
      check(el('.folio-foot span').textContent === i + ' / ' + units, 'source counter');
      const transcript = el('.folio details.transcript');
      check(transcript?.querySelector('div').textContent === page.raw, 'raw transcript differs');
      if (i === 1) {
        transcript.querySelector('summary').click();
        check(transcript.open && transcript.querySelector('div').getClientRects().length, 'transcript inaccessible');
        transcript.querySelector('summary').click();
      }
      const img = el('.folio img');
      if (img) {
        figures++;
        check(img.src.endsWith(page.images[image++]) && img.alt, 'wrong source figure');
        await img.decode();
        check(img.naturalWidth > 0 && img.naturalHeight > 0, 'broken source figure');
      } else {
        const group = el('.folio .original');
        check(group && group.getClientRects().length, 'unrendered text');
        text += group.textContent.replace(/\s+/g, '');
      }
      const end = page === expected.at(-1) && i === units;
      check(act('next').disabled === end, 'unexpected source boundary');
      if (!end) {
        act('next').click();
        await ready();
      }
    }
    check(text === page.text, 'rendered source differs from rich text');
    check(image === page.images.length, 'missing source figure');
  }
  act('back').click();
  await ready();
  check([d.dataset.route, el('.qid').textContent, el('.ml-index span').textContent].join() === start.join(), 'source return');
  return {pages: expected.length, frames, figures};
}

// Run one complete reveal at normal motion settings per paper. Finish the
// actual Web Animations after verifying pause and both input locks.
async function playback(d) {
  const el = s => d.querySelector(s);
  const act = name => el('[data-action="' + name + '"]');
  const check = (value, message) => { if (!value) throw Error(message); };
  async function testPhase(kind) {
    check(d.dataset.running === 'true' && act('next').disabled, kind + ' has no advance lock');
    act('pause').click();
    check(d.dataset.paused === 'true', 'pause');
    d.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}));
    check(el('.field.' + kind), 'advanced during pause');
    act('pause').click();
    const moving = d.getAnimations({subtree: true}).filter(a => a.playState === 'running');
    check(moving.length > 0, 'no active animations in ' + kind);
    for (const a of moving) a.finish();
    for (let i = 0; d.dataset.running === 'true' && i < 40; i++) await new Promise(r => setTimeout(r, 10));
    check(d.dataset.running === 'false', 'lock did not release');
  }
  act('replay').click();
  check(!el('.field button[data-field]:enabled'), 'choice unlocked early');
  await testPhase('open');
  act('next').click();
  await testPhase('solved');
  check(el('.reason .review-proof:enabled'), 'no replay');
}

async function exercise(browser, id, hash, prepareTranslation) {
  const exam = read('dse-reading-data/' + id + '.json');
  const book = read('dse-reading-analysis/' + id + '/index.json');
  const {content} = prepareTranslation(exam, read('tools/dse-reading-translations/' + id + '.json'));
  const {year, section} = exam;
  const code = String(year).slice(-2) + section;
  const numbers = exam.questions.map(q => q.number);
  const first = numbers[0], last = numbers.at(-1), pilot = id === pilotId;
  const free = exam.questions.find(q => q.type === 'textarea').number;
  const ctx = await browser.newContext({viewport: {width: 1440, height: 960}, reducedMotion: 'reduce', serviceWorkers: 'block'});
  const failures = [];
  await ctx.addInitScript(fixture, {article: {id, section, year, title: year + ' ' + section}, translation: content});
  await intercept(ctx, id, hash, failures);
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  p.setDefaultNavigationTimeout(30000);
  p.on('pageerror', e => failures.push(e.message));
  p.on('console', msg => {
    if (/Reading guide unavailable|Could not open DSE/.test(msg.text()) || flags.has('--verbose') && msg.type() === 'warning') console.error(id, msg.text().slice(0, 350));
  });
  const dialog = p.locator('dialog.reader[open]');
  const action = name => dialog.locator('[data-action="' + name + '"]').first();
  const click = name => action(name).click();
  const all = p.locator('[data-b1-all]');
  const lesson = n => p.locator('[data-b1-lesson="' + n + '"]');
  const log = () => p.evaluate(() => window.readingQA);
  const route = () => dialog.getAttribute('data-route');
  const pos = () => dialog.locator('.ml-index span').textContent();
  const qid = () => dialog.locator('.qid').textContent();
  const settled = () => p.locator('dialog.reader[open][data-running="false"]:not([aria-busy])').waitFor();
  const at = async n => {
    await dialog.locator('.qid').filter({hasText: new RegExp('^Q' + n + '$')}).waitFor();
    await settled();
  };
  const open = async () => {
    await all.click();
    await dialog.waitFor({timeout: 25000});
    await at(first);
    assert.equal(await route(), 'field');
  };
  const close = async () => {
    await click('close');
    await p.locator('[data-reading-motion],.deep-reader[open]').first().waitFor({state: 'detached'});
  };
  const status = () => p.locator('[data-answer-progress-text]').textContent();
  const answers = () => p.locator('[data-answer-part]').evaluateAll(ls => ls.map(l => ['radio','checkbox'].includes(l.type) ? l.checked : l.value));
  const chapter = async i => {
    await click('questions');
    assert.equal(await dialog.locator('[data-chapter]').count(), numbers.length);
    await dialog.locator('[data-chapter="' + i + '"]').click();
  };
  const sourceLink = async () => {
    const before = [await route(), await pos(), await qid()];
    const page = Number((await action('ref').textContent()).match(/\d+/)[0]);
    await click('ref');
    assert.equal(await pos(), 'P' + page + '.1');
    assert.equal(await route(), 'source');
    assert(await dialog.locator('.folio,.original').count());
    await click('back');
    assert.deepEqual([await route(), await pos(), await qid()], before);
  };
  const checkMark = ({name,args}, n) => {
    assert.equal(name, pilot ? 'dse_b1_motion_open' : 'dse_reading_motion_open');
    assert.deepEqual(args, {p_token: 'test-only', p_question: n, ...pilot ? {} : {p_article: id}});
  };
  try {
    await p.goto(base + '/reading-comprehension.html?view=dse&year=' + year + '&section=' + section + '&article=' + id);
    await p.locator('[data-connection][data-state=online]').waitFor({state: 'attached'});
    await p.locator('input[name=username]').fill('Local');
    await p.locator('input[name=password]').fill('test-only');
    await p.locator('[data-login-form]').evaluate(form => form.requestSubmit());
    await all.waitFor({timeout: 18000});
    assert.equal(await p.locator('[data-b1-lesson]').count(), numbers.length);
    assert((await all.textContent()).includes('Q' + first + '–' + last));
    const initial = await status(), empty = await answers();
    assert(!empty.some(Boolean), 'fixture has answers');
    await open();
    assert.equal(await dialog.locator('.lesson-watermark span').count(), 5);
    checkMark((await log()).calls[0], first);
    const start = await pos();
    await click('paper');
    assert.equal(await dialog.locator('.paper aside').count(), 0);
    assert((await dialog.locator('.paper').textContent()).includes(exam.questions[0].prompt));
    await click('back');
    await sourceLink();
    await click('evidence');
    assert.equal(await route(), 'paragraph');
    await dialog.locator('.paragraph [data-line]').first().click();
    assert.equal(await route(), 'guide');
    const translated = dialog.locator('main .zh').first();
    assert((await translated.textContent()).trim(), 'missing sentence translation');
    await click('zh');
    assert(!await translated.isVisible());
    await click('zh');
    assert(await translated.isVisible());
    await sourceLink();
    await click('back');
    assert.equal(await route(), 'paragraph');
    await click('back');
    assert.equal(await pos(), start);
    await click('guide');
    await click('route');
    assert.equal(await dialog.locator('.book-title').count(), exam.paragraphs.length);
    await p.keyboard.press('Escape');
    await click('back');
    assert.equal(await pos(), start);
    await click('source');
    await click('route');
    const pages = dialog.locator('[data-jump] b');
    assert.deepEqual(await pages.allTextContents(), book.pages.slice(1).map(x => 'p. ' + x.number));
    // Jump to a later question in the source, then return to the original question and ticket.
    const endPage = book.questions.at(-1).pages.at(-1);
    await pages.filter({hasText: new RegExp('^p\\. ' + endPage + '$')}).click();
    await at(last);
    assert.equal(await pos(), 'P' + endPage + '.1');
    await click('back');
    await at(first);
    assert.equal(await pos(), start);
    assert((await dialog.locator('.lesson-stamp').textContent()).includes(code + '-Q' + first + ' / '));
    // Exercise an optional prediction, reset and skip it for the same explanation.
    const count = Number((await dialog.locator('.counter').allTextContents())[0]?.split('/')[1] || 1);
    for (let i = 0; i < count; i++) await dialog.locator('.field .target').nth(i).click();
    await dialog.locator('.field.solved').waitFor();
    if (!pilot) assert.match(await dialog.locator('.reason').textContent(), /判斷正確|再核對證據/);
    await click('show-proof');
    await settled();
    await click('detail');
    assert.equal(await route(), 'learn');
    await sourceLink();
    await click('practice');
    assert.equal(await route(), 'field');
    assert.equal(await dialog.locator('.field.solved').count(), 1);
    await click('replay');
    assert.equal(await dialog.locator('.field.open').count(), 1);
    await click('next');
    if (!pilot) assert.match(await dialog.locator('.reason').textContent(), /看示範/);
    await click('evidence');
    assert(await dialog.locator('.paragraph mark,.paragraph img').count(), 'missing passage focus');
    await click('back');
    assert.equal(await pos(), start);
    await p.evaluate(() => window.readingQA.deny = true);
    await chapter(1);
    await dialog.locator('.course-status').filter({hasText: '暫未能載入'}).waitFor();
    assert.equal(await qid(), 'Q' + first);
    await p.evaluate(() => window.readingQA.deny = false);
    await chapter(1);
    await at(numbers[1]);
    await click('prev');
    await at(first);
    const report = await dialog.evaluate(throughCourse, {numbers, code, pilot});
    assert.equal(report.boundaries, numbers.length - 1);
    if (!pilot) {
      const details = await dialog.evaluate(throughDetails, numbers);
      assert.equal(details.answers, report.boards);
      report.detailed = details.count;
    }
    if (flags.has('--book')) {
      const expected = book.pages.slice(1).map(page => {
        const images = (page.figures || []).map(figure => book.assetBase + figure.file);
        if (id === 'dse-2023-a' && [102, 107].includes(page.number)) images.push('reading-motion/table-23a-' + page.number + '.webp');
        return {number: page.number, images, raw: page.text,
          text: page.richBody.flatMap(row => row.runs.map(run => run.text)).join('').replace(/\s+/g, '')};
      });
      Object.assign(report, await dialog.evaluate(throughBook, expected, {timeout: 120000}));
    }
    const calls = (await log()).calls;
    calls.forEach(ticket => checkMark(ticket, ticket.args.p_question));
    assert.deepEqual(calls.map(t => t.args.p_question), [first, last, numbers[1], ...numbers.slice(1, -1)]);
    await close();
    assert.deepEqual(await answers(), empty);
    assert.equal(await status(), initial);
    assert.deepEqual((await log()).writes, []);
    await p.setViewportSize({width: 390, height: 844});
    await open();
    await click('resume');
    await at(last);
    assert.equal(await pos(), report.boards + ' / ' + report.boards);
    await p.emulateMedia({reducedMotion: 'no-preference'});
    await p.waitForFunction(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
    await dialog.evaluate(playback);
    await p.emulateMedia({reducedMotion: 'reduce'});
    await p.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
    await click('learn');
    await chapter(1);
    await at(numbers[1]);
    await click('prev');
    await at(first);
    assert.equal(await action('next').innerText(), '下一題');
    if (!pilot) {
      assert.equal(await dialog.locator('.summary-sheet details').count(), 0);
      await click('read-all');
      assert.equal(await pos(), 'P' + book.questions[0].pages[0] + '.1');
      await click('back');
    }
    await click('next');
    await at(numbers[1]);
    assert.match(await pos(), /^01 \/ /);
    await click('paper');
    assert.equal(await dialog.locator('.paper aside').count(), 0);
    await click('back');
    await sourceLink();
    await close();
    assert.deepEqual(await answers(), empty);
    assert.equal(await status(), initial);
    assert.deepEqual((await log()).writes, []);

    // The per-question action still requires a complete response. Local draft
    // text appears there only, even if the whole course reopens afterwards.
    const tickets = (await log()).calls.length;
    await lesson(free).evaluate(b => b.click());
    assert.equal(await p.locator('dialog[open]').count(), 0);
    const compound = exam.questions.find(q => q.parts?.length > 1);
    if (compound) {
      const one = p.locator('[data-question="' + compound.number + '"] [data-answer-part]').first();
      await one.evaluate(el => {
        if (el.type === 'radio' || el.type === 'checkbox') el.checked = true;
        else if (el.tagName === 'SELECT') el.selectedIndex = 1;
        else el.value = 'partial';
        el.dispatchEvent(new Event('change', {bubbles:true}));
      });
      await lesson(compound.number).evaluate(b => b.click());
      assert.equal(await p.locator('dialog[open]').count(), 0);
    }
    assert.equal((await log()).calls.length, tickets);
    const input = p.locator('[data-question="' + free + '"] textarea[data-answer-part]').first();
    const marker = 'Local test <draft>';
    await input.evaluate((el, text) => {
      el.value = text;
      for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, {bubbles: true}));
    }, marker);
    await p.evaluate(() => window.readingQA.enhanced = true);
    await lesson(free).evaluate(b => b.click());
    await at(free);
    checkMark((await log()).calls.at(-1), free);
    assert.equal(await dialog.locator('.lesson-watermark span').count(), 10);
    assert.equal(await dialog.locator('[data-action=questions]').count(), 0);
    await click('paper');
    assert((await dialog.locator('.paper aside').textContent()).includes(marker));
    await click('back');
    await close();
    await open();
    await chapter(numbers.indexOf(free));
    await at(free);
    await click('paper');
    assert.equal(await dialog.locator('.paper aside').count(), 0);
    assert(!(await dialog.locator('.paper').textContent()).includes(marker));
    await close();
    assert.equal(await input.inputValue(), marker);
    assert(!(await log()).writes.includes('submit'));
    const beforeExam = (await log()).calls.length;
    await p.evaluate(id => {
      history.pushState({}, '', '?view=full-exam&article=' + id);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }, id);
    await p.locator('[data-view="exercise"].full-exam-active').waitFor();
    assert(!await all.isVisible());
    await all.evaluate(b => b.click());
    assert.equal(await p.locator('[data-b1-lesson]:visible').count(), 0);
    assert.equal(await p.locator('dialog[open]').count(), 0);
    assert.equal((await log()).calls.length, beforeExam);
    assert.deepEqual(failures, []);
    console.log(browser.browserType().name(), id, 'PASS', report);
  } catch (e) {
    console.error(id, failures, (await p.locator('body').innerText()).slice(-420), await p.locator('[data-motion-status],.deep-loading').allTextContents(),
      await dialog.locator('.qid,.ml-index span,.course-status').allTextContents());
    throw e;
  } finally {
    await ctx.close();
  }
}

async function main() {
  const {prepareTranslation} = await import('../dse-reading-translations.mjs');
  const {revision} = await import('../../reading-motion/revision.mjs');
  const {revisions} = await import('../../reading-motion/sections.mjs');
  const papers = [2023, 2024, 2025].flatMap(year => ['a', 'b1', 'b2'].map(section => 'dse-' + year + '-' + section));
  const subset = [...flags].filter(f => f.startsWith('dse-'));
  for (const id of subset) assert(papers.includes(id), id);
  const engines = flags.has('--both') ? [chromium, webkit] : [flags.has('--webkit') ? webkit : chromium];
  for (const engine of engines) {
    const browser = await engine.launch({headless: true});
    try {
      for (const id of subset.length ? subset : papers) {
        const hash = id === pilotId ? revision : revisions[id];
        assert.match(hash, /^[a-f0-9]{64}$/);
        if (!flags.has('--cdn')) assert(fs.existsSync(path.join(staged, 'v1', hash + '.json')), 'Missing staged course for ' + id);
        await exercise(browser, id, hash, prepareTranslation);
      }
    } finally {
      await browser.close();
    }
  }
}
main().catch(e => {console.error(e); process.exitCode = 1});
