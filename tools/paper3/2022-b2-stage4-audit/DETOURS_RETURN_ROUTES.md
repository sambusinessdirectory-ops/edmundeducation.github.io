# 2022 B2 Stage 4 detour and return routes

| Route ID | Origin | Destination | Why the detour is required | Exact return source | Status |
| --- | --- | --- | --- | --- | --- |
| 2022-route-p9-email-to-p10-attachment | p9-email | p10-attachment | The residents explicitly attach the 2015 news story as evidence for their safety concern. | p9-email | required |
| 2022-route-p11-minutes-to-p9-email | p11-minutes | p9-email | Item 1 evaluates the concerns raised by the Residents’ Association. | p11-minutes | required |
| 2022-route-p11-minutes-to-p5-blog | p11-minutes | p5-blog | Item 2 distributes and evaluates the Emily Plays travel blog. | p11-minutes | required |
| 2022-route-p11-minutes-to-p8-survey | p11-minutes | p8-survey | The committee directs readers to the most recent customer survey before reaching its final neon-focus decision. | p11-minutes | required |

Each runtime route must preserve the exact origin step ID and source scroll position, avoid duplicate evidence, and restore the progressive-reveal boundary on return.
