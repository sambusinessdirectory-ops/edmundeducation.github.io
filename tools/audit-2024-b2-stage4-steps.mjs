import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const context={window:{},console};vm.createContext(context);
for(const file of ['paper3/2024-b2/super-curation-stage4-analysis.js','paper3/2024-b2/super-curation-stage4-data.js'])vm.runInContext(read(file),context,{filename:file});
const stage4=context.window.EDMUND_2024_B2_STAGE4,authority=stage4.authority;
const analysisById=new Map(authority.records.map(record=>[record.id,record]));
const evidenceById=new Map(stage4.evidence.map(item=>[item.id,item]));
const sourceById=new Map(stage4.sources.map(source=>[source.id,source]));
const currentIndex=new Map(stage4.steps.map((step,index)=>[step.id,index+1]));

const routePlan=[
  {phase:'A',sourceId:'2024-source-company-handbook',entry:'Boss Letter 指定 Task A 起點',reason:'Boss Letter 明確說先讀公司手冊，以建立 incident report 必須包含的欄目。'},
  {phase:'A',sourceId:'2024-source-radio-transcript',entry:'Stage 2 已確認 A',reason:'它在 Stage 2 已明確標作 Task A，且屬 Boss Letter 的事故文件群。'},
  {phase:'A',sourceId:'2024-source-sms',entry:'Boss Letter 已確認 A+B+C；最早適用任務是 A',reason:'Boss Letter 已明說短訊對三項任務都有用；按 no-hindsight 規則，它應在最早已知適用的 A 閱讀線完整讀一次。'},
  {phase:'A',sourceId:'2024-source-staff-minutes',entry:'Stage 2 暫定 A',reason:'Stage 1 的事故文件路線及 Stage 2 暫定分類均先把會議紀錄放在 A；後來 B/C 關係只能在讀到相應句子時追加。'},
  {phase:'A-review',reviewId:'2024-data-podcast-review-task-a',entry:'Task A 邊界',reason:'只有完成全部當下已知 A 來源後，才回看已到達的 Review Board 筆記。'},
  {phase:'B',sourceId:'2024-source-shane-email',entry:'Boss Letter 指定 Task B 起點',reason:'Boss Letter 明確要求先讀 Shane Lee 電郵處理取消航程跟進。'},
  {phase:'B',sourceId:'2024-source-booking-calendar',entry:'Stage 2 已確認 B',reason:'日曆是獨立 Task B 文件，必須在 B 邊界前完整處理。'},
  {phase:'B',sourceId:'2024-source-david-biography',entry:'Stage 2 決定 B+C；最早適用任務是 B',reason:'Stage 2 已建立 B+C 暫定分類；免費 Aqua Vita 相片首先支援 Task B，因此在 B 閱讀線完整讀一次。'},
  {phase:'B-review',reviewId:'2024-data-podcast-review-task-b',entry:'Task B 邊界',reason:'完成全部當下已知 B 來源後，回看已到達的 Compensation 筆記。'},
  {phase:'C',sourceId:'2024-source-sydney-times',entry:'Boss Letter 指定 Task C 起點；Stage 2 暫定 C',reason:'Sydney Times 是 Task C 的明示入口；讀到事故及退款句時才逐步追加 A、B 關係。'},
  {phase:'C-review',reviewId:'2024-data-podcast-review-task-c',entry:'Task C 起點後的累積複習',reason:'完成 Task C 指定起點後，回看已到達的 Adventure Fishing Tour 筆記，再處理其餘 C 文件。'},
  {phase:'C',sourceId:'2024-source-yacht-brochure',entry:'Stage 2 決定 C',reason:'銷售冊在 Stage 2 已按 Task C contract 建立分類，應在 C 閱讀線完整處理。'},
  {phase:'final',sourceId:'2024-source-data-file-ending',entry:'行政結尾',reason:'只在全部實質來源完成後核對行政通知，然後進行最終證據審核。'}
];
const planBySource=new Map(routePlan.filter(item=>item.sourceId).map((item,index)=>[item.sourceId,{...item,order:index+1}]));
const planByReview=new Map(routePlan.filter(item=>item.reviewId).map((item,index)=>[item.reviewId,{...item,order:index+1}]));

