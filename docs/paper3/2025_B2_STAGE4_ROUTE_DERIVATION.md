# 2025 B2 Stage 4 route derivation

## Authority and scope

This artifact applies the cross-paper transfer protocol in the 2012 B2 Stage 4 Golden Manual v1.2 to the existing 2025 B2 source inventory. It changes the Stage 4 macro route and its saved-state migration. It does not rewrite source text, sentence analysis, evidence classifications, Podcast timing, or Stage 5 model writing.

The previous Stage 4 route was printed-page order:

`p.5 -> p.6 -> p.7 -> p.8 -> p.9 -> p.10 blog -> p.10 sports email -> p.11`

That order was internally consistent with the 2025 v8.2 reference edition, but it did not separate the Task B and Task C reading lines. It also created seven temporary visits to sources that had not yet been read. The newer cross-paper protocol makes both defects release-blocking.

## Pre-Stage-4 knowledge snapshot

| Source | Boss reference | Stage 2 state before close reading | Permitted first phase | Reason |
|---|---|---|---|---|
| Duncan-Henley email thread, p.5 | Task A starting source | A | A | Boss explicitly says to begin with these emails. The Task B event is discovered inside the complete thread. |
| 2024 Wellness Month poster, p.6 | Named as attachment inside p.5 | A | A | Stage 2 identifies it as a Task A candidate source; it must be checked against later decisions. |
| Campus TV interview, p.7 | Boss requests student feedback | Provisional A | A | The source begins as the Task A feedback source. Parent-volunteer evidence expands it to C during reading. |
| WhatsApp chat, p.8 | Task B starting source | B | B | Boss explicitly names it as the proposal starting point. |
| Sports email, p.10 | None | B | B | Its title and document purpose are already identifiable as Task B before close reading. |
| Sports magazine article, p.11 | Named as attachment in the sports email | B | B | Stage 2 identifies it as the Task B sport-selection source. |
| Duncan-Singh email thread, p.9 | Task C starting source | Provisional C | C | Boss explicitly names it for the parent-volunteer letter. Transport evidence expands it to B during reading. |
| Influator blog, p.10 | Named as attachment inside p.9 | C | C | Its title and parent-involvement purpose identify it as the remaining Task C source. |

Final discovered tasks are audit information only; they do not control earlier entry.

## Approved complete-source route

| Position | Phase | Complete source | Why now | Why not earlier/later |
|---:|:---:|---|---|---|
| 1 | A | Duncan-Henley emails, p.5 | Explicit Task A start | No source may precede the Boss-named A start. |
| 2 | A | 2024 poster, p.6 | Known A candidate and attachment from the completed thread | It cannot interrupt the p.5 thread; delaying it beyond the A line would separate the candidate from its decisions. |
| 3 | A | Campus TV interview, p.7 | Remaining provisional-A source | Its later C evidence is discovered progressively and cannot move the source into the C line retroactively. |
| 4 | B | WhatsApp chat, p.8 | Explicit Task B start | It begins only after the approved A line is complete. |
| 5 | B | Sports email, p.10 | Already-known B document | The blog on the same printed page is a separate C document and is not allowed to control this source's position. |
| 6 | B | Sports article, p.11 | Remaining known B source and attachment named by the completed email | It follows, rather than interrupts, the email that names it. |
| 7 | C | Duncan-Singh emails, p.9 | Explicit Task C start | It begins only after the approved B line is complete. B transport evidence is discovered inside this continuous C pass. |
| 8 | C | Influator blog, p.10 | Remaining known C source and attachment named by the completed Singh thread | It follows, rather than interrupts, the email thread that names it. |

The two p.10 documents remain separate sources. Sharing a printed page does not merge their source identity or route phase.

## Podcast boundary decision

Stage 4 contains two cumulative Podcast reading steps. They reread task-relevant notes already reached and saved in Stage 3; they do not replay audio, move the Podcast cursor, regenerate answers, or analyse the full transcript as a new source.

| Review | Field | Boundary | Content |
|---|---|---|---|
| `2025-data-review-podcast-wellness` | `wellness` · Task A | After the complete A line (Duncan-Henley emails, poster and student interview), before WhatsApp begins B | July; after exams; Relax and Recover; Yoga and Meditation; focus/attention benefit; two famous instructors with names unconfirmed |
| `2025-data-review-podcast-parents` | `parents` · Task C | After the complete C line (Duncan-Singh emails and Influator blog), before the final audit | Pending Singh-record check; briefing; school app correction; Nico's letter role. Only briefing and app are direct bankable content points. |

The Asian Games slogan, opening event, speech topic and post-speech fields are still read in Stage 3 but are B1/noise for these three B2 writing tasks. There is no Task B Podcast field. The count and positions therefore come from the 2025 field classifications, not from mechanically copying the three 2012 reviews.

## Progressive revision register

| Source | Original | Exact trigger | Added task | New cumulative state | Rewind |
|---|---|---|---|---|---|
| Duncan-Henley emails | A | `duncan-henley-emails-14` | B | A+B | Before the trigger, show A only. |
| Campus TV interview | A | `student-interview-5` | C | A+C | Before the parent clue, show A only. |
| Duncan-Singh emails | C | `duncan-singh-emails-16` | B | B+C | Before the bus-information request, show C only. |

## Detour legality register

Only one Stage 4 comparison remains:

| Origin | Destination | Direction | Exact return | Legal reason |
|---|---|---|---|---|
| `duncan-singh-emails-11` | `whatsapp-chat-14` on p.8 | Backward | Yes | The p.8 beach candidates were completed in the B line before the p.9 transport exclusions were reached. |

The seven former forward visits are removed from the displayed sequence. Their originating sentences remain present and continue to teach the source relationship. The referenced source is read later as a complete source, not exposed early as a temporary comparison.

## Migration decision

- All 215 primary source-step IDs remain unchanged.
- The four confirmation-revisit IDs remain unchanged.
- The legal p.9-to-p.8 detour and return IDs remain unchanged.
- Removed forward-visit IDs map to their stable origin sentence.
- Sequence version 5 restores by stable step ID through an explicit versioned ID ledger.
- Fresh version-5 saves also persist the current stable ID for each chapter; numerical positions remain a compatibility field only.
- Incomplete saves do not imply completion of earlier array positions.

## Canonical baselines

| Baseline | Value |
|---|---:|
| Primary source units | 215 |
| Complete source runs | 8 |
| Confirmation revisits | 4 |
| Podcast cumulative reviews | 2 |
| Legal detours | 1 |
| Exact returns | 1 |
| Final audits | 1 |
| Displayed Stage 4 steps | 224 |

The final audit is the last Stage 4 step and is the only Stage 4 transition point into Stage 5.

## Displayed sequence ranges

| Displayed steps | Content |
|---:|---|
| 1-25 | Duncan-Henley emails |
| 26-29 | Four confirmation revisits for the completed Duncan-Henley thread |
| 30-47 | 2024 Wellness Month poster |
| 48-93 | Campus TV interview |
| 94 | Task A Podcast reading: completed Wellness Month field |
| 95-128 | WhatsApp chat |
| 129-138 | Sports email |
| 139-182 | Sports magazine article |
| 183-201 | Duncan-Singh emails before the comparison |
| 202 | Backward visit to the already-read WhatsApp beach evidence |
| 203 | Exact return to the Duncan-Singh origin sentence |
| 204-210 | Remaining Duncan-Singh emails |
| 211-222 | Influator blog |
| 223 | Task C Podcast reading: completed Parent Involvement field |
| 224 | Final Stage 4 evidence audit |

