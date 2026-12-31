-- Eddy's Farm 12.23.0. Apply after the 2026-12-29 Discovery and Cove release.
-- The individual upgrades preserve the existing account function privileges.
-- Refuse an unknown definition. Existing player rows and receipts are untouched.
set local lock_timeout='4s';
do $check$
declare
 h record;
begin
 select md5(prosrc) as signature,proconfig,prosecdef into strict h from pg_catalog.pg_proc
 where oid='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 if h.signature not in ('8c5daaf46407d7f3d46de8bda63fe601','636f970de13cdf360e299d994dc07d1e')
    or not h.prosecdef or h.proconfig is distinct from array['search_path=""'] then
  raise exception 'Farm update requires the verified Cove baseline';
 end if;
end $check$;

-- cove-refinement
-- Apply after Honeymoon Cove v1. No changes to stored saves, privileges or receipts.
do $upgrade$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text; body text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Soundings v2')>0 then return;end if;
 if strpos(src,'-- Honeymoon Cove v1')=0 then raise exception 'Expected Honeymoon Cove v1';end if;
 body:=replace(body,' -- Honeymoon Cove v1',$n$ -- Honeymoon Cove v1
 -- Soundings v2
 c_cells jsonb; c_cell jsonb; c_slot int; c_pass int; c_new boolean; c_slot_qty int;
 c_next bigint; c_each bigint; c_daily int;
 c_rewards int[]:=array[0,0,0,0,0,0,6,8,12,15,20,50];$n$);
 body:=replace(body,$o$when c_operation in ('find','grow','auto','pick')$o$,$n$when c_operation in ('sow','pluck') then array['i','spot']
     when c_operation in ('visit','find','grow','auto','pick')$n$);
 body:=replace(body,$o$p_action->>'i' !~ '^(-1|[0-5])$'$o$,$n$p_action->>'i' !~ '^(-1|[0-9]|1[01])$'$n$);
 body:=replace(body,$o$if cove_data->'open'='true'::jsonb or p_action->'fee'$o$,$n$if s->'terraces' is distinct from 'true'::jsonb or cove_data->'open'='true'::jsonb or p_action->'fee'$n$);
 body:=replace(body,$o$if c_id is null or c_id<0 or coalesce((c_items->>c_id::text)$o$,$n$if c_id is null or c_id<0 or c_id>5 or coalesce((c_items->>c_id::text)$n$);
 body:=replace(body,$o$    elsif c_operation='find' then$o$,$n$    elsif c_operation='visit' then
     c_items:=coalesce(cove_data->'stations','{}');
     if c_id is null or c_id not between 0 and 7 or cove_data->'boats' is distinct from 'true'::jsonb or
        c_items ? c_id::text then raise exception 'Check dive chart';end if;
     cove_data:=jsonb_set(cove_data,'{stations}',jsonb_set(c_items,array[c_id::text],'true'));
    elsif c_operation='find' then
     if c_id is null or c_id not between 0 and 11 or
        (c_id>=6 and cove_data->'stations'->((c_id-4)::text) is distinct from 'true'::jsonb)
     then raise exception 'Visit this reef first';end if;
     paid:=c_rewards[c_id+1];$n$);
 body:=replace(body,$o$      c_shift:=false;
      for c_x in 0..4 loop$o$,$n$      c_shift:=false;
      if c_operation in ('sow','pluck') and
       (c_id<0 or jsonb_typeof(p_action->'spot') is distinct from 'number' or p_action->>'spot' !~ '^[0-5]$')
       then raise exception 'Check planting position';end if;
      for c_x in 0..4 loop$n$);
 body:=replace(body,$o$       if c_operation='pick' and c_done>0 then$o$,$n$       if c_operation in ('sow','pluck') or c_entry ? 'cells' then
        c_new:=false;
        c_cells:=coalesce(c_entry->'cells','[null,null,null,null,null,null]');
        if c_entry is not null and not (c_entry ? 'cells') then
         -- Split a full row by round, keeping the grade at each saved position.
         for c_slot in 0..5 loop
          c_grades:='[]';
          for c_pass in 0..c_left-1 loop
           c_grades:=c_grades||(c_entry->'grades'->(c_slot+6*c_pass));
          end loop;
          c_cells:=jsonb_set(c_cells,array[c_slot::text],jsonb_set(c_entry,'{grades}',c_grades));
         end loop;
        end if;
        if c_operation='ripen' then
         if p_action->'fee' is distinct from '10'::jsonb or p_action->'due' is distinct from to_jsonb(c_due) or c_due<=tm
          or c_x<>c_id or (gold<10 and not keeper) then raise exception 'Check ripening cost';end if;
         if not keeper then gold:=gold-10;end if;
        end if;
        c_daily:=case when c_operation='auto' then 3-coalesce((cove_data->'planted'->>c_label)::int,0) else 1 end;
        for c_slot in 0..5 loop
         if c_operation in ('sow','pluck') and c_slot<>(p_action->>'spot')::int then continue;end if;
         c_cell:=c_cells->c_slot;
         c_each:=(c_cell->>'due')::bigint;
         c_slot_qty:=(c_cell->>'rounds')::int;
         c_done:=case when c_each<=tm then least(c_slot_qty,1+((tm-c_each)/c_span)::int) else 0 end;
         if c_operation in ('grow','auto','sow') and c_cell='null'::jsonb and c_daily>0 then
          if c_operation='auto' then cove_data:=jsonb_set(cove_data,array['planted',c_label],'3');end if;
          c_grades:='[]';
          for c_pass in 1..c_daily loop
           c_draw:=floor(random()*60)::int;
           c_grades:=c_grades||to_jsonb(case when c_draw=0 then 2 when c_draw<3 then 1 else 0 end);
          end loop;
          c_cell:=jsonb_build_object('index',c_x,'due',tm+c_span,'rounds',c_daily,'auto',c_operation='auto','grades',c_grades);
         elsif c_operation in ('pick','pluck') and c_done>0 then
          c_grades:=c_cell->'grades';c_items:=coalesce(cove_data->'stock'->c_label,'[0,0,0]');
          for c_pass in 1..c_done loop
           c_draw:=(c_grades->>0)::int;
           c_items:=jsonb_set(c_items,array[c_draw::text],to_jsonb((c_items->>c_draw)::int+1));
           c_grades:=c_grades-0;
          end loop;
          cove_data:=jsonb_set(cove_data,array['stock',c_label],c_items);
          c_cell:=case when c_done=c_slot_qty then 'null'::jsonb else
           jsonb_build_object('index',c_x,'due',c_each+c_span*c_done,'rounds',c_slot_qty-c_done,'auto',c_cell->'auto','grades',c_grades) end;
         elsif c_operation='ripen' and c_each is not null then
          c_cell:=jsonb_set(c_cell,'{due}',to_jsonb(tm));
         else continue;end if;
         c_cells:=jsonb_set(c_cells,array[c_slot::text],c_cell);
         c_shift:=true;c_new:=true;
        end loop;
        if c_new then
         select min((v->>'due')::bigint) into c_next from jsonb_array_elements(c_cells) as t(v);
         if c_next is null then cove_data:=jsonb_set(cove_data,'{beds}',(cove_data->'beds')-c_label);
         else cove_data:=jsonb_set(cove_data,array['beds',c_label],jsonb_build_object('index',c_x,'due',c_next,'cells',c_cells));end if;
        end if;
       elsif c_operation='pick' and c_done>0 then$n$);
 if strpos(body,'-- Soundings v2')=0 or strpos(body,'Check dive chart')=0 or strpos(body,'Check planting position')=0 or
   strpos(body,'c_daily:=case')=0 or strpos(body,'c_id>5 or coalesce')=0 or strpos(body,'or cove_data->''open''=')=0 or
   strpos(body,'[0-9]|1[01]')=0 or strpos(body,'array[''i'',''spot'']')=0 then raise exception 'Unexpected prior coastal wallet';end if;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $upgrade$;

-- hollow
-- Sunbeam Hollow. Apply locally on top of Soundings v2. No sweep of old saves.
-- Only a server-provisioned supply bag can open the summit in a signed account.
do $upgrade$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Sunbeam Hollow v1')>0 then return;end if;
 if strpos(src,'-- Soundings v2')=0 then raise exception 'Expected Soundings v2';end if;
 body:=replace(body,' -- Soundings v2',$n$ -- Soundings v2
 -- Sunbeam Hollow v1
 h_house jsonb; h_goods jsonb; h_display jsonb; h_supply jsonb; h_needed jsonb; h_slot jsonb;
 h_verb text; h_key text; h_work text; h_seam text; h_id int; h_i text; h_part text; h_count int; h_qty int; h_due int;
 h_code text[]:=array['loaf','sponge','gala','scarf','cap','pullover','bar','diamond','cordial','dew','tonic','glowScarf','glowCap','glowTop'];
 h_value int[]:=array[200,250,300,120,220,360,90,180,350,520,720,470,740,1040];
 h_bills jsonb:='[{"wheat":2,"egg":1,"pumpkin":1},{"wheat":3,"egg":2,"strawberry":4},{"wheat":4,"egg":3,"apple":5,"strawberry":2},{"wool":2},{"wool":3},{"wool":4},{"flake":3},{},{"lantern-berry":1,"glowcap":1},{"moon-plum":1,"mooncap":1},{"star-pear":1,"mooncap":1},{"scarf":1,"glowcap":2,"golden-crystal":1},{"cap":1,"glowcap":2,"golden-crystal":1},{"pullover":1,"glowcap":2,"golden-crystal":1}]';$n$);
 body:=replace(body,$o$when c_operation in ('comb','card') then array['key']$o$,$n$when c_operation='hollow' and p_action->>'key'='unlock.peak' then array['key','fee']
     when c_operation in ('comb','card','hollow') then array['key']$n$);
 body:=replace(body,$o$elsif item in ('gate','sun','tea','palms'$o$,$n$elsif item='cloudGardens' then
      if cove_data->'open' is distinct from 'true'::jsonb or cove_data->'hollow'->'summit' is distinct from 'true'::jsonb then raise exception 'Open summit first';end if;
     elsif item in ('caveHearts','caveLibrary','caveKitchen','caveKnits','caveFalls','caveMine','caveFeast','gate','sun','tea','palms'$n$);
 body:=replace(body,$o$    elsif c_operation='fleet' then$o$,$n$    elsif c_operation='hollow' then
     if jsonb_typeof(p_action->'key') is distinct from 'string' or item is null or item !~ '^[a-z]+[.][A-Za-z0-9]+$'
      then raise exception 'Check workshop';end if;
     h_verb:=split_part(item,'.',1);h_key:=split_part(item,'.',2);
     h_house:=coalesce(cove_data->'hollow','{}');
     h_supply:=cove_data->'meadowSupplies';
     h_goods:=coalesce(h_house->'bag','{}');h_display:=coalesce(h_house->'display','{}');
     if item='unlock.peak' then
      if jsonb_typeof(h_supply->'garden') is distinct from 'object' or jsonb_typeof(h_supply->'bag') is distinct from 'object'
       or h_house->'summit'='true'::jsonb or p_action->'fee' is distinct from '70000'::jsonb
       or (not keeper and (gold<70000 or coalesce((s->'farmBook'->>'xp')::bigint,0)<113250)) then raise exception 'Check summit';end if;
      if not keeper then gold:=gold-70000;end if;
      h_house:=h_house||'{"summit":true}'::jsonb;
     elsif h_verb='chip' then
      if h_key not in ('0','1','2') then raise exception 'Choose a rock';end if;
      if h_house->>'day' is distinct from bond_day::text then h_house:=h_house||jsonb_build_object('day',bond_day,'seams','{}'::jsonb);end if;
      if h_house->'seams' ? h_key then raise exception 'Already mined';end if;
      h_seam:=case when random()<.16 then 'diamond' else 'flake' end;
      h_house:=jsonb_set(h_house,array['seams',h_key],to_jsonb(h_seam));
      h_goods:=jsonb_set(h_goods,'{flake}',to_jsonb(coalesce((h_goods->>'flake')::int,0)+1));
      if h_seam='diamond' then h_goods:=jsonb_set(h_goods,'{diamond}',to_jsonb(coalesce((h_goods->>'diamond')::int,0)+1));end if;
     else
      h_id:=array_position(h_code,h_key);
      if h_id is null or h_id>=9 and h_house->'summit' is distinct from 'true'::jsonb then raise exception 'Check item';end if;
      h_work:=case when h_id<=3 then 'oven' when h_id<=6 or h_id>=12 then 'loom' when h_id<=8 then 'mine' else 'mill' end;
      h_count:=coalesce((h_goods->>h_key)::int,0);
      if h_verb='make' then
       if h_id=8 or h_id<=3 and h_house ? 'oven' then raise exception 'Check recipe';end if;
       h_needed:=h_bills->(h_id-1);
       for h_part,h_qty in select key,value::int from jsonb_each_text(h_needed) loop
        if h_part in ('pumpkin','wheat','strawberry') then
         h_i:=case h_part when 'pumpkin' then '2' when 'wheat' then '7' else '8' end;
         h_slot:=s->'bag'->h_i::int;
         if coalesce(h_slot::int,0)<h_qty then raise exception 'Check produce';end if;
         s:=jsonb_set(s,array['bag',h_i],to_jsonb(h_slot::int-h_qty));
        elsif h_part in ('apple','wool','egg') then
         h_i:=case h_part when 'egg' then '0' else '1' end;
         h_slot:=case h_part when 'apple' then garden->'bag'->3 else garden->'ranch'->'bag'->h_i::int end;
         if coalesce(h_slot::int,0)<h_qty then raise exception 'Check garden';end if;
         garden:=jsonb_set(garden,case h_part when 'apple' then array['bag','3'] else array['ranch','bag',h_i] end,to_jsonb(h_slot::int-h_qty));
        elsif h_part in ('flake','scarf','cap','pullover') then
         if coalesce((h_goods->>h_part)::int,0)<h_qty+(case when h_display->>'loom'=h_part then 1 else 0 end) then raise exception 'Check cupboard';end if;
         h_goods:=jsonb_set(h_goods,array[h_part],to_jsonb((h_goods->>h_part)::int-h_qty));
        else
         h_i:=case when h_part in ('lantern-berry','moon-plum','star-pear') then 'garden' else 'bag' end;
         h_slot:=h_supply->h_i->h_part;
         if coalesce(h_slot::int,0)<h_qty then raise exception 'Check supplies';end if;
         h_supply:=jsonb_set(h_supply,array[h_i,h_part],to_jsonb(h_slot::int-h_qty));
        end if;
       end loop;
       if h_id<=3 then
        h_due:=(array[20,35,50])[h_id];
        h_house:=jsonb_set(h_house,'{oven}',jsonb_build_object('key',h_key,'due',tm+h_due*60000));
       else h_goods:=jsonb_set(h_goods,array[h_key],to_jsonb(h_count+1));end if;
      elsif h_verb='take' then
       if h_id>3 or h_house->'oven'->>'key' is distinct from h_key or coalesce((h_house->'oven'->>'due')::bigint,tm+1)>tm
         then raise exception 'Check oven';end if;
       h_house:=h_house-'oven';h_goods:=jsonb_set(h_goods,array[h_key],to_jsonb(h_count+1));
      elsif h_verb='put' and h_count>0 then
       if h_display->>h_work=h_key then h_display:=h_display-h_work;
       else h_display:=jsonb_set(h_display,array[h_work],to_jsonb(h_key));end if;
      elsif h_verb='sell' and h_count>(case when h_display->>h_work=h_key then 1 else 0 end) then
       paid:=h_value[h_id];h_goods:=jsonb_set(h_goods,array[h_key],to_jsonb(h_count-1));
      else raise exception 'Check cupboard';end if;
     end if;
     if h_supply is not null then cove_data:=jsonb_set(cove_data,'{meadowSupplies}',h_supply);end if;
     cove_data:=jsonb_set(cove_data,'{hollow}',h_house||jsonb_build_object('bag',h_goods,'display',h_display));
    elsif c_operation='fleet' then$n$);
 if strpos(body,'-- Sunbeam Hollow v1')=0 or strpos(body,'Already mined')=0 or strpos(body,'Open summit first')=0 or strpos(body,'unlock.peak')=0 then raise exception 'Unexpected wallet version';end if;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $upgrade$;

-- pier
-- Beyond the Pier, after Sunbeam Hollow. Adds fields lazily to the existing farm.
do $pier$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Beyond the Pier v1')>0 then return;end if;
 if strpos(src,'-- Sunbeam Hollow v1')=0 then raise exception 'Expected Sunbeam Hollow';end if;
 body:=replace(body,' -- Sunbeam Hollow v1',$n$ -- Sunbeam Hollow v1
 -- Beyond the Pier v1
 bp jsonb; bd jsonb; bt jsonb; bpics jsonb; bslot jsonb; bl jsonb; bpath text[];
 bkey text; bterm text; bn int; bi int; bj int; br int; bnpc int; brate int; bms int; bx bigint; btime bigint;
 bcolors int[];$n$);
 body:=replace(body,$o$when c_operation='hollow' and$o$,$n$when c_operation='pier' then array['key','data']
     when c_operation='hollow' and$n$);
 body:=replace(body,$o$    elsif c_operation='fleet' then$o$,$n$    elsif c_operation='pier' then
     bp:=coalesce(cove_data->'bay','{}');
     bd:=p_action->'data';bkey:=p_action->>'key';
     if jsonb_typeof(bd) is distinct from 'object' or jsonb_typeof(p_action->'key') is distinct from 'string' then raise exception 'Check beach action';end if;
     if bp->>'day' is distinct from bond_day::text then bp:=bp||jsonb_build_object('day',bond_day,'flights',0,'yoga','[0,0,0,0,0]'::jsonb);end if;
     if bkey in ('kite','bottle') and (jsonb_typeof(bd->'name') is distinct from 'string' or char_length(bd->>'name')>28 or bd->>'name' ~ '[[:cntrl:]]') then raise exception 'Check name';end if;
     if bkey='kite' then
      if not (bd ?& array['frame','name','pattern','color','trim']) or bd-array['frame','name','pattern','color','trim']<>'{}'::jsonb or
       (bd->'frame')::text !~ '^[0-4]$' or (bd->'pattern')::text !~ '^(1?[0-9])$' or
       (bd->'color')::text !~ '^([0-9]|1[01])$' or (bd->'trim')::text !~ '^([0-9]|1[01])$' then raise exception 'Check kite';end if;
      bp:=jsonb_set(bp,'{kites}',coalesce(bp->'kites','{}')||jsonb_build_object(bd->>'frame',bd));
     elsif bkey in ('race','launch','stretch','search','dig') then
      if not (bd ? 'n') or bd-'n'<>'{}'::jsonb or (bd->'n')::text !~ '^[0-5]$' then raise exception 'Choose activity';end if;
      bn:=(bd->>'n')::int;
      if (bkey='race' and (cove_data->'boats' is distinct from 'true'::jsonb or bn=0)) or (bkey='stretch' and bn>4) or (bkey not in ('stretch','race') and bn<>0) then raise exception 'Check activity';end if;
      bp:=jsonb_set(bp,'{run}',jsonb_build_object('id',floor(random()*900000000)::int+1,'at',tm,'k',bkey,'n',bn));
     elsif bkey='finish' then
      bt:=bp->'run';btime:=tm-(bt->>'at')::bigint;bn:=(bt->>'n')::int;
      if bt is null or bd->'ticket' is distinct from bt->'id' or btime not between 0 and 7200000 then raise exception 'Invalid activity ticket';end if;
      if bt->>'k'='race' then
       if cove_data->'boats' is distinct from 'true'::jsonb or bd-array['ticket','splits']<>'{}'::jsonb or jsonb_typeof(bd->'splits') is distinct from 'array' or jsonb_array_length(bd->'splits')<>bn*8 then raise exception 'Check race laps';end if;
       bms:=0;
       for bl in select value from jsonb_array_elements(bd->'splits') loop
        if bl::text !~ '^[0-9]{1,7}$' or bl::int not between bms+3300 and btime then raise exception 'Check ring times';end if;
        bms:=bl::int;
       end loop;
       if bms not between bn*43000 and btime-1800 then raise exception 'Check race time';end if;
       br:=1;
       for bi in 1..4 loop
        bx:=(((bt->>'id')::bigint+7919*bi)%1000003*48271+3)%1000003;
        brate:=7900+bx%1201;bnpc:=0;
        for bj in 1..bn*8 loop
         bx:=(bx*48271+3)%1000003;bnpc:=bnpc+brate+bx%2301-1150;
        end loop;
        if bnpc<bms then br:=br+1;end if;
       end loop;
       bp:=jsonb_set(bp,'{result}',jsonb_build_object('rank',br,'time',bms,'laps',bn));
       paid:=(array[1000,500,300,100,50])[br]*bn;
      elsif bt->>'k'='launch' then
       if bd-array['ticket','tier']<>'{}'::jsonb or not (bd ? 'tier') or (bd->'tier')::text !~ '^([0-9]|10)$' or btime<2900*(bd->>'tier')::int then raise exception 'Check height';end if;
       bn:=(bd->>'tier')::int;
       if (bp->>'flights')::int<5 and bn>0 then
        paid:=bn*10;bp:=jsonb_set(bp,'{flights}',to_jsonb((bp->>'flights')::int+1));
       end if;
       bp:=jsonb_set(bp,'{best}',to_jsonb(greatest(bn,coalesce((bp->>'best')::int,0))));
      elsif bd-'ticket'<>'{}'::jsonb then raise exception 'Check ticket fields';
      elsif bt->>'k'='stretch' and btime>=9700 then
       bi:=(bp->'yoga'->>bn)::int;
       if bi<2 then bp:=jsonb_set(bp,array['yoga',bn::text],to_jsonb(bi+1));paid:=20;end if;
      elsif bt->>'k'='dig' and btime>=2900 then bp:=jsonb_set(bp,'{sand}',to_jsonb(coalesce((bp->>'sand')::int,0)+1));
      elsif bt->>'k'='search' and btime>=2300 then
       bterm:=(array['shell','glass','pebble'])[1+((bt->>'id')::int%3)];
       bp:=jsonb_set(bp,array[bterm],to_jsonb(coalesce((bp->>bterm)::int,0)+1))||jsonb_build_object('last',bterm);
      else raise exception 'Finish the activity first';end if;
      bp:=bp-'run';
     elsif bkey='bottle' then
      if not (bd ?& array['name','shape','layers','stamp','shell','glow','shine']) or bd-array['name','shape','layers','stamp','shell','glow','shine']<>'{}'::jsonb or
       (bd->'shape')::text !~ '^[0-4]$' or (bd->'stamp')::text !~ '^[0-5]$' or (bd->'glow')::text !~ '^[01]$' or (bd->'shell')::text !~ '^[01]$' or (bd->'shine')::text !~ '^[01]$' or
       jsonb_typeof(bd->'layers') is distinct from 'array' or jsonb_array_length(bd->'layers') not between 1 and 12 or coalesce((bp->>'sand')::int,0)<=0 then raise exception 'Check sand and jar';end if;
      bcolors:='{}';
      for bl in select value from jsonb_array_elements(bd->'layers') loop
       if bl::text !~ '^\[[0-8], [0-8], [0-8], [0-8]\]$' then raise exception 'Check layers';end if;
       bi:=(bl->>0)::int;
       if bi=0 or bi=any(bcolors) then continue;end if;
       bcolors:=array_append(bcolors,bi);
       bterm:=(array['2','8','1','4','3','4','2','4'])[bi];
       if bi>=7 then
        bpath:=array['stock',bterm,'0'];
        bj:=coalesce((cove_data#>>bpath)::int,0);
        if bj<=0 then raise exception 'Pick a coastal crop';end if;
        cove_data:=jsonb_set(cove_data,bpath,to_jsonb(bj-1));
       else
        bpath:=case when bi in (3,4) then array['sunrise','bag',bterm] else array['bag',bterm] end;
        bj:=coalesce((s#>>bpath)::int,0);
        if bj<=0 then raise exception 'Pick a farm crop';end if;
        s:=jsonb_set(s,bpath,to_jsonb(bj-1));
       end if;
      end loop;
      foreach bterm in array array['sand','shell','glass','pebble'] loop
       if bterm='shell' and bd->>'shell'='0' or bterm='glass' and bd->>'shine'='0' then continue;end if;
       if bterm='pebble' then
        if bd->>'glow'='0' then continue;end if;
        bj:=coalesce((cove_data#>>'{meadowSupplies,bag,glowcap}')::int,0);
        if bj>0 then
         cove_data:=jsonb_set(cove_data,'{meadowSupplies,bag,glowcap}',to_jsonb(bj-1));
         if bj=1 then
          for h_slot in select to_jsonb(key) from jsonb_each_text(cove_data#>'{meadowSupplies,display}') where value='glowcap' loop
           cove_data:=cove_data#-array['meadowSupplies','display',h_slot#>>'{}'];
          end loop;
         end if;
         continue;
        end if;
       end if;
       bj:=coalesce((bp->>bterm)::int,0);
       if bj<=0 then raise exception 'Check shore supplies';end if;
       bp:=jsonb_set(bp,array[bterm],to_jsonb(bj-1));
      end loop;
      bp:=jsonb_set(bp,'{art}',coalesce(bp->'art','[]')||jsonb_build_array(bd||jsonb_build_object('day',bond_day)));
     elsif bkey='sellArt' then
      if bd-'id'<>'{}'::jsonb or not (bd ? 'id') or (bd->'id')::text !~ '^[0-9]{1,8}$' then raise exception 'Check bottle';end if;
      bslot:=bp->'art'->(bd->>'id')::int;
      if bslot is null or bslot ? 'sold' then raise exception 'This bottle has already been sold';end if;
      paid:=30+5*(select count(distinct value->>0) from jsonb_array_elements(bslot->'layers'))+12*(bslot->>'shine')::int+8*(bslot->>'shell')::int+28*(bslot->>'glow')::int;
      bp:=jsonb_set(bp,array['art',bd->>'id','sold'],'true');
     else raise exception 'Check beach activity';end if;
     cove_data:=jsonb_set(cove_data,'{bay}',bp);
    elsif c_operation='fleet' then$n$);
 if strpos(body,'-- Beyond the Pier v1')=0 or strpos(body,'Check ring times')=0 or strpos(body,'Check bottle')=0 or strpos(body,'array[''key'',''data'']')=0 then raise exception 'Unexpected wallet version';end if;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $pier$;

-- tideway
-- Tideway, after Beyond the Pier. Old partial and full beds keep their own round times.
do $tide$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Tideway v1')>0 then return;end if;
 if strpos(src,'-- Beyond the Pier v1')=0 then raise exception 'Expected Beyond the Pier';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Beyond the Pier v1$o$,$n$ -- Beyond the Pier v1
 -- Tideway v1
 c_width int;$n$],
  [$o$'mansionSign',s->'mansionSign'$o$,$n$'mansionSign',s->'mansionSign','cove',jsonb_build_object('cycle',s#>'{cove,cycle}','riding',s#>'{cove,riding}')$n$],
  [$o$when c_operation in ('unlock','fleet')$o$,$n$when c_operation in ('unlock','fleet','wheel')$n$],
  [$o$when c_operation in ('comb','card','hollow')$o$,$n$when c_operation in ('comb','card','hollow','ride')$n$],
  [$o$    if c_operation='unlock' then$o$,$n$    if c_operation='wheel' then
     if cove_data->'cycle'='true'::jsonb or p_action->'fee' is distinct from '2000'::jsonb or (not keeper and gold<2000) then raise exception 'Check bicycle purchase';end if;
     if not keeper then gold:=gold-2000;end if;
     cove_data:=cove_data||'{"cycle":true,"riding":true}'::jsonb;
    elsif c_operation='ride' then
     if cove_data->'cycle' is distinct from 'true'::jsonb or item is null or item not in ('on','off') then raise exception 'Choose bicycle mode';end if;
     cove_data:=jsonb_set(cove_data,'{riding}',to_jsonb(item='on'));
    elsif c_operation='unlock' then$n$],
  [$o$elsif item='cloudGardens' then$o$,$n$elsif item in ('caveHearts','caveLibrary','caveKitchen','caveKnits','caveFalls','caveMine','caveFeast','cloudGardens') then$n$],
  [$o$elsif item in ('caveHearts','caveLibrary','caveKitchen','caveKnits','caveFalls','caveMine','caveFeast','gate'$o$,$n$elsif item in ('gate'$n$],
  [$o$      if jsonb_typeof(h_supply->'garden') is distinct from 'object' or jsonb_typeof(h_supply->'bag') is distinct from 'object'
       or h_house->'summit'='true'::jsonb or p_action->'fee' is distinct from '70000'::jsonb
       or (not keeper and (gold<70000 or coalesce((s->'farmBook'->>'xp')::bigint,0)<113250)) then raise exception 'Check summit';end if;$o$,$n$      if h_house->'summit'='true'::jsonb or p_action->'fee' is distinct from '70000'::jsonb
       or (not keeper and gold<70000) then raise exception 'Check cave purchase';end if;
      h_supply:=coalesce(h_supply,'{"garden":{},"bag":{}}'::jsonb);$n$],
  [$o$     elsif h_verb='chip' then$o$,$n$     elsif h_house->'summit' is distinct from 'true'::jsonb then raise exception 'Open the cave first';
     elsif h_verb='chip' then$n$],
  [$o$btime>=9700$o$,$n$btime>=4900$n$],
  [$o$p_action->>'spot' !~ '^[0-5]$'$o$,$n$p_action->>'spot' !~ '^([0-9]|[12][0-9])$'$n$],
  [$o$if c_operation in ('sow','pluck') or c_entry ? 'cells' then$o$,$n$c_width:=jsonb_array_length(c_entry->'grades')/nullif(c_left,0);
       if c_operation in ('sow','pluck') or c_entry ? 'cells' or c_width=6 then$n$],
  [$o$c_cells:=coalesce(c_entry->'cells','[null,null,null,null,null,null]');$o$,$n$c_cells:=coalesce(c_entry->'cells','[]');
        while jsonb_array_length(c_cells)<30 loop c_cells:=c_cells||'[null]'::jsonb;end loop;$n$],
  [$o$for c_slot in 0..5 loop
          c_grades$o$,$n$for c_slot in 0..c_width-1 loop
          c_grades$n$],
  [$o$c_slot+6*c_pass$o$,$n$c_slot+c_width*c_pass$n$],
  [$o$for c_slot in 0..5 loop
         if c_operation$o$,$n$for c_slot in 0..29 loop
         if c_operation$n$],
  [$o$1..c_done*6 loop$o$,$n$1..c_done*30 loop$n$],
  [$o$1..c_left*6 loop$o$,$n$1..c_left*30 loop$n$],
  [$o$bd-'n'<>'{}'::jsonb$o$,$n$bd-array['n','track']<>'{}'::jsonb or (bd ? 'track' and (bkey<>'race' or (bd->'track')::text !~ '^[0-6]$'))$n$],
  [$o$'k',bkey,'n',bn));$o$,$n$'k',bkey,'n',bn)||case when bd ? 'track' then jsonb_build_object('track',bd->'track') else '{}'::jsonb end);$n$],
  [$o$brate:=7900+bx%1201;$o$,$n$brate:=coalesce((array[8350,8260,8170,8050,7930,7820,7690])[1+(bt->>'track')::int],7900)+bx%1201;$n$],
  [$o$'time',bms,'laps',bn));$o$,$n$'time',bms,'laps',bn)||case when bt ? 'track' then jsonb_build_object('track',bt->'track') else '{}'::jsonb end);$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected coastal wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $tide$;

-- flotilla
-- Flotilla, after Tideway. The lounger uses a single-use timed activity.
do $tide$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Flotilla v1')>0 then return;end if;
 if strpos(src,'-- Tideway v1')=0 then raise exception 'Expected Tideway';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Tideway v1$o$,$n$ -- Tideway v1
 -- Flotilla v1$n$],
  [$o$to_jsonb((c_x+1)%3));paid:=2;$o$,$n$to_jsonb((c_x+1)%3));paid:=case when c_x=2 then 20 else 2 end;$n$],
  [$o$elsif bkey in ('race','launch','stretch','search','dig') then$o$,$n$elsif bkey in ('race','launch','stretch','search','dig','cooler') then
      if bkey='cooler' and coalesce((cove_data->>'nut')::int,0)<>0 then raise exception 'Finish the coconut first';end if;$n$],
  [$o$elsif bt->>'k'='dig' and btime>=2900 then$o$,$n$elsif bt->>'k'='cooler' and btime>=3800 and coalesce((cove_data->>'nut')::int,0)=0 then paid:=20;
      elsif bt->>'k'='dig' and btime>=2900 then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected coastal wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $tide$;

-- moonwake
-- Moonwake. Apply after Flotilla. Existing trips, old bottles and saves need no rewrite.
do $moon$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Moonwake v1')>0 then return;end if;
 if strpos(src,'-- Flotilla v1')=0 then raise exception 'Expected Flotilla';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Flotilla v1$o$,$n$ -- Flotilla v1
 -- Moonwake v1
 mw_site text; mw_value int; mw_trip jsonb; mw_item text; mw_class int;
 mw_finds text[]:=string_to_array('wood-mushroom,honeycap,scarlet-umbrella,snow-puff,violet-bell,lantern-cap,mooncap,emerald-cluster,golden-king,button-mushroom,glowcap,wood-ear,chanterelle,oyster-mushroom,morel,coral-fungus,grapes,cherries,blackberry,persimmon,pear,fig,peach,golden-raspberry,lantern-berry,moon-plum,star-pear,mountain-strawberry,blueberry,raspberry,orchard-apple,gooseberry,mulberry,rowan,clover,water-lily,lotus,reed-flower,lantern-blossom,moon-lotus,silver-star,starlight,foxglove,daisy,buttercup,poppy,bluebell,lupine,wild-rose,forget-me-not,orchid,campion,iris,dandelion,quartz,rose-quartz,amethyst,citrine,smoky-quartz,jade,aquamarine,garnet,fluorite,opal,diamond,sapphire,ruby,emerald,rainbow-opal,golden-crystal,topaz,tourmaline,malachite,lapis,pyrite,sunstone,moonstone,geode,chestnut,acorn,pinecone,water-chestnut,lotus-pod,mint,maple,ginkgo,oak-leaf,willow-leaf,fern,cedar,sycamore,hazelnut,seed-pod,golden-leaf,rainbow-stone,banded-stone,heart-stone,moss-stone,volcanic-stone,wishing-stone,spiral-shell,river-shell,fan-shell,taper-shell,cowrie,fossil,jay-feather,duck-feather,eagle-feather,kingfisher-feather,starling-feather,owl-feather,woodpecker-feather,heron-feather,pheasant-feather,finch-feather,pearl,four-leaf-clover,amber-cone,fern-fossil,dew-drop,suncatcher,star-shell,spring-rose',',');$n$],
  [$o$when c_operation='hollow' and p_action->>'key'='unlock.peak' then array['key','fee']$o$,$n$when c_operation='hollow' and p_action->>'key' in ('unlock.peak','unlock.rope') then array['key','fee']$n$],
  [$o$     elsif h_verb='chip' then$o$,$n$     elsif item='unlock.rope' then
      if h_house->'summit' is distinct from 'true'::jsonb or h_house->'rope'='true'::jsonb or p_action->'fee' is distinct from '100000'::jsonb
       or (not keeper and (coalesce((s->'farmBook'->>'xp')::bigint,0)<113250 or gold<100000)) then raise exception 'Check summit rope';end if;
      if not keeper then gold:=gold-100000;end if;
      h_house:=jsonb_set(h_house,'{rope}','true');
     elsif h_verb='chip' then$n$],
  [$o$(bd->'stamp')::text !~ '^[0-5]$'$o$,$n$(bd->'stamp')::text !~ '^([0-9]|1[0-9]|2[0-5])$'$n$],
  [$o$     if bkey='kite' then$o$,$n$     if bkey in ('land','chest') then
      mw_site:=bd->>'site';mw_trip:=bp->'trip';
      if cove_data->'boats' is distinct from 'true'::jsonb or bd-array['trip','site']<>'{}'::jsonb or
        jsonb_typeof(bd->'site') is distinct from 'string' or length(mw_site)>42 or mw_site !~ '^-?[0-9]{1,16}:-?[0-9]{1,16}:[0-9]+$'
        or jsonb_typeof(bd->'trip') is distinct from 'number' then raise exception 'Check voyage';end if;
      if bd->'trip'='0'::jsonb and bkey='land' then
       mw_trip:=jsonb_build_object('id',floor(random()*900000000)::int+1,'sites','{}'::jsonb);
      elsif mw_trip->'id' is distinct from bd->'trip' then raise exception 'Check voyage ticket';end if;
      if bkey='land' then
       if not ((mw_trip->'sites') ? mw_site) then
        mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],to_jsonb(case when random()<.1 then tm else 0 end));
       end if;
      else
       btime:=coalesce((mw_trip->'sites'->>mw_site)::bigint,0);
       if btime<=0 or tm-btime<1200 then raise exception 'No chest here';end if;
       mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],'-1'::jsonb);
       if bp->>'cacheDay' is distinct from bond_day::text then bp:=bp||jsonb_build_object('cacheDay',bond_day,'coins',0);end if;
       bn:=(bp->>'coins')::int;
       mw_class:=case when bn<3 then floor(random()*8)::int else 1+floor(random()*7)::int end;
       mw_value:=0;
       if mw_class=4 then
        bl:=coalesce(s->'sunrise'->'fridge','{}');mw_item:='lunch.0.6.12.16.24';
        if bl ? mw_item or (select count(*) from jsonb_object_keys(bl))<120 then
         bslot:=jsonb_build_object('key','lunch','parts','[0,6,12,16,24]'::jsonb,'count',coalesce((bl->mw_item->>'count')::int,0)+1);
         s:=jsonb_set(s,'{sunrise,fridge}',jsonb_set(bl,array[mw_item],bslot));
        else mw_class:=5;end if;
       end if;
       if mw_class=0 then
        mw_value:=100+floor(random()*401)::int;paid:=mw_value;
        bp:=jsonb_set(bp,'{coins}',to_jsonb(bn+1));
       elsif mw_class<4 then
        mw_value:=floor(random()*29)::int;
        if mw_value>=13 then mw_value:=mw_value+2;end if;
        if mw_value>=26 then
         bl:=coalesce(cove_data->'stock','{}');mw_item:=(mw_value-26)::text;
         bslot:=coalesce(bl->mw_item,'[0,0,0]');bi:=mw_class-1;
         bslot:=jsonb_set(bslot,array[bi::text],to_jsonb((bslot->>bi)::int+1));
         cove_data:=jsonb_set(cove_data,'{stock}',jsonb_set(bl,array[mw_item],bslot));
        elsif mw_class>1 then
         q_label:=case when mw_class=2 then 'silver' else 'gold' end;q_sku:=mw_value::text;
         quality:=jsonb_set(quality,array[q_label],coalesce(quality->q_label,'{}')||jsonb_build_object(q_sku,coalesce((quality->q_label->>q_sku)::int,0)+1));
         s:=jsonb_set(s,'{quality}',quality);
        elsif mw_value between 9 and 12 then
         bi:=mw_value-9;garden:=jsonb_set(garden,array['bag',bi::text],to_jsonb((garden->'bag'->>bi)::int+1));
        else
         bpath:=case when mw_value<9 then array['bag',mw_value::text] else array['sunrise','bag',(mw_value-15)::text] end;
         s:=jsonb_set(s,bpath,to_jsonb((s#>>bpath)::int+1));
        end if;
       elsif mw_class=5 then
        mw_value:=1+floor(random()*25)::int;
        bl:=jsonb_build_object('name','Moonwake','shape',floor(random()*5)::int,'stamp',mw_value,'day',bond_day,
          'glow',1,'shell',1,'shine',1,'layers','[[6,5,6,3],[7,6,4,4],[4,7,5,4],[2,4,6,6],[8,5,6,4],[5,5,4,5]]'::jsonb);
        bp:=jsonb_set(bp,'{art}',coalesce(bp->'art','[]')||jsonb_build_array(bl));
       elsif mw_class=6 then
        mw_value:=floor(random()*cardinality(mw_finds))::int;mw_item:=mw_finds[mw_value+1];
        h_supply:=coalesce(cove_data->'meadowSupplies','{"garden":{},"bag":{}}');
        bl:=coalesce(h_supply->'bag','{}');
        h_supply:=jsonb_set(h_supply,'{bag}',jsonb_set(bl,array[mw_item],to_jsonb(coalesce((bl->>mw_item)::int,0)+1)));
        cove_data:=jsonb_set(cove_data,'{meadowSupplies}',h_supply);
       elsif mw_class=7 then
        mw_value:=floor(random()*12)::int;mw_item:=mw_value::text;
        bl:=coalesce(cove_data->'relics','{}');bslot:=coalesce(bl->mw_item,'{"next":0}');
        bslot:=jsonb_set(bslot,'{count}',to_jsonb(coalesce((bslot->>'count')::int,0)+1));
        cove_data:=jsonb_set(cove_data,'{relics}',jsonb_set(bl,array[mw_item],bslot));
       end if;
       bp:=jsonb_set(bp,'{prize}',jsonb_build_object('type',mw_class,'n',mw_value));
      end if;
      bp:=jsonb_set(bp,'{trip}',mw_trip);
     elsif bkey='kite' then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected coastal wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $moon$;

-- cloudcrest
-- Cloudcrest. Apply after Moonwake. The permanent rope purchase now belongs
-- to the high tree only. The little meadow climb is free for every visitor.
do $crest$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Cloudcrest v1')>0 then return;end if;
 if strpos(src,'-- Moonwake v1')=0 then raise exception 'Expected Moonwake';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Moonwake v1$o$,$n$ -- Moonwake v1
 -- Cloudcrest v1
 cc_rows jsonb; cc_store jsonb; cc_id int; cc_index int; cc_count int; cc_name text;
 cc_days int[]:=array[3,4,3,4,5,3,5,4,5];
 cc_values int[]:=array[24,45,42,70];$n$],
  [$o$when c_operation in ('visit','find','grow','auto','pick') then array['i']$o$,$n$when c_operation in ('grow','auto') then array['i','spot']
     when c_operation in ('visit','find','pick') then array['i']$n$],
  [$o$then raise exception 'Check planting position';end if;$o$,$n$then raise exception 'Check planting position';end if;
      if c_operation in ('grow','auto') and (c_id not between 0 and 4 or jsonb_typeof(p_action->'spot') is distinct from 'number' or p_action->>'spot' !~ '^[0-4]$') then raise exception 'Select a row';end if;$n$],
  [$o$if c_operation in ('sow','pluck') or c_entry ? 'cells' or c_width=6 then$o$,$n$if c_operation in ('grow','auto','sow','pluck') or c_entry ? 'cells' or c_width=6 then$n$],
  [$o$c_daily:=case when c_operation='auto' then 3-coalesce((cove_data->'planted'->>c_label)::int,0) else 1 end;$o$,$n$cc_name:=c_label||':'||(p_action->>'spot');
        c_daily:=case when c_operation='auto' then 3-coalesce((cove_data->'planted'->>c_label)::int,(cove_data->'planted'->>cc_name)::int,0) else 1 end;$n$],
  [$o$c_cell:=c_cells->c_slot;$o$,$n$if c_operation in ('grow','auto') and c_slot/6<>(p_action->>'spot')::int then continue;end if;
         c_cell:=c_cells->c_slot;$n$],
  [$o$if c_operation='auto' then cove_data:=jsonb_set(cove_data,array['planted',c_label],'3');end if;
          c_grades$o$,$n$if c_operation='auto' then cove_data:=jsonb_set(cove_data,array['planted',cc_name],'3');end if;
          c_grades$n$],
  [$o$mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],to_jsonb(case when random()<.1 then tm else 0 end));$o$,$n$cc_count:=coalesce((bp->>'emptyIsles')::int,0);
        if cc_count>=3 or random()<.35 then cc_count:=0;else cc_count:=cc_count+1;end if;
        bp:=jsonb_set(bp,'{emptyIsles}',to_jsonb(cc_count));
        mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],to_jsonb(case when cc_count=0 then tm else 0 end));$n$],
  [$o$     if bkey in ('land','chest') then$o$,$n$     if bkey='surf' then
      if bd<>'{}'::jsonb then raise exception 'Check surfing';end if;
      select jsonb_agg(num order by random()) into cc_rows from generate_series(0,9) num;
      bp:=jsonb_set(bp,'{surf}',jsonb_build_object('deck',cc_rows,'id',floor(random()*900000000)::int+1,'at',tm,'last',-1));
     elsif bkey='air' then
      cc_store:=bp->'surf';
      if cc_store is null or cc_store->'id' is distinct from bd->'ticket' or bd-array['ticket','wave']<>'{}'::jsonb
       or jsonb_typeof(bd->'wave') is distinct from 'number' or (bd->>'wave') !~ '^[0-9]$'
       or (bd->>'wave')::int<=(cc_store->>'last')::int or tm-(cc_store->>'at')::bigint<1000 then raise exception 'Check wave';end if;
      paid:=case when (cc_store->'deck'->>((bd->>'wave')::int))::int>=5 then 50 else 30 end;
      bp:=jsonb_set(bp,'{surf}',cc_store||jsonb_build_object('last',bd->'wave','at',tm));
     elsif bkey in ('land','chest') then$n$],
  [$o$     elsif h_verb='chip' then$o$,$n$     elsif h_verb in ('sow','pickrow','gather','fruitshop') then
      if h_house->'summit' is distinct from 'true'::jsonb or h_house->'rope' is distinct from 'true'::jsonb then raise exception 'Climb to Farm 4 first';end if;
      cc_rows:=coalesce(h_house->'trees','{}');cc_store:=coalesce(h_house->'fruit','{}');
      if h_verb='fruitshop' then
       if h_key<>'sell' then raise exception 'Check fruit sale';end if;
       paid:=0;
       for cc_id in 0..8 loop
        paid:=paid+coalesce((cc_store->>cc_id::text)::int,0)*100*cc_days[cc_id+1];
       end loop;
       if paid<1 then raise exception 'No fruit';end if;
       cc_store:='{}';
      else
       if h_verb in ('pickrow') then
        if h_key !~ '^([0-8]|all)$' then raise exception 'Bad row';end if;
       elsif h_key !~ '^([0-9]|[1-3][0-9]|4[0-4])$' then raise exception 'Bad plot';end if;
       cc_count:=0;
       for cc_id in 0..44 loop
        cc_index:=cc_id/5;cc_name:=cc_id::text;
        if h_key<>'all' and h_key<>(case when h_verb in ('pickrow') then cc_index::text else cc_name end) then continue;end if;
        if h_verb in ('sow') then
         if cc_rows ? cc_name then continue;end if;
         cc_rows:=jsonb_set(cc_rows,array[cc_name],to_jsonb(tm+86400000::bigint*cc_days[cc_index+1]));
        else
         if not (cc_rows ? cc_name) or (cc_rows->>cc_name)::bigint>tm then continue;end if;
         cc_rows:=cc_rows-cc_name;
         cc_store:=jsonb_set(cc_store,array[cc_index::text],to_jsonb(coalesce((cc_store->>cc_index::text)::int,0)+1));
        end if;
        cc_count:=cc_count+1;
       end loop;
       if cc_count=0 then raise exception 'No plot ready';end if;
      end if;
      h_house:=h_house||jsonb_build_object('trees',cc_rows,'fruit',cc_store);
     elsif h_verb in ('tend','dairy') then
      cc_store:=coalesce(h_house->'dairy','{}');cc_rows:=coalesce(h_house->'nextMilk','{}');
      if h_verb='tend' then
       if h_key !~ '^[0-5]$' or coalesce((cc_rows->>h_key)::bigint,0)>tm then raise exception 'Let this animal rest';end if;
       cc_name:=(h_key::int/2)::text;
       cc_store:=jsonb_set(cc_store,array[cc_name],to_jsonb(coalesce((cc_store->>cc_name)::int,0)+1));
       cc_rows:=jsonb_set(cc_rows,array[h_key],to_jsonb(tm+43200000));
      elsif h_key='butter' and coalesce((cc_store->>'0')::int,0)>=2 then
       cc_store:=jsonb_set(cc_store,'{0}',to_jsonb((cc_store->>'0')::int-2));
       cc_store:=jsonb_set(cc_store,'{3}',to_jsonb(coalesce((cc_store->>'3')::int,0)+1));
      elsif h_key='sell' then
       paid:=0;
       for cc_id in 0..3 loop
        paid:=paid+coalesce((cc_store->>cc_id::text)::int,0)*cc_values[cc_id+1];
       end loop;
       if paid<1 then raise exception 'No produce';end if;
       cc_store:='{}';
      else raise exception 'Check dairy';end if;
      h_house:=h_house||jsonb_build_object('dairy',cc_store,'nextMilk',cc_rows);
     elsif h_verb='bouquet' then
      if h_key !~ '^[0-2][0-5]{5}$' then raise exception 'Check bouquet';end if;
      for cc_id in 2..6 loop
       cc_index:=substr(h_key,cc_id,1)::int;
       if cc_index<3 then
        c_left:=(garden->'bag'->>cc_index)::int-1;
        if c_left is null or c_left<0 then raise exception 'Pick more flowers';end if;
        garden:=jsonb_set(garden,array['bag',cc_index::text],to_jsonb(c_left));
       end if;
      end loop;
      cc_store:=jsonb_build_array(h_key)||(coalesce(h_house->'flowers','[]')-h_key);
      h_house:=jsonb_set(h_house,'{flowers}',cc_store-12);
     elsif h_verb='chip' then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected coastal wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $crest$;

-- guides
-- Apply once the public Cloudcrest rules are installed. Validate the old
-- function and keep its owner, grants, definer and search path intact.
do $guides$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Growing trays v1')>0 then return;end if;
 if strpos(src,'-- Cloudcrest v1')=0 then raise exception 'Expected Cloudcrest';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Cloudcrest v1$o$,$n$ -- Cloudcrest v1
 -- Growing trays v1
 tray jsonb; tray_due bigint; tray_key text; tray_minutes int;$n$],
  [$o$     elsif h_house->'summit' is distinct from 'true'::jsonb then raise exception 'Open the cave first';$o$,
   $n$     elsif h_verb not in ('tend','dairy','bouquet') and h_house->'summit' is distinct from 'true'::jsonb then raise exception 'Open the cave first';
     elsif h_verb in ('plant','harvest') then
      if h_key not in ('berry','plum','pear') then raise exception 'Select a growing tray';end if;
      tray_key:=case h_key when 'berry' then 'lantern-berry' when 'plum' then 'moon-plum' else 'star-pear' end;
      tray_minutes:=case h_key when 'berry' then 60 when 'plum' then 90 else 140 end;
      tray:=coalesce(h_house->'tray','{}'::jsonb);
      tray_due:=(tray->>h_key)::bigint;
      if h_verb='plant' then
       if tray_due is not null then raise exception 'Tray is occupied';end if;
       tray:=jsonb_set(tray,array[h_key],to_jsonb(tm+tray_minutes*60000));
      else
       if tray_due is null or tray_due<=0 or tm<tray_due then raise exception 'Fruit is not ripe';end if;
       tray:=tray-h_key;
       h_supply:=jsonb_build_object('garden','{}'::jsonb,'bag','{}'::jsonb)||coalesce(h_supply,'{}'::jsonb);
       h_supply:=jsonb_set(h_supply,array['garden',tray_key],to_jsonb(coalesce((h_supply->'garden'->>tray_key)::integer,0)+1));
      end if;
      h_house:=jsonb_set(h_house,'{tray}',tray);$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Check the source at %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $guides$;

-- climb
-- Cloud Meadow left peak, after Cloudcrest. Same contract as hollow/bell-rules.js.
-- The surrounding wallet owns identity, locking, account date, receipts and gold.
do $climb$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Summit bells v1')>0 then return;end if;
 if strpos(src,'-- Cloudcrest v1')=0 then raise exception 'Expected Cloudcrest';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Cloudcrest v1$o$,$n$ -- Cloudcrest v1
 -- Summit bells v1
 cr_run jsonb; cr_data jsonb; cr_press jsonb; cr_tap int; cr_age bigint;
 cr_count int; cr_steps int; cr_ms int; cr_rank int; cr_slot int; cr_rung int;
 cr_code int; cr_seed int; cr_speed int; cr_time int;$n$],
  [$o$when c_operation='pier' then array['key','data']$o$,$n$when c_operation='crag' then array['key','data']
     when c_operation='pier' then array['key','data']$n$],
  [$o$    elsif c_operation='pier' then$o$,$n$    elsif c_operation='crag' then
     if cove_data->'open' is distinct from 'true'::jsonb or cove_data->'hollow'->'summit' is distinct from 'true'::jsonb
      then raise exception 'Enter Cloud Meadow first';end if;
     cr_run:=coalesce(cove_data->'crag','{}');
     cr_data:=p_action->'data';
     if jsonb_typeof(cr_data) is distinct from 'object' then raise exception 'Check your climb';end if;
     cr_count:=case when cr_run->>'day'=bond_day::text then coalesce((cr_run->>'wins')::int,0) else 0 end;
     if p_action->>'key'='start' and cr_data='{}'::jsonb then
      cr_run:=jsonb_build_object('day',bond_day,'wins',cr_count,'ticket',floor(random()*900000000)::int+1,'at',tm);
     elsif p_action->>'key'='bell' then
      cr_age:=tm-(cr_run->>'at')::bigint;
      if cr_data-array['ticket','taps']<>'{}'::jsonb or jsonb_typeof(cr_data->'ticket') is distinct from 'number'
       or cr_run->'ticket' is distinct from cr_data->'ticket' or cr_age is null or cr_age not between 0 and 1800000
       or jsonb_typeof(cr_data->'taps') is distinct from 'array' or jsonb_array_length(cr_data->'taps') not between 16 and 32
       then raise exception 'Check climbing ticket';end if;
      cr_steps:=0;cr_ms:=0;
      for cr_press in select value from jsonb_array_elements(cr_data->'taps') loop
       if cr_press::text !~ '^-?[1-9][0-9]{0,6}$' then raise exception 'Check grip';end if;
       cr_tap:=cr_press::int;
       if abs(cr_tap)<cr_ms then raise exception 'Check climb time';end if;
       if cr_tap<0 then
        if abs(cr_tap)%1570 not between 860 and 1429 then raise exception 'Check long reach';end if;
        cr_steps:=cr_steps+2;cr_ms:=abs(cr_tap)+851;
       else
        cr_steps:=cr_steps+1;cr_ms:=cr_tap+614;
       end if;
      end loop;
      if cr_steps<>32 or cr_ms>cr_age then raise exception 'Reach the bell first';end if;
      cr_rank:=1;cr_code:=(cr_run->>'ticket')::int;
      for cr_slot in 1..4 loop
       cr_seed:=(cr_code+cr_slot*9001)%100003;
       cr_seed:=(cr_seed*173+83)%100003;
       cr_speed:=811+(cr_seed%188);cr_time:=0;
       for cr_rung in 1..32 loop
        cr_seed:=(cr_seed*173+83)%100003;
        cr_time:=cr_time+cr_speed+(cr_seed%385)-192;
       end loop;
       if cr_time<cr_ms then cr_rank:=cr_rank+1;end if;
      end loop;
      paid:=0;
      if cr_rank=1 and cr_count<3 then paid:=100;cr_count:=cr_count+1;end if;
      cr_run:=jsonb_build_object('day',bond_day,'wins',cr_count,'result',jsonb_build_object('rank',cr_rank,'ms',cr_ms,'paid',paid));
     else raise exception 'Check climbing action';end if;
     cove_data:=jsonb_set(cove_data,'{crag}',cr_run);
    elsif c_operation='pier' then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $climb$;

-- grove
-- Sunrise Terraces orchard games. Apply after Cloudcrest. No schema or grant
-- changes. The host function owns authentication, locking and request receipts.
do $orchards$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb;
 marker constant text:='   elsif act=''appleCatch'' then';
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Terrace orchards v1')>0 then return;end if;
 if strpos(src,'-- Cloudcrest v1')=0 or length(src)-length(replace(src,marker,''))<>length(marker) then
  raise exception 'Check the Cloudcrest account function before adding the orchard games';
 end if;
 body:=replace(body,marker,$games$   elsif act in ('groveStart','grovePack') then
    -- Terrace orchards v1
    declare
     fruit_game text:=p_action->>'game';
     games jsonb:=coalesce(s->'groveGames','{}'::jsonb);
     ticket jsonb:=games->fruit_game;
     gs bigint:=(ticket->>'seed')::bigint;
     attempts integer:=case when ticket->>'day'=bond_day::text then (ticket->>'used')::int else 0 end;
     moves jsonb:=p_action->'trace';
     picks text:=p_action->>'trace';
     idx int; jx int; value_at bigint; slot_at int; base_at int; stride_at int;
     ripe_count int; picked int:=0; earned int:=0; chosen int:=0;
     wave_at int; aim int; first_exit int; again int; choice int; stock_slot int;
    begin
     if fruit_game is null or fruit_game not in ('mango','orange') or s->'terraces' is distinct from 'true'::jsonb
       or bond_day is null or not coalesce(s->'farmBook' ? 'v6',false)
       or jsonb_array_length(s->'sunrise'->'bag') is distinct from 11 then
      raise exception 'Open Sunrise Terraces first';
     end if;
     if act='groveStart' then
      if attempts is null or attempts not in (0,1)
       or p_action is distinct from jsonb_build_object('kind',act,'game',fruit_game,'day',bond_day::text,'round',attempts+1) then
       raise exception 'Check orchard rounds';
      end if;
      ticket:=jsonb_build_object('day',bond_day,'used',attempts+1,'started',tm,'seed',floor(random()*2147483646)::bigint+1);
     else
      if gs is null or ticket ? 'packed' or ticket->>'started' is null
        or tm-(ticket->>'started')::bigint < (case when fruit_game='mango' then 59500 else 30000 end)
        or p_action is distinct from jsonb_build_object('kind',act,'game',fruit_game,'started',ticket->'started','seed',ticket->'seed','trace',moves) then
       raise exception 'Check this orchard round';
      end if;
      if fruit_game='mango' then
       stock_slot:=9;
       if jsonb_typeof(moves) is distinct from 'string' or picks !~ '^[0-5]{0,50}$' then raise exception 'Check mangoes';end if;
       for idx in 1..length(picks) loop
        slot_at:=substr(picks,idx,1)::int;
        value_at:=((gs+earned*7919)*16807)%2147483647;
        base_at:=case when earned=0 then 0 else value_at%6 end;
        stride_at:=case when (value_at/6)%2=1 then 1 else 5 end;
        ripe_count:=3+least(earned,(value_at/12)%3);
        if earned>=10 or ((slot_at-base_at+6)*stride_at)%6>=ripe_count or (chosen & (1<<slot_at))<>0 then
         raise exception 'Check the branch';
        end if;
        chosen:=chosen | (1<<slot_at);picked:=picked+1;
        if picked=ripe_count then earned:=earned+1;chosen:=0;picked:=0;end if;
       end loop;
      else
       stock_slot:=10;
       if jsonb_typeof(moves) is distinct from 'array' or jsonb_array_length(moves)<>20 then raise exception 'Check oranges';end if;
       for idx in 0..19 loop
        if jsonb_typeof(moves->idx)<>'number' or moves->>idx !~ '^[0-9]{1,2}$' then raise exception 'Check the baskets';end if;
        wave_at:=idx/5;
        aim:=case when wave_at=3 then (idx+gs%3)%3 else (case when wave_at=1 then 0 else 1 end)+(idx+(gs/(1<<wave_at))%2)%2 end;
        first_exit:=(moves->>idx)::int/4;
        again:=(moves->>idx)::int%4-1;
        if (first_exit=aim)<>(again=-1) then raise exception 'Check retry';end if;
        foreach choice in array array[first_exit,again] loop
         if choice<>-1 and (choice not between 0 and 2 or (wave_at=1 and choice=2) or (wave_at in (0,2) and choice=0)) then
          raise exception 'Check the track';
         end if;
        end loop;
        if first_exit=aim or again=aim then earned:=earned+1;end if;
       end loop;
      end if;
      s:=jsonb_set(s,array['sunrise','bag',stock_slot::text],to_jsonb((s->'sunrise'->'bag'->>stock_slot)::bigint+earned));
      ticket:=jsonb_set(ticket,'{packed}',to_jsonb(earned));
     end if;
     s:=jsonb_set(s,'{groveGames}',jsonb_set(games,array[fruit_game],ticket));
    end;
   elsif act='appleCatch' then$games$);
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Unexpected permissions change';end if;
end
$orchards$;

-- glimmerfen
-- Apply after Growing trays, Cloudcrest and their prerequisites. No table rewrites.
-- Existing fruit inventory and planting clocks are kept. New harvests give bundles.
do $fen$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Glimmerfen v1')>0 then return;end if;
 if strpos(src,'-- Growing trays v1')=0 then raise exception 'Expected growing trays';end if;
 foreach edit slice 1 in array array[
  [$o$ -- Growing trays v1$o$,$n$ -- Growing trays v1
 -- Glimmerfen v1
 fen_days integer[]:=array[3,4,5,6,7,8];
 fen_prices integer[]:=array[2000,2200,2400,2600,2800,3000];$n$],
  [$o$garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+1));$o$,
   $n$garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+5));$n$],
  [$o$q_qty:=case when act in ('apple','grove') then 3 else 1 end;$o$,
   $n$q_qty:=case when act in ('apple','grove') then 3 when act='pluck' then 5 else 1 end;$n$],
  [$o$item not in ('on','off') then raise exception 'Choose bicycle mode';end if;
     cove_data:=jsonb_set(cove_data,'{riding}',to_jsonb(item='on'));$o$,
   $n$item not in ('on','off','stow','restore') then raise exception 'Choose bicycle mode';end if;
     cove_data:=cove_data||jsonb_build_object('riding',item='on','stowed',item='stow');$n$],
  [$o$when c_operation='hollow' and p_action->>'key' in ('unlock.peak','unlock.rope') then$o$,$n$when c_operation='hollow' and p_action->>'key' in ('unlock.peak','unlock.rope','unlock.glider') then$n$],
  [$o$item !~ '^[a-z]+[.][A-Za-z0-9]+$'
      then raise exception 'Check workshop'$o$,$n$(item !~ '^[a-z]+[.][A-Za-z0-9]+$' and item !~ '^fensell[.][0-5]-[1-9][0-9]{0,8}$')
      then raise exception 'Check workshop'$n$],
  [$o$cc_store:=jsonb_set(cc_store,array[cc_index::text],to_jsonb(coalesce((cc_store->>cc_index::text)::int,0)+1));$o$,
   $n$cc_store:=jsonb_set(cc_store,array[cc_index::text],to_jsonb(coalesce((cc_store->>cc_index::text)::int,0)+6));$n$],
  [$o$     elsif item='unlock.rope' then$o$,$n$     elsif item='unlock.glider' then
      if h_house->'summit' is distinct from 'true'::jsonb or h_house->'rope' is distinct from 'true'::jsonb
       or h_house->'glider'='true'::jsonb or p_action->'fee' is distinct from '200000'::jsonb
       or (not keeper and (coalesce((s->'farmBook'->>'xp')::bigint,0)<113250 or gold<200000))
       then raise exception 'Check glider';end if;
      if not keeper then gold:=gold-200000;end if;
      h_house:=jsonb_set(h_house,'{glider}','true');
     elsif h_verb in ('fenplant','fensow','fenpick','fenrow','fensell') then
      if h_house->'summit' is distinct from 'true'::jsonb or h_house->'rope' is distinct from 'true'::jsonb or h_house->'glider' is distinct from 'true'::jsonb then raise exception 'Unlock the glider first';end if;
      cc_rows:=coalesce(h_house->'fenPlots','{}');cc_store:=coalesce(h_house->'fenBag','{}');
      if h_verb='fensell' then
       paid:=0;
       if h_key='all' then
        for cc_id in 0..5 loop
         paid:=paid+coalesce((cc_store->>cc_id::text)::int,0)*fen_prices[cc_id+1];
        end loop;
        cc_store:='{}';
       elsif h_key ~ '^[0-5]-[1-9][0-9]{0,8}$' then
        cc_name:=split_part(h_key,'-',1);
        cc_count:=split_part(h_key,'-',2)::int;
        cc_id:=coalesce((cc_store->>cc_name)::int,0)-cc_count;
        if cc_id<0 then raise exception 'Check stock';end if;
        cc_store:=jsonb_set(cc_store,array[cc_name],to_jsonb(cc_id));
        paid:=cc_count*fen_prices[cc_name::int+1];
       end if;
       if paid<1 then raise exception 'No swamp produce';end if;
      else
       if h_verb in ('fensow','fenrow') then
        if h_key !~ '^[0-5]$' and not (h_verb='fenrow' and h_key='all') then raise exception 'Bad bed';end if;
       elsif h_key !~ '^([0-9]|1[0-7])$' then raise exception 'Bad cluster';end if;
       cc_count:=0;
       for cc_id in 0..17 loop
        cc_index:=cc_id/3;cc_name:=cc_id::text;
        if h_key<>'all' and h_key<>(case when h_verb in ('fensow','fenrow') then cc_index::text else cc_name end) then continue;end if;
        if h_verb in ('fenplant','fensow') then
         if cc_rows ? cc_name then continue;end if;
         cc_rows:=jsonb_set(cc_rows,array[cc_name],to_jsonb(tm+86400000::bigint*fen_days[cc_index+1]));
        else
         if not (cc_rows ? cc_name) or (cc_rows->>cc_name)::bigint>tm then continue;end if;
         cc_rows:=cc_rows-cc_name;
         cc_store:=jsonb_set(cc_store,array[cc_index::text],to_jsonb(coalesce((cc_store->>cc_index::text)::int,0)+10));
        end if;
        cc_count:=cc_count+1;
       end loop;
       if cc_count=0 then raise exception 'No spots ready';end if;
      end if;
      h_house:=h_house||jsonb_build_object('fenPlots',cc_rows,'fenBag',cc_store);
     elsif item='unlock.rope' then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Check the source at %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $fen$;

-- citrus
-- Apply after release-grove. Keep the authenticated command, ticket, lock,
-- ordinary fruit trees, and replay receipts in the existing account function.
do $citrus$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; idx integer;
 anchors constant text[]:=array[
  'wave_at int; aim int; first_exit int; again int; choice int; stock_slot int;',
  'tm-(ticket->>''started'')::bigint < (case when fruit_game=''mango'' then 59500 else 30000 end)',
  'if picked=ripe_count then earned:=earned+1;chosen:=0;picked:=0;end if;',
  'wave_at:=idx/5;',
  'if first_exit=aim or again=aim then earned:=earned+1;end if;',
  $old$s:=jsonb_set(s,array['sunrise','bag',stock_slot::text],to_jsonb((s->'sunrise'->'bag'->>stock_slot)::bigint+earned));
      ticket:=jsonb_set(ticket,'{packed}',to_jsonb(earned));$old$
 ];
 patches constant text[]:=array[
  anchors[1]||$grade$
     -- Terrace citrus v1. Ticket positions match groveGrade in grove-round.js.
     silver_at int:=case when (gs/128)%2=1 then case when fruit_game='mango' then (gs/1024)%3 else 1+(gs/1024)%7 end else -1 end;
     gold_at int:=case when (gs/256)%4=0 then case when fruit_game='mango' then 5+(gs/1024)%4 else 13+(gs/1024)%6 end else -1 end;
     kept_silver int:=0; kept_gold int:=0; plain_qty int; metal text; fruit_sku text;$grade$,
  'tm-(ticket->>''started'')::bigint < 59500',
  $trees$if picked=ripe_count then
         if earned=silver_at then kept_silver:=1;end if;
         if earned=gold_at then kept_gold:=1;end if;
         earned:=earned+1;chosen:=0;picked:=0;
        end if;$trees$,
  $clock$if (moves->>idx)::int=12 then continue;end if; -- In transit at the bell.
        wave_at:=idx/5;$clock$,
  $baskets$if first_exit=aim or again=aim then
         if idx=silver_at then kept_silver:=1;end if;
         if idx=gold_at then kept_gold:=1;end if;
         earned:=earned+1;
        end if;$baskets$,
  $stock$plain_qty:=earned-kept_silver-kept_gold;
      s:=jsonb_set(s,array['sunrise','bag',stock_slot::text],to_jsonb((s->'sunrise'->'bag'->>stock_slot)::bigint+plain_qty));
      fruit_sku:=(stock_slot+15)::text;
      foreach metal in array array['silver','gold'] loop
       if (metal='silver' and kept_silver=1) or (metal='gold' and kept_gold=1) then
        quality:=jsonb_set(quality,array[metal],coalesce(quality->metal,'{}'::jsonb)||
          jsonb_build_object(fruit_sku,coalesce((quality->metal->>fruit_sku)::bigint,0)+1));
       end if;
      end loop;
      ticket:=ticket||jsonb_build_object('packed',earned,'stock',jsonb_build_array(plain_qty,kept_silver,kept_gold));$stock$
 ];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Terrace citrus v1')>0 then return;end if;
 if strpos(src,'-- Terrace orchards v1')=0 or strpos(src,'quality jsonb')=0 then
  raise exception 'Apply the graded harvest and orchard releases first';
 end if;
 for idx in 1..cardinality(anchors) loop
  if length(src)-length(replace(src,anchors[idx],''))<>length(anchors[idx]) then
   raise exception 'Check orchard account patch %',idx;
  end if;
  body:=replace(body,anchors[idx],patches[idx]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Unexpected permissions change';end if;
end
$citrus$;

-- coast-compat
-- After Citrus. Older Cove tabs render a six-plant row via bed.grades[0..5].
-- Add a view of the next row to the full reply only. The stored cells, their
-- clocks, planting validation, receipts and all payouts stay authoritative.
do $coastal_reply$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb;
 anchor constant text:=$old$ return extras||jsonb_build_object('student',student,'now',tm,'previous',previous,'data',s||jsonb_build_object('coins',wallet,'visitor',visitor,'garden',garden));$old$;
 projection constant text:=$new$ -- Coastal reply v1
 if jsonb_typeof(s#>'{cove,beds}')='object' then
  declare
   compat_bed record; compat_next jsonb; compat_start int; compat_rounds int; compat_grades jsonb;
  begin
   for compat_bed in select b.key,b.value from jsonb_each(s#>'{cove,beds}') as b
                      where jsonb_typeof(b.value->'cells')='array' loop
    -- Use the earliest occupied row. Blank places need a harmless tint in
    -- the old renderer, never extra plants or stock in the saved bed.
    select a.cell,((a.pos-1)/6)::int*6 into compat_next,compat_start
    from jsonb_array_elements(compat_bed.value->'cells') with ordinality as a(cell,pos)
    where jsonb_typeof(a.cell)='object'
    order by (a.cell->>'due')::bigint,a.pos limit 1;
    compat_rounds:=greatest(1,least(3,coalesce((compat_next->>'rounds')::int,1)));
    select jsonb_agg(coalesce(compat_bed.value->'cells'->(compat_start+u.slot%6)->'grades'->(u.slot/6),'0'::jsonb)
                     order by u.slot) into compat_grades
    from generate_series(0,compat_rounds*6-1) as u(slot);
    s:=jsonb_set(s,array['cove','beds',compat_bed.key],compat_bed.value||jsonb_build_object(
      'grades',compat_grades,'rounds',compat_rounds,'auto',coalesce(compat_next->'auto','false'::jsonb)));
   end loop;
  end;
 end if;
$new$;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Coastal reply v1')>0 then return;end if;
 if strpos(src,'-- Terrace citrus v1')=0 or strpos(src,'-- Glimmerfen v1')=0
    or length(body)-length(replace(body,anchor,''))<>length(anchor) then
  raise exception 'Expected the current full game reply after Glimmerfen and Citrus';
 end if;
 execute replace(body,anchor,projection||anchor);
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Changed grants';end if;
end $coastal_reply$;

do $verify$
begin
 if not exists (select 1 from pg_catalog.pg_proc
           where oid='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure
           and md5(prosrc)='636f970de13cdf360e299d994dc07d1e'
           and length(prosrc)=124902 and prosecdef and proconfig=array['search_path=""']) then
  raise exception 'Farm update verification failed';
 end if;
end $verify$;
