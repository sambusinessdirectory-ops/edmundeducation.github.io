import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const { chromium } = require(playwrightPath);
const ledger = JSON.parse(fs.readFileSync(new URL('../paper3/2015-b2/stage4-evidence-ledger.json', import.meta.url), 'utf8'));
const base = process.env.STAGE4_BASE_URL || 'http://127.0.0.1:8771/paper3/2015-b2/';
const output = new URL('../tmp/stage4-target-audit.json', import.meta.url);

const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1600,height:1000}});
const errors = [];
page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
await page.goto(`${base}?stage4-target-audit=${Date.now()}`, {waitUntil:'networkidle'});

const sourceAudit = await page.evaluate(sources => sources.map(source => ({
  id:source.id,
  selector:source.sectionSelector,
  count:document.querySelectorAll(source.sectionSelector).length
})), ledger.sources);

const textUnits = ledger.units.filter(unit => unit.targetKind === 'text');
const visualUnits = ledger.units.filter(unit => unit.targetKind === 'visual');
const textAudit = await page.evaluate(units => {
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-')
    .replace(/\u00a0/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const ordered = (tokens, haystack) => {
    let at = 0;
    for (const token of tokens) {
      at = haystack.indexOf(token, at);
      if (at < 0) return false;
      at += token.length;
    }
    return true;
  };
  const describe = element => {
    if (!element) return null;
    const bits = [element.tagName.toLowerCase()];
    if (element.id) bits.push(`#${element.id}`);
    if (element.classList.length) bits.push(`.${[...element.classList].join('.')}`);
    return bits.join('');
  };
  return units.map(unit => {
    let roots = [];
    try { roots = [...document.querySelectorAll(unit.scopeSelector)]; }
    catch (error) { return {id:unit.id,scopeSelector:unit.scopeSelector,status:'invalid-selector',error:String(error)}; }
    if (!roots.length) return {id:unit.id,scopeSelector:unit.scopeSelector,status:'missing-scope'};
    const needle = normalize(unit.exactPhrase);
    const tokens = needle.split(' ').filter(Boolean);
    const candidates = [];
    for (const root of roots) {
      const elements = [root, ...root.querySelectorAll('*')];
      for (const element of elements) {
        if (element.matches('.translation,[lang="zh-Hant"],script,style') || element.closest('.translation')) continue;
        const value = normalize(element.textContent);
        if (!value || !tokens.length) continue;
        const mode = value.includes(needle) ? 'contiguous' : ordered(tokens, value) ? 'ordered' : null;
        if (mode) {
          const rank = element.matches('p[lang="en"],h1,h2,h3,h4,td,th,caption,small,figcaption,.browser-bar,.browser-strip,.source-end') ? 0
            : element.matches('span,b,strong,em,i') ? 1 : 2;
          candidates.push({element,value,mode,rank});
        }
      }
    }
    candidates.sort((a,b) => a.rank - b.rank || a.value.length - b.value.length);
    const bestRank = candidates[0]?.rank;
    const bestLength = candidates[0]?.value.length;
    const best = candidates.filter(item => item.rank === bestRank && item.value.length === bestLength);
    return {
      id:unit.id, scopeSelector:unit.scopeSelector, status:!candidates.length?'missing':best.length===1?'matched':'ambiguous',
      matchMode:best[0]?.mode || null, candidateCount:candidates.length, bestCount:best.length,
      best:best.slice(0,5).map(item => ({element:describe(item.element),text:item.element.textContent.trim().replace(/\s+/g,' ').slice(0,240)}))
    };
  });
}, textUnits);

const visualAudit = await page.evaluate(units => units.map(unit => {
  if (!unit.targetSelector) return {id:unit.id,status:'missing-selector',targetSelector:null,count:0};
  try {
    const targets = [...document.querySelectorAll(unit.targetSelector)];
    return {
      id:unit.id,
      targetSelector:unit.targetSelector,
      status:targets.length ? 'matched' : 'missing',
      count:targets.length,
      targets:targets.slice(0,12).map(element => ({
        tag:element.tagName.toLowerCase(),
        text:(element.textContent || '').trim().replace(/\s+/g,' ').slice(0,180)
      }))
    };
  } catch (error) {
    return {id:unit.id,status:'invalid-selector',targetSelector:unit.targetSelector,count:0,error:String(error)};
  }
}), visualUnits);

const report = {
  base,
  sourceAudit,
  textUnits:textUnits.length,
  visualUnits:visualUnits.length,
  matched:textAudit.filter(item => item.status === 'matched').length,
  ordered:textAudit.filter(item => item.matchMode === 'ordered').length,
  ambiguous:textAudit.filter(item => item.status === 'ambiguous'),
  missing:textAudit.filter(item => item.status === 'missing' || item.status === 'missing-scope' || item.status === 'invalid-selector'),
  visualMatched:visualAudit.filter(item => item.status === 'matched').length,
  visualMissing:visualAudit.filter(item => item.status !== 'matched'),
  visual:visualAudit,
  all:textAudit,
  errors
};

fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
await browser.close();

assert.deepEqual(errors, []);
assert.deepEqual(report.visualMissing, []);
console.log(JSON.stringify({
  sourceAudit,
  textUnits:report.textUnits,
  visualUnits:report.visualUnits,
  matched:report.matched,
  ordered:report.ordered,
  ambiguous:report.ambiguous.length,
  missing:report.missing.length,
  visualMatched:report.visualMatched,
  visualMissing:report.visualMissing.length,
  output:output.pathname
}, null, 2));
