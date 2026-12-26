-- Sunrise Terraces. Only add state to an unlocked save. Preserve receipts, row locks,
-- the school wallet, existing ids, XP rules, pet bonuses and guest daily allowance.
do $terraces$
declare target regprocedure; def text;
begin
 target:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def:=pg_get_functiondef(target);
 if position('-- Sunrise harvest v1' in def)=0 then
  if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'd4fdb1c85bcb09f8fff0e9d131245381' then raise exception 'Check previous honeybridge migration';end if;
  def:=replace(def,$was$array[4,7,10,6,8,9,2,3,5,3,5,7,2,3,6]$was$,$now$array[4,7,10,6,8,9,2,3,5,3,5,7,2,3,6,8,11,13,14,15,16,18,24,32,7,4]$now$);
  def:=replace(def,$was$ pilot jsonb;$was$,$now$ -- Sunrise harvest v1
 east boolean:=coalesce(p_action->'east'='true'::jsonb,false);
 west jsonb; basket jsonb; parts jsonb; ingredient jsonb; recipes jsonb; portion int; multiplier int;
 pilot jsonb;$now$);
  def:=replace(def,$was$ original:=s;$was$,$now$ original:=s;
 if s->'terraces'='true'::jsonb and not (s ? 'sunrise') then
  s:=jsonb_set(s,'{sunrise}',jsonb_build_object('east',true,'seeds','[30,30,30,30,30,30,30,30,30]'::jsonb,
    'bag','[0,0,0,0,0,0,0,0,0,0,0]'::jsonb,'care','{}'::jsonb,'trees','{}'::jsonb,
    'recipes','[]'::jsonb,'plots',(select jsonb_object_agg(cell::text,1) from generate_series(0,269) cell where cell%30>=24)));
 end if;
 if (east or act in ('grove','recipe','forgetRecipe','prepare')) and s->'terraces' is distinct from 'true'::jsonb then
  raise exception 'Unlock Sunrise Terraces first';
 end if;
 if east and act not in ('buy','plant','soil','water','harvest') then raise exception 'Check field';end if;$now$);
  def:=replace(def,$was$s:=jsonb_set(s,'{terraces}','true');$was$,$now$s:=jsonb_set(s,'{terraces}','true');
    if not (s ? 'sunrise') then s:=jsonb_set(s,'{sunrise}',jsonb_build_object('east',true,'seeds','[30,30,30,30,30,30,30,30,30]'::jsonb,
    'bag','[0,0,0,0,0,0,0,0,0,0,0]'::jsonb,'care','{}'::jsonb,'trees','{}'::jsonb,
    'recipes','[]'::jsonb,'plots',(select jsonb_object_agg(cell::text,1) from generate_series(0,269) cell where cell%30>=24)));end if;$now$);
  def:=replace(def,$was$(case when act='buy' then 'honeybridge.seeds.'$was$,$now$(case when east then 'honeybridge.sunrise.' when act='buy' then 'honeybridge.seeds.'$now$);
  def:=replace(def,$was$    if act='buy' then$was$,$now$    if east then
     s:=jsonb_set(s,array['sunrise','seeds',slot],to_jsonb((s->'sunrise'->'seeds'->>(slot::int))::bigint+n));
    elsif act='buy' then$now$);
  def:=replace(def,$was$   elsif act in ('plant','harvest','soil','water') then$was$,$now$   elsif act in ('plant','harvest','soil','water') then
    -- Run the same care clock, seed drill and autopilot against a separate field.
    if east then
     west:=s;s:=(s->'sunrise')||jsonb_build_object('owns',s->'owns');
     minutes:=array[60,180,300,360,480,600,720,1440,2880];
    end if;$now$);
  def:=replace(def,$was$   elsif act='gatherGoods' then$was$,$now$    if east then s:=jsonb_set(west,'{sunrise}',s-'owns');end if;
   elsif act='grove' then
    if jsonb_typeof(p_action->'id') is distinct from 'number' or p_action->>'id' !~ '^([0-9]|10|11)$' then raise exception 'Check fruit tree';end if;
    slot:=p_action->>'id';id:=slot::int;k:=case when id<6 then 9 else 10 end;
    if coalesce((s->'sunrise'->'trees'->>slot)::bigint,0)>tm then raise exception 'Fruit is growing';end if;
    s:=jsonb_set(s,array['sunrise','trees',slot],to_jsonb(tm+case when k=9 then 172800000 else 86400000 end));
    s:=jsonb_set(s,array['sunrise','bag',k::text],to_jsonb((s->'sunrise'->'bag'->>k)::bigint+3));
   elsif act='gatherGoods' then$now$);
  def:=replace(def,$was$   elsif act='sell' then
    if item is null or item not in ('farm','market') or jsonb_typeof(p_action->'n') is distinct from 'array' then raise exception 'Check sale'; end if;
    if jsonb_array_length(p_action->'n') not in (9,13,15) then raise exception 'Unknown item'; end if;
    for i in 0..jsonb_array_length(p_action->'n')-1 loop
     if jsonb_typeof(p_action->'n'->i)<>'number' or coalesce(p_action->'n'->>i,'') !~ '^[0-9]{1,15}$' then raise exception 'Check quantity'; end if;
     n:=(p_action->'n'->>i)::bigint;
     if i>=13 then$was$,$now$   elsif act='forgetRecipe' then
    recipes:=s->'sunrise'->'recipes';
    if jsonb_typeof(p_action->'id') is distinct from 'number' or p_action->>'id' !~ '^[0-9]{1,2}$' or (p_action->>'id')::int>=jsonb_array_length(recipes) then raise exception 'Check recipe';end if;
    s:=jsonb_set(s,'{sunrise,recipes}',recipes-(p_action->>'id')::int);
   elsif act in ('sell','prepare','recipe') then
    if act='sell' then
     if item is null or item not in ('farm','market') then raise exception 'Check market';end if;
     basket:=p_action->'n';
    else
     multiplier:=case item when 'lunch' then 150 when 'juice' then 135 when 'smoothie' then 140 when 'lemonade' then 140 end;
     parts:=p_action->'parts';
     if multiplier is null or jsonb_typeof(parts) is distinct from 'array' or jsonb_array_length(parts) not between 1 and 6
       or (item='lemonade' and not (parts @> '[21]'::jsonb)) then raise exception 'Check recipe';end if;
     if act='prepare' and (jsonb_typeof(p_action->'count') is distinct from 'number' or p_action->>'count' !~ '^[1-9][0-9]?$') then raise exception 'Check portions';end if;
     portion:=case when act='prepare' then (p_action->>'count')::int else 1 end;
     basket:=to_jsonb(array_fill(0,array[26]));
     for ingredient in select value from jsonb_array_elements(parts) loop
      if jsonb_typeof(ingredient)<>'number' or ingredient::text !~ '^([0-8]|12|1[5-9]|2[0-5])$' then raise exception 'Unknown ingredient';end if;
      k:=ingredient::int;
      basket:=jsonb_set(basket,array[k::text],to_jsonb((basket->>k)::int+portion));
     end loop;
    end if;
    if act='recipe' then
     recipes:=s->'sunrise'->'recipes';note:=btrim(p_action->>'name');
     if jsonb_typeof(p_action->'name') is distinct from 'string' or note !~ '[^[:space:]]' or char_length(p_action->>'name')>24
        or note ~ '[[:cntrl:]]' or jsonb_array_length(recipes)>=12 then raise exception 'Check recipe name or space';end if;
     if p_action ? 'layout' and (item<>'lunch' or jsonb_typeof(p_action->'layout')<>'array'
      or jsonb_array_length(p_action->'layout')<>jsonb_array_length(parts)
      or (select count(distinct x) from jsonb_array_elements(p_action->'layout') t(x) where x::text ~ '^[0-5]$')<>jsonb_array_length(parts)) then
       raise exception 'Check compartments';
     end if;
     s:=jsonb_set(s,'{sunrise,recipes}',recipes||jsonb_build_array(jsonb_strip_nulls(jsonb_build_object('key',item,'name',note,'parts',parts,'layout',p_action->'layout'))));
    else
    if jsonb_typeof(basket) is distinct from 'array' then raise exception 'Check sale'; end if;
    if jsonb_array_length(basket) not in (9,13,15) and (jsonb_array_length(basket)<>26 or s->'terraces' is distinct from 'true'::jsonb) then raise exception 'Unknown item'; end if;
    for i in 0..jsonb_array_length(basket)-1 loop
     if jsonb_typeof(basket->i)<>'number' or coalesce(basket->>i,'') !~ '^[0-9]{1,15}$' then raise exception 'Check quantity'; end if;
     n:=(basket->>i)::bigint;
     if i>=15 then
      if n>coalesce((s->'sunrise'->'bag'->>(i-15))::bigint,0) then raise exception 'Insufficient produce';end if;
      s:=jsonb_set(s,array['sunrise','bag',(i-15)::text],to_jsonb((s->'sunrise'->'bag'->>(i-15))::bigint-n));
     elsif i>=13 then$now$);
  def:=replace(def,$was$    if total=0 then raise exception 'Empty sale'; end if;$was$,$now$    if total=0 then raise exception 'Empty sale'; end if;
    if act='prepare' then
     total:=((total/portion*multiplier+99)/100)*portion;
     count_add:=portion;
    end if;$now$);
  def:=replace(def,$was$s:=jsonb_set(s,'{petCredit}',to_jsonb(points%100));$was$,$now$s:=jsonb_set(s,'{petCredit}',to_jsonb(points%100));
    end if;$now$);
  def:=replace(def,$was$then act||k$was$,$now$then act||(k+case when east then 15 else 0 end)
      when act='grove' then case when id<6 then 'mango' else 'orange' end
      when act='prepare' then item$now$);
  execute def;
 end if;
 target:='eddie_farm.record_book(jsonb,jsonb,jsonb,bigint,boolean)'::regprocedure;
 def:=pg_get_functiondef(target);
 if position('-- Sunrise harvest v1' in def)=0 then
  if (select md5(prosrc) from pg_proc where oid=target) is distinct from '82ace70f59ed91655127e66465d2d1f9' then raise exception 'Check previous record_book migration';end if;
  def:=replace(def,$was$array[4,7,10,6,8,9,2,3,5,3,5,7,2,3,6]$was$,$now$array[4,7,10,6,8,9,2,3,5,3,5,7,2,3,6,8,11,13,14,15,16,18,24,32,7,4]$now$);
  def:=replace(def,$was$origin:=case when flower then old_save->'garden' else old_save end;$was$,$now$-- Sunrise harvest v1
  origin:=case when flower then old_save->'garden' when a->'east'='true'::jsonb then old_save->'sunrise' else old_save end;$now$);
  def:=replace(def,$was$n:=(old_save->'seeds'->>k)::bigint-(s->'seeds'->>k)::bigint;$was$,$now$n:=(origin->'seeds'->>k)::bigint-((case when a->'east'='true'::jsonb then s->'sunrise' else s end)->'seeds'->>k)::bigint;$now$);
  def:=replace(def,$was$'sow.crop.'||k$was$,$now$'sow.crop.'||(k+case when a->'east'='true'::jsonb then 15 else 0 end)$now$);
  def:=replace(def,$was$'pick.'||k$was$,$now$'pick.'||(k+case when a->'east'='true'::jsonb then 15 else 0 end)$now$);
  def:=replace(def,$was$step_key:=kind||':'||(id/$was$,$now$step_key:=kind||case when a->'east'='true'::jsonb then ':east:' else ':' end||(id/$now$);
  def:=replace(def,$was$ elsif kind='sell' then$was$,$now$ elsif kind='grove' then
  delta:=delta||jsonb_build_object(case when (a->>'id')::int<6 then 'orchard.mango' else 'orchard.orange' end,3);
 elsif kind='prepare' then
  delta:=delta||jsonb_build_object('kitchen.'||item,(a->>'count')::int);
  maxima:=maxima||jsonb_build_object('earn.sale',earned);
 elsif kind='sell' then$now$);
  def:=replace(def,$was$  delta:=delta||jsonb_build_object('sell.'||item$was$,$now$  if jsonb_array_length(basket)=26 then
   for i in 15..25 loop
    if (basket->>i)::bigint>0 then delta:=delta||jsonb_build_object('terrace.trade.'||i,(basket->>i)::bigint);end if;
    if i<24 then total:=total+(basket->>i)::bigint;end if;
   end loop;
  end if;
  delta:=delta||jsonb_build_object('sell.'||item$now$);
  def:=replace(def,$was$  elsif kind in ('plant','soil','water','harvest','sow','dig','sprinkle','pluck','apple','sell','pat','feed','quest','wish')$was$,$now$  elsif kind='grove' then xp_types:=array['apple'];
  elsif kind='prepare' then xp_types:=array['sell'];
  elsif kind in ('plant','soil','water','harvest','sow','dig','sprinkle','pluck','apple','sell','pat','feed','quest','wish')$now$);
  execute def;
 end if;
end $terraces$;
