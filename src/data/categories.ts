import type { Category } from '@/types/category';

// Temporary A9 checkpoint data aligned with seeded DB IDs ('1'..'6').
// Removed in Assignment 10 when CategoryScreen migrates to live Supabase queries.
export const CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Stationery & Notes',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    name: 'Study Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    name: 'Dorm & Room',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '6',
    name: 'Tech & Cables',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  },
];
