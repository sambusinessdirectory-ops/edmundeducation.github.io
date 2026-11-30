# 2012 B2 Super Curation — Part 4 discovery audit

Status: frozen before Stage 4 controller implementation
Audit date: 2026-11-23
Scope: 2012 Data File pages 5–9 only. Situation, contents, Boss Letter, note sheet and podcast are prior-stage material and are not re-analysed here.

## Authority and provenance

The original 2012 reconstruction and the 2012 fact-line analysis determine educational content. The 2025 files determine interface and controller patterns only.

| Source | Role | SHA-256 |
| --- | --- | --- |
| `2012_B2_Fact_Line_Deep_Analysis.md` | Paper-specific analysis for pages 5–9 | `9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba` |
| Golden Manual V8.2 | Atomic-unit and release requirements | `97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6` |
| 2025 Stage 4, no spotlight | Interaction and layout reference | `b318283bb826a7e6857788a2ded3c7f610e78b2988e45765e56df231716cdb94` |
| 2025 Stage 4, spotlight | Spotlight reference | `b34a9a0f9075de2e8c4f048204351d1322d8581d7c490678ecd0b50264114d1a` |

The user-specified 2025 output paths were absent. Byte-identified files with the exact requested titles were found under `/Users/sammak/Desktop/Super Curation Reference/`; this path variance does not change their reference-only role.

## Complete source-document inventory

There is no separate 2012 Fact File asset in the supplied reconstruction. The complete Stage 4 corpus is the Data File material on printed pages 5–9. Page 8 contains two documents and is therefore represented by two source IDs.

| Source ID | Printed / reader page | PDF leaf | Title | Type | Writer / speaker | Intended audience | Date/time | Part 2 provisional | Close-reading result | Atomic units |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: |
| `2012-src-p5-nepalese-blog` | 5 / 5 | 11 | Extract from a Nepalese teenager’s blog | Personal blog with four posts | Unnamed Nepalese teenager | Public blog readers | Undated opening; 1, 10, 19 Feb 2011 posts | C | A + B + C | 42 |
| `2012-src-p6-isobel-research` | 6 / 6 | 12 | A Review of Research into Body Language | Research-review extract with figures | Isobel Tait, citing named studies | Unspecified research/article reader | Publication date not supplied | B | B | 15 |
| `2012-src-p7-living-newsletter` | 7 / 7 | 13 | Living in Hong Kong newsletter interview | Newsletter interview | Interviewer, Mina, Georg, Tariq | Newsletter readers | Date not supplied | A | A + C | 29 |
| `2012-src-p8-lionel-statistics` | 8 / 8 | 14 | Tracking Hong Kong Newcomers — Appendix 11 | Statistical appendix plus Manjula note | Lionel Chan; selection rule by Manjula | Research reader and Nicky | Responses after one week; publication date not supplied | C | C | 14 |
| `2012-src-p8-kowloon-herald` | 8 / 8 | 14 | Kowloon Herald — Lawyers step up | Newspaper article | Unnamed reporter quoting providers | Kowloon Herald readers | 15 Feb 2012 | C | C | 16 |
| `2012-src-p9-cultural-commons` | 9 / 9 | 15 | Cultural Commons webpage | Organisation service webpage | Cultural Commons | Newcomers to Hong Kong | Date not supplied | C | C | 37 |
| **Total** |  |  |  |  |  |  |  |  |  | **153** |

Page-unit counts are based on Golden Manual V8.2: every grammatical sentence, standalone heading/subheading, date, source metadata field, table row, caption, interface group, visual evidence item, acknowledgement and distractor is one reviewed unit. The 107 `###` headings in the fact-line analysis are retained as analysis records, but they are not treated as sentence boundaries because several headings cover more than one original sentence.

### Authored-analysis fidelity contract

All 107 applicable `###` blocks from the supplied analysis are preserved as complete, immutable `rawBlock` strings in `paper3/2012-b2/super-curation-stage4-analysis.js`: p.5 26, p.6 16, p.7 21, p.8 24 and p.9 20. Each generated block must be an exact substring of the source file whose SHA-256 is recorded above. The runtime must display every nonblank source line, in order, as designed semantic HTML at every source unit that cites its stable analysis reference; it may remove Markdown control characters for presentation but may not replace, shorten or omit the authored wording. Supplementary atomic interface units absent from the authored file must be labelled as editorial additions, not attributed to the author.

## Source order, teaching order and chronology

