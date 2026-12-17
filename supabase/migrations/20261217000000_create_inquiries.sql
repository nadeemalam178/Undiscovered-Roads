create table if not exists public.inquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  consented_at timestamptz not null default now(),
  full_name text not null,
  contact text not null,
  route text not null,
  travel_window text not null,
  group_size integer not null check (group_size between 1 and 50),
  travel_style text not null,
  trip_notes text not null default '',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'quoted', 'booked', 'closed'))
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);

alter table public.inquiries enable row level security;
revoke all on public.inquiries from anon, authenticated;
grant select, insert, update on public.inquiries to service_role;
grant usage, select on sequence public.inquiries_id_seq to service_role;
