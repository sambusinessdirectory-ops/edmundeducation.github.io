-- Golden Harvest. Atomic First Snow upgrade for the three released farms.
-- Keep signatures, account row locks, search paths, grants and existing saves.
-- No bulk migration. Numeric deadlines and all pre-existing produce stay ordinary.
-- Only successful player plantings, regrowth and new keeper plants get a roll.
do $release_golden$
declare
 farm_oid constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 admin_oid constant regprocedure:='eddie_farm.keeper_login(text,text)'::regprocedure;
 book_oid constant regprocedure:='eddie_farm.record_book(jsonb,jsonb,jsonb,bigint,boolean)'::regprocedure;
 before_hashes constant text[]:=array['e4817247882532f531debbbe476ac938','f3c8977cf79d09522d1434f5aa3cc595','f48820fe567d7fa9a4ed8bd74c48935a'];
 after_hashes constant text[]:=array['7088e8dde11def0bec995046d1b37778','1514308834d72615d274fce5436e7c8b','e08a062ca774e56fdf1c12c8a13e38d1'];
 installed text[];
 flags jsonb;
 def text;
begin
 select array_agg(md5(p.prosrc) order by p.proname),
        jsonb_agg(jsonb_build_array(p.oid,p.proowner,p.proacl,p.proconfig,p.prosecdef) order by p.proname)
 into installed,flags
 from pg_catalog.pg_proc p
 where p.oid in (farm_oid,admin_oid,book_oid) and p.prosecdef=(p.oid<>book_oid)
   and p.proconfig @> array['search_path=""'] and p.prolang=(select oid from pg_catalog.pg_language where lanname='plpgsql');
 if installed is not distinct from after_hashes then return;end if;
 if installed is distinct from before_hashes then raise exception 'Expected the First Snow farm, login and book';end if;

 def:=pg_get_functiondef(farm_oid);
 def:=replace(def,$was$ -- Winter v1$was$,$now$ -- Golden Harvest v1
 quality jsonb; q_zone text; q_slot text; q_label text; q_sku text; q_qty integer;
 q_roll integer; q_grade integer; q_bag jsonb; q_rescue jsonb;
 -- Winter v1$now$);
 def:=replace(def,$was$case when act='trail' then 4096 else 768 end$was$,$now$case when act='trail' then 4096 when act='sell' then 2048 else 768 end$now$);
 def:=replace(def,$was$ original:=s;$was$,$now$ original:=s;
 quality:=coalesce(s->'quality','{}'::jsonb);
 if p_action ?| array['grade','quality','rarity','multiplier']
    or (act<>'sell' and p_action ?| array['silver','gold']) then
  raise exception 'Crop quality is assigned when planting';
 end if;$now$);

 -- Existing or newly unlocked keeper terraces. Only vacant cells are new.
 -- This replacement applies to both initial read and the keeper gate action.
 def:=replace(def,$was$s:=jsonb_set(s,'{sunrise}',(s->'sunrise')||jsonb_build_object($was$,$now$
   for i in 0..269 loop
    q_slot:=i::text;
    if not ((s->'sunrise'->'plots') ? q_slot) then
     q_roll:=floor(random()*60)::int;
     quality:=quality #- array['east',q_slot];
     if q_roll<3 then
      quality:=jsonb_set(quality,'{east}',coalesce(quality->'east','{}'::jsonb)||
        jsonb_build_object(q_slot,case when q_roll=0 then 2 else 1 end));
     end if;
    end if;
   end loop;
   s:=jsonb_set(s,'{quality}',quality);
   s:=jsonb_set(s,'{sunrise}',(s->'sunrise')||jsonb_build_object($now$);

 -- Keep the existing validation, deadlines, seed costs, care, diary, ghost
 -- bonuses, XP and autopilot counts. Redirect only the inventory writes.
 def:=replace(def,$was$garden:=jsonb_set(garden,'{bag,3}',to_jsonb((garden->'bag'->>3)::bigint+3));$was$,$now$if not coalesce((quality->'apple') ? slot,false) then
      garden:=jsonb_set(garden,'{bag,3}',to_jsonb((garden->'bag'->>3)::bigint+3));
     end if;$now$);
 def:=replace(def,$was$garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+1));$was$,$now$if not coalesce((quality->'flower') ? slot,false) then
       garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+1));
      end if;$now$);
 def:=replace(def,$was$s:=jsonb_set(s,array['bag',k::text],to_jsonb((s->'bag'->>k)::bigint+1));$was$,$now$if not coalesce((quality->(case when east then 'east' else 'field' end)) ? id::text,false) then
      s:=jsonb_set(s,array['bag',k::text],to_jsonb((s->'bag'->>k)::bigint+1));
     end if;$now$);
 def:=replace(def,$was$s:=jsonb_set(s,array['sunrise','bag',k::text],to_jsonb((s->'sunrise'->'bag'->>k)::bigint+3));$was$,$now$if not coalesce((quality->'grove') ? slot,false) then
     s:=jsonb_set(s,array['sunrise','bag',k::text],to_jsonb((s->'sunrise'->'bag'->>k)::bigint+3));
    end if;$now$);

 def:=replace(def,$was$   -- The diary records only confirmed game events.$was$,$now$   -- Transfer the grade only after the original harvest has succeeded.
   -- id is advanced by the drill, so use the validated starting id here.
   if act in ('plant','harvest','sow','pluck','apple','grove') then
    q_zone:=case when act in ('sow','pluck') then 'flower' when act in ('apple','grove') then act
                 when east then 'east' else 'field' end;
    q_slot:=((p_action->>'id')::int)::text;
    if act in ('harvest','pluck','apple','grove') and (quality->q_zone) ? q_slot then
     q_grade:=(quality->q_zone->>q_slot)::int;
     if q_grade is null or q_grade not in (1,2) then raise exception 'Unknown harvest grade';end if;
     q_label:=case q_grade when 1 then 'silver' else 'gold' end;
     q_qty:=case when act in ('apple','grove') then 3 else 1 end;
     q_sku:=(case when act='apple' then 12 when act='pluck' then 9+k
                  when act='grove' or east then 15+k else k end)::text;
     quality:=quality #- array[q_zone,q_slot];
     quality:=jsonb_set(quality,array[q_label],coalesce(quality->q_label,'{}'::jsonb)||
       jsonb_build_object(q_sku,coalesce((quality->q_label->>q_sku)::bigint,0)+q_qty));
    end if;
    -- One exclusive draw for each actual planting, never on read or ripening.
    -- One tree regrowth yields a batch of three equally graded fruits.
    if act in ('plant','sow','apple','grove') then
     for i in 0..(case when act='plant' then count_add-1 else 0 end) loop
      q_slot:=((p_action->>'id')::int+i*6)::text;
      q_roll:=floor(random()*60)::int;
      quality:=quality #- array[q_zone,q_slot];
      if q_roll<3 then
       quality:=jsonb_set(quality,array[q_zone],coalesce(quality->q_zone,'{}'::jsonb)||
          jsonb_build_object(q_slot,case when q_roll=0 then 2 else 1 end));
      end if;
     end loop;
    end if;
   end if;
   if quality is distinct from coalesce(s->'quality','{}'::jsonb) then
    s:=jsonb_set(s,'{quality}',quality);
   end if;
   -- The diary records only confirmed game events.$now$);

 -- Both farm and market sales. The client supplies only the unit counts.
 -- Price applies before the existing pet multiplier and fractional carry.
 -- Food, crafting and quests have no permission to spend rare stock.
 def:=replace(def,$was$    if total=0 then raise exception 'Empty sale'; end if;$was$,$now$    if act='sell' then
     if p_action-array['kind','key','actor','n','silver','gold']::text[]<>'{}'::jsonb then
      raise exception 'Check sale fields';
     end if;
     foreach q_label in array array['silver','gold'] loop
      continue when not (p_action ? q_label);
      q_bag:=p_action->q_label;
      if jsonb_typeof(q_bag) is distinct from 'array' or jsonb_array_length(q_bag)<>26 then
       raise exception 'Check rare inventory';
      end if;
      for i in 0..25 loop
       if jsonb_typeof(q_bag->i) is distinct from 'number' or coalesce(q_bag->>i,'') !~ '^[0-9]{1,15}$' then
        raise exception 'Check rare quantity';
       end if;
       n:=(q_bag->>i)::bigint;
       continue when n=0;
       q_sku:=i::text;
       remaining:=coalesce((quality->q_label->>q_sku)::bigint,0)-n;
       if i in (13,14) or (i>=15 and s->'terraces' is distinct from 'true'::jsonb) or remaining<0 then
        raise exception 'Insufficient rare produce';
       end if;
       quality:=case when remaining=0 then quality #- array[q_label,q_sku]
                     else jsonb_set(quality,array[q_label,q_sku],to_jsonb(remaining)) end;
       total:=total+n*prices[i+1]*case when q_label='gold' then 10 else 5 end;
      end loop;
     end loop;
     if total>9007199254740991 then raise exception 'Review your crop sale';end if;
    end if;
    if total=0 then raise exception 'Empty sale'; end if;$now$);

 -- One lead at a time. A fresh request after a successful homecoming cannot
 -- pay again. A repeated request uses the existing account receipt instead.
 def:=replace(def,$was$   s:=jsonb_set(s,'{winter}',case when$was$,$now$   if s->'rescue'->>'day' is distinct from bond_day::text then
    s:=jsonb_set(s,'{rescue}',jsonb_build_object('day',bond_day::text,'sheep',0,'hen',0));
   end if;
   s:=jsonb_set(s,'{winter}',case when$now$);
 def:=replace(def,$was$   elsif act in ('snowman','shovel') then$was$,$now$   elsif act='rescue' then
    if not coalesce(s->'farmBook' ? 'v6',false) or item is null or item not in ('sheep','hen')
       or coalesce(p_action->>'phase','') not in ('lead','home')
       or p_action is distinct from jsonb_build_object('kind',act,'key',item,'day',bond_day::text,'phase',p_action->>'phase') then
      raise exception 'Check today’s lost animals';
    end if;
    q_rescue:=case when s->'rescue'->>'day'=bond_day::text then s->'rescue'
              else jsonb_build_object('day',bond_day::text,'sheep',0,'hen',0) end;
    if p_action->>'phase'='lead' then
     if q_rescue->item is distinct from '0'::jsonb or q_rescue->>'sheep'='1' or q_rescue->>'hen'='1' then
      raise exception 'Check animal lead';
     end if;
     q_rescue:=jsonb_set(q_rescue,array[item],'1');
    else
     if q_rescue->item is distinct from '1'::jsonb then raise exception 'Check animal return';end if;
     q_rescue:=jsonb_set(q_rescue,array[item],'2');
     paid:=30;
    end if;
    s:=jsonb_set(s,'{rescue}',q_rescue);
   elsif act in ('snowman','shovel') then$now$);
 def:=replace(def,$was$if keeper and paid>0 and act in ('harvest','snowman','shovel')$was$,$now$if keeper and paid>0 and act in ('harvest','snowman','shovel','rescue')$now$);
 execute def;

 -- The keeper fills vacant beds on login. A previous plant keeps its grade
 -- when the keeper makes it ripe. Failed logins never touch these fields.
 def:=pg_get_functiondef(admin_oid);
 def:=replace(def,$was$ secret uuid;$was$,$now$ secret uuid;
 q_zone text; q_plot jsonb; q_slot text; q_roll int; quality jsonb;$now$);
 def:=replace(def,$was$ -- Keep all inventory and previous activity.$was$,$now$ quality:=coalesce(f.data->'quality','{}'::jsonb);
 foreach q_zone in array array['field','east','flower'] loop
  continue when q_zone='east' and (f.data->'terraces' is distinct from 'true'::jsonb or not (f.data ? 'sunrise'));
  q_plot:=coalesce((case q_zone when 'east' then f.data->'sunrise' when 'flower' then f.data->'garden' else f.data end)->'plots','{}'::jsonb);
  for i in 0..(case q_zone when 'flower' then 35 else 269 end) loop
   q_slot:=i::text;
   if not (q_plot ? q_slot) then
    q_roll:=floor(random()*60)::int;
    quality:=quality #- array[q_zone,q_slot];
    if q_roll<3 then
     quality:=jsonb_set(quality,array[q_zone],coalesce(quality->q_zone,'{}'::jsonb)||
       jsonb_build_object(q_slot,case when q_roll=0 then 2 else 1 end));
    end if;
   end if;
  end loop;
 end loop;
 f.data:=jsonb_set(f.data,'{quality}',quality);
 -- Keep all inventory and previous activity.$now$);
 execute def;

 -- Count real pieces in the Farm Book. The rare premium is base value, not
 -- extra produce, a pet bonus, additional XP, or another visit to the market.
 def:=pg_get_functiondef(book_oid);
 def:=replace(def,$was$  basket:=a->'n';total:=0;$was$,$now$  basket:=a->'n';total:=0;
  if a ?| array['silver','gold'] then
   select jsonb_agg(coalesce((a->'n'->>sku)::bigint,0)+coalesce((a->'silver'->>sku)::bigint,0)+
                    coalesce((a->'gold'->>sku)::bigint,0) order by sku)
    into basket from generate_series(0,25) t(sku);
  end if;$now$);
 def:=replace(def,$was$select earned-sum(value::bigint*$was$,$now$select earned-sum((value::bigint+4*coalesce((a->'silver'->>(q::int-1))::bigint,0)
    +9*coalesce((a->'gold'->>(q::int-1))::bigint,0))*$now$);
 def:=replace(def,$was$if (s->'garden'->'bag'->>0)::int>0 and (s->'garden'->'bag'->>1)::int>0 and (s->'garden'->'bag'->>2)::int>0 then$was$,$now$if not exists(select 1 from generate_series(0,2) t(bloom)
      where coalesce((s->'garden'->'bag'->>bloom)::bigint,0)
         +coalesce((s->'quality'->'silver'->>((9+bloom)::text))::bigint,0)
         +coalesce((s->'quality'->'gold'->>((9+bloom)::text))::bigint,0)=0) then$now$);
 execute def;

 if (select array_agg(md5(p.prosrc) order by p.proname) from pg_catalog.pg_proc p
     where p.oid in (farm_oid,admin_oid,book_oid)) is distinct from after_hashes
    or (select jsonb_agg(jsonb_build_array(p.oid,p.proowner,p.proacl,p.proconfig,p.prosecdef) order by p.proname)
        from pg_catalog.pg_proc p where p.oid in (farm_oid,admin_oid,book_oid)) is distinct from flags then
   raise exception 'Golden Harvest upgrade verification failed';
 end if;
end $release_golden$;
