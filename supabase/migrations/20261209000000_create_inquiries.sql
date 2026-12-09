-- Inquiries submitted through the website's contact forms.
create table if not exists public.inquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (char_length(email) <= 200),
  phone       text check (char_length(phone) <= 20),
  subject     text not null,
  message     text not null check (char_length(message) between 10 and 5000),
  source_page text,
  user_agent  text,
  status      text not null default 'new' check (status in ('new', 'in_progress', 'closed'))
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

-- Row Level Security on, with no policies: the public (anon) key can neither
-- read nor write. Only the server, using the service_role key, can insert.
alter table public.inquiries enable row level security;
