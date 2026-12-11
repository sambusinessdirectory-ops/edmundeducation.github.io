-- Shared EXP authority. Credentials are provisioned separately, never in source.
create schema if not exists companion_exp;
revoke all on schema companion_exp from public, anon, authenticated;
grant usage on schema companion_exp to anon, authenticated, service_role;
create table companion_exp.titles (level integer primary key check(level between 1 and 199), name text not null);

insert into companion_exp.titles(level,name) values
(1,'新手小馬'),
(3,'初試蹄聲'),
(5,'書包探險家'),
(7,'勤學旅人'),
(9,'小馬大問號'),
(11,'好奇心滿載'),
(13,'問號收集員'),
(15,'書頁漫遊者'),
(17,'文具收藏家'),
(19,'鉛筆騎士'),
(21,'小小觀察家'),
(23,'一步一蹄印'),
(25,'知識尋寶員'),
(27,'問題調查員'),
(29,'小馬識途'),
(31,'筆記研究員'),
(33,'迷路也讀書'),
(35,'書山有馬'),
(37,'重點搜查員'),
(39,'靈感見習生'),
(41,'草稿紙常客'),
(43,'難題面前不下馬'),
(45,'馬不停筆'),
(47,'小馬有點忙'),
(49,'腦袋熱身完畢'),
(51,'筆記專員'),
(53,'靈感捕手'),
(55,'功課急救員'),
(57,'難題拆解員'),
(59,'馬上開竅'),
(61,'草稿紙工程師'),
(63,'腦袋裝修中'),
(65,'知識速遞員'),
(67,'腦袋電量充足'),
(69,'題海救生員'),
(71,'有備而來的小馬'),
(73,'冷知識收藏家'),
(75,'解題特派員'),
(77,'思路交通督導員'),
(79,'答案追蹤員'),
(81,'一匹黑馬'),
(83,'思考長跑選手'),
(85,'錯處搜查員'),
(87,'馬上有辦法'),
(89,'馬到題解'),
(91,'腦筋急轉馬'),
(93,'跑在問號前面'),
(95,'小馬大發現'),
(97,'圖書館常客'),
(99,'不只會吃草'),
(101,'腦力馬達'),
(103,'冷知識批發商'),
(105,'靈感發電機'),
(107,'知識挖掘機'),
(109,'腦筋不打結'),
(111,'馬不停思'),
(113,'思路工程師'),
(115,'難題拆彈專家'),
(117,'腦袋備有後備電池'),
(119,'馬力研究員'),
(121,'溫習領航員'),
(123,'連問號也要排隊'),
(125,'四蹄並用'),
(127,'公式指揮官'),
(129,'書堆登山家'),
(131,'思考不離蹄'),
(133,'解題馬拉松選手'),
(135,'知識長跑好手'),
(137,'腦內有地圖'),
(139,'學問日益增長的馬'),
(141,'試卷剋星'),
(143,'難題終結者'),
(145,'思路四通八達'),
(147,'全速思考中'),
(149,'馬力全開'),
(151,'一馬當先'),
(153,'千里馬候選人'),
(155,'流動圖書館'),
(157,'靈感無限供應'),
(159,'知識倉庫管理員'),
(161,'疑難雜症顧問'),
(163,'腦內藏書室'),
(165,'青草與學問兼備'),
(167,'非一般小馬'),
(169,'解題不費吹灰之力'),
(171,'連老師也想請教'),
(173,'學問比鬃毛還多'),
(175,'一蹄踏進知識殿堂'),
(177,'思考界的千里馬'),
(179,'深藏不露的馬'),
(181,'四腳百科全書'),
(183,'腦袋比書包還重'),
(185,'知識滿載的馬車'),
(187,'博覽群書的小馬'),
(189,'有學問也有尾巴'),
(191,'千里馬，萬卷書'),
(193,'馬界讀書人'),
(195,'學富五馬車'),
(197,'馬不可貌相'),
(199,'一匹很有學問的馬');
create table companion_exp.profiles (
 student_id uuid primary key references public.flashcard_students(id) on delete cascade,
 adjustment bigint not null default 0,
 selected_title integer references companion_exp.titles(level),
 highest_level integer not null default 1,
 revision bigint not null default 0,
 last_observed_xp bigint
);
create table companion_exp.awards (
 student_id uuid not null references public.flashcard_students(id) on delete cascade,
 system_key text not null, event_key text not null, xp integer not null check(xp between 1 and 1000000),
 created_at timestamptz not null default now(), primary key(student_id,system_key,event_key)
);
create table companion_exp.admin_accounts (id uuid primary key default gen_random_uuid(), name text unique not null, password_hash text not null, active boolean not null default true);
create table companion_exp.admin_sessions (token_hash bytea primary key, admin_id uuid not null references companion_exp.admin_accounts(id), auth_id uuid not null, expires_at timestamptz not null);
create index on companion_exp.admin_sessions(admin_id);
create table companion_exp.login_throttles (name_hash text primary key, attempts integer not null default 0, window_start timestamptz not null default now());
create table companion_exp.audit (id bigint generated always as identity primary key, student_id uuid not null references public.flashcard_students(id), admin_id uuid not null references companion_exp.admin_accounts(id), before_xp bigint not null, after_xp bigint not null, reason text not null, created_at timestamptz not null default now());
create index on companion_exp.audit(student_id,created_at desc);
create index on companion_exp.audit(admin_id);
do $$ declare r record; begin
 for r in select tablename from pg_tables where schemaname='companion_exp' loop execute format('alter table companion_exp.%I enable row level security',r.tablename); end loop;
