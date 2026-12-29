#!/usr/bin/env python3
"""Measure the directory that is about to be uploaded, across all builders."""
import argparse
import json
from collections import Counter
import os
from pathlib import Path
import shutil
import subprocess
import sys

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
# Paper 3 documentation, source mappings, screenshots, builders and compliance
# ledgers are repository-only audit evidence. None is fetched by the learner
# runtime under /paper3/. Remove the complete audit trees from every prepared
# Pages artifact while retaining the governed records in Git and CI checkout.
for paper3_audit_tree in (
    args.site / "docs" / "paper3",
    args.site / "tools" / "paper3",
):
    shutil.rmtree(paper3_audit_tree, ignore_errors=True)
# The 2023 JSON ledger is also a repository audit copy; the learner runtime uses
# the checked JavaScript source-unit package instead.
(args.site / "paper3" / "2023-b2" / "stage4-evidence-ledger.json").unlink(missing_ok=True)
# Keep readable sources in Git. Compact the generated Pages copies only,
# including the indented IELTS data alongside the app manifests.
compact_files = [
    *(args.site / "pwa-manifests").glob("*.webmanifest"),
    # Only public passages already staged after the locked-article exclusions.
    # Their loader uses response.json(). Preserve all data and the size gate.
    *(args.site / "reading-comprehension-data").glob("p[123]-*.json"),
    *(args.site / "ielts-reading-analysis-data").glob("p[123]-*.json"),
    # The DSE reader also loads these public indexes with response.json().
    *(args.site / "dse-reading-analysis").glob("dse-*/index.json"),
    *(args.site / "ielts-curation-data").glob("practice-*.json"),
    *args.site.glob("ielts-speaking-part3-question-types.json"),
]
for path in compact_files:
    original = path.read_bytes()
    payload = json.loads(original)
    compact = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    if len(compact) < len(original) and json.loads(compact) == payload:
        path.write_bytes(compact)

# Complete builds and incremental snapshots share the same publication guard.
if (args.site / "ielts-chart-teaching" / "motion-material.mjs").is_file():
    subprocess.run([sys.executable, str(Path(__file__).with_name("pack-ielts-motion.py")), str(args.site)], check=True)

# The Speaking app reads checked, immutable lesson revisions from R2.
if (args.site / "dse-argument-bank" / "editions" / "delivery.json").is_file():
    subprocess.run([sys.executable, str(Path(__file__).with_name("pack-dse-arguments.py")), str(args.site)], check=True)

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
