# 2021 B2 Stage 3 source mapping

## Authority and scope

Stage 3 implements the authentic 2021 Part B Zoom-meeting workflow. Its interaction contract comes from the complete 2025 B2 Golden Manual and 615-page code-annotated reference. Learner-facing facts, timings, speakers, quotations and notes come from the actual 2021 recording and its production English transcript. Every English turn has one aligned professional Traditional Chinese translation for learning support; English remains canonical.

Stage 2 history is not rewritten with listening hindsight. In particular, every page-20 subheading is classified only from the Boss Letter, so `Tickets` is excluded in Stage 2. The recording later supplies new Task B evidence for `Tickets` in Cue 5.

## Recording provenance

- Asset: `DSE 2021 Part B.mp3`
- Measured duration: `849.488005` seconds
- Guided meeting interval: `396.26–826.63` seconds
- SHA-256: `714bd0af3ce1ca118b41f0f44a1059c2d502d021cf62744a4372c0c74cac463a`
- English transcript: 173 production turns
- Traditional Chinese: 173 one-to-one `zh-Hant-HK` translations
- Audited stops: 18 answer endpoints plus the recording-end stop

## Authentic note fields

| Stable field | Original key | Printed heading | Stage 2 Boss-Letter-only position | Stage 3 route |
|---|---|---|---|---|
| `concerns` | `3-concerns` | Concerns about Tournament and Special Arrangements | Task B | Cue 4 supplies the Task B response; Cues 1–3 remain listening notes |
| `tickets` | `3-tickets` | Tickets | Excluded | Cue 5 adds new recording-based Task B evidence |
| `activity-day` | `3-activity-day` | Activity Day | Excluded | Listening notes only |
| `charities` | `3-charities` | Charities | Task A | Cues 9–13 |
| `advertising` | `3-advertising` | Advertising | Task C | Cues 14–16 |
| `contact-details` | `3-contacts` | Contact Details | Excluded | Administrative listening notes only |

These six printed page-20 textareas are the only note surfaces.

## Step manifest

Stage 3 contains 166 stable steps:

1. One note-sheet orientation step.
2. One player-controls step.
3. Eighteen continuous cue steps.
4. One final recording-verification step.
5. One atomic transcript-review step for each meeting turn from `2021-turn-025` through `2021-turn-168` (144 steps).
6. One completion step.

The transcript review shows exactly one sentence/turn per step. It does not ask the learner to guess a category and contains no classification-option buttons. Every step in the active stage is listed and directly selectable from the step menu from the start; completion still requires every step.

## Cue ledger

| Cue | Stable ID | Field | Replay–endpoint | Task | Generated note |
|---:|---|---|---:|---|---|
| 1 | `2021-cue-concerns-eight-minute-breaks` | concerns | 456.00–477.07 | — | Weather: 8-minute breaks between games |
| 2 | `2021-cue-concerns-evening-matches` | concerns | 478.50–492.19 | — | All matches in evenings (avoid afternoon heat) |
| 3 | `2021-cue-concerns-indoor-api-200` | concerns | 522.00–548.50 | — | Indoor court only if API level > 200 |
| 4 | `2021-cue-concerns-remove-noisy-fans` | concerns | 562.00–598.82 | B | Remove fans who make noise during play |
| 5 | `2021-cue-tickets-local-club-priority` | tickets | 604.50–617.50 | B | Local tennis-club members get priority booking so real fans get tickets |
| 6 | `2021-cue-activity-meet-and-teach` | activity-day | 620.50–635.60 | — | Tennis Activity Day: Lara meets and teaches young fans |
| 7 | `2021-cue-activity-ages-12-16` | activity-day | 637.50–650.56 | — | Participants: aged 12–16 |
| 8 | `2021-cue-activity-lara-selects` | activity-day | 651.50–664.12 | — | Lara will help select participants |
| 9 | `2021-cue-charities-donate-both` | charities | 667.50–684.84 | A | Donation to both charities |
| 10 | `2021-cue-charities-500000-each` | charities | 699.00–707.28 | A | HK$500,000 to each charity |
| 11 | `2021-cue-charities-convert-room-gym` | charities | 706.80–712.72 | A | Convert one room into a gym |
| 12 | `2021-cue-charities-lara-taranova-gym` | charities | 718.00–726.24 | A | Gym name: Lara Taranova Gym |
| 13 | `2021-cue-charities-courtesy-visit` | charities | 728.50–740.78 | A | Lara will make a short courtesy visit |
| 14 | `2021-cue-advertising-lara-image` | advertising | 755.40–765.84 | C | Use Lara Taranova's image on the advert |
| 15 | `2021-cue-advertising-highest-ranking` | advertising | 765.40–773.92 | C | Lara is the highest-ranking player taking part |
| 16 | `2021-cue-advertising-replace-suzie` | advertising | 773.70–789.32 | C | Replace Suzie Gilmour with Lara Taranova |
| 17 | `2021-cue-contact-player-inquiries` | contact-details | 792.00–801.04 | — | New phone number for player enquiries |
| 18 | `2021-cue-contact-number` | contact-details | 802.50–817.48 | — | 00852 1747 3562 |

Cue playback begins at the preceding audited endpoint, pauses once at the next unheard answer endpoint, moves the teaching card to that cue, commits one complete note, persists, and then unlocks progression. Pressing normal Play again arms the following unheard cue even if the previously selected card is still active. Explicit replay uses the shorter replay lead-in. Already-heard endpoints do not interrupt ordinary playback again. Ordinary playback and manual timeline seeking reconcile all crossed cue endpoints: forward movement adds their generated notes immediately; backward movement removes only later generated notes and retains learner-authored text.

## Transcript contract

- Meeting boundary only: turns 23–168 are displayed; the review sequence is turns 25–168.
- All 146 displayed bilingual transcript turns are visible from 0:00; the interface never substitutes playback placeholders.
- Judgments remain hidden until the recording reaches each turn endpoint. Seeking forward reveals all crossed judgments; seeking backward removes every later judgment while keeping the English and Chinese text open.
- Exactly one active utterance is current.
- Reached writing points use Task A cyan, Task B yellow and Task C pink; reached useful non-writing listening notes use green.
- Reached irrelevant greetings, hesitations, repairs, repetitions and pleasantries receive a red strike across the English copy only.
- Speaker labels and Traditional Chinese translations are never struck.
- Follow scrolling is isolated to the transcript body; wheel or touch disables follow.
- The window supports move, four-corner resize, fit/reset, collapse and bilingual visibility.
- Timeline pins are hidden by default and expose all 19 audited stops when enabled.
- The final six Stage 2 note-heading stamps and the three Boss-Letter-only red-struck exclusions remain visible throughout Stage 3.

## Implementation map

| Concern | File |
|---|---|
| Stage 3 fields, cues, stops and 166-step manifest | `dist/paper3/2021-b2/super-curation-podcast-data.js` |
| Production English transcript | `dist/paper3/2021-b2/dse-listening-2021-transcript.js` |
| Aligned Traditional Chinese transcript and speech roles | `dist/paper3/2021-b2/dse-listening-2021-transcript-zh.js` |
| Playback, migration, persistence, transcript and note transactions | `dist/paper3/2021-b2/super-curation.js` |
| Player/transcript layout, rejection ink and responsive behavior | `dist/paper3/2021-b2/super-curation-podcast.css` |
| Contract tests | `tests/2021-b2-stage3-contract.test.cjs` |
