#!/usr/bin/env node
/* node tools/paper3/test-b1-full.cjs BASE_URL OUTPUT_DIR [YEAR ...]
 * Requires Playwright Chromium and WebKit. Each run opens a fresh context.
 * Set BROWSERS=chromium or BROWSERS=webkit to retry one engine.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const playwright = require('playwright');

// Stage lengths read independently from the original standalone releases.
const expected = {
  2012:[64,12,133,171,185], 2013:[81,13,201,205,202], 2015:[76,13,160,319,287],
  2016:[70,12,125,165,203], 2017:[98,12,144,221,190], 2019:[80,16,358,269,151],
  2020:[128,15,306,267,219],
  2021:[82,14,191,246,263], 2022:[62,12,142,262,211], 2023:[49,14,173,311,221],
  2024:[78,16,175,238,204], 2025:[60,15,176,280,238]
};
const message = error => String(error?.message || error).slice(0,450).replace(/data:[^\s]+/g,'[data URI]');
const round = t => Math.round(t * 1000) / 1000;

async function checkAudio(page) {
  const play = page.locator('button.curation-player-play, button.audio-play');
  await play.waitFor({state:'visible'});
  const origin = await page.evaluate(() => B1.stages[2][0].playbackStart);
  // WebKit uses an AudioBufferSourceNode clock for 2012 and 2025. Its
  // source <audio> tag only stores the bytes and remains paused by design.
  await page.waitForFunction(start => {
    const m = B1Audio.media || document.querySelector('#audio-element');
    return m && (m.error || (m.readyState >= 1 && !m.seeking && Math.abs(m.currentTime - start) < 0.2));
  }, origin);
  const media = () => page.evaluate(start => {
    const m = B1Audio.media || document.querySelector('#audio-element');
    return {t:m.currentTime, paused:m.paused, error:m.error?.code || 0,
      clock:m.played ? 'HTMLMediaElement' : 'AudioContext',
      ready:!m.played || m.duration > start, muted:!!m.muted || m.volume===0,
      played:!m.played ? m.currentTime-start : m.played.length ?
        m.played.end(m.played.length-1) - m.played.start(m.played.length-1) : 0 };
  },origin);
  const initial = await media();
  assert.equal(initial.error,0,'Media load error');
  assert.ok(initial.paused && initial.ready,'Expected loaded, paused recording');
  await play.click();
  await page.waitForFunction(start => {
    const m = B1Audio.media || document.querySelector('#audio-element');
    return m.error || (!m.paused && !m.seeking && m.currentTime >= start + 2.1 &&
      (!m.played || (m.played.length && m.played.end(m.played.length-1) - m.played.start(m.played.length-1) >= 2)));
  }, origin);
  const running = await media();
  assert.ok(!running.muted && !running.error && !running.paused,'Recording failed to play');
  await play.click();
  await page.waitForFunction(() => (B1Audio.media || document.querySelector('#audio-element')).paused);
  const paused = await media();
  assert.ok(!paused.error && paused.t >= origin+2 && paused.played >= 2,'Missing playback interval');
  return {clock:paused.clock, start:round(initial.t), pausedAt:round(paused.t), played:round(paused.played)};
}

async function checkLesson(browser, engine, base, year) {
  const target = new URL('/paper3/'+year+'-b1/curation/',base);
  target.searchParams.set('lessonQA',Date.now()+'-'+engine);
  const start = Date.now();
  const result = {year:+year, engine, url:target.href, passed:false, checked:[], errors:[]};
  const context = await browser.newContext({
    viewport:{width:1440,height:960}, reducedMotion:'reduce', serviceWorkers:'block'
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.setDefaultNavigationTimeout(60000);
  page.on('pageerror',error => result.errors.push('Page error: '+message(error)));
  await context.route('**/*',route => {
    const method = route.request().method();
    if (method === 'GET' || method === 'HEAD') return route.continue();
    result.errors.push('Blocked '+method+' request');
    return route.abort();
  });
  let action = 'open';
  try {
    const response = await page.goto(target.href,{waitUntil:'domcontentloaded'});
    result.status = response?.status();
    assert.ok(response?.ok(),'HTTP status '+result.status);
    action = 'wait for lesson';
    await page.waitForFunction(() => window.B1?.stages?.length && window.B1Audio &&
      document.querySelector('#next') && document.querySelector('#toggle'),null,{timeout:60000});
    result.sha256 = await page.evaluate(() => document.documentElement.dataset.b1Release);
    assert.equal(result.sha256,require('./b1-lessons.json')[year].sha256);
    result.title = await page.title();
    assert.ok(result.title.includes(year+' B1'),'Unexpected lesson title');
    result.counts = await page.evaluate(() => B1.stages.map(list => list.length));
    assert.deepEqual(result.counts,expected[year]);
    const nav = n => page.locator('button[data-stage="'+n+'"], button[data-stage-btn="'+n+'"]');
    if (!await nav(1).isVisible()) await page.locator('#toggle').click();
    const position = (stage,index) => page.waitForFunction(([s,i]) =>
      window.B1.stage === s && window.B1.index === i &&
      document.querySelector('#lesson h2')?.textContent.trim() === B1.stages[s-1][i].title.trim(),
      [stage,index]);
    const next = page.locator('#next'), back = page.locator('#back, #prev');
    for (let n=1;n<=5;n++) {
      action = 'stage '+n+' entry';
      await nav(n).click();
      await position(n,0);
      await page.locator('#lesson h2').waitFor({state:'visible'});
      if(n === 3) {
        action = 'stage 3 playback';
        result.audio = await checkAudio(page);
      } else {
        action = 'stage '+n+' forward';
        await next.click();
        await position(n,1);
        action = 'stage '+n+' back';
        await back.click();
        await position(n,0);
      }
      result.checked.push(n);
    }
    await page.waitForTimeout(150);
  } catch(error) {
    result.errors.push(action+': '+message(error));
  } finally {
    await context.close();
  }
  result.elapsedMs = Date.now()-start;
  result.passed = !result.errors.length && result.checked.length === 5;
  return result;
}

