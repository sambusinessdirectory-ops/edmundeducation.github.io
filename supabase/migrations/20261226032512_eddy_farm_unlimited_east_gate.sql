-- Only the server-resolved keeper session waives the level requirement.
-- Keep the exact fee check, receipt handling and saved unlock unchanged.
do $admin_gate$
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 definition text:=pg_get_functiondef(target);
 previous constant text:=$old$    if coalesce((s->'farmBook'->>'xp')::bigint,0)<12750 then raise exception 'Level 50 required';end if;$old$;
 revised constant text:=$new$    -- Sunrise east gate v2
    if keeper is not true and coalesce((s->'farmBook'->>'xp')::bigint,0)<12750 then raise exception 'Level 50 required';end if;$new$;
begin
 if strpos(definition,revised)>0 then return; end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from '3e0406549ca2ab97efa709e44f578d80'
   or strpos(definition,previous)=0 then
   raise exception 'Reconcile Honeybridge with the previous east gate migration before changing keeper eligibility';
 end if;
 execute replace(definition,previous,revised);
end $admin_gate$;
