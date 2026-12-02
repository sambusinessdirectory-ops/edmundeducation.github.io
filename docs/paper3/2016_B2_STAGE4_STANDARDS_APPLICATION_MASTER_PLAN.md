# 2016 B2 Stage 4 Standards-Application Master Plan

**Status:** Rebuilt locally as `2016-b2-stage4-v5-continuous-source-runs`; publication remains outside this document and was not requested.  
**Paper:** 2016 HKDSE English Language Paper 3 Part B2  
**Stage:** Stage 4 — Data File / 逐句取證  
**Prepared:** 2 December 2026  
**Controlling question:** Given only what the learner legitimately knows at this point, why is this the correct source, phase, action, and boundary now?

## Implementation result — 2 December 2026

The approved manifest now drives one 241-step A→B→C runtime: 235 unchanged evidence steps, two exact Podcast-reading reviews, two delayed classification revisions, one orientation, and one fail-closed final audit. The product owner's 2 December 2026 ruling prohibits every cross-file visit/return step: a learner completes the Data File currently being read and is never routed as though already knowing where related evidence sits. The evidence payload SHA-256 remains `c0d92d8d5dcf200ed564a3369e3dfbee62ad1c72210023152d1af1b48ea3425b`; no existing step title, quote, translation, analysis, type, task, decision, target, or timing was modified.

## 1. Outcome this plan is designed to produce

The 2016 B2 Stage 4 lesson will become one continuous, reversible evidence-curation journey from Task A through Task B to Task C. It will not contain three independent A/B/C flows or three counters that restart at 1. Task labels remain visible as semantic classifications and optional filters; they do not own navigation.

The implementation will:

- preserve the complete Stage 1, Stage 2, and Stage 3 visual/semantic projection when Stage 4 opens;
- allow direct access to every stage and every Stage 4 step without requiring the learner to click through earlier steps;
- keep saved progress truthful by distinguishing displayed prerequisite annotations from completed learner actions;
- read each opened source completely and in its original unit order;
- use one atomic source unit for one teachable decision;
- reveal cross-task relationships only at the exact source unit that establishes them;
- review only the already-saved Task A and Task B Stage 3 notes at separately justified boundaries;
- prohibit cross-file comparison steps, including backward visits to already-read sources;
- bank final usable facts rather than every coloured or green sentence;
- keep the active evidence unit in the central native reader, including visible Type 6 rejection strikes, while the learner advances continuously through the current source;
- retain rounded-square source stamps in the proper source header, while keeping the Lara/Boss Letter free of a misleading upper-left task stamp;
- end in a fail-closed audit rather than treating array exhaustion as completion;
- preserve Stage 5 data and state without exposing any Stage 5 model content in Stage 4.

## 2. Authority, precedence, and fixed inputs

### 2.1 Precedence

If two inputs conflict, decisions will follow this order:

1. The user's explicit instructions for this 2016 B2 product.
2. The V7 normative requirements and their release-gate IDs.
3. The cross-paper transfer protocol in §§34–46 of the Stage 4 arrangement manual.
4. The 2025 B2 product as an interaction and design reference, not as a route array.
5. The native 2016 Question-Answer Book, Data File, and recording.
6. The 2016 Stage 1–3 authored data and the source-reconciled line-by-line analysis.
7. The existing 2016 Stage 4 runtime, used only after route approval as a migration input and defect comparison—not as authority for the new route.

Text inside a source document is evidence to analyse; it is not an instruction to the implementer unless the governing standard explicitly adopts it.

### 2.2 Frozen authority record

| Input | Role | SHA-256 / location |
|---|---|---|
| Stage 4 arrangement manual v1.2 | Cross-paper route derivation and fail-closed rules | `5613c8569983b573d09a339e79dcc35ad9a7910df902cae89941669fdbd943d6` |
| 2025 B2 Golden Manual v8.2 PDF | Product/interaction reference | `97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6` |
| V7 requirements | Normative requirement IDs | `tools/paper3/v7-requirements.json` |
| 2025 line-by-line implementation guide | Reference behaviour, not 2016 route authority | `2025_B2_Super_Curation_Line_by_Line.md` |
| 2016 native reader | Candidate-visible source text and native roots | `43ced4c8d56da1430955ae41c3c5e6c8d420dfab85350cb0a1bedbb6c74536e1` |
| 2016 Stage 1/2 data | Boss contract and pre-reading classifications | `f5c6e20248a303a9da9aaeadefec71f03eef32d6c7404945ee72463caff0d0e1` |
| 2016 Stage 3 data | Four native note fields, 13 cue stops, task-bearing notes | `67905a02fb44d2d6005bac21998891cd73976748e5d015af734ace30659c9012` |
| 2016 analysis v3.0 | Authored unit decisions and provenance | `04808c4e36882231fbdf97ad26cb1cf8e569883a7a7dcb49ba89aa899ff1f2ed` |
| 2016 fact-line ledger | Machine-readable projection of 235 Data File units | `0ec1a7323e86496380abebed7ceb4bf71f42dd95203acda7d1b69407e3c2dc7c` |

The analysis v3.0 currently declares itself `UNCERTIFIED`: machine/source reconciliation passed, but native-reader review, student-without-marking-scheme review, and owner approval remain outstanding. Therefore this plan may say **proposed** or **candidate**; it must not claim **conforming**, **approved**, or **complete** until the release gates are signed.

