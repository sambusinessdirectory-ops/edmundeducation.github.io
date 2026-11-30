import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = path.join(root, 'paper3/2012-b2/index.html');
const layoutPath = path.join(root, 'tools/paper3/layouts/2012-b2-page-09.html');
const sourceTextPath = path.join(root, 'paper3/2012-b2/source-text.json');
const acknowledgement = 'Sources of materials used in this paper will be acknowledged in the Examination Report and Question Papers published by the Hong Kong Examinations and Assessment Authority at a later stage.';

const layout = fs.readFileSync(layoutPath, 'utf8').trim();
let html = fs.readFileSync(indexPath, 'utf8');
const pagePattern = /<section class="recreated-page commons-website"[\s\S]*?<\/section>/;
const match = html.match(pagePattern);
if (!match) throw new Error('2012 page-9 native reconstruction was not found in index.html.');
if ((html.match(/class="recreated-page commons-website"/g) || []).length !== 1) {
  throw new Error('Expected exactly one Cultural Commons native reconstruction.');
}
html = html.replace(pagePattern, layout)
  .replace('super-curation.css?v=2012b2p1v1', 'super-curation.css?v=2012b2p4v1')
  .replace('super-curation.js?v=2012b2p1v1', 'super-curation.js?v=2012b2p4v1');
fs.writeFileSync(indexPath, html);

const pages = JSON.parse(fs.readFileSync(sourceTextPath, 'utf8'));
const pageNine = pages.find(page => page.leaf === 9);
if (!pageNine) throw new Error('Reader page 9 is missing from source-text.json.');
if (!pageNine.text.includes(acknowledgement)) pageNine.text = `${pageNine.text}\n${acknowledgement}`;
fs.writeFileSync(sourceTextPath, JSON.stringify(pages, null, 2) + '\n');

console.log('Synchronized the verified page-9 acknowledgement and Stage 4 cache versions.');
