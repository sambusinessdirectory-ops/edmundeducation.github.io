-- First Snow, Farms 1 to 3. One atomic upgrade from Acorn.
-- No data rewrite. Keep existing signatures, roles, grants and account locks.
-- Reject any unexpected starting state or partial install and verify both
-- resulting bodies before this statement may commit.
do $release_winter$
declare
 farm_oid constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 admin_oid constant regprocedure:='eddie_farm.keeper_login(text,text)'::regprocedure;
 before_hashes constant text[]:=array['f95a7e20b1cacaf4f57b22de0adb9738','b2378a22c22c89f8f0546d7c49e09044'];
 after_hashes constant text[]:=array['e4817247882532f531debbbe476ac938','f3c8977cf79d09522d1434f5aa3cc595'];
 installed text[];
 flags jsonb;
begin
 select array_agg(md5(p.prosrc) order by p.proname),
        jsonb_agg(jsonb_build_array(p.oid,p.proowner,p.proacl,p.proconfig,p.prosecdef) order by p.proname)
 into installed,flags
 from pg_catalog.pg_proc p
 where p.oid in (farm_oid,admin_oid) and p.prosecdef and p.proconfig @> array['search_path=""'];
 if installed is not distinct from after_hashes then return;end if;
 if installed is distinct from before_hashes then raise exception 'Expected the Acorn farm and keeper login';end if;

 -- Existing buyers keep their Valley access. New buyers unlock it separately.
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
begin
 if position('-- Willowbrook gate v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'f95a7e20b1cacaf4f57b22de0adb9738' then
  raise exception 'Review the current farm before applying Willowbrook gate';
 end if;
 def:=replace(def,$was$ original:=s;$was$,$now$ original:=s;
 -- Willowbrook gate v1
 -- A previously purchased east gate included the Valley, even before a first visit.
 -- Normal account reads persist the grant. No bulk rewrite of player saves.
 if s->'terraces'='true'::jsonb and not (s ? 'valleyUnlocked') then
  s:=jsonb_set(s,'{valleyUnlocked}','true');
 end if;$now$);
 def:=replace(def,$was$    s:=jsonb_set(s,'{terraces}','true');$was$,$now$    s:=s||'{"terraces":true,"valleyUnlocked":false}'::jsonb;$now$);
 def:=replace(def,$was$   elsif act='openTerraces' then$was$,$now$   elsif act='openValley' then
    if s->'terraces' is distinct from 'true'::jsonb or p_action->>'scope'='mansion' then raise exception 'Visit Sunrise Terraces first';end if;
    if s->'valleyUnlocked' is distinct from 'false'::jsonb then raise exception 'Already unlocked';end if;
    if keeper is not true and coalesce((s->'farmBook'->>'xp')::bigint,0)<28500 then raise exception 'Level 75 required';end if;
    if p_action->'fee' is distinct from '7500'::jsonb or (keeper is not true and coalesce(gold,0)<7500) then
     raise exception 'Check the Amber balance and Valley price';
    end if;
    if keeper is not true then gold:=gold-7500;end if;
    s:=jsonb_set(s,'{valleyUnlocked}','true');
   elsif act='openTerraces' then$now$);
 def:=replace(def,$was$   elsif act='outing' then$was$,$now$   elsif act='outing' then
    if s->'valleyUnlocked' is distinct from 'true'::jsonb then raise exception 'Unlock Willowbrook Valley first';end if;$now$);
 if position('-- Willowbrook gate v1' in def)=0 or position('"valleyUnlocked":false' in def)=0
    or position('gold:=gold-7500' in def)=0 or position('Unlock Willowbrook Valley first' in def)=0
    or (select count(*) from regexp_matches(def,'valleyUnlocked','g'))<>6 then
  raise exception 'Incomplete Willowbrook gate patch';
 end if;
 execute def;
end;

 -- Consume single servings from the Fridge.
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
begin
 if position('-- Picnic servings v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from '960572b8a0179d4407313c1dd9e5a990' then
  raise exception 'Review the current farm before applying Picnic servings';
 end if;
 -- Validate chilled meals exactly as sales, but don't debit raw produce again.
 def:=replace(def,$was$'fridgeSale')$was$,$now$'fridgeSale','fridgeUse')$now$);
 def:=replace(def,$was$if act='fridgeSale' then$was$,$now$if act in ('fridgeSale','fridgeUse') then$now$);
 def:=replace(def,$was$if act='fridgeSale' or$was$,$now$if act in ('fridgeSale','fridgeUse') or$now$);
 def:=replace(def,$was$     if p_action ? 'store' and$was$,$now$     -- Picnic servings v1
     if act='fridgeUse' and portion<>1 then raise exception 'Choose one serving';end if;
     if p_action ? 'layout' and (item<>'lunch'
       or (act='prepare' and p_action->'store' is distinct from 'true'::jsonb)
       or jsonb_typeof(p_action->'layout') is distinct from 'array'
       or jsonb_array_length(p_action->'layout')<>jsonb_array_length(parts)
       or (select count(distinct x) from jsonb_array_elements(p_action->'layout') t(x)
          where x::text ~ '^[0-5]$')<>jsonb_array_length(parts)) then
      raise exception 'Check the compartments';
     end if;
     if p_action ? 'store' and$now$);
 -- Different slot assignments remain distinct, even with the same sticker
 -- and ingredients. Old batches and drinks still have their old keys.
 def:=replace(def,$was$      remaining:=coalesce((chilled$was$,$now$      if p_action ? 'layout' then
       select batch_key||'.p'||string_agg(x::text||'-'||(parts->>(ord::int-1)),'_' order by x::int)
        into batch_key from jsonb_array_elements(p_action->'layout') with ordinality as slots(x,ord);
      end if;
      remaining:=coalesce((chilled$now$);
 def:=replace(def,$was$'count',remaining,'sticker',sticker$was$,$now$'count',remaining,'sticker',sticker,'layout',p_action->'layout'$now$);
 -- A meal earns just the existing animation reward in this same transaction.
 def:=replace(def,$was$       remaining:=remaining-portion;$was$,$now$       remaining:=remaining-portion;
       if act='fridgeUse' then total:=0;paid:=2;end if;$now$);
 if position('-- Picnic servings v1' in def)=0 or position('total:=0;paid:=2' in def)=0
    or position('slots(x,ord)' in def)=0 or position('''count'',remaining,''sticker'',sticker,''layout''' in def)=0
    or (select count(*) from regexp_matches(def,'''fridgeSale''','g'))<>(select count(*) from regexp_matches(def,'''fridgeSale'',''fridgeUse''','g')) then
  raise exception 'Incomplete Picnic servings patch';
 end if;
 execute def;
end;

 -- Share broom rewards between farms. Insert before the Terraces purchase.
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
 -- 9 of 40 slots for each ordinary broom, 4 of 40 for gold.
 roll constant text:='floor(random()*40)::int/9';
begin
 if position('-- Scarecrow v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'eecae97dc16609308402e49cf4aba64a' then
  raise exception 'Review the current farm before applying Scarecrow';
 end if;
 def:=replace(def,$was$ -- Farm acorn v1$was$,$now$ -- Scarecrow v1
 broom jsonb;
 returns_today int;
 -- Farm acorn v1$now$);
 def:=replace(def,$was$   s:=eddie_farm.record_book(s,original,p_action,tm,keeper);
  end if;
  if keeper then update$was$,$now$   s:=eddie_farm.record_book(s,original,p_action,tm,keeper);
  end if;
  if s->'farmBook' ? 'v6' and coalesce(p_action->>'scope','')<>'mansion' then
   -- First login may just have set the account's permanent time zone.
   bond_day:=(to_timestamp(tm/1000.0) at time zone (s->'farmBook'->>'zone'))::date;
   if s->'broom'->>'day' is distinct from bond_day::text then
    broom:=case when s->'broom'->'held'='true'::jsonb then s->'broom'
           else jsonb_build_object('style',BROOM_ROLL,'held',false) end;
    s:=jsonb_set(s,'{broom}',broom||jsonb_build_object('day',bond_day,'count',0));
   end if;
  end if;
  if keeper then update$now$);
 def:=replace(def,$was$   elsif act='openTerraces' then$was$,$now$   elsif act in ('pickBroom','returnBroom') then
    broom:=s->'broom';
    returns_today:=(broom->>'count')::int;
    if not coalesce(s->'farmBook' ? 'v6',false)
       or p_action-array['kind','farm','day','round']::text[]<>'{}'::jsonb
       or coalesce(p_action->'farm','null') not in ('1'::jsonb,'2'::jsonb)
       or (p_action->'farm'='2'::jsonb and s->'terraces' is distinct from 'true'::jsonb)
       or broom->>'day' is distinct from bond_day::text or p_action->'day' is distinct from broom->'day'
       or returns_today is null or returns_today not between 0 and 2
       or p_action->'round' is distinct from to_jsonb(returns_today)
       or broom->'held' is distinct from to_jsonb(act='returnBroom')
       or coalesce(broom->'style','null') not in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb,'4'::jsonb)
       then raise exception 'Check the current broom and farm';end if;
    if act='pickBroom' then
     broom:=broom||'{"held":true}'::jsonb;
    else
     paid:=case when broom->'style'='4'::jsonb then 100 else 50 end;
     broom:=jsonb_build_object('day',bond_day,'count',returns_today+1,'held',false,
              'style',case when returns_today<2 then BROOM_ROLL end);
    end if;
    s:=jsonb_set(s,'{broom}',broom);
   elsif act='openTerraces' then$now$);
 -- Add EXP after record_book counts paid Amber. Advance the book sequence even
 -- for unlimited wallets so an older observation cannot overwrite this gain.
 def:=replace(def,$was$then s:=eddie_farm.record_book(s,original,p_action,tm,keeper);end if;
   if keeper then$was$,$now$then s:=eddie_farm.record_book(s,original,p_action,tm,keeper);end if;
   if act='returnBroom' then
    s:=jsonb_set(s,'{farmBook,xp}',to_jsonb(coalesce((s->'farmBook'->>'xp')::bigint,0)+20));
    s:=jsonb_set(s,'{farmBook,seq}',to_jsonb(coalesce((original->'farmBook'->>'seq')::bigint,0)+1));
   end if;
   if keeper then$now$);
 if position('-- Scarecrow v1' in def)=0 or position('Check the current broom and farm' in def)=0
    or position('if act=''returnBroom'' then' in def)=0
    or (select count(*) from regexp_matches(def,'BROOM_ROLL','g'))<>2 then raise exception 'Incomplete Scarecrow patch';end if;
 execute replace(def,'BROOM_ROLL',roll);
end;

 -- Seasonal activities, collection bonuses and admin crop readiness.
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 login_target regprocedure:='eddie_farm.keeper_login(text,text)'::regprocedure;
 def text:=pg_get_functiondef(target);
 login_def text:=pg_get_functiondef(login_target);
 -- Inventory already contributed to an unfinished snowman survives midnight.
 today constant text:=$expr$case when s->'winter'->>'day'=bond_day::text then s->'winter'
      else jsonb_build_object('day',bond_day::text,'stage',coalesce((s->'winter'->>'stage')::int,0),
          'count',0,'nextAt',0,'shovelled',0) end$expr$;
 -- Use the same mature deadline for every new crop. Keep all other east
 -- inventory, tree clocks and recipes. The marker handles old active sessions.
 ready constant text:=$expr$jsonb_set(s,'{sunrise}',(s->'sunrise')||jsonb_build_object(
      'keeperReady',true,'care','{}'::jsonb,
      'plots',(select jsonb_object_agg(cell::text,tm-1) from generate_series(0,269) cell)))$expr$;
begin
 if position('-- Winter v1' in def)>0 and position('-- Winter v1' in login_def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from '262567bc6ca2128ce55245d7006c0c43'
    or (select md5(prosrc) from pg_proc where oid=login_target) is distinct from 'b2378a22c22c89f8f0546d7c49e09044' then
  raise exception 'Review current Farm and keeper login before applying Winter';
 end if;
 -- Change only the successful credential branch. No gate grants, credentials,
 -- failed attempts, ordinary account logins or session checks are changed.
 login_def:=replace(login_def,$was$   data=f.data||jsonb_build_object('revision',$was$,$now$   -- Winter v1
   data=(case when f.data->'terraces'='true'::jsonb and f.data ? 'sunrise'
          then jsonb_set(f.data,'{sunrise}',(f.data->'sunrise')||jsonb_build_object(
            'keeperReady',true,'care','{}'::jsonb,
            'plots',(select jsonb_object_agg(j::text,ready.at_ms) from generate_series(0,269) j)))
          else f.data end)||jsonb_build_object('revision',$now$);
 def:=replace(def,$was$ -- Scarecrow v1$was$,$now$ -- Winter v1
 winter jsonb; snow_stage int; snow_count int; snow_next bigint; snow_left int;
 -- Scarecrow v1$now$);
 def:=replace(def,$was$ if act='read' then
  if p_action->>'play'='true'$was$,$now$ if act='read' then
  -- A keeper already signed in during the upgrade may have an old east
  -- field or no field object yet. Fill it only once and invalidate old timers.
  if keeper and s->'terraces'='true'::jsonb and s->'sunrise'->'keeperReady' is distinct from 'true'::jsonb
     and coalesce(p_action->>'scope','')<>'mansion' then
   s:=MATURE_EAST;
   s:=jsonb_set(s,'{revision}',to_jsonb(rev+1));
  end if;
  if p_action->>'play'='true'$now$);
 def:=replace(def,$was$   elsif act='unlock' then
    if item=any(pets) then$was$,$now$    if keeper then s:=MATURE_EAST;end if;
   elsif act='unlock' then
    if item=any(pets) then$now$);
 def:=replace(def,$was$   if s->'broom'->>'day' is distinct from bond_day::text then$was$,$now$   s:=jsonb_set(s,'{winter}',WINTER_TODAY);
   if s->'broom'->>'day' is distinct from bond_day::text then$now$);
 def:=replace(def,$was$   elsif act in ('pickBroom','returnBroom') then$was$,$now$   elsif act in ('snowman','shovel') then
    if not coalesce(s->'farmBook' ? 'v6',false) then raise exception 'Open the Farm Book first';end if;
    winter:=WINTER_TODAY;
    if act='snowman' then
     snow_stage:=(winter->>'stage')::int;
     snow_count:=(winter->>'count')::int;
     snow_next:=(winter->>'nextAt')::bigint;
     if p_action is distinct from jsonb_build_object('kind',act,'farm',1,'day',bond_day::text,'stage',snow_stage,'round',snow_count)
        or snow_stage not between 0 and 2 or snow_count not between 0 and 1 or snow_next>tm
        then raise exception 'Check the snowman and the next visit';end if;
     -- Only the original Farm 1 backpack contains carrots, wheat and strawberries.
     k:=6+snow_stage;
     n:=(array[1,5,3])[1+snow_stage];
     if coalesce((s->'bag'->>k)::bigint,0)<n then raise exception 'Check the crops in your backpack';end if;
     s:=jsonb_set(s,array['bag',k::text],to_jsonb((s->'bag'->>k)::bigint-n));
     if snow_stage=2 then
      paid:=90;
      winter:=winter||jsonb_build_object('stage',0,'count',snow_count+1,
             'nextAt',case when snow_count=0 then tm+21600000 else 0 end);
     else winter:=jsonb_set(winter,'{stage}',to_jsonb(snow_stage+1));end if;
    else
     today_amt:=(winter->>'shovelled')::int;
     if p_action is distinct from jsonb_build_object('kind',act,'farm',p_action->'farm','day',bond_day::text,'total',today_amt)
        or coalesce(p_action->'farm','null') not in ('1'::jsonb,'2'::jsonb)
        or (p_action->'farm'='2'::jsonb and s->'terraces' is distinct from 'true'::jsonb)
        or today_amt not between 0 and 95 then raise exception 'Check the field and today’s shovel rewards';end if;
     -- Reserve at least five for the final find. Never pay a tiny remainder.
     snow_left:=100-today_amt;
     paid:=case when snow_left<=10 then snow_left else 5+floor(random()*least(6,snow_left-9))::int end;
     winter:=jsonb_set(winter,'{shovelled}',to_jsonb(today_amt+paid));
    end if;
    s:=jsonb_set(s,'{winter}',winter);
   elsif act in ('pickBroom','returnBroom') then$now$);
 -- Award only after one confirmed crop was removed, in either field. The
 -- presentation-only ghost IDs never enter the household or sale multiplier.
 def:=replace(def,$was$    if east then s:=jsonb_set(west,'{sunrise}',s-'owns');end if;
   elsif act='grove' then$was$,$now$    if east then s:=jsonb_set(west,'{sunrise}',s-'owns');end if;
    if act='harvest' then
     select count(*) into paid from (values
       (array['ginger','willow','misty','juno','mallow','chai','pepper']),
       (array['sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy'])
     ) family(breeds)
     where not exists(
      select 1 from unnest(family.breeds) pet(breed)
      where not exists(
       select 1 from unnest(array[breed,breed||'2',breed||'3']) invitation(member_id)
       where s->'owns'->member_id='true'::jsonb
      )
     );
    end if;
   elsif act='grove' then$now$);
 -- An unlimited keeper wallet still reports the actual reward to the Book.
 def:=replace(def,$was$   if act='returnBroom' then$was$,$now$   if keeper and paid>0 and act in ('harvest','snowman','shovel') and s->'farmBook' ? 'counts' then
    s:=jsonb_set(s,'{farmBook,counts,earn.amber}',to_jsonb(coalesce((s->'farmBook'->'counts'->>'earn.amber')::bigint,0)+paid));
   end if;
   if act='returnBroom' then$now$);
 if position('-- Winter v1' in login_def)=0 or position('-- Winter v1' in def)=0
    or position('family(breeds)' in def)=0 or position('keeper and paid>0' in def)=0
    or (select count(*) from regexp_matches(def,'WINTER_TODAY','g'))<>2
    or (select count(*) from regexp_matches(def,'MATURE_EAST','g'))<>2 then
  raise exception 'Incomplete Winter patch';
 end if;
 execute replace(replace(def,'WINTER_TODAY',today),'MATURE_EAST',ready);
 execute login_def;
end;

 if (select array_agg(md5(p.prosrc) order by p.proname) from pg_catalog.pg_proc p
     where p.oid in (farm_oid,admin_oid)) is distinct from after_hashes
    or (select jsonb_agg(jsonb_build_array(p.oid,p.proowner,p.proacl,p.proconfig,p.prosecdef) order by p.proname)
        from pg_catalog.pg_proc p where p.oid in (farm_oid,admin_oid)) is distinct from flags then
   raise exception 'Winter upgrade verification failed';
 end if;
end $release_winter$;
