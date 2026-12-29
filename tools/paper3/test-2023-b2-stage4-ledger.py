#!/usr/bin/env python3
import json
from hashlib import sha256
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
units_text = (ROOT / 'paper3/2023-b2/curation/source-units.js').read_text(encoding='utf-8')
units = json.loads(units_text.split('const sourceUnits23 = ', 1)[1].split('\nconst archivedDataRows23=', 1)[0].rstrip(';\n'))
ledger = json.loads((ROOT / 'paper3/2023-b2/stage4-evidence-ledger.json').read_text(encoding='utf-8'))
boundaries = json.loads((ROOT / 'tools/paper3/2023-b2-stage4-reviewed-boundaries.json').read_text(encoding='utf-8'))
layout_text = (ROOT / 'paper3/2023-b2/curation/reference/layout.js').read_text(encoding='utf-8')
pages = json.loads(layout_text.split('const nativePages23=', 1)[1].split('];const referenceShell23=', 1)[0] + ']')

HISTORICAL_SOURCE = {5:28, 6:21, 7:46, 8:27, 9:47, 10:50}
EXPECTED_SOURCE = {**HISTORICAL_SOURCE,10:51}
EXPECTED_ANALYSIS = {5:62, 6:40, 7:71, 8:61, 9:90, 10:104}
EXPECTED_TYPES = {1:22, 2:65, 3:32, 4:1, 5:55, 6:45}
EXPECTED_STATUSES = {
    '不寫入答案':93, '只作指路':27, '只保留結論':17, '只控制語氣／格式':14,
    '只用來判斷證據狀態':16, '合併寫入':48, '獨立寫入':5,
}
PROMPTS = ['這句在說甚麼', '這句有甚麼用', '為甚麼採用這個作答決定', '答案可以怎樣處理']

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
        if self.skip: self.skip -= 1
    def handle_data(self, data):
        if not self.skip: self.text.append(data)

# G183 preserves the 219 historical quote boundaries. G180 adds the printed
# acknowledgement as one physical sentence, not four new fragments.
historic = units[:219]
assert len(historic) == 219
assert len({unit['id'] for unit in historic}) == 219
assert Counter(u['p'] for u in historic) == HISTORICAL_SOURCE
assert sum(len(u['componentIds']) for u in historic) == 424
assert len({clause for u in historic for clause in u['componentIds']}) == 424
historic_order = [(u['id'],u['p'],u['q']) for u in historic]
assert sha256(json.dumps(historic_order,ensure_ascii=False,separators=(',',':')).encode()).hexdigest() == '8c29a78ae31b2661ce87641d026b851373180399463d266991eee7c632d1b338'
assert len(units) == boundaries['total'] == 220
assert len({unit['id'] for unit in units}) == 220
assert units[-1]['id'] == 'p10-u51' and units[-1]['t'] == 6
assert units[-1]['q'] == 'Sources of materials used in this paper will be acknowledged in the HKDSE Question Papers booklet published by the Hong Kong Examinations and Assessment Authority at a later stage.'
assert units[-1]['componentCount'] == 4 and units[-1]['status'] == '不寫入答案'
assert units[-1]['componentIds'] == [
    'df-p10-sources-of-materials-used-in-this-paper-will-be-acknowledged',
    'df-p10-in-the-hkdse-question-papers-booklet',
    'df-p10-published-by-the-hong-kong-examinations-and-assessment-authority',
    'df-p10-at-a-later-stage'
]
for name in ['評分資料','評分指引']:
    assert name not in units_text and name not in json.dumps(ledger,ensure_ascii=False)
assert '推斷' in next(u for u in units if u['id']=='p5-u18')['a']
assert sum(len(u['componentMarks']) for u in units) == 414
assert sum(len(u['relatedVisualSelectors']) for u in units) == 14
assert Counter(unit['p'] for unit in units) == EXPECTED_SOURCE
assert Counter(unit['t'] for unit in units) == EXPECTED_TYPES
assert Counter(unit['status'] for unit in units) == EXPECTED_STATUSES
assert [(unit['id'], unit['p'], unit['q']) for unit in units] == [
    (unit['id'], unit['p'], unit['q']) for unit in boundaries['units']
]

