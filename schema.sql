-- À coller dans Supabase > SQL Editor > New query > Run

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references auth.users(id) on delete cascade,
  name text,
  sector text,
  greeting text,
  knowledge text,
  transfer_number text,
  vapi_assistant_id text unique,
  phone_number text,
  subscribed boolean default false,
  plan text,
  stripe_customer_id text,
  created_at timestamptz default now()
);

create table if not exists calls (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references businesses(id) on delete cascade,
  caller text,
  summary text,
  transcript text,
  duration_seconds numeric,
  ended_reason text,
  recording_url text,
  created_at timestamptz default now()
);

alter table businesses enable row level security;
alter table calls enable row level security;

-- Chaque entreprise ne voit que ses propres données
create policy "own business read" on businesses for select using (auth.uid() = user_id);
create policy "own business insert" on businesses for insert with check (auth.uid() = user_id);
create policy "own business update" on businesses for update using (auth.uid() = user_id);
create policy "own calls read" on calls for select using (
  business_id in (select id from businesses where user_id = auth.uid())
);
