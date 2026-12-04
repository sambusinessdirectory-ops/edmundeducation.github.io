import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildReadingSubmissionQuestions } from '../reading-student-submissions.mjs';
import { normalizeReadingRuns } from '../reading-submission-rich-text.mjs';

const [html, runtime, studentRuntime, richRuntime, adminHtml, adminCss, adminRuntime, sql] = await Promise.all([
  readFile(new URL('../reading-comprehension.html', import.meta.url), 'utf8'),
  readFile(new URL('../reading-comprehension.js', import.meta.url), 'utf8'),
  readFile(new URL('../reading-student-submissions.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-rich-text.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.html', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.css', import.meta.url), 'utf8'),
  readFile(new URL('../reading-submission-admin.js', import.meta.url), 'utf8'),
  readFile(new URL('../supabase-reading-student-submissions.sql', import.meta.url), 'utf8')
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
assert.match(adminHtml, /reading-submission-admin\.css\?v=20261204-writing-style2/);
assert.match(adminCss, /\[hidden\]\{display:none!important\}/);
assert.match(adminRuntime, /reading_submission_admin_save_feedback/);
assert.match(adminRuntime, /reading_submission_admin_proxy_submit/);
assert.match(adminRuntime, /createReadingHorseBadge/);
assert.match(adminRuntime, /feedbackRuns/);
assert.match(studentRuntime, /reading-submission-rich-text\.mjs\?v=20261204-2/);
assert.match(adminCss, /--midnight:#272757/);
assert.match(adminCss, /reading-highlight-button\.is-orange/);
assert.doesNotMatch(`${studentRuntime}\n${adminRuntime}`, /建議寫法\s*-\s*抄寫/);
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
  { key: 'q1', number: 1, prompt: 'Choose the best answer.', context: '', type: 'choice', answer: 'B', correctAnswer: 'A', isCorrect: false },
  { key: 'q2', number: 2, prompt: 'Complete both parts.', context: '(i) ___ (ii) ___', type: 'parts', answer: '(i) alpha\n(ii) beta', correctAnswer: '', isCorrect: null }
]);

assert.deepEqual(normalizeReadingRuns('Edmund feedback', [
  { start: 0, end: 6, highlight: 'orange' },
  { start: -1, end: 2, highlight: 'red' },
  { start: 7, end: 15, highlight: 'unknown' }
]), [{ start: 0, end: 6, highlight: 'orange' }]);

console.log('Reading student submissions passed: capture, admin feedback, Writing-style horse markers, persistent highlights, RLS RPCs, and question snapshots.');
