-- Apply after release-apple-catch.sql. All changes run under the existing
-- account lock, revision check, receipt and farm-book settlement.
do $friends$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text;
 marker constant text:='   elsif act=''appleCatch'' then';
 definition text;
 flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,definition,flags
 from pg_catalog.pg_proc where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if position('-- Pet friends v1' in src)>0 then return;end if;
 if md5(src)<>'6674413a14a298692e67b362740bfc08' or
    length(src)-length(replace(src,marker,''))<>length(marker) then
   raise exception 'Expected Apple Catch v2';
 end if;
 definition:=replace(definition,marker,$new$   elsif act in ('petBite','petHide','petFound','petLeave') then
    -- Pet friends v1
    declare
     felines constant text[]:=array['ginger','willow','misty','juno','mallow','chai','pepper'];
     canines constant text[]:=array['sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy'];
     run jsonb:=s->'petSearch';
     crop int; pocket text[]; amount bigint;
    begin
     if item in ('ghostcat','ghostdog') then
      if exists(select 1 from unnest(case when item='ghostcat' then felines else canines end) family(breed)
       where not exists(select 1 from unnest(array[breed,breed||'2',breed||'3']) invitations(member)
        where s->'owns'->member='true'::jsonb)) then raise exception 'Incomplete pet family';end if;
     elsif item is null or not exists(select 1 from unnest(felines||canines) family(breed)
        where item in (breed,breed||'2',breed||'3'))
        or s->'owns'->item is distinct from 'true'::jsonb
        or s->'home'->>item is distinct from 'farm' then raise exception 'Choose a farm pet';
     end if;
     if act='petBite' then
      crop:=(p_action->>'food')::integer;
      if crop is null or p_action is distinct from jsonb_build_object('kind',act,'key',item,'food',crop)
         then raise exception 'Check snack';end if;
      if crop between 0 and 8 then pocket:=array['bag',crop::text];
      elsif crop=12 then pocket:=array['bag','3'];
      elsif crop between 15 and 25 and s->'terraces'='true'::jsonb then pocket:=array['sunrise','bag',(crop-15)::text];
      else raise exception 'Check crop';end if;
      amount:=((case when crop=12 then garden else s end)#>>pocket)::bigint;
      if coalesce(amount,0)<1 then raise exception 'No ordinary harvest left'; end if;
      if crop=12 then garden:=jsonb_set(garden,pocket,to_jsonb(amount-1));
      else s:=jsonb_set(s,pocket,to_jsonb(amount-1));end if;
     elsif act='petHide' then
      if (p_action->'area' is distinct from '1'::jsonb and
          (p_action->'area' is distinct from '2'::jsonb or s->'terraces' is distinct from 'true'::jsonb))
        or p_action is distinct from jsonb_build_object('kind',act,'key',item,'area',p_action->'area')
        then raise exception 'Check search area';end if;
      s:=jsonb_set(s,'{petSearch}',jsonb_build_object('key',item,'area',p_action->'area',
        'opens',tm+1600,'ticket',floor(random()*2147483646)::bigint+1));
     else
      if run->>'key' is distinct from item or run->>'ticket' is null or
         p_action is distinct from jsonb_build_object('kind',act,'key',item,'ticket',run->'ticket')
         then raise exception 'Check this search';end if;
      if act='petFound' then
       if tm<(run->>'opens')::bigint or tm>=(run->>'opens')::bigint+120000 then raise exception 'Outside search time';end if;
       paid:=50;
      end if;
      s:=s-'petSearch';
     end if;
    end;
   elsif act='appleCatch' then$new$);
 definition:=replace(definition,$old$if keeper and paid>0 and act in ('harvest','snowman','shovel','rescue')$old$,
                                 $new$if keeper and paid>0 and act in ('harvest','snowman','shovel','rescue','petFound')$new$);
 execute definition;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Unexpected permissions change';end if;
end
$friends$;
-- Apply after Pet Friends v1. The same account lock and receipt table
-- cover preferences, saved pizza, two separate quests and both daily pools.
do $discovery$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text; body text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Discovery v1')>0 then return;end if;
 if md5(src)<>'cdb69ff9e52c070a8aa1907c1fec95d2' then raise exception 'Expected Pet Friends v1';end if;
 body:=replace(body,' broom jsonb;', $n$ broom jsonb;
 -- Discovery v1
 disc_slot text; disc_stock jsonb; disc_value jsonb; disc_day jsonb;
 disc_index text; disc_pet text; disc_count integer;$n$);
 -- Old clients can finish their current Farm 1 broom. Farm 2 starts fresh.
 body:=replace(body,$o$   if s->'broom'->>'day' is distinct from bond_day::text then$o$,
 $n$   if s->'ribbon'->>'day' is distinct from bond_day::text then
    broom:=case when s->'ribbon'->'held'='true'::jsonb then s->'ribbon'
              else jsonb_build_object('style',floor(random()*40)::int/9,'held',false) end;
    s:=jsonb_set(s,'{ribbon}',broom||jsonb_build_object('day',bond_day,'count',0));
   end if;
   if s->'broom'->>'day' is distinct from bond_day::text then$n$);
 body:=replace(body,$o$   elsif act in ('pickBroom','returnBroom') then
    broom:=s->'broom';$o$,$n$   elsif act in ('pickBroom','returnBroom','pickRibbon','returnRibbon') then
    disc_slot:=case when act in ('pickRibbon','returnRibbon') then 'ribbon' else 'broom' end;
    if p_action->'farm' is distinct from to_jsonb(case when disc_slot='ribbon' then 2 else 1 end) then raise exception 'Check the field';end if;
    broom:=s->disc_slot;$n$);
 body:=replace(body,$o$to_jsonb(act='returnBroom')$o$,$n$to_jsonb(act in ('returnBroom','returnRibbon'))$n$);
 body:=replace(body,$o$if act='pickBroom' then$o$,$n$if act in ('pickBroom','pickRibbon') then$n$);
 body:=replace(body,$o$if act='returnBroom' then$o$,$n$if act in ('returnBroom','returnRibbon') then$n$);
 body:=replace(body,$o$s:=jsonb_set(s,'{broom}',broom);$o$,$n$s:=jsonb_set(s,array[disc_slot],broom);$n$);
 body:=replace(body,$o$   if p_action ? 'sticker' and$o$,$n$   if act in ('pizzaSave','pizzaEat','snowman','shovel','petFound','petBite','returnBroom','returnRibbon','applePack','appleCatch','petHide','rescue') then p_action:=p_action-'actor';end if;
   if p_action ? 'sticker' and$n$);
 body:=replace(body,$o$   elsif act='perform' then$o$,$n$   elsif act='visitOption' then
    disc_stock:=coalesce(s->'visitOptions','{}'::jsonb);
    disc_index:=p_action->>'field';disc_value:=p_action->'value';
    if p_action-array['kind','field','value']::text[]<>'{}' or disc_value is null then raise exception 'Check option';end if;
    if disc_index='joystick' then
     if disc_value='null'::jsonb then disc_stock:=disc_stock-'joystick';
     elsif jsonb_typeof(disc_value)='array' and jsonb_array_length(disc_value)=2 and
         jsonb_typeof(disc_value->0)='number' and jsonb_typeof(disc_value->1)='number'
         and (disc_value->>0)~'^[0-9]{1,2}$' and (disc_value->>1)~'^[0-9]{1,2}$'
         and (disc_value->>0)::int between 5 and 48 and (disc_value->>1)::int between 5 and 95 then
      disc_stock:=jsonb_set(disc_stock,array[disc_index],disc_value);
     else raise exception 'Check thumb position';end if;
    elsif disc_index in ('angel','reveal') and jsonb_typeof(disc_value)='boolean' then
     disc_stock:=jsonb_set(disc_stock,array[disc_index],disc_value);
    else raise exception 'Check preference';end if;
    s:=jsonb_set(s,'{visitOptions}',disc_stock);
   elsif act in ('pizzaSave','pizzaEat') then
    disc_index:=p_action->>'id';
    if s->'terraces' is distinct from 'true'::jsonb or jsonb_typeof(p_action->'id') is distinct from 'number'
       or disc_index!~'^[0-9]$' or p_action-array['kind','id']::text[]<>'{}'
       then raise exception 'Check the slice';end if;
    disc_stock:=coalesce(s->'slices','{}'::jsonb);
    disc_count:=coalesce((disc_stock->>disc_index)::int,0)+case when act='pizzaSave' then 1 else -1 end;
    if disc_count not between 0 and 999999 then raise exception 'Check pizza count';end if;
    s:=jsonb_set(s,'{slices}',case when disc_count=0 then disc_stock-disc_index
      else jsonb_set(disc_stock,array[disc_index],to_jsonb(disc_count)) end);
   elsif act='perform' then
    if left(item,7)='friend.' then
     disc_pet:=p_action->>'member';
     if disc_pet in ('ghostcat','ghostdog') then
      if exists(select 1 from unnest(pets) p(breed) where breed not in ('pip','bramble') and rtrim(breed,'23')=breed
         and (disc_pet='ghostdog')=(breed in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy'))
         and not exists(select 1 from unnest(array[breed,breed||'2',breed||'3']) b(kid) where s->'owns'->kid='true'::jsonb))
         then raise exception 'Check family';end if;
     elsif disc_pet is null or not(disc_pet=any(pets)) or disc_pet in ('pip','bramble')
       or s->'owns'->disc_pet is distinct from 'true'::jsonb then raise exception 'Check pet';end if;
     if substring(item from 8) not in ('swim','stay','pet','patting','groom','friends','paw','belly','fetch','frisbee','foil','highfive','bow','shake','splashy','greeting','bone','lap','table','bench','nap','loaf','yawn','dream','rollover','quilt','backquilt','pond','flowers','crops','treat','snack','park') then raise exception 'Check activity';end if;
    end if;$n$);
 body:=replace(body,$o$if item is null or item not in ('GroundSit'$o$,$n$if item is null or left(item,7)<>'friend.' and item not in ('Sip','Jar','Lean','Snowball','GroundSit'$n$);
 -- Single point for every performance entry including fridge meals.
 body:=replace(body,$o$   -- The diary records only confirmed$o$,$n$   if act in ('perform','fridgeUse','pizzaEat') then
    disc_day:=case when s->'moveDay'->>'day'=bond_day::text then s->'moveDay'
      else jsonb_build_object('day',bond_day,'hero',0,'pet',0) end;
    disc_slot:=case when act='perform' and (left(item,4)='pet.' or left(item,7)='friend.') then 'pet' else 'hero' end;
    disc_count:=(disc_day->>disc_slot)::int;
    paid:=case when disc_slot='pet' then least(3,130-disc_count) else least(2,100-disc_count) end;
    s:=jsonb_set(s,'{moveDay}',jsonb_set(disc_day,array[disc_slot],to_jsonb(disc_count+paid)));
   end if;
   -- The diary records only confirmed$n$);
 body:=replace(body,$o$actor:=p_action->>'actor';$o$,$n$actor:=clean_action->>'actor';$n$);
 body:=replace(body,$o$    task:=case when act in ('plant','soil'$o$,$n$    task:=case
      when act='rescue' and p_action->>'phase'='home' then 'rescue'||item
      when act='snowman' then case when snow_stage=2 then 'snowman' else 'snowHelp' end
      when act in ('returnBroom','returnRibbon','shovel','applePack','appleCatch','petHide','petFound','petBite','fridgeUse','pizzaEat','pizzaSave') then act
      when act='outing' then 'outing'||item
      when act in ('plant','soil'$n$);
 body:=replace(body,$o$     page:=jsonb_set(page,array[task]$o$,$n$     if act='applePack' then
      disc_stock:=s->'appleCatch'->'packed';
      page:=jsonb_set(page,'{caught}',to_jsonb(coalesce((page->>'caught')::int,0)+(disc_stock->>0)::int+(disc_stock->>1)::int+(disc_stock->>2)::int));
     end if;
     page:=jsonb_set(page,array[task]$n$);
 body:=replace(body,$o$'valleyDay',s->'valleyDay','visitor',visitor$o$,$n$'valleyDay',s->'valleyDay','visitor',visitor,'moveDay',s->'moveDay','diary',case when act='outing' then s->'diary' end$n$);
 if strpos(body,'disc_day:=case')=0 or strpos(body,'broom:=s->disc_slot')=0 or strpos(body,'Check thumb position')=0 or strpos(body,'rescue''||item')=0 then raise exception 'Unexpected body';end if;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $discovery$;
-- Apply once after Discovery v1. Extend the same locked, receipted action.
-- Photographs and captions never cross the account boundary.
do $cove$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text; body text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Honeymoon Cove v1')>0 then return;end if;
 if md5(src)<>'dab2b960b4673d305752de061b9bba9d' then raise exception 'Expected Discovery v1';end if;
 body:=replace(body,' -- Discovery v1',$n$ -- Discovery v1
 -- Honeymoon Cove v1
 cove_data jsonb; c_operation text; c_allowed text[]; c_id int; c_x int; c_y int;
 c_due bigint; c_span bigint; c_done int; c_left int; c_draw int; c_qty int;
 c_label text; c_shift boolean; c_entry jsonb; c_items jsonb; c_grades jsonb;
 c_fees int[]:=array[14,11,8,21,28]; c_mins int[]:=array[60,30,15,120,180];$n$);
 body:=replace(body,$o$'crops','treat','snack','park'$o$,$n$'crops','treat','snack','park','comb'$n$);
 body:=replace(body,$o$    points:=total*pct+$o$,$n$    pct:=pct+(select count(*)*2 from jsonb_each(s->'cove'->'coats') b where (b.value->>'count')::int>=20);
    points:=total*pct+$n$);
 body:=replace(body,$o$   elsif act='visitOption' then$o$,$n$   elsif act='cove' then
    c_operation:=p_action->>'op';
    c_allowed:=case
     when c_operation in ('unlock','fleet') then array['fee']
     when c_operation in ('comb','card') then array['key']
     when c_operation='nut' then case when p_action->'stage'='0'::jsonb then array['stage','i'] else array['stage'] end
     when c_operation='tea' then array['blend']
     when c_operation='result' then array['ticket','won']
     when c_operation in ('find','grow','auto','pick') then array['i']
     when c_operation='ripen' then array['i','due','fee']
     when c_operation='sell' then array['total']
     when c_operation='match' then array[]::text[] end;
    if c_allowed is null or not (p_action ?& c_allowed) or p_action-array['kind','op']::text[]-c_allowed<>'{}'::jsonb then
     raise exception 'Check coastal activity';end if;
    if p_action ? 'i' then
     if jsonb_typeof(p_action->'i') is distinct from 'number' or p_action->>'i' !~ '^(-1|[0-5])$' then raise exception 'Check site';end if;
     c_id:=(p_action->>'i')::int;
    end if;
    cove_data:=coalesce(s->'cove','{}'::jsonb);
    if cove_data->>'day' is distinct from bond_day::text then
     cove_data:=cove_data||jsonb_build_object('day',bond_day,'wins',0,'stamps','{}'::jsonb,'planted','{}'::jsonb);
    end if;
    if c_operation='unlock' then
     if cove_data->'open'='true'::jsonb or p_action->'fee' is distinct from '40000'::jsonb or
       (not keeper and (gold<40000 or coalesce((s->'farmBook'->>'xp')::bigint,0)<50500)) then raise exception 'Check west gate';end if;
     if not keeper then gold:=gold-40000;end if;
     cove_data:=jsonb_set(cove_data,'{open}','true');
    elsif c_operation='comb' then
     if item in ('ghostcat','ghostdog') then
      if exists(select 1 from unnest(pets) p(breed) where breed not in ('pip','bramble') and rtrim(breed,'23')=breed
         and (item='ghostdog')=(breed in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy'))
         and not exists(select 1 from unnest(array[breed,breed||'2',breed||'3']) b(kid) where s->'owns'->kid='true'::jsonb))
         then raise exception 'Check family';end if;
     elsif item is null or not (item=any(pets)) or rtrim(item,'23') in ('pip','bramble')
        or s->'owns'->item is distinct from 'true'::jsonb or s->'home'->>item is distinct from 'farm' then
      raise exception 'Choose a farm companion';end if;
     c_items:=coalesce(cove_data->'coats','{}');
     c_entry:=coalesce(c_items->item,'{"count":0}');
     c_done:=case when c_entry->>'day'=bond_day::text then (c_entry->>'today')::int else 0 end;
     if c_done<2 then
      c_entry:=jsonb_build_object('day',bond_day,'today',c_done+1,'count',(c_entry->>'count')::int+1);
      cove_data:=jsonb_set(cove_data,'{coats}',jsonb_set(c_items,array[item],c_entry));
     end if;
    elsif c_operation='card' then
     if item in ('sea','dive','boat','reef') then
      if cove_data->'boats' is distinct from 'true'::jsonb then raise exception 'Unlock fleet';end if;
     elsif item in ('gate','sun','tea','palms','garden','cave','court','pier','cliffs','seaView') then
      if cove_data->'open' is distinct from 'true'::jsonb then raise exception 'Unlock beach';end if;
     elsif item in ('valley','stream','meadow','hay','cart','hill','fern','falls','landing') then
      if s->'valleyUnlocked' is distinct from 'true'::jsonb then raise exception 'Unlock valley';end if;
     elsif item in ('pizzeria','deck','tree','market','park','picnic','fire','river','sunrise','lookout','ribbon','hammock','steps') then
      if s->'terraces' is distinct from 'true'::jsonb then raise exception 'Unlock terraces';end if;
     elsif item is null or item not in ('home','orchard','greenhouse','pond','truck','snow','straw','crops','friends','hall','bridge','load','harvest','pet','gatehouse') then
      raise exception 'Choose a postcard location';end if;
     if not (cove_data->'stamps' ? item) then
      cove_data:=jsonb_set(cove_data,array['stamps',item],'true');paid:=20;
     end if;
    elsif cove_data->'open' is distinct from 'true'::jsonb then raise exception 'Open the west gate';
    elsif c_operation='fleet' then
     if cove_data->'boats'='true'::jsonb or p_action->'fee' is distinct from '10000'::jsonb or (gold<10000 and not keeper) then raise exception 'Check boat purchase';end if;
     if not keeper then gold:=gold-10000;end if;
     cove_data:=jsonb_set(cove_data,'{boats}','true');
    elsif c_operation='tea' then
     c_items:=p_action->'blend';
     if jsonb_typeof(c_items) is distinct from 'array' or jsonb_array_length(c_items)<>3 then raise exception 'Choose blossoms';end if;
     c_done:=0;
     for c_x in 0..2 loop
      if c_items->c_x not in ('0'::jsonb,'1'::jsonb,'2'::jsonb) then raise exception 'Check blossoms';end if;
      c_qty:=(c_items->>c_x)::int;c_done:=c_done+c_qty;
      c_left:=(garden->'bag'->>c_x)::int-c_qty;
      if c_left is null or c_left<0 then raise exception 'Pick more flowers';end if;
      garden:=jsonb_set(garden,array['bag',c_x::text],to_jsonb(c_left));
     end loop;
     if c_done not in (1,2) then raise exception 'Choose one or two flowers';end if;
     cove_data:=jsonb_set(cove_data,'{tea}',c_items);
    elsif c_operation='nut' then
     c_x:=coalesce((cove_data->>'nut')::int,0);
     if p_action->'stage' is distinct from to_jsonb(c_x) then raise exception 'Check coconut';end if;
     if c_x=0 then
      c_items:=coalesce(cove_data->'palms','{}');
      if c_id is null or c_id<0 or coalesce((c_items->>c_id::text)::bigint,0)>tm then raise exception 'Check palm';end if;
      cove_data:=jsonb_set(cove_data,'{palms}',jsonb_set(c_items,array[c_id::text],to_jsonb(tm+600000)));
     end if;
     cove_data:=jsonb_set(cove_data,'{nut}',to_jsonb((c_x+1)%3));paid:=2;
    elsif c_operation='match' then
     cove_data:=jsonb_set(cove_data,'{rally}',jsonb_build_object('id',floor(random()*2147483646)::bigint+1,'at',tm));
    elsif c_operation='result' then
     c_entry:=cove_data->'rally';
     if c_entry is null or p_action->'ticket' is distinct from c_entry->'id' or tm-(c_entry->>'at')::bigint not between 3500 and 3600000
        or jsonb_typeof(p_action->'won') is distinct from 'boolean' then raise exception 'Review this match';end if;
     cove_data:=cove_data-'rally';
     if p_action->'won'='true' then
      paid:=30;cove_data:=jsonb_set(cove_data,'{wins}',to_jsonb((cove_data->>'wins')::int+1));
     end if;
    elsif c_operation='find' then
     c_items:=coalesce(cove_data->'relics','{}');
     c_entry:=coalesce(c_items->c_id::text,'{"count":0}');
     if cove_data->'boats' is distinct from 'true'::jsonb or c_id<0 or (c_entry->>'next')::bigint>tm then raise exception 'Review discovery';end if;
     c_entry:=jsonb_build_object('next',tm+1800000,'count',(c_entry->>'count')::int+1);
     cove_data:=jsonb_set(cove_data,'{relics}',jsonb_set(c_items,array[c_id::text],c_entry));
    else
     cove_data:='{"stock":{},"beds":{}}'::jsonb||cove_data;
     if c_operation='sell' then
      total:=0;
      for c_x in 0..4 loop
       c_entry:=coalesce(cove_data->'stock'->c_x::text,'[0,0,0]');
       total:=total+c_fees[c_x+1]*((c_entry->>0)::bigint+5*(c_entry->>1)::bigint+10*(c_entry->>2)::bigint);
      end loop;
      if total<1 or p_action->'total' is distinct from to_jsonb(total) then raise exception 'Review coastal stock';end if;
      select count(*) into pct from unnest(pets) as each_pet(pet)
       where rtrim(pet,'23') not in ('pip','bramble') and s->'home'->>pet='farm' and (s->'owns'->>pet)::boolean;
      pct:=pct+(select count(*)*2 from jsonb_each(cove_data->'coats') b where (b.value->>'count')::int>=20);
      points:=total*pct+coalesce((s->>'petCredit')::bigint,0);
      if not keeper then gold:=gold+total+points/100;end if;
      s:=jsonb_set(s,'{petCredit}',to_jsonb(points%100));
      cove_data:=jsonb_set(cove_data,'{stock}','{}');
     else
      if c_id is null or c_id>4 or (c_operation='ripen' and c_id<0) then raise exception 'Check garden bed';end if;
      c_shift:=false;
      for c_x in 0..4 loop
       if c_id<>-1 and c_id<>c_x then continue;end if;
       c_label:=c_x::text;
       c_span:=c_mins[c_x+1]*60000;
       c_entry:=cove_data->'beds'->c_label;
       c_due:=(c_entry->>'due')::bigint;c_left:=(c_entry->>'rounds')::int;
       c_done:=case when c_due<=tm then least(c_left,1+((tm-c_due)/c_span)::int) else 0 end;
       if c_operation='pick' and c_done>0 then
        c_grades:=c_entry->'grades';
        c_items:=coalesce(cove_data->'stock'->c_label,'[0,0,0]');
        for c_y in 1..c_done*6 loop
         c_draw:=(c_grades->>0)::int;
         c_items:=jsonb_set(c_items,array[c_draw::text],to_jsonb((c_items->>c_draw)::int+1));
         c_grades:=c_grades-0;
        end loop;
        cove_data:=jsonb_set(cove_data,array['stock',c_label],c_items);
        if c_left=c_done then
         cove_data:=jsonb_set(cove_data,'{beds}',(cove_data->'beds')-c_label);
        else
         cove_data:=jsonb_set(cove_data,array['beds',c_label],jsonb_build_object('index',c_x,'due',c_due+c_span*c_done,
          'rounds',c_left-c_done,'auto',c_entry->'auto','grades',c_grades));
        end if;
        c_shift:=true;
       elsif c_operation='ripen' and c_entry is not null and c_done=0 and p_action->'due'=to_jsonb(c_due) then
        if p_action->'fee' is distinct from '10'::jsonb or (gold<10 and not keeper) then raise exception 'Check ripening cost';end if;
        if not keeper then gold:=gold-10;end if;
        cove_data:=jsonb_set(cove_data,array['beds',c_label,'due'],to_jsonb(tm));c_shift:=true;
       elsif c_operation in ('grow','auto') and c_entry is null then
        c_left:=case when c_operation='grow' then 1 else 3-coalesce((cove_data->'planted'->>c_label)::int,0) end;
        if c_left<=0 then continue;end if;
        if c_operation='auto' then cove_data:=jsonb_set(cove_data,array['planted',c_label],'3');end if;
        c_grades:='[]'::jsonb;
        for c_y in 1..c_left*6 loop
         c_draw:=floor(random()*60)::int;
         c_grades:=c_grades||to_jsonb(case when c_draw=0 then 2 when c_draw<3 then 1 else 0 end);
        end loop;
        cove_data:=jsonb_set(cove_data,array['beds',c_label],jsonb_build_object('index',c_x,'due',tm+c_span,'rounds',c_left,'auto',c_operation='auto','grades',c_grades));
        c_shift:=true;
       end if;
      end loop;
      if not c_shift then raise exception 'Check garden timers';end if;
     end if;
    end if;
    s:=jsonb_set(s,'{cove}',cove_data);
   elsif act='visitOption' then$n$);
 if strpos(body,'-- Honeymoon Cove v1')=0 or strpos(body,'Check coastal activity')=0 or strpos(body,'Choose a farm companion')=0 or strpos(body,'park'',''comb')=0
    or (select count(*) from regexp_matches(body,'pct:=pct\+','g'))<>2 then raise exception 'Unexpected wallet body';end if;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $cove$;
