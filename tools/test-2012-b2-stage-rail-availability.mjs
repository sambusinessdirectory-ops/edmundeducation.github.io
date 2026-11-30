import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = file => fs.readFileSync(file, 'utf8');
const root = new URL('../paper3/2012-b2/', import.meta.url);
const files = {
  data: read(new URL('super-curation-data.js', root)),
  stage2: read(new URL('super-curation-stage2.js', root)),
  stage3: read(new URL('super-curation-stage3.js', root)),
  stage4: read(new URL('super-curation-stage4.js', root)),
  index: read(new URL('index.html', root))
};

for (const [name, source] of Object.entries(files)) {
  assert.equal(source.includes('未實作'), false, `${name} must not advertise a completed stage as unimplemented`);
}

for (const stage of ['podcast', 'data', 'writing']) {
  assert.match(files.data, new RegExp(`id: '${stage}'[^\\n]+enabled: true`), `Stage 1 rail must enable ${stage}`);
}

for (const [name, source] of Object.entries({stage2: files.stage2, stage3: files.stage3})) {
  for (const stage of ['data', 'writing']) {
    assert.match(source, new RegExp(`data-stage="${stage}"(?![^>]*disabled)[^>]*>[\\s\\S]*?可選擇`), `${name} rail must enable ${stage}`);
  }
}
assert.match(files.stage4, /data-stage="writing"(?![^>]*disabled)[^>]*>[\s\S]*?可選擇/, 'Stage 4 rail must enable Stage 5');

for (const version of ['2012b2p1v2', '2012b2p5v17']) {
  assert.ok(files.index.includes(version), `index must publish cache version ${version}`);
}

console.log('2012 B2 stage rails expose all five completed stages.');
