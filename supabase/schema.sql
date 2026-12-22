-- Guestbook storage used by app/api/guestbook/route.js
-- Run this in the Supabase SQL editor for the target project.

create table if not exists public.guestbook_messages (
  id uuid primary key default gen_random_uuid(),
  message text not null
    check (char_length(btrim(message)) between 2 and 180),
  created_at timestamptz not null default now(),
  bottle_color text not null default 'seafoam'
    check (bottle_color in ('seafoam', 'sky', 'lavender', 'coral', 'sand')),
  ip_hash text not null
);

create index if not exists guestbook_messages_created_at_idx
  on public.guestbook_messages (created_at desc);

create index if not exists guestbook_messages_ip_hash_created_at_idx
  on public.guestbook_messages (ip_hash, created_at desc);

-- The API uses a server-side Supabase secret and does not expose direct
-- anonymous/authenticated table access. Keep RLS enabled and grant the
-- server-side service_role access only.
alter table public.guestbook_messages enable row level security;

revoke all on table public.guestbook_messages from anon, authenticated;
grant all on table public.guestbook_messages to service_role;
