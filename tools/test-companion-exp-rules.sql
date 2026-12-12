-- Rollback-only verification: no real student, credential, or rate is changed.
begin;
do $$
declare sid uuid:=gen_random_uuid(); actor uuid:=gen_random_uuid(); token uuid:=gen_random_uuid(); aid uuid:=gen_random_uuid();
 essay uuid:=gen_random_uuid(); spelling_round uuid:=gen_random_uuid(); attempt text:=gen_random_uuid()::text; snap jsonb; rules jsonb; revision bigint; expected bigint:=0; actual bigint; blocked boolean; sample public.phrasal_verb_system_attempts%rowtype; copy_id uuid;
begin
 insert into public.flashcard_students(id,name,password_hash) values(sid,'EXP rules regression '||sid,'unused-test-hash');
 insert into companion_exp.admin_accounts(id,name,password_hash) values(aid,'EXP rules regression '||aid,'unused-test-hash');
 insert into companion_exp.admin_sessions(token_hash,admin_id,auth_id,expires_at) values(extensions.digest(token::text,'sha256'),aid,actor,now()+interval '1 hour');
 perform set_config('request.jwt.claims',jsonb_build_object('sub',actor,'role','authenticated')::text,true);
 rules:=public.companion_exp_rules(token);
 if jsonb_array_length(rules->'rules')<>33 then raise exception 'Missing rule catalogue'; end if;
 -- Force fixture rates inside this rollback transaction regardless of live settings.
 update companion_exp.rules set xp=case key when 'flashcards' then 5 when 'phrasal-verb' then 10 when 'writing-submission' then 50 else xp end,enabled=true where key in ('flashcards','phrasal-verb','writing-submission');
 insert into public.writing_submissions(id,student_id,topic,answer,word_count) values(essay,sid,'Regression','Test essay',2);
 update public.writing_submissions set answer='Changed essay',word_count=2 where id=essay;
 expected:=50;
 update companion_exp.rules set xp=11,enabled=true where key='portal-spelling';
 insert into spelling_private.attempts(student_id,round_id,started_at,selected_count,required_correct,total_attempts,correct_attempts,display_mode,difficulty,frequency)
 values(sid,spelling_round,now(),5,5,2,2,'slots',50,1);
 update spelling_private.attempts set correct_attempts=2 where student_id=sid and round_id=spelling_round;
 update spelling_private.attempts set total_attempts=3,correct_attempts=3 where student_id=sid and round_id=spelling_round;
 expected:=expected+33;
 insert into flashcard_integrity.attempt_records(student_id,attempt_id,payload,payload_checksum,answered_count) values(sid,attempt,'{"green":1}', 'fixture',1);
 update flashcard_integrity.attempt_records set payload='{"green":2}',answered_count=2 where student_id=sid and attempt_id=attempt;
 update flashcard_integrity.attempt_records set payload='{"green":2}' where student_id=sid and attempt_id=attempt;
 expected:=expected+10;
 select * into sample from public.phrasal_verb_system_attempts where jsonb_array_length(result->'correctIds')>0 limit 1;
 if not found then raise exception 'Need a valid phrasal result fixture'; end if;
 select count(distinct value)*10 into actual from jsonb_array_elements_text(sample.result->'correctIds');
 expected:=expected+actual;
 copy_id:=gen_random_uuid();
 insert into public.phrasal_verb_system_attempts select (jsonb_populate_record(null::public.phrasal_verb_system_attempts,to_jsonb(sample)||jsonb_build_object('id',copy_id,'student_id',sid))).*;
 -- A new attempt identity for an already credited lesson/question earns nothing.
 insert into public.phrasal_verb_system_attempts select (jsonb_populate_record(null::public.phrasal_verb_system_attempts,to_jsonb(sample)||jsonb_build_object('id',gen_random_uuid(),'student_id',sid))).*;
 snap:=companion_exp.snapshot(sid);
 if (snap->>'activityXp')::bigint<>expected then raise exception 'Source adapter or duplicate mismatch: % expected %',snap,expected; end if;
 select r.revision into revision from companion_exp.rules r where key='flashcards';
 rules:=public.companion_exp_rules(token,jsonb_build_array(jsonb_build_object('key','flashcards','xp',7,'enabled',true,'revision',revision)));
 if not exists(select 1 from companion_exp.rule_audit where rule_key='flashcards' and admin_id=aid) then raise exception 'Missing rule audit'; end if;
 update flashcard_integrity.attempt_records set payload='{"green":3}',answered_count=3 where student_id=sid and attempt_id=attempt;
 expected:=expected+7;
 -- Disabled activity is consumed but never retroactively granted on re-enable.
 update companion_exp.rules set enabled=false where key='flashcards';
 update flashcard_integrity.attempt_records set payload='{"green":4}',answered_count=4 where student_id=sid and attempt_id=attempt;
 update companion_exp.rules set enabled=true where key='flashcards';
 update flashcard_integrity.attempt_records set payload='{"green":5}',answered_count=5 where student_id=sid and attempt_id=attempt;
 expected:=expected+7;
 perform companion_exp.consume('attempt_records',jsonb_build_object('student_id',sid,'attempt_id','historical','payload',jsonb_build_object('green',10)),true);
 perform companion_exp.consume('attempt_records',jsonb_build_object('student_id',sid,'attempt_id','historical','payload',jsonb_build_object('green',12)));
 expected:=expected+14;
 perform companion_exp.consume('attempt_records',jsonb_build_object('student_id',sid,'attempt_id','historical','payload',jsonb_build_object('green',10)));
 snap:=companion_exp.snapshot(sid);
 if (snap->>'activityXp')::bigint<>expected or (snap->>'totalXp')::bigint<>(snap->'base'->>'xp')::bigint+expected then raise exception 'Prospective rate, disabled checkpoint, or shared snapshot mismatch'; end if;
 blocked:=false;
 begin perform public.companion_exp_rules(token,jsonb_build_array(jsonb_build_object('key','flashcards','xp',9,'enabled',true,'revision',revision))); exception when serialization_failure then blocked:=true; end;
 if not blocked then raise exception 'Stale rule save accepted'; end if;
 select r.revision into revision from companion_exp.rules r where key='flashcards';
 blocked:=false;
 begin perform public.companion_exp_rules(token,jsonb_build_array(jsonb_build_object('key','flashcards','xp',1.5,'enabled',true,'revision',revision))); exception when others then blocked:=true; end;
 if not blocked then raise exception 'Fractional EXP accepted'; end if;
 blocked:=false;
 begin perform public.companion_exp_rules(token,jsonb_build_array(jsonb_build_object('key','flashcards','xp',8,'enabled',true,'revision',revision),jsonb_build_object('key','phrasal-verb','xp',9,'enabled',true,'revision',-1))); exception when serialization_failure then blocked:=true; end;
 if not blocked or (select xp from companion_exp.rules where key='flashcards')<>7 then raise exception 'Batch rules save was not atomic'; end if;
 perform set_config('request.jwt.claims',jsonb_build_object('sub',gen_random_uuid(),'role','authenticated')::text,true);
 blocked:=false;
 begin perform public.companion_exp_rules(token); exception when insufficient_privilege then blocked:=true; end;
 if not blocked then raise exception 'Rules session not bound to auth identity'; end if;
 if has_function_privilege('anon','public.companion_exp_rules(uuid,jsonb)','execute') or has_function_privilege('authenticated','companion_exp.consume(text,jsonb,boolean)','execute') or has_table_privilege('authenticated','companion_exp.rules','update') then raise exception 'Rules authorization bypass'; end if;
end $$;
rollback;