### 2.3 Exact manual anchors

The implementation will trace to the arrangement manual at these exact locations:

- four separate routing layers: §§34.1–34.5, lines 1783–1818;
- derivation inputs, procedure, prohibited shortcuts, and count-last rule: §§35.1–35.5, lines 1822–1888;
- seven mandatory pre-implementation artifacts: §§36.1–36.7, lines 1888–1941;
- owner approval before coding and phased workflow: §§37.1–37.6, lines 1943–1999;
- independent oracle and mandatory assertions: §§38.1–38.8, lines 2001–2082;
- stable-ID migration: §§41.1–41.4, lines 2156–2190;
- bank decision protocol: §§42.1–42.5, lines 2192–2236;
- acceptance, adversarial review, and release certificate: §§43–45, lines 2236–2310.

The relevant 2025 implementation-guide anchors are state/re-entry at line 13, historical sequence at line 497, detours at line 583, Boss return routes at line 799, progressive source reveal at line 1041, save migration at line 1153, dock/bank/native-source focus at line 1233, evidence-bank handling at line 2096, source stamps at line 2264, and navigation/persistence at line 2446. The Golden Manual assigns the movable/resizable source-preview window to Stage 5, not Stage 4.

## 3. Scope and non-scope

### 3.1 In scope

- Independent derivation and owner review of the 2016 Stage 4 route.
- Source inventory and 235-unit coverage.
- Stage 1–3 cumulative projection in Stage 4.
- One unified Stage 4 flow.
- Progressive source classifications, Podcast-note reviews, zero-detour enforcement, bank eligibility, native-source targeting, state migration, accessibility, tests, and release evidence.
- Necessary Stage 1–3 regression fixes if Stage 4 integration exposes a shared-shell defect.

### 3.2 Out of scope

- Rewriting the 2016 source text.
- Rewriting, shortening, paraphrasing, merging, splitting, correcting, or otherwise changing the authored content of any existing Stage 1, Stage 2, Stage 3, Stage 4, or Stage 5 step.
- Adding model essays or changing Stage 5 composition content.
- Replaying or re-authoring the Stage 3 audio inside Stage 4.
- Copying the 2012 or 2025 route.
- Treating the current 2016 Stage 4 array or its present step count as correct by definition.
- Publishing, deploying, or changing a permanent URL during planning.

### 3.3 Hard step-content immutability rule

This is a route and projection correction, not a content rewrite.

For every existing step, the following authored fields are immutable and must be reused byte-for-byte where they exist:

- stable step/evidence ID;
- title;
- source-page label;
- quote/excerpt;
- Chinese translation;
- explanation/help/analysis wording;
- evidence type and direct task relationship;
- answer-handling decision;
- exact match parts and native target;
- cue/note text, transcript wording, timing, and destination;
- bank provenance and status already authored for that step, except that the bank projection may exclude an ineligible raw item or synthesize a separately identified derived fact without altering the source step.

Permitted changes are limited to structural concerns: placing the unchanged step in the approved global sequence, attaching separate route-phase/boundary metadata, projecting already-reached annotations, mapping old state to the same stable ID, and adding separately identified review, revision, orientation, or final-audit events. Cross-file visit/return events are forbidden in 2016.

No existing source step may be collapsed into a summary card. No two existing steps may be merged to reduce the count. No content may be “cleaned up” while rearranging it. If an actual content defect is discovered, it must be reported separately and left unchanged unless the user explicitly authorizes that specific content correction.

Before and after implementation, a content-integrity test will hash the canonical payload of every existing step and require exact equality. Sequence indices and separately namespaced structural metadata are excluded from that payload; authored content is not.

## 4. Pre-Stage-4 knowledge snapshot

### 4.1 Task contracts already established in Stage 1

| Task | Product, reader, and purpose | Required content | Formal constraints |
|---|---|---|---|
| A / original Task 8 | Email to Ms Ip Lai Ping about borrowing the Chang Yee Tak Plough | Answer her questions; explain why this plough is wanted; cover safety/damage/transport; ask permission to photograph it for museum posters | Use Data File and notes; around 120 words; professional external email |
| B / original Task 9 | Museum-website introduction to Wang Chung traditional farmhouse and village | How the farmhouse was found; interesting village facts; brief kitchen-cupboard story | Use Data File and notes; around 150 words; public-facing introduction |
| C / original Task 10 | Main section of a report to the Museum Board | Problems; incidents that illustrate them; recommendations | Use Data File; around 200 words; formal paragraphs; no greeting/conclusion invented as required content |

Stage 1 contains 57 stable steps. Its task colours, task numbers, source-route marks, exact phrase annotations, and restrictions must remain present when Stage 2, 3, or 4 is opened directly.

### 4.2 Stage 2 classification snapshot

Stage 2 contains 13 classification decisions. These are the only classifications allowed to control initial Stage 4 entry:

| Source / field | Stage 2 visible state before close reading | Provisional expansion known to the editor, not the learner's initial route |
|---|---|---|
| Staff manual on borrowing | A | A |
| Staff-meeting minutes | C | A + C after exact discovery |
| Ms Ip email | A | A |
| Museum-group WhatsApp | B | B + C after exact discovery |
| Wang Chung resident interview | B | B |
| 1983 news article | B | B |
| Visitor survey | C | C |
| Ms O’Conner email | C | C |
| Note-sheet page title | Uncertain | Page contains A, B, and non-task fields |
| Museum/directions note field `3-1` | Not A/B/C | Listening only |
| Farmhouse/village note field `3-2` | B | B |
| Dr Jones talk note field `3-3` | Not A/B/C | Listening only |
| Plough note field `3-4` | A | A |

