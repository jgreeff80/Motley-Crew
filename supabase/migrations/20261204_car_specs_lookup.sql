-- Applied to project bmwruwqdzsqjeovekwfq on 2026-12-04 as migration "car_specs_lookup" (kept here for reference).
-- Published factory figures per car, shared by all clubs.
-- key = specKey() in specs.js: make, model, variant, year joined by spaces, lower case.
-- The lookup-car-spec function writes rows as 'unverified'; a club admin's save marks a row 'verified'.
-- The app's own specs.js list still comes first for the cars it covers.

create or replace function private.is_any_club_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select private.is_owner() or exists (
    select 1 from public.club_members m where m.user_id = (select auth.uid()) and m.role = 'admin');
$$;

create table public.car_specs (
  key text primary key check (key = lower(key) and length(key) between 2 and 200),
  name text check (length(name) <= 120),
  ps integer check (ps between 30 and 2500),
  nm integer check (nm between 30 and 3000),
  kg integer check (kg between 400 and 4000),
  top integer check (top between 60 and 500),
  z100 numeric(4,2) check (z100 between 1.5 and 30),
  z200 numeric(5,2) check (z200 between 4 and 90),
  i80 numeric(4,2) check (i80 between 1 and 30),
  note text check (length(note) <= 300),
  src text check (length(src) <= 200),
  url text check (url ~ '^https://' and length(url) <= 500),
  status text not null default 'pending' check (status in ('pending', 'unverified', 'verified', 'not_found')),
  requested_by uuid references auth.users(id) on delete set null,
  checked_by uuid references auth.users(id) on delete set null,
  checked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index car_specs_requested_idx on public.car_specs (requested_by, created_at);

alter table public.car_specs enable row level security;
revoke all on public.car_specs from anon, authenticated;
grant select on public.car_specs to authenticated;
grant insert (key, name, ps, nm, kg, top, z100, z200, i80, note, src, url) on public.car_specs to authenticated;
grant update (name, ps, nm, kg, top, z100, z200, i80, note, src, url) on public.car_specs to authenticated;

create policy "car specs read" on public.car_specs for select to authenticated
  using ((select private.is_member()));
create policy "car specs admin insert" on public.car_specs for insert to authenticated
  with check ((select private.is_any_club_admin()));
create policy "car specs admin update" on public.car_specs for update to authenticated
  using ((select private.is_any_club_admin())) with check ((select private.is_any_club_admin()));

create function private.car_specs_stamp() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if (select auth.uid()) is not null then
    new.status := 'verified'; new.checked_by := (select auth.uid()); new.checked_at := now();
    if tg_op = 'INSERT' then new.requested_by := (select auth.uid()); end if;
  end if;
  return new;
end; $$;
create trigger car_specs_stamp before insert or update on public.car_specs
  for each row execute function private.car_specs_stamp();

-- Applied as migration "car_specs_service_role": the function writes with the service role, which this project does not grant new tables to by default.
grant select, insert, update, delete on public.car_specs to service_role;