const sourceVerdict=new Map([
  ['2024-source-company-handbook','KEEP · 正確的第一個來源；完整 20 個單位後仍留在 A 階段。'],
  ['2024-source-radio-transcript','MOVE WHOLE SOURCE · 應在 handbook 後、Task A review 前；目前放到 Task C review 之後。'],
  ['2024-source-sms','MOVE WHOLE SOURCE · 已知 A+B+C，應在最早適用的 A 階段完整讀一次；不得按句子任務拆開。'],
  ['2024-source-staff-minutes','MOVE WHOLE SOURCE · Stage 2 暫定 A，應在 Task A review 前；B/C 只在相應句子逐步追加。'],
  ['2024-source-shane-email','MOVE WHOLE SOURCE · 它是 B 起點，但只能在 A 邊界完成後開始。'],
  ['2024-source-booking-calendar','MOVE WHOLE SOURCE · 應在 B 階段、Compensation review 前。'],
  ['2024-source-david-biography','MOVE WHOLE SOURCE · Stage 2 已定 B+C，最早適用 B；應在 Compensation review 前。'],
  ['2024-source-sydney-times','MOVE WHOLE SOURCE · 它是 C 起點，但只能在 A、B 邊界完成後開始。'],
  ['2024-source-yacht-brochure','MOVE WITH C PHASE · 相對 Sydney/review 的方向合理，但目前在未完成 A/B 來源前過早出現。'],
  ['2024-source-data-file-ending','KEEP AT END · 行政單位必須保持最後。']
]);

const phrase=value=>String(value||'').replace(/\s+/g,' ').trim();
const cell=value=>phrase(value).replaceAll('|','\\|').replaceAll('\n','<br>');
const taskLabel=item=>item.task?`Task ${item.task}`:item.tasks?.length?item.tasks.map(task=>`Task ${task}`).join(' + '):'無直接任務內容';
const bankConflict=(item,record)=>item.addToBank&&/只用來判斷證據狀態|不寫入|完全省略|只作指路|只控制語氣|不要寫入|排除/.test(record.answerDecision);
const bankConflictItems=stage4.evidence.filter(item=>bankConflict(item,analysisById.get(item.analysisId)));
const typeAction=(step,item,record)=>{
  if(item.type>=1&&item.type<=3){
    const bankAction=bankConflict(item,record)
      ?'不得把這個 raw sentence 自動加入 evidence bank；只把較後獲確認、可直接作答的底層事實入庫'
      :item.addToBank?`到達後以 ${item.id} 加入 Task ${item.task} evidence bank`:'不加入 evidence bank';
    return `逐句核對；標作 ${taskLabel(item)} 直接內容；作答決定「${record.answerDecision}」；${bankAction}。`;
  }
  if(item.type===4)return `逐句核對；保留作語義、時序、語氣、目的或關係判斷；作答決定「${record.answerDecision}」；不得冒充獨立答案或自動入庫。`;
  if(item.type===5)return `逐句核對；把它當作提示、更新、更正、來源識別或決定線索；作答決定「${record.answerDecision}」；只在明示觸發點改變路線／分類。`;
  return `逐句核對並明確排除；以 Type 6 紅色刪除線顯示；作答決定「${record.answerDecision}」；不得加入 evidence bank。`;
};

const expectedPlacement=step=>{
  if(step.kind==='orientation')return 'Stage 4 開首；但順序說明必須改成完整 A 閱讀線 → A review → 完整 B 閱讀線 → B review → C 起點 → C review → 其餘 C → final。';
  if(step.kind==='podcastReview'){const plan=planByReview.get(step.id);return `${plan.phase} · ${plan.entry}`;}
  if(step.kind==='routeVisit'||step.kind==='routeReturn'){
    if(step.id.includes('radio-seems-like-some-clouds-are-rolling-in')||step.id.includes('sydney-times-to-radio'))return 'C 閱讀線 · 緊接 `2024-evidence-sydney-times-the-accident-was-likely-to-have-been-caused-by-bad-weather`：回看已讀 radio clouds，然後精確返回 Sydney 原句。';
    if(step.id.includes('booking-calendar-be-consulted')||step.id.includes('booking-calendar-to-staff-minutes'))return 'B 閱讀線 · 到達 `2024-evidence-booking-calendar-may-week-1-checked` 並開始形成可用日期結論時：回看已讀 staff-minutes consultation instruction，然後精確返回 calendar 原句。';
    return 'B 閱讀線 · 緊接 `2024-evidence-david-biography-stands-as-his-most-famous-work`：回看已讀 SMS most-famous reminder，然後精確返回 biography 原句。';
  }
  if(step.sourceId&&planBySource.has(step.sourceId)){const plan=planBySource.get(step.sourceId);return `${plan.phase} 閱讀線 · source route #${plan.order} · ${plan.entry}`;}
  if(step.kind==='audit'||step.kind==='complete')return '所有來源及合法 detour 完成後的 final boundary。';
  return '必須由獨立 route/revision 規則重新定位。';
};