Stage 2's original label is historical state. A later revision appends a newly discovered task; it never replaces or rewrites the original decision.

### 4.3 Stage 3 snapshot

Stage 3 has four authentic native note fields, 13 cue stops, 12 written notes, and a complete transcript review. Stage 4 reads only the saved/heard projection; it does not create a second note sheet or move the audio cursor.

| Field | Classification | Saved task-bearing notes available to Stage 4 |
|---|---|---|
| `3-1` Social History Museum and directions | Listening only | Five valid listening notes; never enter A/B/C bank |
| `3-2` Wang Chung Traditional Farmhouse and Village | B | Rebuilt brick by brick in 2015; found at Wang Chung Reservoir; village submerged in 1990; Pineapple Festival ritual |
| `3-3` Dr Jones’ Talk | Listening only | Talk date/time/title; never enter A/B/C bank |
| `3-4` Chang Yee Tak Plough | A | Exhibition purpose; qualified uniqueness/condition of the 18th-century wood-and-iron plough |

Rejected transcript fragments—including the interrupted claim that it was the only wood-and-iron plough—must remain rejected and visibly struck in the Stage 4 native reader.

## 5. 2016 source inventory

The machine ledger has 235 atomic units. Page 9 is one native root but two independently classified logical documents; route continuity will treat them separately while retaining the existing stable evidence IDs.

| Logical source | Page / native root | Units | Entry knowledge | Dependency | Final discovered task set (audit only) |
|---|---|---:|---|---|---|
| Ms Ip email | p.6 / `#page-6 .museum-email` | 22 | Boss-named and Stage 2 A | Defines questions Task A must answer | A |
| Staff manual | p.4 / `#page-4 .museum-manual` | 22 | Stage 2 A | Supplies authoritative cover, transport, cost, storage, insurance rules | A |
| WhatsApp | p.7 / `#page-7 .museum-whatsapp` | 28 | Boss-named and Stage 2 B | Points to interview/news; later changes subject to smoking report | B + C |
| Resident interview | p.8 / `#page-8 .museum-interview` | 53 | Stage 2 B | Linked from WhatsApp; supplies village/cupboard facts and corrections | B |
| 1983 news article | p.9 article portion | 18 | Stage 2 B | Confirms cupboard survival narrative | B |
| Ms O’Conner email | p.10 / `#page-10 .museum-email` | 32 | Boss-named and Stage 2 C | Defines problems, incidents, and requested improvements | C |
| Staff-meeting minutes | p.5 / `#page-5 .museum-minutes` | 44 | Boss-named and Stage 2 C | Adds decisions/recommendations; first section unexpectedly adds A | A + C |
| Visitor survey | p.9 survey portion | 16 | Stage 2 C | Minutes explicitly refer to it; quantifies signage issues | C |

Baseline type totals in the current authored ledger are Type 1: 13, Type 2: 16, Type 3: 13, Type 4: 37, Type 5: 126, and Type 6: 30. These totals are coverage checks, not permission to colour entire paragraphs or bank every Type 1–3 unit automatically.

## 6. Proposed single global route

This route is frozen as the planning candidate before examining the existing Stage 4 route array. It requires owner approval before data implementation.

| Position | Phase | Complete run / event | Entry authority and reason now | Why not earlier / later |
|---:|---|---|---|---|
| 0 | Orientation | Restore Stage 1–3 projection; explain one `1/N` flow | Cumulative-stage contract | Must precede all new evidence; creates no completion credit |
| 1 | A | Complete Ms Ip email | Boss explicitly says to look at her email; it defines the response questions | It is the strongest A starting authority; delaying it would make later policy facts answer questions not yet known |
| 2 | A | Complete staff manual | Stage 2 already classifies the manual A; its title directly matches borrowing/safety/transport | It follows the questions it answers; it must not be split by which clause answers which question |
| 3 | A boundary | Cumulative Podcast reading/review of saved field `3-4` | All currently known A print sources are complete; project the existing Stage 3 field, notes, and relevant transcript marks unchanged | Not immediately after Ms Ip because the Stage 2 A manual would remain unread; not after B because the notes directly complete the current A knowledge set |
| 4 | B | Complete WhatsApp | Boss explicitly says Dr Jones will send it; Stage 2 labels it B | It starts B and gives the dependencies for the next two sources |
| 5 | B | Complete resident interview | WhatsApp identifies Mrs Wang and links her transcript; Stage 2 independently labels it B | It cannot be a forward detour; it is the normal next complete run |
| 6 | B | Complete 1983 news article | WhatsApp and interview establish the cupboard/flood story; Stage 2 labels the article B | It follows the personal account it corroborates and remains separate from the survey on the same page |
| 7 | B boundary | Cumulative Podcast reading/review of saved field `3-2` | Every source currently known as B is complete; project the existing Stage 3 field, notes, and relevant transcript marks unchanged | Not after WhatsApp alone, because the interview and article would remain unread; no C field exists to justify a third Podcast review |
| 8 | C | Complete Ms O’Conner email | Boss names it first and it defines the problems/incidents to be answered | It supplies the complaint frame before decisions and statistics are read |
| 9 | C | Complete staff-meeting minutes | Boss names it; Stage 2 labels it C; it supplies formal decisions and points to the survey | It follows the complaint so recommendations can be evaluated; A discoveries do not retroactively move the document into A |
| 10 | C | Complete visitor survey | Stage 2 labels it C and the final minutes unit explicitly directs the learner to it | It follows the referring source; it is not merged into the earlier B article merely because both share page 9 |
| 11 | Final | Evidence, coverage, state, and leakage audit | All eight uninterrupted logical sources, two approved note reviews, and two revisions are complete | Administrative ending must be last and must fail closed if any invariant fails |

