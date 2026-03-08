-- RunTrack initial schema
-- Run in the Supabase SQL Editor or via: supabase db push

-- ── EXTENSIONS ───────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── PROFILES ─────────────────────────────────────────────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  unit        text not null default 'miles' check (unit in ('miles', 'km')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── RUNS ─────────────────────────────────────────────────────────────────────
create table public.runs (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  date        date not null default current_date,
  type        text not null,
  label       text,                      -- custom type label
  duration    integer not null default 0, -- seconds
  distance    numeric(8,3),
  unit        text not null default 'miles' check (unit in ('miles', 'km')),
  pace        text,                      -- formatted "mm:ss"
  gps         boolean not null default false,
  notes       text,
  deleted     boolean not null default false,
  deleted_at  timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index runs_user_date_idx on public.runs (user_id, date desc);
create index runs_user_deleted_idx on public.runs (user_id, deleted);

alter table public.runs enable row level security;

create policy "Users can view own runs"
  on public.runs for select
  using (auth.uid() = user_id);

create policy "Users can insert own runs"
  on public.runs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own runs"
  on public.runs for update
  using (auth.uid() = user_id);

create policy "Users can delete own runs"
  on public.runs for delete
  using (auth.uid() = user_id);

-- ── LAP RECORDS ──────────────────────────────────────────────────────────────
create table public.lap_records (
  id          bigint generated always as identity primary key,
  run_id      bigint not null references public.runs(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  lap_number  integer not null,
  lap_time    integer not null,  -- seconds
  cum_time    integer not null,  -- cumulative seconds
  distance    numeric(8,3),
  created_at  timestamptz not null default now()
);

create index lap_records_run_idx on public.lap_records (run_id);

alter table public.lap_records enable row level security;

create policy "Users can view own laps"
  on public.lap_records for select
  using (auth.uid() = user_id);

create policy "Users can insert own laps"
  on public.lap_records for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own laps"
  on public.lap_records for delete
  using (auth.uid() = user_id);

-- ── JOURNAL ENTRIES ───────────────────────────────────────────────────────────
create table public.journal_entries (
  id            bigint generated always as identity primary key,
  run_id        bigint references public.runs(id) on delete cascade,
  user_id       uuid not null references auth.users(id) on delete cascade,
  feel          text,           -- emoji character
  effort        integer check (effort between 1 and 10),
  body          text[],         -- array of selected body chips
  mood_before   text,           -- emoji
  mood_after    text,           -- emoji
  weather_note  text,
  nutrition     jsonb,          -- { food, food_time, fluids, fluid_amount }
  goal          text,           -- 'yes' | 'somewhat' | 'no'
  goal_comment  text,
  highlight     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index journal_run_idx on public.journal_entries (run_id);
create index journal_user_idx on public.journal_entries (user_id);

alter table public.journal_entries enable row level security;

create policy "Users can view own journal entries"
  on public.journal_entries for select
  using (auth.uid() = user_id);

create policy "Users can insert own journal entries"
  on public.journal_entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own journal entries"
  on public.journal_entries for update
  using (auth.uid() = user_id);

create policy "Users can delete own journal entries"
  on public.journal_entries for delete
  using (auth.uid() = user_id);

-- ── UPDATED_AT TRIGGER ────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger runs_updated_at
  before update on public.runs
  for each row execute procedure public.set_updated_at();

create trigger journal_updated_at
  before update on public.journal_entries
  for each row execute procedure public.set_updated_at();

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();
