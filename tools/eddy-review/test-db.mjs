import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
const alice=crypto.randomUUID(),bob=crypto.randomUUID(),token=crypto.randomUUID(),other=crypto.randomUUID()
const feedback=crypto.randomUUID(),unread=crypto.randomUUID(),submission=crypto.randomUUID()
const control=crypto.randomUUID(),frag=crypto.randomUUID()
const event={id:crypto.randomUUID(),run:crypto.randomUUID(),item:'ab'.repeat(12),source:'idioms',ok:true,at:Date.now()-12000,variant:0}
const migration=fs.readdirSync('supabase/migrations').find(f=>f.endsWith('_eddy_memory_review.sql'))
try {
await db.exec('create role authenticated;create role anon;create schema auth;grant usage on schema auth to authenticated')
await db.exec("create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid',true),'')::uuid $$")
await db.exec("create table public.flashcard_students(id uuid primary key,access jsonb default '{}',token uuid);"+
"create function public.flashcard_student_session_profile(p_token uuid) returns table(id uuid,role text,access jsonb) language sql stable security definer as $$ select s.id,'student'::text,s.access from public.flashcard_students s where s.token=p_token $$")
await db.exec("create table public.writing_submissions(id uuid primary key,student_id uuid,deleted_at timestamptz,topic_resource jsonb);"+
"create table public.writing_submission_feedback(id uuid primary key,submission_id uuid,student_id uuid,status text,published_at timestamptz,student_read_at timestamptz,sentence_structure_parts jsonb,rhetorical_parts jsonb,phrasal_verb_parts jsonb,writing_common_expression_parts jsonb,rhetorical_common_expression_parts jsonb,synonym_improvement_parts jsonb,extensions jsonb);"+
"create table public.writing_submission_feedback_fragments(id uuid primary key,feedback_id uuid,original_fragment text,suggested_writing text,edmund_comment text);"+
"create table public.writing_submission_feedback_fragment_copies(fragment_id uuid,student_id uuid,copy_text text,updated_at timestamptz);"+
"create table public.writing_submission_feedback_enhancement_copies(feedback_id uuid,student_id uuid,section_key text,item_position integer,copy_text text,updated_at timestamptz,source_fingerprint text);")
await db.exec(fs.readFileSync('supabase/migrations/'+migration,'utf8'))
await db.query("insert into flashcard_students(id,token) values ($1,$2),($3,$4)",[alice,token,bob,other])
await db.query("insert into writing_submissions values ($1,$2,null,'{}')",[submission,alice])
await db.query("insert into writing_submission_feedback values ($1,$2,$3,'published',now()-interval '1 day',now()),($4,$2,$3,'published',now()-interval '2 days',null)",[feedback,submission,alice,unread])
await db.query("insert into writing_submission_feedback_fragments values ($1,$2,'Weak','A much stronger revision','Style'),($3,$4,'Private','Unread','Hidden')",[frag,feedback,control,unread])
await db.query("insert into writing_submission_feedback_fragment_copies values ($1,$2,'copied',now()),($3,$2,'test',now())",[frag,alice,control])
const part=JSON.stringify({originalSentence:{text:'Before'},enhancement:{text:'An improved sentence here.'},benefit:{text:'More concise.'}})
await db.query("update writing_submission_feedback set sentence_structure_parts=jsonb_build_array($1::jsonb) where id=$2",[part,feedback])
await db.query("insert into writing_submission_feedback_enhancement_copies values($1,$2,'sentence-structure',1,'copied',now(),md5($3::jsonb::text)),($1,$2,'sentence-structure',2,'stale',now(),'stale')",[feedback,alice,part])
const sync=async(t,events=[],after=0)=>(await db.query('select public.eddy_review_sync($1,$2,$3) as rows',[t,JSON.stringify(events),after])).rows[0].rows
const writing=async t=>(await db.query("select public.eddy_review_writing($1,'') as rows",[t])).rows[0].rows
await db.exec('set role anon')
await assert.rejects(sync(token,[event]),/permission denied/)
await db.exec('reset role;set role authenticated')
await assert.rejects(sync(token),/login required/)
await db.exec("set test.uid='"+crypto.randomUUID()+"'")
await assert.rejects(sync(crypto.randomUUID()),/unavailable/)
await assert.rejects(db.exec('select * from eddy_review_private.attempts'),/permission denied/)
await assert.rejects(sync(token,[{...event,source:'unknown'}]),/constraint/)
await assert.rejects(sync(token,Array(101).fill(event)),/batch/)
assert.equal((await sync(token,[event])).length,1)
assert.equal((await sync(token,[{...event,ok:false}]))[0].ok,true)
assert.equal((await sync(other)).length,0)
assert.equal((await writing(other)).length,0)
const results=await writing(token)
assert.equal(results.length,2)
assert.ok(results.some(x=>x.model==='An improved sentence here.'))
assert.ok(results.some(x=>x.model==='A much stronger revision'))
assert.ok(results.every(x=>!Object.hasOwn(x,'copy_text')))
for(let i=0;i<5;i++)await sync(token,Array.from({length:100},()=>({...event,id:crypto.randomUUID()})))
const first=await sync(token)
assert.equal(first.length,500)
assert.equal((await sync(token,[],first.at(-1).seq)).length,1)
await db.exec('reset role')
assert.equal((await db.query('select student_read_at from writing_submission_feedback where id=$1',[unread])).rows[0].student_read_at,null)
await db.exec("update flashcard_students set access='{\"system:writing-submission.html\":false}';set role authenticated")
assert.equal((await writing(token)).length,0)
await db.exec("reset role;update flashcard_students set access='{\"system:eddy-review.html\":false}';set role authenticated")
await assert.rejects(sync(token),/unavailable/)
console.log('Postgres integration passed · account isolation, invalid sessions, disabled courses, idempotence, pagination and writing visibility.')
}finally{await db.close()}
