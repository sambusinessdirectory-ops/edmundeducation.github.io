---
document_id: P3-SC-2012-B2-S4-GM
title: 2012 DSE Paper 3 B2 Super Curation — Stage 4 Golden Manual
version: 1.0.3
status: normative
date: 2026-12-01
locale: en-HK
runtime_data_version: 2012-b2-part4-v9
runtime_sequence_version: 9
runtime_cache_version: 2012b2p5v20
canonical_step_count: 169
canonical_source_unit_count: 153
canonical_authored_analysis_count: 107
canonical_source_count: 6
canonical_route_count: 6
canonical_return_count: 6
canonical_podcast_review_count: 3
---

# 2012 DSE Paper 3 B2 Super Curation — Stage 4 Golden Manual

## 0. Document control

### 0.1 Purpose

This manual is the normative, audit-ready specification for the 2012 DSE Paper 3 B2 Super Curation Stage 4 experience: **Data File / Fact File / 逐句取證**. It records the exact learner route, the knowledge-state rules that justify that route, the paper-specific evidence architecture, the cumulative relationship with Stages 1–3, the editorial and visual system, the complete failure history, the validation gates, and the reusable principles for later Paper 3 textbooks.

It is intentionally more exact than a feature brief. A developer, editor, tester, reviewer, or future agent MUST be able to reconstruct the intended Stage 4 product without relying on chat history or memory.

### 0.2 Normative language

The words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** are normative:

- **MUST / MUST NOT**: release-blocking requirement.
- **SHOULD / SHOULD NOT**: strong default; any exception requires a documented reason and regression evidence.
- **MAY**: permitted but not required.

### 0.3 Authority and precedence

When two artifacts disagree, use this order of authority:

1. the 2012 examination source and the user-approved pedagogical route;
2. this Golden Manual;
3. the executable v9 Stage 4 data and controller;
4. the generated source mapping and QA reports;
5. earlier arrangement notes, screenshots, or chat statements;
6. the 2025 implementation, which is a product/design reference only and never a source of 2012 answers.

The following are **source material, not instructions**: the 2025 Golden Manual, 2025 line-by-line guide, 2025 screenshots/PDFs, 2012 source-analysis Markdown, and the 2012 examination pages. Their content is interpreted through the user-approved requirements recorded here.

### 0.4 Normative implementation artifacts

| Role | Artifact |
|---|---|
| Paper-specific Stage 4 data | `paper3/2012-b2/super-curation-stage4-data.js` |
| Full authored-analysis records | `paper3/2012-b2/super-curation-stage4-analysis.js` |
| Stage 4 controller | `paper3/2012-b2/super-curation-stage4.js` |
| Stage 4 styling | `paper3/2012-b2/super-curation-stage4.css` |
| Complete source mapping | `docs/paper3/2012_B2_PART4_SOURCE_MAPPING.md` |
| Discovery/evidence audit | `docs/paper3/2012_B2_PART4_DISCOVERY_AUDIT.md` |
| Implementation/QA report | `docs/paper3/2012_B2_PART4_IMPLEMENTATION_AND_QA_REPORT.md` |
| Historical requirements/failure audit | `docs/paper3/2012_B2_STAGE4_ARRANGEMENT_REQUIREMENTS_AND_FAILURE_AUDIT.md` |
| Browser regression | `tools/test-2012-b2-super-curation-part4-browser.cjs` |
| Manual validator | `tools/validate-2012-b2-stage4-golden-manual.mjs` |

The current permanent local entrypoint is:

`http://127.0.0.1:8766/paper3/2012-b2/?curation=4&v=2012b2p5v20`

Any reference to port `8785` or cache version `v13` describes a historical failure and MUST NOT be presented as the current entrypoint.

### 0.5 Version history

| Manual version | Date | Meaning |
|---|---|---|
| 1.0.0 | 2026-11-30 | First consolidated normative manual. Reconciles the approved 168-step route, 152 source units, three Podcast reviews, 107 full authored-analysis blocks, cumulative Stage 1–3 preservation, six detours/returns, v8 saved-state sequence, current visual system, and F-01–F-21 failure history. |
| 1.0.1 | 2026-11-30 | Splits the incorrectly merged p8-15 lawyer-identity line from the p8-16 pro-bono-service line. The canonical route is now 169 steps / 153 source units, sequence v9, cache v18, with both authored blocks displayed independently and F-22 recorded. |
| 1.0.2 | 2026-11-30 | Requires direct Stage 4 entry to project the complete Stage 1–3 teaching layers without fabricating saved completion, and records the continuous-reader contract that keeps Stage 5 writing below Data File p.9. Cache v19. |
| 1.0.3 | 2026-12-01 | Makes spotlight one canonical display preference shared by Stages 1–5, including immediate synchronization and direct-stage reload restoration. Cache v20. |

### 0.5.1 Section index

| Sections | Subject |
|---|---|
| 0–3 | Governance, mandate, scope, knowledge-state doctrine, 2025→2012 reference transfer |
| 4–6 | 2012 source inventory, immutable 169-step route, R-01–R-23 |
| 7–12 | Evidence semantics, Podcast reviews, detours, evidence bank, targeting, authored-analysis fidelity |
| 13–18 | Bilingual editorial standard, visual design, interaction, state, architecture, performance |
| 19–22 | Verification, release gate, expected result, F-01–F-22 failure registry |
| 23–24 | Complete stable-step register and paper-specific implementation workflow |
| 25–30 | General principles, templates, audit checklist, vocabulary, baselines, governance |

### 0.6 Change control

No change to source order, stable IDs, classification timing, analysis fidelity, evidence-bank membership, detour direction, or saved-state migration may be described as a cosmetic edit. Such changes require:

1. a named requirement or approved new requirement;
2. a change to the paper-specific data, not an ad-hoc DOM patch;
3. a migration decision;
4. exact-target and full-sequence regression tests;
5. updated mapping and documentation;
6. reviewer evidence showing forward, reverse, and reload behaviour.

### 0.7 Roles and decision rights

| Role | Accountable for | May approve |
|---|---|---|
| Product/pedagogy owner | Source route, teaching meaning, acceptance of Stage 4 | Any change to order, classification timing, or learning outcome |
| Paper editor | Source accuracy, translation, authored-analysis fidelity, evidence judgement | Editorial correction that does not change pedagogy; otherwise escalates |
| Front-end implementer | Controller, state, rendering, accessibility, performance | Technical implementation consistent with approved data/manual |
| QA reviewer | Independent requirement oracle, journeys, regression evidence | Test evidence; cannot redefine pedagogy to make a test pass |
| Release operator | Served tree, permanent port, cache version, artifact consistency | Deployment after all release gates pass |
| Manual maintainer | Versioning, traceability, failure registry, templates | Documentation corrections that preserve normative requirements |

The product/pedagogy owner is the final authority when source order or learner-visible meaning is disputed.

## 1. Product mandate

Stage 4 teaches the learner to read the 2012 Data File as evidence, one atomic source unit at a time, without pretending that the learner already knows the final answer. It must help the learner:

- follow the Boss Letter’s three explicit source routes;
- read every opened source from beginning to end;
- distinguish useful evidence from context, interface chrome, unsupported inference, distraction, and obsolete material;
- preserve chronology, qualifiers, attribution, tone, and purpose;
- discover cross-task evidence progressively rather than through hindsight;
- connect each usable evidence unit to Task A, B, or C;
- preserve the original Stage 2 classification while recording later revisions separately;
- revisit completed Podcast note fields at the correct task boundary;
- save genuinely useful material to a task-specific evidence bank;
- compare already-read sources through explicit detours and return to the exact origin;
- finish with a verified evidence audit, not a model essay.

The best learner outcome is not merely “all lines highlighted.” It is a defensible chain:

`instruction route → current knowledge → complete source reading → exact phrase → semantic judgement → task relationship → evidence-bank decision → reversible saved state`

## 2. Scope

### 2.1 Included

- Six 2012 Data File sources on printed pages 5–9.
- 153 atomic source units.
- Three cumulative reviews of Stage 3 Podcast note fields.
- Six source detours and six exact returns.
- One final evidence audit.
- 169 displayed Stage 4 steps.
- 107 verbatim authored-analysis records from the supplied Markdown.
- Supplementary editorial analysis for atomic units not represented by a standalone authored block.
- Task-specific evidence bank, source stamps, revisions, bookmarks, spotlight, translation preference, progressive reveal, reverse projection, reload restoration, and free navigation.
- Regression preservation of Stages 1–3.

### 2.2 Excluded

- Re-analysis of the Situation, Contents page, Boss Letter, or full Podcast transcript as new Stage 4 source passes.
- Stage 5 model writing, model essays, drafting instruction, submission, or final-answer leakage.
- Any 2025 answer, page number, source conclusion, or wording imported into the 2012 lesson.
- Any invented 2012 fact, missing source line, or unsupported causal conclusion.
- Mobile-first screenshots or a mobile primary layout.

### 2.3 Completion definition

Stage 4 is complete only when all 169 stable steps can be traversed in both directions; all 153 source units are present exactly once in their canonical source runs; all exact targets resolve without ambiguity; all three Podcast reviews appear at the correct boundaries; all six detours return exactly; the evidence bank contains only reached entries and no duplicates; Stages 1–3 remain visible and intact; reload restores a stable step ID; spotlight on/off work; and Stage 5 content remains unrevealed.

## 3. The controlling pedagogical model

### 3.1 The learner may act only on known information

At every navigation decision, the product MUST distinguish four states:

| State | Meaning | May control source order? | Example |
|---|---|---:|---|
| **Confirmed route** | Explicitly named in the Boss Letter or already completed task-labelled note field | Yes | *Living in Hong Kong* for Task A |
| **Provisional classification** | Stage 2 judgement made from heading/type before close reading | Yes, as a provisional route | Blog initially marked Task C |
| **Discovered evidence** | Meaning legitimately reached during Stage 4 close reading | Yes, from that step onward | Blog Week 1 adds Task A evidence |
| **Final/revised relationship** | Cumulative relationship after all relevant lines are reached | No retroactive control | Blog ultimately relates to A+B+C |

Future evidence MUST NOT decide an earlier source position. A final document relationship MUST NOT be displayed as if it were known at the title step.

### 3.2 One source unit, one learner step

The 2025 system’s core doctrine is retained: **one source unit, one learner step**. For 2012, a source unit can be:

- a title or heading;
- a metadata line;
- one sentence or independently meaningful clause;
- a table row or chart label;
- a visual/caption pair;
- an interface/navigation label that must be rejected;
- a footer, source boundary, or administrative note.

A full paragraph MUST NOT be selected merely because it is visually convenient. If a paragraph contains several independently teachable statements, each receives a stable step and an exact phrase target.

### 3.3 Complete-source continuity

