-- Reading Comprehension student submissions and question-by-question feedback.
-- Tables are not exposed directly. All access is through token-checking RPCs.

create table if not exists public.reading_student_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.flashcard_students(id) on delete cascade,
  system text not null check (system in ('dse', 'ielts')),
  source_id text not null,
  source_revision text not null default 'v1',
  title text not null,
  exam_year integer,
  attempt_id uuid,
  questions jsonb not null default '[]'::jsonb,
  created_by_admin boolean not null default false,
  created_by_admin_name text,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reading_student_submissions_attempt_unique unique (student_id, system, attempt_id),
  constraint reading_student_submissions_year_check check (exam_year is null or exam_year between 2000 and 2100),
  constraint reading_student_submissions_questions_check check (jsonb_typeof(questions) = 'array')
);

create index if not exists reading_student_submissions_student_date_idx
  on public.reading_student_submissions(student_id, submitted_at desc);
create index if not exists reading_student_submissions_date_idx
  on public.reading_student_submissions(submitted_at desc);

create table if not exists public.reading_student_submission_feedback (
  submission_id uuid primary key references public.reading_student_submissions(id) on delete cascade,
  question_feedback jsonb not null default '[]'::jsonb,
  overall_comment text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  admin_name text not null,
  published_at timestamptz,
  student_read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reading_student_submission_feedback_questions_check check (jsonb_typeof(question_feedback) = 'array')
);

create table if not exists public.reading_submission_admin_sessions (
  token uuid primary key default gen_random_uuid(),
  admin_name text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '12 hours')
);
create index if not exists reading_submission_admin_sessions_expiry_idx
  on public.reading_submission_admin_sessions(expires_at);

alter table public.reading_student_submissions enable row level security;
alter table public.reading_student_submission_feedback enable row level security;
alter table public.reading_submission_admin_sessions enable row level security;

revoke all on table public.reading_student_submissions from anon, authenticated;
revoke all on table public.reading_student_submission_feedback from anon, authenticated;
revoke all on table public.reading_submission_admin_sessions from anon, authenticated;

create or replace function public._reading_submission_questions_valid(p_questions jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select pg_catalog.jsonb_typeof(p_questions) = 'array'
    and pg_catalog.jsonb_array_length(p_questions) between 1 and 200
    and pg_catalog.octet_length(p_questions::text) <= 500000
    and not exists (
      select 1
      from pg_catalog.jsonb_array_elements(p_questions) item
      where pg_catalog.jsonb_typeof(item) <> 'object'
        or coalesce(item->>'key', '') !~ '^q[0-9]{1,3}$'
        or pg_catalog.char_length(coalesce(item->>'prompt', '')) not between 1 and 10000
        or pg_catalog.char_length(coalesce(item->>'answer', '')) not between 1 and 10000
        or pg_catalog.char_length(coalesce(item->>'context', '')) > 10000
        or pg_catalog.char_length(coalesce(item->>'correctAnswer', '')) > 10000
    )
$$;

create or replace function public._reading_submission_admin_name(p_token uuid)
returns text
language sql
security definer
set search_path = ''
as $$
  select s.admin_name
  from public.reading_submission_admin_sessions s
  where s.token = p_token and s.expires_at > pg_catalog.now()
  limit 1
$$;

create or replace function public.reading_submission_capture(
  p_token uuid,
  p_attempt_id uuid,
  p_system text,
  p_source_id text,
  p_source_revision text,
  p_title text,
  p_exam_year integer,
  p_questions jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_student uuid;
  v_submission public.reading_student_submissions%rowtype;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  v_student := public.flashcard_session_student_id(p_token);
  if v_student is null then
    raise exception 'Invalid student session' using errcode = '42501';
  end if;
  if p_attempt_id is null or p_system not in ('dse', 'ielts')
     or pg_catalog.char_length(coalesce(p_source_id, '')) not between 1 and 160
     or pg_catalog.char_length(coalesce(p_source_revision, 'v1')) not between 1 and 100
     or pg_catalog.char_length(coalesce(p_title, '')) not between 1 and 500
     or (p_exam_year is not null and p_exam_year not between 2000 and 2100)
     or not public._reading_submission_questions_valid(p_questions) then
    raise exception 'Invalid reading submission' using errcode = '22023';
  end if;
  if p_system = 'ielts' then
    if not exists (
      select 1 from public.reading_comprehension_attempts a
      where a.id = p_attempt_id and a.student_id = v_student and a.article_id = p_source_id
    ) then raise exception 'Attempt not found' using errcode = 'P0002'; end if;
  else
    if not exists (
      select 1 from public.dse_reading_attempts a
      where a.id = p_attempt_id and a.student_id = v_student and a.paper_id = p_source_id and a.status = 'submitted'
    ) then raise exception 'Submitted attempt not found' using errcode = 'P0002'; end if;
  end if;

  insert into public.reading_student_submissions(
    student_id, system, source_id, source_revision, title, exam_year, attempt_id, questions, submitted_at
  ) values (
    v_student, p_system, pg_catalog.btrim(p_source_id), coalesce(nullif(pg_catalog.btrim(p_source_revision), ''), 'v1'),
    pg_catalog.btrim(p_title), p_exam_year, p_attempt_id, p_questions, pg_catalog.now()
  )
  on conflict (student_id, system, attempt_id) do update set
    source_id = excluded.source_id,
    source_revision = excluded.source_revision,
    title = excluded.title,
    exam_year = excluded.exam_year,
    questions = excluded.questions,
    submitted_at = excluded.submitted_at,
    updated_at = pg_catalog.now()
  returning * into v_submission;

  return pg_catalog.jsonb_build_object('id', v_submission.id, 'submittedAt', v_submission.submitted_at);
end;
$$;

create or replace function public.reading_submission_list(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_student uuid; v_result jsonb;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_student := public.flashcard_session_student_id(p_token);
  if v_student is null then raise exception 'Invalid student session' using errcode='42501'; end if;
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
    'id', s.id, 'system', s.system, 'sourceId', s.source_id, 'title', s.title,
    'examYear', s.exam_year, 'questionCount', pg_catalog.jsonb_array_length(s.questions),
    'submittedAt', s.submitted_at, 'feedbackPublished', (f.status = 'published')
  ) order by s.submitted_at desc), '[]'::jsonb)
  into v_result
  from public.reading_student_submissions s
  left join public.reading_student_submission_feedback f on f.submission_id = s.id
  where s.student_id = v_student;
  return v_result;
