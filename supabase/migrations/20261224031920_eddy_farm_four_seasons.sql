-- Keep the existing student API and ledger. A verified email identity uses a
-- separate private state and separate receipts, even if the UUIDs match.
create table if not exists eddie_farm.visitor_farms(
 owner_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null default '{"amber":0,"seeds":[0,0,0,0,0,0,5,0,0],"bag":[0,0,0,0,0,0,0,0,0],"plots":{},"owns":{},"home":{},"quest":0,"books":{},"revision":0}'::jsonb
);
create table if not exists eddie_farm.visitor_receipts(
 owner_id uuid not null references eddie_farm.visitor_farms(owner_id) on delete cascade,
 request uuid not null,action jsonb not null,revision bigint not null,
 created_at timestamptz not null default now(), primary key(owner_id,request)
);
alter table eddie_farm.visitor_farms enable row level security;
alter table eddie_farm.visitor_receipts enable row level security;
revoke all on eddie_farm.visitor_farms,eddie_farm.visitor_receipts from public,anon,authenticated;
-- Credit up to three distinct previous days of actual Farm activity.
with history as (
 select student_id,jsonb_agg(d order by d) as days from (
 select student_id,d,row_number() over(partition by student_id order by d) as n from (
 select distinct student_id,(created_at at time zone 'Asia/Hong_Kong')::date as d from eddie_farm.honey_receipts
 ) dates) first_days where n<=3 group by student_id
)
update eddie_farm.honey_states f set data=jsonb_set(f.data,'{farmDays}',h.days)
from history h where f.student_id=h.student_id and not (f.data ? 'farmDays');

