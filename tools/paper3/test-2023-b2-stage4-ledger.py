#!/usr/bin/env python3
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
units_text = (ROOT / 'paper3/2023-b2/curation/source-units.js').read_text(encoding='utf-8')
units = json.loads(units_text.split('const sourceUnits23 = ', 1)[1].split('\nconst archivedDataRows23=', 1)[0].rstrip(';\n'))
layout_text = (ROOT / 'paper3/2023-b2/curation/reference/layout.js').read_text(encoding='utf-8')
pages = json.loads(layout_text.split('const nativePages23=', 1)[1].split('];const referenceShell23=', 1)[0] + ']')

def norm(value):
    return ''.join(char.lower() for char in value if char.isalnum())

class SourceParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = 0
        self.text = []
        self.classes = Counter()
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = set(attrs.get('class', '').split())
        self.classes.update(classes)
        excluded = tag in {'details', 'header', 'textarea'} or 'translation' in classes
        if self.skip:
            if tag not in {'br', 'img', 'input', 'meta', 'link', 'hr'}: self.skip += 1
        elif excluded:
            self.skip = 1
    def handle_endtag(self, tag):
        if self.skip:
            self.skip -= 1
    def handle_data(self, data):
        if not self.skip:
            self.text.append(data)

assert len(units) == 428
assert len({unit['id'] for unit in units}) == 428
assert Counter(unit['p'] for unit in units) == {5:62, 6:40, 7:71, 8:61, 9:90, 10:104}
assert Counter(unit['t'] for unit in units) == {1:35, 2:99, 3:55, 4:1, 5:167, 6:71}
assert Counter(unit['status'] for unit in units) == {
    '不寫入答案':206, '只作指路':46, '只保留結論':26, '只控制語氣／格式':25,
    '只用來判斷證據狀態':39, '合併寫入':80, '獨立寫入':6,
}

for unit in units:
    assert unit['id'].startswith(f"df-p{unit['p']}-")
    assert unit['kind'] in {'text', 'visual'}
    assert unit['translation'] and unit['typeLabel'] and len(unit['prompts']) == 4
    assert len({prompt['label'] for prompt in unit['prompts']}) == 4

for page in range(5, 11):
    parser = SourceParser(); parser.feed(pages[page - 1])
    source = norm(' '.join(parser.text))
    cursor = 0
    for unit in (item for item in units if item['p'] == page):
        if unit['kind'] == 'visual':
            required_classes = re.findall(r'\.([a-zA-Z0-9_-]+)', unit['visualSelector'])
            assert all(parser.classes[name] for name in required_classes), f"missing visual target class: {unit['id']} {unit['visualSelector']}"
            nth = re.search(r'nth-child\((\d+)\)', unit['visualSelector'])
            if nth: assert parser.classes['story-frame'] >= int(nth.group(1)), f"missing storyboard frame: {unit['id']}"
            continue
        needle = norm(unit['excerpt'])
        position = source.find(needle, cursor)
        assert position >= 0, f"missing/inverted text unit: {unit['id']} {unit['excerpt']!r} after {cursor}"
        cursor = position + len(needle)

index = (ROOT / 'paper3/2023-b2/curation/index.html').read_text(encoding='utf-8')
assert 'const sourceUnits23Meta = ' in index and '"total": 428' in index
assert 'Stage 4 已完成；Stage 5 尚未開放。' in index
assert 'curation-authority-analysis' in index
assert 'curation-visual-target' in index
assert 'review-emoticon-smile' in index and 'review-emoticon-wink' in index
assert 'Sources of materials used in this paper will be acknowledged' in index
assert "readerStore23.getItem('cur23-translation')==='1'" in index
assert "readerStore23.setItem('cur23-translation',lang?'1':'0')" in index
assert '\nrender();\n' not in units_text

print('PASS: 428 Stage 4 units, source order, visual targets, schema, gating and embedded reader verified.')