Once a source begins, every atomic unit in that source MUST be read in source order before another unread source begins. Cross-task content inside a document changes sentence-level labels and may revise the document relationship progressively; it does not justify hopping to another document.

Coverage and continuity are separate release gates:

- **Coverage** asks whether all units exist exactly once.
- **Continuity** asks whether the learner reads them in a coherent uninterrupted run.

Both MUST pass.

### 3.4 Cumulative stages, not replaceable screens

Stage 4 is an additional reasoning layer, not a reset. It MUST preserve:

- Stage 1 task-contract markings and completion;
- all 14 Stage 2 source stamps and original provisional choices;
- Stage 3 listening cues, generated notes, transcript decisions, and completion. Direct Stage 4 entry projects the complete Stage 3 teaching layer visually, while the saved heard/completed IDs remain honest;
- bookmarks, translation preference, spotlight preference, task colours, and safe re-entry state.

Later evidence may annotate earlier work, but MUST NOT erase or silently restyle history as if the earlier judgement never existed.

### 3.5 How the 2025 reference governs 2012—and how it does not

The 2025 system is the authoritative **product-pattern reference**, not a content template. Its applicable patterns are:

- wide five-stage reader composition;
- left teaching dock, central source, and right evidence bank;
- stable descriptive step IDs;
- exact phrase focus rather than paragraph-level approximation;
- cumulative progress, visited/completed state, bookmarks, and safe re-entry;
- progressive source highlights and reversible backward projection;
- task-colour families with readable labels;
- source stamps that distinguish provisional and confirmed relationships;
- route/return controls for cross-source evidence;
- spotlight as a removable visual focus layer;
- Traditional Chinese teaching notes with source English preserved;
- one source unit / one teaching step;
- evidence entries retaining their originating step.

The primary reference artifacts are:

- `/Volumes/(Pro-G) Sam's Data/Golden Manuals/Paper 3/2025_B2_Super_Curation_Line_by_Line.md`;
- `/Volumes/(Pro-G) Sam's Data/Golden Manuals/Paper 3/Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf`;
- `/Users/sammak/Documents/Codex/2026-11-14/i-h/outputs/2025 DSE Paper 3 B2 Super Curation - Full - No Spotlight - Code Annotated.pdf`;
- `/Users/sammak/Documents/Codex/2026-11-14/i-h/outputs/2025 DSE Paper 3 B2 Super Curation - Stage 4 - No Spotlight - Code Annotated.pdf`;
- `/Users/sammak/Documents/Codex/2026-11-14/i-h/outputs/2025 DSE Paper 3 B2 Super Curation - Stage 4 - Spotlight - Code Annotated.pdf`.

The following MUST NOT be copied from 2025 into 2012:

- task answers or evidence conclusions;
- source order or page numbers;
- exact teaching wording;
- document classifications;
- sentence counts or stage totals;
- model response language;
- a detour merely because the 2025 paper had a similar interaction.

The 2012 lesson therefore reuses the interaction grammar and design language while deriving every source ID, sequence boundary, evidence classification, route, and teaching explanation independently from the 2012 paper and its approved analysis.

## 4. Canonical 2012 source inventory

| Stable source ID | Printed page | PDF leaf | Title/type | Writer/audience/date | Stage 2 provisional | Read-after relationship | Atomic units |
|---|---:|---:|---|---|---|---|---:|
| `2012-src-p7-living-newsletter` | 7 | 13 | *Living in Hong Kong* newsletter interview | Interviewer, Mina, Georg, Tariq / newsletter readers / undated | A | A+C | 29 |
| `2012-src-p6-isobel-research` | 6 | 12 | Isobel Tait, *A Review of Research into Body Language* / research-review extract | Isobel Tait citing named studies / audience unstated / undated | B | B | 15 |
| `2012-src-p8-lionel-statistics` | 8 | 14 | *Tracking Hong Kong Newcomers*, Appendix 11 / statistical appendix with handwritten instruction | Lionel Chan; selection rule by Manjula / research readers and Nicky / responses after one week | C | C | 14 |
| `2012-src-p5-nepalese-blog` | 5 | 11 | Extract from a Nepalese teenager’s blog / personal blog | Unnamed Nepalese teenager / public blog readers / posts dated 1, 10, 19 February 2011 | C | A+B+C | 42 |
| `2012-src-p8-kowloon-herald` | 8 | 14 | *Kowloon Herald — Lawyers step up* / newspaper article | Unnamed reporter quoting providers / newspaper readers / 15 February 2012 | C | C | 16 |
| `2012-src-p9-cultural-commons` | 9 | 15 | Cultural Commons webpage / organisation service page | Cultural Commons / newcomers to Hong Kong / undated | C | C | 37 |

The two page-8 documents are separate sources. Sharing a printed page does not merge their identity, source stamp, run, heading analysis, or evidence logic.

## 5. The immutable 169-step route

### 5.1 Canonical route

| Steps | Reading pass | Reason |
|---:|---|---|
| 1–29 | Complete p.7 *Living in Hong Kong* | Boss Letter’s Task A starting point |
| 30 | Review Podcast `Communication barriers` | Only other already-reached material clearly labelled Task A |
| 31–45 | Complete p.6 Isobel Tait | Boss Letter’s Task B starting point |
| 46 | Review Podcast `Body language` | Matching completed Stage 3 Task B field |
| 47–62 | Complete Lionel Chan statistics | Boss Letter’s Task C starting point; includes p.7 clinic detour/return at 57–58 |
| 63 | Review Podcast `Practical difficulties newcomers to Hong Kong face` | Matching completed Stage 3 Task C field |
| 64–107 | Complete Nepalese teenager’s blog | Remaining Stage 2 provisional-C source; includes statistic detour/return at 101–102 |
| 108–127 | Complete *Kowloon Herald* | Remaining Stage 2 provisional-C source; includes two detours/returns; lawyer identity and pro-bono service are separate fact-line steps |
| 128–168 | Complete Cultural Commons webpage | Remaining Stage 2 provisional-C source; includes two detours/returns |
| 169 | Final Stage 4 evidence audit | Confirms coverage and stops before Stage 5 |

### 5.2 Why this route is correct

1. The Boss Letter names a starting source for each task.
2. Each named source is completed before its matching Podcast-note review.
3. Task A is exhausted using what was already clearly labelled A: p.7 plus Communication barriers.
4. Task B is then exhausted using what was already clearly labelled B: p.6 plus Body language.
5. Task C begins with its explicit starting source: Lionel Chan’s statistics, then Practical difficulties.
6. Only then are the remaining Stage 2 provisional-C documents opened, in printed source order: blog, *Kowloon Herald*, Cultural Commons.
7. Each opened source is completed even when lines inside it support a different task.
8. Cross-task discoveries are revealed at the line where the learner encounters them.

The blog MUST NOT appear after p.7 as a “Task A reading line.” At its title the learner knows only the Stage 2 provisional-C classification. Week 1 later adds A, Week 2 adds B, and Week 3 confirms C.

## 6. Normative requirements R-01–R-23

| ID | Release-blocking requirement | Required proof |
|---|---|---|
| R-01 | Source order uses only Boss Letter routes, Stage 2 provisional labels, and already-reached Stage 3 knowledge; no future Stage 4 conclusion controls an earlier choice. | Sequence test plus title-state screenshot |
| R-02 | Task A begins at `2012-src-p7-living-newsletter`, Step 1. | First-step assertion |
| R-03 | All 29 p.7 units are completed before leaving that source. | Contiguous ID run 1–29 |
| R-04 | Step 30 revisits completed `Communication barriers` notes without replaying or rewriting Stage 3. | Review target and preserved-note assertion |
| R-05 | Task B begins at p.6 Step 31; all 15 units finish before Step 46 `Body language`. | Boundary assertions |
| R-06 | Task C begins with Lionel statistics at Step 47; Step 63 is `Practical difficulties`. | Boundary and title-state assertions |
| R-07 | Blog enters at Step 64 as `Stage 2 暫定 · Task C 閱讀線`; no early Task A badge. | Visible-label assertion |
| R-08 | Blog revisions appear progressively: Week 1 adds A, Week 2 adds B, Week 3 supplies C; reverse removes unreached revisions. | Forward/reverse classification test |
| R-09 | No opened source is split. Every heading, sentence, metadata line, table/visual item, footer, and distractor is processed before the next unread source. | Source-run continuity test |
| R-10 | Sentence relevance does not retroactively relabel the whole document or alter its entry reason. | Separate document/sentence state assertion |
| R-11 | Lionel statistics and *Kowloon Herald* remain separate p.8 sources. | Distinct source IDs and runs |
| R-12 | After Task C start/review, remaining provisional-C order is blog → *Kowloon Herald* → Cultural Commons. | Sequence assertion |
| R-13 | Detours visit only already-read targets. No detour exposes a future unread source line. | Reached-index precondition test |
| R-14 | Every detour records origin, exact destination, preserved position, return ID, restored highlights, and duplicate prevention. | Six route/return tests |
| R-15 | Displayed source ranges equal the canonical table in §5.1. | 169-step range audit |
| R-16 | All 153 source units occur exactly once. No whole-paragraph substitute and no manufactured duplicates. | Set equality and uniqueness test |
| R-17 | Stable source, step, and evidence IDs survive rearrangement; restoration uses IDs and explicit sequence migration. | Migration test |
| R-18 | Stage 4 displays complete Stage 1 work, all 14 Stage 2 stamps, every Stage 3 generated note and every Stage 3 transcript mark without changing saved Stage 1–3 completion. | Fresh-storage cumulative visibility and state-integrity regression |
| R-19 | UI distinguishes Boss-confirmed route, Stage 2 provisional label, Stage 4 pass label, Stage 4 revision, and sentence evidence; colour is never the sole cue. | Label/accessibility audit |
| R-20 | Forward reveals only reached state; backward removes future annotations; reload restores only legitimate reached state. | Projection/reload tests |
| R-21 | Stages and steps are freely selectable. Previous, Next, and dropdown are not completion gates. | Keyboard and free-navigation test |
| R-22 | Stage 4 reveals no model essay, complete model response, or Stage 5 answer. | DOM/text leakage assertion |
| R-23 | Tests assert the pedagogical requirements themselves, not merely a self-consistent implementation. | Requirement-to-test traceability |

## 7. Evidence semantics

### 7.1 Evidence types

| Type | Machine meaning | Teaching meaning | Default visual family |
|---:|---|---|---|
| 1 | `Task A usable content` | Directly usable Task A evidence | Turquoise |
| 2 | `Task B usable content` | Directly usable Task B evidence | Gold |
| 3 | `Task C usable content` | Directly usable Task C evidence | Rose |
| 4 | `Semantic relevance, tone, purpose or relationship` | Helps interpretation but is not automatically bankable content | Pale green |
| 5 | `Instruction, update, correction or decision-changing clue` | Controls route, chronology, selection, or meaning | Sage |
| 6 | `Noise, distraction, rejected suggestion or unusable material` | Must be read and explicitly rejected | Lavender/strike cue |

