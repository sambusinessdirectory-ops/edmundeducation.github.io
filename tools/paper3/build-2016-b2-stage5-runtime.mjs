/* Deterministic local-review runtime builder.
 * Baseline d434c49d800bb289b031609f696e857373128648; governed source evidence is
 * embedded in the two Stage 5 inputs. This script does not publish or deploy. */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'../..');
const sources=[
  'tools/paper3/2016-b2/source/super-curation-stage5-data.js',
  'tools/paper3/2016-b2/source/super-curation-stage5.js'
];
const payload=sources.map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n');
const output=path.join(root,'paper3/2016-b2/stage5-runtime.js.gz');
fs.writeFileSync(output,zlib.gzipSync(Buffer.from(payload),{level:9,mtime:0}));
console.log(`${path.relative(root,output)} · ${fs.statSync(output).size} bytes`);
