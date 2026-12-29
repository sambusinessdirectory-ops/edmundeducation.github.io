-- Apple Catch for Golden Harvest. Keep the existing single-account lock,
-- revision, receipt, ownership checks, routes and permissions.
do $apples$
declare
 target constant regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 src text;
 marker constant text:='   elsif act=''rescue'' then';
 definition text;
 flags jsonb;
begin
 select prosrc,pg_get_functiondef(oid),jsonb_build_array(proowner,proacl,proconfig,prosecdef)
 into strict src,definition,flags
 from pg_catalog.pg_proc where oid=target and prosecdef and proconfig @> array['search_path=""'];
 if position('-- Orchard blanket v2' in src)>0 then return;end if;
 if md5(src)<>'7088e8dde11def0bec995046d1b37778' or
    length(src)-length(replace(src,marker,''))<>length(marker) then
   raise exception 'Expected Golden Harvest';
 end if;
 definition:=replace(definition,marker,$new$   elsif act='appleCatch' then
    -- Orchard blanket v2
    declare
     plays integer:=case when s->'appleCatch'->>'day'=bond_day::text
       then coalesce((s->'appleCatch'->>'used')::int,0) else 0 end;
    begin
     if bond_day is null or not coalesce(s->'farmBook' ? 'v6',false) or plays not in (0,1)
       or p_action is distinct from jsonb_build_object('kind','appleCatch','day',bond_day::text,'round',plays+1) then
       raise exception 'Check today’s orchard rounds';
     end if;
     s:=jsonb_set(s,'{appleCatch}',jsonb_build_object('day',bond_day,'used',plays+1,
        'started',tm,'seed',floor(random()*2147483646)::bigint+1));
    end;
   elsif act='applePack' then
    -- Resolve the same landing positions as apple-round.js. Never accept a
    -- submitted score, fruit grade or quantity. The last throw can cross midnight.
    declare
     run jsonb:=s->'appleCatch'; moves jsonb:=p_action->'trace';
     seed_value bigint:=(run->>'seed')::bigint;
     wave int; pattern int; code int; centre int; radius int; spot int; towards int;
     hit boolean; damage boolean; regular int:=0; argent int:=0; gilded int:=0;
    begin
     if seed_value is null or run ? 'packed' or tm-(run->>'started')::bigint<62000
       or jsonb_typeof(moves) is distinct from 'array' or jsonb_array_length(moves)<>51
       or p_action is distinct from jsonb_build_object('kind','applePack','started',run->'started','trace',moves) then
       raise exception 'Check this round';
     end if;
     for wave in 0..50 loop
      if jsonb_typeof(moves->wave)<>'number' or (moves->>wave) !~ '^[0-9]{1,6}$' then raise exception 'Check catches';end if;
      code:=(moves->>wave)::int;
      centre:=code/200-348;radius:=code%200;
      if abs(centre)>348 or radius<74 or radius>182 then raise exception 'Check catches';end if;
      radius:=radius+4;
      seed_value:=(seed_value*16807)%2147483647;
      spot:=seed_value%697-348;pattern:=wave%10;towards:=case when spot>0 then -1 else 1 end;
      hit:=abs(centre-spot)<=radius;
      if wave=50 then gilded:=hit::int;
      elsif wave=7 then argent:=hit::int;
      elsif pattern in (3,7) then
       if hit then
        if regular>0 then regular:=regular-1;else argent:=0;end if;
       end if;
       if wave>=14 and abs(centre-spot-towards*205)<=radius then regular:=regular+1;end if;
      elsif pattern in (2,8) or (pattern=5 and wave>=33) then
       spot:=greatest(-244,least(244,spot));
       regular:=regular+(abs(centre-spot+109)<=radius)::int+(abs(centre-spot-109)<=radius)::int;
      else
       regular:=regular+hit::int;
       damage:=(pattern=6 and wave>=10 and abs(centre-spot-towards*148)<=radius)
         or (pattern=9 and wave>=25 and abs(centre-spot-towards*152)<=radius);
       if damage then
        if regular>0 then regular:=regular-1;else argent:=0;end if;
       end if;
      end if;
     end loop;
     garden:=jsonb_set(garden,'{bag,3}',to_jsonb((garden->'bag'->>3)::bigint+regular));
     foreach q_label in array array['silver','gold'] loop
      if (q_label='silver' and argent=1) or (q_label='gold' and gilded=1) then
       quality:=jsonb_set(quality,array[q_label],coalesce(quality->q_label,'{}'::jsonb)||
        jsonb_build_object('12',coalesce((quality->q_label->>'12')::bigint,0)+1));
      end if;
     end loop;
     s:=jsonb_set(s,'{appleCatch}',(run-'seed')||jsonb_build_object('packed',jsonb_build_array(regular,argent,gilded)));
    end;
   elsif act='rescue' then$new$);
 execute definition;
 if (select jsonb_build_array(proowner,proacl,proconfig,prosecdef) from pg_catalog.pg_proc where oid=target)
      is distinct from flags then raise exception 'Unexpected permissions change';end if;
end
$apples$;
