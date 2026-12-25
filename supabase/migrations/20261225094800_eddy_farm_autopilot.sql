-- Farm 12. Existing owners, receipts, balances and play history stay intact.
-- Alter only the reviewed version of the private action function.
do $migration$
declare
 target regprocedure := 'eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 definition text := pg_get_functiondef(target);
begin
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'f99ac084e7991a27ae74a43ea63c6196' then
  raise exception 'Reconcile Honeybridge before applying the automation rules';
 end if;
 definition:=replace(definition,$gate$     if owned=0 and jsonb_array_length(days)<3 then raise exception 'Visit on three farm days';end if;$gate$,
   '     -- The first invitation is available as soon as the price is covered.');
 definition:=replace(definition,' bond_day date;', $vars$
 pilot jsonb; cohort jsonb; rounds int; crop_key text;
 automatic boolean:=coalesce(p_action->'autopilot'='true'::jsonb,false);
 bond_day date;$vars$);
 definition:=replace(definition,$anchor$    k:=id/30;
    if not (s ? 'care')$anchor$,$caps$    k:=id/30;
    -- After receipt/revision checks and within the original save row lock.
    -- An open harvest includes every standing plant of this crop. Its picked
    -- positions cannot be reused by mode 5 until the final plant is collected.
    if automatic or (act='harvest' and s ? 'autopilot') then
     crop_key:=k::text;
     pilot:=s->'autopilot';
     if pilot->>'day' is distinct from bond_day::text then
      pilot:=jsonb_build_object('day',bond_day,'rounds','{}'::jsonb,'open','{}'::jsonb);
     end if;
     rounds:=coalesce((pilot->'rounds'->>crop_key)::int,0);
     cohort:=pilot->'open'->crop_key;
     if automatic then
      if rounds>=3 then raise exception 'Daily autopilot limit'; end if;
      if cohort is not null and (act='plant' or not (cohort ? id::text)) then
       raise exception 'Finish the current harvest first';
      end if;
      if act='harvest' and cohort is null then
       select jsonb_object_agg(j::text,true) into cohort
       from generate_series(30*k,30*k+29) j where (s->'plots') ? j::text;
      end if;
     end if;
     -- A manual pick can finish an already started harvest. It never starts one.
     if act='harvest' and cohort ? id::text then
      cohort:=cohort-id::text;
      if cohort='{}'::jsonb then
       pilot:=jsonb_set(pilot #- array['open',crop_key],array['rounds',crop_key],to_jsonb(rounds+1));
      else
       pilot:=jsonb_set(pilot,array['open',crop_key],cohort);
      end if;
     end if;
     s:=jsonb_set(s,'{autopilot}',pilot);
    end if;
    if not (s ? 'care')$caps$);
 if strpos(definition,'Visit on three farm days')<>0 or strpos(definition,'Daily autopilot limit')=0 or strpos(definition,'pilot jsonb')=0 then
  raise exception 'Honeybridge update does not match expected code';
 end if;
 execute definition;
end $migration$;
