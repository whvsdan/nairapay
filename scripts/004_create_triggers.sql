-- Create trigger function to auto-create profile and wallet on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Insert profile
  insert into public.profiles (id, email, user_tag)
  values (
    new.id,
    new.email,
    'user_' || substr(new.id::text, 1, 8) -- Generate default user tag
  )
  on conflict (id) do nothing;

  -- Insert default NGN wallet
  insert into public.wallets (user_id, balance, currency)
  values (new.id, 0.00, 'NGN')
  on conflict (user_id, currency) do nothing;

  return new;
end;
$$;

-- Create trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Create function to generate unique reference IDs
create or replace function generate_reference_id()
returns text
language plpgsql
as $$
begin
  return 'NP' || upper(substr(md5(random()::text), 1, 10));
end;
$$;
