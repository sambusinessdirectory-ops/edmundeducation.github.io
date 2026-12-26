-- Additive only. The original course tables are read-only in this feature.
begin;
create schema if not exists eddy_review_private;
revoke all on schema eddy_review_private from public,anon,authenticated;
grant usage on schema eddy_review_private to authenticated;

create table eddy_review_private.attempts (
  seq bigint generated always as identity primary key,
  student_id uuid not null references public.flashcard_students(id) on delete cascade,
  event_id uuid not null,
  run_id uuid not null,
  item_key text not null check (item_key ~ '^[0-9a-f]{24}$'),
  course text not null check (course in ('flash','sentence','idioms','proverbs','synonyms','polysemy','native','writing','advanced','common')),
  correct boolean not null,
  variant smallint not null check (variant between 0 and 31),
  answered_ms bigint not null check (answered_ms > 0),
  received_at timestamptz not null default now(),
  unique (student_id,event_id)
);
create index eddy_attempts_student_seq on eddy_review_private.attempts(student_id,seq);
alter table eddy_review_private.attempts enable row level security;
revoke all on eddy_review_private.attempts from public,anon,authenticated;

-- A Supabase device session alone does not identify the school account.
-- All private operations check both sessions. The caller never chooses a student ID.
create function eddy_review_private.owner_id(p_token uuid) returns uuid
language plpgsql stable security definer set search_path='' as $$
declare sid uuid;
begin
  if auth.uid() is null or p_token is null then raise exception 'Student login required' using errcode='42501'; end if;
  select s.id into sid from public.flashcard_student_session_profile(p_token) s
    where s.role='student' and (s.access->>'system:eddy-review.html') is distinct from 'false';
  if sid is null then raise exception 'Student session unavailable' using errcode='42501'; end if;
  return sid;
end $$;

create function eddy_review_private.sync(p_token uuid,p_events jsonb,p_after bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare sid uuid:=eddy_review_private.owner_id(p_token); result jsonb;
begin
  if p_events is null or jsonb_typeof(p_events)<>'array' or jsonb_array_length(p_events)>100
     or octet_length(p_events::text)>60000 or p_after is null or p_after<0 then
    raise exception 'Invalid review batch' using errcode='22023';
  end if;
  if jsonb_array_length(p_events)>0 then
    insert into eddy_review_private.attempts(student_id,event_id,run_id,item_key,course,correct,variant,answered_ms)
    select sid, e.id,e.run,e.item,e.source,e.ok,e.variant,
      least(e.at,(extract(epoch from now())*1000)::bigint)
    from jsonb_to_recordset(p_events) as e(id uuid,run uuid,item text,source text,ok boolean,variant smallint,at bigint)
    on conflict(student_id,event_id) do nothing;
  end if;
  select coalesce(jsonb_agg(to_jsonb(t) order by t.seq),'[]'::jsonb) into result from (
    select a.seq, a.event_id as id, a.run_id as run,a.item_key as item,a.course as source,
      a.correct as ok,a.variant,a.answered_ms as at
    from eddy_review_private.attempts a
    where a.student_id=sid and a.seq>p_after order by a.seq limit 500
  ) t;
  return result;
end $$;

-- Read existing published corrections that have a saved copy. Do not call the
-- course's student_open RPC because it changes student_read_at.
create function eddy_review_private.writing(p_token uuid,p_after text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare sid uuid:=eddy_review_private.owner_id(p_token); result jsonb;
begin
  if p_after is null or length(p_after)>256 then raise exception 'Invalid cursor' using errcode='22023'; end if;
  with visible as (
    select f.*,resource.exercise as exercise
    from public.writing_submission_feedback f
    join public.writing_submissions s on s.id=f.submission_id and s.student_id=sid
    join public.flashcard_students a on a.id=sid
    cross join lateral (select coalesce(nullif(s.topic_resource->>'exerciseId',''),
      case when s.topic_resource->>'id' like 'fill:%' then substring(s.topic_resource->>'id' from 6) end) as exercise) resource
    where f.student_id=sid and f.status='published' and f.published_at is not null
      and f.student_read_at is not null and s.deleted_at is null
      and (a.access->>'system:writing-submission.html') is distinct from 'false'
      and (a.access->>('resource:/writing-submission.html?exercise='||coalesce(resource.exercise,''))) is distinct from 'false'
  ), revised as (
    select 'fragment/'||x.id::text as id, f.submission_id as unit, x.original_fragment as original,
      x.suggested_writing as model,x.edmund_comment as comment,c.updated_at as at,f.exercise
    from visible f join public.writing_submission_feedback_fragments x on x.feedback_id=f.id
    join public.writing_submission_feedback_fragment_copies c on c.fragment_id=x.id and c.student_id=sid
    where btrim(c.copy_text)<>'' and c.updated_at>=f.published_at
    union all
    select 'part/'||f.id::text||'/'||c.section_key||'/'||c.item_position::text,
      f.submission_id,part.data#>>'{originalSentence,text}',part.data#>>'{enhancement,text}',
      part.data#>>'{benefit,text}',c.updated_at,f.exercise
    from visible f join public.writing_submission_feedback_enhancement_copies c on c.feedback_id=f.id and c.student_id=sid
    cross join lateral (select (case c.section_key
      when 'sentence-structure' then f.sentence_structure_parts
      when 'rhetorical-technique' then f.rhetorical_parts
      when 'phrasal-verb' then f.phrasal_verb_parts
      when 'writing-common-expression' then f.writing_common_expression_parts
      when 'rhetorical-common-expression' then f.rhetorical_common_expression_parts
      when 'synonym-improvement' then f.synonym_improvement_parts
      when 'idiom' then f.extensions->'idiomParts'
      when 'proverb' then f.extensions->'proverbParts'
      end)->(c.item_position-1) as data) part
    where btrim(c.copy_text)<>'' and c.source_fingerprint=pg_catalog.md5(part.data::text)
  )
  select coalesce(jsonb_agg(to_jsonb(t) order by t.id),'[]'::jsonb) into result from
    (select * from revised where id>p_after and btrim(model)<>'' order by id limit 250) t;
  return result;
end $$;

create function public.eddy_review_sync(p_token uuid,p_events jsonb default '[]',p_after bigint default 0)
returns jsonb language sql security invoker set search_path='' as $$
  select eddy_review_private.sync(p_token,p_events,p_after)
$$;
create function public.eddy_review_writing(p_token uuid,p_after text default '')
returns jsonb language sql stable security invoker set search_path='' as $$
  select eddy_review_private.writing(p_token,p_after)
$$;
revoke all on all functions in schema eddy_review_private from public,anon,authenticated;
revoke all on function public.eddy_review_sync(uuid,jsonb,bigint),public.eddy_review_writing(uuid,text) from public,anon,authenticated;
grant execute on function eddy_review_private.sync(uuid,jsonb,bigint),eddy_review_private.writing(uuid,text),
  public.eddy_review_sync(uuid,jsonb,bigint),public.eddy_review_writing(uuid,text) to authenticated;
commit;
