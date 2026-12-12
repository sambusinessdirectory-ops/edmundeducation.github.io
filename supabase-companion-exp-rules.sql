-- Configurable, prospective EXP rates. Apply after supabase-companion-exp.sql.
-- Existing activity is checkpointed without issuing retrospective rewards.
begin;
set local lock_timeout = '5s';
create table companion_exp.rules (
 key text primary key, system_name text not null, activity_name text not null,
 xp integer not null default 0 check(xp between 0 and 10000),
 enabled boolean not null default true, revision bigint not null default 1,
 updated_at timestamptz not null default now()
);
create table companion_exp.rule_audit (
 id bigint generated always as identity primary key,
 rule_key text not null references companion_exp.rules(key),
 admin_id uuid not null references companion_exp.admin_accounts(id),
 before_rule jsonb not null, after_rule jsonb not null,
 created_at timestamptz not null default now()
);
create index on companion_exp.rule_audit(admin_id);
create index on companion_exp.rule_audit(rule_key,created_at desc);
create table companion_exp.observations (
 student_id uuid not null references public.flashcard_students(id) on delete cascade,
 rule_key text not null references companion_exp.rules(key), event_key text not null,
 units bigint not null check(units between 0 and 100000),
 primary key(student_id,rule_key,event_key)
);
create table companion_exp.rule_awards (
 student_id uuid not null references public.flashcard_students(id) on delete cascade,
 rule_key text not null references companion_exp.rules(key), event_key text not null,
 units_until bigint not null, units bigint not null check(units between 1 and 100000),
 rate integer not null check(rate between 1 and 10000), rule_revision bigint not null,
 xp bigint generated always as (units * rate) stored,
 created_at timestamptz not null default now(),
 primary key(student_id,rule_key,event_key,units_until)
);
create index observations_rule_key_idx on companion_exp.observations(rule_key);
create index rule_awards_rule_key_idx on companion_exp.rule_awards(rule_key);
insert into companion_exp.rules(key,system_name,activity_name,xp) values
 ('flashcards','Flashcards 閃卡','每張成功／已掌握閃卡',5),
 ('phrasal-verb','Phrasal Verbs 片語動詞','每題答對',10),
 ('writing-submission','Writing Submission 寫作提交','每份寫作提交',50),
 ('idiom','Idioms 成語','每題答對',0),
 ('proverb','Proverbs 諺語','每題答對',0),
 ('sentence-structure','Sentence Structure 句式','每題答對',0),
 ('writing-practice','Writing Practice 寫作練習','每題答對',0),
 ('reading-comprehension','Reading Comprehension 閱讀理解','每題答對',0),
 ('speaking','Speaking 口說','每份成功儲存的錄音',0),
 ('song-appreciation','Song Appreciation 歌曲賞析','每題答對',0),
 ('writing-structure','Writing Structure 寫作架構','每項完成',0),
 ('common-speaking','Common Expressions 常用口語','每題完成',0),
 ('common-written','Common Expressions 常用書面語','每題完成',0),
 ('common-rhetorical-speaking','Rhetorical Speaking 修辭口語','每題完成',0),
 ('common-rhetorical-writing','Rhetorical Writing 修辭寫作','每題完成',0),
 ('common-professional-message','Professional Messages 專業訊息','每題完成',0),
 ('common-business-speaking','Business Speaking 商務口語','每題完成',0),
 ('portal-quotes','Quotes 名人語錄','每項已記錄活動',0),
 ('portal-grammar','Grammar 文法','每項已記錄活動',0),
 ('portal-collocation','Collocations 搭配詞','每項已記錄活動',0),
 ('portal-irregular-verb','Irregular Verbs 不規則動詞','每項已記錄活動',0),
 ('portal-thematic-vocabulary','Thematic Vocabulary 主題詞彙','每項已記錄活動',0),
 ('portal-part-of-speech','Parts of Speech 詞性','每項已記錄活動',0),
 ('portal-synonyms','Synonyms 同義詞','每項已記錄活動',0),
 ('portal-error-identifier','Error Identifier 辨錯','每項已記錄活動',0),
 ('portal-spelling','Spelling 串字','每項已記錄活動',0),
 ('portal-reading-logic','Reading Logic 閱讀邏輯','每項已記錄活動',0),
 ('portal-translation-skills','Translation Skills 翻譯技巧','每項已記錄活動',0),
 ('portal-business-school','Business School 商務英語','每項已記錄活動',0),
 ('portal-complex-questions','Complex Questions 複雜問題','每項已記錄活動',0),
 ('portal-english-humour-speaking','English Humour Speaking 幽默口語','每項已記錄活動',0),
 ('portal-english-humour-writing','English Humour Writing 幽默寫作','每項已記錄活動',0),
 ('portal-false-friends','False Friends 易混淆字詞','每項已記錄活動',0);
