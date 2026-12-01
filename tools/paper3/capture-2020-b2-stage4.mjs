import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.HOME, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }

const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8768';
const output = path.resolve('docs/paper3/2020-b2-stage4-screenshots');
fs.mkdirSync(output, {recursive:true});
const browser = await playwright.chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:1900,height:1080}, deviceScaleFactor:1, reducedMotion:'reduce'});
const page = await context.newPage();

const shots = [
  {name:'01-minutes-chronology', sourceKey:'minutes', pattern:/Date: 30th March/, spotlight:true},
  {name:'02-minutes-task-a-approval', sourceKey:'minutes', pattern:/Ms Ochoa agreed with Ms Chawla/, spotlight:false},
  {name:'03-minutes-task-b-repair', sourceKey:'minutes', pattern:/silicon sealant would be used/, spotlight:false},
  {name:'04-minutes-rejected-financial', sourceKey:'minutes', pattern:/dire financial situation/, spotlight:true},
  {name:'05-minutes-task-c-final', sourceKey:'minutes', pattern:/Space Capsule only could be made available/, spotlight:false},
  {name:'06-old-tarkov-baseline', sourceKey:'tarkov-slide', pattern:/heading to LV-426/, spotlight:false},
  {name:'07-medical-incident-evidence', sourceKey:'medical-form', pattern:/About thirty seconds/, spotlight:true},
  {name:'08-feedback-accepted-update', sourceKey:'feedback', pattern:/needed to survive for a year/, spotlight:false},
  {name:'09-feedback-rejected-science', sourceKey:'feedback', pattern:/Totally disagree with the point about Science/, spotlight:true},
  {name:'10-locae-request', sourceKey:'locae-letter', pattern:/borrow the capsule from 23rd to 27th/, spotlight:false},
  {name:'11-mat-diagram-evidence', sourceKey:'mat-assessment', pattern:/water path from roof cracks/, spotlight:false},
  {name:'12-open-day-vip-evidence', sourceKey:'website', pattern:/VIP guests will have lunch/, spotlight:false},
  {name:'13-capsule-risk-evidence', sourceKey:'capsule-assessment', pattern:/difficult \/ impossible to replace/, spotlight:true},
  {name:'14-stage4-complete-bank', sourceKey:'capsule-assessment', pattern:/Sources of materials used/, spotlight:false, complete:true},
  {name:'15-multi-task-source-stamps', sourceKey:'minutes', pattern:/Space Capsule only could be made available/, spotlight:false, mode:'multi-task'},
  {name:'16-classification-audit-no-revision', sourceKey:'feedback', pattern:/Yes, agree/, spotlight:false, mode:'no-revision'},
  {name:'17-source-detour', sourceKey:'minutes', pattern:/feedback provided by last year/, spotlight:false, mode:'detour'},
  {name:'18-return-to-source', sourceKey:'minutes', pattern:/feedback provided by last year/, spotlight:false, mode:'return'},
  {name:'19-evidence-bank-revisit', sourceKey:'minutes', pattern:/Ms Ochoa agreed with Ms Chawla/, spotlight:false, mode:'bank-revisit'}
];

try {
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1&preview=stage4`, {waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().active === true);
  const inventory = [];
  for (const shot of shots) {
    const {name, sourceKey, pattern, spotlight} = shot;
    const source = pattern.source;
    const flags = pattern.flags;
    const id = await page.evaluate(({sourceKey, source, flags}) => {
      const expression = new RegExp(source, flags);
      return window.EDMUND_2020_B2_STAGE4_DEBUG.records.find(record => record.sourceKey === sourceKey && expression.test(record.heading))?.id || null;
    }, {sourceKey, source, flags});
    if (!id) throw new Error(`Screenshot record not found: ${name}`);
    await page.evaluate(({id, spotlight}) => {
      window.EDMUND_2020_B2_STAGE4_DEBUG.setSpotlight(spotlight);
      window.EDMUND_2020_B2_STAGE4_DEBUG.goById(id);
    }, {id, spotlight});
    if (shot.complete || shot.mode === 'bank-revisit') {
      await page.evaluate(() => {
        const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
        debug.goById(debug.records.at(-1).id);
        debug.next();
      });
    }
    if (shot.mode === 'detour') {
      await page.evaluate(() => {
        const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
        const route = debug.routes.find(item => item.id === 'minutes-feedback');
        debug.goById(route.fromId); debug.beginRoute(route.id);
      });
    }
    if (shot.mode === 'return') {
      await page.evaluate(() => {
        const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
        const route = debug.routes.find(item => item.id === 'minutes-feedback');
        debug.goById(route.fromId); debug.beginRoute(route.id); debug.returnRoute();
      });
    }
    if (shot.mode === 'bank-revisit') {
      await page.evaluate(() => {
        const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
        const id = debug.getState().bankIds.find(evidenceId => debug.records.find(record => record.id === evidenceId)?.task === 'A');
        document.querySelector('[data-bank-filter="A"]').click();
        debug.beginBankRevisit(id);
      });
    }
    await page.waitForTimeout(1000);
    const file = path.join(output, `${name}${spotlight ? '-spotlight' : '-no-spotlight'}.png`);
    await page.screenshot({path:file, fullPage:false});
    inventory.push({name, id, sourceKey, spotlight, mode:shot.mode || 'step', file:path.relative(process.cwd(), file)});
  }
  fs.writeFileSync(path.join(output, 'manifest.json'), `${JSON.stringify({viewport:{width:1900,height:1080}, screenshots:inventory}, null, 2)}\n`);
  console.log(`Captured ${inventory.length} Stage 4 screenshots in ${output}`);
} finally {
  await browser.close();
}
