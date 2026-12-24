-- Daily Farm book 5.0
-- The Farm operator has its own save. No school account, wallet, Auth identity
-- or other administrative privilege is created. Credentials are provisioned
-- separately. Each session is a fresh random bearer secret stored only by hash.
create table if not exists eddie_farm.keeper_farms(
 id uuid primary key default gen_random_uuid(),
 login text unique not null check(length(login) between 4 and 80),
 pass_hash text not null check(length(pass_hash)=60),
 failed smallint not null default 0,
 retry_at timestamptz, enabled boolean not null default true,
 data jsonb not null default '{"amber":0,"seeds":[0,0,0,0,0,0,5,0,0],"bag":[0,0,0,0,0,0,0,0,0],"plots":{},"owns":{},"home":{},"quest":0,"books":{},"revision":0}'::jsonb
);
create table if not exists eddie_farm.keeper_sessions(
 fingerprint bytea primary key, owner_id uuid not null references eddie_farm.keeper_farms(id) on delete cascade,
 expires_at timestamptz not null
);
create table if not exists eddie_farm.keeper_receipts(
 owner_id uuid not null references eddie_farm.keeper_farms(id) on delete cascade,
 request uuid not null, action jsonb not null, revision bigint not null,
 created_at timestamptz not null default now(),primary key(owner_id,request)
);
alter table eddie_farm.keeper_farms enable row level security;
alter table eddie_farm.keeper_sessions enable row level security;
alter table eddie_farm.keeper_receipts enable row level security;
revoke all on eddie_farm.keeper_farms,eddie_farm.keeper_sessions,eddie_farm.keeper_receipts from public, anon, authenticated;
create or replace function eddie_farm.keeper_login(p_name text,p_password text) returns jsonb
language plpgsql security definer set search_path='' as $login$
declare
 f eddie_farm.keeper_farms%rowtype;
 secret uuid;
begin
 if coalesce(octet_length(p_password),0) not between 16 and 72 or octet_length(p_name)>128 then return null;end if;
 select * into f from eddie_farm.keeper_farms where login=btrim(p_name) and enabled for update;
 if not found or f.retry_at>clock_timestamp() then return null;end if;
 if extensions.crypt(p_password,f.pass_hash) is distinct from f.pass_hash then
  update eddie_farm.keeper_farms set failed=(failed+1)%8,
    retry_at=case when failed>=7 then clock_timestamp()+interval '10 minutes' end where id=f.id;
  return null;
 end if;
 update eddie_farm.keeper_farms set failed=0,retry_at=null where id=f.id;
 delete from eddie_farm.keeper_sessions where expires_at<=clock_timestamp();
 secret:=gen_random_uuid();
 insert into eddie_farm.keeper_sessions values(sha256(uuid_send(secret)),f.id,clock_timestamp()+interval '12 hours');
 return jsonb_build_object('session_token',secret,'id',f.id,'role','keeper');
end $login$;
create or replace function eddie_farm.keeper_logout(p_token uuid) returns void
language sql security definer set search_path='' as $$
 delete from eddie_farm.keeper_sessions where fingerprint=sha256(uuid_send(p_token))
$$;
create or replace function public.eddy_keeper_login(p_name text,p_password text) returns jsonb
language sql security invoker set search_path='' as $$
 select eddie_farm.keeper_login(p_name,p_password)
$$;
create or replace function public.eddy_keeper_logout(p_token uuid) returns void
language sql security invoker set search_path='' as $$
 select eddie_farm.keeper_logout(p_token)
$$;
revoke all on function eddie_farm.keeper_login(text,text),eddie_farm.keeper_logout(uuid),public.eddy_keeper_login(text,text),public.eddy_keeper_logout(uuid) from public,anon,authenticated,service_role;
grant execute on function eddie_farm.keeper_login(text,text),eddie_farm.keeper_logout(uuid),public.eddy_keeper_login(text,text),public.eddy_keeper_logout(uuid) to anon;

