# 2022 B2 vs 2025 B2 - Full Element Difference Audit

Audit date: 13 November 2026 (Hong Kong)

Status: `UNCERTIFIED - MATERIAL NONCONFORMITIES FOUND`

Remediation note (29 November 2026): this file remains the historical read-only defect baseline. The V4 candidate addresses the enumerated implementation defects; current evidence and unresolved human/live gates are recorded in [`2022-b2-v4-compliance-index.md`](./2022-b2-v4-compliance-index.md). Historical FAIL rows below must not be read as the current V4 result, and they are not silently relabelled.

This is a read-only application audit. No application code was changed. The audit covers the full 183-page Golden Manual, the 24,425-line 2025 source guide, the actual 2025 and 2022 source files, the two supplied screenshots, and cache-busted live Chromium comparisons at the same 1600 x 1000 viewport with fresh storage.

Legend:

- `FAIL` - mandatory 2025/Golden Manual behaviour or element is absent or materially different.
- `NOT VERIFIED` - evidence is insufficient to call the requirement a pass.
- `EXPECTED` - authentic 2022 content requires a different count or wording; this is not by itself a defect.
- `STATE ONLY` - the screenshots show different learner progress or display settings, not different architecture.
- `DIFFERENT` - implementation differs; equivalence has not been demonstrated.

## 1. Screenshot-state differences that must not be mistaken for defects

| ID | Element | 2025 supplied screenshot | 2022 supplied screenshot | Status | Finding |
|---|---|---|---|---|---|
| S-01 | Active stage | Stage 4 | Stage 1 | STATE ONLY | These are not matched-stage screenshots. |
| S-02 | Progress | 178/235 | 6/26 | STATE ONLY | The learner positions differ substantially. |
| S-03 | Completed stages | Stages 1 and 2 completed | No stage completed | STATE ONLY | Completion ticks cannot be compared visually here. |
| S-04 | Chinese comparison | Enabled | Disabled | STATE ONLY | The 2025 screenshot displays Chinese lines; the 2022 screenshot does not because its toolbar checkbox is off. |
| S-05 | Evidence-bank counts | A 30, B 11, C 17 | A 0, B 0, C 0 | STATE ONLY | The 2025 learner has banked evidence; the 2022 learner is still in Stage 1. |
| S-06 | Source content | 2025 Wellness Month paper | 2022 Shiny Diamond Lighting paper | EXPECTED | Paper-specific wording and page design must differ. |
| S-07 | Snapshot date | 4 November reference image | 13 November 2022 image | DIFFERENT | The supplied 2025 image is an older state reference; the matched browser audit also checked the current live 2025 implementation. |

## 2. Matched Stage 1 browser comparison

Both systems were placed at Stage 1 step 6 with fresh storage and the same viewport.

| ID | Element | 2025 observed | 2022 observed | Status | Consequence |
|---|---|---:|---:|---|---|
| B-01 | Stage shell position | 16,68; 1568 x 88 | Same | EXPECTED | Outer stage geometry is aligned. |
| B-02 | Dock position | 16,166; 420 x 822 | Same | EXPECTED | Outer dock geometry is aligned. |
| B-03 | Evidence bank position | 1296,166; 288 x 284 | 1296,166; 288 x 261 | DIFFERENT | Height differs because the explanatory copy is shorter. |
| B-04 | Reader width | 806 px | 666 px | FAIL | The matched-stage workspace is visibly narrower in 2022; no approved variance or matched visual acceptance record exists. |
| B-05 | Current-source target | 612 x 57 | 422 x 140 | DIFFERENT | Authentic sentence length differs, but the visual focus footprint and wrapping are not reference-equivalent. |
| B-06 | Authored phrase marks | 21 | 0 | FAIL | 2022 has no `curation-mark` phrase layer. |
| B-07 | Revealed phrase marks at step 6 | 6 | 0 | FAIL | Progressive semantic highlighting is missing. |
| B-08 | Numbered content points at step 6 | 2 | 0 | FAIL | The red numbered point badges visible in 2025 cannot appear in 2022. |
| B-09 | Task-annotated Boss paragraphs | 3 | 0 | FAIL | 2022 has no `data-curation-task` paragraph semantics. |
| B-10 | Revealed task paragraph at step 6 | 1 | 0 | FAIL | Task-level paragraph reveal is absent. |
| B-11 | Exact current semantic colour | `data-curation-current` identifies A/B/C/type-4/neutral | Attribute absent | FAIL | 2022 falls back to a generic outline instead of the 2025 semantic current-state colour. |
| B-12 | Boss phrase granularity | Authored inner phrases inside the sentence | Whole runtime-generated sentence | FAIL | The current outline exists, but the authored inner teaching marks do not. |
| B-13 | Boss strike treatment | Protected inner pen line with progressive reveal | Whole-unit Type-6 fallback | FAIL | Greetings/administrative material is not rendered through the same nested pen contract. |
| B-14 | Boss explanation | Unit-specific authored explanation | One of four generic type templates | FAIL | The explanation does not follow the exact selected source unit. |
| B-15 | Stage 1 step total | 24 | 26 | NOT VERIFIED | Different authentic content may justify the count, but the 26 units were not reconciled against an independent source ledger. |
| B-16 | Current source translation relationship | Benchmark record and sentence wrapper are linked | Translation exists elsewhere in the reader but is not part of the generated step record | FAIL | Exact excerpt/translation/type/status cannot be audited as one unit. |

