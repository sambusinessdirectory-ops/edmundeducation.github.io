#!/usr/bin/env python3
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPT = Path(__file__).with_name("pages-artifact-inventory.py")


class ArtifactInventoryTests(unittest.TestCase):
    def test_removes_paper3_audit_trees_but_keeps_stage4_runtime(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            runtime = root / "paper3" / "2023-b2" / "curation" / "source-units.js"
            runtime.parent.mkdir(parents=True)
            runtime.write_text("learner runtime", encoding="utf-8")
            audit_inputs = [
                root / "docs" / "paper3" / "2020-b2-stage4-screenshots" / "step.png",
                root / "docs" / "paper3" / "2023-b2-stage4-screenshots" / "step.png",
                root / "docs" / "paper3" / "PAPER3_COMPLIANCE_REPORT.md",
                root / "docs" / "paper3" / "2023_B2_STAGE4_SOURCE_MAPPING.md",
                root / "docs" / "paper3" / "2023_B2_STAGE4_IMPLEMENTATION_AND_QA.md",
                root / "docs" / "paper3" / "2021_B2_STAGE5_TEST_REPORT.md",
                root / "tools" / "paper3" / "paper3-compliance.json",
                root / "tools" / "paper3" / "build-2016-b2-stage5-runtime.mjs",
                root / "paper3" / "2023-b2" / "stage4-evidence-ledger.json",
            ]
            for item in audit_inputs:
                item.parent.mkdir(parents=True, exist_ok=True)
                item.write_text("audit evidence", encoding="utf-8")

            subprocess.run([sys.executable, str(SCRIPT), str(root)], check=True, capture_output=True, text=True)

            self.assertTrue(runtime.exists())
            self.assertTrue(all(not item.exists() for item in audit_inputs))
            self.assertFalse((root / "docs" / "paper3").exists())
            self.assertFalse((root / "tools" / "paper3").exists())

    def test_removes_generated_editorial_ledgers(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            runtime = root / "index.html"
            runtime.write_text("student runtime", encoding="utf-8")
            inputs = [
                root / "course-materials" / "theme-finder" / "classification-audit.json",
                root / "course-materials" / "theme-finder" / "review.tsv",
                root / "content" / "idiom-super-curation-item-review-ledger-001-108.csv",
            ]
            for item in inputs:
                item.parent.mkdir(parents=True, exist_ok=True)
                item.write_text("editorial input", encoding="utf-8")

            subprocess.run([sys.executable, str(SCRIPT), str(root)], check=True, capture_output=True, text=True)

            self.assertTrue(runtime.exists())
            self.assertTrue(all(not item.exists() for item in inputs))

    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.site = Path(work.name) / "_site"
        (self.site / "large").mkdir(parents=True)
        (self.site / "small").mkdir()
        (self.site / "large" / "asset.bin").write_bytes(b"a" * 20)
        (self.site / "small" / "page.html").write_bytes(b"b" * 5)

    def test_removes_editorial_source_duplicates_but_keeps_canonical_pdf(self):
        materials = self.site / "professional-english" / "materials"
        materials.mkdir(parents=True)
        canonical = materials / "lesson-4.pdf"
        source = materials / "lesson-4-source-1.pdf"
        canonical.write_bytes(b"canonical")
        source.write_bytes(b"duplicate")

        result = self.run_inventory("--budget", "100")

        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertTrue(canonical.exists())
        self.assertFalse(source.exists())

    def run_inventory(self, *args):
        return subprocess.run(
            ["python3", str(SCRIPT), str(self.site), *args], text=True,
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
        )

    def test_compacts_staged_passages_without_changing_data_or_including_sources(self):
        import json
        folder = self.site / "ielts-reading-analysis-data"
        folder.mkdir()
        sample = {"passage": "保持  spacing\nline", "answers": [1, False, None, {"b": "quoted \"text\""}]}
        original = json.dumps(sample, indent=4).encode()
        files = [folder / f"p{part}-001-example.json" for part in (1, 2, 3)]
        for item in files:
            item.write_bytes(original)
        other = folder / "notes.json"
        other.write_bytes(original)
        first = self.run_inventory()
        self.assertEqual(first.returncode, 0, first.stdout)
        self.assertEqual(set(folder.iterdir()), {*files, other})
        self.assertEqual(other.read_bytes(), original)
        compact = files[0].read_bytes()
        self.assertLess(len(compact), len(original))
        for item in files:
            self.assertEqual(json.loads(item.read_bytes()), sample)
        second = self.run_inventory()
        self.assertEqual(second.returncode, 0, second.stdout)
        self.assertEqual(files[0].read_bytes(), compact)

    def test_dse_reading_indexes_keep_text_and_only_drop_json_whitespace(self):
        import json
        directory = self.site / "dse-reading-analysis" / "dse-2025-b2"
        directory.mkdir(parents=True)
        index, notes = directory / "index.json", directory / "other.json"
        data = {"articleId": directory.name, "questions": ["字  text", 2, True, None]}
        raw = json.dumps(data, ensure_ascii=False, indent=2).encode()
        index.write_bytes(raw)
        notes.write_bytes(raw)
        result = self.run_inventory()
        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertEqual(json.loads(index.read_bytes()), data)
        self.assertLess(index.stat().st_size, len(raw))
        self.assertEqual(notes.read_bytes(), raw)

    def test_ielts_reading_passage_text_survives_compaction(self):
        import json
        directory = self.site / "reading-comprehension-data"
        directory.mkdir()
        passage = directory / "p1-001.json"
        source = {"paragraphs": [{"text": "意義  remains.\\n  Example.", "number": 1}]}
        original = json.dumps(source, ensure_ascii=False, indent=2).encode()
        passage.write_bytes(original)
        self.assertEqual(self.run_inventory().returncode, 0)
        self.assertEqual(json.loads(passage.read_bytes()), source)
        self.assertLess(passage.stat().st_size, len(original))

    def test_reports_largest_directories_and_files(self):
        result = self.run_inventory("--budget", "100")
        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertIn("| large | 20 |", result.stdout)
        self.assertIn("| large/asset.bin | 20 |", result.stdout)

    def test_enforced_budget_stops_before_upload(self):
        result = self.run_inventory("--budget", "10", "--enforce")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("exceed the size budget", result.stdout)


if __name__ == "__main__":
    unittest.main()
