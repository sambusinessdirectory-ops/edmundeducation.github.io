# 2016 B2 Super Curation — Stage 5 Task Contracts

Status: local implementation review. Baseline: `d434c49d800bb289b031609f696e857373128648`.

## Task A · Task 8

- Native answer fields: `#2016-b2-11-response`, `#2016-b2-12-continuation`
- Genre and audience: formal email to Ms Ip Lai Ping
- Target: about 120 words
- Required content: loan request and exhibition; qualified value/condition; glass cover; staff training; insurance during transport/display; delivery/return costs; trained movers; permission to photograph for museum posters.
- Model integrity: 9 learner-facing units, 14 mapped source visits and 14 paired returns (the opening 37-step segment of the unified journey).

## Task B · Task 9

- Native answer fields: `#2016-b2-13-response`, `#2016-b2-14-continuation`
- Genre and audience: public museum website description
- Target: about 150 words
- Required content: discovery; 2015 brick-by-brick reconstruction; 1990 village submergence; village farming/cultural facts; kitchen-cupboard survival story; public-facing close.
- Optional human-interest evidence: Mrs Wang's 1990 move to Fanling, initial difficulty adapting, and continuing Wang Chung relationships. These are valid but non-mandatory; unrelated Fanling biography remains noise.
- Model integrity: title plus 10 sentence units, 15 mapped source visits and 15 paired returns (the next 40-step segment of the unified journey).

## Task C · Task 10

- Native answer fields: `#2016-b2-15-response`, `#2016-b2-16-continuation`
- Genre and audience: formal report main section for the Museum Board
- Target: about 200 words
- Required content: smoking problem/incident/consequence/approved announcement; school-group engagement/safety/supervision and confirmed staff split; signage incident, survey conclusion, and size/colour recommendations.
- Model integrity: 3 headings and 13 sentence units, 20 mapped source visits and 20 paired returns (the final 56-step segment of the unified journey).

Every stage is directly accessible. Entering Stage 5 projects all reached annotations from Stages 1–4 without requiring click-through. Stage 5 is one continuous 133-step journey in the fixed order Task A → Task B → Task C: 35 model units, 49 explicit source visits and 49 paired returns. It has one cursor, one `1/133…133/133` counter, one step selector and one saved position; there are no task tabs or task-local progress flows. Reaching a source visit opens its movable/resizable original-source window automatically, scrolls to and marks the exact source text (or Stage 3 note), and marks the matching evidence-bank row as used. Next closes the window and returns to the same complete-model sentence. Units with no mapped evidence never open a source window. Bookmarks, completion, preview geometry and native answer text persist; schema-v1 and the incorrect schema-v2 task-local state both migrate to the corresponding schema-v3 unified step.