## 3. All five stages - component and teaching-layer differences

| ID | Stage / element | 2025 reference | 2022 implementation | Status | Finding |
|---|---|---|---|---|---|
| C-01 | Stage labels and five-dot rail | Five stages | Five stages | EXPECTED | Outer shell is present. |
| C-02 | Stage-specific Task A/B/C quick jumps | DOM exists; visible in Data and Writing | DOM does not exist | FAIL | Task quick navigation is completely absent. |
| C-03 | Categorisation quote handling | Quote card hidden for category/source-jump steps | Quote remains visible | FAIL | The Stage 2 teaching hierarchy differs. |
| C-04 | Category stamps | Explicit provisional stamps and enter state | Simpler stamps after page threshold | DIFFERENT | 2022 lacks the same provisional wording and animated ownership semantics. |
| C-05 | Stamp accessible name | `暫定標記：Task X` | `Task X 資料` | FAIL | Provisional status is lost to assistive technology. |
| C-06 | Data-stage Task jumps | A/B/C buttons present | Missing | FAIL | Learners cannot switch directly to each writing task's first evidence step. |
| C-07 | Writing-stage Task jumps | A/B/C buttons present | Missing | FAIL | Learners cannot switch directly between the three writing journeys. |
| C-08 | Podcast player | Present | Present | EXPECTED | Outer player exists in both. |
| C-09 | Authentic cue-pin count | 19 | 8 | EXPECTED | Counts are paper-specific; eight may be correct only if the complete 2022 cue ledger is independently proven. |
| C-10 | Authentic note fields | 2 mirrored fields in 2025 | 5 mirrored fields in 2022 | EXPECTED | Field count is paper-specific. |
| C-11 | Floating transcript sections | 6 section containers with headings | 0 section containers | FAIL | The 2022 transcript ignores its own `section` field and flattens all material. |
| C-12 | Floating transcript units | 272 sentence units | 20 broad blocks | FAIL | The 2022 window is a condensed excerpt/summary layer, not the same sentence-level transcript-review architecture. |
| C-13 | Transcript complete-source status | Built from the full supplied transcript | Only the 20 records in `curation-data.js` | NOT VERIFIED | Complete tapescript coverage has not been reconciled clause by clause. |
| C-14 | Transcript page/section labels | Visible section headings | None | FAIL | Learners lose location and section structure. |
| C-15 | Transcript progressive marks | Authored podcast sentence marks and strike/task states | Only row-level reveal background | FAIL | The detailed Type/task/rejection layer is absent. |
| C-16 | Writing model-unit count | 47 | 38 | EXPECTED | Essay content differs, so count alone is not a defect. |
| C-17 | Writing structure underlines | 72 semantic structure marks | 0 | FAIL | 2022 does not reproduce the syntax/structure teaching layer. |
| C-18 | Original-source navy ink | 126 navy ink spans | 0 | FAIL | Exact original-source use is not visually distinguished. |
| C-19 | Model phrase task colouring | Nested task colour beneath independent structure marks | No nested semantic phrase system | FAIL | Task evidence and syntax cannot coexist visually as in 2025. |
| C-20 | Model-source preview header | Includes `藍線：已用於範文` | Generic movable-window text | FAIL | The preview omits the meaning of its evidence ink. |
| C-21 | Model-source preview contents | Current exact source use receives used/new classes | Full page clone with no used/new source ink | FAIL | It opens a page but does not reproduce 2025 evidence tracing. |
| C-22 | Evidence bank current-use event | `curation-bank-used-new` distinguishes the current use | Only persistent `curation-bank-used` | FAIL | The new-use transition is absent. |
| C-23 | Writing planning surface | Planning notes plus answer draft and reference-essay bridge | One small draft box in the dock; central answer surface remains separate | FAIL | Writing-stage control architecture is materially reduced. |
| C-24 | Reference essay launch | Explicit Task-specific model access | No equivalent control on the first writing step | FAIL | The learner path into the model essay differs. |
| C-25 | Central writing workspace | 2025 writing reader is integrated with the curation prompt | 2022 dock draft and QAB field are not synchronised as the same guided surface | FAIL | Draft ownership and submission bridging are not equivalent. |
| C-26 | Source preview movement/resizing | Dedicated preview owner and semantic refit | Generic shared floating-panel helper | DIFFERENT | Basic movement exists, but exact lifecycle and meaning are not equivalent. |
| C-27 | Transcript close control | Header has no close button in accepted 2025 DOM | Added generic close button in 2022 | DIFFERENT | Extra control changes the DOM contract; it may be useful but was not approved as an equivalent variance. |