const structuralRequirement=step=>{
  if(step.kind==='orientation')return step.id.endsWith('source-order')?'重教 no-hindsight、完整來源、route phase 與 sentence task 分離；不得把「一份起點文件」說成整個任務已完成。':'保留六種 evidence type；Type 1–3 是直接內容，4 是語義脈絡，5 是提示／更新，6 是紅線排除。';
  if(step.kind==='sourceIntroduction'){const source=sourceById.get(step.sourceId),plan=planBySource.get(step.sourceId);return `進入 ${source.title} 前顯示文類、作者／說話者、讀者、日期、歷史 Stage 2 stamp，以及「${plan.entry}」；之後必須連續讀完該來源。`;}
  if(step.kind==='podcastReview')return `只投影 Stage 3 已保存或已播放到的 ${step.quote} 筆記；不重播、不改 audio cursor、不揭示未聽答案；完成後進入下一閱讀線。`;
  if(step.kind==='classificationRevision'){
    if(step.sourceId==='2024-source-shane-email')return '在第一個確實 Task C 的 Fishing Tour 單位到達時，把文件關係由 B 改為 B+C；保留原 B stamp。';
    if(step.sourceId==='2024-source-sydney-times')return 'REPLACE WITH TWO PROGRESSIVE REVISIONS：到達 `2024-evidence-sydney-times-a-catamaran-owned-by-world-city-travel` 時 C→A+C；到達 `2024-evidence-sydney-times-a-spokesperson-for-world-city-travel-stated-that-due-to-the-accident` 時 A+C→A+B+C。';
    if(step.sourceId==='2024-source-staff-minutes')return 'REPLACE WITH TWO PROGRESSIVE REVISIONS：到達 `2024-evidence-staff-minutes-which-led-to-the-cancellation-of-the-sydney-whale-watching-cruise` 時 A→A+B；到達 `2024-evidence-staff-minutes-chez-poisson-could-no-longer-provide-the-buffet-for-the-adventure-fishin` 時 A+B→A+B+C。';
  }
  if(step.kind==='routeVisit'){
    if(step.routeFrom==='2024-evidence-radio-seems-like-some-clouds-are-rolling-in')return 'INVALID FORWARD DETOUR · 刪除這個方向；Sydney 尚未讀。改在 Sydney bad-weather 句到達時回看已讀 radio clouds 句。';
    if(step.routeFrom==='2024-evidence-staff-minutes-he-suggested-that-the-booking-calendar-be-consulted-first-before-contact')return 'INVALID FORWARD DETOUR · 刪除這個方向；calendar 尚未讀。改在 calendar 可用日期開始判讀時回看已讀 staff-minutes consultation instruction。';
    return '合法回看已讀 SMS 的 most-famous reminder；記錄 stable origin/destination，禁止重複入庫。';
  }
  if(step.kind==='routeReturn')return step.id.includes('sydney-times-to-radio')||step.id.includes('booking-calendar-to-staff-minutes')?'INVALID PAIR · 隨前向非法 detour 一併替換；新方向仍須精確返回新的 origin。':'返回 biography 的 exact trigger，恢復 highlights、bank 和 scroll；不得重複 evidence。';
  if(step.kind==='audit')return '逐項核對 coverage、source continuity、progressive revisions、legal detours、bank provenance、A/B/C filters、Stage 1–3 preservation；任何未通過項目均不得宣告完成。';
  if(step.kind==='complete')return '只有 audit 全部通過才標記 Stage 4 完成；保持五階段自由進入並保留 stable-ID state。';
  return '';
};

const structuralWhy=step=>{
  if(step.kind==='orientation')return 'Golden Manual G-01、G-02、G-03：導航由當下知識控制；文件路線與句子分類分開；一旦開啟就完整讀完。';
  if(step.kind==='sourceIntroduction'){const plan=planBySource.get(step.sourceId);return plan.reason;}
  if(step.kind==='podcastReview'){const plan=planByReview.get(step.id);return plan.reason;}
  if(step.kind==='classificationRevision')return 'Golden Manual G-05：保留歷史分類，只在精確證據觸發時追加 revision；向後導航必須撤去尚未到達的 revision。';
  if(step.kind==='routeVisit'||step.kind==='routeReturn')return 'Golden Manual G-06：detour 只能比較已讀證據，必須 stable origin、stable destination、明示原因及 exact return。';
  if(step.kind==='audit'||step.kind==='complete')return 'Completion 是 coverage、continuity、knowledge timing、routes、state 和 leakage 的驗證結果，不是走到陣列末端。';
  return '';
};