-- The caller holds the private save row lock. Only confirmed actions reach this
-- reducer. The rules below are compiled from the same catalogue as the UI.
create or replace function eddie_farm.record_book(s jsonb, old_save jsonb, a jsonb, tm bigint, keeper boolean)
returns jsonb language plpgsql security invoker set search_path='' as $progress$
declare
 rules constant jsonb:=$rules${"observed":["bag.crops","bag.inspect","bag.truck","bed.checks","bed.inspect","bed.routes","bench.farm","diary.read","drink.evening","drink.friends","drink.refill","drink.return","drink.sip","flower.checks","flower.inspect","flower.routes","gate.close","gate.open","glass.walk","guide.all","guide.distinct","guide.view","map.all","map.go","move.Applause","move.DiscoStrut","move.DiscoStrutPart1","move.DiscoStrutPart2","move.Groove","move.HeartEyes","move.HypeCheer","move.LaidBack","move.ShuffleSpin","move.StarHop","move.Sway","move.TakeABow","move.VictoryJump","move.WinkStep","move.balcony","move.bridge","move.curtain","move.duet","move.every","move.everyone","move.heart","move.moon","move.orchard","move.run","move.solo","move.walk","pet.album","pet.ball","pet.belly","pet.bench","pet.biscuit","pet.bow","pet.cafe","pet.catgames","pet.crops","pet.cuddle","pet.disc","pet.fetch","pet.flavours","pet.flowers","pet.follows","pet.friends","pet.groom","pet.lap","pet.mansion","pet.parade","pet.paw","pet.pond","pet.retrievers","pet.shake","pet.snackpair","pet.stay","pet.table","pet.toys","player.all","pool.enter","pool.everyone","pool.exit","pool.fast","pool.float","pool.lengths","pool.night","pool.return","pool.seconds","sit.friends","sit.loop","sit.night","sit.pier","sit.willow","story.all","story.canal","tea.balcony","tea.cafe","tea.fire","tea.quay","terrace.both","terrace.sit","view.all","view.animals","view.close","view.crops","view.eye","view.glass","view.reset","view.times","view.tour","village","village.balconies","village.bench","village.bouquet","village.bread","village.bridge","village.bridges","village.cheese","village.directions","village.disco","village.down","village.drill","village.ducks","village.jump","village.lanterns","village.lunch","village.oneflower","village.pie","village.rooms","village.scarf","village.stop.1","village.stop.10","village.stop.11","village.stop.12","village.stop.13","village.stop.14","village.stop.15","village.stop.16","village.stop.2","village.stop.3","village.stop.4","village.stop.5","village.stop.6","village.stop.7","village.stop.8","village.stop.9","village.stops","village.sunset","village.up","village.yeast","visit.mansion","visit.return","wish.read","workshop.all","workshop.craft","workshop.first","workshop.friends","workshop.garden","workshop.kitchen","workshop.perfect","workshop.stories"],"distinct":{"guide.distinct":["Eddy","Elsie","Celeste","Noir","Phoebe"],"player.all":["Eddy","Elsie","Celeste","Noir","Phoebe"],"move.every":["Applause","TakeABow","HypeCheer","VictoryJump","HeartEyes","WinkStep","LaidBack","Sway","Groove","StarHop","ShuffleSpin","DiscoStrut","DiscoStrutPart1","DiscoStrutPart2"],"move.everyone":["Eddy","Elsie","Celeste","Noir","Phoebe"],"pool.everyone":["Eddy","Elsie","Celeste","Noir","Phoebe"],"pet.flavours":["0","1","2","3","4","5"],"map.all":["0","1","2","3","4","5","6","7","8","9"],"view.all":["0","1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33"],"guide.all":["run","plant","soil","water","harvest","flower","apple","hen","sheep","pond","lap","disc","treat","ladder","swim"],"bench.farm":["0","1","2","3"],"terrace.both":["8","9"],"drink.friends":["Eddy","Elsie","Celeste","Noir","Phoebe"],"sit.friends":["Eddy","Elsie","Celeste","Noir","Phoebe"],"bed.checks":["0","1","2","3","4","5","6","7","8"],"bed.routes":["0","1","2","3","4","5","6","7","8"],"view.crops":["1","2","3","4","5","6","7","8","9"],"flower.checks":["0","1","2"],"flower.routes":["0","1","2"],"view.glass":["27","28","29"],"view.animals":["17","18","21","32"],"pet.album":["ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit"],"pet.toys":["fetch","frisbee","foil"],"pet.retrievers":["sunny","biscuit"],"pet.catgames":["ginger","willow","misty","juno","mallow","chai","pepper"],"pet.snackpair":["sunny","biscuit"],"village.stops":["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16"],"village.rooms":["1","2","3","4","5","6","7","8","10","11","12","13","15","16","9"],"village.bridges":["24","60","96"],"village.balconies":["4","9","16"],"village.lunch":["noodles","soup","bread"],"workshop.kitchen":["3","4","6","16"],"workshop.garden":["2","11","12","13"],"workshop.craft":["1","5","7"],"workshop.stories":["8","10","15"],"workshop.friends":["Eddy","Elsie","Celeste","Noir","Phoebe"],"workshop.all":["1","2","3","4","5","6","7","8","10","11","12","13","15","16"],"move.heart":["Eddy","Elsie","Celeste","Noir","Phoebe"],"story.all":["canal","bread","flowers","herbs"]},"companions":["pip","bramble","ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit"],"required":["pat.hen","pat.sheep","sit.loop","move.TakeABow","pool.enter","village"],"week":[30,20,20,25,35,40,40],"bonus":20}$rules$::jsonb;
 b jsonb:=coalesce(old_save->'farmBook','{}');
 counts jsonb:=coalesce(b->'counts','{}');
 seen jsonb:=coalesce(b->'seen','{}');
 today jsonb:=coalesce(b->'today','{}');
 zone_name text:=b->>'zone';
 kind text:=a->>'kind'; item text:=a->>'key';
 d date; dow int; prior date; days int:=coalesce((b->>'days')::int,0);
 streak int:=coalesce((b->>'streak')::int,0);
 week jsonb:=coalesce(b->'week','[false,false,false,false,false,false,false]');
 coins int:=0;
 paid boolean:=coalesce((b->>'paid')::boolean,false);
 seq bigint:=coalesce((b->>'seq')::bigint,0);
 earned bigint:=greatest(0,(s->>'amber')::bigint-(old_save->>'amber')::bigint);
 delta jsonb:='{}'; maxima jsonb:='{}'; marked jsonb:='{}';
 meal text; j int; k int; n int; id int; i int; val bigint;
 names text[]:=array['daisy','tulip','crocus']; plants int[]:=array[2,0,1,0,1,2];
 ev jsonb; rec record; step_key text; member text; values_seen jsonb;
 basket jsonb; flower boolean; total bigint; pet_gain bigint;
 client_day boolean:=true; ids text[]; direct int; family int;
 batch text:=a->>'batch'; run jsonb; origin jsonb;
