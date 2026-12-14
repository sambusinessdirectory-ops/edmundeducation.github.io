"""Extract only authored Short Phrase speeches, matching the catalog title and type."""
import json
import re
import sys
from pathlib import Path

from pypdf import PdfReader

source = Path('speaking-impromptu-hkpf-data.js').read_text()
rows = json.loads(re.search(r'const raw = (.*);', source)[1])['shortPhrase']
sheet = '\n'.join(page.extract_text() for page in PdfReader(sys.argv[1]).pages)
# Remove repeated sheet headings and standalone WHO citation labels.
sheet = re.sub(r"^(?:Topic Type 思路|世界衛生組織(?:\+1)?)\s*$", "", sheet, flags=re.M)
headers = '|'.join(re.escape(title + ' ' + kind) for title, kind, _ in rows)
blocks = re.split(r'^(' + headers + r')(?=\s)', sheet, flags=re.M)
scripts = {}
for header, body in zip(blocks[1::2], blocks[2::2]):
    title = header[:-2]
    assert title not in scripts
    ideas, text = body.split('Good morning,', 1)
    script = 'Good morning, ' + ' '.join(text.split())
    assert '→' in ideas and not re.search('[一-鿿]|→|Good morning,', script[1:]), title
    assert len(script.split()) > 150 and script.endswith(('.', '!', '?')), title
    scripts[title] = script
assert len(scripts) == sheet.count('Good morning,') == 379
assert set(row[0] for row in rows) - scripts.keys() == {'Ministerial System'}
print('window.EDMUND_SPEAKING_IMPROMPTU_HKPF_SCRIPTS = Object.freeze('
      + json.dumps(scripts, ensure_ascii=False, indent=2) + ');')
