# 2013 B1 Super Curation · Stage 1 implementation report

## Implemented scope

Stage 1 contains **81 stable teaching steps**. It analyses the 2013 B1 situation, Casey Wong’s instruction email and the three relevant Question-Answer Book instructions. The flow identifies Marty Poon’s identity, Casey’s role, the intended reader and genre for each task, all required content, qualifiers, word-count guidance, named sources, and phrases that are procedural rather than usable content.

Task lettering is a teaching convention mapped explicitly to the authentic question numbers:

- Task A = original Task 5, the Fun Holiday Fact File.
- Task B = original Task 6, the email to Kim Ross.
- Task C = original Task 7, the short feature article about unusual hotels.

The lesson includes 11 source visits and 11 paired returns. A route visit focuses only the destination title and displays a square A/B/C stamp; it does not reveal any source evidence. Stages 2–5 are visible in the five-stage rail but remain disabled and show no later-stage answers.

## Interaction and state

- Wide desktop layout with fixed stage rail, left teaching dock and right task map.
- Previous/Next navigation, stable-ID all-step selector, bookmarks and keyboard Left/Right/Escape controls.
- Exact phrase marks with Task A/B/C colours, green route/hint treatment and red strike-through for non-content phrases.
- Deterministic reached-state rendering: rewinding removes future-only marks.
- Spotlight can be enabled or disabled.
- Versioned local persistence restores the stable current step, completed IDs, bookmarks, spotlight setting, Stage 1 completion and contextual help drafts.
- “需要更多協助” opens a writable, keyboard-focused question draft tied to the current stable step.

## Verification

Command:

```text
PAGE_URL=http://127.0.0.1:8900/paper3/2013-b1/?curation=1 node tools/test-2013-b1-part1-browser.mjs
BROWSER=firefox PAGE_URL=http://127.0.0.1:8900/paper3/2013-b1/?curation=1 node tools/test-2013-b1-part1-browser.mjs
```

Result:

- Chromium and Firefox both passed the complete suite.
- 81/81 steps verified forward in each browser.
- 80/80 reverse transitions verified with no future-only annotation leaks.
- 0 unresolved exact-phrase targets.
- Beginning, middle and final reload restoration passed.
- Spotlight off/on passed.
- Square Task B route stamp passed on the Plaza Hotel advertisement source; the same controller path owns A and C stamps.
- Writable help draft persistence passed.
- Stage 1 final state restored as 81/81 complete.
- No browser page errors were captured.

Wide desktop screenshots:

- `docs/paper3/screenshots/2013-b1-part1/01-first-step.png`
- `docs/paper3/screenshots/2013-b1-part1/02-middle-task-b.png`
- `docs/paper3/screenshots/2013-b1-part1/03-source-route.png`
- `docs/paper3/screenshots/2013-b1-part1/04-final-step.png`

## Known limitations

The B1-specific reference files named in the brief were not present at their stated locations:

- `2013_B1_Super_Curation_Line_by_Line.md`
- `Paper_3_Super_Curation_Golden_Manual_2013_B1_v8.2_2026-11-05.pdf`
- the named 2013 B1 annotated screenshot PDFs under `2026-11-14/i-h/outputs`

No content was invented to replace them. Educational content was derived from the repository’s authentic 2013 B1 reconstructed Data File and Question-Answer Book and checked against their included page scans. Product behaviour follows the available generic Golden Manual v8.2, the required 2025 line-by-line reference and existing 2025/2013 B2 implementation architecture without copying any 2025 paper answers.

## Part 2 plan — not implemented

After owner approval, Stage 2 should inventory the 2013 B1 source documents and classify each whole document or authentic note heading by Task A, B, C, shared use, or non-use. It must retain the 81-step Stage 1 annotation projection, add stable classification IDs and square stamps, and stop before extracting or teaching individual evidence points. No Part 2 code or content is included in this release.
