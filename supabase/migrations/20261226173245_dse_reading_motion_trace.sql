-- Extend private playback lookup without changing the IELTS or 2025 B1 RPCs.
-- Keep codes distinct when question numbers recur in other years.
alter table ielts_trace.openings drop constraint openings_lesson_check,
 add constraint openings_lesson_check check (
  lesson ~ '^T1-0(0[1-9]|[1-5][0-9]|60)$'
  or (not classic and lesson ~ '^(23A-Q([1-9]|1[0-9]|2[0-2])|23B1-Q(2[3-9]|3[0-9]|4[0-5])|23B2-Q(4[6-9]|[56][0-9])|24A-Q([1-9]|1[0-9]|2[0-3])|24B1-Q(2[4-9]|3[0-9]|4[0-2])|24B2-Q(4[3-9]|5[0-9]|6[0-2])|25A-Q([1-9]|1[0-9]|2[01])|25B1-Q(2[2-9]|3[0-9]|4[0-2])|25B2-Q(4[3-9]|5[0-9]|6[0-4]))$')
 );
create function ielts_trace.issue_section(p_token uuid, p_article text, p_question integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 sid uuid;
 code text;
 acct ielts_trace.accounts%rowtype;
 item ielts_trace.openings%rowtype;
begin
 select part into code from (values
  ('dse-2023-a','23A',1,22),('dse-2023-b1','23B1',23,45),('dse-2023-b2','23B2',46,69),
  ('dse-2024-a','24A',1,23),('dse-2024-b1','24B1',24,42),('dse-2024-b2','24B2',43,62),
  ('dse-2025-a','25A',1,21),('dse-2025-b1','25B1',22,42),('dse-2025-b2','25B2',43,64)
 ) as permitted(article,part,lo,hi)
 where article=p_article and p_question between lo and hi;
 if auth.uid() is null or code is null then raise exception 'Invalid reading lesson'; end if;
 select id into sid from public.flashcard_student_session_profile(p_token);
 if sid is null then raise exception 'Invalid student session'; end if;
 insert into ielts_trace.accounts(student_id) values(sid) on conflict(student_id) do nothing;
 select * into strict acct from ielts_trace.accounts where student_id=sid for update;
 if (select count(*) from ielts_trace.openings where student_id=sid and issued_at>now()-interval '1 minute')>=90 then
   raise exception 'Please retry later';
 end if;
 insert into ielts_trace.openings(student_id,lesson,classic)
 values(sid,code||'-Q'||p_question,false) returning * into item;
 return jsonb_build_object('account',acct.account_code,'playback',item.playback_code,
     'enhanced',acct.enhanced,'started',item.issued_at);
end $$;
create function public.dse_reading_motion_open(p_token uuid,p_article text,p_question integer)
returns jsonb language sql security invoker set search_path='' as $$
 select ielts_trace.issue_section(p_token,p_article,p_question);
$$;
revoke all on function public.dse_reading_motion_open(uuid,text,integer), ielts_trace.issue_section(uuid,text,integer) from public,anon,authenticated;
grant execute on function public.dse_reading_motion_open(uuid,text,integer), ielts_trace.issue_section(uuid,text,integer) to authenticated;
notify pgrst,'reload schema';