## 4. Source inventory and fact-line analysis differences

| ID | Requirement | 2025 reference | 2022 implementation | Status | Evidence / consequence |
|---|---|---|---|---|---|
| D-01 | Provenance-labelled inventory before runtime | Authored benchmark records and dedicated data modules | No complete 2022 unit manifest; units are created from the live DOM | FAIL | Runtime extraction is being used as the source inventory. |
| D-02 | Stable source locators | Authored record IDs | `p{page}-{runtime ordinal}` | FAIL | IDs depend on current DOM traversal and segmentation. |
| D-03 | Exact reviewed unit boundaries | Authored sentence records | `Intl.Segmenter` at page load | FAIL | Boundaries are generated, not independently reviewed. |
| D-04 | Every heading, label and clause | Explicit benchmark inventory | CSS selector scan of selected tags | NOT VERIFIED | The scan cannot prove no source unit was omitted. |
| D-05 | Meaningful visual elements | Dedicated source/visual treatment | Images are not inventory units; only some captions are scanned | FAIL | Visual evidence, labels and relationships can be omitted. |
| D-06 | Table relationships | Authored sentence/evidence records | Individual `td`/`th` nodes only | FAIL | Row/column, unit, base and comparison relationships are not represented. |
| D-07 | One primary Type 1-6 | Authored per record | Regex/page-number classification | NOT VERIFIED | A number is assigned, but it has not been source-reviewed. |
| D-08 | Approved answer status | Explicit semantic/evidence decisions | No `answerStatus` field | FAIL | Usable, provisional, rejected and non-answer states are not independently encoded. |
| D-09 | Exact Traditional Chinese translation per textual unit | Benchmark-linked translation | No translation field on generated source steps | FAIL | The unit cannot be audited as excerpt + translation + type + status. |
| D-10 | Exactly four approved learner prompts | Authored analysis contract | No four-prompt fields on source steps | FAIL | Generic prose replaces the required prompt schema. |
| D-11 | Unit-specific explanation | Specific to exact source sentence | Four generic explanations selected by Type | FAIL | Different sentences of the same Type receive substantially the same explanation. |
| D-12 | Inclusion proof | Source-specific reasoning | None | FAIL | The reason each unit exists is not recorded. |
| D-13 | Merge/split proof | Reviewed boundary record | None | FAIL | Runtime sentence splitting has no reviewed exception register. |
| D-14 | Omission/exclusion proof | Explicit exclusion or noise decision | Anything outside the selector scan silently disappears | FAIL | Missing content can be mistaken for intentional exclusion. |
| D-15 | Proposal vs approval | Authored evidence-status logic | Page and keyword regex | FAIL | Confirmation/decision status is not structurally represented. |
| D-16 | Question vs answer | Separate authored units and functions | Sentence splitting plus generic type | NOT VERIFIED | No source-specific question/answer relationship ledger exists. |
| D-17 | Problem vs effect | Source-specific analysis | Page shortcut/keywords | NOT VERIFIED | Relationship accuracy is unproven. |
| D-18 | Stronger/later evidence | Explicit route and update logic | Seven hard-coded routes plus broad page classifications | FAIL | Later confirmation cannot systematically control every earlier proposition. |
| D-19 | Marking-scheme independence | Benchmark and analysis are separate layers | No auditable independent reasoning record per unit | NOT VERIFIED | The runtime does not show how each classification was derived. |
| D-20 | Defect/change register | Required for revisions | No unit-level register for the 229 generated units | FAIL | Unchanged units were assumed correct. |
| D-21 | Coverage reconciliation | Source ledger to step ledger | Only 229 runtime units counted | FAIL | The count proves schema consistency, not complete source coverage. |
| D-22 | Repeated wording | Stable authored IDs and exact target mapping | Runtime ordinal IDs; essay evidence uses keyword scoring | FAIL | Similar sentences can map to the wrong source. |
| D-23 | Essay-source mapping | Explicit page-and-phrase reference | Highest keyword-overlap candidate | FAIL | Evidence linkage is heuristic and unstable. |
| D-24 | Content wording provenance | Official/benchmark/third-party status separable | Transcript and lesson records are bundled without per-unit provenance | FAIL | Provisional wording can appear authoritative. |

