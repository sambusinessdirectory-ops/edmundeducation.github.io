-- Eddy's Farm 12.8. Retain the account lock, role checks, receipts and all earlier saves.
do $acorn$
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
begin
 if position('-- Farm acorn v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'bb96d97576c811df4d9f29003ec26e93' then
  raise exception 'Review the current farm before applying acorn';
 end if;
 def:=replace(def,$a$ -- Farm picnic v1$a$,$b$ -- Farm acorn v1
 flower boolean:=coalesce(p_action->'flower'='true'::jsonb,false);
 sticker text:=p_action->>'sticker';
 -- Farm picnic v1$b$);
 def:=replace(def,$a$if east and act not in ('seedOrder',$a$,$b$if east and act not in ('ripen','seedOrder',$b$);
 def:=replace(def,$a$   if act='renamePet' then$a$,$b$   if p_action ? 'sticker' and (act not in ('recipe','prepare','fridgeSale') or item is distinct from 'lunch'
      or sticker is null or sticker not in ('Eddy','Elsie','Celeste','Noir','Phoebe')) then raise exception 'Check lunch sticker';end if;
   if act='ripen' then
    -- Compare the original deadline under the same lock as the debit. A timer
    -- expiring during confirmation, a new crop or a care action cancels the quote.
    if (p_action ? 'east' and jsonb_typeof(p_action->'east')<>'boolean')
      or (p_action ? 'flower' and jsonb_typeof(p_action->'flower')<>'boolean')
      or (flower and east) or p_action->'fee' is distinct from '10'::jsonb
      or jsonb_typeof(p_action->'id') is distinct from 'number' or coalesce(p_action->>'id','') !~ '^(0|[1-9][0-9]{0,2})$'
      or (gold<10 and not keeper) then raise exception 'Check plot and Amber';end if;
    slot:=p_action->>'id';
    if slot::int>=(case when flower then 36 else 270 end) then raise exception 'Unknown plot';end if;
    field_data:=case when flower then garden when east then s->'sunrise' else s end;
    crop_due:=(field_data->'plots'->>slot)::bigint;
    if crop_due is null or crop_due<=tm or p_action->'due' is distinct from to_jsonb(crop_due) then raise exception 'Review crop timer';end if;
    if not keeper then gold:=gold-10;end if;
    field_data:=jsonb_set(field_data,array['plots',slot],'1'::jsonb);
    if flower then garden:=field_data;
    elsif east then s:=jsonb_set(s,'{sunrise}',field_data);
    else s:=field_data;end if;
   elsif act='renamePet' then$b$);
 def:=replace(def,$a$    s:=jsonb_set(s,'{wishes}',jsonb_build_array$a$,$b$    -- Individual wishes can be deleted. The daily total belongs to the farm.
    if s->'wishDay'->>'day'=bond_day::text then today_amt:=(s->'wishDay'->>'total')::int;end if;
    paid:=least(30,greatest(0,90-today_amt));
    s:=s||jsonb_build_object('wishDay',jsonb_build_object('day',bond_day,'total',today_amt+paid));
    s:=jsonb_set(s,'{wishes}',jsonb_build_array$b$);
 def:=replace(def,$a$'layout',p_action->'layout'$a$,$b$'layout',p_action->'layout','sticker',sticker$b$);
 def:=replace(def,$a$      remaining:=coalesce((chilled$a$,$b$      if sticker is not null then batch_key:=batch_key||'.'||sticker;end if;
      remaining:=coalesce((chilled$b$);
 def:=replace(def,$a$array[batch_key],jsonb_build_object('key',item,'parts',parts,'count',remaining)$a$,$b$array[batch_key],jsonb_strip_nulls(jsonb_build_object('key',item,'parts',parts,'count',remaining,'sticker',sticker))$b$);
 if position('Review crop timer' in def)=0 or position('90-today_amt' in def)=0 or position('Check lunch sticker' in def)=0
    or position('batch_key:=batch_key' in def)=0 or position('''ripen'',''seedOrder''' in def)=0
    or (select count(*) from regexp_matches(def,'''sticker'',sticker','g'))<>2 then raise exception 'Incomplete acorn patch';end if;
 execute def;
end $acorn$;
