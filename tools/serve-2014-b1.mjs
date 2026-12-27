// A loopback preview of the native B1 reader and the real draft consumer.
// GET/HEAD only. No credentials, submission endpoints, or application login.
import {createServer} from 'node:http';
import {readFile,realpath} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../',import.meta.url));
const permitted = new Set(['/paper3/native-facsimile.js','/paper3/native-facsimile.css',
  '/paper3-writing-topics.mjs','/paper3-writing-bridge.mjs','/paper3-writing-bridge.css']);
const types = {'.css':'text/css','.js':'text/javascript','.mjs':'text/javascript',
  '.html':'text/html','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const bridge = `<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>2014 B1 · 寫作系統本機預覽</title>
<body style="font:17px/1.6 system-ui;padding:2vw;color:#17332d;background:#eef4ef">
<h1 style="font-size:22px">2014 B1 · 本機預覽</h1>
<p>這是本機的寫作系統預覽。你可核對轉移的答案，不會登入或交文。</p>
<button onclick="window.close()">返回原卷分頁</button>
<section></section>
<script type="module">
import {mountPaper3Writing} from '/paper3-writing-bridge.mjs';
const root=document.querySelector('section');
mountPaper3Writing(root,{year:2014,level:'b1',activeTask:location.hash.match(/task-([567])$/)?.[1],
  session:()=>({id:'local-preview-2014-b1'})});
for(const el of root.querySelectorAll('.paper3-writing-actions,[role="status"],:scope>p')) el.remove();
for(const input of root.querySelectorAll('textarea')) {
  input.readOnly=true;
  input.placeholder='未轉移答案';
}
</script></body></html>`;

async function localFile(url) {
  const relative = url.slice(1);
  if (!permitted.has(url) && !/^\/paper3\/2014-b1\/(?:index\.html|[\w.-]+\.(?:css|js|mjs)|assets\/(?:[\w-]+\/)*[\w.-]+\.(?:jpg|png|webp|svg))$/.test(url)) return;
  const file = path.join(root,relative);
  try {
    if ((await realpath(file)) !== file) return;
    return await readFile(file);
  } catch (error) {
    if (error.code!=='ENOENT' || !permitted.has(url)) return;
    // The shared stylesheet may be present only in the sparse checkout's tree.
    return execFileSync('git',['show','HEAD:'+relative],{cwd:root,stdio:['ignore','pipe','ignore']});
  }
}
export async function serve(port=8914) {
  const server=createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    if(req.headers.host!=='127.0.0.1:'+server.address().port && req.headers.host!=='localhost:'+server.address().port)
      return res.writeHead(403).end();
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
    try {
      let url = new URL(req.url,'http://127.0.0.1').pathname;
      if (url==='/' || url==='/paper3/' || url==='/paper3/2014-b1')
        return res.writeHead(302,{Location:'/paper3/2014-b1/'}).end();
      if (url==='/favicon.ico') return res.writeHead(204).end();
      if (url==='/paper3/2014-b1/') url+='index.html';
      const isBridge=url==='/dse-paper3-analysis.html';
      if (isBridge) {
        res.setHeader('X-Paper3-Preview','2014-b1-v1');
        res.setHeader('Content-Security-Policy',"default-src 'self'; connect-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; form-action 'none'; frame-ancestors 'none'");
      }
      const bytes=isBridge?bridge:await localFile(url);
      if (!bytes) return res.writeHead(404).end();
      res.writeHead(200,{'Content-Type':types[path.extname(url)]+'; charset=utf-8'});
      res.end(req.method==='HEAD'?undefined:bytes);
    } catch {res.writeHead(404).end();}
  });
  await new Promise((resolve,reject)=>{
    server.once('error',reject);
    server.listen(port,'127.0.0.1',resolve);
  });
  return server;
}
if (process.argv[1] && pathToFileURL(await realpath(process.argv[1])).href===import.meta.url) {
  const server=await serve(Number(process.env.PORT||8914));
  console.log('http://127.0.0.1:'+server.address().port+'/paper3/2014-b1/?curation=1&stage=4');
}
