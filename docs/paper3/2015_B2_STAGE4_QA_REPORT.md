# 2015 B2 Stage 4 implementation and QA report

## Outcome

Stage 4 (Data File / Fact File) is implemented in the native 2015 B2 reader. It opens directly from a fresh browser with no Stage 1–3 completion prerequisite and contains 219 freely selectable teaching steps: 206 supplied evidence units, five backward source detours, five explicit return steps, two Podcast-note review boundaries, and one final aggregate coverage audit. The approved sequence keeps each source uninterrupted: Task A sources and its Podcast review first, Task B sources and its Podcast review next, then Task C sources, neutral repeated page furniture, and the audit. Stage 5 remains freely accessible.

The source page is never whitened by Stage 4. Spotlight can be turned on or off independently. Forward navigation projects every reached annotation and evidence-bank state; backward navigation recomputes the projection and removes all later annotations and later bank visibility.

## Coverage

| Item | Count | Result |
| --- | ---: | --- |
| Textual fact lines | 163 | All exact targets resolved |
| Visual fact units | 43 | All selectors resolved |
| Total supplied evidence units | 206 | All represented once |
| Evidence-bank entries | 52 | A: 10, B: 14, C: 28 |
| Type 6 rejected units | 27 | All visibly rejected and excluded from the bank |
| Source detours / returns | 5 / 5 | All explicit and reversible |
| Classification revisions | 1 | Skype source changes from B to B+C |
| Podcast-note reviews | 2 | Task A after MyFace; Task B after Skype |
| Final Stage 4 steps | 219 | All directly selectable |

Four exact phrases are intentionally matched as ordered, non-contiguous source text. They are resolved deterministically and are not unresolved ambiguities. The browser target audit reports 163 text matches, 43 visual matches, zero missing targets, and zero ambiguous targets.

## Task-led source order

| Pass | Fact files, in order | Runtime boundary |
| --- | --- | --- |
| Task A | Ultimatum Products → Bubblegum MyFace → Podcast A review | Steps 1–50 |
| Task B | Anca Ma email → HKET article → equipment email → Skype chat → Podcast B review | Steps 51–152 |
| Task C | Gossip Week → UK news transcript | Starts at step 153 |
| Neutral | Repeated Data File footer | Final evidence unit before the coverage audit |

The Skype source is classified B+C after its internal revision point, but it is curated once in the Task B pass. Its Task C fact lines still enter the Task C evidence bank. Stable step IDs, rather than old numeric indexes, preserve saved locations, bookmarks and evidence across the reorder. This task-led sequence is a direct user requirement and therefore intentionally overrides the 2025 reference implementation’s document-order sequence.

## Progressive behavior

- Every step has a stable ID and source provenance.
- Advancing shows the current and previously reached highlights, analysis, stamps, routes, and bank state.
- Moving backward removes every downstream annotation and downstream bank visibility.
- Jumping through the step selector uses the same projection logic; no prior-step gate blocks direct access.
- Reload restores the first, middle, final, revised-classification, and evidence-bank states.
- Evidence-bank entries are deduplicated and retain a source-revisit / return-to-prior-step route.
- The green Type 4 treatment is preserved, and Type 5 uses the same green semantic/update family rather than purple. Type 6 uses a red pen strike on the actual rejected span. Stage 4 does not impose a white page overlay.

## Palette and motion correction

- Stage 4 contains no purple evidence treatment. Purple remains a Stage 5 sentence-structure convention and is not used by this Stage 4 runtime.
- Task A, B and C evidence uses cyan, yellow and rose; Type 4 and Type 5 use green; Type 6 draws red rejection ink.
- Forward travel animates the current source ink, Type 6 strike, teaching card, source stamps, bank entry and route pen. The route path is normalized with `pathLength="1"`, draws over 0.9 seconds, and becomes a faint trace on return.
- Backward travel cancels transient ink and deterministically removes later highlights, stamps and bank visibility. Forward travel replays the relevant motion from the rebuilt state.
- `prefers-reduced-motion: reduce` skips motion while preserving the identical final highlight, strike, route and evidence semantics.

## Automated acceptance

`node tools/acceptance-2015-b2-stage4.mjs` passed 51/51 checks:

