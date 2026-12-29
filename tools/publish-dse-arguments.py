"""Pin public study materials only. No account or student data."""
import argparse
import concurrent.futures
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import time

site = Path(__file__).resolve().parents[1]
bank = site / 'dse-argument-bank'
library = bank / 'editions/library.json'
receipt = bank / 'editions/delivery.json'
origin = 'https://edmund-dse-arguments.edmundeducation.workers.dev/v1/'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read(path):
    return json.loads(path.read_bytes())


def collect():
    rows = read(library)
    files = {}
    papers = {}
    for row in rows:
        paper = row['paper']
        if not re.fullmatch(r'20(?:1[2-9]|2[3-5])-\d{1,2}\.\d', paper) or paper in papers:
            raise ValueError(paper)
        papers[paper] = row['id']
        for file in [row['file'], row.get('original')]:
            if not file:
                continue
            if file in files or not re.fullmatch(r'(?:[a-z0-9-]+|editions/' + re.escape(paper) + r')\.json', file):
                raise ValueError(file)
            path = bank / file
            data = read(path)
            sha = digest(path.read_bytes())
            if path.is_symlink() or data['id'] != row['id'] or len(data['groups']) != 3 or len(data['responses']) != 8:
                raise ValueError('Paper mismatch ' + file)
            if file == row['file']:
                if sha[:16] != row['revision'] or row['prompts'] != [x['question'] for x in data['groups'] + data['responses']]:
                    raise ValueError('Source changed ' + file)
            files[file] = {'paper': paper, 'sha256': sha}
    originals = {'data.json', 'driving-data.json', 'self-care-data.json', 'mario-data.json', 'subtitles-data.json'}
    originals.update(x['file'] for x in read(bank / 'import-manifest.json'))
    if set(files) != originals | {x['file'] for x in read(bank / 'editions/catalogue.json')}:
        raise ValueError('Incomplete source inventory')
    return {'version': 1, 'library': digest(library.read_bytes()), 'files': files}


def transfer(job):
    file, row = job
    path = row['paper'] + '/' + row['sha256'] + '.json'
    for attempt in range(5):
        response = subprocess.run(['curl', '-sS', '--max-time', '25', '--retry', '2', '--write-out', '%{http_code}', origin + path],
                                  capture_output=True, check=True).stdout
        if response[-3:] == b'200':
            if digest(response[:-3]) != row['sha256']:
                raise ValueError('Unexpected lesson contents ' + file)
            print('Verified', file, flush=True)
            return
        if response[-3:] != b'404' or args.mode != '--publish':
            raise ValueError('Unavailable ' + file + ': ' + str(response[-3:]))
        if not attempt:
            subprocess.run([os.environ.get('WRANGLER_BIN', 'wrangler'), 'r2', 'object', 'put',
                            'edmund-assets/dse-arguments/v1/' + path, '--file', str(bank / file),
                            '--content-type', 'application/json', '--remote', '--force'],
                            check=True, stdout=subprocess.DEVNULL, timeout=125)
        time.sleep(1 + attempt)
    raise ValueError('Upload not readable ' + file)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for mode in ['--check', '--verify', '--publish']:
        parser.add_argument(mode, dest='mode', action='store_const', const=mode)
    args = parser.parse_args()
    manifest = collect()
    if args.mode != '--publish' and manifest != read(receipt):
        raise ValueError('Unpublished changes to the DSE Speaking library')
    if args.mode in ('--verify', '--publish'):
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(transfer, manifest['files'].items()))
    if args.mode == '--publish':
        if manifest != collect():
            raise ValueError('The files changed during upload')
        receipt.write_text(json.dumps(manifest, sort_keys=True, indent=2) + '\n')
    print('DSE Speaking verified source count', len(manifest['files']))
