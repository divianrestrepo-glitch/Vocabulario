create table if not exists public.vocabulario_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb
    check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 1048576)
);

alter table public.vocabulario_progress enable row level security;
revoke all on public.vocabulario_progress from anon, authenticated;
grant select, insert, update on public.vocabulario_progress to authenticated;

drop policy if exists "Leer mi progreso" on public.vocabulario_progress;
create policy "Leer mi progreso" on public.vocabulario_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Crear mi progreso" on public.vocabulario_progress;
create policy "Crear mi progreso" on public.vocabulario_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Actualizar mi progreso" on public.vocabulario_progress;
create policy "Actualizar mi progreso" on public.vocabulario_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.save_vocabulario_progress(changes jsonb)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
  current_progress jsonb;
  storage_key text;
  value jsonb;
  matching_card text;
  mastery_level jsonb;
begin
  if owner_id is null then
    raise exception 'Authentication required' using errcode = '28000';
  end if;
  if changes is null or jsonb_typeof(changes) <> 'object' or octet_length(changes::text) > 1048576 then
    raise exception 'Invalid progress changes' using errcode = '22023';
  end if;

  insert into public.vocabulario_progress (user_id) values (owner_id) on conflict do nothing;
  select p.progress into strict current_progress
    from public.vocabulario_progress p where p.user_id = owner_id for update;

  for storage_key, value in select e.key, e.value from jsonb_each(changes) e loop
    case
      when storage_key = 'estacion-nihongo-unlocked-lesson' then
        if jsonb_typeof(value) <> 'number' or value::text !~ '^([1-9]|1[0-9]|2[0-5])$' then
          raise exception 'Invalid unlocked lesson' using errcode = '22023';
        end if;
        value := to_jsonb(greatest(coalesce((current_progress ->> storage_key)::int, 1), value::text::int));
      when storage_key = 'estacion-nihongo-l5-v1' then
        if jsonb_typeof(value) <> 'object' then
          raise exception 'Invalid mastery levels' using errcode = '22023';
        end if;
        for matching_card, mastery_level in select e.key, e.value from jsonb_each(value) e loop
          if mastery_level::text !~ '^[0-3]$' then
            raise exception 'Invalid mastery level' using errcode = '22023';
          end if;
          value := jsonb_set(value, array[matching_card],
            to_jsonb(greatest(coalesce((current_progress -> storage_key ->> matching_card)::int, 0), mastery_level::text::int)));
        end loop;
        value := coalesce(current_progress -> storage_key, '{}'::jsonb) || value;
      when storage_key in ('discamus-repaso-v1', 'discamus-acumulativo-v1') then
        if jsonb_typeof(value) <> 'object' then
          raise exception 'Invalid review progress' using errcode = '22023';
        end if;
        value := coalesce(current_progress -> storage_key, '{}'::jsonb) || value;
      when storage_key ~ '^discamus-aprender-v2:([1-9]|1[0-9]|2[0-5]|tiempo|personas|lugares|diario|descripciones|accion)$' then
        if jsonb_typeof(value) <> 'object' then
          raise exception 'Invalid lesson session' using errcode = '22023';
        end if;
        if current_progress -> storage_key ->> 'status' = 'lesson-done' then
          continue;
        end if;
      else
        raise exception 'Unknown progress category' using errcode = '22023';
    end case;
    current_progress := jsonb_set(current_progress, array[storage_key], value);
  end loop;

  update public.vocabulario_progress set progress = current_progress where user_id = owner_id;
  return current_progress;
end;
$$;

revoke all on function public.save_vocabulario_progress(jsonb) from public, anon, authenticated;
grant execute on function public.save_vocabulario_progress(jsonb) to authenticated;
