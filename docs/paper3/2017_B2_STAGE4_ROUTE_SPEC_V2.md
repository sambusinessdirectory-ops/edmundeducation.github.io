# 2017 B2 Stage 4 route specification v2

Status: independently derived route oracle for the Stage 4 rearrangement. This specification is distinct from the runtime sequence and follows the cross-paper protocol in the 2012 Stage 4 Golden Manual v1.2.

## 1. Frozen pre-Stage-4 knowledge snapshot

The final task relationships discovered during Stage 4 are audit information only. They do not control entry order.

| Source | Boss Letter / Stage 1 authority | Stage 2 current label | Known dependency before Stage 4 | Permitted first phase | Reason |
|---|---|---|---|---|---|
| `df-concept-email` | Staff were asked to send comments | A | Introduces the 2 March concept-plan consultation | A | Administrative and chronological start of the concept-plan evidence chain |
| `df-concept-plan` | Task A concerns the initial concept plan | A | Baseline referred to by every staff response | A | Must be read before later keep/remove/develop decisions |
| `df-mari-email` | Staff-comments route begins at Data File p.6 | A | First dated staff response, 28 March | A | First substantive staff opinion |
| `df-ripple-email` | Staff-comments route continues | A | Follows Mari, 29 March | A | Adds and qualifies design recommendations |
| `df-norman-query` | Staff-comments/engineering chain | A | Earliest message in the page-8 nested thread, 5 April 1:14 PM | A | Raises the radio/UK-waterfall problem before the reply |
| `df-alison-reply` | Staff-comments/engineering chain | A | Answers Norman, 5 April 1:56 PM | A | Supplies the later engineering correction |
| `df-forwarding-email` | Staff-comments route continues | A | Forwards the completed exchange on 6 April | A | Establishes why Gehry receives the engineering evidence |
| `df-skype-chat` | Staff-comments route continues to p.9 | A | Later 6 April conversation | A | Final dated staff-development discussion |
| `df-real-estate-article` | Task B “recent achievements” route to p.10 | B | None | B | First explicit Task B source named in the Boss Letter flow |
| `df-flora-extract` | Task B orchids/butterflies route to p.4 | B | Its 50% statement is later updated by already-heard Stage 3 evidence | B | Second explicit Task B source; the B review follows it |
| `df-team-minutes` | Task C follows yesterday’s team meeting | C | Meeting decisions precede Norman’s 8 April instruction | C | First explicit Task C source and source of role/action decisions |
| `df-mariana-profile` | Boss asks Gehry to inspect Mariana’s PlinyPedia entry | C | Selection and ceremony duties must be known before matching persuasion | C | Second Task C source; read after the meeting decisions |

Already-reached Stage 3 material:

- Field `3-3`, Golden Flower Adventure Mall: Task A.
- Field `3-4`, Issues concerning Golden Flower Island: Task B.
- Fields `3-1` and `3-2`: listening-only, not separate Stage 4 task boundaries.
- Task C uses the Data File only and therefore has no Stage 3 review boundary.

## 2. Approved route decision table

