# EXP activity rules

Administrators open **EXP 獲取規則** from `companion-exp-system.html`, or sign into `companion-exp-rules.html` using the existing EXP admin account. Rates accept integers from 0 to 10,000. Zero and disabled rules both issue no activity EXP. Saving is atomic, revision checked and audited. Student sessions cannot read or edit the administrator rules endpoint.

Default activity bonuses: Flashcards 5 EXP per successful card, Phrasal Verbs 10 per successful lesson/question, Writing Submission 50 per submitted essay. Other registered activities start at zero. The original homework/learning-day formula continues alongside activity bonuses. Prior EXP and manual adjustments are preserved.

Rules are prospective. Each recorded success consumes a stable server-side high-water mark even when its rule is disabled or zero. A later rate change never reprices historical rewards. Migration checkpoints existing source records without granting retroactive activity rewards. Replayed saves, exercise resets and record restores cannot duplicate the same credited event.

## Source adapters

- `flashcard_integrity.attempt_records`: green-card count per durable attempt.
- Phrasal verb, idiom, proverb and sentence structure attempts: distinct correct question IDs per lesson and student, shared across retries/rounds.
- Writing submissions: one award per nonempty submission, including protection against edit/delete/restore duplicates.
- Writing practice: correct-count increases per attempt, resolving legacy writing accounts to shared student identities.
- Reading comprehension: server-graded correct results per attempt/question.
- Spelling: correct-attempt increases in durable spelling round history.
- Speaking: one award when the recording reaches ready storage state.
- Song appreciation: correct-count increases per attempt.
- Writing structure and six common-expression systems: durable completion identities.
- Learning portal family: positive activity-count increases in existing canonical progress events. Time-only records earn no activity bonus. A portal with no recorded activities earns nothing until its backend records activities; the editor does not manufacture completion records.

All source adapters run inside database triggers with no client-supplied XP claim endpoint. Private rules, checkpoints, awards and audit tables have RLS enabled and no client table privileges; narrowly granted RPCs validate the existing EXP admin session and bound Supabase identity.

## Verification

`tools/test-companion-exp-rules.sql` is rollback-only. It checks canonical-source awards, replay/reset protection, prospective rate changes, disabled checkpoints, atomic/stale rule edits and authorization. It is also executed inside a rolled-back savepoint before initial migration commit.

`tools/test-companion-exp-browser.mjs` uses isolated mock accounts to check mystery-title rendering, title persistence, the homework connector and rules-page login, saves, reload, filtering, responsive layout and logout. Set `EXP_TEST_URL` to test the deployed frontend.
