export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'prod-stat-1',
    categoryId: 'stationery',
    name: 'Spiral Grid Notebook A5',
    price: 129,
    quantity: '200 pages • Pack of 2',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-stat-2',
    categoryId: 'stationery',
    name: 'Pastel Highlighter & Gel Pen Set',
    price: 149,
    quantity: 'Set of 6',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-snack-1',
    categoryId: 'snacks',
    name: 'Roasted Trail Mix & Almonds',
    price: 95,
    quantity: '150 g pouch',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-snack-2',
    categoryId: 'snacks',
    name: 'Dark Chocolate Oat Energy Bars',
    price: 160,
    quantity: 'Pack of 4',
    image: 'https://images.unsplash.com/photo-1622484211148-c9b227193446?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-gear-1',
    categoryId: 'study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 699,
    quantity: '1 unit • Carry sleeve',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-gear-2',
    categoryId: 'study-gear',
    name: 'Rechargeable Clip-On Book Lamp',
    price: 349,
    quantity: '1 unit • USB-C',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-bottle-1',
    categoryId: 'bottles',
    name: 'Insulated Steel Campus Flask',
    price: 549,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-bottle-2',
    categoryId: 'bottles',
    name: 'Spill-Proof Travel Coffee Tumbler',
    price: 399,
    quantity: '450 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-room-1',
    categoryId: 'room-essentials',
    name: 'Canvas Laundry & Storage Basket',
    price: 449,
    quantity: '35 L • Foldable',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-room-2',
    categoryId: 'room-essentials',
    name: 'Microfiber Desk & Bedside Mat',
    price: 299,
    quantity: '60 x 40 cm',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-tech-1',
    categoryId: 'tech-accessories',
    name: 'Braided USB-C Fast Charge Cable',
    price: 249,
    quantity: '1.5 m • 60W',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-tech-2',
    categoryId: 'tech-accessories',
    name: '4-Port Compact USB Hub',
    price: 499,
    quantity: '1 unit • USB 3.0',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80',
  },
];
