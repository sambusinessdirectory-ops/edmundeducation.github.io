import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const target = path.join(root, 'paper3/2020-b2/source-text.json');
const pages = JSON.parse(fs.readFileSync(target, 'utf8'));
const byLeaf = new Map(pages.map(page => [page.leaf, page]));

function replace(leaf, before, after) {
  const page = byLeaf.get(leaf);
  if (!page?.text.includes(before)) throw new Error(`Leaf ${leaf} is missing the expected source text: ${before}`);
  page.text = page.text.replace(before, after);
}

replace(5,
  'In attendanceMs Ellen Ochoa · Ms Sunita Chawla · Mr Scotty Wong · Mr Bowie Ma',
  'In attendanceMs Ellen Ochoa — Director of Star Pod · Ms Sunita Chawla — Senior Instructor and Course Organiser · Mr Scotty Wong — Engineer and head of technical support · Mr Bowie Ma — Manager of Star Pod Adventure Camp');
replace(8, 'fulfill their dreams', 'fulfil their dreams');
replace(11,
  'THIS IS THE LAST PAGE OF THE PART B2 DATA FILE',
  'THIS IS THE LAST PAGE OF THE PART B2 DATA FILE\nSources of materials used in this paper will be acknowledged in the HKDSE Question Papers booklet published by the Hong Kong Examinations and Assessment Authority at a later stage.');

fs.writeFileSync(target, JSON.stringify(pages));
console.log('Synchronized 2020 B2 Stage 4 source-text leaves 5, 8 and 11.');