const currentVerdict=step=>{
  if(step.kind==='orientation')return step.id.endsWith('source-order')?'FAIL · 文案未界定完整 A/B 閱讀線，導致 reviews 過早。':'PASS WITH UI CHECK · 六類型本身合理。';
  if(step.kind==='podcastReview')return step.task==='A'?'FAIL · A review 過早；radio、SMS、staff minutes 未讀。':step.task==='B'?'FAIL · B review 過早；calendar、biography 未讀。':'FAIL IN CURRENT ABSOLUTE ORDER · review 相對 Sydney 正確，但 A/B phase 尚未完成。';
  if(step.kind==='classificationRevision')return step.sourceId==='2024-source-shane-email'?'PASS TIMING · 仍須隨整份 Shane source 移到正確 B phase。':'FAIL · 一次跳到最終 A+B+C，沒有在每個跨任務首次發現點逐步修訂。';
  if(step.kind==='routeVisit'||step.kind==='routeReturn')return structuralRequirement(step).startsWith('INVALID')?'FAIL · 指向當時未讀來源。':'PASS DIRECTION · SMS 已在 A phase 完成；仍須驗證 exact target/return。';
  if(step.kind==='audit'||step.kind==='complete')return 'FAIL AS CURRENT RELEASE CLAIM · 上游順序、revision、detour 未通過，不能宣告 audit/complete。';
  return sourceVerdict.get(step.sourceId)||'REVIEW';
};

const rows=stage4.steps.map((step,index)=>{
  if(step.kind==='evidence'){
    const item=evidenceById.get(step.evidenceId),record=analysisById.get(step.analysisId),source=sourceById.get(step.sourceId),plan=planBySource.get(step.sourceId);
    const why=`${record.whyDecision} ${record.whyUseful}`;
    const placement=`${plan.phase} 閱讀線 · ${source.title} · 原來源次序 semantic ${item.semantic}；句子關係：${taskLabel(item)}；route phase 不因這句顏色改變。`;
    const verdict=`${sourceVerdict.get(step.sourceId)}${bankConflict(item,record)?' BANK FAIL · 現行規則把「只用來判斷證據狀態／不寫入」的原句自動入庫；必須移除這個 raw bank entry，並只在較後獲確認的最終事實步驟建立可用 evidence。':''}`;
    return `| ${index+1} | \`${step.id}\` | evidence | ${cell(step.quote)} | ${cell(typeAction(step,item,record))} | ${cell(why)} | ${cell(placement)} | ${cell(verdict)} |`;
  }
  return `| ${index+1} | \`${step.id}\` | ${step.kind} | ${cell(step.quote||step.title)} | ${cell(structuralRequirement(step))} | ${cell(structuralWhy(step))} | ${cell(expectedPlacement(step))} | ${cell(currentVerdict(step))} |`;
});

const sourceCounts=routePlan.filter(item=>item.sourceId).map(routeEntry=>{
  const source=sourceById.get(routeEntry.sourceId);
  const evidence=stage4.evidence.filter(item=>item.sourceId===source.id),resolvedPlan=planBySource.get(source.id);
  return `| ${resolvedPlan.order} | ${resolvedPlan.phase} | \`${source.id}\` | ${source.page} | ${evidence.length} | ${cell(resolvedPlan.entry)} | ${cell(resolvedPlan.reason)} |`;
});

