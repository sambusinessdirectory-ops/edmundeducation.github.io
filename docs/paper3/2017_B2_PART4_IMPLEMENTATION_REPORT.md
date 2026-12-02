# 2017 B2 Part 4 · Implementation, Audit and Test Report

## Outcome

Stage 4 is implemented as an independently derived, 240-step evidence-curation flow. The former first 78 Situation, listening-sheet and Boss Letter source units are not reread as Fact File units because Stages 1-3 already handle them. The active path follows complete Task A document sources, three explicit Task A podcast-argument readings, the Task A cumulative review, complete Task B document sources, six explicit Task B podcast-argument readings, the Task B cumulative review, and complete Task C document sources. It progressively reveals exact authored ranges, transfers each podcast argument only when its Stage 4 reading step is reached, permits only backward detours to already-read evidence, preserves stable source IDs, and stops at an aggregate final audit.

## Classification revisions

| Source | Part 2 original | Stage 4 revised | Result |
|---|---|---|---|
| `df-cover` | administrative | not bank evidence | confirmed |
| `df-situation` | A + B + C | A + B + C | confirmed |
| `df-contents` | administrative | not bank evidence | confirmed |
| `df-listening-sheet` | A + B | A + B | confirmed |
| `df-norman-instructions` | A + B + C | A + B + C | confirmed |
| `df-flora-extract` | B | B | obsolete / later update |
| `df-concept-email` | A | A | confirmed |
| `df-concept-plan` | A | A | obsolete / later update |
| `df-mariana-profile` | C | C | confirmed |
| `df-mari-email` | A | A | confirmed |
| `df-ripple-email` | A | A | confirmed |
| `df-norman-query` | A | A | obsolete / later update |
| `df-alison-reply` | A | A | confirmed |
| `df-forwarding-email` | A | A | confirmed |
| `df-skype-chat` | A | A | confirmed |
| `df-real-estate-article` | B | B + C | confirmed |
| `df-team-minutes` | C | C | confirmed |

## Obsolete, rejected and update-sensitive units