### 6.1 Consequences of the route

- The UI has one global counter such as `Stage 4 · 87/N`, not `Task A · 1/37`, `Task B · 1/40`, and `Task C · 1/…`.
- Task A/B/C buttons may filter the bank or highlight task relationships. They cannot switch to separate navigation arrays.
- Previous/Next crosses A→B and B→C without resetting the index.
- The jump control lists every global step and keeps all steps enabled.
- Direct navigation to a later step projects annotations from valid completed IDs plus the selected boundary; it does not mark all earlier steps completed.
- The canonical step count is calculated only after the route registers are approved: 235 source units + 1 orientation + 2 reviews + 2 revisions + 1 final audit = 241. No visit/return steps are added.

## 7. Four-layer representation for every step

Every runtime step and audit row will store these fields separately:

1. `entryAuthority`: why this document can be opened now.
2. `readingPhase`: A, B, C, or final; fixed for the complete source run.
3. `unitType` and `unitTask`: the atomic source unit's Type 1–6 role and direct task relationship.
4. `boundaryEvent`: none, Podcast review, revision, orientation, or final audit. `routeVisit` and `routeReturn` are prohibited kinds.

The visible copy will say, for example, `Task C reading line · this unit supports Task A`. It will not use one ambiguous `Task A` label to imply both the current route and the sentence's meaning. Types 4–6 receive no invented direct task merely because they sit between task sentences.

## 8. Podcast boundary register

| Review ID | Field | Exact preceding set | Exact following set | Projection and rationale | Approval status |
|---|---|---|---|---|---|
| `2016-p4-review-a-plough` | `3-4` | Ms Ip email + complete staff manual | WhatsApp / B line | Read/review the existing field and its two saved/heard A notes. The projected note steps are `p3-cue-plough-exhibition` and `p3-cue-plough-qualified-uniqueness`; their title, quote, translation, explanation, cue identity, timing, and transcript evidence remain unchanged. Do not replay audio, seek, add notes, or imply that no later source may add A evidence. Boundary means “current A reading line reviewed,” not “A can never change.” | Proposed |
| `2016-p4-review-b-farmhouse` | `3-2` | WhatsApp + resident interview + 1983 article | Ms O’Conner / C line | Read/review the existing field and its four saved/heard B notes. The projected note steps are `p3-cue-farmhouse-rebuilt`, `p3-cue-farmhouse-reservoir`, `p3-cue-village-submerged`, and `p3-cue-pineapple-festival`; all authored fields remain unchanged. Listening-only fields remain visible as prior Stage 3 annotations but are not reviewed as task evidence. | Proposed |

There is no C Podcast review because Stage 3 contains no C task-bearing note field. There is no review immediately after only the Boss-named source.

These are genuine Stage 4 steps involving relevant Podcast reading, not merely decorative labels. Each review opens the authentic native note field and relevant already-heard transcript material in the source window. The Stage 4 wrapper adds only boundary/route metadata; it does not manufacture replacement wording. Backward navigation removes the later review projection but never edits the underlying Stage 3 notes or transcript decisions.

## 9. Progressive revision register

| Source | Original Stage 2 tasks | Exact first trigger | Added task | Cumulative result | Rewind result |
|---|---|---|---|---|---|
| WhatsApp | B | `p4-whatsapp-i-was-thinking-about-the-report-about-the-smoking-problems-03027b2` | C | B + C | Before this unit, show B only; remove the C stamp and C-filter membership |
| Staff minutes | C | `p4-minutes-according-to-policy-a-glass-cover-must-be-placed-over-a9a1303` | A | A + C | Before this unit, show C only; remove the A stamp and A-filter membership |

The WhatsApp revision triggers at the explicit switch to the smoking report, not at the earlier B material and not only at the later approval. The minutes revision triggers at the first direct A answer fact (the mandatory glass cover), not from hindsight at the document title and not from the earlier routing phrases.

## 10. Zero-detour legality register

The approved register is empty. The product owner rejected the previous six backward comparison pairs because they still make the software behave as an all-knowing guide that teleports between files. In 2016, legality therefore means:

- `detours: []`;
- no `routeVisit` or `routeReturn` in the approved sequence or served runtime;
- WhatsApp→interview→news and minutes→survey remain normal forward source dependencies;
- relationships to earlier evidence remain in unchanged analysis/provenance and the final bank, not in navigation;
- a counterfactual route containing even one cross-file visit must fail the independent route validator.

## 11. Evidence-bank eligibility protocol

### 11.1 What enters

A bank entry requires both:

