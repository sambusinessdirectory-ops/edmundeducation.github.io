#!/usr/bin/env python3
"""Measure the directory that is about to be uploaded, across all builders."""
import argparse
from collections import Counter
import os
from pathlib import Path
import shutil

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("site", type=Path)
# The complete 2012, 2015, 2017 and 2024 Paper 3 releases include their authentic
# recordings plus audited teaching assets. Keep a narrow guard above the
# verified 2015 full-project release without weakening the Pages platform limit.
parser.add_argument("--budget", type=int, default=1_110_000_000)
parser.add_argument("--enforce", action="store_true")
args = parser.parse_args()
# Editorial QA reports and unreferenced source duplicates are build inputs, not
# student-facing runtime assets. Keep the canonical lesson PDFs public while
# removing their archived source copies from every Pages builder.
for report in ("MCQ-REVIEW.json", "MCQ-REVIEW.md", "PDF-ANSWER-AUDIT.json", "PDF-ANSWER-REVIEW.md",
               "PDF-ORPHAN-ANSWER-REVIEW.json", "PDF-PLAIN-ANSWER-REVIEW.json", "PDF-SOUND-ANSWER-REVIEW.json"):
    (args.site / "polysemy-lab" / report).unlink(missing_ok=True)
for source_pdf in (args.site / "professional-english" / "materials").glob("lesson-4-source-*.pdf"):
    source_pdf.unlink()
# Generated editorial ledgers are retained in the repository for auditability,
# but are not browser runtime assets and must not consume the Pages quota.
for editorial_input in (
    args.site / "course-materials" / "theme-finder" / "classification-audit.json",
    args.site / "course-materials" / "theme-finder" / "review.tsv",
    args.site / "content" / "idiom-super-curation-item-review-ledger-001-108.csv",
):
    editorial_input.unlink(missing_ok=True)
# Browser screenshots are retained in the repository as Paper 3 QA evidence,
# but they are not student-facing runtime assets. Keep them out of the Pages
# artifact so audit evidence cannot consume the public-site upload budget.
for screenshot_evidence in (
    "screenshots",
    "2020-b2-stage4-screenshots",
    "2020-b2-stage5-screenshots",
    "2023-b2-stage4-screenshots",
):
    shutil.rmtree(args.site / "docs" / "paper3" / screenshot_evidence, ignore_errors=True)
# Stage 4 source mappings, QA notes and evidence ledgers are repository audit
# records rather than learner-facing files. Preserve them in Git while keeping
# every Pages builder focused on the runtime assets students actually use.
for paper3_audit in (
    args.site / "docs" / "paper3" / "PAPER3_COMPLIANCE_REPORT.md",
    args.site / "docs" / "paper3" / "2023_B2_STAGE4_SOURCE_MAPPING.md",
    args.site / "docs" / "paper3" / "2023_B2_STAGE4_IMPLEMENTATION_AND_QA.md",
    args.site / "tools" / "paper3" / "paper3-compliance.json",
    args.site / "paper3" / "2023-b2" / "stage4-evidence-ledger.json",
):
    paper3_audit.unlink(missing_ok=True)
directories = Counter()
largest_files = []
files = 0
for path in args.site.rglob("*"):
    if path.is_file():
        size = path.stat().st_size
        relative = path.relative_to(args.site)
        directories[relative.parts[0]] += size
        largest_files.append((size, str(relative)))
        files += 1
if not files:
    raise SystemExit("Empty Pages artifact")
total = sum(directories.values())
lines = [f"Prepared artifact: {total:,} uncompressed bytes across {files:,} files (budget {args.budget:,}).", "",
         "| Path | Bytes |", "|---|---:|"]
lines.extend(f"| {path} | {size:,} |" for path,size in directories.most_common(12))
lines.extend(["", "| Largest file | Bytes |", "|---|---:|"])
lines.extend(f"| {path} | {size:,} |" for size,path in sorted(largest_files, reverse=True)[:12])
summary = "\n".join(lines)
print(summary)
if "GITHUB_STEP_SUMMARY" in os.environ:
    with open(os.environ["GITHUB_STEP_SUMMARY"],"a") as output:
        print(summary,file=output)
if total > args.budget:
    print("::warning::Uncompressed Pages files exceed the size budget. See the directory inventory.")
    if args.enforce:
        raise SystemExit(1)
