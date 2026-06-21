
-- enum
create type public.app_role as enum ('super_admin','admin','user');

-- profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "own profile update" on public.profiles for update to authenticated using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid() = id);

-- user_roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique(user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "users can read own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());
create policy "super admin manages roles" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(),'super_admin')) with check (public.has_role(auth.uid(),'super_admin'));

-- handle_new_user: create profile + auto promote owner email
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)));

  if lower(new.email) = 'contactadnex@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'super_admin')
      on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

-- admin_products
create table public.admin_products (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('machinery','car')),
  slug text not null unique,
  title text not null,
  category text,
  brand text,
  model text,
  price numeric,
  color text,
  description text,
  long_description text,
  variants jsonb not null default '[]'::jsonb,
  options jsonb not null default '[]'::jsonb,
  specs jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  cover_image text,
  published boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.admin_products to anon;
grant select, insert, update, delete on public.admin_products to authenticated;
grant all on public.admin_products to service_role;
alter table public.admin_products enable row level security;
create policy "public reads published products" on public.admin_products for select using (published = true);
create policy "admins read all products" on public.admin_products for select to authenticated using (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'));
create policy "admins write products" on public.admin_products for all to authenticated
  using (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'))
  with check (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'));

-- admin_brands
create table public.admin_brands (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('machinery','car')),
  slug text not null unique,
  name text not null,
  description text,
  logo text,
  hero_image text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.admin_brands to anon;
grant select, insert, update, delete on public.admin_brands to authenticated;
grant all on public.admin_brands to service_role;
alter table public.admin_brands enable row level security;
create policy "public reads published brands" on public.admin_brands for select using (published = true);
create policy "admins read all brands" on public.admin_brands for select to authenticated using (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'));
create policy "admins write brands" on public.admin_brands for all to authenticated
  using (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'))
  with check (public.has_role(auth.uid(),'super_admin') or public.has_role(auth.uid(),'admin'));

-- updated_at trigger
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

create trigger admin_products_touch before update on public.admin_products for each row execute function public.touch_updated_at();
create trigger admin_brands_touch before update on public.admin_brands for each row execute function public.touch_updated_at();