- a direct A/B/C relationship or a derived final task fact; and
- an authored answer-handling decision such as write independently, combine, retain the final conclusion, paraphrase accurately, or use with a qualifier.

The current ledger exposes 42 raw `bankEligible` source units (A 13, B 16, C 13). That number is a provisional audit input, not the final bank count. The final register must also consider the six task-bearing saved notes, collapse duplicate facts by a stable `factId`, and add derived facts whose raw components are not independently bankable.

### 11.2 What does not enter as a raw card

- headings, writers, dates, route prompts, greetings, and sign-offs;
- “do not write”, “instruction only”, “tone/format control”, “evidence-state only”, or “obsolete/rejected” units;
- Type 4 context merely because it is pale green;
- Type 5 guidance merely because it is green;
- Type 6 noise or rejection;
- duplicate wording from another source;
- an unapproved proposal before its confirmation.

### 11.3 Required 2016 derived-fact handling

The no-smoking recommendation is the key regression case. The proposal unit is Type 5 with authored decision `合併寫入`; Dr Jones's `I like it. Yes!` is Type 5 approval. Neither should become a raw green bank card. Together they produce one C fact:

`A no-smoking announcement should play whenever a toilet door is opened.`

That derived card keeps provenance to both source IDs. Rewinding before approval must remove the confirmed derived state.

The same rule applies to corrections and confirmations: store the final qualified fact, retain all contributing provenance, and never bank the mistaken or incomplete precursor as an answer.

### 11.4 High-risk audit questions

- Do the Fanling/later-life units have an authored optional-content use, or are they personal noise? Each unit is decided individually; the page is never declared “all useless” or “all useful.”
- Does a Type 4 unit provide a necessary qualifier to a final fact? If yes, it may contribute provenance without becoming an independent raw card.
- Does a Type 5 unit complete a derived answer chain, as in the approved no-smoking measure? If yes, the derived fact may enter while the prompt/approval wording stays out.
- Do Podcast and Data File versions describe the same fact? If yes, merge under one `factId` with multiple provenance links, not two duplicate cards.

## 12. Colour, targeting, stamps, and visual semantics

### 12.1 Exact colour contract

| Type | Meaning | Visual treatment |
|---|---|---|
| 1 / Task A | Direct A content | Teal/cyan task fill plus readable A label |
| 2 / Task B | Direct B content | Yellow/gold task fill plus readable B label |
| 3 / Task C | Direct C content | Rose/pink task fill plus readable C label |
| 4 | Context, qualifier, or optional supporting content | Pale green fill; never inherit a neighbouring task colour |
| 5 | Guidance, route, question, approval state, or evidence-state clue | Green fill on the exact phrase only |
| 6 | Noise, rejected wording, administrative text, or excluded visual | Red strike/no task-colour fill; accessible rejection label |

The system will not highlight every word. Only the exact authored `matchParts` for the active atomic unit receive a fill or strike. Whitespace, adjacent clauses, speaker labels, and unrelated words stay uncoloured. A paragraph-level class may not flood its children with one colour.

### 12.2 Source stamps and rounded-square icons

- Each logical source owns one rounded-square stamp group next to its own heading/header.
- A source initially shows only the tasks known at that boundary; additional letters appear at the progressive trigger.
- WhatsApp begins B and later becomes B+C.
- Minutes begins C and later becomes A+C.
- The page-9 article and survey have separate logical stamp groups even though they share a physical page.
- The Lara/Boss Letter has no upper-left source stamp because it is a task contract for all three tasks, not evidence content.
- No duplicate stamp appears simultaneously at the page corner and heading unless the approved reference explicitly assigns two different meanings.
- Every stamp has visible text and an accessible name such as `Task A plus Task C`; colour alone is never the only signal.

### 12.3 Removed reference-only clutter

- Remove every `你會先標哪個任務？` prompt from the 2016 reference.
- Remove the question-mark icon at the right side of the Podcast heading.
- Do not expose implementation/debug labels as learner content.

## 13. Native-source focus and return contract

Stage 4 works in the central native reader. It must not create the movable/resizable source-preview window specified for Stage 5.

1. Selecting or advancing to a Stage 4 evidence step focuses and scrolls the exact original unit in the native reader.
2. The active English phrase is authoritative. Its translation remains visible as support but is not the match target.
3. The native reader retains the same task fill, pale-green Type 4 context, green Type 5 guidance, and red Type 6 strike. Rejected material remains visibly struck in place.
4. Podcast-note reviews focus the corresponding native Stage 3 note field and saved/heard material; they do not start playback, seek, clone the notes, or open a popup.
5. No Stage 4 step moves the reader to another Data File. Previous/Next and direct selection focus only the selected step's own source.
6. Back/forward navigation reprojects the same native reader deterministically without creating duplicate source DOM.
7. Spotlight, stamps, bank state, progress and all Stage 1–3 cumulative annotations remain synchronized with the selected global step.

Responsive requirements:

- keep the native reader legible between the fixed dock and evidence bank;
- centre the focused source unit within the usable reading column;
- on narrow layouts, retain one readable reader and dock arrangement without overlaying a cloned document;
- never create a `.curation-stage4-preview`, preview backdrop, cloned Podcast card, or duplicate source ID;
- reserve movable/resizable preview geometry exclusively for Stage 5.

## 14. Direct access and cumulative-stage preservation

