#!/usr/bin/env python3
"""Rebuild the 2014 B1 DF 5–10 teaching data from the teacher's checked records.

Run with a folder containing the learner Markdown and matching teacher archive.
Default mode checks the committed files. --write only updates the fact data and
the source ledger, after validating all anchors in the existing native reader.
No OCR, fuzzy matching, generated analysis, or network access is used.
"""
import argparse
import collections
import csv
import hashlib
from html.parser import HTMLParser
import io
import json
from pathlib import Path
import re
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
LESSON = ROOT / "paper3/2014-b1"
AUTHORITY = "2014_B1_Paper3_逐句及圖像深度分析.md"
ARCHIVE = "2014_B1_Paper3_Analysis_and_Teacher_Records.zip"
MD_DIGEST = "d6a5f5110d8b75b38f82320c914e059f835e73db7ceb0ca2d46afc503b440beb"
CHECKS = "06b_Excerpt_Checks.csv"
REVIEW = "07_Unit_Semantic_Review.csv"
SOURCE = {
    "D5": (5, "complaint"), "D6": (6, "association"), "DS": (6, "association"),
    "DE": (6, "association"), "D7": (7, "forum"), "DF": (7, "forum"),
    "D8": (8, "foreword"), "DG": (8, "statistics"), "D9": (9, "interview"),
    "DK": (9, "interview"), "DT": (10, "newsletter"),
}
GROUPS = {"D7-04": 8, "DG-17": 5, "D9-02": 17, "DT-10": 3}
COUNTS = {5: 21, 6: 45, 7: 63, 8: 43, 9: 53, 10: 37}
FREQUENCIES = {1: 11, 2: 15, 3: 25, 4: 54, 5: 98, 6: 59}
FIELDS = ("Meaning", "Role in context", "Evidence, alternatives and omission test",
          "Prescribed action")


def check(condition, what):
    if not condition:
        raise ValueError(what)


class Source(HTMLParser):
    """Collect text under each manually placed target, including inline emphasis."""
    void = set("area base br col embed hr img input link meta param source track wbr".split())

    def __init__(self, html):
        super().__init__()
        self.stack = []
        self.anchors = collections.defaultdict(list)
        self.totals = []
        self.feed(html)
        self.close()

    def handle_starttag(self, name, attrs):
        props = dict(attrs)
        page = props.get("id", "")
        entry = props.get("data-fact")
        parent_page = self.stack[-1][1] if self.stack else ""
        page = page if page.startswith("page-") else parent_page
        parts = []
        if entry:
            if entry == "D8-02":
                check(self.stack[-1][0] == "h3", "Repeated Foreword must use the printed subheading")
            check(not any(n in ("details", "script", "template") for n, *_ in self.stack),
                  f"{entry} outside the native paper")
            check("hidden" not in props, f"{entry} hidden")
            self.anchors[entry].append((page, name, parts))
        if name == "text" and page == "page-8":
            self.totals.append(parts)
        if name not in self.void:
            self.stack.append((name, page, parts if entry or name == "text" else None))

    def handle_endtag(self, name):
        if name in self.void:
            return
        check(self.stack and self.stack[-1][0] == name, f"Unbalanced {name} at {self.getpos()}")
        self.stack.pop()

    def handle_data(self, value):
        for _, _, parts in self.stack:
            if parts is not None:
                parts.append(value)


def records(folder):
    raw = (folder / AUTHORITY).read_bytes()
    check(hashlib.sha256(raw).hexdigest() == MD_DIGEST, "Review a changed edition before rebuilding")
    lines = raw.decode("utf8").splitlines()
    with ZipFile(folder / ARCHIVE) as z:
        check(z.read(AUTHORITY) == raw, "Mismatch between archive and teaching edition")
        def rows(filename, digest):
            content = z.read(filename)
            check(hashlib.sha256(content).hexdigest() == digest, filename)
            return list(csv.DictReader(io.StringIO(content.decode("utf-8-sig"))))
        excerpts = rows(CHECKS, "b393a97949f4dd43a7597e1329bd8a513951fb9153a7b28f100ce1bed6412df5")
        units = rows(REVIEW, "ff6bb048dbb215b332f596b7608ef0773a6129ff7dc3ac3cd59859ee0c4774fc")
    check(len(units) == len(excerpts) == 662, "Incomplete learner inventory")
    matched = []
    for unit, excerpt in zip(units, excerpts):
        key = unit["Entry"]
        check(key == excerpt["Review entry"] and unit["Line"] == excerpt["Learner MD line"], key)
        code = key.split("-")[0]
        if code not in SOURCE:
            continue
        page, source = SOURCE[code]
        check(unit["Origin"].split()[0] == f"D{page}", key)
        line = int(unit["Line"])
        block = []
        for text in lines[line-1:]:
            if text == "---":
                break
            block.append(text.rstrip())
        check(block[0].startswith("### "), key)
        modality = excerpt["Modality"]
        original = excerpt["Recovered excerpt"]
        observation = excerpt["Recovered observation"]
        quote = original or observation
        check(quote and quote == unit["Exact clause or observation"], key)
        if original:
            check(f"**Excerpt:** “{original}”" in block, key + " English")
        if observation:
            check(f"**Visual observation:** {observation}" in block, key + " visual")
        category, decision = unit["Source decision"].split(" · ")
        number, label = category.split(" ", 1)
        translation = unit["Translation / description"]
        check(f"**類型：** {category}" in block and f"**作答決定：** {decision}" in block, key)
        check(any(t.endswith(f"「{translation}」") for t in block), key + " translation")
        analysis = [unit[field] for field in FIELDS]
        check(analysis == [t.split("** ", 1)[1] for t in block if t.startswith("- **")],
              key + " analysis wording or order")
        attribution = next((t.split("** ", 1)[1] for t in block if t.startswith("**出處：**")), "")
        matched.append(dict(id=key, page=page, source=source, quote=quote, translation=translation,
                            type=int(number), label=label, decision=decision, analysis=analysis,
                            modality=modality, observation=observation,
                            speaker=attribution, heading=block[0][4:], line=line))
    check(collections.Counter(r["page"] for r in matched) == COUNTS, "Page totals")
    check(collections.Counter(r["type"] for r in matched) == FREQUENCIES, "Type totals")
    check(len({r["id"] for r in matched}) == len(matched), "Repeated IDs")
    return matched


