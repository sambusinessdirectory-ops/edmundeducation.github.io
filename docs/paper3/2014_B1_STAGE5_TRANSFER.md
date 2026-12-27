# 2014 B1 · Answer Book transfer

The Stage 5 transfer button opens a task picker. The learner chooses the tasks and explicitly opens a new tab. The original reader retains the current task, slot, scroll position, models and answers. Closing the writing tab returns to it. The adapter has no submission endpoint. It never writes back into the Answer Book.

## Mapping

The writer collects only the native controls on the specified page, in the order below. It checks that each field occurs exactly once.

| Task | Native data-note identifiers | Writing topic ID | Active tab hash |
|---|---|---|---|
| A · Webpage | Reader page 11, QAB 30. 11-definition, 11-spider-1, 11-spider-2, 11-snake-1, 11-snake-2, 11-frog, 11-pet-1, 11-pet-2, 11-pet-3, 11-reason-1 to 11-reason-5 | `fill:paper3-2014-b1-task-5` | `#2014-b1-task-5` |
| B · Reply | QAB 31–32. 12-task6, 13-task6-cont | `fill:paper3-2014-b1-task-6` | `#2014-b1-task-6` |
| C · Report | QAB 32–33. 13-task7, 14-task7-cont | `fill:paper3-2014-b1-task-7` | `#2014-b1-task-7` |

The FAQ transfers as 14 lines, keeping blank positions. Each prose answer retains the original internal and outer whitespace of nonempty fields with one newline between pages. The adapter skips wholly blank tasks. It does not inspect model text, teaching annotations, listening notes or other fields. Recheck partially filled FAQs before final submission because the shared submission action trims outer whitespace.

## Boundary and safeguards

- `paper3/2014-b1/writing-transfer.js` exposes `EDMUND_2014_B1_WRITE_TRANSFER.open` for a trusted click. Only that action checks availability and resolves topic IDs through `paper3-writing-topics.mjs`.
- The student identity follows the signed-in system navigation session or the Paper 3 / Writing student session. The owner is the student ID with the same name fallback as the shared bridge. An absent identity blocks account transfer. No token or text appears in the destination URL.
- The bridge key is `edmund-paper3-writing-v1:<owner>:<topic ID>`. The selected draft has `dirty: true`, preserving it during a remote refresh. Conflicting drafts start unchecked, pending submissions remain protected, and the transfer stops if the account, answer or stored draft changed during selection.
- The production destination `dse-paper3-analysis.html` restores the account and invokes `mountPaper3Writing` for the hash-selected task. The shared bridge owns its separate explicit submission action. Mounting the automatic writing reader in the QAB could overwrite answers on a reverse fill, so this adapter only passes text in one direction.
- Reference points are the 2025 reader module in `paper3/2025-b2/index.html`, sections 16–19 in `2025_B2_Super_Curation_Line_by_Line.md`, and the current shared bridge and topics. This B1 mapping is specific to the 2014 native page IDs.

## Local verification

`node tools/serve-2014-b1.mjs` serves the preview on 127.0.0.1 port 8914. Set PORT to choose another port. Its loopback-only writing route mounts the original shared bridge as a read-only preview with an isolated owner, no login token, and network connections disabled. No changes to the production writing system are required.

Run `node tools/test-2014-b1-transfer.mjs` with Playwright available. The test uses an ephemeral port, the real worksheet and writing consumer, and rejects external traffic. It passed for individual tasks, all tasks together, empty input, exact line breaks, conflicting drafts, stale updates, unavailable resources and missing credentials. The test binds a dedicated trigger to the adapter to isolate transfer checks from navigation. No live login or actual submission was attempted.
