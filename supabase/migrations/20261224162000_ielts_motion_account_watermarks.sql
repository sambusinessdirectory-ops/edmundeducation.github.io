create schema ielts_trace;
revoke all on schema ielts_trace from public, anon, authenticated;
grant usage on schema ielts_trace to authenticated;

create table ielts_trace.accounts (
 student_id uuid primary key,
 account_code text unique not null default upper(left(replace(gen_random_uuid()::text,'-',''),10)),
 enhanced boolean not null default false
);
create table ielts_trace.openings (
 playback_code text primary key default upper(left(replace(gen_random_uuid()::text,'-',''),12)),
 student_id uuid not null references ielts_trace.accounts,
 lesson text not null check (lesson ~ '^T1-0(0[1-9]|[1-5][0-9]|60)$'),
 classic boolean not null,
 issued_at timestamptz not null default clock_timestamp()
);
create index on ielts_trace.openings(student_id,issued_at desc);
alter table ielts_trace.accounts enable row level security;
alter table ielts_trace.openings enable row level security;

create view ielts_trace.lookup with (security_invoker=true) as
 select a.account_code,o.playback_code,s.name as student_name,o.student_id,o.lesson,o.classic,
 o.issued_at at time zone 'Asia/Hong_Kong' as opened_hk,a.enhanced
 from ielts_trace.openings o join ielts_trace.accounts a using(student_id)
 left join public.flashcard_students s on s.id=o.student_id;
revoke all on all tables in schema ielts_trace from public,anon,authenticated;

create function ielts_trace.issue(p_token uuid,p_lesson text,p_classic boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 sid uuid;
 acct ielts_trace.accounts%rowtype;
 item ielts_trace.openings%rowtype;
begin
 if p_lesson is null or p_lesson !~ '^T1-0(0[1-9]|[1-5][0-9]|60)$' or p_classic is null or (p_classic and p_lesson <> 'T1-022') then
  raise exception 'Invalid lesson';
 end if;
 select id into sid from public.flashcard_student_session_profile(p_token);
 if sid is null then raise exception 'Invalid student session'; end if;
 insert into ielts_trace.accounts(student_id) values(sid) on conflict(student_id) do nothing;
 select * into strict acct from ielts_trace.accounts where student_id=sid for update;
 if (select count(*) from ielts_trace.openings where student_id=sid and issued_at>now()-interval '1 minute')>=90 then
  raise exception 'Please retry later';
 end if;
 insert into ielts_trace.openings(student_id,lesson,classic) values(sid,p_lesson,p_classic) returning * into item;
 return jsonb_build_object('account',acct.account_code,'playback',item.playback_code,'enhanced',acct.enhanced,'started',item.issued_at);
end $$;
create function public.ielts_motion_open(p_token uuid,p_lesson text,p_classic boolean)
returns jsonb language sql security invoker set search_path='' as $$
 select ielts_trace.issue(p_token,p_lesson,p_classic);
$$;
revoke all on function public.ielts_motion_open(uuid,text,boolean),ielts_trace.issue(uuid,text,boolean) from public,anon,authenticated;
grant execute on function public.ielts_motion_open(uuid,text,boolean),ielts_trace.issue(uuid,text,boolean) to authenticated;
notify pgrst,'reload schema';
