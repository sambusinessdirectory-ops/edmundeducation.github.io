#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const siteDir = fileURLToPath(new URL("../", import.meta.url));
const bundlePath = "eddy-carrot-patch";
const bundleDir = path.join(siteDir, bundlePath);
const publicOrigin = "https://edmundeducation.com";
const gameUrl = `${publicOrigin}/eddy-carrot-patch/`;
const startGateScript = "start-gate.js";
const coverName = "homepage-eddys-farm-06d4a214d3ad.webp";
import {createHash} from "node:crypto";
const tests = [];
const test = (name, run) => tests.push({ name, run });
const read = (relativePath) => readFile(path.join(siteDir, relativePath), "utf8");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`(?:^|\\s)${escapeRegExp(name)}\\s*=\\s*(["'])(.*?)\\1`, "i"));
  return match?.[2] ?? null;
}

function normalisedPathname(value, baseUrl) {
  return new URL(value, baseUrl).pathname.replace(/\/{2,}/g, "/");
}
test("homepage prioritizes the lightweight Eddy cover immediately after the company logo", async () => {
  const homepage = await read("index.html");
  const cards = Array.from(homepage.matchAll(/<a\b[^>]*>/gi))
    .filter(({ 0: tag }) => (attribute(tag, "class") || "").split(/\s+/).includes("homepage-game-card"));
  assert.equal(cards.length, 1, "index.html must contain exactly one .homepage-game-card link");

  const cardTag = cards[0][0];
  assert.equal(
    normalisedPathname(attribute(cardTag, "href"), `${publicOrigin}/`),
    "/eddy-carrot-patch/",
    "the homepage game card must link to the public game directory"
  );
  assert.ok(attribute(cardTag, "aria-label")?.trim(), "the homepage game card needs an accessible name");

  const cardStart = cards[0].index;
  const cardEnd = homepage.indexOf("</a>", cardStart);
  assert.ok(cardEnd > cardStart, "the homepage game card must have a closing tag");
  const cardMarkup = homepage.slice(cardStart, cardEnd + 4);
  const covers = Array.from(cardMarkup.matchAll(/<img\b[^>]*>/gi));
  assert.equal(covers.length, 1, "the homepage card must keep one lightweight Game cover image");
  const coverTag = covers[0][0];
  assert.equal(attribute(coverTag, "id"), "homepageGameCover");
  assert.equal(attribute(coverTag, "src"), coverName);
  assert.equal(attribute(cardTag, "aria-label"), "Play Eddy's Farm");
  assert.equal(attribute(coverTag, "width"), "1200");
  assert.equal(attribute(coverTag, "height"), "676");
  const artwork = await readFile(path.join(siteDir, coverName));
  assert.equal(artwork.toString("ascii", 8, 12), "WEBP");
  assert.ok(artwork.length < 200000, "the homepage cover stays below 200 kB");
  assert.equal("homepage-eddys-farm-" + createHash("sha256").update(artwork).digest("hex").slice(0,12) + ".webp", coverName);
  assert.equal(attribute(coverTag, "loading"), "eager");
  assert.equal(attribute(coverTag, "fetchpriority"), "auto");
  assert.equal(homepage.split(coverName).length - 1, 2,
    "the optimized Eddy cover should appear once in preload and once in the visible card");
  assert.doesNotMatch(homepage, /assets\/eddy-game\//i, "no full-size game media may appear on the homepage");
  const companyPreload = homepage.indexOf('<link rel="preload" as="image" href="assets/homepage-optimized/company-logo.webp" fetchpriority="high">');
  const gamePreload = homepage.indexOf('<link rel="preload" as="image" href="' + coverName + '" fetchpriority="auto">');
  const backgroundVideoSchedule = homepage.indexOf("scheduleInitialBackgroundVideo();");
  assert.ok(companyPreload >= 0 && gamePreload > companyPreload,
    "the company logo must be discovered before the Eddy's Farm cover");
  assert.ok(backgroundVideoSchedule > gamePreload,
    "background video startup must remain after the two priority hero images");
  assert.doesNotMatch(homepage, /loadCoverLast|cover\.dataset\.src/,
    "Eddy's Farm must no longer wait until the page load event");
  assert.doesNotMatch(
    homepage,
    /<link\b[^>]*\brel\s*=\s*(["'])(?:preload|prefetch|prerender)\1[^>]*eddy-carrot-patch/i,
    "the homepage must never preload, prefetch or prerender the game"
  );

  const serviceWorker = await read("service-worker.js");
  assert.doesNotMatch(serviceWorker, /eddy-carrot-patch|assets\/eddy-game/i, "the PWA shell must not precache game files");
});

test("sitemap contains the canonical Eddy game URL exactly once", async () => {
  const sitemap = await read("sitemap.xml");
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1].trim());
  assert.equal(urls.filter((url) => url === gameUrl).length, 1);
});

const html = await read(bundlePath + "/index.html");
const gate = await read(bundlePath + "/start-gate.js");
const registry = JSON.parse(html.match(/<script type="application\/json" id="farmManifest">(.*?)<\/script>/s)[1]);

test("public farm is a small cover with integrity-pinned launch code",async()=>{
  assert.deepEqual((await readdir(bundleDir)).sort(), ["THREE-LICENSE.txt","arrival.webp","index.html","start-gate.js"]);
  assert.ok(Buffer.byteLength(html)+Buffer.byteLength(gate)<40000);
  const image = await readFile(path.join(bundleDir,"arrival.webp"));
  assert.equal(image.subarray(8,12).toString(),"WEBP");
  assert.ok(image.length<250000);
  assert.match(html, /<link rel="canonical" href="https:\/\/edmundeducation\.com\/eddy-carrot-patch\/">/);
  assert.match(html, /id="gameStartGate"/);
  assert.match(html, /src="\.\/arrival.webp"/);
  assert.doesNotMatch(html+gate,/eddie-farm\.html\?return=farm/);
  assert.match(html, /id="studentForm"/);
  assert.match(html, /autocomplete="current-password"/);
  assert.match(gate,/flashcard_student_login/);
  assert.match(html,/muted playsinline loop preload="none"/);
  assert.match(registry.preview.sha,/^[0-9a-f]{64}$/);
  assert.ok(registry.preview.bytes < 2000000);
  assert.ok(registry.hd.bytes < 5600000 && registry.hd.bytes>registry.preview.bytes);
  assert.match(gate,/ready=true;film\.pause/);
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=[^>]*>/gi)];
  assert.equal(scripts.length,1);
  assert.match(attribute(scripts[0][0],"src"),/^\.\/start-gate\.js\?v=[a-f0-9]{12}$/);
  assert.equal(attribute(scripts[0][0],"integrity"),"sha384-"+createHash("sha384").update(gate).digest("base64"));
  assert.doesNotMatch(html, /<link[^>]*\b(?:preload|prefetch|prerender)|<iframe|<canvas|data:image/i);
  assert.doesNotMatch(html+gate,/\b(?:candidate|rejected|playtest|debug|fixture|HONEYBRIDGE_FIXTURE)\b|file:\/\/|localhost|\/Users\/|\.blend\b|window\.(?:hb|farm|actors|film)\s*=/i);
});