-- Replaces only the existing private implementation. Grants, historical receipts and balances stay in place.
create or replace function eddie_farm.honeybridge(p_token uuid,p_request uuid,p_action jsonb,p_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $hb$
declare
 student uuid; visitor boolean:=p_token is null;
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
   student:=eddie_farm.student_id(p_token);
 end if;
 if jsonb_typeof(p_action) is distinct from 'object' or student is null or p_request is null or p_revision is null or act is null or
    octet_length(p_action::text)>768 then raise exception 'Invalid request'; end if;
 if visitor then
 insert into eddie_farm.visitor_farms(owner_id) values(student) on conflict do nothing;
 select data into strict s from eddie_farm.visitor_farms where owner_id=student for update;
 else
 perform eddie_farm.lock_wallet(student);
 select balance into strict wallet from eddie_farm.wallets where student_id=student;
 insert into eddie_farm.honey_states(student_id) values(student) on conflict do nothing;
 select data into strict s from eddie_farm.honey_states where student_id=student for update;
 end if;
 garden:=coalesce(s->'garden','{"seeds":[6,0,0],"bag":[0,0,0,0],"plots":{},"care":{},"trees":{},"animals":{},"pond":0}'::jsonb);
 if not s ? 'dailyCare' then
  for i in 7..12 loop
   if garden->'animals' ? i::text then
    garden:=jsonb_set(garden,array['animals',i::text],to_jsonb((garden->'animals'->>i::text)::bigint-86400000));
   end if;
  end loop;
  s:=s||jsonb_build_object('dailyCare',true,'garden',garden);
  if not visitor then update eddie_farm.honey_states set data=s where student_id=student;end if;
 end if;
 rev:=(s->>'revision')::bigint;
 gold:=(s->>'amber')::bigint;
 tm:=floor(extract(epoch from clock_timestamp())*1000)::bigint;
 farm_day:=to_char(to_timestamp(tm/1000.0) at time zone 'Asia/Hong_Kong','YYYY-MM-DD');
 days:=coalesce(s->'farmDays','[]'::jsonb);
 if jsonb_array_length(days)<3 and not (days ? farm_day) and (act<>'read' or p_action->>'play'='true') then
  days:=days||jsonb_build_array(farm_day);s:=jsonb_set(s,'{farmDays}',days);
  if not visitor then update eddie_farm.honey_states set data=s where student_id=student;end if;
 end if;
 if visitor then
  if s->>'seedDay' is distinct from farm_day then
   s:=s||jsonb_build_object('seedDay',farm_day,'allowance',90);
  end if;
  wallet:=(s->>'allowance')::bigint;
  if act='read' then update eddie_farm.visitor_farms set data=s where owner_id=student and data<>s;end if;
 end if;
 if act<>'read' then
  if act='wish' then clean_action:=p_action-'text'; end if;
  if visitor then
   select action,revision into prior,prev_rev from eddie_farm.visitor_receipts where owner_id=student and request=p_request;
  else
  select action,revision into prior,prev_rev from eddie_farm.honey_receipts where student_id=student and request=p_request;
  end if;
  if prior is not null then
   if prior<>clean_action or prev_rev<>p_revision then raise exception 'Request reused'; end if;
  else
   if rev<>p_revision then raise exception 'Refresh the farm first'; end if;
   if act in ('buy','flowerBuy') then
    -- Clients predating quantity selection always purchase five.
    if p_action ? 'n' and (jsonb_typeof(p_action->'n') <> 'number' or p_action->>'n' !~ '^[1-9][0-9]{0,8}$') then
      raise exception 'Check quantity';
    end if;
    n:=coalesce((p_action->>'n')::bigint,5);
    if coalesce(p_action->>'k','') !~ '^[0-8]$' or wallet<n then raise exception 'Check coins and crop'; end if;
    slot:=p_action->>'k';
    if act='flowerBuy' and (slot::int>2 or jsonb_typeof(p_action->'k')<>'number' or not (p_action ? 'n')) then raise exception 'Check flower';end if;
    if visitor then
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
     if id>=2 or (garden->>'pond')::bigint>tm then raise exception 'Pond resting';end if;
     garden:=jsonb_set(garden,'{pond}',to_jsonb(tm+86400000));gold:=gold+2;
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
    if fee is null or (s->'owns') ? item or gold<fee then raise exception 'Unavailable'; end if;
    gold:=gold-fee;
    s:=jsonb_set(s,array['owns',item],'true');
    if item in ('pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit') then s:=jsonb_set(s,array['home',item],'"farm"');
    elsif item='scarf' then s:=jsonb_set(s,'{wear}','true'); end if;
   elsif act='wear' and (s->'owns') ? 'scarf' then
    s:=jsonb_set(s,'{wear}',to_jsonb(not (s->>'wear')::boolean));
   elsif act='move' and item in ('pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit') and (s->'owns') ? item then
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
   s:=s||jsonb_build_object('revision',rev+1,'amber',gold,'garden',garden);
   if visitor then
    update eddie_farm.visitor_farms set data=s where owner_id=student;
    insert into eddie_farm.visitor_receipts(owner_id,request,action,revision) values(student,p_request,clean_action,rev);
   else
   update eddie_farm.honey_states set data=s where student_id=student;
   insert into eddie_farm.honey_receipts(student_id,request,action,revision) values(student,p_request,clean_action,rev);
   end if;
  end if;
 end if;
 -- Read the old eight-bed farm as a separate shelf. Never turn a ten-second
 -- legacy harvest into a time-based Honeybridge reward or charge for old stock.
 if not visitor and act='read' and to_regclass('eddie_farm.inventory') is not null and to_regclass('eddie_farm.harvests') is not null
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
 return jsonb_build_object('student',student,'now',tm,'previous',previous,'data',s||jsonb_build_object('coins',wallet,'visitor',visitor,'garden',garden));
end $hb$;

create or replace function public.eddy_free_farm(p_request uuid,p_action jsonb,p_revision bigint)
returns jsonb language sql security invoker set search_path='' as $$
 select eddie_farm.honeybridge(null::uuid,p_request,p_action,p_revision)
$$;
revoke all on function public.eddy_free_farm(uuid,jsonb,bigint) from public,anon,authenticated;
grant execute on function public.eddy_free_farm(uuid,jsonb,bigint) to authenticated;
notify pgrst,'reload schema';