inventory = {item['id']: item for item in ledger['clauseAnalysisInventory']}
mapped, excluded = [], []
for page in range(5, 11):
    page_units = [unit for unit in units if unit['p'] == page]
    assert [unit['id'] for unit in page_units] == [f'p{page}-u{index}' for index in range(1, EXPECTED_SOURCE[page] + 1)]
    parser = SourceParser(); parser.feed(pages[page - 1])
    source = norm(' '.join(parser.text))
    # Reconstruct the DOM text without introducing whitespace at element edges.
    # JS indexes by UTF-16 code unit. D10 contains a two-code-unit wink emoji.
    printed = ''.join(parser.text).encode('utf-16-le')
    def extract(a,b):
        return printed[2*a:2*b].decode('utf-16-le')
    cursor = print_cursor = 0
    leftovers = []
    for unit in page_units:
        start, end = unit['textStart'], unit['textEnd']
        assert print_cursor <= start < end and extract(start,end) == unit['q'], unit['id']
        before = extract(print_cursor,start).strip()
        if before: leftovers.append(before)
        print_cursor = end
        for mark in unit['componentMarks']:
            piece = extract(mark['textStart'],mark['textEnd'])
            assert piece == mark.get('paperText',mark['q']), mark['id']
            assert norm(piece) == norm(mark['q']), mark['id']
            assert mark['sourceStart'] == len(norm(extract(0,mark['textStart']))), mark['id']
            if mark.get('metadata'):
                assert piece in {'Frame 1','Frame 3','Frame 4','Frame 8'} and mark['textEnd'] == start
            else:
                assert start <= mark['textStart'] < mark['textEnd'] <= end, mark['id']
        assert unit['kind'] == 'text'
        assert unit['q'] == unit['excerpt'] and unit['translation']
        assert unit['typeLabel'] and unit['status'] in EXPECTED_STATUSES
        assert [prompt['label'] for prompt in unit['prompts']] == PROMPTS
        assert all(prompt['text'] for prompt in unit['prompts'])
        assert unit['componentCount'] == len(unit['componentIds']) > 0
        text_components = [inventory[item] for item in unit['componentIds'] if inventory[item]['kind'] == 'text']
        assert [mark['id'] for mark in unit['componentMarks']] == [item['id'] for item in text_components]
        assert all(mark['q'] == item['excerpt'] and mark['t'] == item['t'] and mark['sourceStart'] >= 0
                   for mark, item in zip(unit['componentMarks'], text_components))
        task_types = {item['t'] for item in text_components if 1 <= item['t'] <= 3}
        assert len(task_types) <= 1
        if task_types: assert unit['t'] == next(iter(task_types)), f"task clue flattened in {unit['id']}"
        assert len(unit['legacyKeys']) >= len(unit['componentIds'])
        mapped.extend(unit['componentIds'])
        excluded.extend(item['analysisId'] for item in unit['documentedExclusions'])
        needle = norm(unit['excerpt'])
        position = source.find(needle, cursor)
        assert position >= 0, f"missing/inverted source unit: {unit['id']} {unit['excerpt']!r} after {cursor}"
        cursor = position + len(needle)
        for selector in unit['relatedVisualSelectors']:
            required_classes = re.findall(r'\.([a-zA-Z0-9_-]+)', selector)
            assert all(parser.classes[name] for name in required_classes), f"missing visual target: {unit['id']} {selector}"
            nth = re.search(r'nth-child\((\d+)\)', selector)
            if nth: assert parser.classes['story-frame'] >= int(nth.group(1))

    tail = extract(print_cursor,len(printed)//2).strip()
    if tail: leftovers.append(tail)
    # Independent coverage check. Unless identified as a label, speaker,
    # visual or page number, no printed word or punctuation may remain.
    assert leftovers == ['原生文字重建'] + {
        5:[],
        6:['Frame 1','Frame 3','Frame 4','Frame 8'],
        7:['Archie:', 'William:'] * 7,
        8:[],
        9:[],
        10:['☺','😉','2023-DSE-ENG LANG 3-B2-DF-1080']
    }[page], (page,leftovers)
assert len(mapped) == 428 and len(set(mapped)) == 428
assert excluded == []
assert len(set(mapped + excluded)) == 428
assert ledger['total'] == 220 and ledger['byPage'] == {str(k):v for k,v in EXPECTED_SOURCE.items()}
assert ledger['clauseAnalysisTotal'] == 428
assert ledger['clauseAnalysisByPage'] == {str(k):v for k,v in EXPECTED_ANALYSIS.items()}
assert len(ledger['units']) == 220 and len(ledger['clauseAnalysisInventory']) == 428
assert {item['id'] for item in ledger['clauseAnalysisInventory']} == set(mapped + excluded)
assert Counter(item['disposition'] for item in ledger['clauseAnalysisInventory']) == {
    'learner-facing analysis':428
}
assert ledger['reviewStatus'] == {'nativeReader':'NOT RUN', 'studentWithoutMarkingScheme':'NOT RUN', 'projectOwner':'NOT RUN'}
assert ledger['certification'] == 'UNCERTIFIED'

index = (ROOT / 'paper3/2023-b2/curation/index.html').read_text(encoding='utf-8')
shell = (ROOT / 'paper3/2023-b2/curation/reference-shell.js').read_text(encoding='utf-8')
assert 'const sourceUnits23Meta = ' in index and '"total": 220' in index and '"clauseAnalysisTotal": 428' in index
assert 'Stage 5 尚未' not in index
assert 'curation-model-essay' in index
for name in ['source-units.js','guide-data.js','journey.js','evidence.js']:
    script = (ROOT / 'paper3/2023-b2/curation' / name).read_text(encoding='utf-8').rstrip()
    assert script and f'<script data-reader-source="{name}">\n{script}\n</script>' in index, name
assert 'curation-authority-analysis' in index and 'curation-visual-target' in index
assert 'review-emoticon-smile' in index and 'review-emoticon-wink' in index
assert 'Sources of materials used in this paper will be acknowledged' in index
assert 'migrateGuideDoneKeys23' in shell and 'row.componentIds.every' in shell
assert "readerStore23.getItem('cur23-translation')==='1'" in index
assert "readerStore23.setItem('cur23-translation',lang?'1':'0')" in index
assert '\nrender();\n' not in units_text

print('PASS: 219 historical readings plus 1 acknowledgement, all 428 analyses, precise ranges, order, visuals, migration and embedded writing modules.')
