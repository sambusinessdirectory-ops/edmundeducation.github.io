/** Run after building the combined audio manifest. Keep public URLs as literals for Pages. */
import {readFileSync, writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const file = 'speaking-impromptu-hkpf-audio-manifest.js';
const source = readFileSync(file, 'utf8');
const scripts = readFileSync('speaking-impromptu-hkpf-scripts.js', 'utf8');
const marker = 'window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_TIMINGS = Object.freeze({';
function readTimings(text) {
  const window = {};
  runInNewContext(scripts + '\n' + text, {window});
  return window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_TIMINGS;
}

// Unsigned 5-bit groups, bit 5 means another group follows.
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function encode(value) {
  assert.ok(Number.isSafeInteger(value) && value >= 0);
  let result = '';
  while (value >= 32) {
    result += alphabet[32 + (value % 32)];
    value = Math.floor(value / 32);
  }
  return result + alphabet[value];
}

function restoreTimings(packed, alphabet) {
  const scripts = window.EDMUND_SPEAKING_IMPROMPTU_HKPF_SCRIPTS;
  const timings = {};
  for (const [title, data] of Object.entries(packed)) {
    let cursor = 0, end = 0;
    function next() {
      let value = 0, factor = 1, digit;
      do {
        digit = alphabet.indexOf(data[cursor++]);
        if (digit < 0) throw new Error('Invalid timing for ' + title);
        value += (digit % 32) * factor;
        factor *= 32;
      } while (digit >= 32);
      return value;
    }
    const words = scripts?.[title]?.match(/[A-Za-z0-9]+(?:[’'][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g);
    if (!words || words.length * 2 > data.length) continue;
    timings[title] = words.map(word => {
      const start = end + next();
      end = start + next();
      return [word, start / 1000, end / 1000];
    });
  }
  return Object.freeze(timings);
}

assert.ok(source.includes(marker), 'Expected an unpacked manifest');
const original = readTimings(source);
const packed = {};
for (const [title, rows] of Object.entries(original)) {
  let previous = 0;
  packed[title] = rows.map(([, start, end]) => {
    const from = Math.round(start * 1000), to = Math.round(end * 1000);
    const data = encode(from - previous) + encode(to - from);
    previous = to;
    return data;
  }).join('');
}
const output = source.slice(0, source.indexOf(marker)) +
  'window.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO_TIMINGS = (' + restoreTimings.toString() +
  ')(' + JSON.stringify(packed) + ', ' + JSON.stringify(alphabet) + ');\n';
const restored = readTimings(output);
for (const [title, rows] of Object.entries(original)) {
  assert.equal(rows.length, restored[title].length);
  rows.forEach(([word, start, end], index) => {
    const row = restored[title][index];
    assert.ok(word === row[0] && Math.abs(start-row[1]) < 1e-9 && Math.abs(end-row[2]) < 1e-9, title);
  });
}
writeFileSync(file, output);
console.log('Verified timing round trip. Bytes saved:', Buffer.byteLength(source)-Buffer.byteLength(output));
