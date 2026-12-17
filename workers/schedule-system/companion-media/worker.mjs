const prefix = "site-assets/companion-wardrobe/v1/";
const cors = { "Access-Control-Allow-Origin": "*" };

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
    const headers = { ...cors, "Content-Type": "model/gltf-binary", "Content-Encoding": "gzip",
      "Cache-Control": "public, max-age=31536000, immutable", ETag: etag };
    if (request.headers.get("If-None-Match") === etag) return new Response(null, { status: 304, headers });
    url.search = "";
    const cacheKey = new Request(url, { method: "GET" });
    const cached = await caches.default.match(cacheKey);
    if (cached) return request.method === "HEAD" ? new Response(null, { headers: cached.headers }) : cached;

    const key = prefix + match[1] + ".glb.gz";
    const object = request.method === "HEAD" ? await env.WARDROBE.head(key) : await env.WARDROBE.get(key);
    if (!object) return new Response(null, { status: 404, headers: cors });
    headers["Content-Length"] = String(object.size);
    const response = new Response(object.body || null, { headers, encodeBody: "manual" });
    if (request.method === "GET") ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
    return response;
  }
};
