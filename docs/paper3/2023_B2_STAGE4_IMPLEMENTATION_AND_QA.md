# 2023 B2 Stage 4 implementation and QA report

Release candidate: `2023-b2-stage4-authority-v1`

Artifact status: **UNCERTIFIED**

Native-reader review: **NOT RUN**

Student-without-marking-scheme review: **NOT RUN**

Project-owner approval: **NOT RUN**

## Authority and provenance

The paper-specific content authority is `2023_B2_Paper3_Complete_Clause_by_Clause_and_Visual_Deep_Analysis_V1.0_2026-12-02.md`, SHA-256 `be8b8c23eb9e36a0be9c255c33657ec8eb3f5bbea9b2aea3cd1b41808ed8fdaf`. It is user-approved wording but is not represented as official HKEAA wording or as certified human review.

The Golden Manual v8.2 is process authority. The two 2025 annotated PDFs are interaction and layout references. The authentic candidate-visible 2023 Data File pages 5–10 are the source surface. Existing official recording/tapescript and marking material are corroboration only and are not presented as the learner-facing reason. The superseded 219-row Stage 4 runtime is legacy implementation data, not authority. No missing candidate-visible source was identified inside the approved page 5–10 Stage 4 boundary.

## Teaching flow and exact scope

Stage 4 now follows printed Data File order and presents exactly **428** atomic learner-facing units: page 5 `62`, page 6 `40`, page 7 `71`, page 8 `61`, page 9 `90`, page 10 `104`. The units comprise `414` textual clauses/fragments and `14` visual units. Counts by semantic type are Type 1 `35`, Type 2 `99`, Type 3 `55`, Type 4 `1`, Type 5 `167`, and Type 6 `71`.

Each unit preserves the authority’s exact excerpt or visual observation, Traditional Chinese rendering, one primary Type 1–6 classification, one approved answer status, and exactly four teaching prompts. No Situation, Contents, Boss Letter, note sheet, or Podcast line-by-line analysis is duplicated in Stage 4.

## Complete source inventory

| Source ID | Printed / reader page | Candidate-visible document | Units | Provenance |
| --- | ---: | --- | ---: | --- |
| `data-file-page-5` | 5 | *Big Cheese Celebrity Food Gossip* article | 62 | authentic source surface + user authority |
| `data-file-page-6` | 6 | Draft promotional-video storyboard with Dante Cruz’s comments | 40 | authentic source surface + user authority |
| `data-file-page-7` | 7 | Chat between William Puddle and Archie Li | 71 | authentic source surface + user authority |
| `data-file-page-8` | 8 | Dante Cruz’s all-staff weekly email | 61 | authentic source surface + user authority |
| `data-file-page-9` | 9 | Corporate Training Intranet course page | 90 | authentic source surface + user authority |
| `data-file-page-10` | 10 | Corporate Training participant reviews | 104 | authentic source surface + user authority |

The complete unit ledger is `paper3/2023-b2/stage4-evidence-ledger.json`; the complete human-readable source mapping is `docs/paper3/2023_B2_STAGE4_SOURCE_MAPPING.md`.

## Chronology, updates, and rejection handling

Chronology and evidence-state judgments are retained at unit level in the 167 Type 5 records. They cover dates, source status, proposals, confirmations, later changes, evidence relationships, comment ownership, course/review attribution, and visual navigation. The learner sees the exact authority explanation instead of a generic marking-scheme claim.

All 71 Type 6 units remain visible and explicitly classified as rejected, distracting, obsolete, unusable, or otherwise non-answer material according to the authority. Their approved answer status is preserved; they are not silently deleted. The status totals across all types are: `不寫入答案 206`, `只作指路 46`, `只保留結論 26`, `只控制語氣／格式 25`, `只用來判斷證據狀態 39`, `合併寫入 80`, `獨立寫入 6`.

## Part 2 revisions, evidence bank, and routes

The authority does not authorize a new document-level Part 2 classification revision, so none is invented. Existing Stage 2 provisional state is preserved. Sentence-level task meaning is recorded independently: Task A `35`, Task B `99`, Task C `55`; the remaining types express semantic relationship, update/evidence state, or rejection.

The evidence/answer action for every unit is the authority’s approved answer status. Task A status distribution is `1/5/1/1/26/1`; Task B is `38/7/10/1/7/33/3`; Task C is `9/1/5/12/6/20/2` in the report-wide status order above, omitting zero categories. Runtime banking remains restricted to an already governed task fact match; the 428-row ledger does not turn every highlight into bank evidence.

No new cross-document detour is asserted where the authority supplies none. Existing governed fact routes retain visit/return phase and saved origin. Native source transitions now visibly smooth-scroll in both directions unless the learner requests reduced motion, in which case positioning is immediate.

## State, migration, and Stage boundary

The new descriptive `df-pN-…` IDs are primary Stage 4 identities. The generator maps legacy Stage 4 keys to matching new text units when possible, preserving bookmarks and saved positions without trusting a bare numerical index. Stages 1–3, their stable IDs, Podcast cues, generated notes, task classifications, display preferences, and completion records are not regenerated.

Direct Stage 4 entry still materializes legitimate prerequisite state without requiring the learner to click through Stages 1–3. Completing the 428th unit persists completion, disables Next, and reports that Stage 5 is unavailable. Reloading the completed final unit keeps Next disabled. The Stage 5 rail button and practice filter are disabled; no Stage 5 model or writing answer is exposed.

## Defect and change register