All stage buttons are enabled. Opening Stage 2, 3, 4, or 5 does not require clicking every earlier step.

Two states remain distinct:

- **Prerequisite projection:** the canonical annotations needed to understand the selected stage are rendered read-only, even on direct entry.
- **Learner completion:** only explicitly completed stable IDs remain completed in saved state.

Thus direct Stage 4 entry can display the full Stage 1 task contract, final Stage 2 source classifications, and saved Stage 3 note/transcript annotations without fabricating a completed Stage 4 route. If the learner previously completed earlier stages, their exact progress, bookmarks, notes, and settings are preserved.

The same principle continues forward:

- Stage 2 preserves Stage 1.
- Stage 3 preserves Stages 1–2.
- Stage 4 preserves Stages 1–3.
- Stage 5 preserves Stages 1–4.

## 15. State, migration, and cache plan

### 15.1 Stable state model

Persist stable IDs, not array positions:

- current evidence/structural step ID;
- completed evidence and structural IDs;
- visited source IDs;
- bookmarks;
- bank `factId`s plus provenance IDs;
- source revisions reached;
- retired-detour migration aliases only; no active detour state;
- spotlight, filter, native-reader focus, and accessibility preferences;
- Stage 1–3 state references;
- schema, route, data, and cache versions.

### 15.2 Migration from the current split-flow Stage 4

The existing runtime is inspected only after this candidate route is approved. The migration register will map:

- each old evidence ID to the same stable evidence ID in the global flow;
- old A/B/C current positions to the nearest semantically identical global stable ID;
- old completed evidence IDs without assuming every preceding new index was completed;
- old bookmarks to stable IDs;
- old bank entries through the new eligibility/deduplication filter;
- old revision IDs to retained IDs and old detour structural IDs to their origin evidence as explicit retired-state handling;
- Stage 5 references to preserved evidence/fact IDs.

Because the prior macro route is disputed, the safe default is:

- preserve trustworthy evidence completions;
- preserve earlier-stage completion;
- do not fabricate completion of a review, revision, orientation, or audit step;
- clear old `stageComplete` unless a migration test proves the old completed state satisfies every new invariant;
- never require the learner to click through already preserved evidence merely to access a later step.

### 15.3 Version/cache handshake

Any implementation will bump the Stage 4 data version, sequence version, runtime bundle hash, loader cache key, service-worker/static asset version where applicable, and compliance record together. The permanent served URL must expose the intended build and must not serve an older gzip/runtime under a new document shell.

## 16. Implementation architecture after approval

### 16.1 Independent artifacts first

Before editing runtime data, create these distinct files:

1. `stage4-knowledge-state.json`
2. `stage4-route-decision-table.md`
3. `stage4-podcast-boundaries.json`
4. `stage4-progressive-revisions.json`
5. `stage4-detour-legality.json`
6. `stage4-bank-eligibility.json`
7. `stage4-migration-register.json`
8. `stage4-approved-route.json` — owner-approved oracle input, not imported from runtime data

### 16.2 Runtime separation

- Source records retain provenance, stable IDs, original order, type, direct task, answer decision, and exact target data.
- Route data owns complete-source order and structural events.
- The controller projects a selected global boundary into highlights, stamps, bank, native-reader focus, and progress.
- CSS owns visual tokens and layout only; it may not infer task meaning.
- The test oracle reads the approved route artifact, not the runtime's assembled `sourceRoute`.
- The compressed production bundle is generated from reviewed source; it is never hand-edited.

### 16.3 Files expected to change only after approval

- `tools/paper3/2016-b2/source/super-curation-stage4-data.js`
- `tools/paper3/2016-b2/source/super-curation-stage4.js`
- `paper3/2016-b2/super-curation.css`
- generated `paper3/2016-b2/stage4-runtime.js.gz`
- Stage 4 static/browser tests and independent oracle fixtures
- 2016 source inventory, mapping, evidence ledger, implementation report, compliance report/JSON, and release evidence

Stage 1–3 or Stage 5 files change only if a demonstrated shared-shell/state regression requires it; unrelated existing work is preserved.

## 17. Verification plan

### 17.1 Static/content assertions

- Every pre-existing step's canonical authored-content hash is unchanged; only approved ordering and separately namespaced structural metadata may differ.
- Exactly 235 Data File atomic units appear once and only once.
- Every logical source is one uninterrupted run; page-9 article and survey are separate runs.
- Atomic order within each source matches the authored analysis.
- Every exact target resolves once; no ambiguous or missing target.
- Type totals reconcile with the fixed ledger unless an approved editorial correction changes the authority hash and report.
- Both Podcast reviews and both revisions appear at the registered boundaries, and no detour pair exists.
- No Stage 5 model wording or Stage 5 preview UI appears in Stage 4 DOM, source data, bank, or help text.

### 17.2 Route/oracle counterfactuals

The suite must deliberately mutate the route and prove failure for:

1. C inserted before the B reading line is complete.
2. A Podcast review moved immediately after Ms Ip while the A manual remains unread.
3. B Podcast review moved immediately after WhatsApp while interview/article remain unread.
4. Any cross-file visit or return, whether forward or backward.
5. WhatsApp jumping from B to B+C at the title rather than the smoking-report trigger.
6. Minutes jumping from C to A+C at the title rather than the glass-cover trigger.
7. A Type 4 context phrase inheriting a neighbour's task colour.
8. A Type 5 raw prompt entering the bank without a final derived fact.
9. Completion while any source, target, revision, zero-detour, bank, state, accessibility, or leakage assertion fails.
10. An oracle that imports the runtime route.

