# Edmund Companian EXP system

Homepage card 94 opens `companion-exp-system.html`. Student identity comes from the existing shared Flashcard session. The homework level badge links to this portal; its title button opens the same earned-title picker.

## Authority and scaling

The `companion_exp` private schema owns profiles, selected titles, administrator adjustments, connector awards and audit records. No browser may update these tables directly. Public RPCs are security-invoker wrappers around narrowly granted private entry points which validate the existing student token or a separate EXP administrator session. Admin sessions are hashed, expire after eight hours, and are bound to the anonymous Supabase Auth identity used at login. Credentials are provisioned outside source control using SHA-256 followed by salted bcrypt, matching the existing site pattern.

Baseline XP is ten times the old homework formula: 250 per completed goal (span groups count once), 100 per distinct learning day across Student Progress sources, and 50 per current consecutive day. Each level requires 1,000 XP. Level = floor(total XP / 1,000) + 1; within-level XP = total XP modulo 1,000. The server uses the same activity-day/streak interpretation as `schedule-learning-experience.mjs`. Scaling both earnings and thresholds preserves levels.

An administrator sets total XP by saving an offset against the current baseline and connector awards. Future learning therefore continues to accrue; the saved total does not freeze the account. Revision checks reject stale writes. All adjustments record the actor, student, before/after XP and reason. The admin UI can set either total XP or level plus within-level XP.

## Titles

`companion-exp-titles.mjs` transcribes the 100 titles in Website Building - Sheet19.pdf, levels 1–200. Unlock at the first level of each two-level range. A profile remembers its highest attained level so earned titles remain available after an administrator reduces current XP. A server-side check rejects a title whose threshold is above that highest level. The selected title persists across reloads and devices.

## System connector

Trusted backend services can call `public.companion_exp_award(p_student, p_system, p_event, p_xp)` using the backend service role. Do not put that key in a webpage. The `(student_id, system_key, event_key)` unique key prevents duplicate rewards on replay. Browser `anon` and `authenticated` roles have no execution grant for this endpoint. The existing homework and Student Progress source connection is derived from server records, so clients never submit their own earned XP.

The homework connector refreshes after focus and every 30 seconds while visible. It guards against responses arriving after the user changes accounts. A local 10x display estimate remains available if the central read temporarily fails; title changes always require a validated server response.

## Verification

Run `tools/test-companion-exp.sql` against the database. It uses a rollback-only fixture and covers scale, title persistence, locked-title rejection, stale admin writes, auth-identity binding, invalid student tokens and duplicate connector awards. Run `node tools/test-schedule-character-level.mjs`, `node tools/test-shared-system-nav.mjs`, `node tools/test-system-pwa-experience.mjs` and `node tools/test-companion-exp-browser.mjs` for client checks. Schema source is `supabase-companion-exp.sql`; no real credentials belong in it.

Security advisors report intentional RLS-without-policy info notices for these private, no-direct-access tables. Public wrappers are invoker functions, privileged implementation functions are private, and direct client table privileges are revoked.
