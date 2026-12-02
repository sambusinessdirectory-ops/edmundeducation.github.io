#!/usr/bin/env node
import fs from 'node:fs';

const page = Number(process.argv[2]);
if (!Number.isInteger(page) || page < 1 || page > 18) throw new Error('Usage: update-2023-b2-layout-page.mjs <1-18>');
const bundlePath = 'paper3/2023-b2/curation/reference/layout.js';
const fragmentPath = `tools/paper3/layouts/2023-b2-page-${String(page).padStart(2,'0')}.html`;
const source = fs.readFileSync(bundlePath, 'utf8');
const marker = '];const referenceShell23=';
const boundary = source.indexOf(marker);
if (!source.startsWith('const nativePages23=') || boundary < 0) throw new Error('Unexpected layout bundle format');
const pages = JSON.parse(source.slice('const nativePages23='.length, boundary + 1));
const kind = page <= 10 ? 'data' : 'qab';
const label = page <= 10 ? `Data File · 第 ${page} 頁` : `Question-Answer Book · 第 ${page - 10} 頁`;
const originalPage = page <= 10 ? page + 33 : page + 15;
const fragment = fs.readFileSync(fragmentPath, 'utf8').trim().replaceAll('src="assets/', 'src="reference/assets/');
pages[page - 1] = `<article class="paper-page verified-reconstruction" id="page-${page}" data-kind="${kind}"><header><span>${label}</span><label><input type="checkbox" data-read="${page}"> 已讀</label></header><div class="native-document" lang="en"><div class="native-label">原生文字重建</div>${fragment}\n</div><details class="reference-scan"><summary>核對原卷影像</summary><figure class="facsimile"><img src="reference/assets/page-${String(page).padStart(2,'0')}.webp" alt="${page <= 10 ? 'Data File' : 'Question-Answer Book'} original page ${originalPage}" loading="lazy"><figcaption>原卷影像供核對文字和版面</figcaption></figure></details></article>`;
fs.writeFileSync(bundlePath, `const nativePages23=${JSON.stringify(pages)}${source.slice(boundary + 1)}`);
console.log(`Updated native page ${page} from ${fragmentPath}`);
