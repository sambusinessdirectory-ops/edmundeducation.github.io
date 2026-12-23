-- Replaces only the existing private implementation. Grants, historical receipts and balances stay in place.
create or replace function eddie_farm.honeybridge(p_token uuid,p_request uuid,p_action jsonb,p_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $hb$
declare
 student uuid:=eddie_farm.student_id(p_token);
 act text:=p_action->>'kind'; item text:=p_action->>'key';
 minutes int[]:=array[12,45,240,30,75,120,3,6,20];
 prices int[]:=array[4,7,10,6,8,9,2,3,5,3,5,7,2];
 garden jsonb; species int[]:=array[2,0,1,0,1,2]; durations int[]:=array[5,15,40];
 steps int[]:=array[8,3,6,15,16,8];
 s jsonb; prior jsonb; previous jsonb; tm bigint; wallet bigint; rev bigint; prev_rev bigint; gold bigint;
 crop_due bigint; planted bigint; record_care jsonb; pct int; points bigint;
 id int; k int; slot text; n bigint; total bigint:=0; fee int; dest text; q int;
begin
 if jsonb_typeof(p_action) is distinct from 'object' or student is null or p_request is null or p_revision is null or act is null or
    octet_length(p_action::text)>480 then raise exception 'Invalid request'; end if;
 perform eddie_farm.lock_wallet(student);
 select balance into strict wallet from eddie_farm.wallets where student_id=student;
 insert into eddie_farm.honey_states(student_id) values(student) on conflict do nothing;
 select data into strict s from eddie_farm.honey_states where student_id=student for update;
 garden:=coalesce(s->'garden','{"seeds":[6,0,0],"bag":[0,0,0,0],"plots":{},"care":{},"trees":{},"animals":{},"pond":0}'::jsonb);
 rev:=(s->>'revision')::bigint;
 gold:=(s->>'amber')::bigint;
 tm:=floor(extract(epoch from clock_timestamp())*1000)::bigint;
 if act<>'read' then
  select action,revision into prior,prev_rev from eddie_farm.honey_receipts where student_id=student and request=p_request;
  if found then
   if prior<>p_action or prev_rev<>p_revision then raise exception 'Request reused'; end if;
  else
   if rev<>p_revision then raise exception 'Refresh the farm first'; end if;
   if act in ('buy','flowerBuy') then
    -- Clients predating quantity selection always purchase five.
    if p_action ? 'n' and (jsonb_typeof(p_action->'n') <> 'number' or p_action->>'n' !~ '^[1-9][0-9]{0,8}$') then
      raise exception 'Check quantity';
    end if;
    n:=coalesce((p_action->>'n')::bigint,5);
    if coalesce(p_action->>'k','') !~ '^[0-8]$' or wallet<n then raise exception 'Check coins and crop'; end if;
    slot:=p_action->>'k';
    if act='flowerBuy' and (slot::int>2 or jsonb_typeof(p_action->'k')<>'number' or not (p_action ? 'n')) then raise exception 'Check flower';end if;
    update eddie_farm.wallets set balance=balance-n where student_id=student and balance>=n returning balance into wallet;
    if not found then raise exception 'Insufficient coins'; end if;
    insert into eddie_farm.ledger(student_id,kind,system_key,points) values(student,'purchase',(case when act='buy' then 'honeybridge.seeds.' else 'honeybridge.flowers.' end)||slot,-n);
    if act='buy' then
     s:=jsonb_set(s,array['seeds',slot],to_jsonb((s->'seeds'->>(slot::int))::bigint+n));
    else
     garden:=jsonb_set(garden,array['seeds',slot],to_jsonb((garden->'seeds'->>(slot::int))::bigint+n));
    end if;
   elsif act in ('apple','pat','feed','sow','pluck','dig','sprinkle') then
    if jsonb_typeof(p_action->'id') is distinct from 'number' or coalesce(p_action->>'id','') !~ '^[0-9]{1,2}$' then raise exception 'Check location';end if;
    slot:=p_action->>'id';id:=slot::int;
    if act='apple' then
     if id>=14 or coalesce((garden->'trees'->>slot)::bigint,0)>tm then raise exception 'Apples unavailable';end if;
     garden:=jsonb_set(garden,array['trees',slot],to_jsonb(tm+43200000));
     garden:=jsonb_set(garden,'{bag,3}',to_jsonb((garden->'bag'->>3)::bigint+3));
    elsif act='pat' then
     if id>=13 or coalesce((garden->'animals'->>slot)::bigint,0)>tm then raise exception 'Animal resting';end if;
     garden:=jsonb_set(garden,array['animals',slot],to_jsonb(tm+(case when id<7 then 86400000 else 172800000 end)));
     gold:=gold+1;
    elsif act='feed' then
     if id>=2 or (garden->>'pond')::bigint>tm then raise exception 'Pond resting';end if;
     garden:=jsonb_set(garden,'{pond}',to_jsonb(tm+86400000));gold:=gold+2;
    else
     if id>=36 then raise exception 'Unknown flower bed';end if;
     k:=species[1+id/6];
     crop_due:=(garden->'plots'->>slot)::bigint;
     if act='sow' then
      n:=(garden->'seeds'->>k)::bigint;
      if n<=0 or crop_due is not null then raise exception 'Cannot sow';end if;
      garden:=jsonb_set(garden,array['seeds',k::text],to_jsonb(n-1));
      garden:=jsonb_set(garden,array['plots',slot],to_jsonb(tm+durations[k+1]*60000));
      garden:=jsonb_set(garden,array['care',slot],jsonb_build_object('start',tm));
     elsif act='pluck' then
      if crop_due is null or crop_due>tm then raise exception 'Not in bloom';end if;
      garden:=garden #- array['plots',slot] #- array['care',slot];
      garden:=jsonb_set(garden,array['bag',k::text],to_jsonb((garden->'bag'->>k)::bigint+1));
     else
      dest:=case when act='dig' then 'soil' else 'water' end;
      record_care:=garden->'care'->slot;planted:=(record_care->>'start')::bigint;
      if crop_due is null or crop_due<=tm or planted is null or tm-planted<(case when act='dig' then 60000 else 120000 end)
        or coalesce((record_care->>dest)::boolean,false) then raise exception 'Care unavailable';end if;
      garden:=jsonb_set(garden,array['care',slot,dest],'true');
      garden:=jsonb_set(garden,array['plots',slot],to_jsonb(tm+((crop_due-tm)*(case when act='dig' then 85 else 75 end)+99)/100));
     end if;
    end if;
   elsif act in ('plant','harvest','soil','water') then
    if coalesce(p_action->>'id','') !~ '^[0-9]{1,3}$' then raise exception 'Check plot'; end if;
    id:=(p_action->>'id')::int;
    if id not between 0 and 269 then raise exception 'Unknown plot'; end if;
    k:=id/30;
    if not (s ? 'care') then s:=s||'{"care":{}}'::jsonb;end if;
    if act='plant' then
     n:=(s->'seeds'->>k)::bigint;
     if n<=0 or (s->'plots') ? id::text then raise exception 'Cannot plant'; end if;
     loop
      s:=jsonb_set(s,array['plots',id::text],to_jsonb(tm+minutes[k+1]*60000));
      s:=jsonb_set(s,array['care',id::text],jsonb_build_object('start',tm));
      n:=n-1;
      id:=id+6;
      exit when n=0 or id/30<>k or (s->'plots') ? id::text
        or (p_action->'n') is distinct from '5'::jsonb or not ((s->'owns') ? 'drill');
     end loop;
     s:=jsonb_set(s,array['seeds',k::text],to_jsonb(n));
    elsif act in ('soil','water') then
     crop_due:=(s->'plots'->>(id::text))::bigint;
     record_care:=coalesce(s->'care'->(id::text),'{}'::jsonb);
     planted:=coalesce((record_care->>'start')::bigint,crop_due-minutes[k+1]*60000);
     if crop_due is null or crop_due<=tm or tm-planted<(case when act='soil' then 60000 else 120000 end)
       or coalesce((record_care->>act)::boolean,false) then raise exception 'Care unavailable';end if;
     s:=jsonb_set(s,array['care',id::text],record_care||jsonb_build_object('start',planted,act,true));
     s:=jsonb_set(s,array['plots',id::text],to_jsonb(tm+((crop_due-tm)*(case when act='soil' then 85 else 75 end)+99)/100));
    else
     if not ((s->'plots') ? id::text) or (s->'plots'->>(id::text))::bigint>tm then raise exception 'Not ready'; end if;
     s:=s #- array['plots',id::text] #- array['care',id::text];
     s:=jsonb_set(s,array['bag',k::text],to_jsonb((s->'bag'->>k)::bigint+1));
    end if;
   elsif act='sell' then
    if item is null or item not in ('farm','market') or jsonb_typeof(p_action->'n') is distinct from 'array' then raise exception 'Check sale'; end if;
    if jsonb_array_length(p_action->'n') not in (9,13) then raise exception 'Unknown item'; end if;
    for i in 0..jsonb_array_length(p_action->'n')-1 loop
     if jsonb_typeof(p_action->'n'->i)<>'number' or coalesce(p_action->'n'->>i,'') !~ '^[0-9]{1,15}$' then raise exception 'Check quantity'; end if;
     n:=(p_action->'n'->>i)::bigint;
     if i>=9 then
      if n>(garden->'bag'->>(i-9))::bigint then raise exception 'Insufficient produce';end if;
      garden:=jsonb_set(garden,array['bag',(i-9)::text],to_jsonb((garden->'bag'->>(i-9))::bigint-n));
     else
     if n>(s->'bag'->>i)::bigint then raise exception 'Insufficient produce'; end if;
     s:=jsonb_set(s,array['bag',i::text],to_jsonb((s->'bag'->>i)::bigint-n));
     end if;
     total:=total+n*prices[i+1];
    end loop;
    if total=0 then raise exception 'Empty sale'; end if;
    select count(*) into pct from unnest(array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit']) as pets(pet)
      where s->'home'->>pet='farm' and (s->'owns'->>pet)::boolean;
    points:=total*pct+coalesce((s->>'petCredit')::bigint,0);
    gold:=gold+total+points/100;
    s:=jsonb_set(s,'{petCredit}',to_jsonb(points%100));
   elsif act='unlock' then
    fee:=case item when 'ginger' then 100 when 'willow' then 100 when 'misty' then 100 when 'juno' then 100 when 'mallow' then 100 when 'chai' then 100 when 'pepper' then 100 when 'sunny' then 100 when 'biscuit' then 100 when 'pip' then 30 when 'bramble' then 55 when 'scarf' then 20 when 'drill' then 60 when 'planter' then 15 when 'bench' then 35 end;
    -- An old client showing 45 Amber may not authorise a 100 Amber spend.
    if fee=100 and p_action->'fee' is distinct from to_jsonb(fee) then raise exception 'Refresh pet price'; end if;
    if fee is null or (s->'owns') ? item or gold<fee then raise exception 'Unavailable'; end if;
    gold:=gold-fee;
    s:=jsonb_set(s,array['owns',item],'true');
    if item in ('pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit') then s:=jsonb_set(s,array['home',item],'"farm"');
    elsif item='scarf' then s:=jsonb_set(s,'{wear}','true'); end if;
   elsif act='wear' and (s->'owns') ? 'scarf' then
    s:=jsonb_set(s,'{wear}',to_jsonb(not (s->>'wear')::boolean));
   elsif act='move' and item in ('pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit') and (s->'owns') ? item then
    dest:=p_action->>'to';
    if dest is null or dest not in ('farm','mansion') then raise exception 'Invalid home'; end if;
    s:=jsonb_set(s,array['home',item],to_jsonb(dest));
   elsif act='quest' then
    q:=(s->>'quest')::int+1;
    if q>6 or (p_action->'key') is distinct from to_jsonb(steps[q]) then raise exception 'Out of order'; end if;
    s:=jsonb_set(s,'{quest}',to_jsonb(q));
    if q=6 then s:=jsonb_set(s,'{books,bread}','true'); end if;
   elsif act='book' and item in ('canal','herbs','flowers') then
    s:=jsonb_set(s,array['books',item],'true');
   else raise exception 'Unsupported action'; end if;
   s:=s||jsonb_build_object('revision',rev+1,'amber',gold,'garden',garden);
   update eddie_farm.honey_states set data=s where student_id=student;
   insert into eddie_farm.honey_receipts(student_id,request,action,revision) values(student,p_request,p_action,rev);
  end if;
 end if;
 -- Read the old eight-bed farm as a separate shelf. Never turn a ten-second
 -- legacy harvest into a time-based Honeybridge reward or charge for old stock.
 if act='read' and to_regclass('eddie_farm.inventory') is not null and to_regclass('eddie_farm.harvests') is not null
 and to_regclass('eddie_farm.plots') is not null and to_regclass('eddie_farm.seeds') is not null then
  select coalesce(jsonb_agg(jsonb_build_object('name',case when t.id='eggplant' then 'Aubergine' else t.name end,
   'seeds',coalesce(i.quantity,0),'harvests',coalesce(h.quantity,0),'plots',coalesce(p.n,0)) order by t.name),'[]'::jsonb) into previous
  from eddie_farm.seeds t
  left join eddie_farm.inventory i on i.student_id=student and i.seed_id=t.id
  left join eddie_farm.harvests h on h.student_id=student and h.seed_id=t.id
  left join (select seed_id,count(*) as n from eddie_farm.plots where student_id=student group by seed_id) p on p.seed_id=t.id
  where coalesce(i.quantity,0)>0 or coalesce(h.quantity,0)>0 or coalesce(p.n,0)>0;
 end if;
 return jsonb_build_object('student',student,'now',tm,'previous',previous,'data',s||jsonb_build_object('coins',wallet,'garden',garden));
end $hb$;