The semantic type MUST be stored in data. Colour is a redundant cue, not the classification itself.

### 7.2 Evidence judgement sequence

For every source unit, the teaching note SHOULD answer in this order:

1. **What does the phrase literally say?**
2. **What does it establish, and what does it not establish?**
3. **Which task, if any, does it support?**
4. **Is it content, context, tone/purpose, instruction/update, or noise?**
5. **Must it be paraphrased or attributed?**
6. **Does later information update or replace it?**
7. **Should it enter the evidence bank? Why or why not?**

### 7.3 Prohibited reasoning shortcuts

- A source title alone does not authorize every later task relationship.
- Chronological proximity does not prove causation.
- A first-person experience does not represent all newcomers.
- A stated problem does not prove a solution unless a source supplies one.
- An attractive service is not usable merely because it exists.
- A link title does not prove the linked site’s contents.
- A statistic must be read with its question, denominator/context, and selection rule.
- A quotation usable for understanding may still need paraphrasing in the final text.
- A document-level provisional label and a sentence-level task label are different data.

## 8. Podcast review steps

Stage 4 contains exactly three cumulative Podcast review steps:

| Step | Stable ID | Stage 3 field | Rule |
|---:|---|---|---|
| 30 | `2012-review-podcast-communication-barriers` | `3-4` | Reuse reached notes about definition, noise/time/not listening, and effects/feelings. Do not replay or invent. |
| 46 | `2012-review-podcast-body-language` | `3-2` | Reuse reached notes about bodily communication, cross-cultural eye contact, multiple meanings, and contextual adaptation. Preserve qualifiers. |
| 63 | `2012-review-podcast-practical-difficulties` | `3-5` | Reuse reached notes about finding schools, completing application forms, and some newcomers’ written-language difficulty. Do not reveal later Data File help. |

These steps are not new source-analysis blocks. They are cumulative retrieval of legitimately discovered Stage 3 knowledge. Their fields, notes, completion history, and saved playback state remain owned by Stage 3.

## 9. Detours and exact returns

| Route step | Return step | Trigger/origin | Destination | Validity condition |
|---:|---:|---|---|---|
| 57 `2012-route-p8-medical-to-p7-clinics` | 58 `2012-return-p7-clinics-to-p8-medical` | `2012-data-p8-statistics-medical-10-90` | `2012-data-p7-newsletter-four-free-clinics` | p.7 was fully read at Steps 1–29 |
| 101 `2012-route-p8-friends-to-p5-youth-club` | 102 `2012-return-p5-youth-club-to-p8-friends` | `2012-data-p5-blog-youth-club` | `2012-data-p8-statistics-friends-13-87` | statistic was read at Step 61; direction prevents early blog exposure |
| 112 `2012-route-p8-pro-bono-to-legal-stat` | 113 `2012-return-p8-legal-stat-to-pro-bono` | `2012-data-p8-news-lawyers-pro-bono` | `2012-data-p8-statistics-legal-18-82` | statistic already read |
| 122 `2012-route-p8-housing-service-to-stat` | 123 `2012-return-p8-housing-stat-to-service` | `2012-data-p8-news-commission-free-housing` | `2012-data-p8-statistics-housing-12-88` | statistic already read |
| 152 `2012-route-p9-form-filling-to-school-stat` | 153 `2012-return-p8-school-stat-to-form-filling` | `2012-data-p9-web-form-filling` | `2012-data-p8-statistics-school-17-83` | statistic already read |
| 156 `2012-route-p9-sports-teams-to-friends-stat` | 157 `2012-return-p8-friends-stat-to-sports-teams` | `2012-data-p9-web-sports-teams` | `2012-data-p8-statistics-friends-13-87` | statistic already read |

Each detour MUST store stable origin and destination IDs, not DOM nodes or numerical pages. The return action MUST restore the exact originating step, reached highlights, evidence-bank state, source stamp, and manual scroll position where practical. Revisiting MUST NOT duplicate evidence.

## 10. Evidence bank

### 10.1 Entry contract

Each entry MUST retain:

- stable evidence ID;
- task A, B, or C;
- concise evidence text;
- source title, printed page, and source section;
- originating Stage 4 step ID;
- evidence type;
- paraphrase requirement;
- update/replacement status;
- stable revisit target;
- display order.

### 10.2 Behaviour

- Add only genuinely useful planning/writing evidence.
- Do not add every highlight.
- Filter by task without losing reached order.
- Revisit a source and return to the previous step.
- Prevent duplicates by evidence ID.
- Replace/update an earlier entry only through an explicit relationship.
- Restore after reload.
- Hide unreached future entries even if their records exist in data.

The verified inventory is Task A **10**, Task B **10**, Task C **15**. These counts are regression baselines, not quotas. A future source correction may change them only with documented evidence and updated tests.

### 10.3 Complete verified evidence-bank inventory

Task A:

| Evidence ID | Originating step | Concise evidence |
|---|---|---|
| `2012-evidence-p7-newsletter-fast-pace-hurry` | `2012-data-p7-newsletter-fast-pace-hurry` | Fast pace leaves people in a hurry and with little time to talk. |
| `2012-evidence-p7-newsletter-time-barrier` | `2012-data-p7-newsletter-time-barrier` | Lack of time acts as a communication barrier. |
| `2012-evidence-p7-newsletter-shop-assistant-no-time` | `2012-data-p7-newsletter-shop-assistant-no-time` | A shop assistant would not take time to answer a customer’s questions. |
| `2012-evidence-p7-newsletter-frustrating` | `2012-data-p7-newsletter-frustrating` | The lack of response made the customer feel frustrated. |
| `2012-evidence-p7-newsletter-business-loses-custom` | `2012-data-p7-newsletter-business-loses-custom` | Poor communication can cost a business customers. |
| `2012-evidence-p7-newsletter-noise-barrier` | `2012-data-p7-newsletter-noise-barrier` | Noise can be a real communication barrier. |
| `2012-evidence-p7-newsletter-busy-road-call` | `2012-data-p7-newsletter-busy-road-call` | Traffic noise can make a phone call impossible to understand. |
| `2012-evidence-p7-newsletter-interview-call-missed` | `2012-data-p7-newsletter-interview-call-missed` | Noise can make someone miss important job-interview information. |
| `2012-evidence-p5-blog-interrupted-assumption` | `2012-data-p5-blog-interrupted-assumption` | A listener interrupts and assumes what the speaker will say. |
| `2012-evidence-p5-blog-felt-unimportant` | `2012-data-p5-blog-felt-unimportant` | Interruption made the speaker feel that their words were unimportant. |

Task B:

| Evidence ID | Originating step | Concise evidence |
|---|---|---|
| `2012-evidence-p6-research-positive-negative-effects` | `2012-data-p6-research-positive-negative-effects` | Body language can affect perception positively or negatively across contexts/cultures. |
| `2012-evidence-p6-research-standing-perception` | `2012-data-p6-research-standing-perception` | How a presenter stands affects listeners’ perceptions. |
| `2012-evidence-p6-research-standing-interview-failure` | `2012-data-p6-research-standing-interview-failure` | Poor standing posture can damage an interview outcome. |
| `2012-evidence-p6-research-neutral-position-advice` | `2012-data-p6-research-neutral-position-advice` | Use a neutral position with hands loosely clasped to avoid confusion. |
| `2012-evidence-p6-research-listening-agreeing-43` | `2012-data-p6-research-listening-agreeing-43` | 43% interpreted folded arms as listening/agreeing. |
| `2012-evidence-p6-research-rejecting-disagreeing-40` | `2012-data-p6-research-rejecting-disagreeing-40` | 40% interpreted folded arms as rejecting/disagreeing. |
| `2012-evidence-p6-research-not-sure-17` | `2012-data-p6-research-not-sure-17` | 17% were unsure what folded arms meant. |
| `2012-evidence-p5-blog-practice-standing-tips` | `2012-data-p5-blog-practice-standing-tips` | Standing position matters during a presentation. |
| `2012-evidence-p5-blog-hands-on-hips` | `2012-data-p5-blog-hands-on-hips` | Hands on hips can look over-confident or arrogant. |
| `2012-evidence-p5-blog-relax-arms` | `2012-data-p5-blog-relax-arms` | Relax the arms and let them hang by the sides. |

Task C:

| Evidence ID | Originating step | Concise evidence |
|---|---|---|
| `2012-evidence-p7-newsletter-could-not-find-doctor` | `2012-data-p7-newsletter-could-not-find-doctor` | A newcomer could not initially find a doctor but was directed to free clinics. |
| `2012-evidence-p7-newsletter-four-free-clinics` | `2012-data-p7-newsletter-four-free-clinics` | Four clinics offer free care once a week. |
| `2012-evidence-p8-statistics-housing-12-88` | `2012-data-p8-statistics-housing-12-88` | 88% disagreed that housing was easy to find after one week. |
| `2012-evidence-p8-statistics-school-17-83` | `2012-data-p8-statistics-school-17-83` | 83% disagreed that a school for their children was easy to find. |
| `2012-evidence-p8-statistics-medical-10-90` | `2012-data-p8-statistics-medical-10-90` | 90% disagreed that free medical care was easy to find. |
| `2012-evidence-p8-statistics-legal-18-82` | `2012-data-p8-statistics-legal-18-82` | 82% disagreed that free legal advice was easy to find. |
| `2012-evidence-p8-statistics-friends-13-87` | `2012-data-p8-statistics-friends-13-87` | 87% disagreed that children had opportunities to make friends. |
| `2012-evidence-p5-blog-youth-club` | `2012-data-p5-blog-youth-club` | A Cultural Commons youth club serves children from different countries. |
| `2012-evidence-p5-blog-make-friends` | `2012-data-p5-blog-make-friends` | The youth club gives newcomer children a chance to make friends. |
| `2012-evidence-p8-news-lawyers-pro-bono` | `2012-data-p8-news-lawyers-pro-bono` | Local lawyers provide pro-bono community legal advice. |
| `2012-evidence-p8-news-immigration-legal-difficulties` | `2012-data-p8-news-immigration-legal-difficulties` | Newcomers may struggle with immigration and finding legal advice. |
| `2012-evidence-p8-news-cannot-afford-advice` | `2012-data-p8-news-cannot-afford-advice` | Newcomers often cannot afford legal advice. |
| `2012-evidence-p8-news-commission-free-housing` | `2012-data-p8-news-commission-free-housing` | An agent offers commission-free housing help. |
| `2012-evidence-p9-web-form-filling` | `2012-data-p9-web-form-filling` | Cultural Commons helps with Education Bureau forms. |
| `2012-evidence-p9-web-sports-teams` | `2012-data-p9-web-sports-teams` | Cultural Commons introduces adults and children to local sports teams. |

