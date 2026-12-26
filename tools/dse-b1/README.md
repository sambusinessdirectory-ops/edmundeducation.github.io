# 2025 B1 動態精讀

In 2025 B1 practice, 完整動態精讀 opens all 21 questions without an answer requirement. It starts at Q22 with an optional jump to the last saved step. 選題 jumps to a question, and 上一題, 下一題 and 連播 cross question boundaries without closing the player. The entry is hidden and disabled in full exams.

互動推理 starts with 32 activities. Tap a clue or make a prediction, or use 看示範 to watch the explanation directly. The whole-paper counter opens the list of 32 activities. 詳解 opens the corresponding step of the long lesson, and 返回推理 restores the activity and any partial selections. The 逐題圖解 tab starts the full 367-step route. It keeps the original per-question counter, whole-paper progress line and saved position. The two routes save progress separately. The other tabs provide the shared 85 passage steps, current exam question and complete book.

The individual 動態精讀 and 查看答案 · 深度研讀 buttons still require a completed question. Opening the player from the reader preserves its page, search and scroll position. The whole-course path leaves attempts untouched and omits the personal answer comparison. In-lesson choices are ungraded. Progress is local to the account and revision, with a separate key for the whole course.

On first visiting each question during a walkthrough, obtain a verified playback code for that question before switching the visible lesson. Reuse it on revisits within the same opening. If the request fails, keep the previous marked lesson on screen and pause continuous playback. The student can retry or close the player.

## Source and teaching structure

- Begin with an unmarked source and a reading task. On a prediction or 看示範, follow the source words through to the conclusion. 重播推理 repeats the explanation and keeps the prediction. The transport replay button resets the activity for a fresh attempt. Shorter screens put the task before the passage.
- Source sentences in `reading-motion/evidence.mjs` use the original paragraph and sentence indices. Check both excerpt boundaries, the matched words and the passage button. Shortened excerpts use ellipses and link to the complete bilingual context. A verbatim transfer must originate in the exam. A gloss or an inference needs its own label and explanation.
- `reading-motion/study.mjs` links each detailed step to its activity. In 114 worked examples, 184 excerpt links open the exact line in the original paragraph. Students can return to the same step. Update the indices in this module alongside any change of step order.
- Run `node tools/dse-b1/build.mjs --audit "$X/coordinates.json"` to export the step, activity, page and source map. The build checks the matched words, translated lines, early reveals, targets and source sections before staging. Changes to the presentation alone leave the published course hash unchanged.

- The plans in `reading-motion/field.mjs` use the existing question numbers. Each activity records the matching zero-based long step, title, one-based passage paragraph and optional number of selections. The step supplies the printed page, and the original result supplies the answer text. Check these links when changing step order or course revision. Keep the short explanations distinct from the author's original text.
- Pick a visual operation that solves the particular problem. Examples include tracing a menu choice from a verb, matching a definition to the exam pictures, reversing the direction of teaching and restoring chronology. Each prediction stays in the player. The unassisted path and continuous playback must always reach the same explanation. Preserve the next-step lock, replay and reduced motion.
- `artwork.mjs` draws the illustrations. `motion.mjs` measures positions before starting animations, so a word can travel from its source to the matching gap. Final evidence is part of the rendered document and remains readable with animation disabled. `field.css` handles the interactive stage and the specialised layouts for comparisons and speech in the full route.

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

The tests run against loopback with a simulated session and no student writes. The CDN flag fetches the real content-addressed file. The browser suite checks all 32 predictions and demonstrations, real-time controls, and the original lesson, passage and source views. It uses reduced motion for exhaustive navigation across six viewport sizes and checks the book links and return paths. It deliberately denies one watermark request and expects the existing reader to stay available. Long readings allow vertical scrolling with fixed controls and a down button. To retest the published shell, supply `B1_PUBLIC` pointing to a local snapshot of published runtime files. Release the new shell through the normal reading deployment pipeline. Keep the previous course revision available for a shell rollback.

## 2023–2025 A, B1 and B2

The other eight courses live under `lessons/`. Each year and section has a question file and a passage guide. Each activity supplies its method, prompt, one-based paragraph and verbatim pins, options, zero-based keys, explanation and answer. Ordered keys define the demonstration order. `@image` uses the original image. The guide records each printed reference independently. The pairs file aligns sentence counts for passages with different English and Chinese punctuation.

The full route opens from practice without a submission. A question's own entry still checks the answer requirement. Only a verified mark can open a chapter. Whole-paper 原書精讀 includes all material from page 2 onward. Select the current source page to jump, or expand 核對原書全文 to compare the unedited extracted text with its typeset version. Each chapter points to its original pages, including both references for 2025 A Q15. The original reader retains covers and supplements. The two 2023 A Q7 images are the printed tables immediately after lines 4 and 1 of pages 102 and 107 respectively.

Use a staging folder outside the site that already contains the previously deployed immutable files. Run both builders before the single Cloudflare deployment. Validate all hashes before activating the new site. The existing `build.mjs` entry without flags checks all nine on CI.

```sh
node tools/dse-b1/build.mjs --stage "$X/release"
node tools/dse-b1/build-nine.mjs --stage "$X/release"
node tools/dse-b1/build-nine.mjs --report "$X/coordinates.json"
node tools/dse-b1/build.mjs --audit "$X/pilot.json"
node tools/dse-b1/test-library.cjs --both
```

Apply the section migration after the pilot migration. Use `--cdn` with the browser tests to verify the immutable files. Any new lesson data changes the section hash. When releasing changes, bump the version on the sections import and the affected shell imports together. Never edit the original books to fit an exercise. Record source discrepancies in library.mjs, cite both references and label extra teaching separately. Roll back the reader by reverting the site release with both sets of course data still staged. The section RPC is additive and leaves the B1 RPC intact.
