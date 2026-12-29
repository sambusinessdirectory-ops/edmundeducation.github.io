"""Render the approved English lines, with per-lesson resumable, text-bound manifests."""
import argparse, hashlib, json, os, re, shutil, subprocess, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
WEIGHTS = {"kokoro-v1.0.onnx":"7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5",
           "voices-v1.0.bin":"bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"}
PROFILE = dict(voice="bf_isabella",lang="en-gb",speed=0.88)

def sha256(data):
    return hashlib.sha256(data).hexdigest()

def file_sha256(path):
    h=hashlib.sha256()
    with path.open("rb") as src:
        for block in iter(lambda: src.read(1024*1024), b""):
            h.update(block)
    return h.hexdigest()

def model(folder):
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    for name, digest in WEIGHTS.items():
        if file_sha256(folder/name) != digest:
            raise ValueError(f"Unexpected model file {name}")
    opt = ort.SessionOptions()
    opt.intra_op_num_threads=2
    opt.inter_op_num_threads=1
    # Narrations have different lengths. Release per-utterance buffers
    # instead of keeping a high-water allocation for the entire batch.
    opt.enable_cpu_mem_arena=False
    opt.enable_mem_pattern=False
    opt.add_session_config_entry("session.intra_op.allow_spinning","0")
    sess=ort.InferenceSession(str(folder/'kokoro-v1.0.onnx'),sess_options=opt,providers=['CPUExecutionProvider'])
    return Kokoro.from_session(sess,str(folder/'voices-v1.0.bin'))

def scripts(lesson):
    for name in ['model','readAloud']:
        yield name,lesson['guide'][name]['en']
    for q in lesson['items']:
        yield q['id'],q['promptEn']

def atomic(path,body):
    with tempfile.NamedTemporaryFile(dir=path.parent,delete=False) as f:
        f.write(body)
    os.replace(f.name,path)
    path.chmod(0o644)

def encode(voice,text):
    samples,sr=voice.create(text,**PROFILE)
    if sr!=24000 or not np.isfinite(samples).all() or np.max(np.abs(samples))<0.02:
        raise ValueError(f"Unusable speech for {text}")
    samples=np.asarray(samples,dtype='<f4') * min(1.0,0.88/float(np.max(np.abs(samples))))
    with tempfile.TemporaryDirectory() as d:
        out=Path(d)/'speech.mp3'
        subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0',
                        '-af','adelay=140:all=1,apad=pad_dur=0.20','-c:a','libmp3lame','-b:a','64k',str(out)],
                       input=samples.tobytes(),check=True)
        return out.read_bytes()

def inspect(path,text):
    samples,sr=sf.read(path,dtype='float32')
    seconds=len(samples)/sr
    rms=float(np.sqrt(np.mean(samples**2)))
    if sr!=24000 or samples.ndim!=1 or not np.isfinite(samples).all() or rms<0.002 or seconds<max(.55,len(text.split())*.13):
        raise ValueError(f"Bad or truncated audio {path} ({seconds}s, RMS {rms})")
    return dict(seconds=round(seconds,3),rms=round(rms,5),bytes=path.stat().st_size,sha256=sha256(path.read_bytes()))

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--weights',type=Path)
    parser.add_argument('--out',type=Path,required=True)
    parser.add_argument('--check',action='store_true')
    parser.add_argument('--reserve-gib',type=float,default=0,
                        help='Stop between recordings if system disk space drops under this level')
    parser.add_argument('sources',type=Path,nargs='+')
    args=parser.parse_args()
    voice=None
    count=made=0
    for src in args.sources:
        lesson=json.loads(src.read_text())
        lid=lesson['id']
        assert re.fullmatch(r'proverb-[0-9]{2,4}',lid) and src.stem==lid
        folder=args.out/lid
        if not args.check:folder.mkdir(parents=True,exist_ok=True)
        manifest=folder/'audio.json'
        previous=json.loads(manifest.read_text()) if manifest.exists() else {}
        entries={}
        for key,text in scripts(lesson):
            assert text and text.strip()==text and key not in entries and len(text)<400 and '_' not in text
            code=sha256(json.dumps([1,PROFILE,text],ensure_ascii=False,sort_keys=True).encode())[:24]
            path=folder/(code+'.mp3')
            if not path.exists():
                if args.check:raise FileNotFoundError(path)
                if args.reserve_gib and shutil.disk_usage('/').free < args.reserve_gib*1024**3:
                    raise SystemExit(f"Low system disk space before {lid}/{key}. Existing audio can be resumed.")
                if voice is None:voice=model(args.weights)
                atomic(path,encode(voice,text))
                made+=1
            details=inspect(path,text)
            old=previous.get('clips',{}).get(key,{})
            if old.get('file')==path.name and old['sha256']!=details['sha256']:
                raise ValueError(f"Audio changed unexpectedly: {lid}/{key}")
            entries[key]=dict(text=text,file=path.name,**details)
            count+=1
            if count==1 or count%10==0:print(count,lid,key,details['seconds'],flush=True)
        data=dict(lessonId=lid,profile=PROFILE,engine='Kokoro v1.0',clips=entries)
        if args.check:
            if previous!=data:raise ValueError(f"Manifest mismatch for {lid}")
        else:
            atomic(manifest,(json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode())
        print(lid,len(entries),'verified by decode and signal checks',flush=True)
    print('Checked',count,'clips, generated',made,flush=True)

if __name__=="__main__":main()