alter table companion_exp.rules enable row level security;
alter table companion_exp.rule_audit enable row level security;
alter table companion_exp.observations enable row level security;
alter table companion_exp.rule_awards enable row level security;
revoke all on companion_exp.rules,companion_exp.rule_audit,companion_exp.observations,companion_exp.rule_awards from public,anon,authenticated;

create function companion_exp.observe(p_rule text,p_student uuid,p_event text,p_units bigint,p_baseline boolean default false)
returns void language plpgsql security definer set search_path='' as $$
declare r companion_exp.rules%rowtype; prior bigint; v_units bigint:=greatest(0,least(100000,coalesce(p_units,0))); event text:=encode(extensions.digest(p_event,'sha256'),'hex');
begin
 if p_student is null or p_event is null or not exists(select 1 from public.flashcard_students where id=p_student and deleted_at is null) then return; end if;
 select * into r from companion_exp.rules where key=p_rule for share;
 if not found then return; end if;
 insert into companion_exp.observations(student_id,rule_key,event_key,units) values(p_student,p_rule,event,0) on conflict do nothing;
 select o.units into prior from companion_exp.observations o where student_id=p_student and rule_key=p_rule and event_key=event for update;
 if v_units<=prior then return; end if;
 update companion_exp.observations set units=v_units where student_id=p_student and rule_key=p_rule and event_key=event;
 if not p_baseline and r.enabled and r.xp>0 then
  insert into companion_exp.rule_awards(student_id,rule_key,event_key,units_until,units,rate,rule_revision)
  values(p_student,p_rule,event,v_units,v_units-prior,r.xp,r.revision);
 end if;
end $$;

-- Only server-owned canonical records feed these adapters; there is no client
-- RPC accepting a claimed success or a chosen XP amount.
create function companion_exp.consume(p_table text,p_row jsonb,p_baseline boolean default false)
returns void language plpgsql security definer set search_path='' as $$
declare sid uuid:=(p_row->>'student_id')::uuid; rule text; event text; units bigint; question text; r jsonb;
begin
 if p_table='attempt_records' then
  units:=greatest(0,least(100000,coalesce(public._student_progress_json_number(p_row->'payload'->'green'),0)))::bigint;
  perform companion_exp.observe('flashcards',sid,p_row->>'attempt_id',units,p_baseline);
 elsif p_table in ('phrasal_verb_system_attempts','idiom_system_attempts','proverb_system_attempts','sentence_structure_attempts') then
  rule:=case p_table when 'phrasal_verb_system_attempts' then 'phrasal-verb' when 'idiom_system_attempts' then 'idiom' when 'proverb_system_attempts' then 'proverb' else 'sentence-structure' end;
  -- Stable lesson/question identities also prevent re-imports and exercise resets
  -- from granting the same successful question twice.
  for question in select distinct value from jsonb_array_elements_text(case when jsonb_typeof(p_row->'result'->'correctIds')='array' then p_row->'result'->'correctIds' else '[]'::jsonb end) loop
   perform companion_exp.observe(rule,sid,jsonb_build_array(p_row->>'lesson_id',question)::text,1,p_baseline);
  end loop;
 elsif p_table='writing_submissions' then
  units:=case when p_row->>'deleted_at' is null and length(btrim(coalesce(p_row->>'answer','')))>0 then 1 else 0 end;
  perform companion_exp.observe('writing-submission',sid,p_row->>'id',units,p_baseline);
 elsif p_table='writing_practice_attempts' then
  select s.id into sid from public.writing_student_accounts w join public.flashcard_students s on
   s.id=coalesce(w.shared_account_id,w.id) or (w.shared_account_id is null and lower(btrim(s.name))=lower(btrim(w.name)))
   where w.id=(p_row->>'student_id')::uuid and s.deleted_at is null order by (s.id=w.shared_account_id) desc nulls last,s.id limit 1;
  perform companion_exp.observe('writing-practice',sid,p_row->>'attempt_id',coalesce((p_row->>'correct_count')::bigint,0),p_baseline);
 elsif p_table='reading_comprehension_question_results' then
  perform companion_exp.observe('reading-comprehension',sid,jsonb_build_array(p_row->>'attempt_id',p_row->>'question_number')::text,case when (p_row->>'is_correct')::boolean then 1 else 0 end,p_baseline);
 elsif p_table='speaking_recording_attempts' then
  perform companion_exp.observe('speaking',sid,p_row->>'id',case when p_row->>'storage_state'='ready' then 1 else 0 end,p_baseline);
 elsif p_table='song_appreciation_attempts' then
  perform companion_exp.observe('song-appreciation',sid,p_row->>'id',coalesce((p_row->>'correct_count')::bigint,0),p_baseline);
 elsif p_table='writing_structure_progress' then
  perform companion_exp.observe('writing-structure',sid,p_row->>'structure_id',1,p_baseline);
 elsif p_table='common_expression_question_completions' then
  perform companion_exp.observe('common-'||(p_row->>'system_key'),sid,jsonb_build_array(p_row->>'lesson_id',p_row->>'question_id')::text,1,p_baseline);
 elsif p_table='learning_portal_progress_events' then
  perform companion_exp.observe('portal-'||(p_row->>'system_key'),sid,p_row->>'event_key',coalesce((p_row->>'activity_count')::bigint,0),p_baseline);
 end if;
