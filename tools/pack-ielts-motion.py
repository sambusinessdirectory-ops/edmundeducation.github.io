"""Replace only verified authoring modules in a prepared Pages copy."""
from hashlib import sha256
import json
from pathlib import Path
import re
import sys

tools = Path(__file__).resolve().parent
pattern = re.compile(r'(?:(?:bar|line|process|map|table|mixed)-\d+|pie-(?:\d+(?:-text)?|five-text)|motion-story)\.mjs')

def pack(site):
    folder = site.resolve() / 'ielts-chart-teaching'
    entry = folder / 'motion-material.mjs'
    if not entry.is_file():
        return
    if folder.resolve() == (tools.parent / folder.name).resolve():
        raise ValueError('Run against a deployment copy only')
    release = json.loads((tools / 'ielts-motion-release.json').read_text())
    lessons = release['lessons']
    if (release['version'] != 1 or len(lessons) not in (53,60)
            or set(lessons) != {f'T1-{n:03}' for n in range(1,len(lessons)+1)}
            or not all(re.fullmatch('[0-9a-f]{64}', v) for v in lessons.values())):
        raise ValueError('Invalid IELTS motion release')
    for name in release['files']:
        if not pattern.fullmatch(name):
            raise ValueError('Unexpected IELTS file ' + name)
    if set(release['support']) != {'motion-material.mjs', 'pie-course.mjs','pie-guide.mjs'}:
        raise ValueError('Unexpected supporting files')
    if not (folder/'motion-cloud.mjs').is_file():
        raise ValueError('Missing IELTS motion loader')
    hashes = json.dumps(lessons,separators=(',',':'))
    wrapper = ("// Published IELTS motion index\nimport {fetchLesson} from './motion-cloud.mjs?v=1';\n"
               "const digests="+hashes+";\nexport const loadMaterial=id=>fetchLesson(id,digests[id]);\n")
    generated = entry.read_text().startswith('// Published IELTS motion index\n')
    if generated and wrapper != entry.read_text():
        raise ValueError('Stale IELTS snapshot. Rebuild with the complete lesson sources.')
    files = {f.name for f in folder.glob('*.mjs') if pattern.fullmatch(f.name)}
    if (not generated and files != set(release['files'])) or not files.issubset(release['files']):
        raise ValueError('Incomplete IELTS source set. Run tools/publish-ielts-motion.mjs --publish')
    for name, expected in {**release['support'],**release['files']}.items():
        if generated and (name == entry.name or name in release['files'] and name not in files):
            continue
        source = folder/name
        if source.is_symlink() or sha256(source.read_bytes()).hexdigest() != expected:
            raise ValueError('Unpublished IELTS material '+name+'. Run tools/publish-ielts-motion.mjs --publish')
    entry.write_text(wrapper)
    for name in files:
        (folder/name).unlink()
    print(f'IELTS motion · {len(lessons)} pinned lessons, {len(files)} local authoring modules omitted.')

if __name__ == '__main__':
    pack(Path(sys.argv[1]))