begin
 if zone_name is null then
  if kind<>'read' or a->>'play' is distinct from 'true' or a->>'bookVersion' is distinct from '5' then return s;end if;
  -- Keep the same region across devices, using IANA dates across DST changes.
  zone_name:=a->>'zone';
  if not exists(select from pg_catalog.pg_timezone_names z where z.name=zone_name and z.name !~ '^(posix|right)/') then zone_name:='UTC';end if;
  b:=jsonb_build_object('zone',zone_name);
  -- Restore only evidence that survived earlier versions. Never reconstruct
  -- streaks from the three-day invitation counter or record wish text.
  counts:=jsonb_build_object('earn.amber',case when keeper then 0 else coalesce((s->>'amber')::bigint,0) end,
   'wish.saved',jsonb_array_length(coalesce(s->'wishes','[]')), 'quest.step',coalesce((s->>'quest')::int,0));
  for rec in
    select act.key as label,sum((act.value)::int)::bigint as qty
    from jsonb_each(coalesce(s->'diary','{}')) as dd
    cross join lateral jsonb_each(dd.value) as aa
    cross join lateral jsonb_each_text(aa.value) as act group by act.key
  loop
   step_key:=case when rec.label~'^harvest[0-8]$' then 'pick.'||right(rec.label,1)
    when rec.label~'^plant[0-8]$' then 'sow.crop.'||right(rec.label,1)
    when rec.label~'^(soil|water)[0-8]$' then left(rec.label,-1)
    when rec.label~'^pluck[0-2]$' then 'flower.'||names[right(rec.label,1)::int+1]
    when rec.label~'^sow[0-2]$' then 'flower.sow'
    when rec.label~'^sprinkle[0-2]$' then 'flower.water'
    when rec.label~'^dig[0-2]$' then 'flower.dig'
    when rec.label in ('hen','sheep') then 'pat.'||rec.label
    when rec.label='feed' then 'pond.feed' when rec.label='apple' then 'orchard.apples'
    when rec.label='wish' then 'wish.saved' end;
   if step_key is not null then
    val:=case when step_key='wish.saved' then greatest((counts->>step_key)::bigint,rec.qty)
     else coalesce((counts->>step_key)::bigint,0)+rec.qty*case when rec.label='apple' then 3 else 1 end end;
    counts:=counts||jsonb_build_object(step_key,val);
   end if;
  end loop;
  counts:=counts||jsonb_build_object(
   'plant.all',(select coalesce(sum(value::bigint),0) from jsonb_each_text(counts) where key like 'sow.crop.%'),
   'pick.all',(select coalesce(sum(value::bigint),0) from jsonb_each_text(counts) where key~'^pick\.[0-8]$'),
   'flower.pick',(select coalesce(sum(value::bigint),0) from jsonb_each_text(counts) where key in ('flower.daisy','flower.crocus','flower.tulip')),
   'pat.all',coalesce((counts->>'pat.hen')::bigint,0)+coalesce((counts->>'pat.sheep')::bigint,0));
  seen:=jsonb_build_object('orchard.trees',coalesce(s->'garden'->'trees','{}'),'pat.friends',coalesce(s->'garden'->'animals','{}'));
  counts:=counts||jsonb_build_object('orchard.trees',(select count(*) from jsonb_object_keys(seen->'orchard.trees')),
    'pat.friends',(select count(*) from jsonb_object_keys(seen->'pat.friends')));
  select count(distinct v) into days from jsonb_array_elements_text(coalesce(old_save->'farmDays','[]')) x(v)
   where v < to_char(to_timestamp(tm/1000.0) at time zone zone_name,'YYYY-MM-DD');
 end if;
 d:=(to_timestamp(tm/1000.0) at time zone zone_name)::date;
 prior:=(b->>'day')::date;
 if prior is null or d>prior then
  -- A Mansion-only read is never a Farm sign-in.
  if a->>'scope'='mansion' then return s;end if;
  dow:=extract(isodow from d)::int;
  if prior is null or date_trunc('week',prior::timestamp)<>date_trunc('week',d::timestamp) then
   week:='[false,false,false,false,false,false,false]';
  end if;
  streak:=case when prior=d-1 then streak+1 else 1 end;
  days:=days+1;
  week:=jsonb_set(week,array[(dow-1)::text],'true');
  coins:=(rules->'week'->>(dow-1))::int;
  b:=b||jsonb_build_object('day',d,'week',week,'stamp',coins,'days',days,'streak',streak);
  counts:=counts||jsonb_build_object('login.days',days,'login.streak',greatest(streak,coalesce((counts->>'login.streak')::int,0)));
  if not week @> '[false]' then delta:=delta||'{"login.weeks":1}';end if;
  today:='{}';paid:=false;
 end if;
 -- Only whitelisted non-economic observations can originate in the scene.
 if kind='trail' then
  client_day:=coalesce(a->>'day'=d::text,false);
  if jsonb_typeof(a->'events') is distinct from 'array' or jsonb_array_length(a->'events') not between 1 and 24 then raise exception 'Check observations';end if;
  for ev in select value from jsonb_array_elements(a->'events') loop
   step_key:=ev->>'key';
   if step_key is null or not ((rules->'observed') ? step_key) then raise exception 'Unknown observation';end if;
   if rules->'distinct' ? step_key then
    member:=ev->>'unique';
    if member is null or not (rules->'distinct'->step_key ? member) then raise exception 'Unknown member';end if;
    marked:=marked||jsonb_build_object(step_key,coalesce(marked->step_key,'{}')||jsonb_build_object(member,1));
   else
    if coalesce(ev->>'n','1') !~ '^[1-9][0-9]{0,2}$' then raise exception 'Bad increment';end if;
    n:=coalesce((ev->>'n')::int,1);
    if n>(case step_key when 'move.walk' then 10 when 'move.run' then 50 when 'view.eye' then 10 when 'pool.seconds' then 10 else 1 end) then raise exception 'Bad increment';end if;
    delta:=delta||jsonb_build_object(step_key,coalesce((delta->>step_key)::int,0)+n);
   end if;
  end loop;
 elsif kind in ('plant','harvest','soil','water','sow','pluck','dig','sprinkle') then
  id:=(a->>'id')::int;
  flower:=kind in ('sow','pluck','dig','sprinkle');
  k:=case when flower then plants[1+id/6] else id/30 end;
  origin:=case when flower then old_save->'garden' else old_save end;
  if batch is not null and batch !~ '^[a-f0-9-]{36}$' then raise exception 'Invalid group';end if;
  if kind='plant' then
   n:=(old_save->'seeds'->>k)::bigint-(s->'seeds'->>k)::bigint;
   delta:=delta||jsonb_build_object('plant.all',n,'sow.crop.'||k,n,case when batch is null then 'plant.manual' else 'plant.auto' end,n);
   if n=5 then delta:=delta||'{"plant.drill":1}';end if;
  elsif kind in ('harvest','pluck') then
   if flower then
    delta:=delta||jsonb_build_object('flower.'||names[1+k],1,'flower.pick',1);
    if (s->'garden'->'bag'->>0)::int>0 and (s->'garden'->'bag'->>1)::int>0 and (s->'garden'->'bag'->>2)::int>0 then delta:=delta||'{"flower.mix":1}';end if;
   else delta:=delta||jsonb_build_object('pick.'||k,1,'pick.all',1);end if;
   if origin->'care'->(id::text) @> '{"soil":true,"water":true}' then
    delta:=delta||jsonb_build_object(case when flower then 'flower.care' else 'care.both' end,1);
   end if;
   if batch is not null then
    step_key:=kind||':'||(id/(case when flower then 6 else 30 end))||':'||batch;
    run:=case when b->'run'->>'key'=step_key then b->'run'->'cells' else '{}'::jsonb end;
    run:=run||jsonb_build_object(id::text,1);
    b:=b||jsonb_build_object('run',jsonb_build_object('key',step_key,'cells',run));
    delta:=delta||jsonb_build_object(case when flower then 'flower.pick.auto' else 'pick.auto' end,1);
    if (select count(*) from jsonb_object_keys(run))=(case when flower then 6 else 30 end) then
     delta:=delta||jsonb_build_object(case when flower then 'flower.batch' else 'pick.batch30' end,1);
    end if;
   end if;
  else
   step_key:=case kind when 'dig' then 'flower.dig' when 'sprinkle' then 'flower.water' when 'sow' then 'flower.sow' else kind end;
   delta:=delta||jsonb_build_object(step_key,1);
   if batch is not null then delta:=delta||jsonb_build_object(case when kind='sow' then 'flower.auto' else step_key||'.auto' end,1);end if;
  end if;
 elsif kind='pat' then
  id:=(a->>'id')::int;
  step_key:=case when id<7 then 'pat.hen' else 'pat.sheep' end;
  delta:=delta||jsonb_build_object('pat.all',1,step_key,1,case when earned>0 then 'pat.rewards' else 'pat.extra' end,1);
  marked:=marked||jsonb_build_object('pat.friends',jsonb_build_object(id::text,1));
  today:=today||jsonb_build_object(step_key||'.'||id,1);
  if (select count(*) from jsonb_object_keys(today) as t(x) where x like step_key||'.%')=(case when id<7 then 7 else 6 end) then
   maxima:=maxima||jsonb_build_object(case when id<7 then 'pat.hens.all' else 'pat.sheep.all' end,1);
  end if;
 elsif kind='feed' then
  delta:=delta||jsonb_build_object('pond.feed',1,case when a->>'id'='0' then 'pond.bridge' else 'pond.pier' end,1);
 elsif kind='apple' then
  delta:=delta||'{"orchard.apples":3}';
  marked:=marked||jsonb_build_object('orchard.trees',jsonb_build_object(a->>'id',1));
  today:=today||jsonb_build_object('tree.'||(a->>'id'),1);
  maxima:=maxima||jsonb_build_object('orchard.day',(select count(*) from jsonb_object_keys(today) t(x) where x like 'tree.%'));
 elsif kind in ('buy','flowerBuy') then
  n:=coalesce((a->>'n')::int,5);delta:=delta||jsonb_build_object('buy.total',n);
  maxima:=maxima||jsonb_build_object(case when kind='buy' then 'buy.seeds' else 'buy.flowers' end,n);
 elsif kind='wish' then delta:=delta||'{"wish.saved":1}';
 elsif kind='move' and old_save->'home'->>item is distinct from a->>'to' then delta:=delta||jsonb_build_object('home.'||(a->>'to'),1);
 elsif kind='quest' then delta:=delta||'{"quest.step":1}';
 elsif kind='sell' then
  basket:=a->'n';total:=0;
  for i in 0..8 loop
   val:=(basket->>i)::bigint;
   if val>0 then delta:=delta||jsonb_build_object('trade.'||i,val);end if;
   total:=total+val;
  end loop;
  select coalesce(sum(value::bigint),0) into val from jsonb_array_elements_text(basket) with ordinality t(value,q) where q between 10 and 12;
  delta:=delta||jsonb_build_object('sell.'||item,1,'sell.crops',total,'sell.flowers',val,'sell.apple',coalesce((basket->>12)::bigint,0));
  if total>0 and val>0 and (basket->>12)::bigint>0 then delta:=delta||'{"sell.mixed":1}';end if;
  if (select count(*) from jsonb_object_keys(delta) t(k1) where k1 like 'trade.%')=9 then delta:=delta||'{"sell.all":1}';end if;
  select earned-sum(value::bigint*(array[4,7,10,6,8,9,2,3,5,3,5,7,2])[q]) into pet_gain from jsonb_array_elements_text(basket) with ordinality t(value,q);
  if pet_gain>0 then delta:=delta||jsonb_build_object('sell.bonus',1,'sell.pet',pet_gain);end if;
  maxima:=maxima||jsonb_build_object('earn.sale',earned);
 end if;
 if kind='unlock' or seq=0 or keeper then
  for step_key in select jsonb_object_keys(s->'owns') loop
   if s->'owns'->>step_key='true' then maxima:=maxima||jsonb_build_object('own.'||step_key,1);end if;
  end loop;
  select count(*) into family from unnest(array['ginger','willow','misty','juno','mallow','chai','pepper']) p(pet) where s->'owns'->>pet='true';
  if family>0 then maxima:=maxima||'{"pet.cat":1}';end if;
  maxima:=maxima||jsonb_build_object('pet.cats',family,'pet.both',
   (select count(*) from unnest(array['sunny','biscuit']) p(pet) where s->'owns'->>pet='true'));
  if (maxima->>'pet.both')::int>0 then maxima:=maxima||'{"pet.dog":1}';end if;
  if s->'owns'->>'biscuit'='true' then maxima:=maxima||'{"pet.puppy":1}';end if;
  maxima:=maxima||jsonb_build_object('pet.full',family+(select count(*) from unnest(array['sunny','biscuit','pip','bramble']) p(pet) where s->'owns'->>pet='true'));
 end if;
 if a->>'actor' in ('Eddy','Elsie','Noir','Phoebe','Celeste') and kind in ('plant','soil','water','harvest','sow','dig','sprinkle','pluck','pat','feed','apple','quest','sell','wish') then
  marked:=marked||jsonb_build_object('player.all',jsonb_build_object(a->>'actor',1));
  today:=today||jsonb_build_object('diary.'||(a->>'actor'),1);
  maxima:=maxima||jsonb_build_object('diary.all',(select count(*) from jsonb_object_keys(today) t(x) where x like 'diary.%'));
 end if;
 for rec in select * from jsonb_each(marked) loop
  values_seen:=coalesce(seen->rec.key,'{}')||rec.value;
  seen:=seen||jsonb_build_object(rec.key,values_seen);
  maxima:=maxima||jsonb_build_object(rec.key,(select count(*) from jsonb_object_keys(values_seen)));
  if client_day then today:=today||jsonb_build_object(rec.key,1);end if;
 end loop;
 for rec in select * from jsonb_each_text(delta) loop
  val:=rec.value::bigint;
  if val>0 then
   counts:=counts||jsonb_build_object(rec.key,coalesce((counts->>rec.key)::bigint,0)+val);
   if client_day then today:=today||jsonb_build_object(rec.key,1);end if;
  end if;
 end loop;
 maxima:=maxima||jsonb_build_object('pick.variety',(select count(*) from jsonb_object_keys(counts) t(x) where x~'^pick\.[0-8]$'));
 if today ?& array['pick.all','flower.pick','pat.sheep','village.stop.9'] then maxima:=maxima||'{"journey.complete":1}';end if;
 for rec in select * from jsonb_each_text(maxima) loop
  counts:=counts||jsonb_build_object(rec.key,greatest(coalesce((counts->>rec.key)::bigint,0),rec.value::bigint));
 end loop;
 if not paid and today ?& array(select jsonb_array_elements_text(rules->'required')) then
  paid:=true;coins:=coins+(rules->>'bonus')::int;
  counts:=counts||jsonb_build_object('daily.complete',coalesce((counts->>'daily.complete')::int,0)+1);
 end if;
 counts:=counts||jsonb_build_object('earn.amber',coalesce((counts->>'earn.amber')::bigint,0)+earned+coins);
 b:=b||jsonb_build_object('counts',counts,'today',today,'seen',seen,'paid',paid);
 if b is distinct from old_save->'farmBook' then b:=b||jsonb_build_object('seq',seq+1);end if;
 return s||jsonb_build_object('farmBook',b,'amber',(s->>'amber')::bigint+coins);