end $$;
create function companion_exp.activity_trigger() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_op='UPDATE' then perform companion_exp.consume(tg_table_name,to_jsonb(old),true); end if;
 perform companion_exp.consume(tg_table_name,to_jsonb(new),false);
 return new;
end $$;

-- Seed high-water marks and install adapters in one atomic migration. No student
-- XP, selected title, or admin adjustment changes during initial installation.
do $$ declare source text; row jsonb; schema_name text; table_name text;
begin
 foreach source in array array[
 'flashcard_integrity.attempt_records','public.phrasal_verb_system_attempts','public.idiom_system_attempts',
 'public.proverb_system_attempts','public.sentence_structure_attempts','public.writing_submissions',
 'public.writing_practice_attempts','public.reading_comprehension_question_results','public.speaking_recording_attempts',
 'public.song_appreciation_attempts','public.writing_structure_progress','public.common_expression_question_completions','public.learning_portal_progress_events'] loop
  schema_name:=split_part(source,'.',1); table_name:=split_part(source,'.',2);
  -- Acquire the same lock required by CREATE TRIGGER before the baseline scan,
  -- so concurrent source writes cannot slip between scan and installation.
  execute format('lock table %I.%I in share row exclusive mode',schema_name,table_name);
  for row in execute format('select to_jsonb(t) from %I.%I t',schema_name,table_name) loop
   perform companion_exp.consume(table_name,row,true);
  end loop;
  execute format('create trigger companion_exp_activity after insert or update on %I.%I for each row execute function companion_exp.activity_trigger()',schema_name,table_name);
 end loop;
end $$;

