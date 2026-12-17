const prefix = "site-assets/companion-wardrobe/v1/";
const cors = { "Access-Control-Allow-Origin": "*" };
const cacheControl = "public, max-age=31536000, immutable";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const match = /^\/v1\/([a-f0-9]{64})\.glb$/.exec(url.pathname);
    if (!match) return new Response(null, { status: 404, headers: cors });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
      ...cors, "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS"
    } });
    if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405, headers: cors });
    const etag = '"' + match[1] + '"';
    if (request.headers.get("If-None-Match") === etag) {
      return new Response(null, { status: 304, headers: { ...cors, ETag: etag, "Cache-Control": cacheControl } });
    }

    // The edge cache stores opaque gzip bytes. Only the outgoing response declares
    // the HTTP content encoding, so cache hits and R2 reads take the same path.
    const cacheKey = new Request(new URL("/packed/" + match[1] + ".gz", url));
    const key = prefix + match[1] + ".glb.gz";
    const cached = await caches.default.match(cacheKey);
    let body = null, length;
    if (cached) {
      length = cached.headers.get("Content-Length");
      if (request.method === "GET") body = cached.body;
    } else {
      const object = request.method === "HEAD" ? await env.WARDROBE.head(key) : await env.WARDROBE.get(key);
      if (!object) return new Response(null, { status: 404, headers: cors });
      length = String(object.size);
      if (request.method === "GET") {
        const packed = new Response(object.body, { headers: { "Content-Type": "application/gzip",
          "Content-Length": length, "Cache-Control": cacheControl } });
        ctx.waitUntil(caches.default.put(cacheKey, packed.clone()));
        body = packed.body;
      }
    }
    const headers = { ...cors, "Content-Type": "model/gltf-binary", "Content-Encoding": "gzip",
      "Cache-Control": cacheControl, ETag: etag };
    if (length) headers["Content-Length"] = length;
    return new Response(body, { headers, encodeBody: "manual" });
  }
};
