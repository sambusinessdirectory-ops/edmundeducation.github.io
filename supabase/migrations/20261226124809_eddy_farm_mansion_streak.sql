-- Eddy's Farm 12.5 | Pet families, names and daily rewards.
-- The existing private transaction owns account validation, row locks, receipts
-- and the Amber balance. Leave the public wrapper, permissions and old saves intact.
do $family$
declare
 target regprocedure:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 def text:=pg_get_functiondef(target);
begin
 if position('-- Family rewards v1' in def)>0 then return;end if;
 if (select md5(prosrc) from pg_proc where oid=target) is distinct from 'cf8adf0c3583b5a2eb75a9511d316986' then
  raise exception 'Reconcile the current Sunrise harvest function first';
 end if;
 def:=replace(def,$old$ bond_day date;$old$,$new$ -- Family rewards v1
 paid int:=0; today_amt int:=0; last_entry date;
 bond_day date;$new$);
 def:=replace(def,$old$ original:=s;$old$,$new$ -- Keep the keeper's original set. Slots two and three are individual invitations.
 pets:=pets||array(select a.k||'2' from unnest(pets) a(k))||array(select a.k||'3' from unnest(pets) a(k));
 original:=s;$new$);
 def:=replace(def,$old$if jsonb_array_length(days)<3$old$,$new$if act not in ('mansionVisit','perform','outing') and jsonb_array_length(days)<3$new$);
 def:=replace(def,$old$if act not in ('trail','affection') and rev<>$old$,$new$if act not in ('trail','affection','perform','outing','mansionVisit') and rev<>$new$);
 def:=replace(def,$old$   if act='affection' then$old$,$new$   if act='renamePet' then
    note:=btrim(p_action->>'name');
    if item is null or not(item=any(pets)) or s->'owns'->>item is distinct from 'true'
       or p_action->'fee' is distinct from '100'::jsonb or (gold<100 and not keeper)
       or jsonb_typeof(p_action->'name') is distinct from 'string' or char_length(note) not between 1 and 20
       or note ~ '[[:cntrl:]<>&"]' or note !~ '[^[:space:]]' or note ~ U&'[\202A-\202E\2066-\2069]'
       or note=coalesce(s->'petNames'->>item,
         (case rtrim(item,'23') when 'misty' then 'Milo' else initcap(rtrim(item,'23')) end)
           ||(case when right(item,1) in ('2','3') then ' '||right(item,1) else '' end)) then
     raise exception 'Check pet, name and balance';
    end if;
    if not keeper then gold:=gold-100;end if;
    s:=s||jsonb_build_object('petNames',coalesce(s->'petNames','{}')||jsonb_build_object(item,note));
   elsif act='mansionVisit' then
    if p_action->>'scope' is distinct from 'mansion' then raise exception 'Enter the Mansion';end if;
    last_entry:=(s->'mansionSign'->>'day')::date;
    if last_entry is null or last_entry<bond_day then
     paid:=20;
     s:=s||jsonb_build_object('mansionSign',jsonb_build_object('day',bond_day,
      'streak',case when last_entry=bond_day-1 then (s->'mansionSign'->>'streak')::int+1 else 1 end));
    end if;
   elsif act='outing' then
    if s->'terraces' is distinct from 'true'::jsonb or coalesce(item,'') !~ '^([0-9]|10|11)$'
       or p_action->>'scope'='mansion' then raise exception 'Check Valley activity';end if;
    if s->'valleyDay'->>'day'=bond_day::text then today_amt:=(s->'valleyDay'->>'total')::int;end if;
    paid:=least(20,100-today_amt);
    s:=s||jsonb_build_object('valleyDay',jsonb_build_object('day',bond_day,'total',today_amt+paid));
   elsif act='perform' then
    if item is null or item not in ('GroundSit','StandUp','AppleBite','TomatoBite','SunflowerBite','PumpkinBite','CabbageBite','AubergineBite','CauliflowerBite','CarrotBite','WheatBite','StrawberryBite','LettuceBite','SweetcornBite','PotatoBite','PepperBite','BeetrootBite','AlpineBite','LemonBite','BananaBite','PineappleBite','MangoBite','OrangeBite','Guitar','BenchGuitar','FingerGuns','Salute','Thinking','GrassAngel','Applause','TakeABow','HypeCheer','VictoryJump','HeartEyes','WinkStep','LaidBack','Sway','Groove','StarHop','ShuffleSpin','DiscoStrut','DiscoStrutPart1','DiscoStrutPart2','pet.Idle','pet.Walk','pet.Run','pet.SitDown','pet.Sit','pet.Stand','pet.Nest','pet.Sleep','pet.Wake','pet.Belly','pet.Stretch','pet.Groom','pet.Leap','pet.Curious','pet.Rub','pet.Sniff','pet.Welcome','pet.Surprise','pet.Happy','pet.Doze','pet.Blink','pet.Paw','pet.Bow','pet.Shake','pet.PickUp','pet.Carry','pet.Drop','pet.Treat') then
     raise exception 'Check animation';
    end if;
    paid:=2;
   elsif act='affection' then$new$);
 def:=replace(def,$old$or item in ('pip','bramble')$old$,$new$or rtrim(item,'23') in ('pip','bramble')$new$);
 def:=replace(def,$old$='treat' and item not in$old$,$new$='treat' and rtrim(item,'23') not in$new$);
 def:=replace(def,$old$='lap' and item in$old$,$new$='lap' and rtrim(item,'23') in$new$);
 def:=replace(def,$old$from unnest(array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']) as pets(pet)
      where$old$,$new$from unnest(pets) as each_pet(pet)
      where rtrim(pet,'23') not in ('pip','bramble') and$new$);
 def:=replace(def,$old$     select count(*) into owned from$old$,$new$     if item ~ '[23]$' and s->'owns'->>(rtrim(item,'23')||case right(item,1) when '3' then '2' else '' end) is distinct from 'true' then
      raise exception 'Invite in order';
     end if;
     select count(*) into owned from$new$);
 def:=replace(def,$old$   s:=s||jsonb_build_object('revision',rev+(case when act in ('trail','affection')$old$,$new$   -- Background actions never invalidate an in-flight harvest. Sequence their
   -- confirmed balances like other observations in the Farm Book.
   if paid>0 then
    if not keeper then gold:=gold+paid;end if;
    if s ? 'farmBook' then
     s:=jsonb_set(s,'{farmBook,seq}',to_jsonb(coalesce((s->'farmBook'->>'seq')::bigint,0)+1));
    end if;
   end if;
   s:=s||jsonb_build_object('revision',rev+(case when act in ('trail','affection','perform','outing','mansionVisit')$new$);
 def:=replace(def,$old$if act<>'affection' and original$old$,$new$if act not in ('affection','perform','outing','mansionVisit','renamePet') and original$new$);
 def:=replace(def,$old$'hidePets',s->'hidePets','affection',affection));$old$,$new$'hidePets',s->'hidePets','affection',affection,
   'petNames',s->'petNames','mansionSign',s->'mansionSign','paid',paid));
 end if;
 if act in ('perform','outing') then
  return jsonb_build_object('student',student,'now',tm,'paid',paid,'data',jsonb_build_object(
   'revision',s->'revision','farmBook',s->'farmBook','valleyDay',s->'valleyDay','visitor',visitor,
   'amber',case when keeper then 999999999 else (s->>'amber')::bigint end));$new$);
 execute def;
end $family$;
