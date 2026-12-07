-- CampusStore SQL Query Exercises (Assignment 7)
-- Run each query in your Supabase SQL Editor after seeding with database/seed.sql.

-- 1. List all categories and all products
select id, name, image, created_at
from public.category
order by id asc;

select id, name, category_id, quantity, price, stock, is_available, image, created_at
from public.products
order by id asc;

-- 2. List products belonging to one selected category (e.g. 'Study Snacks')
select p.id, p.name, p.quantity, p.price, p.category_id
from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Study Snacks'
order by p.id asc;

-- 3. Find products by a case-insensitive partial name (e.g. 'note')
select id, name, quantity, price, category_id
from public.products
where name ilike '%note%'
order by name asc;

-- 4. List products priced below ₹100 and sort products by ascending price
select id, name, quantity, price, category_id
from public.products
where price < 100
order by price asc;

-- 5. Join products to category names
select
  p.id as product_id,
  p.name as product_name,
  c.name as category_name,
  p.quantity,
  p.price
from public.products p
inner join public.category c on c.id = p.category_id
order by c.name asc, p.price asc;

-- 6. Count products per category, including categories without products
select
  c.id as category_id,
  c.name as category_name,
  count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.id asc;

-- 7. Update one product's image URL using a targeted WHERE clause and verify the updated row
update public.products
set image = 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80'
where name = 'Spiral Grid Notebook A5'
returning id, name, image;

select id, name, image
from public.products
where name = 'Spiral Grid Notebook A5';