1. The evidence ledger remains in printed page order and preserves chronology inside each source.
2. Runtime order follows the Boss Letter's named starting points and the matching completed Stage 3 note fields: 29 p.7 Task A units → Communication barriers notes; 15 p.6 Task B units → Body language notes; 14 p.8 Lionel Chan units → Practical difficulties notes; then the full p.5 blog, p.8 newspaper and p.9 webpage as the remaining Stage 2 provisional-C sources.
3. The p.5 blog retains its Stage 2 provisional C label throughout entry. It is not opened as Task A or Task B using hindsight; actual A/B/C relations become visible only when close reading reaches their lines.
4. A document is never split or abandoned when its sentences cross task boundaries. Sentence-level A/B/C labels remain semantic evidence labels; the teaching-pass label identifies why the whole document was opened.
5. Podcast-review steps reuse the already-reached Stage 3 generated-note fields and never restart or overwrite listening progress.
6. Explicit detour and return actions occur only after both compared evidence units have already been taught; they do not duplicate a source unit or evidence-bank entry.

## Chronology and update rules

| Topic | Earlier/candidate evidence | Later/controlling evidence | Decision |
| --- | --- | --- | --- |
| Blog meaning | Opening fear and Week 1 communication issue | Later dated posts introduce body-language and newcomer-help evidence | Retain dates; do not flatten the blog into one Task C document |
| Task C selection | Individual anecdotes and all webpage services look potentially useful | Manjula’s note plus Appendix 11 majority percentages | Select only majority problems and directly matching confirmed help |
| Legal/community help | Lawyers hope to build a wider network | Only the pro-bono scheme and the named estate-agent service are already confirmed | Treat “see if they want to help” as unconfirmed, not as a service |
| MTR/sightseeing | New map and sightseeing guide sound helpful | Appendix 11 reports 84% agree MTR is easy and 95% enjoying sightseeing | Reject these from the limited Task C article |

## Rejected, obsolete and non-writing information

The runtime evidence ledger uses semantic Type 6 for pure noise and Type 4 for relevant context that is not selected for the final text. Important exclusions include archive navigation, post logistics, personal encouragement, unconfirmed future partners, local-food/home-food items, MTR and sightseeing items, generic links, office address, copyright and examination administration. Type 5 is reserved for headings, dates, selection rules, routes and interpretation controls; Type 5 does not create an answer-bank entry.

## Part 2 classification revisions

Part 2’s original learner selection remains stored separately from the Stage 4 revision.

| Source | Provisional | Revision trigger | Revised relationship |
| --- | --- | --- | --- |
| Nepalese teenager blog | C | Week 1 supplies Task A barriers/effects; Week 2 supplies Task B body-language advice | A + B + C |
| Living in Hong Kong newsletter | A | The clinic evidence answers Task C’s practical-difficulty/help requirement | A + C |

No other document-level revision is justified. Sentence-level labels never overwrite the document-level history.

## Planned detours and exact returns

All destinations below are reached before the detour is offered.

| Pair | Origin | Destination | Purpose |
| --- | --- | --- | --- |
| `medical-clinics` | Appendix free-medical row | Living in Hong Kong four-clinic sentence | Pair a majority problem with confirmed help |
| `friends-youth-club` | Blog Cultural Commons youth-club sentence | Already-read Appendix children/friends row | Pair a social route with the majority problem without exposing an unread blog line |
| `legal-pro-bono` | Confirmed pro-bono sentence | Appendix free-legal-advice row | Verify that the service answers a selected majority problem |
| `housing-commission-free` | Commission-free housing sentence | Appendix housing row | Connect confirmed help to the 88% difficulty |
| `school-form-filling` | Education Bureau form-filling service | Appendix school row | Connect confirmed help to the 83% difficulty |
| `friends-sports-teams` | Sports-team introductions | Appendix children/friends row | Add a second distinct confirmed social route |

Each detour records the origin step ID, destination target, source scroll position and explicit return step. Revisit does not add duplicate bank evidence.

## Step-count contract

- 153 atomic original-source steps.
- 3 cumulative Stage 3 Podcast-review steps.
- 12 explicit route/return actions for the six comparison pairs.
- 1 final Stage 4 evidence audit/completion step.
- **Stage 4 total: 169 steps.**

The final audit and Podcast-review controls are not new Data File sentences and never manufacture evidence. Stage 5 is a separate implementation and is not part of this 169-step sequence.

## Verified reconstruction defect

The original page-9 facsimile includes the source acknowledgement below the “last page” marker, but the native HTML reconstruction omits it. Stage 4 must restore the exact acknowledgement as a separate Type 6 unit. This correction affects the shared reconstructed page only; it does not alter Stages 1–3 teaching data or state.

## Evidence-ledger implementation rule

`paper3/2012-b2/super-curation-stage4-data.js` is the machine-readable ledger. Every source unit must include a stable unit/step ID, source ID, printed page, reader page, DOM scope, exact phrase or visual target, primary type, task relationship, explanation, bank outcome and provenance. Routes and revisions are explicit structured fields. The browser controller may not infer educational classifications from colour, page position or approximate matching.
