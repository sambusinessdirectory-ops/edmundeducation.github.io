# Eddy 考考您！

A student can enter from homepage card 96, from the Eddy panel in the weekly timetable, or use the existing student sign-in on `eddy-review.html`. The page uses Traditional Chinese. The card content retains English and Chinese from the source lessons.

## Try the optional offline builds

- Open `Eddy-Preview.html` to run the student experience. Choose a mode, subject range and 5, 10 or 20 questions. Use the number keys or A–D to answer. The first 10-question smart round covers all ten subjects. The demo uses 120 invented activity records, including 12 fictional writing corrections. Reload to start over.
- Open `Eddy-Library.html` for a teacher's view of the public bank. Search within the selected subject by lesson title or identifier, choose a question number, compare formats, or sample a random question. To keep notes, choose **標記待覆核**, then **待覆核** and **匯出覆核清單**. Reopen the JSON through **載入清單**. Notes remain in memory until exported. They do not update the student bank. Review files may contain answer keys. Keep them with the teacher.
- Neither file requires credentials. The integrated page also offers a separate `?demo=1` mode. A failed student data request never supplies invented activity to a signed-in student.

## What the bank covers

The reference build uses site commit `f5cddb29d9f371637861c3cc91b4a0bcc365ae27`. Its 7,405 published decks and lessons contain 198,027 source entries. The audit counted 435,247 question formats. This is the number of source/format combinations examined, including repeated prompts from different lessons. It is independent of how many a particular learner has completed.

| Course | Public source entries | Formats tested | Record used for eligibility |
| --- | ---: | ---: | --- |
| Flashcards | 49,797 | 148,539 | Named student's per-card outcomes and attempts, with the original text snapshot |
| Sentence Structure | 17,250 | 45,563 | Scored IDs in attempt rounds, results and question state |
| Idioms | 8,280 | 16,560 | Attempt results plus owner-specific saved bonus completion |
| Proverbs | 288 | 575 | Attempt results plus owner-specific saved bonus selections |
| Synonyms | 51,220 | 97,022 | Per-question attempts and latest outcome |
| Polysemy | 48,033 | 95,951 | Answer events, including dated answer revisions |
| Native English | 2,281 | 2,281 | Answer events for the native course |
| Writing Advice | Per student | Generated locally | Published, opened feedback with a matching saved correction or enhancement copy |
| Super Native English | 15,738 | 15,738 | Answer events for Advanced Native modules |
| Common Expressions | 5,140 | 13,018 | Checked answers and completed item activity across the six course books |

Of the checked formats, 417,753 have four choices, 13,318 have three and 4,176 have two. Two- and three-choice exercises can retain the original choices. The compiler suppressed 190 versions with conflicting accepted answers across identical prompts in the same course. An alternate version remained for every source exercise. The audit checks structural validity, shuffled answer keys, explanations, duplicates, and coverage. It cannot settle every possible interpretation of an English sentence. Use the offline library to review content before a broad rollout.

The 286,708 static forms are generated at build time. Flashcard formats use the original snapshot, compatible course examples and plausible options drawn from the same deck or eligible history. An audit run using each public deck's own options produced a further 148,539 forms. Custom decks, changed cards and writing corrections can yield different counts in a live session. Personal writing and custom cards are excluded from the static bank and the teacher library. No model API is called to generate or grade questions.

## How a student round works

1. Verify the current student session or use the existing student login method. The weekly link carries only the week. The server calls receive the student session through the school's existing authenticated channels.
2. Read the existing course APIs. Source activities are processed separately so a temporary outage in one course can be reported while the other courses remain usable. Detail is available from **紀錄** → **查看學習紀錄來源**. Use **更新學習紀錄** there after completing new lessons.
3. Keep per-item evidence within the student's allowed courses. A checked wrong answer counts as prior practice. Drafts, unscored views, aggregate-only scores and unmapped IDs cannot establish an answered item. The flashcard adapter folds matching fronts and meanings within one deck into one item. On-device bonus answers may be available only on the device used to practise.
4. Smart review gives the enabled subjects turns. Within a subject the target weights are 35% previously missed, 25% at least 30 days old, 20% 7–29 days old, 10% more recent, and 10% unrestricted. Empty groups are redistributed. New and due items take priority over recently reviewed ones. Random mode samples the entire selected set uniformly. Missed mode, due practice and a retry of the last round's mistakes are also available.
5. The app draws without replacement, avoids duplicate prompts within a round, rotates available formats and shuffles choices with their rationales. It will shorten a round if too few questions can be assembled. It never fills a student's round with unrelated source items.
6. A miss schedules a review after ten minutes. A correct streak moves that item through 1, 3, 7, 14, 30, 60 and 120 days. The seven-day chart uses Hong Kong calendar days. Results are self-practice statistics. They should not be used for formal assessment, rewards or changes to course grades.

## Data flow

