# 2015 DSE Paper 3 B2 · Stage 4 detours and returns

| Originating step | Origin | Destination | Destination DOM target | Visit step | Return step | Why |
|---|---|---|---|---|---|---|
| `2015-data-skype-chat-did-starsky-get-in-touch` | `skype-chat` | `anca-email` | `#page-6 .bubble-email > h2` | `2015-data-skype-chat-did-starsky-get-in-touch--route-visit` | `2015-data-skype-chat-did-starsky-get-in-touch--route-return` | Return to Anca’s reply to verify the still-unresolved venue questions. |
| `2015-data-skype-chat-wants-to-know-weight` | `skype-chat` | `equipment-email` | `#page-9 .bubble-gossip > h2:nth-of-type(2)` | `2015-data-skype-chat-wants-to-know-weight--route-visit` | `2015-data-skype-chat-wants-to-know-weight--route-return` | Return to the already-read equipment table for the exact over-40kg items. |
| `2015-data-skype-chat-i-ll-send-you-an-email-now` | `skype-chat` | `equipment-email` | `#page-9 .bubble-gossip > h2:nth-of-type(2)` | `2015-data-skype-chat-i-ll-send-you-an-email-now--route-visit` | `2015-data-skype-chat-i-ll-send-you-an-email-now--route-return` | Return to the already-read email produced by this promise and continue with its exact table evidence. |
| `2015-data-gossip-week-mad-mark` | `gossip-week` | `skype-chat` / `2015-data-skype-chat-mark-s-a-good-kid` | `#page-8 .bubble-skype + exact phrase` | `2015-data-gossip-week-mad-mark--route-visit` | `2015-data-gossip-week-mad-mark--route-return` | Compare the magazine’s violent framing with Malcolm’s already-read attributed character evidence. |
| `2015-data-uk-news-transcript-he-falls-over` | `uk-news-transcript` | `gossip-week` / `2015-data-gossip-week-pushed-me-over` | `#page-9 .gossip-sheet + exact phrase` | `2015-data-uk-news-transcript-he-falls-over--route-visit` | `2015-data-uk-news-transcript-he-falls-over--route-return` | Compare Mark’s account with the already-read attributed Gossip Week allegation. |

All five detours point backward to evidence already read. Every return restores the exact originating evidence unit, and evidence remains keyed by stable unit ID so revisits cannot duplicate bank entries.