| Position | Phase | Complete source or boundary | Entry authority | Why now | Why not earlier / later | Continuity rule |
|---:|---|---|---|---|---|---|
| 1 | A | `df-concept-email` | Stage 2 A; staff-comments instruction chain | Opens the dated consultation chain | Later would detach the replies from their request | Complete all 15 units |
| 2 | A | `df-concept-plan` | Boss Task A subject; Stage 2 A | Establishes the baseline before opinions | Earlier than its introducing email loses context; later creates hindsight | Complete all 5 units |
| 3 | A | `df-mari-email` | Boss staff-comments route; Stage 2 A | First dated response | Must follow the baseline and precede later staff evidence | Complete all 19 units |
| 4 | A | `df-ripple-email` | Boss staff-comments route; Stage 2 A | Next dated response | Chronologically after Mari and before engineering resolution | Complete all 21 units |
| 5 | A | `df-norman-query` | Stage 2 A | Starts the nested engineering exchange | Must precede Alison’s answer | Complete all 10 units; one legal visit to already-completed Stage 3 notes |
| 6 | A | `df-alison-reply` | Stage 2 A | Direct answer to Norman | Earlier would reveal the correction before the question | Complete all 15 units; one backward comparison to Ripple |
| 7 | A | `df-forwarding-email` | Stage 2 A | Wraps and forwards the completed exchange | Must follow both nested messages | Complete all 8 units |
| 8 | A | `df-skype-chat` | Stage 2 A | Latest dated Task A discussion | Earlier would break the dated staff-development chain | Complete all 36 units |
| 9 | A boundary | `2017-review-stage3-task-a-mall` | Completed Stage 3 field `3-3` | All approved A sources are now complete | Earlier would imply incomplete A closure | Review only; do not replay or rewrite Stage 3 |
| 10 | B | `df-real-estate-article` | First Boss Task B source route; Stage 2 B | Begins recent achievements | Not in A; must precede C despite later C discovery | Complete all 19 units; discover B→B+C only at the coral trigger |
| 11 | B | `df-flora-extract` | Second Boss Task B source route; Stage 2 B | Supplies species background after achievements | Printed p.4 does not override Boss task flow | Complete all 13 units |
| 12 | B boundary | `2017-review-stage3-task-b-island` | Completed Stage 3 field `3-4` | All approved B sources are now complete | Earlier would review the final 70%/protection decisions before the printed background is evaluated | Review only; do not replay or rewrite Stage 3 |
| 13 | C | `df-team-minutes` | First Task C Boss route; Stage 2 C | Establishes final ceremony decisions | Must follow A/B lines and precede personalisation | Complete all 40 units; legal backward comparison to the article |
| 14 | C | `df-mariana-profile` | Second Task C Boss route; Stage 2 C | Matches Mariana’s interests/beliefs to already-known duties | Before minutes would select persuasion without knowing the invitation arrangement | Complete all 19 units; legal backward comparison to the minutes |
| 15 | final | `2017-data-final-verification` | Aggregate audit | All sources and boundaries are complete | Never before substantive evidence | Completion remains fail-closed |

Canonical displayed ranges, including structural steps:

| Steps | Run |
|---:|---|
| 1–15 | `df-concept-email` |
| 16–20 | `df-concept-plan` |
| 21–39 | `df-mari-email` |
| 40–60 | `df-ripple-email` |
| 61–72 | `df-norman-query` plus listening-sheet visit/return |
| 73–89 | `df-alison-reply` plus backward Ripple comparison/return |
| 90–97 | `df-forwarding-email` |
| 98–133 | `df-skype-chat` |
| 134 | Task A Stage 3 review |
| 135–153 | `df-real-estate-article` |
| 154–166 | `df-flora-extract` |
| 167 | Task B Stage 3 review |
| 168–209 | `df-team-minutes` plus article comparison/return |
| 210–230 | `df-mariana-profile` plus minutes comparison/return |
| 231 | final audit |

## 3. Podcast boundary register

| Review ID | Field | Preceding sources | Following sources | Boundary reason | Projection rule |
|---|---|---|---|---|---|
| `2017-review-stage3-task-a-mall` | `3-3` | All eight A sources | Task B article | Cumulative Task A review after the complete A reading line | Display only saved/heard field `3-3`; no playback, cue completion, or note rewriting |
| `2017-review-stage3-task-b-island` | `3-4` | Article and flora extract | Task C minutes | Cumulative Task B review after the complete B reading line | Display only saved/heard field `3-4`; preserve the rejected 50% and final 70% distinction |

## 4. Progressive revision register

