# Conversations in Eddy’s Mansion

## Playing

Walk up to a friend in character view. Try meeting Phoebe in the Grand Hall. Their greeting stays for three seconds. The eyes close over 0.10 s, hold for one second and reopen over 0.14 s. Moving away, starting a conversation or switching views clears the bubble early. Stay a little longer to catch a passing thought. Use Settings → Greetings & thoughts to quiet automatic lines. A deliberate conversation stays available.

Press **E**, tap the prompt or tap the nearby friend. When several actions overlap, use **Q** or the three dots. The friends turn towards each other. Pick one of three replies with a tap, **1–3** or the arrows and **Enter**. Read the response, then choose **再聊聊** to stay or **待會見** to leave. **Esc** and the close button also leave. The character selection shortcuts resume when you leave.

走到朋友身邊，按 **E** 或輕點朋友，就能聊聊天。每次有三個選項，沒有標準答案。想多聊一會兒就選「再聊聊」，想繼續逛大宅就選「待會見」。附近有好幾樣東西可以互動時，按 **Q** 或點「⋯」就能查看。想靜一靜，可以在設定裡關掉「Greetings & thoughts」，還是能主動找朋友說話喔。

## Conversation catalogue

| Kind | Per friend | All five | How it works |
| --- | ---: | ---: | --- |
| Greetings | 62 | 310 | Everyday, daypart, current activity and visitor |
| Passing thoughts | 83 | 415 | Observations, wordplay, rooms and seasons |
| Short facts | 20 | 100 | A subset of the 103 automatic thought cards per friend |
| Personal exchanges | 25 or 26 | 126 | Three replies, with a different answer to each |
| Two-decision episodes | 85 | 425 | Each situation has five voice variants. The ending recalls the first decision |
| Three-decision stories | 1 | 5 | One dedicated story tree per friend, each with 27 paths |

The 556 conversation starters include all speaker variants. The 126 personal exchanges include two for each of the 20 directed pairings. The three depths yield 378, 3,825 and 135 completed routes respectively. That gives 4,338 possible paths, some of which share words. The text audit counts 7,982 distinct complete strings across dialogue, ambient lines and player choices.

## Voice and branching

Use everyday Traditional Chinese and give each line a reason to be spoken here. Keep the player's replies short, with three different intentions. A quiet answer deserves a response as thoughtful as the funny one. Avoid grading feelings, punishing hesitation or claiming knowledge about a student. The experience is self-contained. No model service, microphone or account is needed for dialogue.

- **Eddy** often gets carried away. Let him notice an absurd detail, then catch himself. His surprise menu starts with three buttons.
- **Phoebe** turns curiosity into a plan and makes room for a change of mind. Her two maps show different versions of the house.
- **Noir** notices tiny clues. Leave space for a dry aside or a small act of kindness. Listen for three footsteps and a pause.
- **Celeste** leaves room for silence. Give her a tactile detail, a careful question and the occasional gentle joke. Her letter is addressed to whoever needs it today.
- **Elsie** follows an idea through a drawing, a sound or a fresh discovery. Help her investigate a mark in a notebook.

The speaker is the friend being approached. Swap control to hear the exchange from the other side. The player can sit and talk, keep a drink in hand or chat after a sip. Someone asleep or in the middle of getting up needs a moment. Chat does not dismiss a lesson in progress.

## Implementation

- `src/talk.js` arbitrates the bubble and dialogue, the proximity scan and keyboard focus. A candidate must be visible to the game, within 2.05 m horizontally, less than 0.72 m apart vertically, in the same room, with a clear line between the actors. The scanner runs at most once per 110 ms under normal play. Opening a chat rechecks eligibility. Automatic speech also checks the head projection.
- A greeting gets a 55 s per-visitor cooldown. Walking out beyond 2.60 m resets the entry boundary. The first thought is eligible after 8.9–13.1 s. Further thoughts are spaced by 26–44 s and depend on a quiet idle moment. They stay visible for 4.4–7.3 s, based on length. Automatic speech waits for other UI and the player's typed line. After a chat, the visitor gets a 60 s greeting cooldown.
- `src/engine.js`, `src/life.js` and `src/rest.js` handle the turn, camera, eyelids and return to the room. Seated characters keep their seat. `src/living.js` keeps competing actions available. `src/living.css` uses individual colours and the crests from `src/speech.js`.
- `src/tales/deck.js` filters for speaker, visitor, location, activity and local clock. It favours fresh personal material. A speaker draws eligible cards without replacement before recycling the oldest quarter. Recent topics and the last 35 story IDs help space similar episodes across speakers when alternatives exist.
- The browser keeps the toggle and a bounded list of card IDs in local preferences. It does not save choices, transcripts, typed speech or mood. When storage is unavailable the rotation continues in memory. No conversation request goes to the study service. Existing study bookmarks and assignments remain separate.

## Editing

Files in `src/tales/` are UTF-8. Do not enter a literal pipe in a line. A label such as `hi:morning` or `pair:Phoebe` limits eligibility. A daypart uses the device clock. Roles in a five-way field always run Eddy, Phoebe, Noir, Celeste, Elsie.

1. In `air.js`, add a greeting to a row beginning with `hi`. Use `fact` for a short verifiable fact or a topical label for a thought. Separate full lines with pipes.
2. In `portraits.js`, use a label, the opening and three alternating choice/response pairs. A visitor-specific scene belongs in the speaker's block. Update the count test if intentionally adding more pair exchanges.
3. In `episodes.js`, enter the label, five slash-separated anchors, opening, three choice/response pairs, the follow-up question, then three final choice/response pairs. The at sign inserts the speaker's anchor. An asterisk recalls the first choice. A tilde after a first choice supplies a shorter reference. Five slash-separated alternatives inside 〔 〕 give each speaker a separate line. Read every substitution aloud in context.
4. In `serials.js`, put one node on each row. The first field is its ID, the second the spoken line. Follow it with three choice/answer pairs. A greater-than sign before an ID links to the next node. Each story starts at `start`. Use a blank line between stories.
5. Run the text and browser checks below. Review all changed routes and inspect the longest choices in phone portrait and landscape. For a new build, use the repository release procedure in README.md. Keeping the previous web manifest preserves earlier pages.

## Verification

Run in the worker folder with its pinned dependencies and assets present.

```sh
npm run test:dialogue
EXPORT=1 node tools/test-dialogue.mjs
npm run test:encounters
URL=http://127.0.0.1:8394/eddys-mansion/ npm run test:conversation-ui
```

The first test expands all branches, checks three distinct answers per question, validates placeholders and lengths, and exercises 5,520 contextual draws. The export writes `checks/content.json`, `checks/lines.csv` and `checks/topics.json`. In the CSV, filter by speaker and ID, then read the choice sequence in `path`. A path of 23 means the second choice followed by the third.

The encounter test launches Chromium, loads real character models from local files and injects a fixture only into that test. It checks all five eyelid rigs, camera interaction, tap and key routing, replay, exit, speech privacy, competing actions, floor separation and sleep. The last test uses the built web page, or a standalone HTML path as its first argument. Set TABLET=1 for touch and orientation checks. Set WEBKIT_PATH to a Playwright WebKit launcher to test WebKit. Browser emulation measures layout and interaction. Assess actual device performance separately.