def validate(source, facts):
    check(set(source.anchors) == {r["id"] for r in facts}, "Unexpected or missing targets")
    check(len(source.totals) == 14, "Only 7 ticks, 5 years and two axis labels belong on this chart")
    for fact in facts:
        key = fact["id"]
        targets = source.anchors[key]
        check(len(targets) == GROUPS.get(key, 1), key + " anchor count")
        for page, tag, parts in targets:
            check(page == f"page-{fact['page']}", key + " page")
            if fact["modality"] != "visual":
                check("".join(parts) == fact["quote"], key + " exact text")
            else:
                expected = {"D7-04":"header", "DG-17":"rect", "DG-18":"svg",
                            "D9-02":"strong", "DT-10":"p"}.get(key, "img")
                check(tag == expected, key + " visual")


def outputs(facts, source):
    data = ["// 2014 B1 DF 5–10. Regenerate with tools/2014-b1-prepare-facts.py.",
            "// Paper order in this file is independent of the learner route.",
            "window.EDMUND_2014_B1_FACTS = ["]
    ledger = [
        "# 2014 B1 · Stage 4 source ledger", "",
        "The printed Data File and reader page numbers match. After the interleaved blank, "
        "the corresponding original PDF page is the printed number plus one. This inventory "
        "uses source order. A learner detour or confirmation does not create a second fact.", "",
        f"Source edition · {AUTHORITY}", "", f"SHA-256 · `{MD_DIGEST}`", "",
        "The teacher archive supplies the exact excerpt checks and the semantic review. "
        "The validator checks the Markdown against both tables, all 1,048 analysis fields, "
        "262 translations or visual descriptions, and the corresponding native targets. "
        "The other 400 entries describe the question booklet (54), DF 1–4 (91) and audio (255). "
        "They are outside this close-reading inventory. The existing instructions and recording "
        "remain available as supporting evidence.", "",
        "## Page and target audit", "",
        "| Printed / reader | Source | Count | Text | Mixed | Visual |",
        "|---|---|---:|---:|---:|---:|",
    ]
    for name in dict.fromkeys(f["source"] for f in facts):
        group = [f for f in facts if f["source"] == name]
        counts = collections.Counter(f["modality"] for f in group)
        ledger.append(f"| {group[0]['page']} | {name} | {len(group)} | {counts['text']} | "
                      f"{counts['mixed']} | {counts['visual']} |")
    ledger.extend([
        "", "All 253 text or mixed targets are exact matches including punctuation. "
        "The nine visual observations point to original images, chart elements, speaker labels, "
        "forum bylines or newsletter labels. D7-04 covers eight bylines, DG-17 five bars, "
        "D9-02 seventeen speaker labels and DT-10 three owner lines. Each is one observation.", "",
        "The native reconstruction now retains the two browser addresses and forum pagination. "
        "The chart axis, grid and approximate readings follow the scan. There are no exact totals "
        "printed on the bars. The interview retains speaker labels within the matching lead clauses. "
        "The three owner lines sit above their stories and speech tails face the corresponding images. "
        "No record is attached to the original-image disclosure or a translation.", "",
        "## Teaching units", "",
        "The JavaScript line points to `paper3/2014-b1/super-curation-stage4-data.js`. "
        "The target is in `paper3/2014-b1/index.html`. The four analysis fields retain "
        "meaning, function, rationale and recommended treatment in that order. "
        "A classification describes a source unit. It does not imply a bank entry.", "",
        "| ID | Page | Source | Original clause or visual observation | Native target | Mode | Type | Decision | Source line | JS line |",
        "|---|---:|---|---|---|---|---|---|---:|---:|"
    ])
    for i, f in enumerate(facts):
        text = json.dumps(f, ensure_ascii=False, separators=(", ", ": "))
        data.append("  " + text + ("," if i+1 < len(facts) else ""))
        key = f["id"]
        selector = f'#page-{f["page"]} [data-fact~="{key}"]'
        quote = f["quote"].replace("|", "\\|")
        ledger.append(f"| {key} | {f['page']} | {f['source']} | {quote} | `{selector}` | "
                      f"{f['modality']} | {f['type']} {f['label']} | {f['decision']} | "
                      f"{f['line']} | {len(data)} |")
    data.append("];")
    return {LESSON/"super-curation-stage4-data.js":"\n".join(data)+"\n",
            ROOT/"docs/paper3/2014_B1_STAGE4_SOURCE_LEDGER.md":"\n".join(ledger)+"\n"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, help="2014 B1 teacher package directory")
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    facts = records(args.folder)
    source = Source((LESSON/"index.html").read_text(encoding="utf8"))
    validate(source, facts)
    for path, result in outputs(facts, source).items():
        if args.write:
            path.write_text(result, encoding="utf8")
        check(path.read_text(encoding="utf8") == result, f"Outdated {path}")
    print("PASS 2014 B1 · 262 DF units, 253 text matches, 9 visual observations, 1,048 analysis fields")


if __name__ == "__main__":
    main()