end $progress$;
revoke all on function eddie_farm.record_book(jsonb,jsonb,jsonb,bigint,boolean) from public,anon,authenticated,service_role;

create or replace function eddie_farm.honeybridge(p_token uuid,p_request uuid,p_action jsonb,p_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $hb$
declare
 student uuid; visitor boolean:=p_token is null; keeper boolean:=false; original jsonb; companion text;
 farm_day text; days jsonb; pets text[]:=array['pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit'];
 owned integer; note text; actor text; journal jsonb; page jsonb; count_add integer:=1; task text; clean_action jsonb:=p_action;
 act text:=p_action->>'kind'; item text:=p_action->>'key';
 minutes int[]:=array[12,45,240,30,75,120,3,6,20];
 prices int[]:=array[4,7,10,6,8,9,2,3,5,3,5,7,2];
 garden jsonb; species int[]:=array[2,0,1,0,1,2]; durations int[]:=array[5,15,40];
 steps int[]:=array[8,3,6,15,16,8];
 s jsonb; prior jsonb; previous jsonb; tm bigint; wallet bigint; rev bigint; prev_rev bigint; gold bigint;
 crop_due bigint; planted bigint; record_care jsonb; pct int; points bigint;
 id int; k int; slot text; n bigint; total bigint:=0; fee int; dest text; q int;
begin
 if visitor then
   student:=auth.uid();
   if student is null or not exists(select 1 from auth.users u where u.id=student and u.email_confirmed_at is not null and u.email is not null and u.deleted_at is null and (u.banned_until is null or u.banned_until<now())) then
     raise insufficient_privilege using message='Please verify your email and sign in';
   end if;
 else
   select k.id into student from eddie_farm.keeper_sessions ks
    join eddie_farm.keeper_farms k on k.id=ks.owner_id and k.enabled
    where ks.fingerprint=sha256(uuid_send(p_token)) and ks.expires_at>clock_timestamp();
   keeper:=found;
   if not keeper then student:=eddie_farm.student_id(p_token);end if;
 end if;
 if jsonb_typeof(p_action) is distinct from 'object' or student is null or p_request is null or p_revision is null or act is null or
    octet_length(p_action::text)>(case when act='trail' then 4096 else 768 end) then raise exception 'Invalid request'; end if;
 if keeper then
  select data into strict s from eddie_farm.keeper_farms f where f.id=student and enabled for update;
  wallet:=999999999;
  foreach companion in array pets loop
   s:=jsonb_set(s,array['owns',companion],'true');
   if not (s->'home' ? companion) then s:=jsonb_set(s,array['home',companion],'"farm"');end if;
  end loop;
 elsif visitor then
 insert into eddie_farm.visitor_farms(owner_id) values(student) on conflict do nothing;
 select data into strict s from eddie_farm.visitor_farms where owner_id=student for update;
 else
 perform eddie_farm.lock_wallet(student);
 select balance into strict wallet from eddie_farm.wallets where student_id=student;
 insert into eddie_farm.honey_states(student_id) values(student) on conflict do nothing;
 select data into strict s from eddie_farm.honey_states where student_id=student for update;
 end if;
 original:=s;
 garden:=coalesce(s->'garden','{"seeds":[6,0,0],"bag":[0,0,0,0],"plots":{},"care":{},"trees":{},"animals":{},"pond":0}'::jsonb);
 if not s ? 'dailyCare' then
  for i in 7..12 loop
   if garden->'animals' ? i::text then
    garden:=jsonb_set(garden,array['animals',i::text],to_jsonb((garden->'animals'->>i::text)::bigint-86400000));
   end if;
  end loop;
  s:=s||jsonb_build_object('dailyCare',true,'garden',garden);
  if not visitor and not keeper then update eddie_farm.honey_states set data=s where student_id=student;end if;
 end if;
 rev:=(s->>'revision')::bigint;
 gold:=(s->>'amber')::bigint;
 tm:=floor(extract(epoch from clock_timestamp())*1000)::bigint;
 farm_day:=to_char(to_timestamp(tm/1000.0) at time zone 'Asia/Hong_Kong','YYYY-MM-DD');
 days:=coalesce(s->'farmDays','[]'::jsonb);
 if jsonb_array_length(days)<3 and not (days ? farm_day) and (act<>'read' or p_action->>'play'='true') then
  days:=days||jsonb_build_array(farm_day);s:=jsonb_set(s,'{farmDays}',days);
  if not visitor and not keeper then update eddie_farm.honey_states set data=s where student_id=student;end if;
 end if;
 if visitor then
  if s->>'seedDay' is distinct from farm_day then
   s:=s||jsonb_build_object('seedDay',farm_day,'allowance',90);
  end if;
  wallet:=(s->>'allowance')::bigint;
  if act='read' then update eddie_farm.visitor_farms set data=s where owner_id=student and data<>s;end if;
 end if;
 if act='read' then
  if p_action->>'play'='true' and p_action->>'bookVersion'='5' and coalesce(p_action->>'scope','')<>'mansion' then
   s:=eddie_farm.record_book(s,original,p_action,tm,keeper);
  end if;
  if keeper then update eddie_farm.keeper_farms f set data=s where f.id=student and data<>s;
  elsif visitor then update eddie_farm.visitor_farms set data=s where owner_id=student and data<>s;
  elsif s is distinct from original then update eddie_farm.honey_states set data=s where student_id=student and data<>s;end if;
 else
  if act='wish' then clean_action:=p_action-'text'; end if;
  if keeper then
   select action,revision into prior,prev_rev from eddie_farm.keeper_receipts where owner_id=student and request=p_request;
  elsif visitor then
   select action,revision into prior,prev_rev from eddie_farm.visitor_receipts where owner_id=student and request=p_request;
  else
  select action,revision into prior,prev_rev from eddie_farm.honey_receipts where student_id=student and request=p_request;
  end if;
  if prior is not null then
   if prior<>clean_action or prev_rev<>p_revision then raise exception 'Request reused'; end if;
  else
   if act<>'trail' and rev<>p_revision then raise exception 'Refresh the farm first'; end if;
   if act='trail' then
    if not (s ? 'farmBook') or p_action->>'scope'='mansion' then raise exception 'Visit the farm first';end if;
   elsif act in ('buy','flowerBuy') then
    -- Clients predating quantity selection always purchase five.
    if p_action ? 'n' and (jsonb_typeof(p_action->'n') <> 'number' or p_action->>'n' !~ '^[1-9][0-9]{0,8}$') then
      raise exception 'Check quantity';
    end if;
    n:=coalesce((p_action->>'n')::bigint,5);
    if coalesce(p_action->>'k','') !~ '^[0-8]$' or wallet<n then raise exception 'Check coins and crop'; end if;
    slot:=p_action->>'k';
    if act='flowerBuy' and (slot::int>2 or jsonb_typeof(p_action->'k')<>'number' or not (p_action ? 'n')) then raise exception 'Check flower';end if;
    if keeper then null;
    elsif visitor then
     wallet:=wallet-n;
     s:=jsonb_set(s,'{allowance}',to_jsonb(wallet));
    else
    update eddie_farm.wallets set balance=balance-n where student_id=student and balance>=n returning balance into wallet;
    if not found then raise exception 'Insufficient coins'; end if;
    insert into eddie_farm.ledger(student_id,kind,system_key,points) values(student,'purchase',(case when act='buy' then 'honeybridge.seeds.' else 'honeybridge.flowers.' end)||slot,-n);
    end if;
    if act='buy' then
     s:=jsonb_set(s,array['seeds',slot],to_jsonb((s->'seeds'->>(slot::int))::bigint+n));
    else
     garden:=jsonb_set(garden,array['seeds',slot],to_jsonb((garden->'seeds'->>(slot::int))::bigint+n));
    end if;
   elsif act in ('apple','pat','feed','sow','pluck','dig','sprinkle') then
    if jsonb_typeof(p_action->'id') is distinct from 'number' or coalesce(p_action->>'id','') !~ '^[0-9]{1,2}$' then raise exception 'Check location';end if;
    slot:=p_action->>'id';id:=slot::int;
    if act='apple' then
     if id>=14 or coalesce((garden->'trees'->>slot)::bigint,0)>tm then raise exception 'Apples unavailable';end if;
     garden:=jsonb_set(garden,array['trees',slot],to_jsonb(tm+43200000));
     garden:=jsonb_set(garden,'{bag,3}',to_jsonb((garden->'bag'->>3)::bigint+3));
    elsif act='pat' then
     if id>=13 then raise exception 'Check animal';end if;
     if coalesce((garden->'animals'->>slot)::bigint,0)<=tm then
      garden:=jsonb_set(garden,array['animals',slot],to_jsonb(tm+86400000));gold:=gold+1;
     end if;
    elsif act='feed' then
     if id>=2 then raise exception 'Unknown pond area';end if;
     if (garden->>'pond')::bigint<=tm then
      garden:=jsonb_set(garden,'{pond}',to_jsonb(tm+86400000));gold:=gold+2;
     elsif not (s ? 'farmBook') then raise exception 'Pond resting';end if;
    else
     if id>=36 then raise exception 'Unknown flower bed';end if;
     k:=species[1+id/6];
     crop_due:=(garden->'plots'->>slot)::bigint;
     if act='sow' then
      n:=(garden->'seeds'->>k)::bigint;
      if n<=0 or crop_due is not null then raise exception 'Cannot sow';end if;
      garden:=jsonb_set(garden,array['seeds',k::text],to_jsonb(n-1));
      garden:=jsonb_set(garden,array['plots',slot],to_jsonb(tm+durations[k+1]*60000));
      garden:=jsonb_set(garden,array['care',slot],jsonb_build_object('start',tm));
     elsif act='pluck' then
      if crop_due is null or crop_due>tm then raise exception 'Not in bloom';end if;
      garden:=garden #- array['plots',slot] #- array['care',slot];
      garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+1));
     else
      dest:=case when act='dig' then 'soil' else 'water' end;
      record_care:=garden->'care'->slot;planted:=(record_care->>'start')::bigint;
      if crop_due is null or crop_due<=tm or planted is null or tm-planted<(case when act='dig' then 60000 else 120000 end)
        or coalesce((record_care->>dest)::boolean,false) then raise exception 'Care unavailable';end if;
      garden:=jsonb_set(garden,array['care',slot,dest],'true');
      garden:=jsonb_set(garden,array['plots',slot],to_jsonb(tm+((crop_due-tm)*(case when act='dig' then 85 else 75 end)+99)/100));
     end if;
    end if;
   elsif act in ('plant','harvest','soil','water') then
    if coalesce(p_action->>'id','') !~ '^[0-9]{1,3}$' then raise exception 'Check plot'; end if;
    id:=(p_action->>'id')::int;
    if id not between 0 and 269 then raise exception 'Unknown plot'; end if;
    k:=id/30;
    if not (s ? 'care') then s:=s||'{"care":{}}'::jsonb;end if;
    if act='plant' then
     n:=(s->'seeds'->>k)::bigint;
     if n<=0 or (s->'plots') ? id::text then raise exception 'Cannot plant'; end if;
     loop
      s:=jsonb_set(s,array['plots',id::text],to_jsonb(tm+minutes[k+1]*60000));
      s:=jsonb_set(s,array['care',id::text],jsonb_build_object('start',tm));
      n:=n-1;
      id:=id+6;
      exit when n=0 or id/30<>k or (s->'plots') ? id::text
        or (p_action->'n') is distinct from '5'::jsonb or not ((s->'owns') ? 'drill');
     end loop;
     count_add:=(s->'seeds'->>k)::int-n;
     s:=jsonb_set(s,array['seeds',k::text],to_jsonb(n));
    elsif act in ('soil','water') then
     crop_due:=(s->'plots'->>(id::text))::bigint;
     record_care:=coalesce(s->'care'->(id::text),'{}'::jsonb);
     planted:=coalesce((record_care->>'start')::bigint,crop_due-minutes[k+1]*60000);
     if crop_due is null or crop_due<=tm or tm-planted<(case when act='soil' then 60000 else 120000 end)
       or coalesce((record_care->>act)::boolean,false) then raise exception 'Care unavailable';end if;
     s:=jsonb_set(s,array['care',id::text],record_care||jsonb_build_object('start',planted,act,true));
     s:=jsonb_set(s,array['plots',id::text],to_jsonb(tm+((crop_due-tm)*(case when act='soil' then 85 else 75 end)+99)/100));
    else
     if not ((s->'plots') ? id::text) or (s->'plots'->>(id::text))::bigint>tm then raise exception 'Not ready'; end if;
     s:=s #- array['plots',id::text] #- array['care',id::text];
     s:=jsonb_set(s,array['bag',k::text],to_jsonb((s->'bag'->>k)::bigint+1));
    end if;
   elsif act='sell' then
    if item is null or item not in ('farm','market') or jsonb_typeof(p_action->'n') is distinct from 'array' then raise exception 'Check sale'; end if;
    if jsonb_array_length(p_action->'n') not in (9,13) then raise exception 'Unknown item'; end if;
    for i in 0..jsonb_array_length(p_action->'n')-1 loop
     if jsonb_typeof(p_action->'n'->i)<>'number' or coalesce(p_action->'n'->>i,'') !~ '^[0-9]{1,15}$' then raise exception 'Check quantity'; end if;
     n:=(p_action->'n'->>i)::bigint;
     if i>=9 then
      if n>(garden->'bag'->>(i-9))::bigint then raise exception 'Insufficient produce';end if;
      garden:=jsonb_set(garden,array['bag',(i-9)::text],to_jsonb((garden->'bag'->>(i-9))::bigint-n));
     else
     if n>(s->'bag'->>i)::bigint then raise exception 'Insufficient produce'; end if;
     s:=jsonb_set(s,array['bag',i::text],to_jsonb((s->'bag'->>i)::bigint-n));
     end if;
     total:=total+n*prices[i+1];
    end loop;
    if total=0 then raise exception 'Empty sale'; end if;
    select count(*) into pct from unnest(array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit']) as pets(pet)
      where s->'home'->>pet='farm' and (s->'owns'->>pet)::boolean;
    points:=total*pct+coalesce((s->>'petCredit')::bigint,0);
    gold:=gold+total+points/100;
    s:=jsonb_set(s,'{petCredit}',to_jsonb(points%100));
   elsif act='wish' then
    note:=btrim(p_action->>'text');
    if jsonb_typeof(p_action->'text') is distinct from 'string' or char_length(note) not between 1 and 120 or note !~ '[^[:space:]]' then raise exception 'Write a short wish'; end if;
    if jsonb_array_length(coalesce(s->'wishes','[]'::jsonb))>=100 then raise exception 'Wish book full';end if;
    s:=jsonb_set(s,'{wishes}',jsonb_build_array(jsonb_build_object('at',tm,'text',note,'actor',p_action->>'actor'))||coalesce(s->'wishes','[]'::jsonb));
   elsif act='forgetWish' then
    if coalesce(p_action->>'id','') !~ '^[0-9]{1,3}$' or (s->'wishes'->(p_action->>'id')::int->>'at') is distinct from p_action->>'at' or p_action->>'at' is null then raise exception 'Refresh wishes';end if;
    s:=jsonb_set(s,'{wishes}',(s->'wishes')-(p_action->>'id')::int);
   elsif act='showPets' then
    if (item='all' or (item=any(pets) and s->'owns' ? item)) and jsonb_typeof(p_action->'hide')='boolean' then
     s:=jsonb_set(s,'{hidePets}',coalesce(s->'hidePets','{}'::jsonb)||jsonb_build_object(item,p_action->'hide'));
    else raise exception 'Choose a companion'; end if;
   elsif act='unlock' then
    if item=any(pets) then
     select count(*) into owned from unnest(pets) as pets_owned(pet) where s->'owns' ? pet;
     fee:=least(15000,2500+1000*owned);
     if owned=0 and jsonb_array_length(days)<3 then raise exception 'Visit on three farm days';end if;
     if p_action->'fee' is distinct from to_jsonb(fee) then raise exception 'Refresh pet price';end if;
    else
     fee:=case item when 'scarf' then 20 when 'drill' then 60 when 'planter' then 15 when 'bench' then 35 end;
    end if;
    if fee is null or (s->'owns') ? item or (gold<fee and not keeper) then raise exception 'Unavailable'; end if;
    if not keeper then gold:=gold-fee;end if;
    s:=jsonb_set(s,array['owns',item],'true');
    if item=any(pets) then s:=jsonb_set(s,array['home',item],'"farm"');
    elsif item='scarf' then s:=jsonb_set(s,'{wear}','true'); end if;
   elsif act='wear' and (s->'owns') ? 'scarf' then
    s:=jsonb_set(s,'{wear}',to_jsonb(not (s->>'wear')::boolean));
   elsif act='move' and item=any(pets) and (s->'owns') ? item then
    dest:=p_action->>'to';
    if dest is null or dest not in ('farm','mansion') then raise exception 'Invalid home'; end if;
    s:=jsonb_set(s,array['home',item],to_jsonb(dest));
   elsif act='quest' then
    q:=(s->>'quest')::int+1;
    if q>6 or (p_action->'key') is distinct from to_jsonb(steps[q]) then raise exception 'Out of order'; end if;
    s:=jsonb_set(s,'{quest}',to_jsonb(q));
    if q=6 then s:=jsonb_set(s,'{books,bread}','true'); end if;
   elsif act='book' and item in ('canal','herbs','flowers') then
    s:=jsonb_set(s,array['books',item],'true');
   else raise exception 'Unsupported action'; end if;
   -- The diary records only confirmed game events. No arbitrary counters,
   -- no wish contents and no additional web requests.
   actor:=p_action->>'actor';
   if actor in ('Eddy','Noir','Celeste','Elsie','Phoebe','Noah') then
    task:=case when act in ('plant','soil','water','harvest','sow','dig','sprinkle','pluck') then act||k
      when act='pat' then case when id<7 then 'hen' else 'sheep' end
      when act in ('apple','feed','sell','quest','wish') then act
      when act='unlock' and item=any(pets) then 'invite' end;
    if task is not null then
     journal:=coalesce(s->'diary','{}'::jsonb);
     if not (journal ? farm_day) then
       select coalesce(jsonb_object_agg(key,value),'{}'::jsonb) into journal from jsonb_each(journal)
        where key >= ((farm_day::date-29)::text);
     end if;
     page:=coalesce(journal->farm_day->actor,'{}'::jsonb);
     page:=jsonb_set(page,array[task],to_jsonb(coalesce((page->>task)::integer,0)+count_add));
     journal:=jsonb_set(journal,array[farm_day],coalesce(journal->farm_day,'{}'::jsonb)||jsonb_build_object(actor,page));
     s:=jsonb_set(s,'{diary}',journal);
    end if;
   end if;
   s:=s||jsonb_build_object('revision',rev+(case when act='trail' then 0 else 1 end),'amber',gold,'garden',garden);
   if original ? 'farmBook' then s:=eddie_farm.record_book(s,original,p_action,tm,keeper);end if;
   if keeper then
    update eddie_farm.keeper_farms f set data=s where f.id=student;
    insert into eddie_farm.keeper_receipts(owner_id,request,action,revision) values(student,p_request,clean_action,p_revision);
   elsif visitor then
    update eddie_farm.visitor_farms set data=s where owner_id=student;
    insert into eddie_farm.visitor_receipts(owner_id,request,action,revision) values(student,p_request,clean_action,p_revision);
   else
   update eddie_farm.honey_states set data=s where student_id=student;
   insert into eddie_farm.honey_receipts(student_id,request,action,revision) values(student,p_request,clean_action,p_revision);
   end if;
  end if;
 end if;
 -- Read the old eight-bed farm as a separate shelf. Never turn a ten-second
 -- legacy harvest into a time-based Honeybridge reward or charge for old stock.
 if not visitor and not keeper and act='read' and to_regclass('eddie_farm.inventory') is not null and to_regclass('eddie_farm.harvests') is not null
 and to_regclass('eddie_farm.plots') is not null and to_regclass('eddie_farm.seeds') is not null then
  select coalesce(jsonb_agg(jsonb_build_object('name',case when t.id='eggplant' then 'Aubergine' else t.name end,
   'seeds',coalesce(i.quantity,0),'harvests',coalesce(h.quantity,0),'plots',coalesce(p.n,0)) order by t.name),'[]'::jsonb) into previous
  from eddie_farm.seeds t
  left join eddie_farm.inventory i on i.student_id=student and i.seed_id=t.id
  left join eddie_farm.harvests h on h.student_id=student and h.seed_id=t.id
  left join (select seed_id,count(*) as n from eddie_farm.plots where student_id=student group by seed_id) p on p.seed_id=t.id
  where coalesce(i.quantity,0)>0 or coalesce(h.quantity,0)>0 or coalesce(p.n,0)>0;
 end if;
 if p_action->>'scope'='mansion' then
  return jsonb_build_object('student',student,'data',jsonb_build_object('revision',s->'revision','owns',s->'owns','home',s->'home','books',s->'books','hidePets',s->'hidePets'));
 end if;
 if keeper then s:=s||'{"owner":true,"amber":999999999}'::jsonb;end if;
 if act='trail' then
  return jsonb_build_object('student',student,'now',tm,'data',jsonb_build_object('revision',s->'revision','farmBook',s->'farmBook','amber',s->'amber','visitor',visitor,'owner',keeper));
 end if;
 return jsonb_build_object('student',student,'now',tm,'previous',previous,'data',s||jsonb_build_object('coins',wallet,'visitor',visitor,'garden',garden));
end $hb$;
notify pgrst,'reload schema';
