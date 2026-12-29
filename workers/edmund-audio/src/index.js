import proverbPackIndex from "./proverb-pack-index.json" with { type: "json" };
import dseWritingPartBKokoroPackIndex from "./flashcard-pack-index-dse-writing-part-b-kokoro.json" with { type: "json" };
import dseWritingPartBPackIndex from "./flashcard-pack-index-dse-writing-part-b.json" with { type: "json" };
import flashcardPackIndex from "./flashcard-pack-index.json" with { type: "json" };
import flashcardPassage2PackIndex from "./flashcard-pack-index-passage2.json" with { type: "json" };
import flashcardReadingExpansionPackIndex from "./flashcard-pack-index-reading-expansion.json" with { type: "json" };
import flashcardExpansionPackIndex from "./flashcard-pack-index-flashcard-expansion.json" with { type: "json" };
import polysemyPackIndex from "./polysemy-pack-index.json" with { type: "json" };
import polysemyPackIndex2 from "./polysemy-pack-index-2.json" with { type: "json" };
import synonymPackIndex from "./synonym-pack-index.json" with { type: "json" };

const AUDIO_PREFIXES = [
  "assets/flashcards/audio/edmund-neural/v1-custom-20261024/",
  "assets/dse-argument-bank/audio/v1/",
  "assets/natural-english/audio/advanced-native/v1/",
  "assets/writing-practice/audio/edmund-neural/dse-part-b-kokoro-20260911/",
  "assets/writing-practice/audio/american-female/dse-part-b-20260911/",
  "assets/speaking-system/audio/edmund-neural/part1/",
  "assets/speaking-system/audio/edmund-neural/part3/",
  "assets/speaking-system/audio/edmund-neural/exam/",
  "assets/reading-comprehension/audio/edmund-neural/",
  "assets/polysemy-lab/audio/v2-aries-20260930-1/",
  "IELTS Listening - Recordings/",
  "DSE Listening - Recordings/"
];
const IELTS_LISTENING_PREFIX = "IELTS Listening - Recordings/";
const DSE_LISTENING_PREFIX = "DSE Listening - Recordings/";
const DSE_ARGUMENT_PREFIX = "assets/dse-argument-bank/audio/v1/";
const dseArgumentIndexCache = new Map();
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
const FLASHCARD_PACK_INDEXES = [
  dseWritingPartBKokoroPackIndex,
  dseWritingPartBPackIndex,
  flashcardPackIndex,
  flashcardPassage2PackIndex,
  flashcardReadingExpansionPackIndex,
  flashcardExpansionPackIndex,
  synonymPackIndex,
  proverbPackIndex
];

function responseHeaders() {
  return new Headers({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers": "Accept-Ranges, Content-Length, Content-Range, ETag",
    "Cache-Control": IMMUTABLE_CACHE,
    "Content-Type": "audio/mpeg",
    "Cross-Origin-Resource-Policy": "cross-origin",
    "X-Content-Type-Options": "nosniff"
  });
}

