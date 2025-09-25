-- Create transactions table for money transfers
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id),
  receiver_id uuid not null references auth.users(id),
  amount decimal(15,2) not null,
  currency text default 'NGN' not null,
  transaction_type text not null check (transaction_type in ('transfer', 'deposit', 'withdrawal', 'crypto_buy', 'crypto_sell')),
  status text default 'pending' check (status in ('pending', 'completed', 'failed', 'cancelled')),
  description text,
  reference_id text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for transactions
alter table public.transactions enable row level security;

-- Create policies for transactions
create policy "transactions_select_own"
  on public.transactions for select
  using (auth.uid() = sender_id or auth.uid() = receiver_id);

create policy "transactions_insert_own"
  on public.transactions for insert
  with check (auth.uid() = sender_id);

create policy "transactions_update_own"
  on public.transactions for update
  using (auth.uid() = sender_id or auth.uid() = receiver_id);
