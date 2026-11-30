# 2012 B2 Super Curation · Part 5 Discovery Audit

## Authority and boundary

Stage 5 is derived from the 2012 reader, the completed Stage 1–4 paper-specific data, `2012_B2_Fact_Line_Deep_Analysis.md`, and `2012_B2_Full_Marks_Target_Model_Essays.md` v1.0 (13 November 2026). The latter explicitly identifies its three essays as canonical models for deterministic congruence audit. “Full-marks-target” is retained as the author’s design objective; it is not represented as an examiner guarantee or an official HKEAA model.

The 2025 implementation, Golden Manual, line-by-line reference and annotated Stage 5 PDFs supplied interaction and teaching architecture only. No 2025 task wording, evidence, page mapping, answer or model sentence is used in the 2012 lesson. No 2025 file was modified.

Stage 5 does not re-run line-by-line analysis of the Situation, Contents, Boss Letter or Podcast. It consumes their legitimately reached task contracts, categories and cue notes. The complete fact-line analysis is retained, without omitted analysis bullets, in `2012_B2_PART5_CONTENT_LEDGER.json`.

## Completeness audit

| Audit item | Result |
|---|---:|
| Fact-line / visual / transcript units preserved | 239 |
| Type 1 / Task A units | 21 |
| Type 2 / Task B units | 23 |
| Type 3 / Task C units | 23 |
| Type 4 semantic/tone/relationship units | 43 |
| Type 5 instruction/update units | 95 |
| Type 6 rejected/noise units | 34 |
| Canonical model sentence/heading units | 38 |
| Explicit model-to-source references | 45 |
| Source references unresolved | 0 |

The ledger generator refuses to write unless all 239 analysed units are present. Each unit retains the exact heading, excerpt or visual observation, Chinese text, semantic type, answer decision and every analysis bullet as one verbatim `rawBlock`.

## Task contracts

| Task | Writer / role | Audience | Genre | Required content | Word guide | Draft DOM |
|---|---|---|---|---|---:|---|
| A / Task 8 | Nicky Leung, Cultural Commons | Survey respondents | Online-survey introduction | Define barrier; Hong Kong communication barriers; effects/feelings; exclude body language | around 150 | QAB pp.1–2, two existing fields |
| B / Task 9 | Nicky Leung, Cultural Commons | Website readers | Advice page | Eye contact, Arms and Standing; each requires problem plus advice | around 200 | QAB pp.3–4, three existing fields |
| C / Task 10 | Nicky Leung, Cultural Commons | Fairfax Secondary School newsletter readers | Newsletter article | Evidence-supported newcomer difficulties plus confirmed community help | around 200 | QAB pp.5–6, two existing fields |

## Canonical model inventory

| Task | Canonical count | Teaching units | Source refs | Selection rule |
|---|---:|---:|---:|---|
| A | 145 words | 9 sentences | 12 | Definition + noise/time/listening; every barrier has effect; body language rejected |
| B | 197 words | 3 headings + 12 sentences | 17 | Preserve three fixed template sections; qualify cultural interpretations; pair problem/advice |
| C | 189 words including supplied title | 1 title + 13 sentences | 16 | Use majority-rule problems and only confirmed help; preserve numerical/service limits |

Exact model text, per-unit function, reusable syntax, task keywords and source references are in `2012_B2_PART5_MODEL_GUIDES.json`. The runtime uses the same paper-specific records in `super-curation-stage5-data.js`; it does not duplicate model text inside the controller.

## Selected content

Task A selects the barrier definition and the three confirmed barriers: noise, lack of time and poor listening. It combines the noisy-road call, interview-call loss, anger/stress, fast pace, shop-assistant consequence chain, interruption and speaker feeling. Modal verbs and attribution preserve evidence strength.

Task B selects cross-cultural eye-contact meanings and adaptation advice; the 43/40/17 folded-arms results and neutral-position advice; and standing/posture impact, hands-on-hips risk and relaxed-arms alternative. It preserves “can”, “at least”, “possible” and context/culture qualifiers.

Task C selects five majority-supported problems—housing, school, free medical care, free legal advice and children’s opportunities to make friends—and pairs them only with confirmed support. It preserves percentages, the two-part school problem, clinic frequency/location, pro-bono scope, youth-club inclusiveness and sports-team introductions.

## Rejected, deferred and conditional content

| Category | Treatment | Reason |
|---|---|---|
| Body language in Task A | Rejected | Boss-letter prohibition; belongs to Task B |
| MTR, sightseeing, local food and home-country food as Task C problems | Rejected | Do not satisfy the majority rule |
| Unconfirmed business contacts / prospective partners | Deferred and not stated as available help | Candidate idea is not a confirmed service |
| General jokes, backchannels, book-purchase chat and repeated podcast summaries | Rejected | Type 6 noise or already-covered semantic context |
| Writer/reader/date/routine instructions | Planning/genre control only | Not final-answer evidence |
| Source attribution wording | Usually paraphrased or compressed | Avoid source dumping; preserve meaning and strength |
| Full Situation, Contents, Boss Letter and Podcast analysis | Not repeated in Stage 5 | Already taught in Stages 1–3; only reached state is consumed |

The disposition of every individual analysed unit remains inspectable in the 239-entry content ledger. “Not directly selected by the canonical model” does not mean the source line was omitted from the audit.

## Instructional sequence derived from the audit

Each task has six preparation steps: contract, reached-evidence inventory, planning, independent draft, task-specific checklist and model gate. The model gate warns on an empty draft but permits informed early access. At the first model-curation step, the complete canonical article is displayed; each canonical sentence or heading is then curated individually while future sentences remain readable and unmarked. Every evidence reference creates its own source-preview step and exact return step. The final audit appears only after all three models; no automatic submission or assessment follows.

## Known limits

- The deep-analysis file labels itself `UNCERTIFIED`; its source-provenance caution is preserved.
- The canonical models are authorised local reference material, not official HKEAA model answers and not a mark guarantee.
- Task C’s stored canonical count is 189 when its supplied six-word title is included; prose alone is 183. The UI reports the supplied canonical count without rewriting the model.
- Submission needs an existing authenticated Writing Submission session. No live submission was sent during QA.
