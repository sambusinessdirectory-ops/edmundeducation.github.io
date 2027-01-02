-- Eddy's Farm 12.28.0. Extend the existing signed ledger in one transaction.
-- Accept only the known previous and final versions. Check each patch's grants.
-- No backfill. Lobby IDs are allocated on a signed player's first lobby request.
set local lock_timeout='4s';
do $check$
declare w record;
begin
 select md5(prosrc) as sig,proconfig,prosecdef into strict w from pg_catalog.pg_proc
 where oid='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 if w.sig not in ('636f970de13cdf360e299d994dc07d1e','2c5505e0baff095ce514a0bc8dd6b917')
    or not w.prosecdef or w.proconfig is distinct from array['search_path=""'] then
  raise exception 'Expected the verified 12.23 or Starlit Coast wallet';
 end if;
 if exists(select 1 from pg_catalog.pg_proc where oid=to_regprocedure('public.eddy_farm1(uuid,jsonb)') and md5(prosrc)<>'94fe5e930cc6c35bebd4f7378f661aa9') then
  raise exception 'A different Farm 1 lobby is installed';
 end if;
end $check$;

-- pizzeria
-- Apply to the existing authenticated account after the citrus release.
-- The main transaction handles account identity, locks, revisions and receipts.
-- Score from the same integer trace as pizza-score.js, never a client amount.
do $pizzeria$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb;
 marker constant text:='   elsif act in (''groveStart'',''grovePack'') then';
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Treehouse pizza v1')>0 then return;end if;
 if strpos(src,'-- Terrace citrus v1')=0 or length(src)-length(replace(src,marker,''))<>length(marker) then
  raise exception 'Check the orchard release before adding pizza service';
 end if;
 body:=replace(body,marker,$patch$   elsif act in ('pizzaStart','pizzaServe') then
    -- Treehouse pizza v1
    declare
     pz jsonb:=s->'pizzeria'; pz_recipe jsonb; pz_row jsonb; pz_prior jsonb;
     pz_moves jsonb:=p_action->'placements'; pz_bake jsonb:=p_action->'flame'; pz_lines jsonb:=p_action->'angles';
     pz_limit int:=case when s#>>'{cove,hollow,rope}'='true' then 34 when s#>>'{cove,open}'='true' then 25 else 20 end;
     pz_seen integer[]:='{}'; pz_angles integer[]:='{}';
     pz_n int; pz_l int; pz_k int; pz_slot int; pz_amount int; pz_half int;
     pz_x int; pz_z int; pz_id int; pz_side int; pz_count int; pz_good int;
     pz_left boolean; pz_right boolean; pz_qty int:=0; pz_accuracy int:=0; pz_goal int:=0;
     pz_hot int; pz_cold int; pz_turn int; pz_face int; pz_shade int; pz_gap int; pz_err int:=0; pz_score int;
    begin
     if s->'terraces' is distinct from 'true'::jsonb then raise exception 'Unlock Sunrise Terraces first';end if;
     if act='pizzaStart' then
      pz_recipe:=p_action->'recipe';
      if p_action-array['kind','recipe','slices']::text[]<>'{}' or jsonb_typeof(pz_recipe) is distinct from 'array'
       or jsonb_typeof(p_action->'slices') is distinct from 'number' or p_action->>'slices' not in ('4','6','8','10')
       or jsonb_array_length(pz_recipe) not in (2,3) then raise exception 'Check this pizza order';end if;
      for pz_l in 0..jsonb_array_length(pz_recipe)-1 loop
       pz_row:=pz_recipe->pz_l;
       if pz_row::text !~ '^\[[0-9]{1,2}, (0|1|-1), [234]\]$' then raise exception 'Check recipe';end if;
       pz_id:=(pz_row->>0)::int;
       if pz_id>=pz_limit or pz_id=any(pz_seen) or (pz_row->>1<>'0' and pz_row->>2='4') then raise exception 'Check topping';end if;
       pz_seen:=array_append(pz_seen,pz_id);
      end loop;
      pz:=jsonb_build_object('ticket',rev+1,'started',tm,'slices',p_action->'slices','recipe',pz_recipe);
     else
      if pz->'ticket' is null or pz?'score' or p_action->'ticket' is distinct from pz->'ticket'
        or p_action-array['kind','ticket','placements','flame','angles']::text[]<>'{}'
        or jsonb_typeof(pz_moves) is distinct from 'array' or jsonb_array_length(pz_moves)>16
        or jsonb_typeof(pz_bake) is distinct from 'array' or pz_bake::text !~ '^\[[0-9]{1,5}, [0-9]{1,5}\]$'
        or jsonb_typeof(pz_lines) is distinct from 'array' or jsonb_array_length(pz_lines)<>(pz->>'slices')::int/2
       then raise exception 'Check this pizza ticket';end if;
      pz_recipe:=pz->'recipe';
      pz_face:=(pz_bake->>0)::int;pz_turn:=(pz_bake->>1)::int;
      pz_hot:=(131*greatest(pz_face,pz_turn)+69*least(pz_face,pz_turn)+50)/100;
      pz_cold:=(69*greatest(pz_face,pz_turn)+131*least(pz_face,pz_turn)+50)/100;
      if pz_hot>16402 or tm-(pz->>'started')::bigint<3500+pz_face+pz_turn then raise exception 'Check oven time';end if;
      pz_shade:=case when pz_hot>=16400 or pz_cold<4000 then 0 when pz_cold>=11600 then 30 else (24*pz_cold+5800)/11600 end;
      -- Opposite sectors have the same area. A gap counts twice in a complete disc.
      pz_n:=jsonb_array_length(pz_lines);
      for pz_l in 0..pz_n-1 loop
       if (pz_lines->pz_l)::text !~ '^[0-9]{1,4}$' or (pz_lines->>pz_l)::int>=1800 then raise exception 'Check cutter';end if;
       pz_angles:=array_append(pz_angles,(pz_lines->>pz_l)::int);
      end loop;
      select array_agg(v order by v) into pz_angles from unnest(pz_angles) a(v);
      for pz_l in 1..pz_n loop
       pz_gap:=coalesce(pz_angles[pz_l+1],pz_angles[1]+1800)-pz_angles[pz_l];
       if pz_gap<40 then raise exception 'Cuts too close';end if;
       pz_err:=pz_err+abs(pz_gap*pz_n-1800);
      end loop;
      for pz_l in 0..jsonb_array_length(pz_moves)-1 loop
       pz_row:=pz_moves->pz_l;
       if pz_row::text !~ '^\[[012], -?[0-9]{1,3}, -?[0-9]{1,3}\]$' or (pz_row->>0)::int>=jsonb_array_length(pz_recipe)
         then raise exception 'Check pizza topping';end if;
       pz_x:=(pz_row->>1)::int;pz_z:=(pz_row->>2)::int;
       if pz_x*pz_x+pz_z*pz_z>688*688 then raise exception 'Keep toppings on the pizza';end if;
       for pz_k in 0..pz_l-1 loop
        pz_prior:=pz_moves->pz_k;
        if (pz_x-(pz_prior->>1)::int)^2+(pz_z-(pz_prior->>2)::int)^2<222*222 then raise exception 'Move toppings apart';end if;
       end loop;
      end loop;
      for pz_l in 0..jsonb_array_length(pz_recipe)-1 loop
       pz_side:=(pz_recipe->pz_l->>1)::int;pz_amount:=(pz_recipe->pz_l->>2)::int;
       pz_left:=false;pz_right:=false;pz_count:=0;pz_good:=0;
       for pz_slot in 0..jsonb_array_length(pz_moves)-1 loop
        pz_row:=pz_moves->pz_slot;
        if (pz_row->>0)::int=pz_l then
         pz_x:=(pz_row->>1)::int;
         pz_left:=pz_left or pz_x< -35;pz_right:=pz_right or pz_x>35;
         pz_count:=pz_count+1;
         if pz_side*pz_x>=65 then pz_good:=pz_good+1;end if;
        end if;
       end loop;
       pz_goal:=pz_goal+pz_amount;
       pz_half:=greatest(0,pz_amount-abs(pz_amount-pz_count));
       pz_qty:=pz_qty+pz_half;
       pz_accuracy:=pz_accuracy+case when pz_side<>0 then least(pz_half,pz_good) when pz_left and pz_right then pz_half else 0 end;
      end loop;
      pz_score:=((12*pz_qty+28*pz_accuracy)*2+pz_goal)/(2*pz_goal)+pz_shade+greatest(0,30-(30*pz_err+900)/1800);
      pz:=jsonb_set(pz,'{score}',to_jsonb(pz_score));
      if not keeper then gold:=gold+pz_score;end if;
     end if;
     s:=jsonb_set(s,'{pizzeria}',pz);
    end;
$patch$||marker);
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Unexpected permissions change';end if;
end
$pizzeria$;

