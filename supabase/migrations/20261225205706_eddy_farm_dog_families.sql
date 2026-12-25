-- Dog families. Only the two version-12 private functions change.
-- Apply once before the new client. Existing rows, grants and receipts remain intact.
do $families$
declare target regprocedure; definition text;
begin
 target:='eddie_farm.honeybridge(uuid,uuid,jsonb,bigint)'::regprocedure;
 definition:=pg_get_functiondef(target);
 if (select md5(prosrc) from pg_proc where oid=target) <> '1fb4d1ed34bdfe1675becc1053805d1c' then
  raise exception 'Reconcile wallet with the current farm before applying the dog expansion';
 end if;
 definition:=replace(definition,$before$array['pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit']$before$,$after$array['pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']$after$);
 if strpos(definition,$expect$array['pip','bramble','ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']$expect$)=0 then raise exception 'Missing wallet change'; end if;
 definition:=replace(definition,$before$array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit']$before$,$after$array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']$after$);
 if strpos(definition,$expect$array['ginger','willow','misty','juno','mallow','chai','pepper','sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']$expect$)=0 then raise exception 'Missing wallet change'; end if;
 definition:=replace(definition,$before$item in ('sunny','biscuit')$before$,$after$item in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy')$after$);
 if strpos(definition,$expect$item in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy')$expect$)=0 then raise exception 'Missing wallet change'; end if;
 definition:=replace(definition,$before$item not in ('sunny','biscuit')$before$,$after$item not in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy')$after$);
 if strpos(definition,$expect$item not in ('sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy')$expect$)=0 then raise exception 'Missing wallet change'; end if;
 execute definition;
 target:='eddie_farm.record_book(jsonb,jsonb,jsonb,bigint,boolean)'::regprocedure;
 definition:=pg_get_functiondef(target);
 if (select md5(prosrc) from pg_proc where oid=target) <> '7d4e64f7ffedf99a987a8de9c1b73989' then
  raise exception 'Reconcile farm book with the current farm before applying the dog expansion';
 end if;
 definition:=replace(definition,$before$"companions":["pip","bramble","ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit"]$before$,$after$"companions":["pip","bramble","ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit","bruno","scout","rex","otto","duke","coco","skye","poppy"]$after$);
 if strpos(definition,$expect$"companions":["pip","bramble","ginger","willow","misty","juno","mallow","chai","pepper","sunny","biscuit","bruno","scout","rex","otto","duke","coco","skye","poppy"]$expect$)=0 then raise exception 'Missing farm book change'; end if;
 definition:=replace(definition,$before$(maxima->>'pet.both')::int>0$before$,$after$exists (select from unnest(array['sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']) as d(id) where s->'owns'->>d.id='true')$after$);
 if strpos(definition,$expect$exists (select from unnest(array['sunny','biscuit','bruno','scout','rex','otto','duke','coco','skye','poppy']) as d(id) where s->'owns'->>d.id='true')$expect$)=0 then raise exception 'Missing farm book change'; end if;
 definition:=replace(definition,$before$if s->'owns'->>'biscuit'='true' then$before$,$after$if exists (select from unnest(array['biscuit','scout','otto','coco','poppy']) as d(id) where s->'owns'->>d.id='true') then$after$);
 if strpos(definition,$expect$if exists (select from unnest(array['biscuit','scout','otto','coco','poppy']) as d(id) where s->'owns'->>d.id='true') then$expect$)=0 then raise exception 'Missing farm book change'; end if;
 execute definition;
end $families$;
