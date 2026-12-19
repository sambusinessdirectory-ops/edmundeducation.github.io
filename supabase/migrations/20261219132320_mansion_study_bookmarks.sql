-- Whole-system bookmarks are independent of exercise and word bookmarks.
-- The only input identifying a student is their existing school session.
create schema mansion_private;
revoke all on schema mansion_private from public, anon, authenticated;
grant usage on schema mansion_private to authenticated;

create table mansion_private.study_marks (
  student_id uuid primary key references public.flashcard_students(id) on delete cascade,
  systems text[] not null default '{}',
  constraint bounded_systems check (cardinality(systems) <= 256)
);
alter table mansion_private.study_marks enable row level security;
revoke all on table mansion_private.study_marks from public, anon, authenticated;

-- No direct table policies. Students may have several device auth IDs. Resolve
-- ownership via the school token before any read or change, inside this schema.
create function mansion_private.student_marks(p_token uuid, p_system text, p_saved boolean)
returns text[]
language plpgsql security definer set search_path = ''
as $$
declare
  sid uuid;
  result text[];
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required' using errcode='42501';
  end if;
  sid := public.flashcard_session_student_id(p_token);
  if sid is null then
    raise exception 'Student sign in required' using errcode='42501';
  end if;
  if p_system is null and p_saved is null then
    select systems into result from mansion_private.study_marks where student_id = sid;
  elsif p_saved is null or p_system is null or p_system !~ '^[A-Za-z0-9_-][A-Za-z0-9_/-]{0,95}$' then
    raise exception 'Invalid system' using errcode='22023';
  elsif p_saved then
    -- Merge this one key into the latest row. A stale client never writes back
    -- a whole list that could silently replace marks from another device.
    insert into mansion_private.study_marks as m (student_id, systems)
      values (sid, array[p_system])
    on conflict (student_id) do update
      set systems = case when p_system = any(m.systems) then m.systems
                    else pg_catalog.array_append(m.systems,p_system) end
    returning systems into result;
  else
    update mansion_private.study_marks set systems=pg_catalog.array_remove(systems,p_system)
      where student_id=sid returning systems into result;
  end if;
  return coalesce(result,'{}'::text[]);
end;
$$;
revoke all on function mansion_private.student_marks(uuid,text,boolean) from public,anon,authenticated;
grant execute on function mansion_private.student_marks(uuid,text,boolean) to authenticated;

create function public.mansion_study_bookmarks(p_token uuid, p_system text default null, p_saved boolean default null)
returns text[] language sql security invoker set search_path = ''
as $$
  select mansion_private.student_marks(p_token,p_system,p_saved);
$$;
revoke all on function public.mansion_study_bookmarks(uuid,text,boolean) from public,anon,authenticated;
grant execute on function public.mansion_study_bookmarks(uuid,text,boolean) to authenticated;
