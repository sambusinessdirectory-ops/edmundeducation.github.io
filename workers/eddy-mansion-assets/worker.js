// Only requests for an absent immutable file or an explicit retry hit R2.
// Both namespaces are private. Exact names and lengths are release inputs.
import packs from './allowlist.json'
import web from './web-files.json'
const shared={
 'Access-Control-Allow-Origin':'*','Cross-Origin-Resource-Policy':'cross-origin',
 'Access-Control-Allow-Methods':'GET, HEAD, OPTIONS',
 'X-Content-Type-Options':'nosniff','Timing-Allow-Origin':'*'
}
const reject=status=>new Response(null,{status,headers:{...shared,'Cache-Control':'no-store'}})
const type={css:'text/css; charset=utf-8',png:'image/png',webp:'image/webp',jpg:'image/jpeg',js:'application/javascript; charset=utf-8',txt:'text/plain; charset=utf-8',bin:'application/octet-stream'}
export default {
 async fetch(request,env){
  if(!['GET','HEAD','OPTIONS'].includes(request.method))return reject(405)
  const match=/^\/(?:r2\/)?(v1|web)\/([a-f0-9]{64})\.(bin|webp|jpg|js|txt|css|png)$/.exec(new URL(request.url).pathname)
  if(!match)return reject(404)
  const [,dir,hash,ext]=match,name=hash+'.'+ext
  const length=dir==='web'?web[name]:ext==='bin'?packs[hash]:undefined
  if(!length)return reject(404)
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...shared,'Access-Control-Max-Age':'86400'}})
  const key='eddy-mansion/'+dir+'/'+name
  const head=request.method==='HEAD'
  const record=head?await env.PACKS.head(key):await env.PACKS.get(key)
  if(!record||record.size!==length)return reject(404)
  const headers={...shared,
   'Cache-Control':'public, max-age=31536000, immutable','Content-Type':type[ext],
   'Content-Length':String(record.size),'ETag':'"'+hash+'"','X-Mansion-Source':'r2'
  }
  return new Response(head?null:record.body,{headers})
 }
}
