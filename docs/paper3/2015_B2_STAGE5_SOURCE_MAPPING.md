# 2015 B2 Stage 5 source mapping

This ledger maps every currently learner-facing Stage 5 step to the 2015 paper authority and the supplied canonical full-marks-target models. The detailed writer/reader/purpose/content/source task-brief panel and its five analysis steps per task were removed from the learner interface at the user's direction; the structured brief remains machine-readable only for evidence and answer-field integrity.

| Step ID | Task | Learner action | Primary authority | Evidence route |
| --- | --- | --- | --- | --- |
| `stage5-a-plan` | A | Write independent plan | Internal task contract and confirmed A ledger | learner-authored; no model text |
| `stage5-a-draft-check` | A | Draft and check | QAB p.1; A checklist | non-empty independent draft required |
| `stage5-b-plan` | B | Write independent plan | Internal task contract and confirmed B ledger | learner-authored; no model text |
| `stage5-b-draft-check` | B | Optional draft review | QAB p.3; B model/checklist evidence | no draft gate; pending approval and exact weights checked |
| `stage5-c-plan` | C | Write independent plan | Internal task contract and confirmed C ledger | learner-authored; no model text |
| `stage5-c-draft-check` | C | Optional draft review | QAB p.5; C model/checklist evidence | no draft gate; no direct quotation or sensational language |

After the six preparation steps, the approved walkthrough contains 28 canonical model units (A 9, B 12, C 7), 63 exact source-visit steps and 63 explicit source-return steps. Every model unit and source route is defined in `super-curation-stage5-data.js` and browser-verified against its stable evidence IDs.

## Machine-readable companions

- `paper3/2015-b2/stage5-task-briefs.json`: exact task contracts and source inventories.
- `paper3/2015-b2/stage5-content-ledger.json`: 225 Stage 3/4 source units with stable IDs, task ownership, confirmed/rejected state, paraphrase requirements, model-usage audit, risk and copy warnings.
- `paper3/2015-b2/stage4-evidence-ledger.json`: original Stage 4 provenance retained without mutation.
- `paper3/2015-b2/stage3-cue-ledger.json`: original cue endpoints and rejected alternatives retained without mutation.

## Canonical model mapping

`docs/paper3/2015_B2_Full_Marks_Target_Model_Essays.md` is the repository authority copy of the supplied Version 1.0 canonical set dated 12 November 2026. `modelAuthority.approved` is `true`. Runtime reconstruction of Tasks 8, 9 and 10 is normalized and compared exactly with that Markdown in the focused browser test. The model is freely accessible with an empty or non-empty learner draft and never overwrites learner writing.
