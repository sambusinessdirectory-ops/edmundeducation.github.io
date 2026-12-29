// Derive the forward-only migration from the installed 12-lesson contract.
// Keep previous account authorization, locks, idempotency, and row validation.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const old=fs.readFileSync(new URL('../supabase-proverb-system-lessons-4-12.sql',import.meta.url),'utf8');
const target=new URL('../supabase/migrations/20261229103220_proverb_edition_counts.sql',import.meta.url);
const first="'proverb-01', 'proverb-02', 'proverb-03'";
const existing=Array.from({length:12},(_,i)=>"'proverb-"+String(i+1).padStart(2,'0')+"'").join(', ');
const bank="'^proverb-(0[1-9]|[1-9][0-9]{1,2}|1[01][0-9]{2}|120[0-5])$'";
const start=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i);return s.slice(i,j)};
let intro=start(old,'begin;', 'create or replace function public._proverb_system_result_valid')
 .replace('proverb-system-lessons-4-12','proverb-system-proverb-editions')
 .replaceAll('not in ('+existing+')',()=>'!~ '+bank);
let validator=start(old,'create or replace function public._proverb_system_result_valid','create or replace function public._proverb_system_bookmark_payload_valid')
 .replace('public._proverb_system_result_valid(', 'public._proverb_system_edition_result_valid(')
 .replace('  p_result jsonb','  p_result jsonb,\n  p_edition text')
 .replace('if p_lesson_id not in ('+existing+')', ()=>'if p_lesson_id is null or p_lesson_id !~ '+bank)
 .replace("else '-q(0[1-9]|1[0-2])$' end", ()=>"when p_edition = '1' then '-q(0[1-9]|1[0-2])$' else '-q(0[1-9]|[12][0-9]|30)$' end")
 .replace('if v_question_id !~ v_question_pattern then',`if v_question_id !~ v_question_pattern
      or (p_edition <> '1' and coalesce(p_result -> 'questionState' -> v_question_id ->> 'curationVersion', '') <> p_edition)
      or (p_edition = '1' and p_result -> 'questionState' -> v_question_id ? 'curationVersion'
          and p_result -> 'questionState' -> v_question_id ->> 'curationVersion' is distinct from '2026-10-28.1')
    then`);
const legacyCondition=`(p_edition = '1' and p_lesson_id in (${existing}))`;
validator=validator.replace('    or p_result is null',`    or p_edition is null
    or not (${legacyCondition}
      or p_edition = '2026-12-29.1')
    or p_result is null`);
const guard=`-- The original two-argument function also appears in a table CHECK.
-- A second CHECK below binds each row to its declared edition, including
-- empty attempts where no answer has been recorded yet.
create or replace function public._proverb_system_result_valid(p_lesson_id text,p_result jsonb)
returns boolean language sql immutable set search_path = ''
as $$
  select public._proverb_system_edition_result_valid(p_lesson_id,p_result,'1')
      or public._proverb_system_edition_result_valid(p_lesson_id,p_result,'2026-12-29.1');
$$;
revoke all on function public._proverb_system_edition_result_valid(text,jsonb,text)
  from public, anon, authenticated, service_role;

`;
const fix=s=>s.replaceAll('not in ('+existing+')',()=>'!~ '+bank).replaceAll('in ('+existing+')',()=>'~ '+bank)
 .replaceAll("else '-q(0[1-9]|1[0-2])$' end",()=>"else '-q(0[1-9]|[12][0-9]|30)$' end");
const bind=(prefix='')=>{
 const id=prefix+'lesson_id',v=prefix+'lesson_version',n=prefix+'total_count';
 return `((${v} = '1' and ${id} in (${existing})
          and ${n} = case when ${id} in (${first}) then 50 else 12 end)
       or (${v} = '2026-12-29.1' and ${n} = case when ${id} in (${first}) then 50 else 30 end))`;
};
const bookmarks=fix(start(old,'create or replace function public._proverb_system_bookmark_payload_valid','alter table public.proverb_system_attempts'));
const constraints=fix(start(old,'alter table public.proverb_system_attempts','create or replace function public.proverb_system_upsert_attempt'))
 .replace('alter table public.proverb_system_attempts\n  drop constraint if exists proverb_system_attempts_total_count_check;',`alter table public.proverb_system_attempts
  drop constraint if exists proverb_system_attempts_lesson_version_check,
  drop constraint if exists proverb_system_attempts_edition_result_check,
  drop constraint if exists proverb_system_attempts_total_count_check;
alter table public.proverb_system_attempts
  add constraint proverb_system_attempts_edition_result_check
  check (public._proverb_system_edition_result_valid(lesson_id, result, lesson_version)) not valid;
alter table public.proverb_system_attempts
  validate constraint proverb_system_attempts_edition_result_check;`)
 .replace('check (total_count = case when lesson_id in ('+first+') then 50 else 12 end)', 'check '+bind());
const rpc=fix(start(old,'create or replace function public.proverb_system_upsert_attempt','create or replace function public.proverb_system_list_bookmarks_page'))
 .replace("    or p_lesson_version <> '1'",'    or p_lesson_version is null')
 .replace(/    or \(\(p_lesson_id in .*p_total_count <> 12\)\)/, '    or not '+bind('p_'))
 .replace('public._proverb_system_result_valid(p_lesson_id, p_result)','public._proverb_system_edition_result_valid(p_lesson_id, p_result, p_lesson_version)')
 .replace('1,000-row','3,000-row').replace(') >= 1000 then',') >= 3000 then');
const permissions=start(old,'revoke all on function public._proverb_system_result_valid','revoke all on function public.proverb_system_list_bookmarks_page');
const body='-- Preserve all historical records and allow revised 30- and 50-question editions.\n-- Apply only after the 1–12 migration. No attempts are rewritten.\n\n'+intro+validator+guard+bookmarks+constraints+rpc+permissions+"\nnotify pgrst, 'reload schema';\ncommit;\n";
assert(!body.includes('p_total_count <> 12')&&body.includes("p_lesson_version = '2026-12-29.1'")&&body.includes('>= 3000 then'));
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(target,'utf8'),body);
else fs.writeFileSync(target,body);