### 17.3 Browser journeys

Run in Chromium and Firefox at minimum:

- fresh direct entry to every stage;
- direct jump to first, middle, and final Stage 4 steps;
- full forward traversal and full backward traversal;
- A→B and B→C boundary transitions without counter reset;
- both Podcast reviews with no audio movement;
- all six task-bearing Podcast note steps appear under the correct two cumulative reviews with byte-identical content;
- both progressive revisions forward and backward;
- zero `routeVisit`/`routeReturn` steps, including around the formerly problematic 225–227 region;
- bank add, derived-fact merge, duplicate suppression, filter, revisit, and rewind;
- explicit absence of a Stage 4 popup, plus native-reader evidence focus, Podcast-field focus, Type 6 strike, uninterrupted source reading, and remount;
- spotlight on/off;
- keyboard-only operation and screen-reader names;
- reload before/after each revision and Podcast boundary, plus migration from an obsolete detour cursor;
- migration of fresh, partial, and completed old states;
- Stage 5 state preservation and Stage 5 non-leakage.

### 17.4 Visual/accessibility screenshots

Capture normal and reduced-motion states for:

- first A source with cumulative Stage 1–3 annotations;
- Type 2 yellow Task B evidence without paragraph flooding;
- Type 4 pale-green context;
- Type 5 exact green guidance;
- Type 6 red strike in the native source page;
- WhatsApp B→B+C revision;
- minutes C→A+C revision;
- page-9 separate B/C source stamps;
- native-reader focus placement at desktop, narrow and zoomed widths, with no cloned source overlay;
- bank derived-fact provenance;
- final audit with Stage 5 still unrevealed.

Meaning must remain understandable without colour. All interactive controls need keyboard focus, accessible names, state (`aria-pressed`, expanded, current), and reduced-motion equivalents.

### 17.5 Performance/idempotence

- One controller owner, one native reader, one bank, one listener set; no Stage 4 preview owner.
- Repeated stage entry/remount creates no duplicate IDs, handlers, stamps, masks, or wrappers.
- Projection and bank updates remain linear in reached items.
- Native-reader focus/scroll does not trigger layout loops.
- Production scripts used by tests are unmodified and cache-busted identically to release assets.

## 18. V7 requirement disposition for 2016 B2

The V7 IDs are all accounted for. Exact 2023 media constants are not copied into 2016; their invariant is covered by the paper-specific 13-cue Stage 3 regression.