## 5. Controller, state, motion and accessibility differences

| ID | Element | 2025 reference | 2022 implementation | Status | Finding |
|---|---|---|---|---|---|
| A-01 | Runtime architecture | 1,015-line controller plus dedicated analysis/highlight/listening/model modules | 155-line controller plus one data file | DIFFERENT | Size alone is not a defect, but many named owners and semantic layers are absent. |
| A-02 | Required asset stack | Nine paper-specific scripts plus three paper-specific styles | Three paper-specific scripts plus two styles | DIFFERENT | Consolidation did not preserve all observable behavior. |
| A-03 | Phrase-mark owner | `markPhrase` + `syncBossMarks` | None | FAIL | Stage 1 marks cannot be produced. |
| A-04 | Essay-structure owner | `markEssayStructure` + `syncEssayMarks` | None | FAIL | Writing syntax marks cannot be produced. |
| A-05 | Essay-preview owner | `syncEssayPreview` | `showPreview` full-page clone | FAIL | Preview opens, but evidence-use projection is absent. |
| A-06 | Task-jump owner | Render creates A/B/C quick jumps | No DOM or event owner | FAIL | Feature cannot appear. |
| A-07 | Route drawing normalization | SVG path has `pathLength=1` | `pathLength` omitted | FAIL | Copied dash animation token is not guaranteed to draw the full path correctly. |
| A-08 | Route direction | Separate source, visit and return geometry | One simplified path formula; only return fading differs | FAIL | Visit/return arrow meaning is reduced. |
| A-09 | Focus offsets | Route/source/mobile/podcast-specific offsets | Mostly `scrollIntoView` with one mobile branch | FAIL | Moving targets can land differently from 2025. |
| A-10 | Current semantic state | A/B/C/type-4/neutral attached to current target | No `data-curation-current` | FAIL | CSS exists but the runtime never triggers its semantic variants. |
| A-11 | Reduced-motion final meaning | Per-effect equivalent states | Generic transition suppression | NOT VERIFIED | Basic reduced-motion tests ran, but absent effects cannot have an equivalent reduced-motion result. |
| A-12 | Podcast seek transaction | `catchUpPodcast` distinguishes boundary, one-cue seek and multi-cue seek, with learner status | Paused seek marks every earlier cue heard and rewrites notes in one broad handler | FAIL | State restoration and learner feedback are not equivalent. |
| A-13 | Podcast transcript ownership | Complete sentence timeline and section grouping | Twenty broad timed blocks | FAIL | Transcript follow and cue review operate at coarser granularity. |
| A-14 | Note mirror accessibility | Mirror is `aria-hidden` | Mirror lacks `aria-hidden` | FAIL | Assistive technology may encounter duplicated note text. |
| A-15 | Category sanitisation | Only known 2025 category IDs accepted | Any `category-<number>` key accepted | FAIL | Unknown category IDs are not rejected. |
| A-16 | Sequence migration | Version ladder maps known old stable IDs | V2 migration retains only chapter/display preferences | DIFFERENT | Conservative data loss avoids false completion but does not preserve equivalent progress. |
| A-17 | Five save slots | Present | Present | EXPECTED | This element is genuinely preserved. |
| A-18 | Real Help form | Present | Present | EXPECTED | This element is genuinely preserved. |
| A-19 | Picker/search | Present | Present | EXPECTED | Outer picker behavior is preserved. |
| A-20 | Persistent evidence rewind | Present | Present at broad step level | NOT VERIFIED | It was tested for one path, not for the complete audited unit ledger. |
| A-21 | Bank duplicate identity | Normalized identity plus stable reference records | Step ID and phrase comparison on generated steps | NOT VERIFIED | Correctness depends on unstable runtime IDs and heuristic mappings. |
| A-22 | Source preview close/reconstruct lifecycle | Dedicated owner | Generic panel helper | NOT VERIFIED | Full reconstruction, focus return and semantic ink lifecycle were not tested. |

