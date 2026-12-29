-- Vida Inteligente — estrutura inicial de contas e dados
-- Execute no SQL Editor do projeto Supabase depois de criar o projeto.
-- Dados mínimos: não armazenar peso, diagnósticos ou informações clínicas nesta fase.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 30),
  goal text not null default 'criar uma rotina saudável'
    check (goal in (
      'criar uma rotina saudável',
      'melhorar minha alimentação',
      'me movimentar mais',
      'cuidar do meu bem-estar',
      'emagrecer com hábitos sustentáveis'
    )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  log_date date not null, -- o aplicativo envia a data local do usuário
  water_glasses integer not null default 0 check (water_glasses between 0 and 30),
  habit_meal boolean not null default false,
  habit_move boolean not null default false,
  habit_rest boolean not null default false,
  mood text not null default '' check (mood in ('', 'Bem', 'Mais ou menos', 'Cansado')),
  note varchar(240) not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, log_date)
);

-- RLS: cada pessoa só acessa o próprio perfil e os próprios registros.
alter table public.profiles enable row level security;
alter table public.daily_logs enable row level security;

revoke all on table public.profiles from anon, authenticated;
revoke all on table public.daily_logs from anon, authenticated;
grant select, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.daily_logs to authenticated;

drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profile_update_own" on public.profiles;
create policy "profile_update_own"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "logs_select_own" on public.daily_logs;
create policy "logs_select_own"
  on public.daily_logs for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "logs_insert_own" on public.daily_logs;
create policy "logs_insert_own"
  on public.daily_logs for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "logs_update_own" on public.daily_logs;
create policy "logs_update_own"
  on public.daily_logs for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "logs_delete_own" on public.daily_logs;
create policy "logs_delete_own"
  on public.daily_logs for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Cria o perfil básico automaticamente no cadastro.
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

-- Atualiza updated_at nas alterações.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

drop trigger if exists daily_logs_set_updated_at on public.daily_logs;
create trigger daily_logs_set_updated_at
  before update on public.daily_logs
  for each row execute procedure public.set_updated_at();