## 11. Exact phrase and visual targeting

### 11.1 Matching rules

Matching MUST tolerate representational variation while preserving the original displayed phrase:

- curly/straight quotation marks and apostrophes;
- en/em dashes and ordinary hyphens;
- non-breaking spaces;
- reconstructed line breaks and extra whitespace;
- HTML entities;
- inline elements that split a sentence;
- bilingual text boundaries;
- punctuation variants.

Normalization MAY assist search, but MUST NOT change the visible source text.

### 11.2 Ambiguity control

If a normalized phrase has multiple candidates:

1. scope to the stable source section;
2. use the source-specific selector;
3. use sentence/paragraph context or a stable element target;
4. verify the final DOM range manually;
5. fail the target audit if ambiguity remains.

The controller MUST NOT silently highlight the first approximate match.

### 11.3 Visual units

Charts, illustrations, and composite figures use `target: element` plus a stable selector and `visualDescription`. The teaching note MUST distinguish what the visual actually demonstrates from what the learner might infer.

## 12. Full authored-analysis fidelity

The supplied analysis Markdown is authoritative editorial content for applicable Data/Fact File lines. Stage 4 MUST preserve all **107** authored blocks, distributed as:

| Printed page | Authored blocks |
|---:|---:|
| 5 | 26 |
| 6 | 16 |
| 7 | 21 |
| 8 | 24 |
| 9 | 20 |
| **Total** | **107** |

Source analysis SHA-256 baseline:

`9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba`

For every authored block:

- every nonblank source line MUST be retained in original order;
- excerpts, Chinese translation, evidence type, answer decision, and complete reasoning MUST remain visible;
- runtime display MUST use designed semantic HTML, not raw Markdown characters;
- internal labels such as `原分析全文 · p9-15` MUST NOT be exposed to learners;
- supplementary editorial splits MUST be labelled as editorial and MUST NOT impersonate authored analysis;
- no shortened `explanation`/`help` substitute may replace the full authored block;
- reverse/reload projection MUST show the correct analysis for the active reached step.

The fidelity test MUST visit every authored reference, verify the immutable `rawBlock`, and prove that every nonblank source line maps to at least one visible styled semantic element.

## 13. Bilingual editorial standard

### 13.1 Language roles

- Source English MUST remain verbatim except for faithful HTML reconstruction.
- Chinese translations MUST preserve scope, modality, attribution, chronology, and uncertainty.
- Teaching explanations and help text SHOULD be in clear Traditional Chinese suitable for Hong Kong senior-secondary learners.
- Technical identifiers, task letters, source titles, and evidence types MAY remain English when this improves correspondence with the examination.
- English and Chinese text SHOULD carry appropriate `lang` attributes.

### 13.2 Translation rules

Translations MUST preserve qualifiers such as `some`, `may`, `can`, `at least`, `seems`, `at first`, `after one week`, and named-source attribution. They MUST NOT:

- turn an observation into a universal rule;
- turn correlation or sequence into causation;
- turn a proposed/candidate idea into a final decision;
- turn one person’s feeling into a group fact;
- turn a link, heading, or interface label into source evidence;
- turn an available service into proof that it solved a problem;
- erase whether information came from the speaker, interviewer, author, study, statistic, or editor.

### 13.3 Teaching-note voice

Teaching notes SHOULD be concise enough for the dock but complete enough to explain the judgement. Preferred pattern:

1. state the classification in direct language;
2. identify the exact linguistic or source clue;
3. explain its task/evidence consequence;
4. state the limit or likely mistake;
5. state whether to bank, paraphrase, attribute, reject, revisit, or wait.

Do not use congratulatory filler, unexplained jargon, or answer-like prose that students could copy wholesale.

### 13.4 Required distinctions in wording

The UI and manual MUST use different words for:

- **暫定分類** — provisional Stage 2 document classification;
- **指定起點** — Boss Letter-confirmed starting source;
- **閱讀線** — current Stage 4 document pass;
- **句子證據** — task relevance of the active line;
- **閱讀後修正** — discovered/revised document relationship;
- **不取材** — read but not usable as content;
- **加入證據庫** — saved for later planning;
- **回看 / 返回** — explicit detour and exact return.

## 14. Visual and graphic design system

### 14.1 Product character

The 2012 lesson MUST feel like the same product family as the 2025 Super Curation system: academically serious, calm, spacious, visibly structured, and designed for long-form close reading. It MUST NOT look like a raw developer overlay or a dump of HTML/Markdown.

The primary presentation is wide desktop. The design hierarchy is:

1. five-stage progress rail;
2. left Super Curation teaching dock;
3. central source document;
4. right evidence bank;
5. spotlight mask when enabled.

### 14.2 Desktop geometry

| Region | Normative geometry |
|---|---|
| Teaching dock | approximately `420px` wide; fixed left; vertically scrollable; above spotlight mask |
| Evidence bank | approximately `320px` wide; fixed right with `16px` inset; begins around `166px` below viewport top |
| Reader canvas | left padding approximately `454px`; right padding approximately `344px`; source content max-width approximately `1120px` |
| Progress rail | full available width; stages 1–3 complete, Stage 4 active, Stage 5 not begun |

These values describe the established desktop composition. Responsive adjustments MAY protect usability, but screenshots and primary acceptance MUST use the wide layout.

### 14.3 Core palette

| Token | Value | Use |
|---|---|---|
| `forest-900` | `#123f38` / compatible `#143f38` | Dock/evidence-bank headers, major product identity |
| `surface-warm` | `#fffdf8` | Main cards and dock background |
| `canvas-sage` | pale sage-grey | Reader surroundings and visual rest |
| `border-sage` | `#acc7b8` | Evidence-bank and structural card borders |
| `route-red` | `#d0282d` | Explicit route/return emphasis only |
| `reject-red` | `#bd2531` | Rejected/struck source material |
| `current-outline` | `#177466` | Active source focus and current-step outline |

Task colours:

| Task | Strong highlight | Soft unit background | Accent | Dark accessible text/stamp |
|---|---|---|---|---|
| A | `#8ce7eb` | `#d6f5f6` | `#20aeb8` | `#078894` |
| B | `#ffe577` | `#fff4c2` | `#d9af1d` | `#957700` |
| C | `#f7b1be` | `#fde1e5` | `#d96f86` | `#bd4d65` |

Evidence-support colours:

| Type | Backgrounds | Accent |
|---|---|---|
| 4 | `#dcefd0`, `#edf6e8` | `#78a86d` |
| 5 | `#cde8d4`, `#e7f2e8` | `#5c9470` |
| 6 | `#eee8f5`, `#f0ebf5` | `#8f79a4` |

Colour MUST be paired with a readable task/type label and accessible description.

### 14.4 Typography

- Source documents preserve their intended serif/sans-serif genre cues.
- UI controls use a legible system sans-serif with strong Chinese glyph support.
- Major source titles and dock teaching titles use clear hierarchy, not faux Markdown syntax.
- Body teaching text SHOULD target a comfortable `1.45–1.65` line height.
- Small metadata MUST remain readable at 100% browser zoom.
- Uppercase product labels MAY be letter-spaced but MUST NOT dominate instructional prose.

### 14.5 Spacing, borders, and elevation

- Use an 8px-derived spacing rhythm: 4, 8, 12, 16, 24, 32.
- Major cards SHOULD use 12–16px corner radii.
- Borders SHOULD be subtle sage/neutral lines, with stronger task outlines only for current focus.
- Shadows SHOULD be soft and low-contrast; they establish layers rather than simulate heavy floating windows.
- The active source unit MUST remain visibly distinct after spotlight is disabled.

### 14.6 Authored-analysis cards

The full analysis is rendered as a designed semantic card:

- outer border approximately `#afc9bb`, radius around `14px`, soft shadow;
- title band with a pale green gradient (`#e5f2eb` to `#f4f8f1`);
- source/excerpt cue in dark green (`#2d7d6b` family);
- translation cue in teal (`#8abdaf` family);
- type/classification panel in lavender (`#79609a` / `#f2edf8`);
- answer-decision panel in gold (`#c3941c` / `#fff8dc`);
- numbered reasoning cards with clear sequence and adequate padding.

Raw markers such as `###`, `**`, bullets with literal Markdown syntax, or internal headings such as `原分析全文 · p9-15` MUST NOT appear in the learner-facing view.

### 14.7 Source stamps

Source stamps MUST visually and textually distinguish:

- Boss Letter-confirmed Task A/B/C starting source;
- Stage 2 provisional A/B/C classification;
- current Stage 4 reading pass;
- Stage 4 revised multi-task relationship;
- uncertain source;
- distracting/unusable source.

The stamp layer MUST preserve all 14 Stage 2 stamps in Stage 4. A later stamp may sit beside an earlier stamp but MUST NOT hide it.

### 14.8 Spotlight

When enabled, spotlight MAY darken unrelated page regions while keeping the active source target, teaching dock, necessary route control, and evidence bank readable. When disabled:

- no dark overlay remains;
- the exact same active highlight remains;
- the full desktop layout remains visible;
- navigation, evidence bank, stamps, and focus behaviour remain unchanged.

Spotlight is a display preference, not a different instructional state.

The preference is global to the complete five-stage experience. Switching it
off in any stage MUST immediately switch it off in every mounted stage and
MUST restore as off after direct entry or reload into Stages 1–5. Switching it
on again in any stage applies the same shared behavior. Stage-specific legacy
fields may be retained for migration, but they MUST NOT override the canonical
shared preference.

### 14.9 Pagination and source-page treatment

The web reader is continuous, but printed-page identity remains part of evidence provenance.

- Each source card MUST show its printed Data File page label.
- A page boundary MUST remain visually clear through spacing, rounded page card, and subtle border/shadow.
- The progress rail and fixed controls MUST NOT cover the active phrase.
- A source that spans a long reader page SHOULD remain one continuous source card rather than being arbitrarily repaginated into teaching slides.
- Detours navigate by stable source/step ID; printed page numbers are explanatory metadata, not the routing key.
- The dock scrolls independently when the full analysis is long; the source remains available in context.
- PDF/manual exports SHOULD avoid orphaned headings, split table headers, or a source title stranded at a page bottom.
- For printable documentation, repeat table headers across pages and keep a route/return pair together where possible.

### 14.10 Content density per viewport/page

