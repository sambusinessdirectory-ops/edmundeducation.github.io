const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {chromium} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const origin = process.env.CURATION_ORIGIN || 'http://127.0.0.1:8815';
const root = path.resolve(__dirname, '../..');
const source = fs.readFileSync(path.join(root, 'paper3/2014-b2/super-curation-stage4-data.js'), 'utf8');
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const data = sandbox.window.EDMUND_2014_B2_CURATION_STAGE4;

const canonical = value => String(value)
  .normalize('NFKC')
  .replace(/(?<=\p{L})[123](?=\s)/gu, '')
  .replace(/[’‘]/g, "'")
  .replace(/[¹²³]/g, '')
  .replace(/[–—−]/g, '-')
  .toLocaleLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
  .replace(/\s+/g, ' ');
(async () => {
  assert.equal(data.inventory.length, 11);
  assert.equal(data.records.length, 163);
  assert.equal(data.routeSteps.length, 7);
  assert.equal(data.sequence.length, 170);
  assert.equal(data.evidence.length, 171);
  assert.equal(data.counts.auditEvidenceRecords, 174);
  assert.equal(Object.keys(data.recordMappings).length, 171);
  assert.equal(Object.values(data.recordMappings).filter(ids => ids.length).length, 171);
  assert.deepEqual([...data.excludedBoilerplateEvidenceIds].sort(), ['p11-neelay-email-010','p11-neelay-email-011','p11-neelay-email-012']);
  assert.equal(data.records.filter(record => ['interface-label','publication-note','publication-code','page-number','provider-watermark'].includes(record.kind)).length, 0);
  assert.equal(data.records.filter(record => /THIS IS THE LAST PAGE|Sources of materials used in this paper|2014-DSE-ENG LANG 3-B2-DF-11|Provided by dse\.life/.test(record.excerpt)).length, 0);
  assert.equal(data.sequence[0], 'route-task-a-podcast-notes');
  assert.equal(data.sequence.indexOf('p07-virtual-jungle-u001') < data.sequence.indexOf('p04-online-today-u001'), true);
  assert.equal(data.sequence.indexOf('p09-squeers-letter-u001') < data.sequence.indexOf('p09-telegraph-u001'), true);
  assert.equal(new Set(data.sequence).size, data.sequence.length);
  assert.equal(new Set(data.records.map(record => record.id)).size, data.records.length);
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:1600, height:1000}});
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  try {
    await page.goto(`${origin}/paper3/2014-b2/index.html`, {waitUntil:'networkidle'});
    const sourceText = {};
    for (const item of data.inventory) {
      const locator = page.locator(item.selector);
      assert.equal(await locator.count(), 1, `${item.id}: source selector must identify one native document`);
      sourceText[item.id] = canonical(await locator.evaluate(root => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const text = [];
        let node;
        while ((node = walker.nextNode())) {
          if (node.parentElement.closest('.translation')) continue;
          text.push(node.textContent);
        }
        return text.join(' ');
      }));
    }
    const misses = [];
    for (const route of data.routeSteps) {
      const target = page.locator(route.targetSelector);
      if (await target.count() !== 1) misses.push({id:route.id, reason:'route-target-selector', selector:route.targetSelector});
    }
    for (const record of data.records) {
      const target = page.locator(record.targetSelector);
      if (await target.count() !== 1) {
        misses.push({id:record.id, sourceId:record.sourceId, excerpt:record.excerpt, reason:'target-selector', selector:record.targetSelector});
        continue;
      }
      if (record.targetKind === 'visual' || record.targetKind === 'scan-only') continue;
      const targetText = canonical(await target.evaluate(root => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const text = [];
        let node;
        while ((node = walker.nextNode())) {
          if (node.parentElement.closest('.translation')) continue;
          text.push(node.textContent);
        }
        return text.join(' ');
      }));
      const segments = record.matchSegments.map(canonical);
      const haystack = record.targetSelector === record.sourceSelector ? sourceText[record.sourceId] : targetText;
      const matched = segments.filter(segment => haystack.includes(segment));
      if (!segments.length || matched.length !== segments.length) {
        misses.push({id:record.id, sourceId:record.sourceId, excerpt:record.excerpt, segments, matched});
      }
    }
    const report = {
      version:data.version,
      sourceHash:data.sourceHash,
      sources:data.inventory.length,
      units:data.records.length,
      routeSteps:data.routeSteps.length,
      totalSteps:data.sequence.length,
      evidenceRecords:data.evidence.length,
      auditEvidenceRecords:data.counts.auditEvidenceRecords,
      mappedEvidenceRecords:Object.values(data.recordMappings).filter(ids => ids.length).length,
      excludedBoilerplateEvidenceIds:data.excludedBoilerplateEvidenceIds,
      textRecords:data.records.filter(record => record.targetKind === 'text').length,
      visualRecords:data.records.filter(record => record.targetKind === 'visual').length,
      textRecordsWithAtLeastOneNativeMatch:data.records.filter(record => record.targetKind === 'text').length - misses.length,
      misses,
      pageErrors
    };
    const output = path.join(root, 'outputs/2014-b2-part4');
    fs.mkdirSync(output, {recursive:true});
    fs.writeFileSync(path.join(output, 'stage4-dom-target-audit.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    assert.equal(pageErrors.length, 0, 'native reader emitted page errors');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