## 6. Test and release-evidence differences

| ID | Test/evidence | Previous test | What was missing | Status |
|---|---|---|---|---|
| T-01 | “Architecture parity” | Counted stages, one player, one transcript window, one preview, one route SVG, resize handles, slots, banks and masks | It did not compare inner hierarchy, content, styling, stage behavior or teaching semantics | FAIL |
| T-02 | Visual parity | Saved screenshots | No pixel, geometry or element-state assertions against matched 2025 stages | FAIL |
| T-03 | Stage 1 marks | Not asserted | 21 reference marks versus 0 in 2022 went undetected | FAIL |
| T-04 | Numbered points | Not asserted | 9 reference point badges versus 0 went undetected | FAIL |
| T-05 | Task paragraphs | Not asserted | Three reference task paragraphs versus 0 went undetected | FAIL |
| T-06 | Task quick jumps | Not asserted | Entire DOM component is missing | FAIL |
| T-07 | Transcript hierarchy | Only one window and translation button counted | Six reference sections versus 0; 272 sentence units versus 20 broad blocks | FAIL |
| T-08 | Writing marks | Not asserted | 72 structure marks and 126 navy ink spans versus 0 | FAIL |
| T-09 | Complete source coverage | Counted generated `.sentence-item` nodes | No independent source ledger comparison | FAIL |
| T-10 | Visual-source review | Not recorded | Images, charts, table relationships and relevant absences were not reconciled at original resolution | NOT VERIFIED |
| T-11 | Full learner walkthrough | Sampled journeys | Did not walk every visible Next step from first to last | NOT VERIFIED |
| T-12 | Native-reader review | Not recorded | Must be labelled `NOT RUN` | NOT VERIFIED |
| T-13 | Student-without-marking-scheme review | Not recorded | Must be labelled `NOT RUN` | NOT VERIFIED |
| T-14 | Project-owner approval | Not recorded | Must be labelled `NOT RUN` | NOT VERIFIED |
| T-15 | Previous final claim | `VERIFIED COMPLIANT` | Unsupported by the actual comparison above | FAIL - WITHDRAWN |

## 7. Corrected conclusion

The 2022 build preserves several outer 2025 components and some state mechanisms, but it does not preserve every element. The most important missing layer is the authored, source-specific teaching model: exact phrase marks, numbered content points, paragraph task semantics, unit-level translations/status/prompts, complete transcript hierarchy, Task quick jumps, writing structure marks, navy source-use ink and stable explicit evidence mappings.

The prior all-PASS conclusion was caused by a shallow parity test that compared component presence rather than rendered hierarchy, semantic state and complete learner behavior.

Current truthful status:

- Native-reader review: `NOT RUN`
- Student-without-marking-scheme review: `NOT RUN`
- Project-owner approval: `NOT RUN`
- Certification: `UNCERTIFIED`
- Application-code changes during this audit: `NONE`

