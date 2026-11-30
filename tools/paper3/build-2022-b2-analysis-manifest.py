#!/usr/bin/env python3
"""Build the reviewed 2022 B2 fact-line manifest from the supplied revised PDF.

The PDF is the editorial source requested by the project owner.  This builder keeps
the source wording, translation, Type and authored analysis together, atomises
slash-separated units, and labels provenance.  It does not use the marking scheme
to decide learner-facing classifications.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import pdfplumber


HEADERS = (
    "Edmund Education -",
    "有免費每日通訊學英文！",
    "“- Knowledge pays",
    "港大畢業,",
)

RECORD_RE = re.compile(
    r'(?ms)^\\?"(.*?)"\n(.*?)類型\s*：\s*(.*?)\n分析\s*：\s*(.*?)(?=^\\?"|\Z)'
)

SECTION_BY_PAGE = (
    (20, 21, "situation", "Situation"),
    (22, 23, "listening-notes", "Listening note-taking sheet"),
    (24, 31, "boss-letter", "Email from Floyd Mann"),
    (32, 43, "page-5", "Newspaper clipping and Emily Plays travel blog"),
    (44, 51, "page-6", "Extracts from Pris Fong's diary"),
    (52, 58, "page-7", "Shiny Diamond performance report"),
    (59, 63, "page-8", "Customer survey and products brochure"),
    (64, 69, "page-9", "Residents' Association email"),
    (70, 74, "page-10", "2015 accident attachment"),
    (75, 85, "page-11", "Management Committee minutes"),
    (86, 105, "podcast", "Official Part B recording tapescript"),
)

# Candidate-visible native-reader units which the revised analysis PDF does not
# enumerate.  They remain in the reviewed ledger so no printed clause silently
# disappears.  IDs are the stable page/ordinal IDs produced by atomicSource().
NATIVE_SUPPLEMENTS = (
    ("p1-1", "ENGLISH LANGUAGE PAPER 3", "英國語文科試卷三", 5),
    ("p1-2", "PART B2", "乙部二", 5),
    ("p1-3", "DATA FILE", "資料檔", 5),
    ("p1-4", "GENERAL INSTRUCTIONS", "一般指示", 5),
    ("p1-5", "Refer to the General Instructions on Page 1 of the Question-Answer Book for Part A.", "請參閱甲部問答冊第 1 頁的一般指示。", 5),
    ("p1-6", "INSTRUCTIONS FOR PART B2", "乙部二指示", 5),
    ("p1-7", "The Question-Answer Book for Part B2 is inserted into this Data File.", "乙部二問答冊夾附於此資料檔內。", 5),
    ("p1-8", "For Part B, attempt EITHER those tasks in Part B1 (Tasks 5 – 7) OR those in Part B2 (Tasks 8 – 10).", "乙部只須選答乙部一（任務 5 至 7）或乙部二（任務 8 至 10）。", 5),
    ("p1-9", "You are advised to use a pen for Part B.", "建議用原子筆作答乙部。", 5),
    ("p1-10", "The Data Files will NOT be collected at the end of the examination.", "考試結束時不會收回資料檔。", 5),
    ("p1-11", "Do NOT write your answers in the Data Files.", "切勿在資料檔內填寫答案。", 5),
    ("p1-12", "Hand in only ONE Question-Answer Book for Part B, either B1 or B2, and tie it with the Question-Answer Book for Part A.", "乙部只交一本問答冊（乙部一或乙部二），並與甲部問答冊綁在一起。", 5),
    ("p2-1", "Part B", "乙部", 5),
    ("p2-2", "Situation", "情境", 5),
    ("p2-9", "Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks.", "錄音播放前有五分鐘閱讀問答冊及資料檔，熟悉情境和任務。", 5),
    ("p2-10", "Complete the tasks by following the instructions in the Question-Answer Book and on the recording.", "按照問答冊及錄音的指示完成任務。", 5),
    ("p2-11", "You will find all the information you need in the Question-Answer Book, the Data File and on the recording.", "所需資料可在問答冊、資料檔及錄音中找到。", 5),
    ("p2-12", "As you listen you can make notes on page 3 of the Data File.", "聆聽時可在資料檔第 3 頁做筆記。", 5),
    ("p2-13", "You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File.", "現在有五分鐘熟悉問答冊及資料檔。", 5),
    ("p2-14", "Contents", "目錄", 5),
    ("p2-15", "Listening note-taking sheet for the Wish You Were Here podcast 3", "《Wish You Were Here》播客聆聽筆記表，第 3 頁", 5),
    ("p2-16", "Email from Floyd Mann 4", "Floyd Mann 的電郵，第 4 頁", 5),
    ("p2-17", "Newspaper Clipping from the Hong Kong Newspaper 5", "《Hong Kong Newspaper》剪報，第 5 頁", 5),
    ("p2-18", "Emily Plays Travel Blog 5", "Emily Plays 旅遊網誌，第 5 頁", 5),
    ("p2-19", "Extracts from Pris Fong’s Diary 6", "Pris Fong 日記節錄，第 6 頁", 5),
    ("p2-20", "Shiny Diamond Performance Report 7", "Shiny Diamond 業績報告，第 7 頁", 5),
    ("p2-21", "2022 Shiny Diamond Customer Survey Results 8", "2022 Shiny Diamond 顧客調查結果，第 8 頁", 5),
    ("p2-22", "Shiny Diamond Products Brochure Page 8", "Shiny Diamond 產品冊，第 8 頁", 5),
    ("p2-23", "Email from Wan Yuen Estate Residents’ Association 9", "Wan Yuen Estate Residents’ Association 的電郵，第 9 頁", 5),
    ("p2-24", "Attachment to the Wan Yuen Estate Residents’ Association Email 10", "居民協會電郵附件，第 10 頁", 5),
    ("p2-25", "Meeting Minutes of the Shiny Diamond Management Committee 11", "Shiny Diamond 管理委員會會議紀錄，第 11 頁", 5),
    ("p3-1", "Listening note-taking sheet for the Wish You Were Here podcast", "《Wish You Were Here》播客聆聽筆記表", 5),
    ("p5-36", "I was worried I’d overstepped the mark...", "我擔心自己說得太過分了……", 6),
    ("p11-6", "Mr Lai said that since the incident Shiny Diamond now worked closely with each building’s management office to ensure regular maintenance was carried out.", "Lai 先生說，自事故後 Shiny Diamond 會與各大廈管理處緊密合作，確保定期保養。", 2),
)


def compact(value: str) -> str:
    value = value.replace("\u00ad", "").replace("\u2011", "-")
    value = re.sub(r"\s+", " ", value).strip()
    return value


def section_for(page: int) -> tuple[str, str]:
    for start, end, section, title in SECTION_BY_PAGE:
        if start <= page <= end:
            return section, title
    raise ValueError(f"No section for PDF page {page}")


def type_number(raw: str) -> int:
    match = re.search(r"[1-6]", raw)
    if not match:
        raise ValueError(f"Missing Type in {raw!r}")
    return int(match.group())


def answer_status(kind: int, raw: str) -> str:
    if kind in (1, 2, 3):
        return "direct-answer"
    if kind == 4:
        return "paraphrase-only"
    if kind == 5:
        return "guidance-not-answer"
    return "exclude"


def clean_translation(raw: str) -> str:
    raw = raw.replace("[", " ").replace("]", " ")
    raw = raw.replace("「", " ").replace("」", " ")
    return compact(raw)


def split_atomic(text: str) -> list[str]:
    return [compact(item) for item in re.split(r"\s+/\s+", text) if compact(item)]


def prompts(quote: str, translation: str, kind: int, status: str, analysis: str) -> list[dict[str, str]]:
    task = {1: "Task 8", 2: "Task 9", 3: "Task 10"}.get(kind)
    short = quote if len(quote) <= 72 else quote[:69].rstrip() + "..."
    authored = [compact(x) for x in re.split(r"[。！？]\s*|\n+", analysis) if len(compact(x)) > 8]
    reason = authored[0] if authored else "按這一個獨立單位的語境判斷，不可只看關鍵字。"
    consequence = authored[1] if len(authored) > 1 else reason
    if status == "direct-answer":
        action = f"把可核實意思存入 {task} 證據庫；按文類改寫，不整句照抄。"
    elif status == "paraphrase-only":
        action = "只保留相關意思，按讀者、語氣和文類重新表達。"
    elif status == "guidance-not-answer":
        action = "用作辨認任務、來源或閱讀方向，不放入作文正文。"
    else:
        action = "保留在來源順序作辨識，但不收入任何寫作證據庫。"
    return [
        {"label": "先定位", "text": f"原文單位是「{short}」；只分析這一個單位。"},
        {"label": "再判讀", "text": reason},
        {"label": "答案動作", "text": action},
        {"label": "最後核對", "text": f"核對中文「{translation or '（視覺／標題單位）'}」及後文：{consequence}"},
    ]


def build(pdf_path: Path) -> dict:
    page_text: dict[int, str] = {}
    with pdfplumber.open(pdf_path) as document:
        if len(document.pages) != 108:
            raise ValueError(f"Expected 108 PDF pages, found {len(document.pages)}")
        for page_number in range(20, 106):
            text = document.pages[page_number - 1].extract_text(
                x_tolerance=2, y_tolerance=2, layout=False
            ) or ""
            lines = [
                line for line in text.splitlines()
                if not any(line.startswith(header) for header in HEADERS)
            ]
            page_text[page_number] = "\n".join(lines)

    joined = "\n".join(
        f"\n@@PDF_PAGE:{number}@@\n{page_text[number]}" for number in page_text
    )
    matches = list(RECORD_RE.finditer(joined))
    if len(matches) != 173:
        raise ValueError(f"Expected 173 authored records, parsed {len(matches)}")

    records: list[dict] = []
    for source_index, match in enumerate(matches, 1):
        prefix = joined[:match.start()]
        page_match = list(re.finditer(r"@@PDF_PAGE:(\d+)@@", prefix))[-1]
        pdf_page = int(page_match.group(1))
        section, section_title = section_for(pdf_page)
        quote_group = compact(match.group(1).replace('\\"', '"'))
        translation_group = clean_translation(match.group(2))
        raw_type = compact(match.group(3))
        analysis = compact(match.group(4).split("@@PDF_PAGE:", 1)[0])
        kind = type_number(raw_type)
        status = answer_status(kind, raw_type)
        quotes = split_atomic(quote_group)
        translations = split_atomic(translation_group)
        for part_index, quote in enumerate(quotes, 1):
            translation = (
                translations[part_index - 1]
                if len(translations) == len(quotes)
                else translation_group
            )
            record_id = f"2022-{section}-{source_index:03d}-{part_index:02d}"
            provenance_kind = (
                "official-recording-tapescript" if section == "podcast"
                else "authentic-candidate-visible-source"
            )
            records.append({
                "id": record_id,
                "section": section,
                "sectionTitle": section_title,
                "quote": quote,
                "translation": translation,
                "type": kind,
                "answerStatus": status,
                "analysis": analysis,
                "prompts": prompts(quote, translation, kind, status, analysis),
                "provenance": {
                    "content": provenance_kind,
                    "analysis": "third-party-revised-benchmark",
                    "pdfPage": pdf_page,
                    "sourceRecord": source_index,
                },
            })

    native_records = []
    for source_id, quote, translation, kind in NATIVE_SUPPLEMENTS:
        status = answer_status(kind, str(kind))
        if kind == 2:
            analysis = "這是事故後已採取的具體改善措施，可直接用來回應居民對旋轉立方體安全及保養的憂慮。"
        elif kind == 6:
            analysis = "這只是作者當刻的情緒反應，沒有提供 Task 8、9 或 10 所需的答案內容。"
        else:
            analysis = "這是原卷的標題、行政指示或目錄定位資料；保留作完整來源覆蓋，但不當作三篇寫作的內容點。"
        native_records.append({
            "id": f"2022-native-{source_id}",
            "section": "instructions" if source_id.startswith("p1-") else f"page-{source_id.split('-')[0][1:]}",
            "sectionTitle": "Candidate-visible native source supplement",
            "quote": quote,
            "translation": translation,
            "type": kind,
            "answerStatus": status,
            "analysis": analysis,
            "prompts": prompts(quote, translation, kind, status, analysis),
            "provenance": {
                "content": "authentic-candidate-visible-source",
                "analysis": "project-reviewed-native-source-ledger",
                "sourceRecord": source_id,
            },
        })

    return {
        "version": "2022-b2-reviewed-analysis-v1",
        "source": pdf_path.name,
        "authoredRecordCount": len(matches),
        "atomicRecordCount": len(records),
        "records": records,
        "nativeSupplementRecords": native_records,
    }


def main() -> None:
    if len(sys.argv) not in (3, 4):
        raise SystemExit("usage: build-2022-b2-analysis-manifest.py SOURCE.pdf OUTPUT.js [LEDGER.md]")
    source, output = map(Path, sys.argv[1:3])
    payload = build(source)
    body = (
        "/* Generated from the project-owner supplied revised 2022 B2 PDF. */\n"
        "window.EDMUND_2022_B2_ANALYSIS = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
    )
    output.write_text(body, encoding="utf-8")
    if len(sys.argv) == 4:
        ledger = Path(sys.argv[3])
        rows = [
            "# 2022 B2 reviewed source-unit and revision ledger",
            "",
            f"Generated from `{source.name}` plus the candidate-visible native supplement decisions committed in this builder.",
            "",
            "This ledger records 342 reviewed learner-facing units. Runtime binding is verified separately by the browser parity gate; a count alone is not certification.",
            "",
            "| Stable ID | Provenance | Exact excerpt | Type | Answer status | Revision disposition |",
            "|---|---|---|---:|---|---|",
        ]
        for record in [*payload["records"], *payload["nativeSupplementRecords"]]:
            quote = record["quote"].replace("|", "\\|").replace("\n", " ")
            disposition = (
                "Added as an explicit native-source inclusion/exclusion decision"
                if record["provenance"]["analysis"] == "project-reviewed-native-source-ledger"
                else "Regenerated as an atomic reviewed unit from the revised analysis PDF"
            )
            rows.append(
                f'| `{record["id"]}` | {record["provenance"]["content"]} / {record["provenance"]["analysis"]} | {quote} | {record["type"]} | `{record["answerStatus"]}` | {disposition} |'
            )
        ledger.write_text("\n".join(rows) + "\n", encoding="utf-8")
    print(json.dumps({
        "output": str(output),
        "authored": payload["authoredRecordCount"],
        "atomic": payload["atomicRecordCount"],
    }))


if __name__ == "__main__":
    main()
