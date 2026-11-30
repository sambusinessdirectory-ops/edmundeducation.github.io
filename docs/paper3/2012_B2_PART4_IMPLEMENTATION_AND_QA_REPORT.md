# 2012 DSE Paper 3 B2 — Part 4 implementation and QA report

Status: implemented and browser-verified; Boss-Letter/Podcast sequence verified on 2026-11-30
Scope: Stage 4 / Data File / 逐句取證, including the cumulative Stage 1–3 projection contract and the Stage 5 continuous-reader handoff.

## Implemented teaching flow

Stage 4 retains the six actual 2012 source documents in its printed-order evidence ledger, while its teaching order follows the Boss Letter and the learner's classifications at that point. Task A begins with the complete p.7 *Living in Hong Kong* interview, then revisits the completed Stage 3 **Communication barriers** notes. Task B begins with the complete p.6 Isobel Tait extract, then revisits the completed Stage 3 **Body language** notes. Task C begins with the complete p.8 Lionel Chan statistical appendix, then revisits the completed Stage 3 **Practical difficulties newcomers to Hong Kong face** notes. Only afterward does Stage 4 read the remaining Stage 2 provisional-C sources completely: the p.5 Nepalese teenager blog, p.8 *Kowloon Herald* article and p.9 Cultural Commons webpage. The blog keeps its historical provisional-C stamp; A/B relationships appear only when close reading reaches their lines. Once a document starts, every atomic line is taught through its end before the next document.

Every heading, date, metadata item, sentence, figure, table row, navigation label, distractor and examination footer is handled as one atomic source unit. No step selects a whole paragraph when that paragraph contains multiple original sentences. The complete sequence is:

- **29 source units in the confirmed Task A source**: full p.7, then one Task A Podcast-note review.
- **15 source units in the confirmed Task B source**: full p.6, then one Task B Podcast-note review.
- **14 source units in Task C's named starting source**: p.8 Lionel Chan statistics, then one Task C Podcast-note review.
- **95 source units in the remaining Stage 2 provisional-C sources**: full p.5 blog, p.8 article and p.9 webpage.
- **153 atomic source-unit steps**.
- **3 cumulative Podcast-review steps**.
- **6 source detours plus 6 exact return steps**.
- **1 final evidence-audit step**.
- **169 Stage 4 steps in total**.

Students progress from source identity and chronology into sentence-level content, semantic/tone clues, decision rules, verified help, rejected suggestions and cross-source problem–solution checks. The final step marks Stage 4 complete without automatically beginning Stage 5.

## Verbatim authored-analysis preservation

The supplied `2012_B2_Fact_Line_Deep_Analysis.md` is now the displayed teaching authority, not merely a provenance reference. Stage 4 extracts and renders every applicable authored `###` block **verbatim and in full**:

| Data File page | Authored blocks rendered |
|---:|---:|
| 5 | 26 |
| 6 | 16 |
| 7 | 21 |
| 8 | 24 |
| 9 | 20 |
| **Total** | **107** |

The source SHA-256 is `9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba`. The generated immutable payload is `paper3/2012-b2/super-curation-stage4-analysis.js`; the controller retains each complete `rawBlock` but presents it as designed semantic HTML: a source title, distinct excerpt/translation/type/decision panels, an analysis divider and four numbered reasoning cards. Raw Markdown controls and the visible analysis-reference header are not displayed. Several authored blocks legitimately map to more than one atomic source step, so the complete block is repeated at each mapped step rather than divided or shortened. Atomic interface details that the authored file does not separately analyse remain available, but are visibly labelled `補充逐句拆分 · 原分析沒有獨立列出此介面細項` and are never presented as the user's authored analysis.

## Complete source inventory

| Source ID | Printed page | Document | Provisional → close reading | Units |
|---|---:|---|---|---:|
| `2012-src-p5-nepalese-blog` | 5 | Nepalese teenager’s blog | C → A+B+C | 42 |
| `2012-src-p6-isobel-research` | 6 | Isobel Tait research extract | B → B | 15 |
| `2012-src-p7-living-newsletter` | 7 | *Living in Hong Kong* interview | A → A+C | 29 |
| `2012-src-p8-lionel-statistics` | 8 | Lionel Chan Appendix 11 | C → C | 14 |
| `2012-src-p8-kowloon-herald` | 8 | *Kowloon Herald* article | C → C | 16 |
| `2012-src-p9-cultural-commons` | 9 | Cultural Commons webpage | C → C | 37 |
| **Total** |  | **Six documents** |  | **153** |

There is no separate 2012 Fact File asset in the supplied paper. The Stage 4 corpus is therefore the complete relevant Data File material on printed pages 5–9. The detailed inventory, provenance hashes and boundary decisions are in `2012_B2_PART4_DISCOVERY_AUDIT.md`.

## Evidence ledger and task banks

