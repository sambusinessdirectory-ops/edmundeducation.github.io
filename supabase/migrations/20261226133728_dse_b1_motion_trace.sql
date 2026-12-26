-- Same private ownership, lookup and per-student enhancement as IELTS.
-- Leave the IELTS issuer and its lesson whitelist intact.
alter table ielts_trace.openings drop constraint openings_lesson_check,
 add constraint openings_lesson_check check (
   lesson ~ '^T1-0(0[1-9]|[1-5][0-9]|60)$'
   or (not classic and lesson ~ '^25B1-Q(2[2-9]|3[0-9]|4[0-2])$')
 );
create function ielts_trace.issue_reading(p_token uuid, p_question integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 sid uuid;
 acct ielts_trace.accounts%rowtype;
 item ielts_trace.openings%rowtype;
begin
 if auth.uid() is null or p_question is null or p_question not between 22 and 42 then
   raise exception 'Invalid reading lesson';
 end if;
 select id into sid from public.flashcard_student_session_profile(p_token);
 if sid is null then raise exception 'Invalid student session'; end if;
 insert into ielts_trace.accounts(student_id) values(sid) on conflict(student_id) do nothing;
 select * into strict acct from ielts_trace.accounts where student_id=sid for update;
 if (select count(*) from ielts_trace.openings where student_id=sid and issued_at>now()-interval '1 minute')>=90 then
   raise exception 'Please retry later';
 end if;
 insert into ielts_trace.openings(student_id,lesson,classic)
 values(sid,'25B1-Q'||p_question,false) returning * into item;
 return jsonb_build_object('account',acct.account_code,'playback',item.playback_code,
     'enhanced',acct.enhanced,'started',item.issued_at);
end $$;
create function public.dse_b1_motion_open(p_token uuid, p_question integer)
returns jsonb language sql security invoker set search_path='' as $$
 select ielts_trace.issue_reading(p_token,p_question);
$$;
revoke all on function public.dse_b1_motion_open(uuid,integer),ielts_trace.issue_reading(uuid,integer) from public,anon,authenticated;
grant execute on function public.dse_b1_motion_open(uuid,integer),ielts_trace.issue_reading(uuid,integer) to authenticated;
notify pgrst,'reload schema';
