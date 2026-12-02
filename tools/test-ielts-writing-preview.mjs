import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const task1 = JSON.parse(read('ielts-writing-preview/task1-diagrams.json'));
const task2 = JSON.parse(read('ielts-writing-preview/task2-questions.json'));
const narration = JSON.parse(read('ielts-writing-preview/question-audio.json'));
const homepage = read('index.html');
const page = read('ielts-writing-question-preview.html');
const app = read('ielts-writing-preview/app.js');
const style = read('ielts-writing-preview/style.css');
const highlighter = read('ielts-writing-preview/highlighter.mjs');
const liveSchema = read('supabase-ielts-writing-preview-live-20261031.sql');
const typeSchema = read('supabase-ielts-preview-type-labels-20261031.sql');
const feedbackSchema = read('supabase-ielts-preview-student-feedback-20261031.sql');
const typeKey = JSON.parse(read('tools/ielts-task2-answer-key.json'));
const imageUrlSource = app.match(/^  const imageUrl = (.+);$/m)?.[1];
assert.ok(imageUrlSource, 'Task 1 image URL resolver exists');
const imageUrl = new Function(`return ${imageUrlSource}`)();
assert.equal(imageUrl('assets/writing-practice/questions/example.webp'), '/assets/writing-practice/questions/example.webp');
assert.equal(imageUrl('https://edmund-site-assets.edmundeducation.workers.dev/site-assets/v1/assets/example.webp'), 'https://edmund-site-assets.edmundeducation.workers.dev/site-assets/v1/assets/example.webp', 'published R2 assets must remain absolute URLs');
const publicAudioOrigin = app.match(/^  const PUBLIC_AUDIO_ORIGIN = '([^']+)';$/m)?.[1];
const audioUrlSource = app.match(/^  const audioUrl = \(path, hostname = window\.location\.hostname\) => [\s\S]*?      : imageUrl\(path\);$/m)?.[0];
assert.ok(publicAudioOrigin && audioUrlSource, 'Production audio URL resolver exists');
const audioUrl = new Function('imageUrl', 'PUBLIC_AUDIO_ORIGIN', `${audioUrlSource}; return audioUrl;`)(imageUrl, publicAudioOrigin);
const task1AudioPath = narration['task1:T1-001'].path;
const task2AudioPath = narration['task2:T2-001'].path;
assert.equal(audioUrl(task1AudioPath, 'edmundeducation.com'), `${publicAudioOrigin}/${task1AudioPath}`, 'Production Task 1 audio uses the public relay');
assert.equal(audioUrl(task2AudioPath, 'www.edmundeducation.com'), `${publicAudioOrigin}/${task2AudioPath}`, 'Production Task 2 audio uses the public relay');
assert.equal(audioUrl(task2AudioPath, 'localhost'), `/${task2AudioPath}`, 'Local development continues using checked-in audio');
assert.equal(audioUrl(`${publicAudioOrigin}/${task2AudioPath}`, 'edmundeducation.com'), `${publicAudioOrigin}/${task2AudioPath}`, 'Absolute audio URLs remain unchanged');
assert.match(page, /app\.js\?v=20261202-1/, 'The repaired audio client has a fresh cache version');

