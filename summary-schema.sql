create table public.outline_sets (
 id int generated always as identity primary key, revision int not null default 1,
 title text not null check(length(title) between 1 and 300),
 body text not null check(octet_length(body) between 10 and 250000)
);
create table public.outline_work (
 student uuid references public.flashcard_students(id) on delete cascade,
 exercise int references public.outline_sets(id), revision int,
 state jsonb not null check(jsonb_typeof(state)='object' and octet_length(state::text)<200000),
 version bigint not null default 1, primary key(student,exercise,revision)
);
create table public.outline_help (
 id bigint generated always as identity primary key,
 student uuid references public.flashcard_students(id) on delete cascade,
 exercise int references public.outline_sets(id), revision int,
 phrase text not null check(length(phrase) between 1 and 2500),
 reply text check(length(reply) between 1 and 2000),
 unique(student,exercise,revision,phrase)
);
alter table public.outline_sets enable row level security;
alter table public.outline_work enable row level security;
alter table public.outline_help enable row level security;
revoke all on public.outline_sets,public.outline_work,public.outline_help from public,anon,authenticated;

create function public.outline_practice(p_token uuid,p_action text,p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 sid uuid:=public.flashcard_session_student_id(p_token);
 teacher boolean:=public._writing_submission_admin_id(p_token) is not null;
 n int:=(p_data->>'id')::int;
 rev int:=(p_data->>'revision')::int;
 v bigint;
 a text;
 t text;
 doc uuid;
begin
 if not teacher and sid is null then raise exception 'Session expired'; end if;
 if p_action='load' then
 return jsonb_build_object('admin',teacher,'student',sid,
 'sets',(select jsonb_agg(to_jsonb(s) order by s.id) from public.outline_sets s),
 'work',(select jsonb_agg(to_jsonb(w)) from public.outline_work w join public.outline_sets s on s.id=w.exercise and s.revision=w.revision where w.student=sid),
 'help',(select jsonb_agg(to_jsonb(h)||jsonb_build_object('name',f.name) order by h.id desc) from public.outline_help h join public.flashcard_students f on f.id=h.student where teacher or h.student=sid));
 elsif teacher then
 if p_action='publish' then
 if n is null then
 insert into public.outline_sets(title,body) values(p_data->>'title',p_data->>'body') returning id into n;
 else
 update public.outline_sets set title=p_data->>'title',body=p_data->>'body',revision=revision+1 where id=n and revision=rev;
 if not found then raise exception 'Version conflict'; end if;
 end if;
 return to_jsonb(n);
 elsif p_action='reply' then
 update public.outline_help set reply=p_data->>'reply' where id=(p_data->>'question')::bigint;
 if found then return 'true'; end if;
 end if;
 elsif sid is not null then
 select title into t from public.outline_sets where id=n and revision=rev for share;
 if not found then raise exception 'Version conflict'; end if;
 if p_action='ask' then
 insert into public.outline_help(student,exercise,revision,phrase) values(sid,n,rev,p_data->>'phrase')
 on conflict(student,exercise,revision,phrase) do update set phrase=excluded.phrase returning id into v;
 return to_jsonb(v);
 elsif p_action in ('save','submit') then
 perform pg_advisory_xact_lock(hashtextextended('outline:'||sid::text||':'||n,0));
 select version into v from public.outline_work where student=sid and exercise=n and revision=rev;
 if coalesce(v,0) is distinct from (p_data->>'version')::bigint then raise exception 'Version conflict'; end if;
 if p_action='submit' then
 a:=btrim(p_data->'state'->>'draft');
 if length(a)>20000 then raise exception 'Too long'; end if;
 doc:=gen_random_uuid();
 perform 1 from public.writing_submission_submit(doc,sid,'文章大綱寫作 · Set '||n||' · '||t,a,public._writing_submission_word_count(a));
 if not found then raise exception 'Submission limit'; end if;
 end if;
 insert into public.outline_work(student,exercise,revision,state) values(sid,n,rev,p_data->'state')
 on conflict(student,exercise,revision) do update set state=excluded.state,version=outline_work.version+1 returning version into v;
 return to_jsonb(v);
 end if;
 end if;
 raise exception 'Invalid action';
end $$;
revoke all on function public.outline_practice(uuid,text,jsonb) from public,anon;
grant execute on function public.outline_practice(uuid,text,jsonb) to authenticated;