async function main() {
  const [input,output,...params] = process.argv.slice(2);
  if (!input || !output) throw Error('Usage: node tools/paper3/test-b1-full.cjs BASE_URL OUTPUT_DIR [YEAR ...]');
  const base = new URL(input);
  assert.ok(['http:','https:'].includes(base.protocol) && !base.username && !base.password,
    'Provide a public HTTP(S) base URL');
  const years = params.length ? [...new Set(params.flatMap(p => p.split(',')))] : Object.keys(expected);
  const engines = [...new Set((process.env.BROWSERS || 'chromium,webkit').split(','))];
  for(const year of years) assert.ok(Object.hasOwn(expected,year),'Unsupported year '+year);
  for(const engine of engines) assert.ok(['chromium','webkit'].includes(engine),'Unknown engine '+engine);
  fs.mkdirSync(output,{recursive:true});
  let failures = 0;
  for(const engine of engines) {
    const browser = await playwright[engine].launch({headless:true,timeout:60000});
    try {
      const pending = [...years];
      await Promise.all(Array.from({length:3},async()=>{
        while(pending.length){
        const year=pending.shift();
        const result = await checkLesson(browser,engine,base,year);
        fs.writeFileSync(path.join(output,'lesson-'+year+'-'+engine+'.json'),JSON.stringify(result,null,2)+'\n');
        console.log(engine,year,result.passed?'PASS':'FAIL',result.counts?.join('/') || '-',
          result.audio ? result.audio.played+'s' : '-',result.errors.join(' | '));
        if(!result.passed) failures++;
        }
      }));
    } finally {
      await browser.close();
    }
  }
  if(failures) process.exitCode = 1;
}
main().catch(error => { console.error(message(error)); process.exitCode = 1; });
