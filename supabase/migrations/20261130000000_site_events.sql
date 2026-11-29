-- Anonymous usage counts: page views and contact-button clicks.
-- No IP address, user id or other identifier is stored.
create table if not exists public.site_events (
  id         bigint generated always as identity primary key,
  type       text not null check (type in ('view', 'whatsapp', 'phone')),
  label      text check (char_length(label) <= 80),
  created_at timestamptz not null default now()
);
create index if not exists site_events_type_created on public.site_events (type, created_at);

alter table public.site_events enable row level security;

drop policy if exists "events: anyone can add" on public.site_events;
create policy "events: anyone can add" on public.site_events
  for insert to anon, authenticated with check (true);

drop policy if exists "events: admin reads" on public.site_events;
create policy "events: admin reads" on public.site_events
  for select to authenticated using (public.is_admin());

grant insert (type, label) on public.site_events to anon, authenticated;
grant select on public.site_events to authenticated;
grant all on public.site_events to service_role;
