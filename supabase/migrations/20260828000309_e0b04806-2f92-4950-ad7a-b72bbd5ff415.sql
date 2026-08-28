create table public.category_clicks (
  id uuid primary key default gen_random_uuid(),
  category_id text not null,
  category_name text not null,
  source_path text,
  created_at timestamptz not null default now()
);

grant insert on public.category_clicks to anon, authenticated;
grant select on public.category_clicks to authenticated;
grant all on public.category_clicks to service_role;

alter table public.category_clicks enable row level security;

create policy "anyone can record a category click"
  on public.category_clicks for insert to anon, authenticated
  with check (char_length(category_id) between 1 and 80 and char_length(category_name) between 1 and 120);

create policy "admins read category clicks"
  on public.category_clicks for select to authenticated
  using (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'));

create index category_clicks_category_idx on public.category_clicks (category_id, created_at desc);