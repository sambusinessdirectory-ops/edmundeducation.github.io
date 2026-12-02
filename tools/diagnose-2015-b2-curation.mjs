import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const base = process.argv[2] || 'http://127.0.0.1:8767';
const browser = await chromium.launch({headless: true});
const page = await browser.newPage({viewport: {width: 1600, height: 1000}});
page.on('console', message => console.log(`console:${message.type()}: ${message.text()}`));
page.on('pageerror', error => console.log(`pageerror: ${error.stack || error.message}`));
await page.goto(`${base}/paper3/2015-b2/?curation=1`, {waitUntil: 'networkidle'});
if (process.env.CURATION_FOCUS_DIAGNOSTIC === '1') {
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil: 'networkidle'});
  while (!(await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.getState().stageComplete))) {
    await page.locator('#curation-next').click();
  }
  await page.locator('#curation-next').click();
  await page.waitForTimeout(500);
  console.log('focus', await page.evaluate(() => {
    const debug = window.EDMUND_2015_B2_CURATION_DEBUG;
    const step = debug.categorySteps[0];
    const rect = document.querySelector(step.selector).getBoundingClientRect();
    return {scrollY, stepId: debug.getState().stepId, rect: {top: rect.top, bottom: rect.bottom}, viewport: innerHeight};
  }));
  await page.evaluate(() => document.querySelector(window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps[0].selector).scrollIntoView({block: 'center'}));
  console.log('focus2', await page.evaluate(() => {
    const step = window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps[0];
    const rect = document.querySelector(step.selector).getBoundingClientRect();
    return {scrollY, scrollHeight: document.documentElement.scrollHeight, bodyHeight: document.body.scrollHeight, rect: {top: rect.top, bottom: rect.bottom}, viewport: innerHeight};
  }));
  await page.evaluate(() => {
    const node = document.querySelector(window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps[0].selector);
    const rect = node.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + rect.top - window.innerHeight * 0.5);
  });
  console.log('focus3', await page.evaluate(() => {
    const step = window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps[0];
    const rect = document.querySelector(step.selector).getBoundingClientRect();
    return {scrollY, rect: {top: rect.top, bottom: rect.bottom}, viewport: innerHeight};
  }));
}
console.log(await page.evaluate(() => ({
  stage1: Boolean(window.EDMUND_2015_B2_CURATION),
  stage2: Boolean(window.EDMUND_2015_B2_CATEGORIZATION),
  debug: Boolean(window.EDMUND_2015_B2_CURATION_DEBUG),
  state: window.EDMUND_2015_B2_CURATION_DEBUG?.getState(),
  scripts: [...document.scripts].map(script => script.src).filter(Boolean)
})));
await browser.close();