| Defect / requirement | Resolution |
| --- | --- |
| Legacy Stage 4 omitted or compressed source clauses | Replaced by all 428 authority units in printed page and source order |
| Paragraph-level selection could hide internal clause changes | Every authority clause/fragment is its own stable row; 14 visuals use explicit selectors |
| Learner could lose authority reasoning | Exact translation, type, status, and four prompts are rendered from the generated record |
| Visual evidence lacked deterministic targets | Fourteen authority visual observations map to explicit native selectors |
| Direct page routing appeared to jump | Route focus uses smooth scrolling; reduced-motion remains immediate |
| Page 10 source surface omitted two emoticons and page-end furniture | Canonical layout and embedded reader restore both emoticons, final-page notice, source acknowledgement, and footer |
| Final Stage 4 Next could enter Stage 5 | Final Next is gated and remains gated after reload; Stage 5 controls are disabled |
| Legacy saves used positional/old keys | New descriptive IDs plus explicit legacy aliases migrate matching state |
| Generated data invoked `render()` before the reference shell existed | Removed the premature generator call; a clean Safari load now mounts the complete shell with zero errors |
| Translation preference reset after reload | Persisted `cur23-translation` and restored it before the first reference-shell render |

## Files

Paper-specific data: `paper3/2023-b2/curation/source-units.js`, `paper3/2023-b2/stage4-evidence-ledger.json`. Shared 2023 reader/runtime changes: `lesson.js`, `reference-shell.js`, `reference/interactions.js`, `reference/source-focus.js`, `reference/curation.css`, `reference/native.css`, `reference/layout.js`, and generated `index.html`. Canonical native source changes: `tools/paper3/create_2023_b2_layouts.py` and `tools/paper3/layouts/2023-b2-page-10.html`. Generation and verification: `tools/paper3/generate-2023-b2-stage4.mjs`, `tools/paper3/update-2023-b2-layout-page.mjs`, and `tools/paper3/test-2023-b2-stage4-ledger.py`.

## Verification matrix

| Acceptance area | Result | Evidence |
| --- | --- | --- |
| Authority identity, 428 total, 62/40/71/61/90/104 pages | PASS | generator + exhaustive ledger validator |
| 414 text / 14 visual; one type, one status, four prompts | PASS | exhaustive ledger validator |
| Printed source order and every text occurrence | PASS | ordered native-page normalization check |
| Every visual selector exists | PASS | exhaustive ledger validator |
| Descriptive stable IDs and legacy aliases | PASS (static) | generated source data + validator |
| Stage 5 gate and final-step completion/reload logic | PASS (static) | embedded/runtime assertions |
| Embedded deployable reader contains the generated authority | PASS | deterministic builder + validator |
| Existing 49/49 manual units and governed provenance | PASS | `node tools/validate-2023-b2-verbatim.mjs` |
| JavaScript syntax and Python compilation | PASS | `node --check`; `python3 -m py_compile` |
| Fresh direct entry after Stage 3 | PASS | Safari 18.5: Stages 1–3 complete, Stage 4 `1/428`, Stage 5 disabled |
| Every Stage 4 unit forward and reverse | PASS | Safari: 428 forward + 428 reverse, zero failures in 3.011 seconds |
| Every exact text/visual target and future-reveal guard | PASS | Safari checks one target, four prompts, answer status, counter and no future reveal at every position |
| Source detour and return | PASS | asserted page 6 → page 8 → page 6 and captured origin/destination/return |
| Reload at first, middle and final | PASS | restored `1/428`, `214/428`, and completed `428/428` |
| Spotlight and translation persistence | PASS | both restored checked after reload |
| Keyboard navigation | PASS | focused shadow-DOM Next; real WebDriver Enter moved 1→2, Previous returned 2→1 |
| Browser console/runtime errors | PASS | zero captured errors on clean load and traversal |
| Rapid navigation performance | PASS | 856 full unit renders in 3.011 seconds; no duplicate target/future-reveal failure |
| Wide-desktop screenshot set | PASS | 15 Safari screenshots at 1600×1048 |
| Native-reader review | NOT RUN | requires human review |
| Student-without-marking-scheme review | NOT RUN | requires human review |
| Project-owner approval | NOT RUN | requires owner review |

`tools/check-2023-b2-v7.cjs` was not reported as passing because the local environment lacks its `playwright` module. Instead, `tools/paper3/test-2023-b2-stage4-safari.mjs` exercised the generated production reader through SafariDriver 18.5 on a byte-identical temporary copy outside the symlinked worktree. The test itself asserts the real UI, source shadow DOM, state restoration and route pages; it does not replace the three human reviews.

## Matching ambiguity and performance observations

No unresolved source omission or selector ambiguity remains: all 414 text units resolve sequentially inside their page and all 14 visual selectors exist, then all 428 targets render forward and reverse in Safari without a mismatch. Human interpretation review remains outstanding, so the artifact stays uncertified.

The runtime precomputes source offsets once, uses descriptive IDs, updates one active analysis card, and avoids adding listeners per unit. Safari completed 856 forward/reverse renders in 3.011 seconds with zero captured runtime errors or duplicate-target failures. A long-duration heap profiler was not run.

## Screenshots

`docs/paper3/2023-b2-stage4-screenshots/` contains 15 Safari captures at 1600×1048: first unit; Task A/B/C; semantic relationship; update/confirmation; rejection; visual unit; detour origin/destination/return; evidence bank; spotlight; non-spotlight; and completed final unit. The authority contains no new document-level Part 2 classification revision, so no false “classification revision” step is staged; sentence-level task meaning and update evidence are represented by the Task and update captures.

## Part 5 plan (not implemented)

After owner approval of Stage 4, derive a separate Stage 5 writing ledger from only the approved answer-use statuses, map each model sentence back to its Stage 4 evidence IDs, keep rejected/obsolete units excluded, verify Task A/B/C coverage and attribution, and implement model-writing instruction behind a new state/version boundary. No Part 5 code or learner-facing model content is included in this release.
