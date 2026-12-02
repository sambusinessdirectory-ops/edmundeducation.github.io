(() => {
  'use strict';

  const authority = window.EDMUND_2017_B2_SUPER_CURATION_PART4;
  const podcast = window.EDMUND_2017_B2_SUPER_CURATION_PART3;
  if (!authority || !podcast) return;

  const $ = (selector,root=document) => root.querySelector(selector);
  const sourceRoots = new Map();
  const register = (id,selector,index=0) => {
    const nodes = [...document.querySelectorAll(selector)];
    const root = nodes[index];
    if (!root) throw new Error(`Stage 4 source root missing: ${id} (${selector}, ${index})`);
    root.dataset.curationSourceId = id;
    if (!root.id) root.id = `curation-source-${id}`;
    sourceRoots.set(id,root);
  };

  register('df-cover','#page-1 .exam-cover');
  register('df-situation','#page-2 .situation-box');
  register('df-contents','#page-2 .contents-box');
  register('df-listening-sheet','#page-3 .conference-notes');
  register('df-norman-instructions','#page-4 .email-window');
  register('df-flora-extract','#page-4 .nature-book');
  register('df-concept-email','#page-5 .email-window');
  register('df-concept-plan','#page-5 .mall-concept');
  register('df-mariana-profile','#page-5 .plinypedia');
  register('df-mari-email','#page-6 .email-window');
  register('df-ripple-email','#page-7 .email-window');
  register('df-forwarding-email','#page-8 .email-content');
  register('df-alison-reply','#page-8 .nested-mail',0);
  register('df-norman-query','#page-8 .nested-mail',1);
  register('df-skype-chat','#page-9 .peak-chat');
  register('df-real-estate-article','#page-10 .peak-news');
  register('df-team-minutes','#page-11 .meeting-sheet');

  const normalizeChar = char => {
    const value = char.normalize('NFKC').toLocaleLowerCase();
    if (/^[\p{L}\p{N}]$/u.test(value)) return value;
    if (char === '&') return ' and ';
    return ' ';
  };
  function indexedText(root) {
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node) {
      if (node.parentElement?.closest('.translation,.reference-scan,.curation-source-stamps,.curation-category-stamps')) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    const raw = [];
    let node;
    while ((node = walker.nextNode())) {
      // HTML block boundaries are semantic word boundaries even when the
      // minified source contains no whitespace text node between them.
      if (raw.length) raw.push({node,offset:0,char:' '});
      for (let offset=0; offset<node.nodeValue.length; offset += 1) raw.push({node,offset,char:node.nodeValue[offset]});
    }
    let text = '', pendingSpace = false;
    const map = [];
    for (const item of raw) {
      const value = normalizeChar(item.char);
      for (const char of value) {
        if (char === ' ') { pendingSpace = text.length > 0; continue; }
        if (pendingSpace) { text += ' '; map.push(item); pendingSpace = false; }
        text += char; map.push(item);
      }
    }
    return {text:text.trim(),map};
  }
  const indexedBySource = new Map([...sourceRoots].map(([id,root]) => [id,indexedText(root)]));
  const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase()
    .replace(/&/g,' and ').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
  const phraseFor = record => normalize(record.quote
    .replace(/^Visual(?:\/table)? (?:element|label|cell):\s*/i,'')
    .replace(/^Visual(?:\/table)? (?:element|label|cell)\s*/i,''));
  const sourceMeta = new Map(authority.sources.map(source => [source.id,source]));

  const visualTargets = new Map([
    ['2017-fact-070-overall-jungle-setting-and-labelled-concept','#page-5 .mall-concept .concept-image'],
    ['2017-fact-071-waterfall','#page-5 .mall-concept .concept-image'],
    ['2017-fact-072-castle','#page-5 .mall-concept .castle'],
    ['2017-fact-073-shops-and-restaurants-on-sailing-ship','#page-5 .mall-concept .ship'],
    ['2017-fact-074-40-metres-beside-the-waterfall','#page-5 .mall-concept .fall'],
    ['2017-fact-075-lake','#page-5 .mall-concept .lake'],
    ['2017-fact-093-stock-photograph-of-indoor-ziplines','#page-6 figure'],
    ['2017-fact-108-waterfall-abseiling-photograph','#page-7 figure'],
    ['2017-fact-173-graph-title-and-unit','#page-10 .peak-chart figcaption'],
    ['2017-fact-174-horizontal-time-axis','#page-10 .peak-chart svg'],
    ['2017-fact-175-vertical-spending-scale','#page-10 .peak-chart svg'],
    ['2017-fact-176-legend-for-the-three-developers','#page-10 .peak-chart svg'],
    ['2017-fact-177-dragon-peak-is-the-highest-spender-by-2015','#page-10 .peak-chart svg'],
    ['2017-fact-178-dragon-peak-s-spending-increased-sharply-since-2000','#page-10 .peak-chart svg'],
    ['2017-fact-189-visual-table-label-item','#page-11 table th:nth-child(1)'],
    ['2017-fact-190-visual-table-label-requested-budget','#page-11 table th:nth-child(2)'],
    ['2017-fact-191-visual-table-label-approved-disapproved-x','#page-11 table th:nth-child(3)'],
    ['2017-fact-192-visual-table-label-reason','#page-11 table th:nth-child(4)'],
    ['2017-fact-193-visual-table-cell-guest-of-honour-fee-reason-n-a','#page-11 table tbody tr:nth-child(1) td:nth-child(4)'],
    ['2017-fact-194-guest-of-honour-fees-hk-100-000-approved','#page-11 table tbody tr:nth-child(1)'],
    ['2017-fact-195-horse-and-carriage-budget-disapproved','#page-11 table tbody tr:nth-child(2)'],
    ['2017-fact-235-mariana-s-portrait','#page-5 .plinypedia img'],
    ['2017-fact-272-gault-and-rand-spending-series','#page-10 .peak-chart svg'],
    ['2017-fact-273-shek-gaan-spending-series','#page-10 .peak-chart svg']
  ]);
  const manualTargets = new Map();
  const manual = (ids,sourceId,selector,index=0,occurrence=null) => ids.split(/\s+/).filter(Boolean).forEach(id => manualTargets.set(id,{sourceId,selector,index,occurrence}));
  manual('2017-fact-013-situation','df-situation','#page-2 .situation-box h3');
  manual('2017-fact-033-email-from-norman-kwok-to-gehry-zhang-8-april','df-norman-instructions','#page-4 .peak-email > h2');
  manual('2017-fact-034-to-gehry-zhang-from-norman-kwok','df-norman-instructions','#page-4 .email-headers');
  manual('2017-fact-060-only-half-of-this-island-has-been-designated-as-a-nature-p','df-flora-extract','#page-4 .nature-book p[lang="en"]');
  manual('2017-fact-065-email-from-norman-kwok-to-activities-and-engineering-teams','df-concept-email','#page-5 .peak-email > h2');
  manual('2017-fact-076-plinypedia-entry-for-mariana-tse','df-mariana-profile','#p1-source-plinypedia');
  manual('2017-fact-086-email-from-mari-nakamura-to-gehry-zhang-28-march','df-mari-email','#p1-source-staff-comments');
  manual('2017-fact-094-email-from-ripple-wu-to-gehry-zhang-29-march','df-ripple-email','#page-7 .peak-email > h2');
  manual('2017-fact-095-to-gehry-zhang-from-ripple-wu','df-ripple-email','#page-7 .email-headers');
  manual('2017-fact-111-email-from-norman-kwok-to-gehry-zhang-6-april','df-forwarding-email','#page-8 .peak-email > h2');
  manual('2017-fact-112-to-gehry-zhang-from-norman-kwok-2 2017-fact-113-sent-thurs-6-april-11-12am 2017-fact-114-subject-fw-re-highland-adventure-centre','df-forwarding-email','#page-8 .email-headers');
  manual('2017-fact-117-norman','df-forwarding-email','#page-8 .email-content > .bilingual p[lang="en"]',2);
  manual('2017-fact-118-to-norman-kwok-from-alison-lo 2017-fact-119-sent-wed-5-april-2017-1-56pm 2017-fact-120-subject-re-highland-adventure-centre','df-alison-reply','#page-8 .nested-mail h3',0);
  manual('2017-fact-128-to-alison-lo-from-norman-kwok 2017-fact-129-sent-wed-5-april-2017-1-14pm 2017-fact-130-subject-highland-adventure-centre','df-norman-query','#page-8 .nested-mail h3',1);
  manual('2017-fact-135-norman-original-email-signature','df-norman-query','[data-curation-source-id="df-norman-query"] .bilingual p[lang="en"]',2);
  manual('2017-fact-136-skype-chat-between-ripple-wu-and-gehry-zhang-6-april','df-skype-chat','#page-9 .peak-skype > h2');
  manual('2017-fact-142-great','df-skype-chat','#page-9 .peak-chat-msg.gehry p[lang="en"]',0);
  manual('2017-fact-153-ha-ha-gehry','df-skype-chat','#page-9 .peak-chat-msg.gehry p[lang="en"]',2);
  manual('2017-fact-155-ha-ha-ripple','df-skype-chat','#page-9 .peak-chat-msg.ripple p[lang="en"]',3);
  manual('2017-fact-158-great-before-gehry-s-inclusion-confirmation','df-skype-chat','#page-9 .peak-chat-msg.gehry p[lang="en"]',4);
  manual('2017-fact-166-night','df-skype-chat','#page-9 .peak-chat-msg.ripple p[lang="en"]',6,1);
  manual('2017-fact-167-article-from-hong-kong-real-estate-monthly','df-real-estate-article','#p1-source-achievements');
  manual('2017-fact-180-donated-a-substantial-sum-of-money-to-save-the-great-barri 2017-fact-267-this-commitment-is-not-only-confined-to-hong-kong','df-real-estate-article','#page-10 .peak-news .bilingual p[lang="en"]',1);
  manual('2017-fact-182-minutes-from-golden-flower-adventure-mall-team-meeting','df-team-minutes','#p1-source-team-meeting');
  manual('2017-fact-199-all-agreed','df-team-minutes','#page-11 .meeting-sheet .bilingual p[lang="en"]',2,0);
  manual('2017-fact-213-regards-norman','df-norman-instructions','#page-4 #p1-letter-signoff');
  manual('2017-fact-214-extract-from-flora-and-fauna-of-south-china-by-j-r-hartley','df-flora-extract','#p1-source-flora');
  manual('2017-fact-217-to-mari-nakamura-ripple-wu-alison-lo-cc-gehry-zhang','df-concept-email','#page-5 .email-window');
  manual('2017-fact-222-thanks-for-attending-manu-architects-presentation-this-mor','df-concept-email','#page-5 .email-content .bilingual p[lang="en"]',1);
  manual('2017-fact-226-thanks-norman','df-concept-email','#page-5 .email-content');
  manual('2017-fact-230-early-years-discography-career-personal-life 2017-fact-231-views-and-charity-work-hobbies-and-interests','df-mariana-profile','#page-5 .profile-columns');
  manual('2017-fact-236-to-gehry-zhang-from-mari-nakamura','df-mari-email','#page-6 .email-window');
  manual('2017-fact-239-gehry','df-mari-email','#page-6 .email-content .bilingual p[lang="en"]',0);
  manual('2017-fact-250-cheers-ripple','df-ripple-email','#page-7 .email-content');
  manual('2017-fact-274-date-8-00-am-fri-7-april-2017 2017-fact-275-venue-the-eyrie-dragon-peak-tower 2017-fact-276-chairperson-norman-kwok 2017-fact-277-members-alison-lo-mari-nakamura-ripple-wu 2017-fact-278-secretary-gehry-zhang','df-team-minutes','#page-11 .meeting-meta');
  manual('2017-fact-284-possible-activities-were-discussed-given-the-finance-depar','df-team-minutes','#page-11 .meeting-sheet .bilingual p[lang="en"]',2);
  manual('2017-fact-288-this-is-the-last-page-of-the-part-b2-data-file','df-team-minutes','#page-11 .source-end',0);
  manual('2017-fact-289-sources-of-materials-will-be-acknowledged-at-a-later-stage','df-team-minutes','#page-11 .source-end',1);
  manual('2017-editorial-002-part-b2','df-cover','#page-1 .exam-cover h2',0);
  manual('2017-editorial-003-data-file','df-cover','#page-1 .exam-cover h2',1);
  manual('2017-editorial-004-general-instructions','df-cover','#page-1 .exam-cover h3',0);

  function occurrences(haystack,needle) {
    const found = [];
    if (!needle) return found;
    let offset = 0;
    while ((offset = haystack.indexOf(needle,offset)) >= 0) { found.push(offset); offset += Math.max(1,needle.length); }
    return found;
  }
  function makeIndexedRange(indexed,start,length) {
    const first = indexed.map[start];
    const last = indexed.map[start + length - 1];
    if (!first || !last) return null;
    const range = document.createRange();
    range.setStart(first.node,first.offset);
    range.setEnd(last.node,last.offset + 1);
    return range;
  }
  function makeRange(sourceId,start,length) {
    return makeIndexedRange(indexedBySource.get(sourceId),start,length);
  }
  function authoredRanges(target,record,occurrence=null) {
    const indexed = indexedText(target);
    const raw = record.quote
      .replace(/^Visual(?:\/table)? (?:element|label|cell):\s*/i,'')
      .replace(/\s*\((?:original email signature|Gehry|Ripple|before Gehry['’]s inclusion confirmation)\)\s*$/i,'');
    const exact = normalize(raw);
    const exactStarts = occurrences(indexed.text,exact);
    if (exactStarts.length === 1 || (Number.isInteger(occurrence) && exactStarts[occurrence] != null)) {
      const start = exactStarts.length === 1 ? exactStarts[0] : exactStarts[occurrence];
      return [makeIndexedRange(indexed,start,exact.length)];
    }

    const withoutHeaderLabel = normalize(raw.replace(/^[“”"']*(?:to|from|sent|subject):\s*/i,'').replace(/[“”"']+$/g,''));
    if (withoutHeaderLabel && withoutHeaderLabel !== exact) {
      const starts = occurrences(indexed.text,withoutHeaderLabel);
      if (starts.length === 1) return [makeIndexedRange(indexed,starts[0],withoutHeaderLabel.length)];
    }

    // Slashes in the line-by-line authority separate independent labels or
    // header fields. They may sit in different columns or DOM blocks, so each
    // authored part must be painted as its own exact range.
    const parts = raw.split(/\s+\/\s+/).map(part => normalize(part.replace(/^[“”"']+|[“”"']+$/g,''))).filter(Boolean);
    if (parts.length > 1) {
      const ranges = [];
      for (const part of parts) {
        let starts = occurrences(indexed.text,part);
        let length = part.length;
        if (starts.length !== 1) {
          const withoutLabel = part.replace(/^(?:to|from|sent|subject)\s+/i,'');
          starts = occurrences(indexed.text,withoutLabel);
          length = withoutLabel.length;
        }
        if (starts.length !== 1) return [];
        const range = makeIndexedRange(indexed,starts[0],length);
        if (!range) return [];
        ranges.push(range);
      }
      return ranges;
    }

    // The authority sometimes abbreviates a reviewed sentence with an ellipsis.
    // In that case, highlight the complete source text between the authored
    // prefix and suffix instead of falling back to a paragraph-sized target.
    const anchors = raw.split(/\.{3}|…/).map(normalize).filter(Boolean);
    if (anchors.length < 2) {
      // A few authored labels omit a short article or punctuation found in
      // the reconstructed source. Bound those units by stable opening and
      // closing word anchors, then highlight the exact source wording between.
      const words = exact.split(' ').filter(Boolean);
      if (words.length < 5) return [];
      anchors.splice(0,anchors.length,words.slice(0,Math.min(4,words.length)).join(' '),words.slice(-Math.min(4,words.length)).join(' '));
    }
    const starts = occurrences(indexed.text,anchors[0]);
    const spans = [];
    const lastAnchor = anchors[anchors.length - 1];
    for (const start of starts) {
      const tailStart = start + anchors[0].length;
      const tail = indexed.text.indexOf(lastAnchor,tailStart);
      if (tail >= 0) spans.push({start,length:tail + lastAnchor.length - start});
    }
    return spans.length === 1 ? [makeIndexedRange(indexed,spans[0].start,spans[0].length)] : [];
  }
  function positionInSource(sourceId,target) {
    const root = sourceRoots.get(sourceId);
    if (!root || !root.contains(target)) return -1;
    const before = document.createRange();
    before.selectNodeContents(root);
    before.setEndBefore(target);
    return normalize(before.toString()).length;
  }
  function resolveRecord(record) {
    const explicit = visualTargets.get(record.id);
    if (explicit) {
      const target = $(explicit);
      if (!target) return {status:'unresolved',record,reason:`visual target ${explicit}`};
      const sourceId = record.sourceCandidates.find(id => sourceRoots.get(id)?.contains(target)) || record.sourceCandidates[0];
      return {status:'resolved',record,sourceId,target,range:null,position:positionInSource(sourceId,target),key:`visual:${explicit}`,selector:explicit,matchMode:'visual-authority'};
    }
    const authored = manualTargets.get(record.id);
    if (authored) {
      const target = [...document.querySelectorAll(authored.selector)][authored.index || 0];
      if (!target) return {status:'unresolved',record,reason:`manual target ${authored.selector}[${authored.index || 0}]`};
      const ranges = authoredRanges(target,record,authored.occurrence).filter(Boolean);
      if (ranges.length) {
        const range = ranges[0];
        return {status:'resolved',record,sourceId:authored.sourceId,target:range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement,range,ranges,position:positionInSource(authored.sourceId,target),key:`manual-ranges:${record.id}`,selector:authored.selector,matchMode:'exact-authored-range'};
      }
      // Retain a contextual target for scrolling and diagnostics, but never
      // convert a failed text match into a paragraph-wide highlight.
      return {status:'resolved',record,sourceId:authored.sourceId,target,range:null,ranges:[],position:positionInSource(authored.sourceId,target),key:`manual:${record.id}`,selector:authored.selector,matchMode:'contextual-authority'};
    }
    const phrase = phraseFor(record);
    const candidates = [];
    for (const sourceId of record.sourceCandidates) {
      const indexed = indexedBySource.get(sourceId);
      if (!indexed) continue;
      for (const start of occurrences(indexed.text,phrase)) candidates.push({sourceId,start,length:phrase.length});
    }
    // Nested e-mails occur inside the forwarding wrapper; prefer the smallest
    // source root so the same phrase never resolves to both ancestor and child.
    const specific = candidates.filter(candidate => !candidates.some(other => other.sourceId !== candidate.sourceId && sourceRoots.get(candidate.sourceId).contains(sourceRoots.get(other.sourceId))));
    const unique = specific.length ? specific : candidates;
    if (unique.length !== 1) return {status:unique.length ? 'ambiguous' : 'unresolved',record,phrase,candidates:unique};
    const match = unique[0];
    const range = makeRange(match.sourceId,match.start,match.length);
    if (!range) return {status:'unresolved',record,phrase,reason:'range construction'};
    return {...match,status:'resolved',record,range,ranges:[range],target:range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement,key:`text:${match.sourceId}:${match.start}:${match.length}`,selector:`[data-curation-source-id="${match.sourceId}"]`,matchMode:'exact-normalized'};
  }

  const allRecords = [...authority.dataRecords,...authority.editorialRecords];
  const resolved = allRecords.map(resolveRecord);
  const unresolved = resolved.filter(item => item.status === 'unresolved');
  const ambiguous = resolved.filter(item => item.status === 'ambiguous');
  const type6AuthorityRecords = authority.analysisRecords.filter(record => record.type === 6);
  const dataType6Records = type6AuthorityRecords.filter(record => record.scope === 'data');
  const recordingType6Records = type6AuthorityRecords.filter(record => record.scope === 'recording');
  const dataType6RecordIds = new Set(dataType6Records.map(record => record.id));
  const dataNoiseResolutions = resolved.filter(item => item.status === 'resolved' && dataType6RecordIds.has(item.record.id));
  const groups = new Map();
  for (const item of resolved.filter(item => item.status === 'resolved')) {
    if (!groups.has(item.key)) groups.set(item.key,{...item,records:[]});
    groups.get(item.key).records.push(item.record);
  }
  const activeSources = authority.sources.filter(source => Number.isFinite(source.stage4Order)).sort((a,b) => a.stage4Order-b.stage4Order);
  const activeSourceIds = new Set(activeSources.map(source => source.id));
  const sourceOrder = new Map(activeSources.map(source => [source.id,source.stage4Order]));
  const allBaseSteps = [...groups.values()];
  const baseSteps = allBaseSteps.filter(group => activeSourceIds.has(group.sourceId)).sort((a,b) => (sourceOrder.get(a.sourceId)-sourceOrder.get(b.sourceId)) || ((a.position ?? a.start ?? 0)-(b.position ?? b.start ?? 0)) || ((a.records[0].ordinal ?? 10000)-(b.records[0].ordinal ?? 10000)));
  const typeKind = type => type === 1 ? 'A' : type === 2 ? 'B' : type === 3 ? 'C' : type === 4 ? 'semantic' : type === 5 ? 'hint' : 'noise';
  const sourceSteps = baseSteps.map((group,index) => {
    const records = group.records;
    const tasks = [...new Set(records.flatMap(record => record.tasks))].filter(task => 'ABC'.includes(task)).sort();
    const types = [...new Set(records.map(record => record.type))].sort();
    const source = sourceMeta.get(group.sourceId);
    const record = records[0];
    return {
      id:`2017-data-${group.sourceId}-${record.id.replace('2017-fact-','').replace('2017-editorial-','editorial-')}`,
      kind:typeKind(types.find(type => type >= 1 && type <= 3) || types[0]),index,total:baseSteps.length,
      sourceId:group.sourceId,source,readerPage:source.page,printedPage:source.printedPage,routePhase:source.routePhase,entryAuthority:source.entryAuthority,
      title:record.heading,quote:record.quote,translation:record.translation,type:record.type,typeLabel:record.typeLabel,
      tasks,types,records,range:group.range,ranges:group.ranges || (group.range ? [group.range] : []),target:group.target,selector:group.selector,matchMode:group.matchMode,
      addToBank:records.some(item => item.addToBank),provisional:records.some(item => item.provisional),
      updatesLater:records.some(item => item.updatesLater),replacesEarlier:records.some(item => item.replacesEarlier),
      obsolete:source.obsolete || records.some(item => item.replacesEarlier),requiresParaphrase:records.some(item => item.requiresParaphrase),
      bankEntries:records.filter(item => item.addToBank).flatMap(item => item.tasks.filter(task => 'ABC'.includes(task)).map(task => ({id:`${item.id}-${task}`,task,text:item.translation || item.quote,sourceId:group.sourceId,recordId:item.id})))
    };
  });
  const steps = [];
  const insertedRoutes = new Set();
  const reviews = authority.reviews || [];
  const podcastCuesByTask = task => podcast.podcastCues.filter(cue => cue.task === task && cue.note);
  const podcastReadingStep = cue => ({
    id:`2017-stage4-read-${cue.id.replace(/^2017-cue-/, '')}`,
    kind:'podcast-reading',podcastReading:true,cueId:cue.id,cue,
    routePhase:cue.task,sourceId:'df-listening-sheet',source:sourceMeta.get('df-listening-sheet'),
    readerPage:3,printedPage:3,
    title:`Task ${cue.task} · 閱讀錄音論點：${cue.note}`,
    quote:cue.quote,translation:cue.explanationZh,tasks:[cue.task],types:[cue.finalDecision ? 1 : 5],records:[],
    target:null,selector:`[data-replay-cue="${cue.id}"]`,matchMode:'stage4-podcast-reading',
    addToBank:true,provisional:!cue.finalDecision,
    bankEntries:[{id:`${cue.id}-${cue.task}`,task:cue.task,text:cue.note,sourceId:'df-listening-sheet',cueId:cue.id}],
    routeTo:null,returnTo:null
  });
  for (const source of activeSources) {
    for (const sourceStep of sourceSteps.filter(step => step.sourceId === source.id)) {
      steps.push(sourceStep);
      for (const route of authority.routes) {
        if (insertedRoutes.has(route.id) || route.origin !== sourceStep.sourceId || !(new RegExp(route.trigger,'i')).test(sourceStep.quote)) continue;
        const destination = sourceMeta.get(route.destination);
        steps.push({
          id:`${route.id}-visit`,kind:'route',routeId:route.id,sourceId:route.destination,source:destination,
          readerPage:destination.page,printedPage:destination.printedPage,title:`回看已讀來源：${destination.title}`,
          quote:sourceStep.quote,translation:route.reason,tasks:[...new Set(sourceStep.tasks)],types:[5],records:[],routePhase:source.routePhase,
          target:sourceRoots.get(route.destination),routeTo:route.destination,returnTo:sourceStep.id,bankEntries:[]
        });
        steps.push({
          id:`${route.id}-return`,kind:'return',routeId:route.id,sourceId:sourceStep.sourceId,source:sourceStep.source,
          readerPage:sourceStep.readerPage,printedPage:sourceStep.printedPage,title:`返回：${sourceStep.source.title}`,
          quote:sourceStep.quote,translation:'已核對較早讀過的相連來源；返回原句，繼續完成目前文件。',tasks:[...new Set(sourceStep.tasks)],types:[5],records:[],routePhase:source.routePhase,
          target:sourceStep.target,routeTo:null,returnTo:sourceStep.id,bankEntries:[]
        });
        insertedRoutes.add(route.id);
      }
    }
    for (const review of reviews.filter(item => item.afterSource === source.id)) {
      for (const cue of podcastCuesByTask(review.phase)) steps.push(podcastReadingStep(cue));
      const target = $(review.selector);
      if (!target) throw new Error(`Stage 4 review target missing: ${review.id} (${review.selector})`);
      steps.push({
        id:review.id,kind:'review',review:true,reviewField:review.field,routePhase:review.phase,
        sourceId:'df-listening-sheet',source:sourceMeta.get('df-listening-sheet'),readerPage:3,printedPage:3,
        title:review.title,quote:target.textContent.trim(),translation:review.reason,tasks:[review.phase],types:[5],records:[],
        target,selector:review.selector,matchMode:'stage3-review',routeTo:null,returnTo:null,bankEntries:[]
      });
    }
  }
  // Prelude material remains owned by Stages 1-3. Count it for diagnostics,
  // but assemble Stage 4 from the independently approved paper-specific route
  // instead of slicing a printed-order runtime array.
  const preludeSourceSteps = allBaseSteps.filter(group => !activeSourceIds.has(group.sourceId));
  const preludeRoutePairs = authority.routes.filter(route => !activeSourceIds.has(route.origin) && preludeSourceSteps.some(group => group.sourceId === route.origin && (new RegExp(route.trigger,'i')).test(group.records[0].quote))).length;
  const removedPreludeSteps = {length:preludeSourceSteps.length + preludeRoutePairs * 2};
  steps.forEach((step,index) => { step.index=index; step.total=steps.length + 1; for (const record of step.records) record.originStage4StepId=step.id; });
  const activeRecordIds = new Set(steps.flatMap(step => step.records.map(record => record.id)));
  const activeRoutePairs = new Set(steps.filter(step => step.kind === 'route').map(step => step.routeId));
  const finalStep = {
    id:'2017-data-final-verification',kind:'complete',index:steps.length,total:steps.length + 1,final:true,
    sourceId:'df-mariana-profile',source:sourceMeta.get('df-mariana-profile'),readerPage:5,printedPage:5,
    title:'Stage 4 Fact File 全卷核對',quote:'All retained Fact File source units have been reconciled line by line.',
    translation:'已按 Boss Letter 的 Task A → Task B → Task C 閱讀線完成十二個文件來源、九個 Stage 4 錄音論點閱讀、兩個累積回看、合法回看路線、更新、淘汰資料及證據庫核對。',tasks:['A','B','C'],types:[1,2,3,4,5,6],records:[],target:sourceRoots.get('df-mariana-profile'),bankEntries:[]
  };
  steps.push(finalStep);

  const diagnostics = {
    authorityUnits:authority.analysisRecords.length,dataUnits:authority.dataRecords.length,editorialUnits:authority.editorialRecords.length,
    resolvedUnits:resolved.filter(item => item.status === 'resolved').length,unresolved:unresolved.map(item => ({id:item.record.id,quote:item.record.quote,sources:item.record.sourceCandidates,reason:item.reason || ''})),
    ambiguous:ambiguous.map(item => ({id:item.record.id,quote:item.record.quote,sources:item.record.sourceCandidates,count:item.candidates?.length || 0})),
    uniqueSourceSteps:steps.filter(step => !['route','return','review'].includes(step.kind)).length,routePairs:activeRoutePairs.size,reviewSteps:steps.filter(step => step.kind === 'review').length,
    sourceUnitSteps:steps.filter(step => step.records.length > 0).length,
    podcastReadingSteps:steps.filter(step => step.kind === 'podcast-reading').length,
    duplicateUnitsMerged:[...groups.values()].filter(group => group.records.some(record => activeRecordIds.has(record.id))).reduce((sum,group) => sum + Math.max(0,group.records.filter(record => activeRecordIds.has(record.id)).length - 1),0),
    activeRecordUnits:activeRecordIds.size,removedPreludeSteps:removedPreludeSteps.length,
    type6AuthorityUnits:type6AuthorityRecords.length,dataType6Units:dataType6Records.length,recordingType6Units:recordingType6Records.length,
    resolvedDataType6Units:dataNoiseResolutions.length,
    sourceCounts:Object.fromEntries(authority.sources.map(source => [source.id,steps.filter(step => step.sourceId === source.id && !step.final).length]))
  };

  window.EDMUND_2017_B2_SUPER_CURATION_STAGE4 = {
    version:'2017-b2-stage4-runtime-v2',authority,steps,stepById:new Map(steps.map(step => [step.id,step])),
    sourceRoots,diagnostics,dataNoiseResolutions,recordingType6Records,
    createHighlight(step) { return step.ranges?.length && window.Highlight ? new Highlight(...step.ranges) : null; }
  };
  const report = document.createElement('script');
  report.id = 'curation-stage4-diagnostics';
  report.type = 'application/json';
  report.textContent = JSON.stringify(diagnostics);
  document.head.append(report);
  document.documentElement.dataset.stage4Resolution = unresolved.length || ambiguous.length ? 'failed' : 'passed';
  window.dispatchEvent(new CustomEvent('edmund:stage4-ready',{detail:diagnostics}));
})();