| Source | Original tasks | Trigger evidence | Added task | New cumulative tasks | Rewind result |
|---|---|---|---|---|---|
| `df-real-estate-article` | B | `2017-fact-180-donated-a-substantial-sum-of-money-to-save-the-great-barri` | C | B+C | Before the trigger the document remains visibly Stage 2 B; at/after the trigger it shows the B→B+C revision |

No other source gains a new document-level task relationship under the supplied 2017 authority.

## 5. Detour legality register

| Route | Origin | Destination | Direction | Exact return | Legal basis |
|---|---|---|---|---|---|
| `2017-route-forwarded-email-to-listening` | Norman query’s Business Matters line | completed Stage 3 listening sheet | backward to already-reached stage | Norman query trigger | Stage 3 was completed before Stage 4 |
| `2017-route-alison-to-ripple-claim` | Alison’s 45→30 metre correction | earlier Ripple email | backward | Alison trigger | Ripple source completed earlier in the A line |
| `2017-route-minutes-to-coral-donation` | minutes’ charity-donation decision | earlier real-estate article | backward | minutes trigger | Article completed in the B line |
| `2017-route-profile-to-minutes-decision` | Mariana profile identity/values entry | earlier team minutes | backward | profile trigger | Minutes completed immediately before the profile |

The former concept-email→Mari, Ripple→Alison, and minutes→profile forward routes are invalid under the approved route and are removed/reversed. No destination is unread when visited.

## 6. Evidence-bank eligibility

The evidence text and eligibility decisions are not changed by this rearrangement. The complete per-record decisions remain authoritative in `2017_B2_PART4_EVIDENCE_LEDGER.md` and the Stage 4 authority data. Rearrangement invariants:

- no entry is added merely because its sentence has Type 1–3;
- `addToBank` still requires the authored final-answer decision;
- stable evidence/record IDs remain unchanged;
- visible bank order follows newly reached canonical order;
- the article’s Task C entries remain hidden until their exact triggers;
- backward navigation hides entries after the selected boundary;
- duplicate prevention remains stable-ID based.

## 7. Migration register

| Old structural ID | New structural ID | Handling |
|---|---|---|
| `2017-route-concept-email-to-staff-comments-visit` | `2017-review-stage3-task-a-mall` | Preserve a completed structural checkpoint without claiming a source detour |
| `2017-route-concept-email-to-staff-comments-return` | `2017-review-stage3-task-b-island` | Preserve a completed structural checkpoint without claiming a source detour |
| `2017-route-ripple-to-engineering-visit` | `2017-route-alison-to-ripple-claim-visit` | Reverse the comparison so its destination has already been read |
| `2017-route-ripple-to-engineering-return` | `2017-route-alison-to-ripple-claim-return` | Return to the new legal origin |
| `2017-route-minutes-to-mariana-profile-visit` | `2017-route-profile-to-minutes-decision-visit` | Reverse the comparison so its destination has already been read |
| `2017-route-minutes-to-mariana-profile-return` | `2017-route-profile-to-minutes-decision-return` | Return to the new legal origin |

All 220 substantive source-step IDs, the listening comparison, coral comparison, and final-audit ID remain stable. Incomplete saves preserve only explicitly completed stable IDs; they do not infer completion from the new index. A completed old Stage 4 may map the six replaced structural IDs explicitly and remains complete only when all 231 approved IDs are represented.

## 8. Release assertions

- Exactly 12 substantive sources, 220 source steps, 4 route/return pairs, 2 Stage 3 reviews, and 1 final audit.
- Exactly 231 displayed steps with unique stable IDs.
- Every source is one uninterrupted run, except immediate backward visit/return pairs.
- Phase order is A → A review → B → B review → C → final audit.
- The article enters as Stage 2 Task B and gains Task C only at its first exact coral trigger.
- All four detour destinations have a lower first-read index than their origins.
- The runtime route is tested against this document, not against its own array.
- Existing source text, authored analysis, bank decisions, and 220 substantive IDs are unchanged.