create function companion_exp.manage_rules(p_token uuid,p_changes jsonb default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare aid uuid:=companion_exp.admin_id(p_token); change jsonb; previous companion_exp.rules%rowtype; updated companion_exp.rules%rowtype;
begin
 if p_changes is not null then
  if jsonb_typeof(p_changes)<>'array' or jsonb_array_length(p_changes) not between 1 and 100 then raise exception 'Invalid rule changes'; end if;
  if (select count(*) from jsonb_array_elements(p_changes))<>(select count(distinct value->>'key') from jsonb_array_elements(p_changes)) then raise exception 'Duplicate rule changes'; end if;
  for change in select value from jsonb_array_elements(p_changes) order by value->>'key' loop
   select * into previous from companion_exp.rules where key=change->>'key' for update;
   if not found then raise exception 'Unknown EXP rule'; end if;
   if previous.revision is distinct from (change->>'revision')::bigint then raise exception 'Rules changed. Reload before saving.' using errcode='40001'; end if;
   if jsonb_typeof(change->'xp') is distinct from 'number' or (change->>'xp')::numeric<>trunc((change->>'xp')::numeric) or (change->>'xp')::numeric not between 0 and 10000 or jsonb_typeof(change->'enabled') is distinct from 'boolean' then raise exception 'EXP must be an integer between 0 and 10000'; end if;
   update companion_exp.rules set xp=(change->>'xp')::integer,enabled=(change->>'enabled')::boolean,revision=revision+1,updated_at=now() where key=previous.key returning * into updated;
   insert into companion_exp.rule_audit(rule_key,admin_id,before_rule,after_rule) values(previous.key,aid,to_jsonb(previous),to_jsonb(updated));
  end loop;
 end if;
 return jsonb_build_object('rules',(select jsonb_agg(to_jsonb(r) order by system_name,key) from companion_exp.rules r));
end $$;
create function public.companion_exp_rules(p_token uuid,p_changes jsonb default null) returns jsonb language sql security invoker set search_path='' as $$ select companion_exp.manage_rules(p_token,p_changes) $$;

-- Include the immutable per-activity ledger alongside the existing shared EXP.
create or replace function companion_exp.snapshot(p_student uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare b jsonb:=companion_exp.base(p_student); p companion_exp.profiles%rowtype; total bigint; lvl integer; earned integer; picked integer; extra bigint; activity bigint;
begin
 insert into companion_exp.profiles(student_id) values(p_student) on conflict do nothing;
 select * into p from companion_exp.profiles where student_id=p_student for update;
 select coalesce(sum(xp),0) into activity from companion_exp.rule_awards where student_id=p_student;
 select coalesce(sum(xp),0)+activity into extra from companion_exp.awards where student_id=p_student;
 total:=greatest(0,(b->>'xp')::bigint+extra+p.adjustment); lvl:=(total/1000+1)::integer; earned:=greatest(p.highest_level,lvl);
 if earned<>p.highest_level or total is distinct from p.last_observed_xp then update companion_exp.profiles set highest_level=earned,last_observed_xp=total,revision=revision+1 where student_id=p_student returning * into p; end if;
 picked:=coalesce(p.selected_title,(select max(level) from companion_exp.titles where level<=earned));
 return jsonb_build_object('id',p_student,'name',(select name from public.flashcard_students where id=p_student),'totalXp',total,'level',lvl,'levelXp',total%1000,'xpPerLevel',1000,'highestLevel',earned,'selectedTitle',picked,'title',(select name from companion_exp.titles where level=picked),'revision',p.revision,'adjustment',p.adjustment,'connectorXp',extra,'activityXp',activity,'base',b);
end $$;
-- Spelling has its own durable history rather than learning-portal events.
create function companion_exp.spelling_activity_trigger() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_op='UPDATE' then perform companion_exp.observe('portal-spelling',old.student_id,'spelling-round:'||old.round_id,old.correct_attempts,true); end if;
 perform companion_exp.observe('portal-spelling',new.student_id,'spelling-round:'||new.round_id,new.correct_attempts,false);
 return new;
end $$;
lock table spelling_private.attempts in share row exclusive mode;
select companion_exp.observe('portal-spelling',student_id,'spelling-round:'||round_id,correct_attempts,true) from spelling_private.attempts;
create trigger companion_exp_activity after insert or update on spelling_private.attempts for each row execute function companion_exp.spelling_activity_trigger();
update companion_exp.rules set activity_name='每次正確拼寫' where key='portal-spelling';
revoke all on function companion_exp.spelling_activity_trigger(),companion_exp.observe(text,uuid,text,bigint,boolean),companion_exp.consume(text,jsonb,boolean),companion_exp.activity_trigger(),companion_exp.manage_rules(uuid,jsonb),public.companion_exp_rules(uuid,jsonb) from public,anon,authenticated;
grant execute on function companion_exp.manage_rules(uuid,jsonb),public.companion_exp_rules(uuid,jsonb) to authenticated;
commit;