`2012_B2_PART4_EVIDENCE_LEDGER.json` is the complete machine-readable ledger. Each of its 153 evidence-unit records includes a stable source/step ID, printed and reader page, scoped selector, exact or visual target, normalized phrase, semantic type, task relationship, Traditional Chinese teaching explanation, help, analysis provenance, bank decision and optional revision metadata.

| Bank | Entries | Selection rule |
|---|---:|---|
| Task A | 10 | Direct communication barriers, effects and feelings; body-language content excluded |
| Task B | 10 | Body-language problems, perceptions, research results and direct advice |
| Task C | 15 | Majority problems and directly matching confirmed community help |

Only 35 genuinely useful entries enter the bank. All other reached units remain visible as analysis without being misrepresented as final-writing material. Bank IDs are duplicate-free, retain their originating step and can revisit and return to the exact prior step.

No source sentence itself supports usable content for more than one task. Multi-task relationships are represented truthfully at document level through the two classification revisions instead of duplicating sentence evidence.

## Chronology and decision updates

| Topic | Controlling rule | Result |
|---|---|---|
| Blog sequence | Keep the opening and 1/10/19 February 2011 posts in order | Later posts add B and C relationships without erasing Week 1 A evidence |
| Task C selection | Manjula says to use areas where a majority report a problem | Housing, schools, medical care, legal advice and children’s friendships are selected |
| Candidate versus confirmed help | “try to build” / “see if” is not a completed service | Unnamed business friends are rejected; the pro-bono scheme and named estate agent are confirmed |
| MTR and sightseeing | 84% say MTR is easy; 95% enjoy sightseeing | MTR map, sightseeing guides and promotional copy are rejected from the limited article |

The 2012 package contains no explicit correction or cancellation that replaces a named earlier fact. Stage 4 therefore does not invent one. Its Type 5 logic covers real chronology, selection rules, transitions, routes and classification-changing evidence.

## Rejected and obsolete information

There is no genuinely obsolete source statement in the 2012 corpus. Rejected material is retained and taught as Type 6 or non-bank Type 4, including archive navigation, copyright, activity logistics, personal reactions, unconfirmed partners, local/home-food items, MTR and sightseeing items, generic links, office relocation, examination end markers and the HKEAA source acknowledgement. A reliable fact can still be rejected when it does not answer the task or violates Manjula’s majority rule.

## Part 2 revisions

| Source | Original provisional choice | Trigger | Revised relationship |
|---|---|---|---|
| Nepalese teenager blog | C | Week 1 interruption evidence; then Week 2 body-language evidence | A+C; then A+B+C |
| *Living in Hong Kong* newsletter | A | Four free clinics once a week | A+C |

The original Part 2 choice remains saved separately. Backward navigation projects only the revision reached at that point; reload restores original and revised histories.

## Detours and exact returns

| Pair | Origin → destination | Purpose |
|---|---|---|
| Medical / clinics | p.8 90% medical difficulty → p.7 four clinics → p.8 | Pair majority problem with confirmed help |
| Friends / youth club | p.5 youth club → already-read p.8 87% friends difficulty → p.5 | Verify one social-help route without exposing an unread blog line |
| Legal / pro bono | p.8 pro-bono service → p.8 82% legal difficulty → article | Verify the service answers a selected problem |
| Housing / commission-free | p.8 commission-free service → p.8 88% housing difficulty → article | Connect confirmed help to selected problem |
| School / forms | p.9 Education Bureau form filling → p.8 83% school difficulty → webpage | Verify the school-service match |
| Friends / sports | p.9 sports teams → p.8 87% friends difficulty → webpage | Verify the second social-help route |

All 12 route/return steps use stable IDs and exact source targets. Repeated visits do not duplicate bank evidence.

## Files created or modified

Paper-specific implementation:

- `paper3/2012-b2/super-curation-stage4-data.js` — 153-unit ledger, three Podcast reviews, six routes and final audit.
- `paper3/2012-b2/super-curation-stage4-analysis.js` — generated immutable payload containing all 107 applicable authored Markdown blocks verbatim.
- `paper3/2012-b2/super-curation-stage4.js` — reusable Stage 4 controller, exact matching, reveal, bank, routes, restoration and accessibility.
- `paper3/2012-b2/super-curation.css` — Stage 4 wide layout, semantic highlights, bank, routes, spotlight and reduced-motion styles.
- `paper3/2012-b2/super-curation-stage2.js` and `super-curation-stage3.js` — minimal Stage 4 transition hooks only; teaching manifests unchanged.
- `paper3/2012-b2/index.html` and `source-text.json` — restored original p.9 acknowledgement and cache version.
- `tools/paper3/create_2012_b2_layouts.py` and `tools/paper3/layouts/2012-b2-page-09.html` — reconstruction source corrected to prevent regeneration loss.