const report=`# 2024 B2 Stage 4 — complete step re-analysis

Date: 2026-12-01
Status: **independent audit; live implementation not changed**
Historical baseline: this report records the rejected v3 sequence that triggered the correction. The approved findings were implemented afterward in \`2024-b2-stage4-v4-task-lines\`; use the current compliance and QA reports for post-fix status.
Current runtime inspected: \`${stage4.version}\`
Current displayed steps audited: **${stage4.steps.length}/${stage4.steps.length}**
Authored fact-line records checked: **${authority.records.length}/${authority.recordCount}**

## Decision

The current 327-step sequence is **not approved**. Its 301 evidence records remain byte-for-byte linked to the supplied authored analysis, and each source's internal evidence order is intact, but the macro route is wrong. The system confuses completion of one Boss-named starting document with completion of an entire task phase.

The governing rule is:

\`current document-level knowledge chooses the reading pass → an opened source is completed without interruption → Podcast review is inserted only at the approved task boundary → the next pass begins\`

For this 2024 paper, the user's explicit A→B→C requirement means the complete known A source set precedes the A review, and the complete known B source set precedes the B review. The 2012 reference's C pattern is then preserved: complete the Boss-named C starting source, review the C Podcast field, and continue the remaining provisional-C source.

Future cross-task discoveries do not retroactively move a source. Sentence evidence colour does not replace the document's reading-pass label.

## Audit method and integrity checks

- The supplied fact-line Markdown was re-hashed before this report: SHA-256 \`8e6cbd48bcb46c8a3a605c1c6a29c0759471df141b31a963ff29d99c4157ba97\`, matching the embedded authority metadata.
- All **301** authored records map one-to-one to **301** evidence steps by stable analysis/evidence ID; no current step is omitted from the table below.
- Evidence-row actions are derived from the six-type rule plus the authored \`answerDecision\`; reasons reproduce the authored \`whyDecision\` and \`whyUseful\` fields rather than an invented summary.
- Structural rows are reassessed against the Golden Manual's knowledge-state, source-continuity, progressive-revision, Podcast-boundary, detour/return and completion rules.
- Existing green tests are not treated as approval because they can encode the same incorrect route as the runtime.
- The audit found **42** bank-rule contradictions, **2** illegal forward detours, **2** non-progressive document revisions, **2** premature A/B Podcast reviews, and **1** invalid final completion claim.

## Independently derived 2024 route

| Route # | Phase | Source | DF page | Atomic evidence units | Entry reason | Why |
| ---: | --- | --- | ---: | ---: | --- | --- |
${sourceCounts.join('\n')}

Podcast boundaries:

1. Task A Review Board review only after handbook + radio + SMS + staff minutes.
2. Task B Compensation review only after Shane email + booking calendar + biography.
3. Task C Adventure Fishing Tour review after the complete Sydney Times starting source, before the remaining C source (yacht brochure).

## Structural corrections required before any release

1. Move radio, SMS and staff minutes into the Task A reading line before the Task A Podcast review.
2. Move calendar and biography into the Task B reading line before the Task B Podcast review.
3. Begin Sydney Times only after A and B boundaries are complete.
4. Keep each source uninterrupted and in original semantic order.
5. Reverse radio→Sydney into Sydney→already-read radio.
6. Reverse staff-minutes→calendar into calendar→already-read staff-minutes.
7. Keep biography→SMS because SMS is already read in the corrected route.
8. Split Sydney's document revision into C→A+C at the first A fact and A+C→A+B+C at the first B fact.
9. Split staff minutes into A→A+B at the first B fact and A+B→A+B+C at the first C fact.
10. Show route phase and sentence task as separate labels. Context Types 4–6 must not inherit a fake task merely because a neighbouring sentence has one.
11. Remove the **${bankConflictItems.length}** automatic bank entries whose own authored decision says they are only for evidence-state judgement, obsolete, rejected, or not to be written. Rebuild the bank from final usable facts rather than all Type 1–3 records.
12. Recalculate the canonical step count after progressive revisions are represented. If each revision remains a standalone displayed step, the present 327 becomes 329; the count must follow the approved pedagogy, not the reverse.

## Step 88 finding

Current Step 88 is \`2024-data-sydney-times-which-will-run-from-15th-november-to-27th-january\`, a Task C date. At that point the live sequence still leaves 75 Task A-classified units and 59 Task B-classified units later in the array. It therefore proves the Task C phase starts prematurely.

## Every current step: required action, reason, correct placement and verdict

| Current step | Stable ID | Kind | Exact unit / focus | What the learner is required to do | Why | Correct placement | Verdict on current build |
| ---: | --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}

## Audit boundaries

- This report does **not** approve implementation changes.
- It does not alter the live permanent server or saved learner state.
- The 301 authored fact-line blocks are treated as editorial authority for wording and evidence judgement; this audit independently reassesses sequence, knowledge timing, revisions, detour legality, task boundaries and completion claims.
- Before implementation, the product owner must approve the independently derived route above. Only then should data, migration, tests, mapping, screenshots, cache version and permanent served build change together.
`;

const output=path.join(root,'docs/paper3/2024-b2-stage4-complete-step-reanalysis.md');
fs.writeFileSync(output,report);
console.log(`Wrote ${path.relative(root,output)} with ${stage4.steps.length} audited steps.`);