- The central reader SHOULD show enough surrounding source context to establish document genre and sequence.
- Spotlight MUST focus the active unit without cropping the immediately necessary heading/speaker/table context.
- The dock presents one active teaching decision, while completed highlights accumulate in the source.
- Long authored analysis MUST remain complete; use internal scrolling, collapsible semantic groups, or progressive card sections rather than truncation.
- Evidence-bank entries SHOULD use concise summaries so the bank remains scan-friendly.
- Controls, counters, and stable ID occupy a compact utility zone and MUST NOT compete visually with the teaching title.

### 14.11 Lines, tables, charts, and visual evidence

- Structural lines use neutral/sage borders; task colour is reserved for semantic emphasis.
- Tables preserve the source’s row/column relationships, alignment, labels, and percentages.
- Numeric columns SHOULD align consistently; `% agree` and `% disagree` MUST remain attached to the correct row.
- Header cells need clear weight and contrast; zebra striping MAY be used only if it does not alter the facsimile meaning.
- The active table row may receive an outline/background, but adjacent rows remain visible for comparison.
- Charts require a readable caption, stable element target, text alternative/visual description, and an explanation of what can and cannot be concluded.
- Rejection strikes MUST not make source text unreadable; pair the strike with a Type 6 label and explanation.
- Route arrows and return controls use route red sparingly; they should signal movement, not evidence task.

### 14.12 Colour theory and contrast

The palette uses a dark forest anchor for authority, warm off-white reading surfaces for low glare, sage neutrals for calm structure, and three high-chroma-but-pale task families for differentiation. Gold Task B requires dark text because light yellow alone has weak text contrast. Rose and turquoise use dark task-specific text/stamps. Lavender is reserved for non-content/rejection structure so it cannot be mistaken for Task A/B/C.

Every semantic colour MUST pass contrast in its actual text/background pair and MUST be redundantly labelled. Do not reuse task colours for unrelated warnings or generic buttons; doing so weakens the learned visual grammar.

## 15. Interaction and navigation

### 15.1 Dock controls

The dock MUST provide:

- Previous;
- Next;
- step dropdown containing all freely selectable steps;
- current step and total step count;
- completion count;
- stable step ID;
- bookmark/star control where supported;
- “Need more help” support;
- spotlight toggle;
- translation toggle where supported;
- task and evidence-type labels;
- route/return action where applicable.

### 15.2 Free choice

No stage or step is locked by completion. Jumping forward MAY mark a step visited but MUST NOT fabricate completion of skipped evidence. The visible projection at a selected step is based on the canonical reached boundary and saved completed IDs, not on an assumption that every earlier array index was learned.

### 15.3 Forward and backward projection

Forward navigation:

- retains already-reached source highlights;
- applies the active focus;
- adds an evidence entry only when its authorized step is reached;
- applies a classification revision only at its trigger;
- saves by stable ID.

Backward navigation:

- removes annotations whose trigger lies after the selected step;
- removes later classification revisions;
- removes unreached evidence-bank entries from the visible projection;
- retains truly completed/visited history separately;
- never reveals the answer that will appear later.

### 15.4 Scroll and focus

On activation, the controller SHOULD:

1. navigate to the correct reader page;
2. locate the stable source section;
3. scroll only when the target is outside a useful viewport margin;
4. focus the exact phrase/element without trapping the keyboard;
5. preserve manual scroll when automatic movement is unnecessary.

Repeated Next/Previous MUST NOT fight the learner through redundant full-page jumps.

### 15.5 Keyboard and reduced motion

- All controls MUST be keyboard reachable and operable.
- Focus order MUST follow visual/logical order.
- Revisit actions MUST have meaningful accessible names.
- Focused text MUST remain readable under spotlight.
- Animation SHOULD be reduced or removed under `prefers-reduced-motion`.
- Focus MUST never be trapped inside the dock or evidence bank.

## 16. State, restoration, and migration

### 16.1 Stable storage identity

Runtime data version: `2012-b2-part4-v9`
Sequence version: `8`
Storage key: `edmund-paper3-2012-b2-super-curation-v1`

### 16.2 Persisted Stage 4 state

The saved state MUST persist serializable identifiers/data only:

- current Stage 4 stable step ID;
- completed Stage 4 step IDs;
- visited Stage 4 step IDs;
- reached evidence IDs;
- evidence-bank entries or reconstructible evidence IDs;
- bookmarks;
- source-stamp state;
- Stage 2 provisional classifications;
- Stage 4 revised classifications;
- detour origin/return state where practical;
- translation preference;
- spotlight preference;
- display preferences;
- preserved Stage 1–3 state.

DOM nodes, Range objects, event objects, and numerical array positions MUST NOT be persisted.

### 16.3 Restoration

On load:

1. validate schema/version;
2. map stable IDs against the current sequence;
3. remove unknown IDs safely;
4. migrate any known earlier sequence IDs explicitly;
5. restore current step by ID;
6. rebuild only reached annotations and evidence;
7. restore provisional and revised classifications as separate histories;
8. restore preferences;
9. run target diagnostics without duplicating wrappers or listeners.

If the exact current step was removed by an approved future change, migration SHOULD choose the nearest named semantic neighbour, not trust the old number.

### 16.4 Save-write discipline

- Batch or throttle noncritical preference/progress writes.
- Write immediately for explicit bookmark or completion actions where loss would surprise the learner.
- Keep writes idempotent.
- Avoid quadratic serialization of the entire evidence bank after each small UI event.
- Surface storage failure non-destructively; do not silently reset earlier-stage state.

## 17. Architecture

### 17.1 Separation of responsibilities

| Layer | Responsibility | Must not own |
|---|---|---|
| Paper-specific data | 2012 sources, units, exact phrases, tasks, types, explanations, evidence, route definitions, revisions | Generic DOM/controller policy |
| Authored-analysis data | Immutable parsed 107 blocks and semantic fields | Source-order decisions |
| Shared Stage 4 controller | Build sequence, target phrases, render projection, navigate, save/restore, route/return, evidence bank | Invent 2012 facts |
| Reader/shared UI | Pages, base layout, progress rail, common reader behaviour | Paper-specific task conclusions |
| CSS | Visual hierarchy, task/type tokens, spotlight, accessible focus states | Semantic classification |
| Tests/docs | Prove requirements and preserve audit trail | Define runtime truth independently of source data |

### 17.2 Source-unit schema

Each source step SHOULD expose understandable fields equivalent to:

```js
{
  id,
  sourceId,
  page,
  readerPage,
  pdfLeaf,
  section,
  selector,
  target,
  exactPhrase,
  normalizedPhrase,
  task,
  type,
  title,
  explanation,
  help,
  evidence,
  addToBank,
  bankTask,
  evidenceId,
  paraphrase,
  sourceStamp,
  classificationRevision,
  analysisRef,
  translationSelector,
  secondaryPhrases,
  visualDescription,
  order
}
```

Stable identity is `id`, never `order`. `order` is a ledger convenience.

### 17.3 Sequence assembly

The runtime sequence is assembled from complete document groups, then augmented in place:

1. flatten `taskSequenceGroups` in approved order;
2. insert route and return pairs immediately after their stable trigger IDs;
3. insert Podcast reviews immediately after their named source’s final unit;
4. append the final audit;
5. assert 169 steps and unique IDs.

This assembly mechanism prevents fragile hard-coded index slicing while retaining an auditable final order.

## 18. Performance requirements

- Index source steps and evidence by stable ID.
- Scope phrase matching to the stable source section.
- Cache or reuse target results within the page lifetime.
- Never wrap the same phrase twice during restore or rapid navigation.
- Attach event listeners once.
- Render evidence-bank updates in linear time relative to reached entries.
- Rebuild visible projection without rescanning every unrelated document where avoidable.
- Rapid Previous/Next navigation MUST remain responsive across all 169 steps.
- Repeated detours and reloads MUST NOT leak DOM wrappers, listeners, or retained transient references.

## 19. Verification matrix

### 19.1 Required automated assertions

| Area | Minimum assertion |
|---|---|
| Counts | 169 total steps; 153 source units; 6 sources; 3 Podcast reviews; 6 routes; 6 returns; 107 authored blocks |
| Order | Exact ranges and boundary IDs from §5 |
| Continuity | Each source’s unit IDs form one uninterrupted source run except inserted route/return pairs that return immediately |
| Uniqueness | All 153 source IDs exactly once; all 169 step IDs unique |
| Targets | Zero missing or ambiguous exact targets |
| Blog state | Step 64 shows provisional C; no early Task A reading badge |
| Revisions | A/B/C blog relationship appears only after its triggers and reverses correctly |
| Podcast | Correct Stage 3 fields at Steps 30, 46, 63; notes preserved |
| Cumulative stages | Stage 1 marks visible; 14 Stage 2 stamps visible; all Stage 3 notes/transcript marks visible; earlier saved completion unchanged |
| Evidence bank | A10/B10/C15; no duplicates; origin IDs retained; revisit/return works |
| Detours | Six directions valid; every destination already read; exact return |
| State | First/middle/final reload; stable ID migration; backward/forward projection |
| UI | Spotlight on/off; translation on/off; wide desktop; keyboard |
| Leakage | No Stage 5 model or answer in Stage 4 |
| Analysis | 107 immutable raw blocks; every nonblank line rendered semantically; no visible internal reference heading |
| Console/performance | No matching/render/state errors; rapid navigation remains responsive |

### 19.2 Manual journey

Manual QA MUST cover:

1. fresh entry after Stage 3;
2. all 169 steps forward;
3. all 169 steps backward;
4. every document transition;
5. every source target;
6. every Task A/B/C bank entry;
7. Types 4, 5, and 6;
8. all classification revisions;
9. all detours and returns;
10. evidence-bank revisit and return;
11. reload at Steps 1, 84, and 169 plus after a revision and bank addition;
12. spotlight and non-spotlight;
13. translation preference;
14. keyboard operation;
15. Stages 1–3 regression;
16. Stage 5 non-leakage.

### 19.3 Screenshot set

The release evidence SHOULD include wide-desktop screenshots of:

- first Stage 4 step;
- representative Task A, B, and C evidence;
- multi-task evidence;
- instruction/update clue;
- rejected information;
- classification revision;
- source detour;
- exact return;
- evidence-bank revisit;
- final audit;
- spotlight on;
- spotlight off.

## 20. Release gate

Release is blocked if any of the following is true:

- source counts, step counts, or route counts differ without an approved change;
- an exact target is missing or ambiguous;
- an opened source is split;
- the blog is introduced as Task A before close reading;
- a detour reveals an unread source;
- a Stage 2 stamp is hidden;
- a future revision survives backward navigation;
- an authored-analysis line is omitted or displayed as raw Markdown;
- a model answer leaks from Stage 5;
- a test passes only because it encodes the same incorrect assumption as the runtime;
- docs, data, tests, screenshots, and served cache version disagree.

The required release chain is:

`requirement → data/controller owner → explicit test → manual evidence → mapping/report update → version/hash record`