| V7 ID | 2016 B2 application / evidence obligation |
|---|---|
| `V7-GOV-01` | V7 remains normative; older material is reference evidence only. |
| `V7-GOV-02` | Candidate→tested→deployed→verified-live→conforming only for one SHA and complete gate packet. |
| `V7-SRC-01` | Every unit, exact target, task/type, decision, derived fact, note, and route event retains provenance. |
| `V7-BOSS-01` | Stage 1 marks reveal progressively there, rewind cleanly, and project cumulatively into Stage 4 without becoming source evidence. |
| `V7-CLASS-01` | Apply the authentic-field/classification invariant to 2016's four fields: two listening-only, B, and A. Do not copy the 2023 six-field count. |
| `V7-NOTE-01` | The four native p.3 textareas remain the only note surface; no synthetic worksheet. |
| `V7-NOTE-02` | Generated and learner notes stay distinct, deterministic, and stable through direct stage entry/reload. |
| `V7-ARCH-01` | Stage 3 remains sole owner of audio/cues/notes; Stage 4 only reads its saved projection. |
| `V7-ARCH-02` | No legacy player/timer/duplicate transcript or alternate active runtime is introduced. |
| `V7-BOOT-01` | Bootstrap order is primitives→audited data→single runtime→single restore; Stage 4 does not mutate Stage 3 during early boot. |
| `V7-MEDIA-01` | 2023's exact `[425.800, 838.790]` is non-transferable; verify the authoritative 2016 Part B segment in Stage 3 and do not play it in Stage 4. |
| `V7-MEDIA-02` | 2023's 17 intervals are non-transferable; retain the already-audited continuous 2016 13-cue ledger as regression evidence. |
| `V7-MEDIA-03` | Fresh Stage 3 remains Cue 1/13 with empty generated fields; direct Stage 4 entry reads only valid saved/heard projection. |
| `V7-NAV-01` | Stage 3 Next/Previous/pin playback remains regression-tested; Stage 4 Next/Previous operates only on the global evidence flow. |
| `V7-NAV-02` | Stage 3 seeking/rewind remains deterministic; Stage 4 Podcast review never seeks. |
| `V7-CUE-01` | All 13 2016 cues retain stable ID, interval, destination, task/use, source turn, and exact note. |
| `V7-CUE-02` | Stage 3 cue transactions remain atomic; Stage 4 consumes only completed transactions. |
| `V7-CUE-03` | Real-audio certification belongs to the Stage 3 regression packet; Stage 4 cannot certify cues by injecting notes. |
| `V7-STATE-01` | Preserve validated Stage 3 cue state and add separately versioned Stage 4 global-route state. |
| `V7-STATE-02` | Reload/direct return preserves unfinished Stage 3 and Stage 4 state without erasing notes. |
| `V7-TRANS-01` | Speaker and copy remain separate; red strikes cross copy only in the native Stage 4 source. |
| `V7-TRANS-02` | Transcript marks appear only after their Stage 3 endpoints; Stage 4 projects only heard marks and rewinds them correctly. |
| `V7-TRANS-03` | Stage 3 active-utterance follow remains intact; Stage 4 uses explicit native-reader focus/scroll without moving audio. |
| `V7-TRANS-04` | Stage 4 has no popup to move or resize; native speaker/copy separation remains readable at supported viewports. |
| `V7-ROUTE-01` | At each applicable Podcast review, source utterance, evidence explanation, and native destination field are visibly connected. |
| `V7-PLAYER-01` | Stage 4 creates no player/pins; global regression confirms exactly one Stage 3 player/timeline/pin owner. |
| `V7-PROG-01` | Stage 3 reports 1/13–13/13; transcript review and Stage 4's `1/N` are separate counters. |
| `V7-TYPE-01` | One primary type per atomic unit; corrections keep incomplete/mistaken claims Type 6 and final qualified facts task-typed. |
| `V7-BADGE-01` | Multi-task sources show separate readable badges such as `Task A plus Task C`, never unexplained `A/C`. |
| `V7-VIS-01` | Task fill and nested syntax/teaching layers remain independently visible; no paragraph flooding. |
| `V7-MOTION-01` | Reveal, route, bank flight, strike, native focus and source-follow all have reduced-motion equivalents. |
| `V7-REMOUNT-01` | Repeated direct stage entry/remount creates no duplicates and loses no notes or evidence state. |
| `V7-A11Y-01` | Keyboard/assistive technology can understand controls, task meaning, rejection, progress, native-source focus, and filters without colour. |
| `V7-RESP-01` | Dock, native source, bank, and evidence cards remain readable without overlap at supported desktop, narrow, and zoomed views. |
| `V7-TEST-01` | Tests load production scripts and reject duplicate/legacy players, transcripts, timers, worksheets, routes, and any Stage 4 popup layer. |
| `V7-TEST-02` | Chromium and Firefox prove fresh/direct entry and representative Stage 3 real-cue regression; Chromium proves the full Stage 4 journey/migration. |
| `V7-CI-01` | Focused CI runs static authority/route/target checks, browser suites, Stage 3 audio regression, artifact preparation, and compliance verification. |
| `V7-LIVE-01` | Publication is incomplete until release metadata, permanent URL, cache-busted runtime, and intended SHA agree. |
| `V7-EVID-01` | Archive browser screenshots, route/revision/zero-detour/bank ledgers, outputs, workflow URL, public SHA, and approved variances. |
| `V7-INC-01` | Every new defect records symptom, root cause, violated invariant, correction, rationale, diagnostic, and regression. |
| `V7-TROUBLE-01` | Troubleshooting starts from measured SHA/version/current stable ID/phase/source/unit/native target/bank/state—not visual guessing. |

## 19. Stop/go gates

### Gate A — plan and authority

Must pass before implementation:

- authority hashes fixed;
- native source inventory reconciled;
- this candidate route reviewed;
- unresolved conflicts listed;
- product/pedagogy owner approves the macro route and Podcast boundaries.

### Gate B — seven mandatory artifacts

Must pass before runtime editing:

- knowledge-state snapshot complete;
- route table complete;
- Podcast register approved;
- revision register approved;
- zero-detour register approved and `routeVisit`/`routeReturn` prohibited;
- all 235 units plus Stage 3 task notes receive a bank decision;
- every supported old state version receives a migration decision.

### Gate C — implementation

Must pass before calling the build testable:

- one global sequence assembled from approved artifacts;
- complete-source grouping and original order proven;
- exact target audit at zero errors;
- native-source focus, no-Stage-4-popup guard, and visual semantics implemented;
- state/version/cache changes consistent;
- Stage 1–3 and Stage 5 regression suites green.

### Gate D — independent QA

Must pass before publication:

- independent oracle rejects all counterfactual fixtures;
- complete forward/backward browser journeys pass;
- migration matrix passes;
- accessibility and viewport checks pass;
- no invalid bank conflicts;
- no Stage 5 leakage;
- manual, runtime, tests, mapping, compliance report, and generated bundle agree.

### Gate E — served release

Must pass before `conforming`:

- permanent URL serves intended cache-busted SHA;
- live handshake/version verified;
- screenshots and audit artifacts archived;
- pedagogy owner, editor, QA, and release operator sign the same certificate;
- no unresolved mandatory variance remains.

## 20. Definition of planning complete and next action

This planning task is complete when the owner can review, without reading code:

- the exact pre-Stage-4 learner knowledge;
- the proposed one-flow source order and why each source appears there;
- the two Podcast boundaries;
- the two progressive revisions;
- the explicit zero-detour ruling;
- the evidence-bank decision method;
- the visual/native-source/direct-access contracts;
- the migration and release gates;
- every V7 requirement's 2016 disposition.

The owner approved the zero-detour rebuild on 2 December 2026. Sections 4–11 are now represented by the machine-checkable artifacts in `tools/paper3/2016-b2/route/`; the remaining release action is served/live review, not another route rearrangement.

