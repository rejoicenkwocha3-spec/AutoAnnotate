-- AutoAnnotate schema. Run in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits_used int not null default 0,
  credits_reset_at timestamptz not null default date_trunc('month', now()) + interval '1 month',
  created_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, task text not null, labels text[] not null, rubric text,
  created_at timestamptz not null default now()
);
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  ai_label text, ai_confidence numeric, ai_rationale text,
  human_label text, status text not null default 'pending' check (status in ('pending','annotated','reviewed')),
  created_at timestamptz not null default now()
);
create index if not exists items_project_idx on public.items(project_id);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  credits int not null, kind text not null, created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text, plan text not null, amount_cents int, stripe_session_id text unique,
  status text not null default 'paid', created_at timestamptz not null default now()
);
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text, email text not null, company text, kind text, message text, created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null, read boolean not null default false, created_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.items enable row level security;
alter table public.usage_events enable row level security;
alter table public.subscriptions enable row level security;
alter table public.contact_requests enable row level security;
alter table public.notifications enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own projects" on public.projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own items" on public.items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own subs read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "anyone can contact" on public.contact_requests for insert with check (true);
create policy "own notifications" on public.notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  insert into public.notifications (user_id, body) values (new.id, 'Welcome to AutoAnnotate. You have 100 free credits to start.');
  -- Apply a payment that was confirmed before the account existed
  update public.profiles set plan = s.plan from (select plan from public.subscriptions where lower(email) = lower(new.email) and status = 'paid' order by created_at desc limit 1) s where id = new.id;
  update public.subscriptions set user_id = new.id where lower(email) = lower(new.email) and user_id is null;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Storage bucket for dataset uploads (private, per-user folder)
insert into storage.buckets (id, name, public) values ('datasets','datasets', false) on conflict do nothing;
create policy "own dataset files read" on storage.objects for select using (bucket_id='datasets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own dataset files write" on storage.objects for insert with check (bucket_id='datasets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own dataset files delete" on storage.objects for delete using (bucket_id='datasets' and (storage.foldername(name))[1] = auth.uid()::text);

-- Profiles are NOT directly updatable by users (prevents self-upgrading plans). Use these functions instead.
create or replace function public.update_profile(p_name text, p_company text) returns void language sql security definer set search_path = public as $$
  update public.profiles set full_name = p_name, company = p_company where id = auth.uid();
$$;
grant execute on function public.update_profile(text, text) to authenticated;

-- Atomic credit metering: returns remaining credits, or -1 when the plan limit would be exceeded.
create or replace function public.consume_credits(n int) returns int language plpgsql security definer set search_path = public as $$
declare p public.profiles; lim int;
begin
  select * into p from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'no profile'; end if;
  if p.credits_reset_at <= now() then
    update public.profiles set credits_used = 0, credits_reset_at = date_trunc('month', now()) + interval '1 month' where id = p.id;
    p.credits_used := 0;
  end if;
  lim := case p.plan when 'starter' then 2000 when 'growth' then 10000 when 'scale' then 50000 else 100 end;
  if p.credits_used + n > lim then return -1; end if;
  update public.profiles set credits_used = credits_used + n where id = p.id;
  return lim - (p.credits_used + n);
end $$;
grant execute on function public.consume_credits(int) to authenticated;