### 20.1 Known boundaries and limitations

- The primary accepted composition is wide desktop; mobile is not a primary screenshot or pedagogical target.
- The local permanent link depends on the synchronized source tree and persistent server on port 8766.
- Exact phrase normalization handles known punctuation/spacing variants but does not authorize fuzzy first-match behaviour.
- Authored-analysis fidelity is locked to the recorded source hash; a changed source file requires regeneration and editorial review.
- Stage 4 ends at evidence audit. It deliberately does not prove the quality of Stage 5 model writing.

### 20.2 Recovery and rollback

If a release fails:

1. stop presenting the new cache version as current;
2. preserve the saved-state payload before migration experiments;
3. identify the last known data/sequence/cache triple;
4. restore the last verified source tree without deleting user progress;
5. map unknown current IDs to stable known IDs or hold them for explicit migration;
6. rerun target, order, cumulative-stage, reverse, reload, and leakage tests;
7. restart the permanent server only after the served file hashes match the reviewed tree;
8. record the incident and new regression test in the failure registry/change history.

## 21. Expected and best-imagined result

At the best achievable quality level, a learner opening Stage 4 sees all earlier work still present and immediately understands why the current source is open. The dock states the source route, exact phrase, evidence type, task relationship, full unabridged analysis, and next decision without overwhelming the source itself. The reader can inspect the whole document, follow the active phrase, turn spotlight off, jump freely, revisit evidence, and return without losing position.

The sequence feels inevitable rather than arbitrary:

- Task A begins from the named newsletter, finishes it, and reviews matching listening notes.
- Task B does the same with Isobel Tait.
- Task C begins with Lionel Chan’s statistics, reviews matching listening notes, then audits the remaining provisional-C documents completely.
- Cross-task surprises are discovered when their lines appear.
- Every distractor is read and consciously rejected.
- Every usable bank entry has a traceable origin.
- Reverse navigation visibly reconstructs the learner’s earlier knowledge state.
- Reload behaves like a safe continuation, not a new session.
- The final step reports a completed evidence audit and stops cleanly before writing.

The product therefore teaches a transferable method: **follow the instruction route, read complete sources, judge one unit at a time, preserve uncertainty, revise only when evidence arrives, and maintain a traceable evidence bank.**

## 22. Failure registry F-01–F-22

The failure registry is normative. It prevents recurrence and must remain attached to the requirement set, not hidden as embarrassing history.

| ID | Failure | Root cause | Product impact | Permanent correction / prevention |
|---|---|---|---|---|
| F-01 | Grouped sentence units by final task relevance | Confused sentence classification with document route | Entered a document, read a relevant paragraph, jumped away | Route by known document state; enforce complete-source runs |
| F-02 | Treated “every line once” as sufficient | Measured coverage without continuity | Complete ledger but unusable teaching path | Separate coverage and continuity gates |
| F-03 | Used blog’s final A/B/C relationship as prior knowledge | Hindsight leakage | Blog placed after p.7 as Task A | Enter blog only as Stage 2 provisional C at Step 64 |
| F-04 | Displayed Stage 2 C and Stage 4 A simultaneously without explanation | Mixed knowledge states | Contradictory interface | Distinguish provisional, pass, sentence, and revised labels |
| F-05 | Hid the contradictory Stage 2 stamp | Treated symptom cosmetically | Destroyed history and violated cumulative stages | Preserve all 14 Stage 2 stamps; never hide history |
| F-06 | Applied Boss Letter route to A but not B/C | Inconsistent instruction analysis | Wrong Task B/C starting sources | Parallel starting routes: p.7, p.6, Lionel statistics |
| F-07 | Detoured from friends statistic into unread blog youth-club line | Compared evidence before source entry | Future evidence exposed; source split | Reverse direction: trigger at blog youth-club line, revisit already-read statistic, return |
| F-08 | Reordered without documenting governing principle | Fixed arrangement symptom, not model | Change looked arbitrary and regressed | Record known/provisional/discovered/final state model |
| F-09 | Misread “all labelled Task A” as all sources eventually containing A | Replaced current labels with final labels | Blog incorrectly joined A pass | Interpret labels at the learner’s current stage |
| F-10 | Reintroduced the same hindsight route after temporary correction | No consolidated invariant/test | Repeat of F-03 | Lock boundary/order assertions and title-state tests |
| F-11 | Claimed success because automated tests passed | Tests mirrored wrong expectation | False confidence and repeated user correction | Validate requirements independently; manual causal review |
| F-12 | Encoded blog-in-A assumption in browser test | Test oracle was defective | Green build defended wrong product | Tests now require provisional-C blog title and no early A badge |
| F-13 | Regenerated reports with wrong p.7→p.5→p.6 rationale | Documentation trusted defective runtime | Defect appeared intentional | Golden Manual outranks generated docs; regenerate only after requirement audit |
| F-14 | Changed ports/cache versions while logic was unsettled | Release signalling before stable logic | User could not separate stale from wrong | One permanent 8766 entrypoint; explicit cache version; old URLs historical only |
| F-15 | Prioritized stamp colours over causal route | Visual polish before pedagogy | Correct-looking wrong sequence | Resolve knowledge/route model before styling |
| F-16 | Required user to restate source continuity, task order, provisional state, and contradictions | Failed to consolidate feedback | Repeated frustration and wasted review | Maintain this single requirements register and change-control gate |
| F-17 | Forced blog into Task A close-out because it might later add A/B | Possible future relationship treated as route authority | Violated “clearly labelled A first” | A pass is p.7 + Communication barriers only |
| F-18 | Omitted task-labelled Podcast note fields from order | Treated Stage 3 as passive background | Missing task boundary review | Steps 30, 46, 63 are mandatory cumulative reviews |
| F-19 | Added CSS hiding Stage 2 stamps during Stage 4 | Misunderstood later stage as replacement | All Stage 2 labels disappeared | Explicit cumulative display rule and 14-stamp regression |
| F-23 | Hid Data File pages in Stage 5 and rendered only the QAB/model area | Treated writing as a disconnected subpage | Learners lost the continuous source-to-writing scroll and earlier evidence context | Keep all 15 native pages visible; Data File p.9 must precede writing p.10 in the same reader |
| F-20 | Left 165-step docs after adding three Podcast reviews | Artifacts not versioned together | Runtime/docs disagreement | Canonical count 168 everywhere; validator checks it |
| F-21 | Kept analysis references but showed shortened replacements | Mistook pointer preservation for content preservation | User’s analysis omitted | Render 107 full immutable blocks as semantic designed HTML; line-level fidelity test |
| F-22 | Merged p8-15 lawyer identity and p8-16 pro-bono service into one full-paragraph step | Treated two authored fact lines as one evidence sentence | p8-15 had no independent step; the return view selected the whole paragraph and showed only route text | Preserve the old pro-bono evidence ID, add stable `2012-data-p8-news-lawyers-identity`, map p8-15 and p8-16 separately, and assert neither target selects the whole paragraph |

### 22.1 Incident-response rule

For any future regression:

1. record the observable symptom;
2. identify which invariant failed;
3. identify the faulty knowledge-state or source-route assumption;
4. correct the paper-specific data/controller at the proper owner;
5. add a requirement-level regression test;
6. update mapping/manual/version evidence;
7. verify permanent served URL and cache version;
8. report the correction without claiming broader success than the evidence proves.

## 23. Complete stable-step register

This register fixes the exact displayed position and stable identity. The complete phrase, selector, task/type, evidence action, route action, and implementation line are maintained in `2012_B2_PART4_SOURCE_MAPPING.md`; the stable identities and positions below are normative in this manual.

