create extension if not exists pgcrypto;

create table public.galleries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  client_label text null,
  event_type text null,
  event_date date null,
  intro_message text null,
  status text not null default 'draft',
  token_hash text unique null,
  expires_at timestamptz null,
  published_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint galleries_status_check check (
    status in ('draft', 'active', 'revoked', 'expired', 'archived')
  )
);

create table public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  storage_path text not null,
  original_filename text null,
  display_order integer not null,
  width integer null,
  height integer null,
  alt_text text null,
  created_at timestamptz not null default now(),
  constraint gallery_photos_display_order_check check (display_order >= 0),
  constraint gallery_photos_dimensions_check check (
    (width is null or width > 0)
    and (height is null or height > 0)
  )
);

create table public.gallery_devices (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  cookie_id_hash text not null,
  browser_signal_hash text null,
  first_user_agent text null,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz null
);

create table public.access_logs (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid null references public.galleries(id) on delete set null,
  device_id uuid null references public.gallery_devices(id) on delete set null,
  result text not null,
  reason text null,
  ip_hash text null,
  user_agent text null,
  created_at timestamptz not null default now(),
  constraint access_logs_result_check check (
    result in (
      'granted',
      'blocked',
      'expired',
      'revoked',
      'invalid',
      'device_mismatch'
    )
  )
);

create unique index galleries_token_hash_idx
  on public.galleries(token_hash)
  where token_hash is not null;

create index galleries_status_idx on public.galleries(status);
create index galleries_expires_at_idx on public.galleries(expires_at);

create unique index gallery_photos_gallery_order_idx
  on public.gallery_photos(gallery_id, display_order);

create index gallery_photos_gallery_id_idx
  on public.gallery_photos(gallery_id);

create unique index gallery_devices_one_active_per_gallery_idx
  on public.gallery_devices(gallery_id)
  where revoked_at is null;

create index gallery_devices_gallery_id_idx
  on public.gallery_devices(gallery_id);

create index access_logs_gallery_created_idx
  on public.access_logs(gallery_id, created_at desc);

create index access_logs_device_created_idx
  on public.access_logs(device_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger galleries_set_updated_at
before update on public.galleries
for each row
execute function public.set_updated_at();

alter table public.galleries enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.gallery_devices enable row level security;
alter table public.access_logs enable row level security;

insert into storage.buckets (id, name, public)
values ('gallery-images', 'gallery-images', false)
on conflict (id) do update set public = false;
