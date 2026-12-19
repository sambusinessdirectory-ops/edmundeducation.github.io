import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildReadingSubmissionQuestions, readingQuestionGrade, readingFeedbackSections, matchesReadingGrade } from '../reading-student-submissions.mjs';
import { usefulReadingInstruction } from '../reading-submission-source.mjs';
import { normalizeReadingRuns } from '../reading-submission-rich-text.mjs';
import { passageReferences, passageSegments } from '../reading-passage-evidence.mjs';

const [html, runtime, studentRuntime, sourceRuntime, css, richRuntime, adminHtml, adminCss, adminRuntime, sql, tick, cross] = await Promise.all([
  readFile(new URL('../reading-comprehension.html', import.meta.url), 'utf8'),
  readFile(new URL('../reading-comprehension.js', import.meta.url), 'utf8'),
  readFile(new URL('../reading-student-submissions.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-source.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../reading-comprehension.css', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-rich-text.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.html', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.css', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.js', import.meta.url), 'utf8'),
  readFile(new URL('../supabase-reading-student-submissions.sql', import.meta.url), 'utf8'),
  readFile(new URL('../reading-feedback-icons/tick.webp', import.meta.url)),
  readFile(new URL('../reading-feedback-icons/cross.webp', import.meta.url))
]);

assert.match(html, /data-enter-student-submissions/);
assert.match(html, /data-view="student-submissions"/);
assert.match(html, /reading-submission-admin\.html/);
assert.match(studentRuntime, /reading_submission_capture/);
assert.match(richRuntime, /reading-feedback-mascots\/\$\{mascot\}\.png/);
assert.match(runtime, /await transferCurrentReadingSubmission\(payload\)/);
assert.match(runtime, /await transferCurrentReadingSubmission\(\)/);
assert.match(adminHtml, /data-admin-login-form/);
assert.match(adminHtml, /data-proxy-form/);
const adminVersion = adminHtml.match(/reading-submission-admin\.css\?v=([\w-]+)/)?.[1];
assert.ok(adminVersion && adminHtml.includes('reading-submission-admin.js?v=' + adminVersion));
assert.match(adminRuntime, /overallRuns/);
assert.match(studentRuntime, /overallRuns/);
const pair = { parts: [{ key: 'i' }, { key: 'ii' }] };
assert.equal(usefulReadingInstruction('Answer every question using the passage.'), '');
assert.equal(usefulReadingInstruction('Choose TWO answers.'), 'Choose TWO answers.');
const grades = ['correct', 'partial', 'wrong', ''];
for (const [filter, expected] of Object.entries({
  all: grades, correct: ['correct'], partial: ['partial'], wrong: ['wrong'], review: ['partial', 'wrong']
})) {
  assert.deepEqual(grades.filter(grade => matchesReadingGrade(filter, grade)), expected);
}
const gradedPair = (first, second) => ({ partFeedback: [
  { key: 'ii', feedback: second }, { key: 'i', feedback: first }
] });
assert.equal(readingQuestionGrade(pair, gradedPair('（1/1）', '（1/1）')), 'correct');
assert.equal(readingQuestionGrade(pair, gradedPair('（0/1）', '（1/1）')), 'partial');
assert.equal(readingQuestionGrade(pair, gradedPair('（0/1）', '（0/1）')), 'wrong');
assert.equal(readingQuestionGrade(pair, gradedPair('（1/1）', '')), '');
assert.equal(readingQuestionGrade({}, { feedback: '(2/4) Example' }), 'partial');
assert.equal(readingQuestionGrade({}, { feedback: 'See 1/2 of the text.' }), '');
assert.equal(readingQuestionGrade({ isCorrect: true }, { isCorrect: false }), 'wrong');
assert.match(adminCss, /\[hidden\]\{display:none!important\}/);
assert.match(adminRuntime, /reading_submission_admin_save_feedback/);
assert.match(adminRuntime, /reading_submission_admin_proxy_submit/);
assert.match(adminRuntime, /createReadingHorseBadge/);
assert.match(adminRuntime, /feedbackRuns/);
assert.match(studentRuntime, /reading-submission-rich-text\.mjs\?v=20261204-2/);
assert.match(adminCss, /--midnight:#272757/);
assert.match(adminCss, /reading-highlight-button\.is-orange/);
assert.doesNotMatch(`${studentRuntime}\n${adminRuntime}`, /建議寫法\s*-\s*抄寫/);
assert.doesNotMatch(studentRuntime, /已提交/);
assert.match(html, /data-reading-feedback-progress/);
assert.match(html, /data-reading-passage-window/);
const article = { paragraphs: [{text: 'one two three four'}, {text: 'one more'}] };
const review = {questions: [{key:'q1', number:1},{key:'q2', number:2}],feedback: {questionFeedback:[
  {key:'q1',passageRefs:[{paragraph:0,quote:'one two'}, {paragraph:0,quote:'four'}]},
  {key:'q2',partFeedback:[{key:'ii',passageRefs:[{paragraph:0,quote:'two three',kind:'possible'}]}]}
]}};
const quotes = passageReferences(review, article);
assert.deepEqual(quotes.map(r => r.label), ['Q1','Q1','Q2(ii)']);
assert.deepEqual(passageSegments(quotes).map(r => r.kind), ['evidence','shared','possible','evidence']);
assert.deepEqual(passageSegments(quotes).map(r => r.targets), [['Q1'],['Q1','Q2(ii)'],['Q2(ii)'],['Q1']]);
const samePart = [quotes[0], {...quotes[0], possible:true, start:1, end:2}];
assert.deepEqual(passageSegments(samePart).map(r=>r.targets), [['Q1'],['Q1'],['Q1']]);
assert.equal(passageReferences({...review,feedback:null},article).length,0);
assert.equal(passageReferences(review,{paragraphs:[{text:'replaced'}]}).length,0);
const oldReview = {questions:review.questions, feedback:{questionFeedback:[
  {key:'q1',feedback:'“one two”',evidence:'one two'},
  {key:'q2',feedback:'“one more”'}
]}};
assert.deepEqual(passageReferences(oldReview, article).map(ref=>ref.index),[0,1]);
assert.deepEqual(passageReferences(oldReview,{paragraphs:[{text:'one two and one two'}]}),[]);
assert.match(adminRuntime, /result\.passageRefs/);
assert.match(studentRuntime, /reading-feedback-icons\/tick\.webp/);
assert.match(studentRuntime, /reading-feedback-icons\/cross\.webp/);
assert.match(studentRuntime, /reading-submission-question-nav/);
assert.match(studentRuntime, /reading-question-bookmark/);
assert.match(studentRuntime, /partFeedback/);
const segmented = {feedbackLayout: 'skill-practice', feedback: '解釋。\n再讀。\n\n技巧。\n\n練習。', feedbackRuns: [
  {start: 0, end: 2, highlight: 'red'}, { start: 9, end: 11, highlight: 'orange' },
  {start: 14, end: 16, highlight: 'green'}
]};
const sections = readingFeedbackSections(segmented);
assert.deepEqual(sections.map(item => item.content), ['解釋。\n再讀。', '技巧。', '練習。']);
assert.deepEqual(sections.map(({ content, runs }) => content.slice(runs[0].start, runs[0].end)), ['解釋', '技巧', '練習']);
assert.equal(readingFeedbackSections({feedback: segmented.feedback}), null);
assert.equal(readingFeedbackSections({...segmented, feedback:'One\n\nTwo'}), null);
assert.match(adminRuntime, /result\.feedbackLayout/);
assert.match(adminRuntime, /data\.questionEvidence|questionEvidence/);
assert.match(adminRuntime, /partFeedback/);
assert.match(adminRuntime, /data-question-correctness/);
assert.match(adminRuntime, /isCorrect: correctness === 'correct'/);
assert.match(sourceRuntime, /appendReadingQuestionStructure/);
assert.match(sourceRuntime, /reading-feedback-source-table/);
assert.match(sourceRuntime, /reading-feedback-source-figure/);
assert.match(css, /reading-passage-resize\.is-nw/);
assert.ok(tick.length > 100 && cross.length > 100);
assert.match(adminRuntime, /ui\.loginView\.hidden = true; ui\.app\.hidden = false; setStatus\(ui\.loginStatus\)/);

for (const table of ['reading_student_submissions', 'reading_student_submission_feedback', 'reading_submission_admin_sessions']) {
  assert.match(sql, new RegExp(`alter table public\\.${table} enable row level security`, 'i'));
  assert.match(sql, new RegExp(`revoke all on table public\\.${table} from anon, authenticated`, 'i'));
}
assert.match(sql, /flashcard_session_student_id\(p_token\)/);
assert.match(sql, /flashcard_admin_ok\(p_name, p_password\)/);
assert.match(sql, /session_row\.expires_at <= pg_catalog\.now\(\)/);
assert.match(sql, /revoke all on function public\.reading_submission_admin_save_feedback[^;]+ from public/i);

const questions = buildReadingSubmissionQuestions({ questions: [
  { number: 1, type: 'choice', prompt: 'Choose the best answer.' },
  { number: 2, type: 'parts', prompt: 'Complete both parts.', context: '(i) ___ (ii) ___', parts: [{ key: 'i', label: '(i)' }, { key: 'ii', label: '(ii)' }] },
  { number: 3, type: 'text', prompt: 'Not answered.' }
] }, { q1: 'B', q2_i: 'alpha', q2_ii: 'beta' }, {
  question_results: [{ question_number: 1, correct: false, correct_answer: 'A' }]
});

assert.deepEqual(questions, [
  { key: 'q1', number: 1, prompt: 'Choose the best answer.', context: '', type: 'choice', parts: [{ key: '', label: '', answer: 'B' }], answer: 'B', correctAnswer: 'A', isCorrect: false },
  { key: 'q2', number: 2, prompt: 'Complete both parts.', context: '(i) ___ (ii) ___', type: 'parts', parts: [{ key: 'i', label: '(i)', answer: 'alpha' }, { key: 'ii', label: '(ii)', answer: 'beta' }], answer: '(i) alpha\n(ii) beta', correctAnswer: '', isCorrect: null }
]);

const alternateResultShape = buildReadingSubmissionQuestions({ questions: [
  { number: 7, type: 'choice', prompt: 'Alternate result fields.' }
] }, { q7: 'C' }, {
  questionResults: { 7: { is_correct: true, correctAnswer: 'C' } }
});
assert.deepEqual(alternateResultShape[0], {
  key: 'q7', number: 7, prompt: 'Alternate result fields.', context: '', type: 'choice',
  parts: [{ key: '', label: '', answer: 'C' }], answer: 'C', correctAnswer: 'C', isCorrect: true
});

assert.deepEqual(normalizeReadingRuns('Edmund feedback', [
  { start: 0, end: 6, highlight: 'orange' },
  { start: -1, end: 2, highlight: 'red' },
  { start: 7, end: 15, highlight: 'unknown' }
]), [{ start: 0, end: 6, highlight: 'orange' }]);

console.log('Reading student submissions passed: source-faithful questions, compact result icons, passage window, progress, bookmarks, evidence, sub-parts, admin feedback, and RLS RPCs.');
