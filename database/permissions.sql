-- CampusStore Data API Grants & RLS Policies (Assignment 8)
-- Run this script in your own Supabase SQL Editor after schema.sql and seed.sql.

-- 1. Ensure public schema usage for client roles
grant usage on schema public to anon, authenticated;

-- 2. Enforce read-only table privileges (SELECT only; no INSERT, UPDATE, DELETE)
revoke insert, update, delete, truncate on table public.category from anon, authenticated;
revoke insert, update, delete, truncate on table public.products from anon, authenticated;

grant select on table public.category to anon, authenticated;
grant select on table public.products to anon, authenticated;

-- 3. Keep Row Level Security enabled
alter table public.category enable row level security;
alter table public.products enable row level security;

-- 4. Create idempotent SELECT policies (drop-then-create avoids duplicate policies)
drop policy if exists "Public read access for categories" on public.category;
create policy "Public read access for categories"
on public.category
for select
to anon, authenticated
using (true);

drop policy if exists "Public read access for available products" on public.products;
create policy "Public read access for available products"
on public.products
for select
to anon, authenticated
using (is_available = true);

-- 5. Verify actual grants, RLS status, and active policies
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('category', 'products');

select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public'
  and tablename in ('category', 'products')
order by tablename, policyname;
