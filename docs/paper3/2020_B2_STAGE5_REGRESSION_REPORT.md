# 2020 B2 Stage 5 regression report

## Automated acceptance contract

The Stage 5 browser suite starts from empty storage and verifies:

- direct Stage 5 entry with no prerequisite clicks;
- 125 stable model/source/return steps and zero unresolved declared evidence references;
- three always-visible complete canonical models and exactly 29 units;
- Task A/B/C task-colour content ink and pale-purple sentence-structure ink;
- top-of-dock Previous/help/Next controls;
- absence of planning notes, an independent-draft workspace, draft-first gates, accuracy/limitations and the old 可遷移句型 label;
- exact five-field Chinese sentence pedagogy;
- 29 unique, sentence-specific 形式與語意 and 語境與篇章 explanations, with neither rejected generic boilerplate string present;
- every pale-purple highlighted phrase named in that unit's 形式與語意 explanation, including explicit `falls within`, `will give` and sentence-final `only` checks for C-07;
- 48 configured evidence references and 48 visibly inked source previews, including split form labels, multi-turn Podcast text and image-only diagram callouts;
- draggable/resizable source-preview presentation contract;
- all 27 Stage 4 Type 6 rejection spans in cumulative Stage 5 projection;
- no fabricated Stage 1–4 completion;
- mutually exclusive Stage 5 → Stage 4 → Stage 3 navigation;
- zero browser console/page errors.

The Stage 4 suite verifies all 214 exact source targets, all 27 Type 6 inline strikes, reverse traversal, evidence-bank chronology, reload restoration, spotlight, routes, no future leakage and the top navigation placement.

## Required commands

```text
node tools/paper3/build-2020-b2-stage5-ledger.mjs
node tools/paper3/test-2020-b2-stage-access.mjs
node tools/paper3/test-2020-b2-stage3-seek.mjs
node tools/paper3/test-2020-b2-stage4.mjs
node tools/paper3/test-2020-b2-stage5.mjs
node tools/paper3/verify-paper3-compliance.mjs --changed-files tmp/2020-b2-stage5-proof/changed-files.txt
```

The browser commands are run in Chromium and Firefox where available. The screenshot run sets `CURATION_SCREENSHOT_DIR=tmp/2020-b2-stage5-proof` and produces the governed 1680 × 1050 Task A/B/C views.

## Result record

The final command results and exact compliance manifest hashes are recorded in `PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json`. This is a local acceptance record only; it is not a production-readiness or deployment claim.
