// Public teaching material only. No listing, writes, cookies or student input.
const common = {
  'Access-Control-Allow-Origin':'*',
  'X-Content-Type-Options':'nosniff',
  'Cross-Origin-Resource-Policy':'cross-origin'
};
function unavailable(status) {
  return new Response(null, {status, headers:{...common,'Cache-Control':'no-store'}});
}
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!['GET','HEAD'].includes(request.method)) return unavailable(405);
    const match = /^\/v1\/(T1-0(?:0[1-9]|[1-5]\d|60))\/([a-f0-9]{64})\.json$/.exec(url.pathname);
    if (!match || url.search) return unavailable(404);
    const [, id, hash] = match;
    const key = 'ielts-motion/v1/' + id + '/' + hash + '.json';
    const cache = caches.default, lookup = new Request(url.href);
    const cached = await cache.match(lookup);
    if (cached) return request.method==='HEAD' ? new Response(null, cached) : cached;
    const file = request.method==='HEAD' ? await env.ART.head(key) : await env.ART.get(key);
    if (!file) return unavailable(404);
    const res = new Response(file.body || null, {headers:{
      ...common, 'Content-Type':'application/json; charset=utf-8',
      'Content-Length':String(file.size),'ETag':file.httpEtag,
      'Cache-Control':'public, max-age=31536000, immutable'
    }});
    if (request.method==='GET') ctx.waitUntil(cache.put(lookup,res.clone()));
    return res;
  }
};