1. Fresh Stage 4 entry after completed Stage 3.
2. Every Stage 4 step in order.
3. Every Stage 4 step in reverse.
4. Every source-document transition.
5. Every exact phrase and visual target.
6. Repeated phrases remain source-scoped.
7. Every Task A evidence entry.
8. Every Task B evidence entry.
9. Every Task C evidence entry.
10. Multi-task source evidence.
11. Type 4 semantic/tone evidence.
12. Type 5 update/correction evidence.
13. Type 6 rejected information.
14. Every Part 2 classification revision.
15. Every source detour.
16. Every return route.
17. Evidence-bank revisit and return.
18. Duplicate evidence prevention.
19. Reload first, middle, and final steps.
20. Reload after classification revision.
21. Reload after evidence-bank addition.
22. Backward navigation removes future annotations.
23. Forward navigation restores annotations.
24. Spotlight enabled and disabled.
25. Wide-desktop layout.
26. Translation on and off.
27. Keyboard navigation.
28. Browser console and runtime diagnostics.
29. Rapid navigation performance.
30. Stages 1–3 regression surfaces intact.
31. Stage 5 remains freely accessible.
32. Reduced-motion keeps the complete semantic state.
33. Stage 4 contains no purple evidence treatment.
34. Forward step draws source ink and enters the teaching card.
35. Type 6 draws the required red strike.
36. Route arrow draws on a normalized path and then ghosts.
37. Back removes later ink and Forward replays it.
38. Fact files are contiguous in Task A, then Task B, then Task C order.
39. Task jump buttons open the first fact file in each pass.
40. Stable saved IDs survive the task-order migration.
41. The Equipment email frame remains white while the camera-crane and lights rows retain their yellow evidence highlights.
42. A fresh browser with zero Stage 1–3 completions opens Stage 4 directly and exposes all 219 steps.
43. Every Type 6 text range starts and ends on whole words; the previously overextended competitive-price, security-guard and photographer ranges are exact.
44. All 27 Type 6 units have persistent visible 3px red strikes.
45. Backward navigation removes every future Type 6 strike.
46. MyFace and Skype visual Type 6 units target compact UI details instead of entire document containers.
47. Persistent strikes stay aligned while travelling through the page.
48. Podcast A and B reviews occur at the approved source boundaries, show only genuinely heard/saved Stage 3 notes, and do not mutate Stage 3 playback, heard or completion state.
49. Every comparison detour points backward to exact already-read evidence and returns to the originating line.
50. A legacy 217-step save migrates by stable ID without granting credit to new detours or incomplete Podcast reviews.
51. The final audit refuses completion while any earlier route item is incomplete and redirects to the earliest missing step.

The rapid-navigation check traversed the complete sequence forward and backward four times within its five-second browser budget. No browser console error or runtime diagnostic was recorded.

## Additional verification

- `node tools/audit-2015-b2-stage4-targets.mjs`
- `node tools/test-2015-b2-stage4.mjs`
- JavaScript syntax checks for the generated data, runtime, generator, target audit, acceptance suite, and browser test
- Paper 3 governance verification with the complete Stage 4 changed-file list
- Existing Part 1, Part 2, and Stage 3 regression suites

## Visual review

Twenty-one standard 1600-pixel-wide screenshots plus two focused Skype Type 6 screenshots are stored in `tmp/stage4-screenshots/`. They cover final states, all evidence types, motion, task boundaries, the exact “100 extra security guards” range and compact UI-furniture strikes on the filter row and individual timestamps. Browser-computed-style regression proof additionally verifies that the Equipment email remains white while only the 60 kg and 45 kg evidence rows are yellow.

## Generated evidence

- `2015_B2_STAGE4_SOURCE_INVENTORY.md` — source and group inventory.
- `2015_B2_STAGE4_EVIDENCE_LEDGER.md` — all 206 units with exact source content and four analysis lines.
- `2015_B2_STAGE4_SOURCE_MAPPING.md` — all 219 runtime steps and targets.
- `2015_B2_STAGE4_EVIDENCE_BANK.md` — all 52 write-bearing entries.
- `2015_B2_STAGE4_REJECTED_AND_OBSOLETE.md` — Type 6 and superseded information.
- `2015_B2_STAGE4_DETOURS_AND_RETURNS.md` — five visit/return routes.
- `tmp/stage4-target-audit.json` and `tmp/stage4-acceptance.json` — machine-readable audit results.

## Scope boundary

Implemented: 2015 B2 Stage 4 with direct free entry; no Stage 3 completion hand-off is required.

Preserved: Stages 1–3 and the 2025 implementation.

Preserved: the freely accessible Stage 5 Writing and its three canonical model essays.