end $$;
revoke all on all tables in schema companion_exp from public,anon,authenticated;

-- Mirror the homework formula at 10x using server-owned records, never client XP.
create or replace function companion_exp.base(p_student uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare completed bigint; days date[]; total_days integer; streak integer:=0; latest date; today date:=(now() at time zone 'Asia/Hong_Kong')::date; i integer;
begin
 if not exists(select 1 from public.flashcard_students where id=p_student and deleted_at is null) then raise exception 'Student not found' using errcode='42501'; end if;
 select count(*) into completed from public.schedule_entries e where e.student_id=p_student and e.is_completed and
 (e.span_group_id is null or e.schedule_date=(select min(m.schedule_date) from public.schedule_entries m where m.student_id=e.student_id and m.span_group_id=e.span_group_id));
 select array_agg(distinct (item->>'date')::date order by (item->>'date')::date) into days
 from jsonb_each(coalesce(public._student_progress_snapshot(p_student)->'sources','{}') || jsonb_build_object(
  'falseFriends',public._student_progress_learning_portal_source(p_student,'false-friends'),
  'readingComprehension',public._student_progress_reading_comprehension_source(p_student))) s,
 lateral jsonb_array_elements(coalesce(s.value->'activityDays','[]') || coalesce(s.value->'timeDays','[]')) item
 where item->>'date' ~ '^\d{4}-\d{2}-\d{2}$';
 total_days:=coalesce(array_length(days,1),0);
 if total_days>0 then
  latest:=days[total_days];
  if latest>=today-1 then
   streak:=1; i:=total_days;
   while i>1 loop exit when days[i]-days[i-1]<>1; streak:=streak+1; i:=i-1; end loop;
  end if;
 end if;
 return jsonb_build_object('xp',completed*250+total_days*100+streak*50,'completedGoals',completed,'learningDays',total_days,'streak',streak);
end $$;

create or replace function companion_exp.snapshot(p_student uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare b jsonb:=companion_exp.base(p_student); p companion_exp.profiles%rowtype; total bigint; lvl integer; earned integer; picked integer; extra bigint;
begin
 insert into companion_exp.profiles(student_id) values(p_student) on conflict do nothing;
 select * into p from companion_exp.profiles where student_id=p_student for update;
 select coalesce(sum(xp),0) into extra from companion_exp.awards where student_id=p_student;
 total:=greatest(0,(b->>'xp')::bigint+extra+p.adjustment); lvl:=(total/1000+1)::integer; earned:=greatest(p.highest_level,lvl);
 if earned<>p.highest_level or total is distinct from p.last_observed_xp then update companion_exp.profiles set highest_level=earned,last_observed_xp=total,revision=revision+1 where student_id=p_student returning * into p; end if;
 picked:=coalesce(p.selected_title,(select max(level) from companion_exp.titles where level<=earned));
 return jsonb_build_object('id',p_student,'name',(select name from public.flashcard_students where id=p_student),'totalXp',total,'level',lvl,'levelXp',total%1000,'xpPerLevel',1000,'highestLevel',earned,'selectedTitle',picked,'title',(select name from companion_exp.titles where level=picked),'revision',p.revision,'adjustment',p.adjustment,'connectorXp',extra,'base',b);
end $$;

create function companion_exp.student(p_token uuid,p_title integer default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare sid uuid:=public.flashcard_session_student_id(p_token); snap jsonb;
begin
 if sid is null then raise exception 'Please log in again' using errcode='42501'; end if;
 snap:=companion_exp.snapshot(sid);
 if p_title is not null then
  if not exists(select 1 from companion_exp.titles where level=p_title and level<=(snap->>'highestLevel')::integer) then raise exception 'This title is still locked' using errcode='42501'; end if;
  update companion_exp.profiles set selected_title=p_title,revision=revision+1 where student_id=sid;
  snap:=companion_exp.snapshot(sid);
 end if;
 return snap;
end $$;
create function public.companion_exp_student(p_token uuid,p_title integer default null) returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.student(p_token,p_title) $$;

create function companion_exp.schedule_snapshot(p_admin_token uuid,p_student uuid) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if public._schedule_admin_id(p_admin_token) is null then raise exception 'Admin session expired' using errcode='42501'; end if;
 return companion_exp.snapshot(p_student);
end $$;
create function public.companion_exp_schedule_snapshot(p_admin_token uuid,p_student uuid) returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.schedule_snapshot(p_admin_token,p_student) $$;

create function companion_exp.admin_id(p_token uuid) returns uuid language plpgsql security definer set search_path='' as $$
declare aid uuid;
begin
 select a.id into aid from companion_exp.admin_accounts a join companion_exp.admin_sessions s on s.admin_id=a.id
 where s.token_hash=extensions.digest(p_token::text,'sha256') and s.expires_at>now() and s.auth_id=(select auth.uid()) and a.active;
 if aid is null then raise exception 'Admin session expired' using errcode='42501'; end if;
 return aid;
end $$;
create function companion_exp.login(p_name text,p_password text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a companion_exp.admin_accounts%rowtype; h text; v_attempts integer; token uuid:=gen_random_uuid(); actor uuid:=(select auth.uid());
begin
 if actor is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if length(p_name) not between 1 and 100 or length(p_password) not between 1 and 200 then return null; end if;
 h:=encode(extensions.digest(lower(btrim(p_name)),'sha256'),'hex');
 insert into companion_exp.login_throttles(name_hash) values(h) on conflict do nothing;
 update companion_exp.login_throttles set attempts=case when window_start<now()-interval '15 minutes' then 1 else least(attempts+1,100) end,
 window_start=case when window_start<now()-interval '15 minutes' then now() else window_start end where name_hash=h returning login_throttles.attempts into v_attempts;
 if v_attempts>8 then return null; end if;
 select * into a from companion_exp.admin_accounts where lower(name)=lower(btrim(p_name)) and active;
 if not found or a.password_hash<>extensions.crypt(encode(extensions.digest(p_password,'sha256'),'hex'),a.password_hash) then return null; end if;
 delete from companion_exp.login_throttles where name_hash=h;
 delete from companion_exp.admin_sessions where expires_at<=now();
 insert into companion_exp.admin_sessions values(extensions.digest(token::text,'sha256'),a.id,actor,now()+interval '8 hours');
 return jsonb_build_object('token',token,'name',a.name);
end $$;
create function public.companion_exp_admin_login(p_name text,p_password text) returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.login(p_name,p_password) $$;

create function companion_exp.admin(p_token uuid,p_action text,p_payload jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare aid uuid:=companion_exp.admin_id(p_token); sid uuid; snap jsonb; desired bigint; before_xp bigint; reason text;
begin
 if p_action='logout' then delete from companion_exp.admin_sessions where token_hash=extensions.digest(p_token::text,'sha256'); return '{}'::jsonb; end if;
 if p_action='search' then return jsonb_build_object('students',coalesce((select jsonb_agg(to_jsonb(s)) from
 (select id,name from public.flashcard_students where deleted_at is null and name ilike '%'||left(coalesce(p_payload->>'query',''),100)||'%' order by name,id limit 50 offset greatest(0,least(100000,coalesce((p_payload->>'offset')::integer,0)))) s),'[]'),'name',(select name from companion_exp.admin_accounts where id=aid)); end if;
 sid:=(p_payload->>'studentId')::uuid;
 snap:=companion_exp.snapshot(sid);
 if p_action='get' then return snap; end if;
 if p_action<>'set' then raise exception 'Unknown action'; end if;
 if (p_payload->>'revision')::bigint is distinct from (snap->>'revision')::bigint then raise exception 'Progress changed. Refresh before saving.' using errcode='40001'; end if;
 desired:=(p_payload->>'totalXp')::bigint; reason:=btrim(coalesce(p_payload->>'reason',''));
 if desired is null or desired<0 or desired>1000000000 or length(reason) not between 1 and 500 then raise exception 'Enter valid total XP and a reason'; end if;
 before_xp:=(snap->>'totalXp')::bigint;
 update companion_exp.profiles set adjustment=desired-(snap->'base'->>'xp')::bigint-(snap->>'connectorXp')::bigint,highest_level=greatest(highest_level,(desired/1000+1)::integer),revision=revision+1 where student_id=sid;
 insert into companion_exp.audit(student_id,admin_id,before_xp,after_xp,reason) values(sid,aid,before_xp,desired,reason);
 return companion_exp.snapshot(sid);
end $$;
create function public.companion_exp_admin(p_token uuid,p_action text,p_payload jsonb default '{}') returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.admin(p_token,p_action,p_payload) $$;

-- Trusted system connector: only backend service-role callers may grant XP.
-- Repeated delivery of the same system/event key never duplicates an award.
create function companion_exp.award(p_student uuid,p_system text,p_event text,p_xp integer) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if length(p_system) not between 1 and 100 or length(p_event) not between 1 and 200 or p_xp is null then raise exception 'Invalid award'; end if;
 perform 1 from companion_exp.snapshot(p_student);
 insert into companion_exp.awards(student_id,system_key,event_key,xp) values(p_student,p_system,p_event,p_xp) on conflict do nothing;
 return companion_exp.snapshot(p_student);
end $$;
create function public.companion_exp_award(p_student uuid,p_system text,p_event text,p_xp integer) returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.award(p_student,p_system,p_event,p_xp) $$;

revoke all on all functions in schema companion_exp from public,anon,authenticated;
grant execute on function companion_exp.student(uuid,integer),companion_exp.schedule_snapshot(uuid,uuid) to anon,authenticated;
grant execute on function companion_exp.login(text,text),companion_exp.admin(uuid,text,jsonb) to authenticated;
grant execute on function companion_exp.award(uuid,text,text,integer) to service_role;
revoke all on function public.companion_exp_student(uuid,integer),public.companion_exp_schedule_snapshot(uuid,uuid),public.companion_exp_admin_login(text,text),public.companion_exp_admin(uuid,text,jsonb),public.companion_exp_award(uuid,text,text,integer) from public,anon,authenticated;
grant execute on function public.companion_exp_student(uuid,integer),public.companion_exp_schedule_snapshot(uuid,uuid) to anon,authenticated;
grant execute on function public.companion_exp_admin_login(text,text),public.companion_exp_admin(uuid,text,jsonb) to authenticated;
grant execute on function public.companion_exp_award(uuid,text,text,integer) to service_role;