test("all five playable characters, seven cats and five dog families have unique hashed packs",async()=>{
  const names=["Eddy","Celeste","Elsie","Noir","Phoebe"];
  const pets=["ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit",
    "bruno","scout","rex","otto","duke","coco","skye","poppy"];
  assert.deepEqual(Object.keys(registry.models).sort(),[...names,...pets].sort());
  assert.equal(registry.origin,"https://eddy-farm-honeybridge.edmundeducation.workers.dev");
  assert.ok(registry.art.length>=3);
  const initial=[registry.sculpt,...registry.art,...names.map(k=>registry.models[k])];
  for(const pack of [registry.motions,registry.effects,registry.icons])assert.deepEqual(Object.keys(pack).sort(),[...names].sort());
  const all=[...initial,...pets.map(k=>registry.models[k]),...Object.values(registry.motions),...Object.values(registry.effects),registry.runtime,registry.arrival,registry.preview,registry.hd,registry.sound,...Object.values(registry.icons)];
  assert.equal(new Set(all.map(p=>p.sha)).size,all.length);
  for(const p of all){
    assert.match(p.sha,/^[0-9a-f]{64}$/);
    assert.ok(Number.isSafeInteger(p.bytes)&&p.bytes>0&&p.bytes<24*1024**2);
  }
  assert.equal(registry.initial,initial.reduce((s,p)=>s+p.bytes,0));
  assert.ok(registry.initial+registry.runtime.bytes<32e6);
  for(const p of [registry.runtime,registry.arrival]){
    assert.equal(p.url,registry.origin+"/v1/"+p.sha+".js");
    assert.match(p.sri,/^sha384-[a-zA-Z0-9+/]{64}$/);
  }
  const mansion=await read("eddys-mansion/index.html");
  assert.ok(mansion.includes(registry.arrival.sri)&&mansion.includes(registry.arrival.url));
  assert.match(mansion,/\/eddy-carrot-patch\//);
  assert.match(mansion,/eddy-mansion-assets\.edmundeducation\.workers\.dev\/web\/\w{64}\.js/);
});

function simulatedBrowser(signals={}){
  const nodes={},scripts=[],events={};
  const getElementById=id=>nodes[id]??={
    textContent:id==="farmManifest"?JSON.stringify(registry):"",hidden:false,open:false,dataset:{},
    addEventListener(type,fn){events[id+":"+type]=fn},
    showModal(){this.open=true},close(){this.open=false},focus(){}
  };
  const window={matchMedia(){return {matches:signals.coarsePointer===true}}};
  const document={getElementById,documentElement:{},body:{dataset:{}},head:{appendChild(s){scripts.push(s)}},createElement(){return {}},querySelectorAll(){return []}};
  const storage={getItem(){return null}};
  vm.runInNewContext(gate,{window,document,localStorage:storage,sessionStorage:storage,
    navigator:{connection:signals.connection,userAgent:signals.userAgent||"desktop",userAgentData:{mobile:signals.userAgentDataMobile},maxTouchPoints:signals.maxTouchPoints||0},
    setTimeout(){},clearTimeout(){}},{timeout:1000});
  return {nodes,scripts,window,document,click:id=>events[id+":click"]()};
}

test("cancel does not fetch anything, retry uses the same integrity, cover waits for first draw",async()=>{
  const {click,nodes,scripts,window,document}=simulatedBrowser({userAgent:"Macintosh",coarsePointer:true,maxTouchPoints:5});
  assert.equal(scripts.length,0);
  click("gameStartButton");assert.ok(nodes.mobileDataWarning.open);
  click("mobileDataCancel");assert.ok(!nodes.mobileDataWarning.open);
  assert.equal(scripts.length,0);
  click("gameStartButton");click("mobileDataContinue");
  assert.equal(scripts.length,1);assert.equal(scripts[0].src,"/supabase-config.js");
  const tick=()=>new Promise(ok=>setImmediate(ok));
  scripts[0].onload();await tick();
  assert.equal(scripts[1].src,registry.runtime.url);assert.equal(scripts[1].integrity,registry.runtime.sri);
  scripts[1].onerror();await tick();
  assert.equal(scripts[2].src,registry.runtime.url.replace("/v1/","/r2/v1/"));assert.equal(scripts[2].integrity,registry.runtime.sri);
  scripts[2].onload();await tick();
  window.__EDDY_PUBLIC_LOADER__.progress(registry.initial);window.__EDDY_PUBLIC_LOADER__.preparing();
  assert.ok(!nodes.gameStartGate.hidden);
  window.__EDDY_PUBLIC_LOADER__.markReady();
  assert.ok(nodes.gameStartGate.hidden);assert.equal(document.body.dataset.farmReady,"true");
  window.farmFail("graphics");assert.equal(nodes.gameStartGate.hidden,false);
});

test("mobile and data-saving users must confirm before any runtime request", async () => {
  const [html, gate] = await Promise.all([
    read(`${bundlePath}/index.html`),
    read(`${bundlePath}/${startGateScript}`)
  ]);
  for (const id of ["gameStartButton", "mobileDataWarning", "mobileDataContinue", "mobileDataCancel"]) {
    assert.match(html, new RegExp(`\\bid\\s*=\\s*(["'])${id}\\1`), `${id} is required`);
  }
  assert.match(gate, /connection\.saveData\s*===\s*true/, "Save-Data users must be warned");
  assert.match(gate, /type\s*===\s*["']cellular["']/, "known cellular connections must be warned");
  assert.match(gate, /likelyMobileDevice\(\)/, "mobile browsers without reliable connection type must fail safely to the warning");
  assert.match(gate, /if\s*\(!mobileDataConfirmed\s*&&\s*requiresMobileDataWarning\(\)\)/, "the warning must precede runtime start");
  assert.match(gate, /warningContinue\.addEventListener\(["']click["'][\s\S]*?mobileDataConfirmed\s*=\s*true[\s\S]*?beginRuntime\(\)/, "only Continue may approve mobile-data loading");
  assert.match(gate, /warningCancel\.addEventListener\(["']click["'],\s*closeWarning\)/, "Not now must close without starting");

  const cases = [
    ["known cellular desktop", { connection: { type: "cellular", saveData: false } }, true],
    ["Save-Data on Wi-Fi", { connection: { type: "wifi", saveData: true } }, true],
    ["known Wi-Fi mobile", { connection: { type: "wifi", saveData: false }, userAgentDataMobile: true }, false],
    ["known Ethernet mobile", { connection: { type: "ethernet", saveData: false }, userAgentDataMobile: true }, false],
    ["missing API on mobile", { connection: null, userAgentDataMobile: true }, true],
    ["4G effective type without transport on mobile", { connection: { effectiveType: "4g", saveData: false }, userAgentDataMobile: true }, true],
    ["unknown transport on mobile", { connection: { type: "unknown", saveData: false }, userAgentDataMobile: true }, true],
    ["missing API on desktop", { connection: null }, false]
  ];
  for (const [label, signals, expected] of cases) {
    assert.equal(simulatedBrowser(signals).window.EddyGameLaunchGate.requiresMobileDataWarning(), expected, label);
  }
});

let failed = 0;
for (const { name, run } of tests) {
  try {
    await run();
    console.log(`✓ ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`✗ ${name}`);
    console.error(error?.stack || error);
  }
}

console.log(`\n${tests.length - failed}/${tests.length} Eddy game publication checks passed.`);
if (failed) process.exitCode = 1;