end;
$$;

create or replace function public.reading_submission_detail(p_token uuid, p_submission_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_student uuid; v_result jsonb;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_student := public.flashcard_session_student_id(p_token);
  if v_student is null then raise exception 'Invalid student session' using errcode='42501'; end if;
  select pg_catalog.jsonb_build_object(
    'id', s.id, 'system', s.system, 'sourceId', s.source_id, 'sourceRevision', s.source_revision,
    'title', s.title, 'examYear', s.exam_year, 'questions', s.questions, 'submittedAt', s.submitted_at,
    'feedback', case when f.status = 'published' then pg_catalog.jsonb_build_object(
      'questionFeedback', f.question_feedback, 'overallComment', f.overall_comment,
      'publishedAt', f.published_at, 'status', f.status
    ) else null end
  ) into v_result
  from public.reading_student_submissions s
  left join public.reading_student_submission_feedback f on f.submission_id = s.id
  where s.id = p_submission_id and s.student_id = v_student;
  if v_result is null then raise exception 'Submission not found' using errcode='P0002'; end if;
  update public.reading_student_submission_feedback
    set student_read_at = coalesce(student_read_at, pg_catalog.now())
    where submission_id = p_submission_id and status = 'published';
  return v_result;
end;
$$;

create or replace function public.reading_submission_admin_login(p_name text, p_password text)
returns table(admin_name text, admin_token uuid, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare v_token uuid; v_expiry timestamptz;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if not public.flashcard_admin_ok(p_name, p_password) then return; end if;
  delete from public.reading_submission_admin_sessions as session_row
    where session_row.expires_at <= pg_catalog.now();
  insert into public.reading_submission_admin_sessions(admin_name)
    values (pg_catalog.btrim(p_name))
    returning token, reading_submission_admin_sessions.expires_at into v_token, v_expiry;
  return query select pg_catalog.btrim(p_name), v_token, v_expiry;
end;
$$;

create or replace function public.reading_submission_admin_profile(p_token uuid)
returns table(admin_name text, admin_token uuid, expires_at timestamptz)
language sql
security definer
set search_path = ''
as $$
  select s.admin_name, s.token, s.expires_at
  from public.reading_submission_admin_sessions s
  where s.token = p_token and s.expires_at > pg_catalog.now()
$$;

create or replace function public.reading_submission_admin_logout(p_token uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.reading_submission_admin_sessions where token = p_token;
  return found;
end;
$$;

create or replace function public.reading_submission_admin_dashboard(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_admin text; v_students jsonb; v_submissions jsonb;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_admin := public._reading_submission_admin_name(p_token);
  if v_admin is null then raise exception 'Invalid admin session' using errcode='42501'; end if;
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
    'id', st.id, 'name', st.name, 'submissionCount', coalesce(x.submission_count, 0),
    'lastSubmittedAt', x.last_submitted_at
  ) order by st.name), '[]'::jsonb)
  into v_students
  from public.flashcard_students st
  left join lateral (
    select count(*) submission_count, max(s.submitted_at) last_submitted_at
    from public.reading_student_submissions s where s.student_id = st.id
  ) x on true
  where st.deleted_at is null;

  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
    'id', s.id, 'studentId', s.student_id, 'studentName', st.name, 'system', s.system,
    'sourceId', s.source_id, 'title', s.title, 'examYear', s.exam_year,
    'questionCount', pg_catalog.jsonb_array_length(s.questions), 'submittedAt', s.submitted_at,
    'createdByAdmin', s.created_by_admin, 'feedbackStatus', coalesce(f.status, 'none')
  ) order by s.submitted_at desc), '[]'::jsonb)
  into v_submissions
  from public.reading_student_submissions s
  join public.flashcard_students st on st.id = s.student_id
  left join public.reading_student_submission_feedback f on f.submission_id = s.id;
  return pg_catalog.jsonb_build_object('students', v_students, 'submissions', v_submissions);
