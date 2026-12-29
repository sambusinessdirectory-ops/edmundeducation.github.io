"""Publish immutable speech packs. Require a byte-for-byte readback before enabling a release."""
import argparse, hashlib, json, os, re, subprocess, tempfile
from pathlib import Path

def digest(path):
    h=hashlib.sha256()
    with path.open('rb') as data:
        for buf in iter(lambda:data.read(1024*1024), b''):
            h.update(buf)
    return h.hexdigest()

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--wrangler',required=True)
    parser.add_argument('--pack-dir',type=Path,required=True)
    parser.add_argument('--publish',action='store_true')
    args=parser.parse_args()
    release=args.pack_dir.resolve()
    raw=release/'proverb-pack-index.json'
    idx=json.loads(raw.read_bytes())
    prefix='assets/proverb-system/kokoro/v1/'
    if idx['audioPathPrefix']!=prefix or idx['meta']['r2UploadComplete'] is not False:
        raise ValueError('Unexpected pack index')
    unique={v['key']:v for v in idx['packs'].values()}
    if len(unique)!=idx['meta']['packCount'] or not unique:
        raise ValueError('Inconsistent pack count')
    def call(action,key,local,extra=()):
        return subprocess.run([args.wrangler,'r2','object',action,'edmund-assets/'+key,'--file',str(local),'--remote',*extra],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,env={**os.environ,'TMPDIR':str(release),'WRANGLER_SEND_METRICS':'false'})
    for key,pack in unique.items():
        if not re.fullmatch(re.escape(prefix)+r'packs/(batch-[0-9a-f]{32}|[0-9a-f]{2}-[0-9a-f]{24})\.bin',key):
            raise ValueError('Unexpected pack path')
        source=release/'packs'/Path(key).name
        expect=pack['sha256']
        if digest(source)!=expect or pack['size']!=source.stat().st_size or not expect.startswith(source.stem.split('-')[1]):
            raise ValueError('Mismatched source')
        print('Checking',key,pack['size'],flush=True)
        with tempfile.TemporaryDirectory(dir=release) as tmp:
            target=Path(tmp)/'readback.bin'
            result=call('get',key,target)
            if result.returncode!=0:
                if not re.search('no such key|does not exist|not found|specified key does not exist|NoSuchKey|404',result.stdout,re.I):
                    raise RuntimeError(result.stdout[-1100:])
                if not args.publish: raise RuntimeError('Object not yet published')
                print('Creating new content-addressed object',key,flush=True)
                result=call('put',key,source,('--content-type','application/octet-stream','--cache-control','public, max-age=31536000, immutable'))
                if result.returncode!=0:raise RuntimeError(result.stdout[-1100:])
                result=call('get',key,target)
            if result.returncode!=0 or not target.exists() or digest(target)!=expect:
                raise ValueError('Cannot verify remote object '+key+' '+result.stdout[-380:])
            print('Verified',key,expect,flush=True)
    idx['meta']['r2UploadComplete']=True
    out=release/'published-index.json'
    out.write_text(json.dumps(idx,sort_keys=True,separators=(',',':'))+'\n')
    print('Readback complete',digest(out),flush=True)
if __name__=='__main__':main()
