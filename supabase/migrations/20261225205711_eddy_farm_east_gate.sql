-- Apply after the dog families migration. The wallet row lock and request
-- receipt are shared with all other farm actions. No client XP is accepted.
do $tree$
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 definition text:=pg_get_functiondef(target);
begin
 if strpos(definition,'-- Sunrise east gate v1')>0 then return; end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from '83026afdb167cfff31e67b5942b311ce' then
  raise exception 'Apply the dog families upgrade and reconcile Honeybridge before Sunrise';
 end if;
 definition:=replace(definition,$old$   elsif act='unlock' then$old$,$new$   -- Sunrise east gate v1
   elsif act='openTerraces' then
    if coalesce((s->>'terraces')::boolean,false) then raise exception 'Already unlocked';end if;
    if coalesce((s->'farmBook'->>'xp')::bigint,0)<12750 then raise exception 'Level 50 required';end if;
    if p_action->'fee' is distinct from '15000'::jsonb or coalesce(gold,0)<15000 and not keeper then
     raise exception 'Check the Amber balance and gate price';
    end if;
    if not keeper then gold:=gold-15000;end if;
    s:=jsonb_set(s,'{terraces}','true');
   elsif act='unlock' then$new$);
 if strpos(definition,'-- Sunrise east gate v1')=0 then raise exception 'Missing purchase handler';end if;
 execute definition;
end $tree$;