-- bell-timing
-- Apply after the existing summit race. No changes to the account schema,
-- ownership, rivals, race tickets, receipts, daily cap or award amount.
do $timing$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Timed summit holds v2')>0 then return;end if;
 if strpos(src,'-- Summit bells v1')=0 then raise exception 'Expected the summit race';end if;
 foreach edit slice 1 in array array[
  [$o$if abs(cr_tap)%1570 not between 860 and 1429$o$,
   $n$if abs(cr_tap)%1350 not between 740 and 1019$n$],
  [$o$cr_steps:=cr_steps+1;cr_ms:=cr_tap+614;$o$,
   $n$-- Timed summit holds v2
        if cr_tap%1550 not between 410 and 1259 then raise exception 'Check short reach';end if;
        cr_steps:=cr_steps+1;cr_ms:=cr_tap+614;$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then
   raise exception 'Unexpected wallet near %',left(edit[1],80);
  end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $timing$;

-- bell-prizes
-- Apply after release-bell-timing.sql. Keep verified times, tickets and daily
-- receipt count. The wallet calculates the place from the replay.
do $prizes$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 old_rule constant text:='if cr_rank=1 and cr_count<3 then paid:=100;';
 new_rule constant text:='if cr_count<3 then paid:=(6-cr_rank)*100; -- Summit prizes v3'||chr(10);
 body text; src text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Summit prizes v3')>0 then return;end if;
 if strpos(src,'-- Timed summit holds v2')=0 or length(body)-length(replace(body,old_rule,''))<>length(old_rule)
 then raise exception 'Expected timed summit race with original payout';end if;
 execute replace(body,old_rule,new_rule);
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $prizes$;

-- surf-islands
-- Local staging only. Apply after the Cloudcrest and Summit prizes releases.
-- Keep the existing farm transaction, replay protection, inventory and chest rewards.
do $surf$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 body text; src text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Surf islands v1')>0 then return;end if;
 if strpos(src,'-- Summit prizes v3')=0 then raise exception 'Expected Summit prizes v3';end if;
 foreach edit slice 1 in array array[
  [$o$select jsonb_agg(num order by random()) into cc_rows from generate_series(0,9) num;$o$,
   $n$-- Surf islands v1
      select jsonb_agg(num order by random()) into cc_rows from generate_series(0,11) num;$n$],
  [$o$or (bd->>'wave') !~ '^[0-9]$'$o$,$n$or (bd->>'wave') !~ '^([0-9]|1[01])$'
       or (bd->>'wave')::int>=jsonb_array_length(cc_store->'deck')$n$],
  [$o$      bp:=jsonb_set(bp,'{surf}',cc_store||jsonb_build_object('last',bd->'wave','at',tm));$o$,
   $n$      cc_count:=case when bp->>'waveDay'=bond_day::text then coalesce((bp->>'waveAmber')::int,0) else 0 end;
      paid:=least(paid,greatest(0,500-cc_count));
      bp:=bp||jsonb_build_object('waveDay',bond_day,'waveAmber',cc_count+paid,
       'surf',cc_store||jsonb_build_object('last',bd->'wave','at',tm,'paid',paid));
     elsif bkey='survey' then
      if (cove_data->'boats' is distinct from 'true'::jsonb and bp->'surf' is null)
       or bd-array['chart','sites']<>'{}'::jsonb or jsonb_typeof(bd->'chart') is distinct from 'number'
       or (bd->>'chart') !~ '^[0-9]{1,10}$' or (bd->>'chart')::bigint>=2147483646
       or jsonb_typeof(bd->'sites') is distinct from 'array' or jsonb_array_length(bd->'sites') not between 1 and 32
       then raise exception 'Check sea chart';end if;
      mw_trip:=bp->'trip';
      if mw_trip->>'day' is distinct from bond_day::text then
       mw_trip:=jsonb_build_object('id',floor(random()*900000000)::int+1,'chart',bd->'chart','day',bond_day,'sites','{}'::jsonb);
      elsif mw_trip->'chart' is distinct from bd->'chart' then raise exception 'Check sea chart';end if;
      cc_count:=coalesce((bp->>'emptyIsles')::int,0);
      for mw_site in select value from jsonb_array_elements_text(bd->'sites') loop
       if mw_site is null or length(mw_site)>42 or mw_site !~ '^-?[0-9]{1,16}:-?[0-9]{1,16}:[0-9]+$'
        then raise exception 'Check island';end if;
       if not ((mw_trip->'sites') ? mw_site) then
        if cc_count>=3 or random()<.35 then cc_count:=0;else cc_count:=cc_count+1;end if;
        mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],to_jsonb(case when cc_count=0 then -2 else 0 end));
       end if;
      end loop;
      bp:=bp||jsonb_build_object('trip',mw_trip,'emptyIsles',cc_count);$n$],
  [$o$if cove_data->'boats' is distinct from 'true'::jsonb or bd-array['trip','site']<>'{}'::jsonb or$o$,
   $n$if (cove_data->'boats' is distinct from 'true'::jsonb and (bp->'surf' is null or mw_trip->'chart' is null))
       or bd-array['trip','site']<>'{}'::jsonb or$n$],
  [$o$if bd->'trip'='0'::jsonb and bkey='land' then$o$,$n$if bd->'trip'='0'::jsonb and bkey='land' then
       if cove_data->'boats' is distinct from 'true'::jsonb or mw_trip->>'day'=bond_day::text then raise exception 'Check voyage ticket';end if;$n$],
  [$o$if not ((mw_trip->'sites') ? mw_site) then
        cc_count:=coalesce((bp->>'emptyIsles')::int,0);$o$,
   $n$if mw_trip->'sites'->mw_site='-2'::jsonb then
        mw_trip:=jsonb_set(mw_trip,array['sites',mw_site],to_jsonb(tm));
       elsif not ((mw_trip->'sites') ? mw_site) then
        if mw_trip ? 'chart' then raise exception 'Survey this island first';end if;
        cc_count:=coalesce((bp->>'emptyIsles')::int,0);$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected sea wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $surf$;

-- teahouse
-- Local staging. Apply after Summit prizes v3 in either order with Surf islands v1.
-- Keep the existing row lock, revision, request receipts and clock. Tea actions
-- only spend actual fruit, leaves, preserves and pressed tea from this account.
do $teahouse$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 marker constant text:='     elsif h_verb=''chip'' then';
 body text; src text; flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Cloudcrest tea house v1')>0 then return;end if;
 if strpos(src,'-- Summit prizes v3')=0 or length(body)-length(replace(body,marker,''))<>length(marker)
 then raise exception 'Expected Summit prizes and one hollow workshop';end if;
 body:=replace(body,marker,$new$
     elsif h_verb='tea' then
      -- Cloudcrest tea house v1
      declare
       th jsonb:='{"beds":{},"bins":{},"racks":{},"goods":{},"shelf":{},"discs":{},"labels":{}}'::jsonb||coalesce(h_house->'tea','{}');
       th_serial bigint:=coalesce((th->>'serial')::bigint,0);
       th_act text:=split_part(h_key,'x',1);
       th_i text:=substr(th_act,2,1);
       th_j text:=substr(th_act,3,1);
       th_k text:=substr(th_act,4,1);
       th_row text; th_source text; th_kind text;
       th_batch jsonb; th_cost jsonb; th_part jsonb; th_qty bigint;
       th_minutes constant int[]:=array[24,36,32,40,34,20,15,45];
       th_recipe constant int[]:=array[6,2,8,3,5,0];
       th_drying constant int[]:=array[240,120,180,90,45,30];
      begin
       if h_house->'summit' is distinct from 'true'::jsonb or h_house->'rope' is distinct from 'true'::jsonb
        then raise exception 'Climb to Cloudcrest first';end if;
       if length(item)>=32 or h_key is distinct from th_act||'x'||th_serial::text
        then raise exception 'Check the latest tea house supplies';end if;
       if th_act='roots' then
        th:=jsonb_set(th,'{roots}','true');
       elsif th_act ~ '^g[0-7]$' then
        if (th->'beds') ? th_i then raise exception 'This bed is growing';end if;
        th:=jsonb_set(th,array['beds',th_i],to_jsonb(tm+60000::bigint*th_minutes[th_i::int+1]));
       elsif th_act ~ '^h[0-7]$' then
        if coalesce((th->'beds'->>th_i)::bigint,0) not between 1 and tm then raise exception 'Wait for the leaves to ripen';end if;
        th:=jsonb_set(th #- array['beds',th_i],array['bins',th_i],to_jsonb(coalesce((th->'bins'->>th_i)::bigint,0)+6));
       elsif th_act ~ '^f[0-5][0-5]$' then
        th_source:=th_recipe[th_i::int+1]::text;
        if th_i='5' and coalesce((h_house->'fruit'->>'0')::bigint,0)=0 then th_source:='1';end if;
        th_qty:=coalesce((h_house->'fruit'->>th_source)::bigint,0);
        if th_qty<1 or (th->'racks') ? th_j then raise exception 'Check fruit and drying rack';end if;
        h_house:=jsonb_set(h_house,array['fruit',th_source],to_jsonb(th_qty-1));
        th_batch:=jsonb_build_object('kind',th_i::int,'start',tm,'ready',tm+60000::bigint*th_drying[th_i::int+1]);
        th:=jsonb_set(th,array['racks',th_j],th_batch);
       elsif th_act ~ '^c[0-5]$' then
        th_batch:=th->'racks'->th_i;
        if (th_batch->>'ready') is null or (th_batch->>'ready')::bigint>tm then raise exception 'Check the drying rack';end if;
        th_kind:=th_batch->>'kind';
        th:=jsonb_set(th #- array['racks',th_i],array['goods',th_kind],to_jsonb(coalesce((th->'goods'->>th_kind)::bigint,0)+1));
       elsif th_act ~ '^p[0-4][0-3]$' then
        th_qty:=coalesce((th->'bins'->>th_i)::bigint,0);
        if th_qty<3 or (th->'shelf') ? th_j then raise exception 'Check leaves and drying shelf';end if;
        th:=jsonb_set(th,array['bins',th_i],to_jsonb(th_qty-3));
        th:=jsonb_set(th,array['shelf',th_j],jsonb_build_object('kind',th_i::int,'start',tm,'ready',tm+7200000));
       elsif th_act ~ '^w[0-3]$' then
        th_batch:=th->'shelf'->th_i;
        if (th_batch->>'ready') is null or (th_batch->>'ready')::bigint>tm then raise exception 'Check the drying shelf';end if;
        th_kind:=th_batch->>'kind';
        th:=jsonb_set(th #- array['shelf',th_i],array['discs',th_kind],to_jsonb(coalesce((th->'discs'->>th_kind)::bigint,0)+3));
        th:=jsonb_set(th,array['labels',th_kind],th_batch->'start');
       elsif th_act ~ '^(t[0-5]|d[0-4])[0567][0-59]$' then
        th_row:=case when left(th_act,1)='d' then 'discs' else 'bins' end;
        th_cost:=jsonb_build_array(jsonb_build_array(th_row,case when th_i='5' then '0' else th_i end));
        if th_j<>'0' then th_cost:=th_cost||jsonb_build_array(jsonb_build_array('bins',th_j));end if;
        if th_k<>'9' then th_cost:=th_cost||jsonb_build_array(jsonb_build_array('goods',th_k));end if;
        for th_part in select value from jsonb_array_elements(th_cost) loop
         th_qty:=coalesce((th->(th_part->>0)->>(th_part->>1))::bigint,0);
         if th_qty<1 then raise exception 'Check tea and accompaniments';end if;
         th:=jsonb_set(th,array[th_part->>0,th_part->>1],to_jsonb(th_qty-1));
        end loop;
        th:=jsonb_set(th,'{served}',to_jsonb(coalesce((th->>'served')::bigint,0)+1));
       else raise exception 'Check tea house activity';
       end if;
       h_house:=jsonb_set(h_house,'{tea}',jsonb_set(th,'{serial}',to_jsonb(th_serial+1)));
      end;
$new$||marker);
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags
 then raise exception 'Changed grants';end if;
end $teahouse$;

-- handheld
-- Run after the Tideway wallet. Use the same locked, receipted transaction
-- as the bicycle. No extra tables, grants or storage for photos.
do $handheld$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text; body text; flags jsonb; edit text[];
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,body,flags from pg_catalog.pg_proc
 where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if strpos(src,'-- Handheld v1')>0 then return;end if;
 foreach edit slice 1 in array array[
  [$o$ -- Tideway v1$o$,$n$ -- Tideway v1
 -- Handheld v1
 hand_price int; hand_kit jsonb;$n$],
  [$o$when c_operation in ('unlock','fleet','wheel')$o$,$n$when c_operation='handheld' then array['key','fee']
     when c_operation in ('unlock','fleet','wheel')$n$],
  [$o$    if c_operation='wheel' then$o$,$n$    if c_operation='handheld' then
     hand_kit:=coalesce(cove_data->'handKit','{}'::jsonb);
     hand_price:=case item when 'camera' then 1000 when 'gold' then 120 when 'silver' then 150 when 'rose' then 180 when 'aurora' then 240 end;
     if hand_price is null or hand_kit ? item or jsonb_typeof(hand_kit)<>'object'
        or p_action->'fee' is distinct from to_jsonb(hand_price) or (not keeper and gold<hand_price) then
       raise exception 'Check equipment purchase';
     end if;
     if not keeper then gold:=gold-hand_price;end if;
     cove_data:=jsonb_set(cove_data,'{handKit}',hand_kit||jsonb_build_object(item,true));
    elsif c_operation='wheel' then$n$]
 ] loop
  if length(body)-length(replace(body,edit[1],''))<>length(edit[1]) then raise exception 'Unexpected wallet near %',left(edit[1],80);end if;
  body:=replace(body,edit[1],edit[2]);
 end loop;
 execute body;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target) is distinct from flags then raise exception 'Changed grants';end if;
end $handheld$;

-- Private, optional Farm 1 lobby

create table if not exists eddie_farm.online_ids (
 realm text not null check(realm in ('school','free','owner')),
 player uuid not null,
 school uuid generated always as (case when realm='school' then player end) stored references public.flashcard_students(id) on delete cascade,
 visitor uuid generated always as (case when realm='free' then player end) stored references auth.users(id) on delete cascade,
 keeper uuid generated always as (case when realm='owner' then player end) stored references eddie_farm.keeper_farms(id) on delete cascade,
 handle text collate "C" not null check(handle ~ '^[A-Za-z][A-Za-z0-9_]{2,15}$'),
 original boolean not null,
 selected boolean not null,
 primary key(realm,player,handle)
);
create unique index if not exists farm1_names on eddie_farm.online_ids(lower(handle));
create unique index if not exists farm1_primary on eddie_farm.online_ids(realm,player) where original;
create unique index if not exists farm1_selected on eddie_farm.online_ids(realm,player) where selected;

-- One latest position per signed account. No movement history. Losing these
-- rows on a database restart is safe. A session can be replaced on a new tab.
create unlogged table if not exists eddie_farm.farm1_room (
 realm text not null,player uuid not null,handle text collate "C" not null,
 ticket uuid not null,seq integer not null,seen timestamptz not null,
 x integer not null,z integer not null,yaw integer not null,hero integer not null,
 primary key(realm,player),
 foreign key(realm,player,handle) references eddie_farm.online_ids(realm,player,handle) on delete cascade
);
alter table eddie_farm.online_ids enable row level security;
alter table eddie_farm.farm1_room enable row level security;
revoke all on eddie_farm.online_ids,eddie_farm.farm1_room from public,anon,authenticated,service_role;

create or replace function eddie_farm.ensure_online_id(r text,p uuid)
returns void language plpgsql set search_path='' as $fn$
begin
 -- Generated names are random and independent of the account UUID. Avoid
 -- pre-allocating names that could collide with a later custom choice.
 loop
  if exists(select 1 from eddie_farm.online_ids where realm=r and player=p and original) then return;end if;
  insert into eddie_farm.online_ids(realm,player,handle,original,selected)
   values(r,p,'Fern_'||left(replace(gen_random_uuid()::text,'-',''),10),true,true)
   on conflict do nothing;
  if found then return;end if;
 end loop;
end $fn$;

revoke all on function eddie_farm.ensure_online_id(text,uuid) from public,anon,authenticated,service_role;

-- Use the RPC's lazy assignment. Do not change school or Auth registration.
-- Only this RPC is public. Reauthenticate each call, including movement.
-- Null tokens use the signed email identity. Other logins use the same
-- expiring keeper sessions and student resolver as honeybridge().
create or replace function public.eddy_farm1(p_token uuid,p_action jsonb)
returns jsonb language plpgsql security definer set search_path='' as $fn$
declare
 r text; p uuid; op text:=p_action->>'op'; h text:=p_action->>'id'; current_id text;
 t uuid; counter int; u int; v int; turn int; model int; previous eddie_farm.farm1_room%rowtype;
 stamp timestamptz; expiry timestamptz; people jsonb;
begin
 if p_token is null then
  r:='free';p:=auth.uid();
  if not exists(select 1 from auth.users where id=p and email_confirmed_at is not null and email is not null
     and deleted_at is null and (banned_until is null or banned_until<now())) then
   raise insufficient_privilege using message='Sign in again';
  end if;
 else
  select k.id into p from eddie_farm.keeper_sessions s join eddie_farm.keeper_farms k on k.id=s.owner_id
   where k.enabled and s.fingerprint=sha256(uuid_send(p_token)) and s.expires_at>clock_timestamp();
  if found then r:='owner';
  else
   r:='school';
   begin p:=eddie_farm.student_id(p_token);
   exception when raise_exception then raise insufficient_privilege using message='Sign in again';end;
   if p is null then raise insufficient_privilege using message='Sign in again';end if;
  end if;
 end if;
 if jsonb_typeof(p_action) is distinct from 'object' or octet_length(p_action::text)>320 or
   op is null or op not in ('ids','create','switch','join','move','leave') then raise exception 'Invalid lobby action';end if;

 -- Serialise changes for one account without locking its farm or wallet.
 perform 1 from eddie_farm.online_ids where realm=r and player=p and original for update;
 if not found then perform eddie_farm.ensure_online_id(r,p);end if;
 select handle into strict current_id from eddie_farm.online_ids where realm=r and player=p and selected;
 if op in ('ids','create','switch') then
  if (p_action-'op'-'id')<>'{}' or (op='ids' and p_action?'id') then raise exception 'Invalid ID request';end if;
  if op='create' then
   if jsonb_typeof(p_action->'id') is distinct from 'string' or h collate "C" !~ '^[A-Za-z][A-Za-z0-9_]{2,15}$'
     or lower(h collate "C") ~ '^(fern_|admin|moderator|support|staff|system)' then return '{"error":"invalid"}';end if;
   if (select count(*) from eddie_farm.online_ids where realm=r and player=p)>=6 then return '{"error":"limit"}';end if;
   insert into eddie_farm.online_ids(realm,player,handle,original,selected)
    values(r,p,h,false,false) on conflict do nothing;
   if not found then return '{"error":"taken"}';end if;
  end if;
  if op in ('switch','create') and h is distinct from current_id then
   if not exists(select 1 from eddie_farm.online_ids where realm=r and player=p and handle=h) then return '{"error":"missing"}';end if;
   delete from eddie_farm.farm1_room where realm=r and player=p;
   update eddie_farm.online_ids set selected=false where realm=r and player=p and selected;
   update eddie_farm.online_ids set selected=true where realm=r and player=p and handle=h;
   current_id:=h;
  end if;
  return jsonb_build_object('selected',current_id,'ids',(select jsonb_agg(handle order by original desc,handle)
    from eddie_farm.online_ids where realm=r and player=p));
 end if;

 if jsonb_typeof(p_action->'ticket') is distinct from 'string' then raise exception 'Missing session';end if;
 t:=(p_action->>'ticket')::uuid;
 if op='leave' then
  if (p_action-'op'-'ticket')<>'{}' then raise exception 'Invalid leave';end if;
  delete from eddie_farm.farm1_room where realm=r and player=p and ticket=t;
  return '{"left":true}';
 end if;
 if p_action-array['op','ticket','id','seq','x','z','yaw','hero']<>'{}' or exists(
   select 1 from unnest(array['seq','x','z','yaw','hero']) f
    where jsonb_typeof(p_action->f) is distinct from 'number' or p_action->>f !~ '^-?[0-9]{1,9}$'
 ) then raise exception 'Invalid pose';end if;
 if h is distinct from current_id then return '{"error":"changed"}';end if;
 -- Centimetres on Farm 1, hundredths of a radian, and an existing cast index.
 counter:=(p_action->>'seq')::int;u:=(p_action->>'x')::int;v:=(p_action->>'z')::int;
 turn:=(p_action->>'yaw')::int;model:=(p_action->>'hero')::int;
 if counter<0 or u not between -4172 and 4172 or v not between -3859 and 4083
  or turn not between -315 and 315 or model not between 0 and 4 then raise exception 'Outside Farm 1';end if;

 -- Only admissions need the shared capacity lock. An expired entry cannot
 -- bypass the limit via a late movement packet. Rejoin with a new ticket.
 if op='join' then perform pg_advisory_xact_lock(529117102,1);end if;
 stamp:=clock_timestamp();expiry:=stamp-interval '12 seconds';
 if op='join' then
  delete from eddie_farm.farm1_room where seen<expiry;
  if (select count(*) from eddie_farm.farm1_room where (realm,player)<>(r,p))>=12 then return '{"error":"full"}';end if;
  insert into eddie_farm.farm1_room values(r,p,h,t,counter,stamp,u,v,turn,model)
   on conflict(realm,player) do update set handle=h,ticket=t,seq=counter,seen=stamp,x=u,z=v,yaw=turn,hero=model;
 else
  select * into previous from eddie_farm.farm1_room where realm=r and player=p for update;
  if not found or previous.ticket<>t then return '{"error":"ended"}';end if;
  if previous.seen<expiry then return '{"error":"expired"}';end if;
  if counter>previous.seq and stamp-previous.seen>=interval '80 milliseconds'
    and ((u,v,turn,model)<>(previous.x,previous.z,previous.yaw,previous.hero) or stamp-previous.seen>=interval '2 seconds') then
   update eddie_farm.farm1_room set seq=counter,seen=stamp,x=u,z=v,yaw=turn,hero=model where realm=r and player=p;
  end if;
 end if;
 -- Never serialize a complete table row, session or account identifier.
 select coalesce(jsonb_agg(jsonb_build_object('id',handle,'x',x,'z',z,'yaw',yaw,'hero',hero) order by handle),'[]')
 into people from eddie_farm.farm1_room where seen>=expiry and (realm,player)<>(r,p);
 return jsonb_build_object('peers',people);
end $fn$;
revoke all on function public.eddy_farm1(uuid,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.eddy_farm1(uuid,jsonb) to anon,authenticated;
notify pgrst,'reload schema';

do $verify$
begin
 if not exists (select 1 from pg_catalog.pg_proc
      where oid='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure
        and md5(prosrc)='2c5505e0baff095ce514a0bc8dd6b917' and length(prosrc)=137880 and prosecdef and proconfig=array['search_path=""']) then
  raise exception 'Farm update verification failed';
 end if;
 if not exists (select 1 from pg_catalog.pg_proc
      where oid='public.eddy_farm1(uuid,jsonb)'::regprocedure
        and md5(prosrc)='94fe5e930cc6c35bebd4f7378f661aa9' and prosecdef and proconfig=array['search_path=""']) then
  raise exception 'Lobby verification failed';
 end if;
 if exists(select 1 from pg_catalog.pg_class where oid in ('eddie_farm.online_ids'::regclass,'eddie_farm.farm1_room'::regclass)
     and (not relrowsecurity or has_table_privilege('anon',oid,'SELECT,UPDATE,INSERT,DELETE') or has_table_privilege('authenticated',oid,'SELECT,UPDATE,INSERT,DELETE'))) then
  raise exception 'Unexpected access to private lobby data';
 end if;
end $verify$;