| Layer | Files | Function |
| --- | --- | --- |
| Timetable | `schedule-system.html`, `schedule-system.js`, `eddy-review/entry.css` | Student entry and return week |
| Experience | `eddy-review.html`, `app.mjs`, `style.css`, `study.svg`, `eddy.mjs` | Login, quiz, marked choices, results, accessible controls, existing 3D Eddy model with fallback image |
| History | `connect.mjs`, `history.mjs` | Account check, permissions, paging and normalisation |
| Practice | `engine.mjs`, `questions.mjs`, `decode.mjs`, `insights.mjs` | Select items, load bank parts, build questions, compute the next review |
| Storage | `journal.mjs` and the supplied SQL migration | Owner-scoped IndexedDB queue and authenticated sync |
| Content | `workers/edmund-eddy-review-bank/public/bank/` | Compressed index and content-addressed course parts |
| Tools | `tools/eddy-review/` | Build, audit, refresh, offline browser packaging and tests |

The browser uses the same Supabase setup, shared student navigation and the three existing attempt workers as the other pages. The empty event batches for native English and polysemy use the course's existing read operation. The flashcard request filters to the attempts key. The shared navigation may make the site's normal session and visit calls. Review code submits no answers to original course grading APIs.

New review events contain an event ID, run ID, opaque item reference, subject code, timestamp, result and format number. The client sends no question text, notes, essay text, passwords or selected answer text as part of a review event. The browser retains the account-specific review journal in IndexedDB across sign-outs. The new table stores review events keyed to the school account. Deleting the school account cascades to these events. The migration adds no automatic time-based retention. Item references are stable for deduplication and are not used as credentials. The writing query returns only selected feedback fragments for the verified owner. It does not call the function that marks feedback as read.

## Release

1. Run the checks below on the school site checkout. Refresh the bank if the curriculum has changed. The teacher library and student preview are optional local builds. Keep them outside the public website.
2. For a new environment, apply `supabase/migrations/20261226032823_eddy_memory_review.sql` once through the usual migration process. The private event table has row security enabled with no direct client access. The two public functions check the authenticated session and student token. No original course table is modified.
3. Verify student isolation, locked subjects, empty histories, saved writing corrections, interrupted saves and session expiry. Use synthetic students or test accounts. The browser integration test intercepts external requests and supplies simulated responses.
4. Deploy the public curriculum separately from Pages with `wrangler deploy --config workers/edmund-eddy-review-bank/wrangler.jsonc`. Run `node tools/eddy-review/verify-assets.mjs` to verify the hosted files before publishing the site. Only the compressed lesson bank and its metadata belong in this worker. Keep student events and feedback out of it. The loopback preview reads the same files from this checkout.
5. Use the normal Pages release process on main. Verify the homepage card, timetable return week, sign-in and demo on the deployed site, including loading Eddy from the media origin.
6. The teacher access switch uses `system:eddy-review.html`. To roll back, revert the site integration and restore the matching worker release if needed. Preserve the database records.

## Rebuild and test

Run these commands from the site's root with Node.js 22. The content builder and full audit use only Node's built-in modules and the checkout's published lesson assets.

```sh
node --test tools/eddy-review/test.mjs
node tools/eddy-review/audit.mjs
node tools/eddy-review/test-scale.mjs
node tools/eddy-review/refresh.mjs --check
```

After adding or editing lessons, run `node tools/eddy-review/refresh.mjs`. The command builds a candidate bank, checks the formats and original ID mapping, and runs the scale test before swapping the generated files. With `--check` the command only compares the candidate with the committed bank. Include the changed index, parts and coverage file together. A new course format may need its own parser. The compiler expects the reviewed course structure in this checkout, including the idiom option generator.

To install the optional packaging and testing dependencies, use the locked npm project under `tools/eddy-review`. Browser tests need the matching Playwright browser builds.

```sh
npm ci --prefix tools/eddy-review
tools/eddy-review/node_modules/.bin/playwright install chromium webkit
node tools/eddy-review/test-db.mjs
node tools/eddy-review/preview.mjs ../Eddy-Preview.html
node tools/eddy-review/library.mjs ../Eddy-Library.html
node tools/eddy-review/test-preview.mjs ../Eddy-Preview.html chromium
node tools/eddy-review/test-preview.mjs ../Eddy-Preview.html webkit
node tools/eddy-review/test-library.mjs ../Eddy-Library.html chromium
node tools/eddy-review/test-library.mjs ../Eddy-Library.html webkit
node tools/eddy-review/test-model.mjs ../Eddy-Preview.html ../Eddy.png
```

The database test runs on a disposable local PostgreSQL-compatible PGlite instance. The model test uses headless Chromium with software WebGL. The offline tests reject HTTP and HTTPS requests. WebKit's emulated offline switch is released for local file import because it also blocks file reads. The HTTP and HTTPS routes remain blocked during the import.

To run the timetable integration test, first start a loopback static server in the site root.

```sh
python3 -m http.server 8946 --bind 127.0.0.1
```

In a second terminal, supply the pinned browser library used by the school page. The test verifies its SHA-384 integrity before starting.

```sh
curl --fail --location 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.8/dist/umd/supabase.js' --output ../supabase-client.js
EDDY_SUPABASE_JS=../supabase-client.js node tools/eddy-review/test-browser.mjs
```

The test accepts only a loopback origin. It supplies synthetic API responses for sign-in, timetable, course history, writing and sync. It verifies the link with week `2026-12-21`, two accounts, pagination, all ten subjects, keyboard grading, a failed save, recovery and separation of account histories. Stop the loopback server after the run.