Verification and documentation:

- `tools/generate-2012-b2-stage4-analysis.mjs`.
- `tools/test-2012-b2-super-curation-part4.mjs`.
- `tools/generate-2012-b2-part4-source-mapping.mjs`.
- `tools/sync-2012-b2-stage4-source.mjs`.
- `docs/paper3/2012_B2_PART4_DISCOVERY_AUDIT.md`.
- `docs/paper3/2012_B2_PART4_EVIDENCE_LEDGER.json`.
- `docs/paper3/2012_B2_PART4_SOURCE_MAPPING.md`.
- `docs/paper3/2012_B2_PART4_IMPLEMENTATION_AND_QA_REPORT.md`.
- Fourteen PNGs under `docs/paper3/screenshots/2012-b2-part4/`.
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json`.

## Browser test results

The Stage 4 production journey passed in headless Chromium at 2520×1512 with reduced motion:

- 6 sources, 153 source units, 3 Podcast reviews, 169 total steps and six route pairs matched the manifest.
- All **107/107** authored blocks were visited through a mapped live step. Every nonblank source line maps in source order to one visible styled DOM element; the complete source `rawBlock` remains attached for exact audit, while `###`, `**` and `原分析全文` are absent from visible text.
- Authored-analysis page counts matched 26 / 16 / 21 / 24 / 20, and the runtime source digest matched `9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba`.
- Exact target audit: **0 missing, 0 ambiguous**.
- Every unit owns exactly one DOM target.
- Fast-forward created all bank notes through the selected stable ID; backward navigation hid later highlights and notes; forward restored them.
- All six detours and all six returns targeted the declared source unit.
- Evidence-bank revisit and return restored the exact origin.
- Reload passed at first, middle, revision and near-final positions, then at final completion.
- Spotlight on/off, translation on/off, keyboard previous/next and free Stage 5 access passed.
- Full forward completion created 169/169 honest completions; full reverse returned to one visible unit and an empty visible bank.
- Duplicate bank and reached-evidence IDs: **0**.
- Browser console/page errors: **0**.
- Bank totals: A 10, B 10, C 15.
- Cumulative restoration: all Stage 1 marks, all 14 Stage 2 stamps, every Stage 3 generated note and every Stage 3 transcript mark are visible on fresh direct Stage 4 entry. This projection does not add heard cues or completed IDs to Stage 3 saved state.
- Rapid full forward projection: **493 ms**; rapid full reverse projection: **240 ms** on the login-persistent port 8766 after the final synchronized run.

The independently implemented Stage 5 regression also passed all 147 steps after the reorder. The existing pro-bono source/evidence ID and every other prior ID remain stable; sequence version 9 restores prior state by stable ID rather than trusting an old numeric position, while the new lawyer-identity unit remains honestly incomplete until visited.

Parts 1–3 were separately re-run after Stage 4 integration; results are recorded in the compliance report. Stage 4 does not alter their paper-specific data.

## Screenshot inventory

1. `01-first-stage4-step.png`
2. `02-task-a-evidence.png`
3. `03-task-b-evidence.png`
4. `04-task-c-evidence.png`
5. `05-multi-task-source.png`
6. `06-update-decision-clue.png`
7. `07-rejected-information.png`
8. `08-classification-revision.png`
9. `09-source-detour.png`
10. `10-source-return.png`
11. `11-evidence-bank-revisit.png`
12. `12-final-stage4-step.png`
13. `13-spotlight-view.png`
14. `14-non-spotlight-view.png`

## Known limitations and resolved ambiguities

- The exact user-specified 2025 reference directory was absent. Byte-identified files with the requested names were found under `/Users/sammak/Desktop/Super Curation Reference/`; their use remained design-only.
- The 2012 source contains no separate Fact File, no explicit cancellation/replacement chain, and no sentence-level multi-task evidence. The implementation states those facts instead of manufacturing examples.
- The original p.9 facsimile contained an HKEAA acknowledgement missing from native HTML. It was restored exactly as a separate Type 6 unit. This was the only verified reconstruction correction.
- “talking to friends from other businesses” belongs to the p.8 *Kowloon Herald* article and remains unconfirmed help. It is not Cultural Commons webpage evidence.
- Exact matching normalizes typography only for lookup; the displayed highlight remains the original source text. All 153 final DOM targets were manually/browser audited with no unresolved ambiguity. The p8-15 identity and p8-16 service spans are now independent adjacent targets, never a whole-paragraph selection.

## Stage 5 relationship

Stage 5 remains an independent 147-step teaching controller but no longer becomes a separate visual subpage. All nine Data File pages remain visible above the six native QAB pages; the three model/drafting workspaces are mounted within pages 10, 12 and 14, below Data File page 9. Its model data, drafting flow, source-visit IDs and saved state remain unchanged, and its full forward/reverse regression suite passed.
