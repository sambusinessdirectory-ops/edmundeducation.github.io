# 2016 B2 Part 2 Source Mapping

This manifest maps every Stage 2 stable ID to its source heading. It is intentionally separate from the reusable controller.

| Stable ID | Source page | DOM selector | Initial state | Cross-task / exclusion audit |
|---|---|---|---|---|
| `p2-category-staff-manual` | Data File p.4 | `#page-4 .museum-email > h2:nth-of-type(2)` | A | A only |
| `p2-category-staff-minutes` | Data File p.5 | `#page-5 .museum-minutes > h2` | C | Later A+C |
| `p2-category-ip-email` | Data File p.6 | `#page-6 .museum-email > h2` | A | A only |
| `p2-category-whatsapp` | Data File p.7 | `#page-7 .museum-whatsapp > h2` | B | Later B+C; plough photo does not justify A |
| `p2-category-resident-interview` | Data File p.8 | `#page-8 .museum-interview > h2` | B | B only; later Fanling material is distractor content |
| `p2-category-news-article` | Data File p.9 | `#page-9 .museum-news-survey > h2:nth-of-type(1)` | B | B only |
| `p2-category-visitor-survey` | Data File p.9 | `#page-9 .museum-news-survey > h2:nth-of-type(2)` | C | C only |
| `p2-category-oconnor-email` | Data File p.10 | `#page-10 .museum-email > h2` | C | C only; complainant judgments remain attributed |
| `p2-category-note-sheet` | Data File p.3 | `#page-3 .conference-notes > h2` | Uncertain | Later mixed A+B; no page-level answer reveal |
| `p2-category-note-museum-directions` | Data File p.3 | `#page-3 .notes-form-body > h3:nth-of-type(1)` | Not A/B/C | Exclude from all writing tasks |
| `p2-category-note-farmhouse-village` | Data File p.3 | `#page-3 .notes-form-body > h3:nth-of-type(2)` | B | B only |
| `p2-category-note-dr-jones-talk` | Data File p.3 | `#page-3 .notes-form-body > h3:nth-of-type(3)` | Not A/B/C | Exclude from all writing tasks |
| `p2-category-note-plough` | Data File p.3 | `#page-3 .notes-form-body > h3:nth-of-type(4)` | A | A only |

The inventory and runtime data must remain in this exact order. Automated tests audit uniqueness, target existence, initial/final task subsets, page-9 separation, and both explicit exclusions.