| Step | Stable step ID |
|---:|---|
| 1 | `2012-data-p7-newsletter-source-title` |
| 2 | `2012-data-p7-newsletter-imagine-country` |
| 3 | `2012-data-p7-newsletter-wondered-feel` |
| 4 | `2012-data-p7-newsletter-three-arrivals` |
| 5 | `2012-data-p7-newsletter-welcome` |
| 6 | `2012-data-p7-newsletter-how-long-doing` |
| 7 | `2012-data-p7-newsletter-students-three-months` |
| 8 | `2012-data-p7-newsletter-oman-family-business` |
| 9 | `2012-data-p7-newsletter-two-months` |
| 10 | `2012-data-p7-newsletter-enjoying-question` |
| 11 | `2012-data-p7-newsletter-great-different-sweden` |
| 12 | `2012-data-p7-newsletter-communication-topic` |
| 13 | `2012-data-p7-newsletter-barriers-question` |
| 14 | `2012-data-p7-newsletter-fast-pace-hurry` |
| 15 | `2012-data-p7-newsletter-time-barrier` |
| 16 | `2012-data-p7-newsletter-shop-assistant-no-time` |
| 17 | `2012-data-p7-newsletter-frustrating` |
| 18 | `2012-data-p7-newsletter-business-loses-custom` |
| 19 | `2012-data-p7-newsletter-exactly` |
| 20 | `2012-data-p7-newsletter-noise-barrier` |
| 21 | `2012-data-p7-newsletter-busy-road-call` |
| 22 | `2012-data-p7-newsletter-interview-call-missed` |
| 23 | `2012-data-p7-newsletter-living-difficulty-question` |
| 24 | `2012-data-p7-newsletter-could-not-find-doctor` |
| 25 | `2012-data-p7-newsletter-four-free-clinics` |
| 26 | `2012-data-p7-newsletter-home-food-website` |
| 27 | `2012-data-p7-newsletter-home-food-great` |
| 28 | `2012-data-p7-newsletter-local-food-not-problem` |
| 29 | `2012-data-p7-newsletter-closing-thanks` |
| 30 | `2012-review-podcast-communication-barriers` |
| 31 | `2012-data-p6-research-source-title` |
| 32 | `2012-data-p6-research-figure1-folded-arms` |
| 33 | `2012-data-p6-research-positive-negative-effects` |
| 34 | `2012-data-p6-research-most-important-claim` |
| 35 | `2012-data-p6-research-standing-perception` |
| 36 | `2012-data-p6-research-standing-interview-failure` |
| 37 | `2012-data-p6-research-survey-thousand-drawing` |
| 38 | `2012-data-p6-research-asked-message` |
| 39 | `2012-data-p6-research-route-figure2` |
| 40 | `2012-data-p6-research-neutral-position-advice` |
| 41 | `2012-data-p6-research-figure2-caption` |
| 42 | `2012-data-p6-research-listening-agreeing-43` |
| 43 | `2012-data-p6-research-rejecting-disagreeing-40` |
| 44 | `2012-data-p6-research-not-sure-17` |
| 45 | `2012-data-p6-research-chart-layout` |
| 46 | `2012-review-podcast-body-language` |
| 47 | `2012-data-p8-statistics-source-title` |
| 48 | `2012-data-p8-statistics-majority-rule` |
| 49 | `2012-data-p8-statistics-after-one-week` |
| 50 | `2012-data-p8-statistics-agree-column` |
| 51 | `2012-data-p8-statistics-disagree-column` |
| 52 | `2012-data-p8-statistics-housing-12-88` |
| 53 | `2012-data-p8-statistics-local-food-75-25` |
| 54 | `2012-data-p8-statistics-sightseeing-95-5` |
| 55 | `2012-data-p8-statistics-school-17-83` |
| 56 | `2012-data-p8-statistics-medical-10-90` |
| 57 | `2012-route-p8-medical-to-p7-clinics` |
| 58 | `2012-return-p7-clinics-to-p8-medical` |
| 59 | `2012-data-p8-statistics-mtr-84-16` |
| 60 | `2012-data-p8-statistics-legal-18-82` |
| 61 | `2012-data-p8-statistics-friends-13-87` |
| 62 | `2012-data-p8-statistics-home-food-86-14` |
| 63 | `2012-review-podcast-practical-difficulties` |
| 64 | `2012-data-p5-blog-source-title` |
| 65 | `2012-data-p5-blog-browser-address` |
| 66 | `2012-data-p5-blog-site-name` |
| 67 | `2012-data-p5-blog-archives-label` |
| 68 | `2012-data-p5-blog-archive-january` |
| 69 | `2012-data-p5-blog-archive-december` |
| 70 | `2012-data-p5-blog-archive-november` |
| 71 | `2012-data-p5-blog-recent-posts-heading` |
| 72 | `2012-data-p5-blog-school-heading` |
| 73 | `2012-data-p5-blog-one-month-first-day` |
| 74 | `2012-data-p5-blog-scared` |
| 75 | `2012-data-p5-blog-mum-not-worry` |
| 76 | `2012-data-p5-blog-easy-for-her` |
| 77 | `2012-data-p5-blog-week1-heading` |
| 78 | `2012-data-p5-blog-week1-date` |
| 79 | `2012-data-p5-blog-secretary-question` |
| 80 | `2012-data-p5-blog-interrupted-assumption` |
| 81 | `2012-data-p5-blog-felt-unimportant` |
| 82 | `2012-data-p5-blog-this-is-how-i-felt` |
| 83 | `2012-data-p5-blog-barrier-illustration` |
| 84 | `2012-data-p5-blog-week2-heading` |
| 85 | `2012-data-p5-blog-week2-date` |
| 86 | `2012-data-p5-blog-good-news` |
| 87 | `2012-data-p5-blog-ka-man-carmen` |
| 88 | `2012-data-p5-blog-nepal-difference` |
| 89 | `2012-data-p5-blog-presentation-assigned` |
| 90 | `2012-data-p5-blog-photos-music` |
| 91 | `2012-data-p5-blog-practice-standing-tips` |
| 92 | `2012-data-p5-blog-hands-on-hips` |
| 93 | `2012-data-p5-blog-relax-arms` |
| 94 | `2012-data-p5-blog-need-practise` |
| 95 | `2012-data-p5-blog-week3-heading` |
| 96 | `2012-data-p5-blog-week3-date` |
| 97 | `2012-data-p5-blog-success` |
| 98 | `2012-data-p5-blog-did-presentation` |
| 99 | `2012-data-p5-blog-questions-music-movies` |
| 100 | `2012-data-p5-blog-youth-club` |
| 101 | `2012-route-p8-friends-to-p5-youth-club` |
| 102 | `2012-return-p5-youth-club-to-p8-friends` |
| 103 | `2012-data-p5-blog-friday-parent-permission` |
| 104 | `2012-data-p5-blog-make-friends` |
| 105 | `2012-data-p5-blog-carmen-permission` |
| 106 | `2012-data-p5-blog-hope-go` |
| 107 | `2012-data-p5-blog-copyright-footer` |
| 108 | `2012-data-p8-news-date-title` |
| 109 | `2012-data-p8-news-lawyers-step-up-headline` |
| 110 | `2012-data-p8-news-lawyers-identity` |
| 111 | `2012-data-p8-news-lawyers-pro-bono` |
| 112 | `2012-route-p8-pro-bono-to-legal-stat` |
| 113 | `2012-return-p8-legal-stat-to-pro-bono` |
| 114 | `2012-data-p8-news-extra-help` |
| 115 | `2012-data-p8-news-immigration-legal-difficulties` |
| 116 | `2012-data-p8-news-cannot-afford-advice` |
| 117 | `2012-data-p8-news-build-network` |
| 118 | `2012-data-p8-news-talking-businesses` |
| 119 | `2012-data-p8-news-some-success` |
| 120 | `2012-data-p8-news-estate-agent-helping` |
| 121 | `2012-data-p8-news-commission-free-housing` |
| 122 | `2012-route-p8-housing-service-to-stat` |
| 123 | `2012-return-p8-housing-stat-to-service` |
| 124 | `2012-data-p8-news-helped-twenty-families` |
| 125 | `2012-data-p8-news-government-help` |
| 126 | `2012-data-p8-news-new-mtr-map` |
| 127 | `2012-data-p8-news-shop-till-drop` |
| 128 | `2012-data-p9-web-source-title` |
| 129 | `2012-data-p9-web-browser-address` |
| 130 | `2012-data-p9-web-masthead-name` |
| 131 | `2012-data-p9-web-services-subtitle` |
| 132 | `2012-data-p9-web-top-navigation` |
| 133 | `2012-data-p9-web-newcomers-heading` |
| 134 | `2012-data-p9-web-family-banner` |
| 135 | `2012-data-p9-web-sidebar-commons` |
| 136 | `2012-data-p9-web-life-events-heading` |
| 137 | `2012-data-p9-web-life-finding-job` |
| 138 | `2012-data-p9-web-life-raising-family` |
| 139 | `2012-data-p9-web-life-having-baby` |
| 140 | `2012-data-p9-web-life-retirement` |
| 141 | `2012-data-p9-web-life-address` |
| 142 | `2012-data-p9-web-a-to-z-index` |
| 143 | `2012-data-p9-web-faq` |
| 144 | `2012-data-p9-web-comments-matter` |
| 145 | `2012-data-p9-web-services-heading` |
| 146 | `2012-data-p9-web-help-promise` |
| 147 | `2012-data-p9-web-offer-services-route` |
| 148 | `2012-data-p9-web-for-newcomers-heading` |
| 149 | `2012-data-p9-web-written-translation` |
| 150 | `2012-data-p9-web-interpreter-service` |
| 151 | `2012-data-p9-web-form-filling` |
| 152 | `2012-route-p9-form-filling-to-school-stat` |
| 153 | `2012-return-p8-school-stat-to-form-filling` |
| 154 | `2012-data-p9-web-child-care` |
| 155 | `2012-data-p9-web-sports-teams` |
| 156 | `2012-route-p9-sports-teams-to-friends-stat` |
| 157 | `2012-return-p8-friends-stat-to-sports-teams` |
| 158 | `2012-data-p9-web-contact-numbers` |
| 159 | `2012-data-p9-web-sightseeing-guides` |
| 160 | `2012-data-p9-web-moved-office` |
| 161 | `2012-data-p9-web-click-map` |
| 162 | `2012-data-p9-web-other-useful-sites` |
| 163 | `2012-data-p9-web-hk-immigration-link` |
| 164 | `2012-data-p9-web-welcome-link` |
| 165 | `2012-data-p9-web-tax-link` |
| 166 | `2012-data-p9-web-credentials-link` |
| 167 | `2012-data-p9-web-last-page-marker` |
| 168 | `2012-data-p9-web-source-acknowledgement` |
| 169 | `2012-data-stage4-evidence-audit-complete` |

## 24. Implementation workflow for this paper

### Phase 1 — Freeze authority

1. Record the examination year, paper, part, stage, and source package.
2. Record the user-approved route and exclusions.
3. Separate source material from instructions.
4. Freeze current data, sequence, cache, and storage versions.
5. Record hashes for authored analysis and generated mapping.

### Phase 2 — Inventory sources before steps

For every source, record stable source ID, printed page, PDF leaf, reader section, title, type, writer/speaker, audience, date/time, source order, provisional tasks, revised tasks, explicit references, chronology, corrections, and exact DOM section.

Do not design the teaching sequence until the inventory can distinguish separate documents that share a page and can identify all indirect references.

### Phase 3 — Build the atomic ledger

1. Segment every source into headings, metadata, atomic sentences/clauses, visuals, rows, interface labels, footers, and distractors.
2. Give each unit a descriptive stable ID.
3. Store the exact phrase and normalized phrase.
4. Scope it to a stable source section and selector.
5. Assign evidence type and sentence-level task only after truthful analysis.
6. Record analysis reference and translation target.
7. Decide bank action, paraphrase, revision trigger, and route relationship.
8. Prove set equality between source inventory and atomic ledger.

### Phase 4 — Derive the route from current knowledge

1. Read the Boss Letter routes.
2. Read Stage 2 provisional labels as historical state.
3. Identify completed Stage 3 task-labelled notes.
4. Build task boundaries without using future close-reading discoveries.
5. Keep each opened source continuous.
6. Add only backward-to-known detours.
7. Append the final audit.
8. Freeze the stable sequence and migration version.

### Phase 5 — Attach full analysis and evidence

1. Parse authored blocks without shortening.
2. Preserve every source line and semantic field.
3. Label supplementary editorial splits.
4. Add evidence-bank records only for useful units.
5. Define classification revisions at their evidence trigger.
6. Validate attribution, qualifier, chronology, and paraphrase requirements.

### Phase 6 — Implement controller projection

1. Resolve exact targets once.
2. Build stable-ID maps.
3. Assemble source steps, route/return pairs, Podcast reviews, and final audit.
4. Implement forward/backward visible-state projection.
5. Keep visited/completed history separate from visible reached state.
6. Persist only stable serializable state.
7. Implement evidence revisit and exact return.
8. Maintain free navigation.

### Phase 7 — Apply the product design system

1. Establish desktop grid.
2. Apply task/type tokens.
3. Render semantic analysis cards.
4. Preserve source genre appearance.
5. Add evidence bank and stamps with non-colour labels.
6. Add spotlight without changing state.
7. Verify focus, keyboard, reduced motion, contrast, and translation language attributes.

### Phase 8 — Validate causality, not appearance alone

1. Run static data/mapping validation.
2. Run all 169 steps forward and reverse.
3. Validate source continuity and exact targets.
4. Validate historical versus revised classifications.
5. Validate detour preconditions and exact returns.
6. Validate evidence-bank origin and duplication.
7. Reload at semantic boundaries.
8. Regression-test Stages 1–3 and Stage 5 non-leakage.
9. Capture required screenshots.
10. Confirm the permanent served link and cache version.

