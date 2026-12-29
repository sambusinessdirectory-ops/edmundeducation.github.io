"""Omit only verified copies of Speaking lessons in the prepared Pages directory."""
from pathlib import Path
import hashlib
import json
import re
import sys


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def pack(site):
    root = site.resolve() / 'dse-argument-bank'
    if root == Path(__file__).resolve().parents[1] / 'dse-argument-bank':
        raise ValueError('Use an artifact copy, never the source tree')
    inventory = root / 'editions/delivery.json'
    library = root / 'editions/library.json'
    delivery = json.loads(inventory.read_bytes())
    cards = json.loads(library.read_bytes())
    if not cards or delivery['version'] != 1 or 'fetchPinnedLesson' not in (root / 'app.mjs').read_text():
        raise ValueError('Missing DSE Speaking cloud loader')
    packed = all('sha256' in c for c in cards)
    if not packed and delivery['library'] != digest(library.read_bytes()):
        raise ValueError('Unpublished DSE library')
    expected = {}
    for card in cards:
        paper = card['paper']
        if not re.fullmatch(r'20(?:1[2-9]|2[3-5])-\d{1,2}\.\d', paper):
            raise ValueError('Invalid paper ' + paper)
        for name in (card['file'], card.get('original')):
            if not name:
                continue
            if name in expected or not re.fullmatch(r'(?:[a-z0-9-]+|editions/' + re.escape(paper) + r')\.json', name):
                raise ValueError('Invalid DSE source ' + name)
            entry = delivery['files'][name]
            if entry['paper'] != paper or not re.fullmatch('[0-9a-f]{64}', entry['sha256']):
                raise ValueError('Invalid DSE delivery record ' + name)
            expected[name] = entry['sha256']
        sha = expected[card['file']]
        if card['revision'] != sha[:16] or card.get('sha256', sha) != sha:
            raise ValueError('Mismatch in pinned lesson ' + paper)
        card['sha256'] = sha
    if set(expected) != set(delivery['files']):
        raise ValueError('Incomplete DSE delivery records')
    sources = []
    for name, sha in expected.items():
        path = root / name
        if path.is_symlink() or root not in path.resolve().parents:
            raise ValueError('Invalid DSE location')
        if path.exists():
            if digest(path.read_bytes()) != sha:
                raise ValueError('Unpublished DSE change ' + name)
            sources.append(path)
    library.write_text(json.dumps(cards, ensure_ascii=False, separators=(',', ':')) + '\n')
    for path in sources:
        path.unlink()
    print(f'DSE Speaking: {len(cards)} pinned lessons, {len(sources)} verified copies omitted.')


if __name__ == '__main__':
    pack(Path(sys.argv[1]))
