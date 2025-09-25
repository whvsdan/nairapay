-- Create crypto wallets table
create table if not exists public.crypto_wallets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  wallet_address text not null,
  private_key_encrypted text not null, -- Encrypted private key
  cryptocurrency text not null, -- BTC, ETH, etc.
  balance decimal(20,8) default 0.00000000 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, cryptocurrency)
);

-- Enable RLS for crypto wallets
alter table public.crypto_wallets enable row level security;

-- Create policies for crypto wallets
create policy "crypto_wallets_select_own"
  on public.crypto_wallets for select
  using (auth.uid() = user_id);

create policy "crypto_wallets_insert_own"
  on public.crypto_wallets for insert
  with check (auth.uid() = user_id);

create policy "crypto_wallets_update_own"
  on public.crypto_wallets for update
  using (auth.uid() = user_id);
