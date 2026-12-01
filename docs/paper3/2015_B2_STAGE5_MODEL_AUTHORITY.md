# 2015 B2 Stage 5 model authority record

Status: **canonical Full-Marks-Target models supplied and approved for learner display by source authority**.

## Authoritative source

The user supplied `2015_B2_Full_Marks_Target_Model_Essays.md`, Version 1.0, dated 12 November 2026. It identifies itself as the congruence-audited canonical student-facing set for Tasks 8, 9 and 10, controlled by `2015_B2_Fact_Line_Deep_Analysis.md`.

A repository copy is preserved at `docs/paper3/2015_B2_Full_Marks_Target_Model_Essays.md`. Stage 5 uses the exact canonical subject/title, body and sign-off wording. Teaching-unit explanations and stable evidence IDs are metadata around that wording; they do not rewrite it.

## Product decision

`super-curation-stage5-data.js` now sets:

- `status: canonical-full-marks-target-v1-approved`
- `approved: true`
- `label: 2015 Full-Marks-Target Model · canonical set`

The previous internally drafted models were removed. The learner-facing workspace no longer contains the unsolicited task-brief panel, task-brief toggle, writer/reader/purpose grid, required-content list, source list, restriction list or suggested-organization list. The preparation sequence now contains only independent planning and draft-check steps before the canonical model walkthrough.

## Evidence audit

Every factual model unit lists only stable IDs from `stage3-cue-ledger.json` or `stage4-evidence-ledger.json`. The generated `stage5-content-ledger.json` reverses the mapping from each evidence ID to model task/unit. Rejected, obsolete and Type 6 units have zero model use. Genre, salutation, organization, transitions and close are marked as structural rather than factual evidence.

## Verification

The browser acceptance suite normalizes the repository canonical Markdown and reconstructs each runtime model. Tasks 8, 9 and 10 must match exactly after Markdown-only formatting is removed. The production model suite verifies every model unit, exact source visit and return, direct access with an empty draft, continuous essay rendering, inline sentence highlighting, unchanged learner drafts, reverse traversal, progressive used-evidence filtering and reload persistence.