end;
$$;

create or replace function public.reading_submission_admin_detail(p_token uuid, p_submission_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_admin text; v_result jsonb;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_admin := public._reading_submission_admin_name(p_token);
  if v_admin is null then raise exception 'Invalid admin session' using errcode='42501'; end if;
  select pg_catalog.jsonb_build_object(
    'id', s.id, 'studentId', s.student_id, 'studentName', st.name, 'system', s.system,
    'sourceId', s.source_id, 'sourceRevision', s.source_revision, 'title', s.title,
    'examYear', s.exam_year, 'questions', s.questions, 'submittedAt', s.submitted_at,
    'createdByAdmin', s.created_by_admin,
    'feedback', case when f.submission_id is null then null else pg_catalog.jsonb_build_object(
      'questionFeedback', f.question_feedback, 'overallComment', f.overall_comment,
      'status', f.status, 'publishedAt', f.published_at, 'updatedAt', f.updated_at,
      'studentReadAt', f.student_read_at
    ) end
  ) into v_result
  from public.reading_student_submissions s
  join public.flashcard_students st on st.id = s.student_id
  left join public.reading_student_submission_feedback f on f.submission_id = s.id
  where s.id = p_submission_id;
  if v_result is null then raise exception 'Submission not found' using errcode='P0002'; end if;
  return v_result;
end;
$$;

create or replace function public.reading_submission_admin_save_feedback(
  p_token uuid,
  p_submission_id uuid,
  p_question_feedback jsonb,
  p_overall_comment text,
  p_status text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_admin text; v_result public.reading_student_submission_feedback%rowtype;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_admin := public._reading_submission_admin_name(p_token);
  if v_admin is null then raise exception 'Invalid admin session' using errcode='42501'; end if;
  if not exists (select 1 from public.reading_student_submissions where id = p_submission_id)
     or p_status not in ('draft', 'published')
     or pg_catalog.jsonb_typeof(p_question_feedback) <> 'array'
     or pg_catalog.jsonb_array_length(p_question_feedback) > 200
     or pg_catalog.octet_length(p_question_feedback::text) > 500000
     or pg_catalog.char_length(coalesce(p_overall_comment, '')) > 50000
     or exists (
       select 1 from pg_catalog.jsonb_array_elements(p_question_feedback) item
       where pg_catalog.jsonb_typeof(item) <> 'object'
         or coalesce(item->>'key', '') !~ '^q[0-9]{1,3}$'
         or pg_catalog.char_length(coalesce(item->>'feedback', '')) > 50000
     ) then raise exception 'Invalid feedback' using errcode='22023'; end if;
  insert into public.reading_student_submission_feedback(
    submission_id, question_feedback, overall_comment, status, admin_name, published_at
  ) values (
    p_submission_id, p_question_feedback, coalesce(p_overall_comment, ''), p_status, v_admin,
    case when p_status = 'published' then pg_catalog.now() else null end
  )
  on conflict (submission_id) do update set
    question_feedback = excluded.question_feedback,
    overall_comment = excluded.overall_comment,
    status = excluded.status,
    admin_name = excluded.admin_name,
    published_at = case when excluded.status = 'published' then pg_catalog.now() else null end,
    updated_at = pg_catalog.now()
  returning * into v_result;
  return pg_catalog.jsonb_build_object('status', v_result.status, 'updatedAt', v_result.updated_at, 'publishedAt', v_result.published_at);
end;
$$;

create or replace function public.reading_submission_admin_proxy_submit(
  p_token uuid,
  p_student_id uuid,
  p_system text,
  p_source_id text,
  p_source_revision text,
  p_title text,
  p_exam_year integer,
  p_questions jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_admin text; v_submission public.reading_student_submissions%rowtype;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501'; end if;
  v_admin := public._reading_submission_admin_name(p_token);
  if v_admin is null then raise exception 'Invalid admin session' using errcode='42501'; end if;
  if not exists (select 1 from public.flashcard_students where id = p_student_id and deleted_at is null)
     or p_system not in ('dse', 'ielts')
     or pg_catalog.char_length(coalesce(p_source_id, '')) not between 1 and 160
     or pg_catalog.char_length(coalesce(p_source_revision, 'v1')) not between 1 and 100
     or pg_catalog.char_length(coalesce(p_title, '')) not between 1 and 500
     or (p_exam_year is not null and p_exam_year not between 2000 and 2100)
     or not public._reading_submission_questions_valid(p_questions) then
    raise exception 'Invalid proxy submission' using errcode='22023';
  end if;
  insert into public.reading_student_submissions(
    student_id, system, source_id, source_revision, title, exam_year, questions,
    created_by_admin, created_by_admin_name
  ) values (
    p_student_id, p_system, pg_catalog.btrim(p_source_id), coalesce(nullif(pg_catalog.btrim(p_source_revision), ''), 'v1'),
    pg_catalog.btrim(p_title), p_exam_year, p_questions, true, v_admin
  ) returning * into v_submission;
  return pg_catalog.jsonb_build_object('id', v_submission.id, 'submittedAt', v_submission.submitted_at);
end;
$$;

revoke all on function public._reading_submission_questions_valid(jsonb) from public, anon, authenticated;
revoke all on function public._reading_submission_admin_name(uuid) from public, anon, authenticated;

revoke all on function public.reading_submission_capture(uuid,uuid,text,text,text,text,integer,jsonb) from public;
revoke all on function public.reading_submission_list(uuid) from public;
revoke all on function public.reading_submission_detail(uuid,uuid) from public;
revoke all on function public.reading_submission_admin_login(text,text) from public;
revoke all on function public.reading_submission_admin_profile(uuid) from public;
revoke all on function public.reading_submission_admin_logout(uuid) from public;
revoke all on function public.reading_submission_admin_dashboard(uuid) from public;
revoke all on function public.reading_submission_admin_detail(uuid,uuid) from public;
revoke all on function public.reading_submission_admin_save_feedback(uuid,uuid,jsonb,text,text) from public;
revoke all on function public.reading_submission_admin_proxy_submit(uuid,uuid,text,text,text,text,integer,jsonb) from public;

grant execute on function public.reading_submission_capture(uuid,uuid,text,text,text,text,integer,jsonb) to anon, authenticated;
grant execute on function public.reading_submission_list(uuid) to anon, authenticated;
grant execute on function public.reading_submission_detail(uuid,uuid) to anon, authenticated;
grant execute on function public.reading_submission_admin_login(text,text) to anon, authenticated;
grant execute on function public.reading_submission_admin_profile(uuid) to anon, authenticated;
grant execute on function public.reading_submission_admin_logout(uuid) to anon, authenticated;
grant execute on function public.reading_submission_admin_dashboard(uuid) to anon, authenticated;
grant execute on function public.reading_submission_admin_detail(uuid,uuid) to anon, authenticated;
grant execute on function public.reading_submission_admin_save_feedback(uuid,uuid,jsonb,text,text) to anon, authenticated;
grant execute on function public.reading_submission_admin_proxy_submit(uuid,uuid,text,text,text,text,integer,jsonb) to anon, authenticated;
