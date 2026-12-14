-- Professional Services directory. Apply after the current production schema.
begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('professional-service-images', 'professional-service-images', true, 7340032, array['image/jpeg','image/png','image/webp']::text[])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public reads professional service images" on storage.objects;
create policy "Public reads professional service images" on storage.objects for select to public using (bucket_id = 'professional-service-images');

create table if not exists public.professional_service_listings (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.users(id) on delete cascade,
  business_name text not null check (char_length(business_name) between 2 and 140),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,96}$'),
  category text not null check (char_length(category) between 2 and 90),
  description text not null check (char_length(description) between 30 and 2000),
  phone text not null check (char_length(phone) between 7 and 40),
  whatsapp_number text,
  service_area text not null check (char_length(service_area) between 2 and 160),
  business_address text,
  website_url text,
  starting_price_text text,
  hours_text text,
  image_urls jsonb not null default '[]'::jsonb,
  status text not null default 'pending_review' check (status in ('draft','pending_review','active','paused','expired','rejected')),
  trial_ends_at timestamptz not null default (now() + interval '30 days'),
  paid_through_at timestamptz,
  approved_at timestamptz,
  approved_by uuid references public.users(id) on delete set null,
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists professional_service_one_open_listing_per_owner
  on public.professional_service_listings(owner_user_id)
  where status in ('draft','pending_review','active','paused','expired');
create index if not exists professional_service_public_directory_idx
  on public.professional_service_listings(category, created_at desc)
  where status = 'active';

create table if not exists public.professional_service_payments (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.professional_service_listings(id) on delete cascade,
  owner_user_id uuid not null references public.users(id) on delete cascade,
  provider_reference text not null unique,
  amount_ngn numeric(12,2) not null check (amount_ngn = 5000),
  status text not null default 'initialized' check (status in ('initialized','pending','settled','failed','requires_review')),
  provider_status text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists professional_service_listings_set_updated_at on public.professional_service_listings;
create trigger professional_service_listings_set_updated_at before update on public.professional_service_listings for each row execute function public.set_updated_at();
drop trigger if exists professional_service_payments_set_updated_at on public.professional_service_payments;
create trigger professional_service_payments_set_updated_at before update on public.professional_service_payments for each row execute function public.set_updated_at();

alter table public.professional_service_listings enable row level security;
alter table public.professional_service_payments enable row level security;
create policy "Public reads active professional services" on public.professional_service_listings for select using (status = 'active' or owner_user_id = auth.uid() or public.current_user_role() = 'admin');
create policy "Owners read professional service payments" on public.professional_service_payments for select using (owner_user_id = auth.uid() or public.current_user_role() = 'admin');
commit;
