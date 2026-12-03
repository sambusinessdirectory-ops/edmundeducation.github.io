# 2022 B2 Stage 4 Release Status

- Release candidate branch: `codex/2022-b2-stage4-objective-gates`
- Pull request: `#314`
- Permanent learner route: `https://edmundeducation.com/paper3/2022-b2/?curation=1`
- Candidate status recorded: `2026-12-03` (Asia/Hong_Kong)
- Pull request result: `MERGED` as `514ca533a2fc78a6680bc89af8412ee7652a3b52`
- Protected release workflow: `47034860336` — `PASS` (build, publish, verify-live and snapshot)
- Live status: `VERIFIED BY CACHE-BUSTED ASSET AND BROWSER CHECKS`
- Certification status: `UNCERTIFIED`

The permanent route returned HTTP 200 with the `20261203-stage4` asset chain. The live
Stage 4 data SHA-256 is `005c25e849dbe35d06563f09316c2d103481a93b7c7bea9aff05bd9d2d439017`,
matching the tested local source byte-for-byte. The live controller also matches; the live
stylesheet differs only by the expected production rewrite of Eddy's media URL. A fresh
cache-busted Chromium context executed all 14 governed Stage 4 states at 1900×1080,
including spotlight/non-spotlight, source detour/return and evidence-bank revisit; all
captures kept Stage 5 locked and the harness reported `PASS`. These automated checks do
not replace the three human review gates, so certification remains `UNCERTIFIED`.

The original atomic implementation remains traceable to PR #311 and its governed
screenshot evidence to PR #312. PR #314 adds the exhaustive 221-step forward/reverse
objective gate and corrects the audit records from planned to observed browser binding.