function jsonResponse(value, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": cacheControl,
      "Content-Type": "application/json; charset=utf-8",
      "Cross-Origin-Resource-Policy": "cross-origin",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function plainResponse(message, status, extraHeaders = {}) {
  return new Response(message, {
    status,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

function decodedObjectKey(url) {
  try {
    const key = decodeURIComponent(url.pathname.replace(/^\/+/, ""));
    if (key.includes("..") || key.includes("\\")) return "";
    return key;
  } catch {
    return "";
  }
}

function objectKey(url) {
  const key = decodedObjectKey(url);
  if (
    !AUDIO_PREFIXES.some(prefix => key.startsWith(prefix))
    || !key.endsWith(".mp3")
  ) {
    return "";
  }
  return key;
}

async function serveDseArgumentClip(request, env, url) {
  const match = url.pathname.match(/^\/assets\/dse-argument-bank\/audio\/v1\/([0-9a-f]{2})\/([0-9a-f]{64})\.mp3$/);
  if (!match) return null;
  const [, prefix, digest] = match;
  if (!digest.startsWith(prefix)) return plainResponse("Not Found", 404);
  let index = dseArgumentIndexCache.get(prefix);
  if (!index) {
    const object = await env.EDMUND_ASSETS.get(`${DSE_ARGUMENT_PREFIX}packs/${prefix}.index.json`);
    if (!object) return plainResponse("Not Found", 404);
    index = await object.json();
    if (dseArgumentIndexCache.size > 255) dseArgumentIndexCache.clear();
    dseArgumentIndexCache.set(prefix, index);
  }
  const entry = index[digest];
  if (!Array.isArray(entry) || entry.length !== 2) return plainResponse("Not Found", 404);
  const [offset, total] = entry;
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(total) || offset < 0 || total < 1000) return plainResponse("Not Found", 404);
  const range = request.headers.get("Range")?.match(/^bytes=(\d+)-(\d*)$/);
  let start = 0, end = total - 1;
  if (range) {
    start = Number(range[1]);
    end = range[2] ? Number(range[2]) : end;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= total) {
      return plainResponse("Range Not Satisfiable", 416, {"Content-Range": `bytes */${total}`});
    }
    end = Math.min(end, total - 1);
  }
  const headers = responseHeaders();
  headers.set("Content-Length", String(end - start + 1));
  headers.set("Accept-Ranges", "bytes");
  headers.set("ETag", `"${digest}"`);
  if (range) headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  if (request.method === "HEAD") return new Response(null, {status: 200, headers});
  const object = await env.EDMUND_ASSETS.get(`${DSE_ARGUMENT_PREFIX}packs/${prefix}.bin`, {range:{offset:offset + start, length:end - start + 1}});
  if (!object) return plainResponse("Not Found", 404);
  return new Response(object.body, {status: range ? 206 : 200, headers});
}

function listeningTrackNumbers(key) {
  if (!key.startsWith(IELTS_LISTENING_PREFIX) || !key.toLowerCase().endsWith(".mp3")) return null;
  const filename = key.slice(IELTS_LISTENING_PREFIX.length);
  // The existing private audio inventory names each set "Listening N", while the portal
  // presents it to students as "Practice N". Accept both stable catalogue
  // labels without renaming or duplicating any uploaded audio object.
  const practice = filename.match(/(?:^|[^a-z])(?:practice|listening)[\s_.-]*0*(\d{1,4})(?:[^0-9]|$)/i);
  const part = filename.match(/(?:^|[^a-z])part[\s_.-]*0*([1-4])(?:[^0-9]|$)/i);
  if (!practice || !part) return null;
  const practiceNumber = Number(practice[1]);
  const partNumber = Number(part[1]);
  if (!Number.isInteger(practiceNumber) || practiceNumber < 1 || practiceNumber > 9999) return null;
  return { practice: practiceNumber, part: partNumber };
}

function dseListeningTrack(key) {
  if (!key.startsWith(DSE_LISTENING_PREFIX) || !key.toLowerCase().endsWith(".mp3")) return null;
  const filename = key.slice(DSE_LISTENING_PREFIX.length);
  const yearMatch = filename.match(/(?:^|[^0-9])(20(?:1[2-9]|2[0-6]))(?:[^0-9]|$)/i);
  const partB = /part[\s_.-]*b(?:[^a-z]|$)/i.test(filename);
  const taskMatch = filename.match(/part[\s_.-]*a[\s_.-]*task[\s_.-]*0*([1-4])(?:[^0-9]|$)/i);
  if (!yearMatch || (!partB && !taskMatch)) return null;
  const year = Number(yearMatch[1]);
  return partB
    ? { year, section: "part-b", task: 0 }
    : { year, section: "part-a", task: Number(taskMatch[1]) };
}

function encodedObjectPath(key) {
  return key.split("/").map(segment => encodeURIComponent(segment)).join("/");
}

async function listeningCatalogue(request, env) {
  const origin = new URL(request.url).origin;
  const listObjects = async (prefix) => {
    const objects = [];
    let cursor;
    for (let page = 0; page < 20; page += 1) {
      const result = await env.EDMUND_ASSETS.list({
        prefix,
        limit: 1000,
        ...(cursor ? { cursor } : {})
      });
      objects.push(...result.objects);
      if (!result.truncated || !result.cursor) break;
      cursor = result.cursor;
    }
    return objects;
  };
  const [objects, dseObjects] = await Promise.all([
    listObjects(IELTS_LISTENING_PREFIX),
    listObjects(DSE_LISTENING_PREFIX)
  ]);

  const mapped = [];
  const unmapped = [];
  for (const object of objects) {
    const numbers = listeningTrackNumbers(object.key);
    if (!numbers) {
      if (object.key.toLowerCase().endsWith(".mp3")) unmapped.push(object.key);
      continue;
    }
    mapped.push({ ...numbers, key: object.key, url: `${origin}/${encodedObjectPath(object.key)}` });
  }
  mapped.sort((left, right) => left.practice - right.practice || left.part - right.part || left.key.localeCompare(right.key));

  const unique = [];
  const duplicates = [];
  const seen = new Map();
  for (const track of mapped) {
    const slot = `${track.practice}:${track.part}`;
    if (seen.has(slot)) {
      duplicates.push({ slot, keys: [seen.get(slot).key, track.key] });
      continue;
    }
    seen.set(slot, track);
    unique.push(track);
  }
  const missing = [];
  // Retain the original 20-practice completeness check, and automatically
  // validate all four parts for later practices as their recordings arrive.
  const expectedPractices = new Set([...Array.from({ length: 20 }, (_, i) => i + 1), ...unique.map(track => track.practice)]);
  for (const practice of [...expectedPractices].sort((a,b) => a-b)) {
    for (let part = 1; part <= 4; part += 1) {
      if (!seen.has(`${practice}:${part}`)) missing.push({ practice, part });
    }
  }
  const dseMapped = dseObjects
    .map((object) => {
      const details = dseListeningTrack(object.key);
      return details ? { ...details, key: object.key, url: `${origin}/${encodedObjectPath(object.key)}` } : null;
    })
    .filter(Boolean)
    .sort((left, right) => left.year - right.year || left.section.localeCompare(right.section) || left.task - right.task);
  const dseSeen = new Set();
  const dseTracks = dseMapped.filter((track) => {
    const slot = `${track.year}:${track.section}:${track.task}`;
    if (dseSeen.has(slot)) return false;
    dseSeen.add(slot);
    return true;
  });
  return jsonResponse({
    expectedTracks: expectedPractices.size * 4,
    complete: missing.length === 0 && duplicates.length === 0,
    tracks: unique.map(({ practice, part, url }) => ({ practice, part, url })),
    dseTracks: dseTracks.map(({ year, section, task, url }) => ({ year, section, task, url })),
    missing,
    duplicateCount: duplicates.length,
    unmappedCount: unmapped.length
  }, 200, "public, max-age=300, stale-while-revalidate=3600");
}

function flashcardPackEntry(url) {
  const key = decodedObjectKey(url);
  if (!key.endsWith(".mp3")) return null;
  for (const packIndex of FLASHCARD_PACK_INDEXES) {
    if (packIndex.meta?.r2UploadComplete !== true) continue;
    const audioPrefix = packIndex.audioPathPrefix;
    if (typeof audioPrefix !== "string" || !key.startsWith(audioPrefix)) continue;
    const match = /^([0-9a-f]{2})\/([0-9a-f]{24})\.mp3$/.exec(key.slice(audioPrefix.length));
    if (!match || !match[2].startsWith(match[1])) return null;
    const prefix = match[1];
    const digest = match[2];
    const entry = packIndex.entries[prefix]?.[digest.slice(2)];
    // Each proverb batch is immutable. Older lesson links keep their original byte ranges.
    const numbered = packIndex === proverbPackIndex && Array.isArray(packIndex.packs);
    const pack = numbered ? packIndex.packs[entry?.[2]] : packIndex.packs[prefix];
    if (
      !Array.isArray(entry)
      || entry.length !== (numbered ? 3 : 2)
      || (numbered && (!Number.isSafeInteger(entry[2]) || entry[2] < 0 || entry[0] + entry[1] > pack?.size))
      || !Number.isInteger(entry[0])
      || !Number.isInteger(entry[1])
      || entry[0] < 0
      || entry[1] <= 1000
      || !pack?.key
    ) return null;
    return {
      digest,
      key,
      length: entry[1],
      offset: entry[0],
      packKey: pack.key
    };
  }
  return null;
}

function polysemyPackEntry(url) {
  const key = decodedObjectKey(url);
  for (const index of [polysemyPackIndex, polysemyPackIndex2]) {
    if (index.meta?.r2UploadComplete !== true) continue;
    const prefix = index.audioPathPrefix;
    if (typeof prefix !== "string" || !key.startsWith(prefix)) continue;
    const match = /^([0-9a-f])\/([0-9a-f]{24})\.mp3$/.exec(key.slice(prefix.length));
    if (!match || !match[2].startsWith(match[1])) return null;
    const shard = match[1];
    const entry = index.entries[shard]?.[match[2].slice(1)];
    const pack = index.packs[shard];
    if (
      !Array.isArray(entry) || entry.length !== 2
      || !Number.isSafeInteger(entry[0]) || !Number.isSafeInteger(entry[1])
      || entry[0] < 0 || entry[1] <= 1000 || !pack?.key
    ) return null;
    return { digest: match[2], key, offset: entry[0], length: entry[1], packKey: pack.key };
  }
  return null;
}

function requestedByteRange(header, totalLength) {
  if (!header) return { start: 0, end: totalLength - 1, partial: false };
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  let start;
  let end;
  if (!match[1]) {
    const suffixLength = Number(match[2]);
    if (!Number.isSafeInteger(suffixLength) || suffixLength <= 0) return null;
    start = Math.max(0, totalLength - suffixLength);
    end = totalLength - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Number(match[2]) : totalLength - 1;
    if (
      !Number.isSafeInteger(start)
      || !Number.isSafeInteger(end)
      || start < 0
      || start >= totalLength
      || end < start
    ) return null;
    end = Math.min(end, totalLength - 1);
  }
  return { start, end, partial: true };
}

async function serveFlashcardPack(request, env, entry) {
  const etag = `"${entry.digest}"`;
  const headers = responseHeaders();
  headers.set("Accept-Ranges", "bytes");
  headers.set("ETag", etag);
  const ifNoneMatch = request.headers.get("If-None-Match");
  if (ifNoneMatch && (ifNoneMatch === "*" || ifNoneMatch.split(",").map(value => value.trim()).includes(etag))) {
    return new Response(null, { status: 304, headers });
  }

  let rangeHeader = request.headers.get("Range");
  const ifRange = request.headers.get("If-Range");
  if (rangeHeader && ifRange && ifRange.trim() !== etag) rangeHeader = null;
  const range = requestedByteRange(rangeHeader, entry.length);
  if (!range) {
    return plainResponse("Requested Range Not Satisfiable", 416, {
      "Accept-Ranges": "bytes",
      "Content-Range": `bytes */${entry.length}`
    });
  }
  const responseLength = range.end - range.start + 1;
  headers.set("Content-Length", String(responseLength));
  if (range.partial) {
    headers.set("Content-Range", `bytes ${range.start}-${range.end}/${entry.length}`);
  }
  if (request.method === "HEAD") {
    const pack = await env.EDMUND_ASSETS.head(entry.packKey);
    if (!pack) return plainResponse("Not Found", 404);
    return new Response(null, { status: range.partial ? 206 : 200, headers });
  }

  const object = await env.EDMUND_ASSETS.get(entry.packKey, {
    range: {
      offset: entry.offset + range.start,
      length: responseLength
    }
  });
  if (!object || !("body" in object)) return plainResponse("Not Found", 404);
  return new Response(object.body, { status: range.partial ? 206 : 200, headers });
}

function preconditionStatus(request, object) {
  const ifNoneMatch = request.headers.get("If-None-Match");
  if (ifNoneMatch && (ifNoneMatch === "*" || ifNoneMatch.split(",").map(value => value.trim()).includes(object.httpEtag))) {
    return 304;
  }
  return 412;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Headers": "Range",
          "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Max-Age": "86400"
        }
      });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return plainResponse("Method Not Allowed", 405, { Allow: "GET, HEAD, OPTIONS" });
    }

    const url = new URL(request.url);
    if (url.pathname === "/v1/listening/catalog") {
      return listeningCatalogue(request, env);
    }
    if (url.pathname === "/" || url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, service: "Edmund Neural Audio", products: [...(proverbPackIndex.meta?.r2UploadComplete ? ["proverb-system"] : []), "dse-argument-bank", "dse-writing-part-b", "part1", "part3", "exam", "flashcards", "polysemy-lab", "synonyms", "ielts-listening", "reading-comprehension", "dse-listening"] }), {
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "application/json; charset=utf-8",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    const packedEntry = polysemyPackEntry(url) || flashcardPackEntry(url);
    if (packedEntry) return serveFlashcardPack(request, env, packedEntry);

    const dseArgumentClip = await serveDseArgumentClip(request, env, url);
    if (dseArgumentClip) return dseArgumentClip;

    const key = objectKey(url);
    if (!key) return plainResponse("Not Found", 404);

    if (request.method === "HEAD") {
      const object = await env.EDMUND_ASSETS.head(key);
      if (!object) return plainResponse("Not Found", 404);
      const headers = responseHeaders();
      object.writeHttpMetadata(headers);
      headers.set("Accept-Ranges", "bytes");
      headers.set("Cache-Control", IMMUTABLE_CACHE);
      headers.set("Content-Length", String(object.size));
      headers.set("Content-Type", "audio/mpeg");
      headers.set("ETag", object.httpEtag);
      return new Response(null, { status: 200, headers });
    }

    let object;
    try {
      const options = { onlyIf: request.headers };
      if (request.headers.has("Range")) options.range = request.headers;
      object = await env.EDMUND_ASSETS.get(key, options);
    } catch {
      return plainResponse("Requested Range Not Satisfiable", 416, {
        "Accept-Ranges": "bytes"
      });
    }
    if (!object) return plainResponse("Not Found", 404);

    const headers = responseHeaders();
    object.writeHttpMetadata(headers);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", IMMUTABLE_CACHE);
    headers.set("Content-Type", "audio/mpeg");
    headers.set("ETag", object.httpEtag);

    if (!("body" in object)) {
      return new Response(null, {
        status: preconditionStatus(request, object),
        headers
      });
    }

    if (request.headers.has("Range") && object.range) {
      const start = Number(object.range.offset);
      const length = Number(object.range.length);
      headers.set("Content-Length", String(length));
      headers.set("Content-Range", `bytes ${start}-${start + length - 1}/${object.size}`);
      return new Response(object.body, { status: 206, headers });
    }

    headers.set("Content-Length", String(object.size));
    return new Response(object.body, { status: 200, headers });
  }
};