assert.equal(task1.length, 60, 'All existing Task 1 diagrams should be available');
assert.equal(task2.length, 242, 'All 242 essay prompts extracted from the 39-page source should be available');
assert.equal(new Set(task1.map((item) => item.id)).size, 60);
assert.equal(new Set(task2.map((item) => item.id)).size, 242);
assert.equal(new Set(task2.map((item) => item.topic)).size, 20);
assert.equal(new Set(task2.map((item) => item.sourcePage)).size, 39);
assert.deepEqual(Object.keys(typeKey), task2.map((item) => item.id), 'Every Task 2 question has exactly one reviewed type label');
assert.equal(new Set(Object.values(typeKey)).size, 5, 'All five question types are represented');
assert.equal(typeKey['T2-003'], 'Cause & Solution');
assert.equal(typeKey['T2-050'], 'Cause & Solution');
assert.equal(typeKey['T2-081'], 'Direct question', 'Mixed task formats use Direct question');
assert.equal(Object.keys(narration).length, 302, 'Every Task 1 and Task 2 question has narration');
const voiceCycle = ['british-male', 'british-female', 'american-female'];
for (const [index, item] of [...task1.map((item) => ['task1', item]), ...task2.map((item) => ['task2', item])].entries()) {
  const [section, question] = item;
  const clip = narration[`${section}:${question.id}`];
  assert.ok(clip?.path && existsSync(new URL(`../${clip.path}`, import.meta.url)), `${question.id} audio file exists`);
  assert.equal(clip.voice, voiceCycle[index % 3], `${question.id} follows the three-voice rotation`);
  const spoken = section === 'task1' ? question.quizPrompt : question.en;
  assert.equal(clip.sourceSha256, createHash('sha256').update(spoken).digest('hex'), `${question.id} audio matches visible question text`);
}
for (const item of task1) {
  assert.ok(item.prompt && item.quizPrompt && item.image && item.type, `${item.id} has a complete diagram record and quiz wording`);
  assert.ok(existsSync(new URL(`../${item.image}`, import.meta.url)), `${item.id} image exists`);
  assert.doesNotMatch(item.quizPrompt, /\b(?:bar chart|pie chart|line graph|table chart|maps|tables)\b/i, `${item.id} does not say its graph type`);
}
for (const item of task2) {
  assert.ok(item.en && item.zh && item.topic, `${item.id} has English, Traditional Chinese and a topic`);
  assert.match(item.zh, /[一-龥]/, `${item.id} has a Chinese translation`);
  assert.doesNotMatch(item.zh, /不是.{0,20}而是/, `${item.id} avoids the banned formula`);
  assert.doesNotMatch(item.en, /disadvantagess|payed|pervious|to what extend|opinion\.\./i, `${item.id} fixes source typos`);
}
const links = [...homepage.matchAll(/<a[^>]*class="category [^>]*href="([^"]+)"/g)].map((match) => match[1]);
assert.equal(links[76], 'ielts-writing-question-preview.html', 'Card 77 opens the new preview');
assert.equal(links[79], 'literary-device.html', 'Card 80 opens Literary Device');
assert.match(app, /translationsShown = false/, 'Translations start hidden');
const promptLinesSource = app.match(/  function promptLines\(text\) \{[\s\S]*?\n  \}/)?.[0];
assert.ok(promptLinesSource, 'Task 2 prompt line formatter exists');
const promptLines = new Function(`${promptLinesSource}; return promptLines;`)();
for (const item of task2) {
  const lines = promptLines(item.en);
  assert.equal(lines.join(' '), item.en, `${item.id} line breaks preserve the original question exactly`);
  assert.ok(lines.length >= 1, `${item.id} has at least one display line`);
  if (item.id !== 'T2-120') assert.ok(lines.length >= 2, `${item.id} puts its final task on a new line`);
  for (const line of lines.slice(1)) assert.match(line, /\?$|^Discuss\b/, `${item.id} has a standalone question or task line`);
}
assert.deepEqual(promptLines(task2[2].en).slice(1), [
  'Why do you think that is?',
  'What could be done to encourage more people to take interest in the arts?'
], 'Two final questions each receive their own line');
assert.match(app, /safeStorage\('localStorage'\)\?\.setItem\(activeStorageKey/, 'Dropdown choices persist on this device');
assert.match(app, /edmund-universal-student-session-v1/, 'Signed-in students have separate saved choices');
assert.match(app, /storage\.removeItem\(LEGACY_STORAGE_KEY\)/, 'Existing saved choices migrate without loss');
assert.match(app, /menuitemradio/, 'Single question choices use an accessible custom menu');
assert.match(app, /menuitemcheckbox/, 'Tense selections use an accessible multi-select menu');
assert.match(app, /task1Answer\(item\.id\)/, 'Task 1 choices are restored per question');
assert.match(app, /function updateTask1Count\(\)/, 'Task 1 uses an answer-progress counter');
assert.match(app, /answer\.type && answer\.motion && Array\.isArray\(answer\.tenses\) && answer\.tenses\.length/, 'A Task 1 row counts when all three selections are complete');
assert.doesNotMatch(page, /<th scope="col">圖表類型<\/th>/, 'Repeated Task 1 answer-column headings are visually removed');
assert.match(app, /:task1`, JSON\.stringify\(savedTask1\)/, 'Task 1 choices persist locally per student');
assert.match(app, /quizPrompt\(item\)/, 'Task 1 text uses the neutral quiz wording');
assert.match(app, /task1-diagrams\.json\?v=/, 'Task 1 data cache is refreshed with the new quiz wording');
assert.match(page, /適用時態（可多選）/, 'Task 1 has a separate tense column');
assert.match(page, /動態 \/ 靜態/, 'Task 1 has a separate dynamic/static column');
for (const tense of ['Past Tense', 'Present Tense', 'Future Tense', 'Present Perfect Tense', 'Past Perfect Tense']) {
  assert.ok(app.includes(tense), `${tense} is selectable`);
}
assert.match(page, /class="site-header edmund-system-header"/, 'The standard system head beam is used');
assert.doesNotMatch(page, /class="intro"/, 'The oversized hero is removed');
assert.match(page, /href="\/pwa-ui\.css"/, 'The existing PWA update notice is styled');
assert.match(style, /--cement: #d9dbda/, 'The page uses the cement-gray palette');
assert.match(page, /id="logout-button"/, 'The head beam has a logout control');
assert.match(page, /id="login-gate"/, 'An unauthenticated visitor sees a full login page');
assert.match(page, /id="learning-content" hidden/, 'Question panels are hidden before session verification');
assert.match(app, /function applyAccessGate\(verified\)/, 'Question panels open only after login or a restored session verifies');
assert.match(app, /applyAccessGate\(false\)/, 'Logout and invalid sessions return to the login page');
assert.match(app, /task2\.reduce\(\(total, item\) => total \+ Number\(TYPES\.includes\(answers\[item\.id\]\)\)/, 'The Task 2 badge counts answered questions');
assert.match(page, /id="highlight-toggle"/, 'Task 2 offers the reading-style annotation controls');
assert.match(highlighter, /questionFor\(range\.endContainer\) !== question/, 'Annotations cannot cross question boundaries');
assert.match(style, /#panel-task2 thead th:nth-child\(3\) \{ width: 23%; \}/, 'The choice column stays compact beside the wider prompt');
assert.match(style, /#panel-task2 \.row-id, #panel-task2 \.topic \{ color: #b7b7b7; \}/, 'Question codes use the requested muted gray');
assert.match(style, /#panel-task2 \.question \{ font-size: calc\(1\.25rem/, 'Essay prompts have a stronger type hierarchy');
assert.match(style, /#panel-task2\.is-admin table \{ width: max\(100%, var\(--admin-table-min-width/, 'Admin prompts use a bounded table width rather than max-content');
assert.match(style, /@media \(max-width: 1100px\)/, 'iPad-width admin results use a responsive layout');
assert.match(style, /#panel-task2\.is-admin tbody td\[data-student-label\]/, 'Student answer columns have labels when stacked');
assert.match(page, /class="reading-controls" role="group"/, 'Reading controls remain visible outside the table header');
assert.match(page, /id="playback-speed"/, 'The prompt header has a playback-speed control');
assert.match(page, /id="text-size"/, 'The prompt header has a text-size control');
assert.doesNotMatch(page, /<select id="(?:playback-speed|text-size)"/, 'Reading controls use styled menus rather than native select lists');
assert.match(page, /id="type-head"><span class="visually-hidden">題型選擇<\/span>/, 'The repeated choice-column heading is visually hidden');
assert.match(style, /\.choice-menu\.is-compact/, 'Speed and size menus have a compact custom design');
assert.match(app, /idCell\.append\(node\('span', 'row-id', item\.id\), node\('span', 'topic', item\.topic\), audioButton\('task2', item\)\)/, 'Audio and question ID share one compact column');
assert.match(page, /id="task2-progress" role="progressbar"/, 'Task 2 shows answer progress as a bar and count');
assert.match(page, /data-task2-view="unanswered"/, 'Students can filter unanswered prompts');
assert.match(page, /data-task2-view="review"/, 'Students can revisit incorrect prompts');
assert.match(app, /window\.setInterval\(\(\) => \{ void refreshAdmin\(\); \}, 2000\)/, 'Admin presence and answers refresh every two seconds');
assert.match(app, /adminSlots\.length < 10/, 'The admin table has at most ten student columns');
assert.match(app, /ielts_preview_student_sync/, 'Student choices use the protected shared save');
assert.match(app, /ielts_preview_admin_snapshot/, 'Admin columns use the protected shared read');
assert.match(page, /id="admin-labels-toggle"[^>]+hidden/, 'Only signed-in admins can open label editing');
assert.match(app, /ielts_preview_admin_type_labels/, 'Admin label edits use the protected shared RPC');
assert.match(typeSchema, /revoke all on ielts_preview_private\.type_labels from public, anon, authenticated/, 'Answer key is not directly available to students');
assert.match(feedbackSchema, /public\.flashcard_session_student_id\(p_token\)/, 'Feedback requires a valid student session');
assert.match(feedbackSchema, /where a\.student_id = v_student/, 'Feedback covers only the signed-in student’s saved answers');
assert.match(feedbackSchema, /join ielts_preview_private\.type_labels/, 'Correct types come from the private answer key');
assert.match(app, /class="task2-feedback"|node\('p', 'task2-feedback'\)/, 'Task 2 shows feedback directly below each selected choice');
assert.match(app, /EdmundAnswerSound\?\.play\(result\.correct === true\)/, 'Right and wrong choices trigger the matching sound');
assert.doesNotMatch(page, /T2-001.{0,100}Opinions/, 'The static page does not publish the answer key');
const searchFunction = app.match(/  function matchesQuestionSearch\(row, search, prefix\) \{[\s\S]*?\n  \}/)?.[0];
assert.ok(searchFunction, 'Exact question-number search exists');
const matchesQuestionSearch = new Function(`${searchFunction}; return matchesQuestionSearch;`)();
for (const [typed, id] of [['2','T2-002'], ['02','T2-002'], ['002','T2-002'], ['16','T2-016'], ['T-016','T2-016'], ['T2-16','T2-016']]) {
  assert.equal(matchesQuestionSearch({dataset:{questionId:id,search:''}},typed,'T2'),true, `${typed} finds ${id}`);
  assert.equal(matchesQuestionSearch({dataset:{questionId:'T2-001',search:''}},typed,'T2'),false, `${typed} does not return another question`);
}
assert.match(liveSchema, /revoke all on all tables in schema ielts_preview_private from public, anon, authenticated/, 'Private student data has no direct browser table access');
assert.doesNotMatch(app, /IESL\$A%T/, 'Admin password is not embedded in client code');
for (const type of ['Opinions', 'Discuss both views + Opinions', 'Advantages & Disadvantages', 'Cause & Solution', 'Direct question']) {
  assert.ok(app.includes(type), `${type} is available in the dropdown`);
}
console.log('IELTS preview: 60 diagrams, 242 bilingual essays, 302 three-voice clips, three Task 1 answer columns verified.');
