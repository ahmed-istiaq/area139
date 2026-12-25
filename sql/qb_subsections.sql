-- Question Bank subsections for Ahmed's MedJournal.
-- Paste this whole file into Supabase > SQL Editor and run it. It is safe to run more than once.

create table if not exists public.qb_subsections (
  slug text primary key,
  name text not null check (char_length(name) between 1 and 60),
  caption text not null default '' check (char_length(caption) <= 90),
  icon text not null default 'folder',
  accent text not null default '#38bdf8' check (accent ~ '^#[0-9a-fA-F]{6}$'),
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.qb_card_map (
  card_key text primary key,
  subsection_slug text not null
);

alter table public.qb_subsections enable row level security;
alter table public.qb_card_map enable row level security;

grant select on public.qb_subsections, public.qb_card_map to anon, authenticated;
grant insert, update, delete on public.qb_subsections, public.qb_card_map to authenticated;

drop policy if exists "qb_subsections read" on public.qb_subsections;
create policy "qb_subsections read" on public.qb_subsections for select using (true);
drop policy if exists "qb_subsections admin write" on public.qb_subsections;
create policy "qb_subsections admin write" on public.qb_subsections for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "qb_card_map read" on public.qb_card_map;
create policy "qb_card_map read" on public.qb_card_map for select using (true);
drop policy if exists "qb_card_map admin write" on public.qb_card_map;
create policy "qb_card_map admin write" on public.qb_card_map for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
