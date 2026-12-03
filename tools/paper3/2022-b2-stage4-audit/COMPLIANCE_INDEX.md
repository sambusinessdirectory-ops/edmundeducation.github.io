# 2022 B2 Stage 4 compliance index

Status: **IMPLEMENTED · LIVE AUTOMATED VERIFICATION PASS · UNCERTIFIED**

- Golden Manual: 183/183 pages read; SHA-256 `97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6`.
- 2022 implementation guide: 4,083/4,083 lines read; SHA-256 `65194d8dc871bede9640ec7ef2b603678d67edf3d0373551385b850b6633b13d`.
- Governing V2.1 analysis: 6,358/6,358 lines read; SHA-256 `2ba08135a2192ba665db4856e69480c464ce7ac9d34bbd9e02d0a75072f50fd2`.
- Stage 4 source ledger: 212/212 units (190 text + 22 visual).
- Decision reconciliation: `{"不寫入答案":70,"只作指路":18,"只保留結論":19,"只控制語氣／格式":10,"只用來判斷證據狀態":38,"合併寫入":47,"獨立寫入":10}`.
- Annotated goal PDFs: **BLOCKED / MISSING** (four named files; not claimed as read).
- Protected release: PR #311 → merge `dd0e8f766d2182cec625c70519461d11915a47b6` → workflow `46950986160` **PASS**.
- Permanent live route: `https://edmundeducation.com/paper3/2022-b2/?curation=1`.
- Formal native-reader review: **NOT RUN**.
- Student-without-marking-scheme review: **NOT RUN**.
- Project-owner approval: **NOT RUN**.
- Certification: **UNCERTIFIED**.

## Pre-coding gate

**TASK:** Replace the current coarse Stage 4 sentence walkthrough with the 212-unit pages 5–11 clause/visual sequence while preserving Stages 1–3 and keeping Stage 5 locked.

**MANUAL REFERENCES:** v8.2 source truth and six types (pp. 46–79); navigation/state/acceptance (pp. 124–132); behaviour, motion, rewind and persistence (pp. 133–151); authentic integration and release gates (pp. 152–166); atomic coverage/separation (pp. 180–183).

**MANDATORY ORDER:** bind exact targets → validate 212/212 → add progressive reveal → evidence-bank transactions → classification revisions → detours/returns → migration/restoration → browser/a11y/performance tests → screenshots → audit.

**FILES EXPECTED:** a new paper-specific Stage 4 data module; the 2022 v4 controller; 2022 Super Curation CSS; 2022 index script list; Stage 4 browser/static tests; these audit records.

**RISKS:** clause phrases span inline nodes; repeated phrases; multiple units share one visual; source-date anomaly; old v4 numerical positions; accidental Stage 5 entry; regression to Stages 1–3.

**VALIDATION:** static schema/coverage; exact-binding uniqueness; complete forward/reverse traversal; Chromium/Firefox; reload at first/middle/final; evidence/revision/detour restoration; spotlight on/off; keyboard/reduced motion/mobile; Stage 1–3 regression; Stage 5 lock; screenshots.

**BLOCKERS:** four goal-listed annotated PDFs are unavailable. No matching file was found in the named directory, the wider Codex output tree, Downloads or the local file index. They are supplemental references; the complete current manual, implementation guide, source scans, original-resolution visuals and authoritative 212-unit analysis are accessible. Implementation proceeded without inventing their content; final reporting retains the missing-reference limitation.

## Post-implementation audit

| Requirement | Status | Evidence |
| --- | --- | --- |
| 212-unit source inventory | PASS | 190 text + 22 visual records bind to native pages 5–11; exact phrases fail closed at mount |
| One primary Type and answer decision | PASS | Distribution reconciles to all 212 records; every unit has exactly four prompts |
| Progressive reveal and rewind | PASS | Chromium and Firefox forward/rewind projection gate |
| Evidence bank | PASS | Only audited eligible units appear: A 19, B 17, C 21 |
| Source detours and returns | PASS | Four visit/return pairs with origin state and faded route history |
| Persistence and migration | PASS | Five slots, sanitisation and first/middle/final reload checks |
| Stage 1–3 preservation | PASS | 29/8/105 prior-stage sequences and authentic eight-cue audio regression remain passing |
| Stage 5 lock | PASS | Final Stage 4 audit remains in Stage 4; model content stays hidden |
| 2025 architecture parity | PASS | Fixed rail/dock/bank, player, transcript, preview, route, resize, masks, slots and geometry compared in browser |
| Live deployment | PASS | Protected merge `dd0e8f766`; workflow `46950986160`; cache-busted browser PASS; 19 pages, five stages, 212 records, 221 Stage 4 steps, A19/B17/C21, keyboard/mobile/Stage 5 lock, no console or page errors |
| Live governed assets | PASS | Stage 4 data and controller match local tested SHA-256; stylesheet differs only by the expected public-media URL rewrite |
| Formal native-reader review | NOT RUN | Human gate not performed |
| Student-without-marking-scheme review | NOT RUN | Human gate not performed |
| Project-owner approval | NOT RUN | Human gate not performed |

Automated status is **PASS locally and live**. Certification remains **UNCERTIFIED** until the listed human gates are truthfully completed.

## Governed screenshot evidence

- Required wide-desktop states: **PASS 14/14** at **1900 × 1080**.
- Capture manifest: `screenshots/SCREENSHOT_MANIFEST.json` with one SHA-256 digest per image.
- Capture harness: `tools/capture-2022-b2-stage4-deliverables.cjs`.
- Stage 5 remained locked in every capture; the capture journey reported zero page and console errors.
- Agent visual inspection: **PASS 14/14**.
- Formal human visual review: **NOT RUN**.

## Current verification-hardening release

- PR #314 → merge `514ca533a2fc78a6680bc89af8412ee7652a3b52` → workflow `47034860336` **PASS** (build, publish, verify-live and snapshot).
- Exhaustive objective gate: **PASS** for 221 forward positions, 221 reverse positions, all eight source route events, A19/B17/C21 and Stage 5 lock.
- Cache-busted live 14-state Chromium journey: **PASS**.
- Live Stage 4 data SHA-256: `005c25e849dbe35d06563f09316c2d103481a93b7c7bea9aff05bd9d2d439017`, identical to the tested source.
- The earlier PR #311 and workflow #46950986160 remain the historical atomic implementation release; PR #314 records the exhaustive verification and corrected observed-binding status.
