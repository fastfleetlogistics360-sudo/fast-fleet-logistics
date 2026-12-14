-- FastServices owner analytics and customer safety reports.
begin;
create table if not exists public.professional_service_events (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.professional_service_listings(id) on delete cascade,
  event_type text not null check (event_type in ('listing_opened','service_viewed','whatsapp_contacted')),
  created_at timestamptz not null default now()
);
create index if not exists professional_service_events_listing_type_idx on public.professional_service_events(listing_id, event_type, created_at desc);
create table if not exists public.professional_service_reports (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.professional_service_listings(id) on delete cascade,
  reporter_user_id uuid references public.users(id) on delete set null,
  reason text not null check (char_length(reason) between 4 and 500),
  status text not null default 'open' check (status in ('open','reviewed','closed')),
  created_at timestamptz not null default now()
);
alter table public.professional_service_events enable row level security;
alter table public.professional_service_reports enable row level security;
create policy "Owners read own professional service events" on public.professional_service_events for select using (exists (select 1 from public.professional_service_listings l where l.id = listing_id and (l.owner_user_id = auth.uid() or public.current_user_role() = 'admin')));
create policy "Users create service reports" on public.professional_service_reports for insert with check (reporter_user_id = auth.uid());
commit;