- `2017-fact-012-part-b` — “Part B” — Type 6; 不寫入答案
- `2017-fact-013-situation` — “Situation” — Type 5; 只作指路 · requires later check
- `2017-fact-017-dpp-is-currently-working-on-two-projects` — “DPP is currently working on two projects” — Type 5; 只作指路 · requires later check
- `2017-fact-018-the-jade-islands-which-have-recently-been-completed` — “the Jade Islands, which have recently been completed” — Type 6; 不寫入答案 · requires later check
- `2017-fact-019-the-golden-flower-island-development-which-is-in-the-plann` — “the Golden Flower Island development, which is in the planning process” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-020-you-will-now-listen-to-a-radio-panel-show-called-business-` — “You will now listen to a radio panel show called Business Matters” — Type 5; 只作指路 · requires later check
- `2017-fact-021-with-host-charlie-meadows` — “with host Charlie Meadows” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-022-appearing-on-the-show-are-norman-kwok-and-ann-lam-from-the` — “Appearing on the show are Norman Kwok and Ann Lam from the environmental group Green Treasure.” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-023-before-the-recording-is-played-you-will-have-five-minutes` — “Before the recording is played, you will have five minutes ...” — Type 6; 不寫入答案
- `2017-fact-024-complete-the-tasks-by-following-the-instructions-in-the-qu` — “Complete the tasks by following the instructions in the Question-Answer Book and on the recording.” — Type 5; 只作指路 · requires later check
- `2017-fact-026-as-you-listen-you-can-make-notes-on-page-3-of-the-data-fil` — “As you listen, you can make notes on page 3 of the Data File.” — Type 6; 不寫入答案
- `2017-fact-027-you-now-have-five-minutes-to-familiarise-yourself-with-the` — “You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File.” — Type 6; 不寫入答案 · requires later check
- `2017-fact-028-listening-note-taking-sheet-for-the-radio-panel-show-busin` — “Listening note-taking sheet for the radio panel show Business Matters” — Type 5; 只作指路 · requires later check
- `2017-fact-029-facts-about-the-jade-islands` — “Facts about the Jade Islands” — Type 5; 只作指路 · requires later check
- `2017-fact-030-problems-with-the-jade-islands` — “Problems with the Jade Islands” — Type 5; 只作指路 · requires later check
- `2017-fact-031-golden-flower-adventure-mall` — “Golden Flower Adventure Mall” — Type 5; 只作指路 · requires later check
- `2017-fact-032-issues-concerning-golden-flower-island` — “Issues concerning Golden Flower Island” — Type 5; 只作指路 · requires later check
- `2017-fact-033-email-from-norman-kwok-to-gehry-zhang-8-april` — “Email from Norman Kwok to Gehry Zhang, 8 April” — Type 5; 只作指路 · requires later check
- `2017-fact-035-sent-sat-8-april-9-05am` — “Sent: Sat 8 April 9:05AM” — Type 6; 不寫入答案
- `2017-fact-038-to-provide-them-with-feedback-on-their-initial-concept-pla` — “to provide them with feedback on their initial concept plan” — Type 5; 只控制語氣／格式 · replaces earlier
- `2017-fact-040-indicating-which-features-our-staff-say-to-keep` — “indicating which features our staff say to keep” — Type 1; 合併寫入 · replaces earlier · requires later check
- `2017-fact-041-and-which-not-to-keep-from-the-initial-concept-plan` — “and which not to keep from the initial concept plan” — Type 1; 合併寫入 · replaces earlier · requires later check
- `2017-fact-042-also-summarise-their-opinions-regarding-how-they-would-lik` — “Also, summarise their opinions regarding how they would like to develop the features” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-043-second-write-up-an-overview-of-what-dpp-has-done-in-hong-k` — “Second, write up an overview of what DPP has done in Hong Kong to protect the environment” — Type 5; 只控制語氣／格式 · requires later check
- `2017-fact-045-what-we-are-doing-to-protect-the-orchids-and-the-butterfli` — “what we are doing to protect the orchids and the butterflies on Golden Flower Island” — Type 2; 合併寫入 · requires later check
- `2017-fact-049-write-the-invitation-to-ms-tse` — “write the invitation to Ms Tse” — Type 5; 只控制語氣／格式 · requires later check
- `2017-fact-050-explaining-what-her-role-will-be` — “explaining what her role will be” — Type 3; 合併寫入 · requires later check
- `2017-fact-052-she-apparently-often-rejects-invitations-like-this` — “She apparently often rejects invitations like this” — Type 4; 只保留結論 · replaces earlier
- `2017-fact-055-golden-dragon-tail-butterfly` — “Golden Dragon Tail Butterfly” — Type 5; 只作指路 · requires later check
- `2017-fact-058-the-only-known-species-in-south-china-that-pollinates-the-` — “the only known species in South China that pollinates the extremely rare Splash of Gold Orchid” — Type 2; 獨立寫入 · replaces earlier
- `2017-fact-060-only-half-of-this-island-has-been-designated-as-a-nature-p` — “Only half of this island has been designated ... as a nature park” — Type 5; 只用來判斷證據狀態 · replaces earlier · requires later check
- `2017-fact-062-development-is-therefore-only-restricted-in-that-part-of-t` — “Development is therefore only restricted in that part of the island.” — Type 4; 只用來判斷證據狀態 · requires later check
- `2017-fact-064-let-s-hope-common-sense-prevails` — “Let's hope common sense prevails” — Type 6; 不寫入答案
- `2017-fact-065-email-from-norman-kwok-to-activities-and-engineering-teams` — “Email from Norman Kwok to Activities and Engineering Teams, 2 March” — Type 5; 只作指路 · replaces earlier
- `2017-fact-067-and-your-thoughts-on-how-to-develop-the-features` — “and your thoughts on how to develop the features” — Type 5; 只作指路 · requires later check
- `2017-fact-068-to-gehry` — “to Gehry” — Type 5; 只作指路 · requires later check
- `2017-fact-069-by-31-march` — “by 31 March” — Type 6; 不寫入答案
- `2017-fact-070-overall-jungle-setting-and-labelled-concept` — overall jungle setting and labelled concept — Type 5; 只作指路 · requires later check
- `2017-fact-071-waterfall` — waterfall — Type 1; 合併寫入 · requires later check
- `2017-fact-072-castle` — “Castle” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-074-40-metres-beside-the-waterfall` — “40 metres” beside the waterfall — Type 1; 合併寫入 · requires later check
- `2017-fact-077-born-22-june-1995-aged-21` — “Born: 22 June, 1995 (aged 21)” — Type 6; 不寫入答案
- `2017-fact-078-occupation-singer-musician-actress` — “Occupation: singer, musician, actress” — Type 4; 不寫入答案 · requires later check
- `2017-fact-082-mariana-is-a-keen-swimmer` — “Mariana is a keen swimmer” — Type 3; 獨立寫入 · replaces earlier
- `2017-fact-087-love-their-concept-so-far` — “Love their concept so far.” — Type 4; 只保留結論 · replaces earlier
- `2017-fact-089-tell-them-to-drop-the-castle` — “Tell them to drop the castle” — Type 1; 合併寫入 · replaces earlier · requires later check
- `2017-fact-091-including-ziplines-over-the-swimming-pool` — “including ziplines over the swimming pool” — Type 1; 獨立寫入 · replaces earlier
- `2017-fact-094-email-from-ripple-wu-to-gehry-zhang-29-march` — “Email from Ripple Wu to Gehry Zhang, 29 March” — Type 5; 只作指路 · replaces earlier · requires later check
- `2017-fact-096-sent-wed-29-march-3-18pm` — “Sent: Wed 29 March 3:18PM” — Type 6; 不寫入答案 · requires later check
- `2017-fact-098-hey-gehry` — “Hey Gehry” — Type 6; 不寫入答案
- `2017-fact-099-their-initial-concept-plan-is-definitely-in-line-with-what` — “Their initial concept plan is definitely in line with what we had discussed initially, i.e. a jungle theme.” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-100-i-agree-with-mari-about-the-castle` — “I agree with Mari about the castle.” — Type 4; 只保留結論 · replaces earlier
- `2017-fact-101-since-when-are-there-castles-in-a-jungle` — “Since when are there castles in a jungle?!” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-103-plus-the-sailing-ship-can-t-really-fit-both-restaurants-an` — “Plus, the sailing ship can’t really fit both restaurants and shops really when you think about it practically, can it?” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-104-so-i-d-say-take-out-the-shops` — “So I’d say take out the shops.” — Type 1; 合併寫入 · replaces earlier
- `2017-fact-105-as-for-the-swimming-pool-idea-yes-i-agree-with-mari` — “As for the swimming pool idea, yes, I agree with Mari.” — Type 4; 只保留結論 · requires later check
- `2017-fact-106-and-the-pool-worked-a-treat-there` — “and the pool worked a treat there.” — Type 4; 只保留結論 · requires later check
- `2017-fact-111-email-from-norman-kwok-to-gehry-zhang-6-april` — “Email from Norman Kwok to Gehry Zhang, 6 April” — Type 5; 只作指路 · requires later check
- `2017-fact-112-to-gehry-zhang-from-norman-kwok-2` — “To: Gehry Zhang” / “From: Norman Kwok” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-113-sent-thurs-6-april-11-12am` — “Sent: Thurs 6 April 11:12AM” — Type 6; 不寫入答案 · requires later check
- `2017-fact-114-subject-fw-re-highland-adventure-centre` — “Subject: FW: Re: Highland Adventure Centre” — Type 5; 只作指路 · requires later check
- `2017-fact-115-dear-gehry` — “Dear Gehry” — Type 6; 不寫入答案
- `2017-fact-116-this-is-pertinent-to-the-document-you-re-preparing-for-the` — “This is pertinent to the document you’re preparing for the meeting with Manu Architects next Monday.” — Type 5; 只作指路 · requires later check
- `2017-fact-117-norman` — “Norman” — Type 6; 不寫入答案
- `2017-fact-118-to-norman-kwok-from-alison-lo` — “To: Norman Kwok” / “From: Alison Lo” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-119-sent-wed-5-april-2017-1-56pm` — “Sent: Wed 5 April 2017 1:56PM” — Type 6; 不寫入答案 · requires later check
- `2017-fact-120-subject-re-highland-adventure-centre` — “Subject: Re: Highland Adventure Centre” — Type 5; 只作指路 · requires later check
- `2017-fact-121-dear-norman` — “Dear Norman” — Type 6; 不寫入答案 · requires later check
- `2017-fact-124-at-that-height-the-clouds-did-not-form-as-they-had-previou` — “At that height, the clouds did not form as they had previously.” — Type 1; 合併寫入 · requires later check
- `2017-fact-126-from-our-team-s-perspective-all-the-features-proposed-in-m` — “From our team’s perspective, all the features proposed in Manu Architects’ initial concept plan and in our staff’s suggestions are definitely all practical.” — Type 1; 獨立寫入 · replaces earlier
- `2017-fact-128-to-alison-lo-from-norman-kwok` — “To: Alison Lo” / “From: Norman Kwok” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-129-sent-wed-5-april-2017-1-14pm` — “Sent: Wed 5 April 2017 1:14PM” — Type 6; 不寫入答案 · requires later check
- `2017-fact-130-subject-highland-adventure-centre` — “Subject: Highland Adventure Centre” — Type 5; 只作指路 · requires later check
- `2017-fact-131-dear-alison` — “Dear Alison” — Type 6; 不寫入答案
- `2017-fact-132-as-you-may-have-heard-i-was-ambushed-by-that-ann-lam-from-` — “As you may have heard I was ambushed by that Ann Lam from Green Treasure on Business Matters on the radio this morning.” — Type 5; 只作指路 · requires later check
- `2017-fact-133-such-a-nasty-woman` — “Such a nasty woman!” — Type 6; 不寫入答案
- `2017-fact-134-she-was-going-on-about-that-highland-adventure-centre-in-t` — “She was going on about that Highland Adventure Centre in the UK that caused us all the headaches a couple of years back.” — Type 5; 只作指路 · requires later check
- `2017-fact-135-norman-original-email-signature` — “Norman” (original email signature) — Type 6; 不寫入答案 · requires later check
- `2017-fact-137-thursday-april-6-2017` — “Thursday, April 6, 2017” — Type 6; 不寫入答案
- `2017-fact-141-and-i-was-thinking-of-a-better-recommendation-to-include` — “And I was thinking of a better recommendation to include.” — Type 5; 只作指路 · requires later check
- `2017-fact-142-great` — “Great!” — Type 6; 不寫入答案
- `2017-fact-144-well-they-didn-t-only-have-a-swimming-pool-in-this-mall-th` — “Well, they didn’t only have a swimming pool in this mall. They had the swimming pool right next to the aquarium!!” — Type 1; 獨立寫入 · replaces earlier
- `2017-fact-145-i-kid-you-not` — “I kid you not.” — Type 6; 不寫入答案
- `2017-fact-148-brilliant-eh` — “Brilliant eh?” — Type 6; 不寫入答案
- `2017-fact-149-wow-that-is-amazing` — “Wow! That is amazing.” — Type 6; 不寫入答案
- `2017-fact-151-gosh` — “Gosh!” — Type 6; 不寫入答案
- `2017-fact-152-and-i-hope-you-made-the-glass-walls-thick-enough` — “And I hope you made the glass walls thick enough!” — Type 6; 不寫入答案
- `2017-fact-153-ha-ha-gehry` — “Ha ha.” (Gehry) — Type 6; 不寫入答案
- `2017-fact-154-in-fact-i-was-the-first-to-swim-in-the-pool-to-check-it-ou` — “In fact, I was the first to swim in the pool to check it out.” — Type 6; 不寫入答案
- `2017-fact-155-ha-ha-ripple` — “Ha ha.” (Ripple) — Type 6; 不寫入答案
- `2017-fact-156-and-you-weren-t-eaten-alive` — “And you weren’t eaten alive!” — Type 6; 不寫入答案
- `2017-fact-157-no-still-here` — “No still here!” — Type 6; 不寫入答案
- `2017-fact-158-great-before-gehry-s-inclusion-confirmation` — “Great!” (before Gehry’s inclusion confirmation) — Type 6; 不寫入答案 · replaces earlier
- `2017-fact-159-and-i-was-thinking-put-the-swimming-pool-under-the-waterfa` — “And I was thinking, put the swimming pool under the waterfall.” — Type 1; 獨立寫入 · replaces earlier
- `2017-fact-161-whoooosh` — “Whoooosh!!!” — Type 6; 不寫入答案
- `2017-fact-163-brilliant-you-re-on-a-roll` — “Brilliant! You’re on a roll!” — Type 6; 不寫入答案
- `2017-fact-164-any-other-great-ideas` — “Any other great ideas?” — Type 5; 只作指路 · replaces earlier
- `2017-fact-165-my-brain-s-gone-dead` — “My brain’s gone dead.” — Type 6; 不寫入答案
- `2017-fact-166-night` — “Night.” — Type 6; 不寫入答案
- `2017-fact-182-minutes-from-golden-flower-adventure-mall-team-meeting` — “Minutes from Golden Flower Adventure Mall team meeting” — Type 5; 只作指路 · requires later check
- `2017-fact-186-1-january-2019-was-suggested` — “1 January 2019 was suggested” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-187-finally-it-was-decided-that-24-december-would-be-best` — “Finally it was decided that 24 December would be best” — Type 3; 獨立寫入 · replaces earlier · requires later check
- `2017-fact-192-visual-table-label-reason` — Visual/table label: “Reason” — Type 5; 只作指路 · replaces earlier · requires later check
- `2017-fact-193-visual-table-cell-guest-of-honour-fee-reason-n-a` — Visual/table cell: guest-of-honour fee reason “n/a” — Type 6; 不寫入答案
- `2017-fact-194-guest-of-honour-fees-hk-100-000-approved` — “Guest of honour fees — HK$100,000 — approved” — Type 3; 合併寫入 · requires later check
- `2017-fact-195-horse-and-carriage-budget-disapproved` — horse and carriage budget disapproved — Type 6; 不寫入答案 · replaces earlier
- `2017-fact-201-ms-wu-pointed-out-that` — “Ms Wu pointed out that” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-202-refusing-to-accept-fees-for-a-similar-event` — “refusing to accept fees for a similar event” — Type 4; 只保留結論 · replaces earlier · requires later check
- `2017-fact-205-all-agreed-gehry-to-include-this` — “All agreed. Gehry to include this.” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-206-hi-gehry` — “Hi Gehry” — Type 6; 不寫入答案
- `2017-fact-207-i-need-you-to-write-the-following-for-me` — “I need you to write the following for me.” — Type 5; 只作指路 · requires later check
- `2017-fact-208-so-you-should-have-received-these-already` — “so you should have received these already” — Type 5; 只作指路 · replaces earlier
- `2017-fact-210-third-as-a-follow-up-to-yesterday-s-team-meeting` — “Third, as a follow up to yesterday’s team meeting” — Type 5; 只作指路 · requires later check
- `2017-fact-212-thank-you-for-all-your-hard-work` — “Thank you for all your hard work.” — Type 6; 不寫入答案
- `2017-fact-213-regards-norman` — “Regards” / “Norman” — Type 6; 不寫入答案
- `2017-fact-214-extract-from-flora-and-fauna-of-south-china-by-j-r-hartley` — “Extract from Flora and Fauna of South China by J.R. Hartley” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-217-to-mari-nakamura-ripple-wu-alison-lo-cc-gehry-zhang` — “To: Mari Nakamura; Ripple Wu; Alison Lo” / “CC: Gehry Zhang” — Type 5; 只作指路 · requires later check
- `2017-fact-219-sent-thurs-2-march-11-35am` — “Sent: Thurs 2 March 11:35AM” — Type 6; 不寫入答案
- `2017-fact-220-subject-manu-architects-initial-concept-plan` — “Subject: Manu Architects’ Initial Concept Plan” — Type 5; 只作指路 · replaces earlier · requires later check
- `2017-fact-221-dear-all` — “Dear All” — Type 6; 不寫入答案
- `2017-fact-222-thanks-for-attending-manu-architects-presentation-this-mor` — “Thanks for attending Manu Architects’ presentation ... this morning.” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-223-certainly-food-for-thought` — “Certainly food for thought.” — Type 6; 不寫入答案 · replaces earlier · requires later check
- `2017-fact-226-thanks-norman` — “Thanks” / “Norman” — Type 6; 不寫入答案
- `2017-fact-228-genres-canto-hop` — “Genres: Canto-hop” — Type 6; 不寫入答案
- `2017-fact-229-years-active-2012-present` — “Years active: 2012 - present” — Type 6; 不寫入答案
- `2017-fact-230-early-years-discography-career-personal-life` — “EARLY YEARS / DISCOGRAPHY / CAREER / PERSONAL LIFE” — Type 6; 不寫入答案
- `2017-fact-235-mariana-s-portrait` — Mariana’s portrait — Type 6; 不寫入答案
- `2017-fact-237-sent-tues-28-march-4-37pm` — “Sent: Tues 28 March 4:37PM” — Type 6; 不寫入答案
- `2017-fact-239-gehry` — “Gehry” — Type 6; 不寫入答案
- `2017-fact-240-my-thoughts-so-far` — “My thoughts so far...” — Type 5; 只作指路 · requires later check
- `2017-fact-242-i-ve-told-ripple-from-our-team-to-send-you-her-comments` — “I’ve told Ripple from our team to send you her comments.” — Type 5; 只作指路 · requires later check
- `2017-fact-243-she-s-worked-on-several-projects-of-a-similar-nature-so-ha` — “She’s worked on several projects of a similar nature, so has some experience of this type of thing.” — Type 4; 只用來判斷證據狀態 · replaces earlier · requires later check
- `2017-fact-246-mari-nakamura-activities-team-leader` — “Mari Nakamura” / “Activities team leader” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-247-love-it` — “Love it!” — Type 4; 不寫入答案 · replaces earlier
- `2017-fact-248-we-have-worked-on-similar-constructions-in-the-uk-in-recen` — “We have worked on similar constructions in the UK in recent years particularly at the Highland Adventure Centre” — Type 4; 只保留結論 · requires later check
- `2017-fact-250-cheers-ripple` — “Cheers” / “Ripple” — Type 6; 不寫入答案
- `2017-fact-252-yes-i-heard-that-a-query-had-been-raised-on-the-business-m` — “Yes, I heard that a query had been raised on the Business Matters radio show.” — Type 5; 只作指路 · requires later check
- `2017-fact-253-the-solution-at-the-highland-adventure-centre-was-quite-co` — “The solution at the Highland Adventure Centre was quite costly at the time” — Type 4; 只保留結論 · replaces earlier
- `2017-fact-254-by-the-way-i-didn-t-get-round-to-sending-gehry-my-recommen` — “By the way, I didn’t get round to sending Gehry my recommendations” — Type 5; 只用來判斷證據狀態 · requires later check
- `2017-fact-257-i-remembered-that-we-d-had-problems-but-didn-t-know-the-sp` — “I remembered that we’d had problems but didn’t know the specifics.” — Type 5; 只用來判斷證據狀態 · replaces earlier · requires later check
- `2017-fact-258-can-you-remember-how-we-resolved-the-issues` — “Can you remember how we resolved the issues?” — Type 5; 只作指路 · replaces earlier · requires later check
- `2017-fact-263-no-it-s-too-late-at-night` — “No! It’s too late at night!” — Type 6; 不寫入答案 · replaces earlier
- `2017-fact-267-this-commitment-is-not-only-confined-to-hong-kong` — “This commitment ... is not only confined to Hong Kong.” — Type 5; 只作指路 · requires later check
- `2017-fact-269-2nd-prize-21b-seashell-cove-avenue-shek-gaan-developments` — “2nd Prize – 21B Seashell Cove Avenue (Shek Gaan Developments)” — Type 6; 不寫入答案
- `2017-fact-270-3rd-prize-enchanted-bay-gault-and-rand-land` — “3rd Prize – Enchanted Bay (Gault & Rand Land)” — Type 6; 不寫入答案
- `2017-fact-271-4th-prize-88-fecund-gardens-drive-dark-matter-solutions` — “4th Prize – 88 Fecund Gardens Drive (Dark Matter Solutions)” — Type 6; 不寫入答案
- `2017-fact-274-date-8-00-am-fri-7-april-2017` — “Date: 8:00 AM, Fri. 7 April 2017” — Type 6; 不寫入答案 · requires later check
- `2017-fact-275-venue-the-eyrie-dragon-peak-tower` — “Venue: The Eyrie, Dragon Peak Tower” — Type 6; 不寫入答案
- `2017-fact-281-a-discussion-ensued-as-to-the-best-date` — “A discussion ensued as to the best date” — Type 5; 只用來判斷證據狀態 · replaces earlier · requires later check
- `2017-fact-282-as-was-leaving-it-until-lunar-new-year` — “as was leaving it until Lunar New Year” — Type 4; 不寫入答案 · replaces earlier · requires later check
- `2017-fact-284-possible-activities-were-discussed-given-the-finance-depar` — “Possible activities ... were discussed given the Finance Department’s refusal of Item 2.” — Type 5; 只作指路 · replaces earlier · requires later check
- `2017-fact-285-ms-nakamura-presented-a-selection-of-possible-celebrities-` — “Ms Nakamura presented a selection of possible celebrities to be the guest of honour at the Opening Ceremony.” — Type 5; 只保留結論 · requires later check
- `2017-fact-287-meeting-ended-at-8-40-am` — “Meeting ended at 8:40 am.” — Type 6; 不寫入答案 · requires later check
- `2017-fact-288-this-is-the-last-page-of-the-part-b2-data-file` — “THIS IS THE LAST PAGE OF THE PART B2 DATA FILE” — Type 6; 不寫入答案
- `2017-fact-289-sources-of-materials-will-be-acknowledged-at-a-later-stage` — “Sources of materials ... will be acknowledged ... at a later stage.” — Type 6; 不寫入答案

## Final task bank inventory

| Task | Count | Entries |
|---|---:|---|
| A | 29 | 「初步概念圖把大型瀑布設為中央主要設施。」 (`2017-data-df-concept-plan-070-overall-jungle-setting-and-labelled-concept`)<br>「概念圖左方設有一座城堡。」 (`2017-data-df-concept-plan-072-castle`)<br>「概念圖中的帆船同時設有商店和餐廳。」 (`2017-data-df-concept-plan-073-shops-and-restaurants-on-sailing-ship`)<br>「瀑布旁的垂直標記顯示高度為 40 米。」 (`2017-data-df-concept-plan-074-40-metres-beside-the-waterfall`)<br>「瀑布底部設有一個湖。」 (`2017-data-df-concept-plan-075-lake`)<br>「瀑布、帆船和湖都是很好的構思，應成為商場的主要特色。」 (`2017-data-df-mari-email-088-the-waterfall-the-ship-and-the-lake-yes-all-great-ideas-an`)<br>「不過，應叫建築師刪去城堡。」 (`2017-data-df-mari-email-089-tell-them-to-drop-the-castle`)<br>「Mari 建議在商場設計中加入泳池。」 (`2017-data-df-mari-email-090-suggest-including-a-swimming-pool-in-the-mall-design`)<br>「為了在商場中央區域提供最多活動。」 (`2017-data-df-mari-email-244-to-maximize-the-potential-activities-within-the-central-ar`)<br>「這樣可配合整體叢林歷險主題。」 (`2017-data-df-mari-email-092-in-keeping-with-the-overall-jungle-adventure-theme`)<br>「Mari 建議在泳池上方設置滑索。」 (`2017-data-df-mari-email-091-including-ziplines-over-the-swimming-pool`)<br>「初步概念圖符合早前商定的叢林主題。」 (`2017-data-df-ripple-email-099-their-initial-concept-plan-is-definitely-in-line-with-what`)<br>「城堡並不符合叢林環境。」 (`2017-data-df-ripple-email-101-since-when-are-there-castles-in-a-jungle`)<br>「Ripple 建議把湖改造成水族館。」 (`2017-data-df-ripple-email-102-personally-i-d-go-for-making-the-lake-an-aquarium`)<br>「帆船沒有足夠空間同時容納餐廳和商店。」 (`2017-data-df-ripple-email-103-plus-the-sailing-ship-can-t-really-fit-both-restaurants-an`)<br>「因此，應刪去帆船上的商店。」 (`2017-data-df-ripple-email-104-so-i-d-say-take-out-the-shops`)<br>「不能讓公眾直接在瀑布水流中游繩下降。」 (`2017-data-df-ripple-email-109-obviously-we-could-never-have-the-general-public-abseiling`)<br>「游繩下降活動必須設於瀑布兩側。」 (`2017-data-df-ripple-email-110-it-would-have-to-be-on-the-sides`)<br>「英國中心把瀑布由 45 米降至 30 米。」 (`2017-data-df-alison-reply-123-substantial-reconstruction-work-was-carried-out-reducing-t`)<br>「降至 30 米後，之前的雲霧不再形成。」 (`2017-data-df-alison-reply-124-at-that-height-the-clouds-did-not-form-as-they-had-previou`)<br>「工程組確認概念圖和員工提出的各項設施均可實行。」 (`2017-data-df-alison-reply-126-from-our-team-s-perspective-all-the-features-proposed-in-m`)<br>「Ripple 建議把泳池設於水族館旁邊。」 (`2017-data-df-skype-chat-144-well-they-didn-t-only-have-a-swimming-pool-in-this-mall-th`)<br>「這樣泳客可在海洋生物旁邊游泳。」 (`2017-data-df-skype-chat-147-so-swimmers-can-swim-next-to-the-sea-animals-in-the-aquari`)<br>「Gehry 推測泳池和水族館由玻璃牆分隔。」 (`2017-data-df-skype-chat-150-i-presume-they-were-separated-by-glass-walls`)<br>「把泳池設於瀑布下方。」 (`2017-data-df-skype-chat-159-and-i-was-thinking-put-the-swimming-pool-under-the-waterfa`)<br>「這樣可提升刺激感。」 (`2017-data-df-skype-chat-162-it-would-certainly-maximize-the-excitement-factor`)<br>Original plan: 40-metre waterfall (`2017-stage4-read-mall-waterfall-forty-metres`)<br>UK precedent: waterfall caused indoor clouds, disrupted electricity and caused a power failure (`2017-stage4-read-mall-uk-clouds-power-failure`)<br>DPP says it learnt from the UK project and will prevent a repeat (`2017-stage4-read-mall-learned-prevention`) |
| B | 14 | 「因為公司近年在環保建築技術上投入大量資金。」 (`2017-data-df-real-estate-article-265-given-the-amount-the-company-has-spent-on-environmentally-`)<br>「DPP 最近向澳洲 Save the Great Barrier Reef 捐出一筆可觀款項。」 (`2017-data-df-real-estate-article-180-donated-a-substantial-sum-of-money-to-save-the-great-barri`)<br>「獎項表標題為『2016 年最環保屋苑發展獎』。」 (`2017-data-df-real-estate-article-171-greenest-housing-development-awards-2016`)<br>「2016 年最環保屋苑發展獎表格把 DPP 的 Forest of Dreams Estate 列為第一名。」 (`2017-data-df-real-estate-article-172-1st-prize-forest-of-dreams-estate-dragon-peak-properties`)<br>「截至 2015 年，Dragon Peak 的綠色建築開支線高於另外兩大發展商。」 (`2017-data-df-real-estate-article-174-horizontal-time-axis`)<br>「DPP 的綠色建築開支自 2000 年起大幅上升，到 2015 年超過 60 億港元。」 (`2017-data-df-real-estate-article-174-horizontal-time-axis`)<br>「它是華南唯一已知會為極罕見 Splash of Gold Orchid 授粉的物種。」 (`2017-data-df-flora-extract-058-the-only-known-species-in-south-china-that-pollinates-the-`)<br>「這種罕見而美麗的蘭花現時只在 Golden Flower Island 找得到。」 (`2017-data-df-flora-extract-059-this-rare-and-beautiful-plant-can-now-only-be-found-on-gol`)<br>Protect the orchids and butterflies (`2017-stage4-read-island-protect-orchids-butterflies`)<br>Employed environmental consultants; will follow their recommendations (`2017-stage4-read-island-environmental-consultants`)<br>Final: keep 70% of the island as a nature park (not 50%) (`2017-stage4-read-island-nature-park-seventy-percent`)<br>Wall of vegetation (trees/plants) to block noise and light pollution (`2017-stage4-read-island-vegetation-wall`)<br>Vegetation wall between mall and nature park so butterflies are not disturbed (`2017-stage4-read-island-wall-position-butterflies`)<br>No vehicles or roads; walking paths only (no buses, cars or trains) (`2017-stage4-read-island-no-vehicles-walking-paths`) |
| C | 11 | 「DPP 最近向澳洲 Save the Great Barrier Reef 捐出一筆可觀款項。」 (`2017-data-df-real-estate-article-180-donated-a-substantial-sum-of-money-to-save-the-great-barri`)<br>「DPP 承諾盡力保護澳洲珊瑚。」 (`2017-data-df-real-estate-article-181-will-do-all-we-can-to-preserve-the-coral-in-australia`)<br>「會議最後決定以 12 月 24 日為開幕日期。」 (`2017-data-df-team-minutes-187-finally-it-was-decided-that-24-december-would-be-best`)<br>「預算表顯示 100,000 港元主禮嘉賓費已獲批准。」 (`2017-data-df-team-minutes-194-guest-of-honour-fees-hk-100-000-approved`)<br>「主禮嘉賓可成為新泳池首位泳客。」 (`2017-data-df-team-minutes-197-if-the-guest-of-honour-swam-then-he-or-she-could-be-the-fi`)<br>「以此宣布泳池正式開幕。」 (`2017-data-df-team-minutes-198-as-a-way-of-declaring-it-open`)<br>「把嘉賓費預算捐給 Mariana 選擇的慈善機構。」 (`2017-data-df-team-minutes-204-using-the-fees-budget-to-make-a-donation-to-the-charity-of`)<br>「Mariana 表示自己熱衷保護海洋。」 (`2017-data-df-mariana-profile-079-passionate-about-protecting-the-sea`)<br>「她是 Save Hong Kong Coral Communities 的發言人。」 (`2017-data-df-mariana-profile-080-she-works-for-save-hong-kong-coral-communities-as-their-sp`)<br>「Mariana 熱愛游泳。」 (`2017-data-df-mariana-profile-082-mariana-is-a-keen-swimmer`)<br>「她也喜愛在海中浮潛和潛水。」 (`2017-data-df-mariana-profile-084-she-also-loves-snorkelling-and-diving-in-the-sea`) |

## Source routes

| Route | Origin → destination | Trigger | Reason |
|---|---|---|---|
| `2017-route-alison-to-ripple-claim` | `df-alison-reply` → `df-ripple-email` | `reducing the waterfall from 45 to 30 metres` | Alison 的較新工程修正回應 Ripple 較早引用的英國先例；回看已讀的舊說法後返回 45→30 米的確定資料。 |
| `2017-route-forwarded-email-to-listening` | `df-norman-query` → `df-listening-sheet` | `Business Matters` | 轉寄電郵提到錄音質疑；回到已完成的 Stage 3 商場筆記核對雲霧和停電，再返回電郵。 |
| `2017-route-profile-to-minutes-decision` | `df-mariana-profile` → `df-team-minutes` | `PlinyPedia entry for Mariana Tse|Mariana Tse` | 人物資料要配合已讀的正式邀請決定；回看會議確定的 Mariana 選擇和主禮角色，再返回 profile。 |
| `2017-route-minutes-to-coral-donation` | `df-team-minutes` → `df-real-estate-article` | `donation to the charity|charity of Ms Tse` | 捐款建議可與 DPP 的大堡礁保育支援互相呼應；核對後返回會議紀錄。 |

## Verification matrix

| Test | Requirement | Evidence | Result |
|---|---|---|---|
| T01 | 424 authority units retained in the complete ledger | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T02 | first 78 prerequisite source units excluded from duplicate Stage 4 source reading | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T03 | 227 active authored records retained | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T04 | all nine Task A/B podcast arguments receive explicit Stage 4 reading steps | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T05 | 23 independent repair units retained in the audit ledger | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T06 | all four analysis lines per authority unit | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T07 | authority SHA-256 verified | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T08 | 17-source inventory complete | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T09 | page 8 oldest→reply→forward chronology | `node tools/paper3/check-2017-b2-stage4.mjs` | PASS |
| T10 | retained runtime units resolved | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T11 | zero unresolved matches | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T12 | zero ambiguous matches | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T13 | 220 unique active source steps plus nine podcast readings and final audit | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T14 | seven duplicate analyses merged without omission | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T15 | four legal backward route visits | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T16 | four exact returns | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T17 | three Task A and six Task B podcast readings occur before their cumulative reviews | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T18 | twelve complete source runs in approved phase order | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T19 | Type 1 presentation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T20 | Type 2 presentation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T21 | Type 3 presentation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T22 | Type 4 presentation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T23 | Type 5 presentation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T24 | Type 6 red rejection treatment is progressive and rewind-safe | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T25 | multi-task evidence | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T26 | progressive evidence bank including podcast arguments only after reading | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T27 | rewind removes later projected evidence and rejection strikes | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T28 | exact clause spotlight; no paragraph outline | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T29 | Alt+ArrowRight keyboard navigation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T30 | full 240-step forward traversal | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T31 | reload preserves final state | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T32 | completion requires every step | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T33 | Stage 5 remains available without locking Stage 4 navigation | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |
| T34 | Stage 1 static regression | `Part 1–3 regression commands` | PASS |
| T35 | Stage 2 static regression | `Part 1–3 regression commands` | PASS |
| T36 | Stage 3 static/browser regression | `Part 1–3 regression commands` | PASS |
| T37 | 21 wide-desktop screenshots generated | `node tools/paper3/test-2017-b2-stage4-browser.cjs` | PASS |

Full traversal time in the latest recorded headless run: **6872 ms** for 239 Next transitions. This includes rendering, persistence, scrolling and progressive bank/stamp updates.

## Screenshot set

1. [00-reported-final-position-incomplete.png](../../tmp/2017-b2-stage4-screenshots/00-reported-final-position-incomplete.png)
2. [01-fresh-entry.png](../../tmp/2017-b2-stage4-screenshots/01-fresh-entry.png)
3. [01b-step-2-no-future-red-strikes.png](../../tmp/2017-b2-stage4-screenshots/01b-step-2-no-future-red-strikes.png)
4. [02-type-1-task-a.png](../../tmp/2017-b2-stage4-screenshots/02-type-1-task-a.png)
5. [03-type-2-task-b.png](../../tmp/2017-b2-stage4-screenshots/03-type-2-task-b.png)
6. [04-type-3-task-c.png](../../tmp/2017-b2-stage4-screenshots/04-type-3-task-c.png)
7. [05-type-4-semantic.png](../../tmp/2017-b2-stage4-screenshots/05-type-4-semantic.png)
8. [06-type-5-update.png](../../tmp/2017-b2-stage4-screenshots/06-type-5-update.png)
9. [07-type-6-noise.png](../../tmp/2017-b2-stage4-screenshots/07-type-6-noise.png)
10. [08-multi-task.png](../../tmp/2017-b2-stage4-screenshots/08-multi-task.png)
11. [09-route-visit.png](../../tmp/2017-b2-stage4-screenshots/09-route-visit.png)
12. [10-route-return.png](../../tmp/2017-b2-stage4-screenshots/10-route-return.png)
13. [11-classification-revision.png](../../tmp/2017-b2-stage4-screenshots/11-classification-revision.png)
14. [12-progressive-evidence-bank.png](../../tmp/2017-b2-stage4-screenshots/12-progressive-evidence-bank.png)
15. [13-spotlight-off.png](../../tmp/2017-b2-stage4-screenshots/13-spotlight-off.png)
16. [14-stage4-complete-stage5-ready.png](../../tmp/2017-b2-stage4-screenshots/14-stage4-complete-stage5-ready.png)
17. [15-mariana-exact-line-ranges.png](../../tmp/2017-b2-stage4-screenshots/15-mariana-exact-line-ranges.png)
18. [16-firefox-first-line-frame.png](../../tmp/2017-b2-stage4-screenshots/16-firefox-first-line-frame.png)
19. [17-firefox-multiline-frame.png](../../tmp/2017-b2-stage4-screenshots/17-firefox-multiline-frame.png)
20. [18-ripple-castle-no-spotlight-inline.png](../../tmp/2017-b2-stage4-screenshots/18-ripple-castle-no-spotlight-inline.png)
21. [19-progressive-type6-red-strikes.png](../../tmp/2017-b2-stage4-screenshots/19-progressive-type6-red-strikes.png)

## Known ambiguities and handling

- Runtime unresolved matches: **0**.
- Runtime ambiguous matches: **0**.
- Direct normalized matching is used wherever the reconstructed English text contains the authority phrase.
- Textual clauses and sentences use exact normalized or exact authored ranges; the current range receives the spotlight without a containing-paragraph outline.
- Visual observations and composite metadata are bound by an explicit, audited selector map and labelled `visual-authority` or `contextual-authority`; they are never silently assigned by first approximate match.
- Seven repeated appendix analyses are merged into the same exact source unit while every authored analysis line remains visible in that unit.

## Stage 5 handoff

1. Treat the completed Task A/B/C banks as the only content source for writing.
2. Preserve task-specific genre, audience, purpose and word-limit contracts from Stage 1.
3. Provide planning, ordering, paraphrase and drafting steps separately for Tasks 8, 9 and 10.
4. Keep obsolete/rejected evidence unavailable to drafts and retain source-backtracking.
5. Add writing-state persistence and validation without changing Parts 1–4 IDs or evidence.

Stage 5 remains implemented and freely selectable; this Stage 4 rearrangement does not alter its content.