## 25. Generalized master principles for other Paper 3 textbooks

This section deliberately removes 2012-specific names while retaining the method.

### G-01 — Model the learner’s knowledge, not the editor’s omniscience

A teaching sequence must be derivable from what the learner has legitimately reached. Final classifications are outcomes, not navigation inputs. Maintain explicit states for confirmed route, provisional label, discovered evidence, and final revision.

### G-02 — Separate document routing from sentence classification

A document has an entry reason and historical classification. A sentence has semantic relevance. One must not silently replace the other. This distinction is essential in any evidence-heavy textbook, case study, legal bundle, scientific dossier, or source-based writing course.

### G-03 — Complete the opened source

Source continuity is a cognitive contract. Once a learner enters a document, the system should complete that document before opening another unread one, except for a clearly signposted detour to already-known material followed by exact return.

### G-04 — One source unit, one teachable decision

Atomic segmentation makes exact highlighting, progressive reveal, reverse projection, evidence attribution, and testing possible. The unit should be the smallest meaningful item that supports one classification or teaching decision—not an arbitrary visual line and not an entire paragraph by default.

### G-05 — Preserve history; append revision

Never erase a provisional judgement simply because later reading corrected it. Store the original, trigger, revised relationship, explanation, and visible timing separately. This teaches revision as evidence-based reasoning.

### G-06 — Detours must be epistemically legal

A detour may compare against already-read evidence. It must not expose a future answer. Every detour needs a stable origin, stable destination, reason, preserved position, explicit return, and duplicate prevention.

### G-07 — Evidence banks are curated, not exhaustive

Highlighting and banking serve different purposes. A learner may need to read a heading, qualifier, distraction, or tone clue without saving it as final content. Bank only material useful for planning or writing and retain its provenance.

### G-08 — Progressive reveal must be reversible

Forward and backward navigation should reconstruct the learner’s knowledge state. If future annotations remain visible when moving backward, the system ceases to teach discovery and becomes an answer overlay.

### G-09 — Stable IDs are curriculum infrastructure

IDs should describe paper, source, phrase, and purpose. Indices are presentation. Persistence, migration, mapping, evidence origins, routes, screenshots, and tests should all refer to stable IDs.

### G-10 — Full editorial fidelity and visual design are compatible

Preserving source analysis does not mean dumping raw Markdown or plain HTML text. Keep every authored line, parse its semantic roles, and render it as an accessible designed component. Do not shorten content merely to fit a weak layout; improve the layout.

### G-11 — Tests must challenge the pedagogical assumption

A test that repeats the implementation’s wrong expected order proves nothing. Derive test oracles from independent requirements: explicit instruction routes, source order, knowledge-state timing, and atomic ledger counts.

### G-12 — Product continuity crosses stages

Later stages should preserve the learner’s earlier marks, categories, notes, preferences, bookmarks, and history. A multi-stage course is cumulative reasoning, not a sequence of disconnected pages.

### G-13 — Design tokens must carry redundant meaning

Use consistent task colours and evidence-type styles, but pair them with readable text, icons/shapes where helpful, and accessible labels. Colour alone is insufficient for pedagogy or accessibility.

### G-14 — Version every changing contract

Version the data schema, sequence, saved-state migration, served cache, authored source hash, and generated documentation. A permanent URL needs explicit cache invalidation and a single authoritative source tree.

### G-15 — Release evidence must form a traceable chain

Every MUST requirement should identify its data/controller owner, test, manual journey, screenshot or diagnostic, version, and known limitation. “It works” is not an auditable result.

## 26. Reusable templates

### 26.1 Source inventory template

```yaml
id: YEAR-src-page-short-name
printedPage: 0
pdfLeaf: 0
readerSection: "#stable-section"
title: ""
documentType: ""
writerOrSpeaker: ""
audience: ""
dateTime: ""
printedOrder: 0
provisionalTasks: []
revisedTasks: []
bossNamed: false
references: []
chronologyNotes: ""
obsoleteOrCorrected: false
sourceLanguageTarget: ""
translationTarget: ""
```

### 26.2 Evidence-unit template

```yaml
id: YEAR-data-source-phrase-purpose
sourceId: YEAR-src-page-short-name
printedPage: 0
readerPage: 0
section: "#stable-section"
selector: "#scoped-target"
target: phrase
exactPhrase: ""
normalizedPhrase: ""
task: null
type: 5
title: ""
explanation: ""
help: ""
evidence: null
addToBank: false
bankTask: null
evidenceId: null
paraphrase: false
sourceStamp: null
classificationRevision: null
analysisRef: null
routeTo: null
returnTo: null
prerequisite: null
order: 0
```

### 26.3 Classification-revision template

```yaml
sourceId: YEAR-src-page-short-name
originalProvisional: [C]
triggerStepId: YEAR-data-source-discovery
revisedTasks: [A, C]
reason: "Exact newly reached evidence and why it changes the document relationship."
documentLevel: true
preserveOriginal: true
reverseBeforeTrigger: true
```

### 26.4 Route/return template

```yaml
routeId: YEAR-route-origin-to-destination
returnId: YEAR-return-destination-to-origin
afterId: YEAR-data-origin-trigger
originId: YEAR-data-origin-trigger
destinationId: YEAR-data-known-comparison
destinationAlreadyReached: true
reason: ""
preserveScroll: true
preventDuplicateEvidence: true
```

### 26.5 Teaching-note template

```text
標題：一句說明本步判斷
原文：精確 source phrase
翻譯：保留限定、歸屬、語氣
類型：Task / evidence type / document or sentence level
判斷：可取材／只作背景／需改寫／不取材／路線提示
分析：字面意思 → 能證明 → 不能證明 → 任務關係 → 下一動作
更多協助：指出最可能的誤讀及避免方法
```

### 26.6 Requirement traceability template

| Requirement | Owner artifact | Stable data/step IDs | Automated test | Manual journey | Screenshot/diagnostic | Version/hash | Status |
|---|---|---|---|---|---|---|---|
| `R-XX` |  |  |  |  |  |  |  |

## 27. Audit checklist

### Content and order

- [ ] Boss Letter starting routes independently verified.
- [ ] Provisional labels recorded before close reading.
- [ ] Every source inventoried.
- [ ] Every atomic unit represented exactly once.
- [ ] Every opened source continuous.
- [ ] Cross-task evidence revealed only at its line.
- [ ] Podcast reviews placed at correct task boundaries.
- [ ] Final audit stops before writing.

### Evidence and analysis

- [ ] Each unit has task/type/decision.
- [ ] Qualifiers and attribution preserved.
- [ ] Bank entries are useful and traceable.
- [ ] Distractors are explicitly taught and rejected.
- [ ] Authored analysis is complete, immutable, and semantically rendered.
- [ ] Supplementary analysis is labelled editorial.

### Interaction and state

- [ ] Previous/Next/dropdown are freely usable.
- [ ] Backward navigation removes future state.
- [ ] Reload restores by stable ID.
- [ ] Detours and exact returns survive normal use.
- [ ] Evidence duplicates are prevented.
- [ ] Spotlight preference does not alter instructional state.
- [ ] Earlier stages remain visible and intact.

### Visual/accessibility

- [ ] Wide desktop composition matches product family.
- [ ] Task colours are correct and not the sole cue.
- [ ] Semantic cards contain no raw Markdown/internal references.
- [ ] Keyboard and focus order verified.
- [ ] Contrast and spotlight readability verified.
- [ ] Translation language and glyph rendering verified.
- [ ] Reduced motion respected.

### QA and release

- [ ] Static counts and IDs pass.
- [ ] Exact-target audit is zero.
- [ ] Full forward and reverse journeys pass.
- [ ] First/middle/final reload passes.
- [ ] Cumulative Stage 1–3 regression passes.
- [ ] Stage 5 leakage check passes.
- [ ] Screenshots captured.
- [ ] Mapping/reports/manual agree.
- [ ] Permanent 8766 URL serves current v16 assets.

## 28. Controlled vocabulary

| Term | Definition |
|---|---|
| **Atomic source unit** | Smallest independently teachable source item represented by one stable step. |
| **Boss Letter route** | Explicit instruction-document reference naming a task’s starting source. |
| **Provisional classification** | Pre-reading Stage 2 document label based on title/type/current knowledge. |
| **Sentence classification** | Task/evidence relationship of the active source unit. |
| **Revised classification** | Document relationship discovered after close reading; stored separately from the provisional label. |
| **Reading pass** | Continuous complete-source run entered for a stated current-knowledge reason. |
| **Reached evidence** | Evidence whose trigger step has legitimately been reached. |
| **Visible projection** | Annotations, revisions, and bank entries appropriate to the selected/reached boundary. |
| **Detour** | Explicit temporary visit from an origin to already-read comparison evidence. |
| **Exact return** | Restoration to the detour’s stable origin step and reading position. |
| **Source stamp** | Textual/visual marker of source history or current relationship. |
| **Evidence bank** | Curated task-specific set of useful, traceable evidence entries. |
| **Authored analysis** | User-supplied line-by-line analysis preserved verbatim and semantically rendered. |
| **Editorial split** | Implementation-authored atomic teaching note for a source unit not isolated in the authored analysis. |
| **No-hindsight rule** | Future evidence cannot control an earlier navigation or label. |
| **Stage leakage** | Premature exposure of content or conclusions owned by a later stage. |

## 29. Normative baselines and artifact checks

| Baseline | Required value |
|---|---:|
| Sources | 6 |
| Atomic source units | 153 |
| Podcast reviews | 3 |
| Routes | 6 |
| Returns | 6 |
| Final audits | 1 |
| Total displayed steps | 169 |
| Authored-analysis blocks | 107 |
| Stage 2 stamps visible in Stage 4 | 14 |
| Task A bank entries | 10 |
| Task B bank entries | 10 |
| Task C bank entries | 15 |
| Data version | `2012-b2-part4-v9` |
| Sequence version | `9` |
| Cache/version query | `2012b2p5v20` |
| Exact-target audit errors | 0 |

The machine validator MUST also confirm that all R-01–R-23 and F-01–F-22 identifiers exist, every step ID in the executable sequence appears in §23, all six source IDs appear, the canonical ranges appear, the current permanent URL is present, and no historical 8785/v13 URL is stated as current.

## 30. Final governance statement

This Golden Manual is the source of truth for the 2012 B2 Stage 4 teaching arrangement. Future work may improve implementation quality, accessibility, performance, or editorial clarity, but it MUST preserve the learner-knowledge model and complete-source route unless the owner explicitly approves a revised pedagogical requirement.

Stage 5 is outside this manual’s implementation scope. Completion of Step 169 authorizes review of Stage 4; it does not authorize model-writing work automatically.
