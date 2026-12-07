-- CampusStore Seed Data (Assignment 7)
-- Run this script once in your own Supabase SQL Editor after schema.sql.
-- Note: Category IDs are resolved dynamically by name (never assuming sequential IDs).
-- If you inserted one category manually via Table Editor, ON CONFLICT (name) DO NOTHING
-- ensures no duplicate category rows are created.

insert into public.category (name, image)
values
  (
    'Stationery & Notes',
    'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80'
  ),
  (
    'Study Snacks',
    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80'
  ),
  (
    'Study Gear',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80'
  ),
  (
    'Bottles & Mugs',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80'
  ),
  (
    'Dorm & Room',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
  ),
  (
    'Tech & Cables',
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80'
  )
on conflict (name) do nothing;

-- Batch insert 16 distinct campus products across the 6 categories.
-- Categories with 3 products (Stationery & Notes, Study Snacks, Study Gear, Bottles & Mugs)
-- provide odd-count aisles for two-column grid testing in later milestones.
insert into public.products (name, image, quantity, price, category_id, stock, is_available)
select
  v.name,
  v.image,
  v.quantity,
  v.price,
  c.id as category_id,
  v.stock,
  true as is_available
from (
  values
    -- Stationery & Notes (3 items)
    (
      'Stationery & Notes',
      'Spiral Grid Notebook A5',
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
      '200 pages • Pack of 2',
      129.00,
      25
    ),
    (
      'Stationery & Notes',
      'Pastel Highlighter & Gel Pen Set',
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
      'Set of 6',
      149.00,
      18
    ),
    (
      'Stationery & Notes',
      'Sticky Index Tabs Pack',
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
      '120 tabs • Assorted',
      65.00,
      40
    ),

    -- Study Snacks (3 items)
    (
      'Study Snacks',
      'Roasted Trail Mix & Almonds',
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
      '150 g pouch',
      95.00,
      30
    ),
    (
      'Study Snacks',
      'Dark Chocolate Oat Energy Bars',
      'https://images.unsplash.com/photo-1622484211148-c9b227193446?auto=format&fit=crop&w=600&q=80',
      'Pack of 4',
      160.00,
      22
    ),
    (
      'Study Snacks',
      'Masala Makhana Study Pack',
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      '90 g pouch',
      75.00,
      35
    ),

    -- Study Gear (3 items)
    (
      'Study Gear',
      'Foldable Aluminum Laptop Stand',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
      '1 unit • Carry sleeve',
      699.00,
      12
    ),
    (
      'Study Gear',
      'Rechargeable Clip-On Book Lamp',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      '1 unit • USB-C',
      349.00,
      16
    ),
    (
      'Study Gear',
      'Mesh Desk Organizer Tray',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80',
      '4 compartments',
      220.00,
      20
    ),

    -- Bottles & Mugs (3 items)
    (
      'Bottles & Mugs',
      'Insulated Steel Campus Flask',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      '750 ml',
      549.00,
      15
    ),
    (
      'Bottles & Mugs',
      'Spill-Proof Travel Coffee Tumbler',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
      '450 ml',
      399.00,
      19
    ),
    (
      'Bottles & Mugs',
      'Tritan Sipper Water Bottle',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
      '1000 ml • BPA-free',
      199.00,
      28
    ),

    -- Dorm & Room (2 items)
    (
      'Dorm & Room',
      'Canvas Laundry & Storage Basket',
      'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=600&q=80',
      '35 L • Foldable',
      449.00,
      14
    ),
    (
      'Dorm & Room',
      'Microfiber Desk & Bedside Mat',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
      '60 x 40 cm',
      299.00,
      20
    ),

    -- Tech & Cables (2 items)
    (
      'Tech & Cables',
      'Braided USB-C Fast Charge Cable',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
      '1.5 m • 60W',
      249.00,
      32
    ),
    (
      'Tech & Cables',
      '4-Port Compact USB Hub',
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80',
      '1 unit • USB 3.0',
      499.00,
      10
    )
) as v(category_name, name, image, quantity, price, stock)
join public.category c
  on c.name = v.category_name
where not exists (
  select 1
  from public.products p
  where p.name = v.name
    and p.category_id = c.id
);
