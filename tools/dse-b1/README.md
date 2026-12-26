# 2025 B1 動態精讀

In 2025 B1 practice, 完整動態精讀 opens all 21 questions without an answer requirement. It starts at Q22 with an optional jump to the last saved step. 選題 jumps to a question, and 上一題, 下一題 and 連播 cross question boundaries without closing the player. Each question retains its step counter. The progress line covers all 367 question steps. The other tabs provide the shared 85 passage steps, current exam question and complete book. The entry is hidden and disabled in full exams.

The individual 動態精讀 and 查看答案 · 深度研讀 buttons still require a completed question. Opening the player from the reader preserves its page, search and scroll position. The whole-course path leaves attempts untouched and omits the personal answer comparison. In-lesson choices are ungraded. Progress is local to the account and revision, with a separate key for the whole course.

On first visiting each question during a walkthrough, obtain a verified playback code for that question before switching the visible lesson. Reuse it on revisits within the same opening. If the request fails, keep the previous marked lesson on screen and pause continuous playback. The student can retry or close the player.

## Source and teaching structure

- `lessons.txt` follows Q22–42 in paper order. Each `#number|title|focus;...|note` creates the opening prompt. The rest use `page[-page] mode|title|arguments|note`. Source pages are printed book numbers. Pages 28–210 belong to individual questions. The first page is an image-only cover in the existing reader. Pages 2–27 contain the passage and supplementary notes.
- `passage.txt` follows the 23 source paragraphs. `#paragraph|title|page|note` introduces each paragraph. Then use `focus;...|title|note` in source order for all 62 sentence groups. Text 2 starts at index 1, Text 3 at 9, Text 4 at 15. The heading and sentence view link back to the full bilingual paragraph.
- Preserve the source wording. Write a short, actionable question first. State the criterion, let the learner find the evidence, show the relationship, explain competing readings, then show a reference answer and a transferable technique. Use `part` for each subpart. End each question with `result` and `skill`. Open responses are examples for comparison, with no automated correctness decision.
- `seek` uses `paragraph~correct term~alternative~alternative` and three feedback notes separated by `~` in the same order. The screen keeps the sentence in its natural word order. `look` uses `paragraph~focus~focus`. `part` uses the one-based subpart instead of the paragraph. `speech` uses the comment letter. Focus strings must match whole terms. `quiz` uses semicolon-separated responses with the correct response first in the source. Display order rotates.
- `seq` and `skill` use `label~detail` stops. `row` and `test` use `left>right` comparisons. Separate stops and comparisons with semicolons. `fill` uses `before__after~answer`. `morph` uses `source~rewording~old term~new term`. `match` links a speaker, clue and letter. `swap` preserves the two characters while reversing the teaching direction in Q29. `pic` uses the actual exam strip in Q24. Picture E is a magnifier over a plant. The guide flags the different description on pp. 59–60 and keeps the original lines intact.
- The source viewer groups the existing rich text into 938 smaller readings. The build checks each line, glyph, page reference, translation mapping and question revision. The course file holds the authored directions and evidence references. The page supplies the exam, analysis and protected translations.
- The player uses the same private account and playback codes as IELTS. The new issuer is `public.dse_b1_motion_open` and uses only the session and question number. Only opaque codes and the Hong Kong timestamp appear on the player. The existing private lookup also recognises `25B1-Q22` through `25B1-Q42`. The static CDN holds no student identifiers, submitted answers or translation payload. The watermark is a visual deterrent and tracing aid.

## Build and release

From the repository root, with Node and Playwright available, point `X` at a separate working directory. Keep the release directory dedicated to this one Worker. Preserve old JSON revisions there while older players are in use.

```sh
export X=/path/to/reading-qa
node tools/dse-b1/build.mjs --stage "$X/release"
node tools/dse-b1/build.mjs
node tools/test-dse-deep-analysis.mjs
node tools/test-dse-analysis-batch.mjs
node tools/test-dse-reading-question-audit.mjs
node tools/test-dse-reading-translations.mjs
node tools/dse-b1/test.cjs --both --pictures
```

Apply the reading trace migration once after the IELTS watermark migration. For a content revision, stage a fresh immutable JSON file alongside earlier assets and increment the revision module import version and affected player entry versions. Verify the generated hash and deploy the assets before the player.

```sh
wrangler deploy --name edmund-dse-reading-motion --assets "$X/release" --compatibility-date 2026-12-01
node tools/dse-b1/test.cjs --both --cdn
```

The tests run against loopback with a simulated session and no student writes. The CDN flag fetches the real content-addressed file. The browser suite tests real-time controls, then uses reduced motion for exhaustive navigation, checking six viewport sizes, all book links and return paths. It deliberately denies one watermark request and expects the existing reader to stay available. Long readings allow vertical scrolling with fixed controls and a down button. To retest the published shell, supply `B1_PUBLIC` pointing to a local snapshot of published runtime files. Release the new shell through the normal reading deployment pipeline. Keep the previous course revision available for a shell rollback.
