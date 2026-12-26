-- Eddy's Farm 12.7. The wallet, save and receipt remain in one locked transaction.
-- A saved portion stores only its recipe and quantity. Prices always come from the farm.
do $picnic$
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
begin
 if position('-- Farm picnic v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'c828e4cdd4e73a74e98605b24b4b7d0b' then
  raise exception 'Reconcile current farm rewards before installing picnic';
 end if;
 def:=replace(def,$a$ -- Family rewards v1$a$,$b$ -- Farm picnic v1
 chilled jsonb; batch_key text; remaining bigint; field_data jsonb;
 -- Family rewards v1$b$);
 def:=replace(def,$a$'GrassAngel','Applause'$a$,$b$'GrassAngel','TentTime','PizzaBite','Applause'$b$);
 def:=replace(def,$a$'forgetRecipe','prepare'$a$,$b$'forgetRecipe','prepare','fridgeSale'$b$);
 def:=replace(def,$a$if east and act not in ('buy',$a$,$b$if east and act not in ('seedOrder','buy',$b$);
 def:=replace(def,$a$   elsif act in ('buy','flowerBuy') then$a$,$b$   elsif act='seedOrder' then
    basket:=p_action->'n';
    if jsonb_typeof(basket) is distinct from 'array' or jsonb_array_length(basket)<>9 then raise exception 'Check seed order';end if;
    field_data:=case when east then s->'sunrise' else s end;
    for i in 0..8 loop
     if jsonb_typeof(basket->i) is distinct from 'number' or (basket->>i) !~ '^(0|[1-9]|[12][0-9]|30)$' then raise exception 'Check seed count';end if;
     n:=(basket->>i)::int;
     if n=0 then continue;end if;
     select count(*) into q from generate_series(i*30,i*30+29) g(j) where not (field_data->'plots' ? j::text);
     if n+(field_data->'seeds'->>i)::bigint<>q then raise exception 'Review seed shortage';end if;
     total:=total+n;
     field_data:=jsonb_set(field_data,array['seeds',i::text],to_jsonb(q));
    end loop;
    if total<1 or p_action->'fee' is distinct from to_jsonb(total) or wallet<total then raise exception 'Review seed cost';end if;
    if east then s:=jsonb_set(s,'{sunrise}',field_data);else s:=field_data;end if;
    if keeper then null;
    elsif visitor then
     wallet:=wallet-total;
     s:=jsonb_set(s,'{allowance}',to_jsonb(wallet));
    else
     update eddie_farm.wallets set balance=balance-total where student_id=student and balance>=total returning balance into wallet;
     if not found then raise exception 'Insufficient coins';end if;
     insert into eddie_farm.ledger(student_id,kind,system_key,points) values(student,'purchase',case when east then 'honeybridge.sunrise.order' else 'honeybridge.seeds.order' end,-total);
    end if;
   elsif act in ('buy','flowerBuy') then$b$);
 def:=replace(def,$a$act in ('sell','prepare','recipe')$a$,$b$act in ('sell','prepare','recipe','fridgeSale')$b$);
 def:=replace(def,$a$act='prepare' and (jsonb_typeof(p_action->'count')$a$,$b$act in ('prepare','fridgeSale') and (jsonb_typeof(p_action->'count')$b$);
 def:=replace(def,$a$portion:=case when act='prepare'$a$,$b$portion:=case when act in ('prepare','fridgeSale')$b$);
 def:=replace(def,$a$     if i>=15 then
      if n>coalesce((s->'sunrise'$a$,$b$     if act='fridgeSale' then null; -- already consumed at preparation
     elsif i>=15 then
      if n>coalesce((s->'sunrise'$b$);
 def:=replace(def,$a$    if act='prepare' then
     total:=((total/portion*multiplier+99)/100)*portion;
     count_add:=portion;$a$,$b$    if act in ('prepare','fridgeSale') then
     if p_action ? 'store' and (act<>'prepare' or jsonb_typeof(p_action->'store')<>'boolean') then raise exception 'Check destination';end if;
     total:=((total/portion*multiplier+99)/100)*portion;
     count_add:=portion;
     if act='fridgeSale' or p_action->'store'='true'::jsonb then
      chilled:=coalesce(s->'sunrise'->'fridge','{}'::jsonb);
      select item||'.'||string_agg(e::text,'.' order by e::int) into batch_key from jsonb_array_elements(parts) a(e);
      remaining:=coalesce((chilled->batch_key->>'count')::bigint,0);
      if act='fridgeSale' then
       if portion>remaining then raise exception 'Not in fridge';end if;
       remaining:=remaining-portion;
      else
       remaining:=remaining+portion;
       if not(chilled ? batch_key) and (select count(*) from jsonb_object_keys(chilled))>=120 then raise exception 'Fridge full';end if;
       total:=0;
      end if;
      if remaining=0 then chilled:=chilled-batch_key;
      else chilled:=jsonb_set(chilled,array[batch_key],jsonb_build_object('key',item,'parts',parts,'count',remaining));end if;
      s:=jsonb_set(s,'{sunrise,fridge}',chilled);
     end if;$b$);
 if position('already consumed at preparation' in def)=0 or position('Not in fridge' in def)=0 or position('Review seed cost' in def)=0 or position('PizzaBite' in def)=0 then
  raise exception 'Incomplete farm picnic patch';
 end if;
 execute def;
end $picnic$;
