# CampusStore

**A Campus Essentials Browsing App built with React Native and Expo**

CampusStore is a mobile application designed to help students browse everyday campus essentials such as stationery, snacks, study materials, water bottles, and room accessories.

The project is developed progressively through five assignments, starting with a static home screen and extending into a complete category-based product browsing experience.

> **Project Type:** React Native Mobile Application  
> **Framework:** React Native + Expo  
> **Language:** TypeScript  
> **Navigation:** Expo Router  
> **Repository:** `campusstore-mobile`

---

## 🗄️ Assignment 6 — Relational Database Schema (`database/schema.sql`)

The mobile app continues to use its Assignment 5 local arrays at this milestone while the PostgreSQL schema is prepared in [database/schema.sql](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/database/schema.sql).

### One-to-Many Relationship (`category` 1 ── * `products`)

- **`public.category`**: Stores campus aisles with a generated numeric identity `id` (`bigint generated always as identity primary key`), unique non-null `name`, non-null `image` URL, and `created_at` default (`now()`).
- **`public.products`**: Stores campus items with a generated numeric identity `id`, non-null `name`, `image`, `quantity`, nonnegative `price` (`numeric(10, 2) check (price >= 0)`), `stock` (`integer default 0 check (stock >= 0)`), `is_available` (`boolean default true`), `created_at` default (`now()`), and a required foreign key `category_id` referencing `public.category(id) on delete restrict`.
- **Referential Integrity**: One category can have many products, while every product must belong to an existing category. `ON DELETE RESTRICT` prevents deleting a category that still has linked products, and `CHECK (price >= 0)` rejects negative prices.
- **Row Level Security (RLS)**: Enabled on both `public.category` and `public.products` with no broad write policies.

### Applying the Schema in Supabase

1. Open your own Supabase project → **SQL Editor**.
2. Paste and run [database/schema.sql](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/database/schema.sql) once.
3. Verify in **Table Editor** that `category` and `products` exist with RLS enabled, and enable explicit Data API exposure for `category` and `products` in **Project Settings → Data API**.

---

## 🌱 Assignment 7 — Seed Data & SQL Exercises (`database/seed.sql`, `database/queries.sql`)

- **Seed Script** ([database/seed.sql](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/database/seed.sql)):
  - Seeds **6 original campus categories** (`Stationery & Notes`, `Study Snacks`, `Study Gear`, `Bottles & Mugs`, `Dorm & Room`, `Tech & Cables`) using `ON CONFLICT (name) DO NOTHING` so manual Table Editor insertions are never duplicated.
  - Seeds **16 distinct campus products** with numeric prices, pack-size quantities, and HTTPS image URLs, resolving `category_id` dynamically by category name (`JOIN public.category`) rather than assuming sequential IDs.
  - Includes **odd-count categories** (3 items each in `Stationery & Notes`, `Study Snacks`, `Study Gear`, and `Bottles & Mugs`) for later 2-column grid testing, plus items below ₹100 (`₹65`, `₹75`, `₹95`).
- **SQL Query Exercises** ([database/queries.sql](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/database/queries.sql)):
  1. List all categories and all products.
  2. Filter products by a selected category.
  3. Case-insensitive partial name search using `ILIKE`.
  4. Filter products priced below ₹100 sorted by ascending `price`.
  5. `INNER JOIN` products with category names.
  6. `LEFT JOIN` + `GROUP BY` product counts per category (including empty categories).
  7. Targeted `UPDATE` of one product's `image` URL with `WHERE` + verification `SELECT`.

---

## 🔐 Assignment 8 — Data API Security & Postman Verification (`database/permissions.sql`)

### Security Layers Distinguished

1. **Data API / Table Exposure**: Controls which schemas and tables (`public.category`, `public.products`) are reachable through Supabase PostgREST HTTP endpoints.
2. **Operation Privileges (SQL Grants)**: `GRANT SELECT` and `REVOKE INSERT, UPDATE, DELETE, TRUNCATE` on `category` and `products` for `anon` and `authenticated` ensure client roles can only read, never write.
3. **Row-Level Security (RLS) Policies**: Filters which rows a permitted role can see. `category` allows `SELECT` for all rows (`using (true)`), while `products` restricts `SELECT` to available items (`using (is_available = true)`).

### Client Key Safety

- The **publishable (`anon`) key** is safe to send in Postman `apikey` headers and bundle in Expo clients because database grants and RLS enforce read-only access.
- The **database password** and **secret / `service_role` key** bypass RLS and have full privileges; they must never be committed or placed in client code.

### Redacted Postman Verification Checklist

Set header `apikey: <YOUR_PUBLISHABLE_KEY>` on all requests against `<YOUR_PROJECT_URL>`:

- **GET all categories**: `GET <YOUR_PROJECT_URL>/rest/v1/category?select=id,name,image&order=id.asc` → `200 OK` with category JSON rows.
- **GET all available products**: `GET <YOUR_PROJECT_URL>/rest/v1/products?select=id,name,category_id,quantity,price,is_available&order=id.asc` → `200 OK` with available products.
- **GET products by category ID**: `GET <YOUR_PROJECT_URL>/rest/v1/products?category_id=eq.<CATEGORY_ID>&select=id,name,price,quantity` → `200 OK` with matching items only.
- **GET products filtered/sorted by price**: `GET <YOUR_PROJECT_URL>/rest/v1/products?price=lt.100&order=price.asc&select=id,name,price` → `200 OK` sorted ascending.
- **Denied write test (guest key)**: `PATCH <YOUR_PROJECT_URL>/rest/v1/products?id=eq.<PRODUCT_ID>` with `{"price": 1}` → `401` / `403` (`permission denied for table products`); subsequent `GET` confirms price is unchanged.
- **Availability policy check**: Temporarily set `is_available = false` for one product in SQL Editor, confirm it disappears from `GET /rest/v1/products`, then restore `is_available = true`.

---

## 🔌 Assignment 9 — Expo SDK Integration & Live Categories (`utils/supabase.ts`, `src/types/category.ts`)

- **Supabase Client** ([utils/supabase.ts](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/utils/supabase.ts)): Uses `@supabase/supabase-js` with `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). Missing configuration sets `supabaseConfigError` so the UI displays a readable message instead of crashing.
- **Environment Setup**: Copy [.env.example](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/.env.example) to `.env` and fill in your Supabase project URL and publishable key (`.env` is gitignored).
- **Normalized Type** ([src/types/category.ts](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/types/category.ts)): `Category` (`id: string`, `name: string`, `image: string`). Numeric DB IDs are normalized via `String(row.id)`.
- **Live HomeScreen** ([src/app/(tabs)/index.tsx](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/app/(tabs)/index.tsx)): Fetches `id, name, image` from `category` in `useEffect` with cleanup (`isMounted`), displaying distinct loading, error, and empty states while preserving search preview, clear button, tabs, and category navigation.
- **Intermediate Checkpoint Limitation**: `CategoryScreen` ([src/app/category/[id].tsx](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/app/category/[id].tsx)) temporarily retains A5 local product data aligned to seeded DB IDs (`'1'`–`'6'`) until Assignment 10 migrates it to live Supabase queries.

---

## 🚀 Assignment 10 — Complete Live Product Catalogue (`src/types/product.ts`, `src/app/category/[id].tsx`)

- **Final Architecture**: All categories and products are fetched live from Supabase; `src/data/` local mock arrays have been completely removed.
- **Product Type** ([src/types/product.ts](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/types/product.ts)): Uses `category_id` (`string`), `id` (`string`), `name`, `image`, `quantity`, and numeric `price`.
- **Server-Filtered Category Screen** ([src/app/category/[id].tsx](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/app/category/[id].tsx)):
  - Runs `Promise.all` for category details (`maybeSingle()`) and products filtered by `eq('category_id', Number(id))`.
  - Refetches when the route `id` changes, resets stale state, and guards against out-of-order async responses with `isMounted`.
  - Distinguishes **loading**, **request error**, **category not found** (unknown ID), and **valid empty category** (`ListEmptyComponent`).
  - Preserves the two-column `FlatList` grid with a layout-only empty spacer cell for odd product counts (header item count always reflects real products only).
  - Keeps **ADD** as a product-specific `"Cart Coming Soon"` `Alert`.
- **Known Image / Network Limitations**: Remote HTTPS image URLs (Unsplash) require device network access; if an image fails to load offline or is blocked by a host, `CategoryCard` and `ProductCard` display an accessible initial-letter fallback box without crashing.

### Final Folder Tree

```text
database/
  schema.sql
  seed.sql
  queries.sql
  permissions.sql
utils/
  supabase.ts
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  types/
    category.ts
    product.ts
.env.example
.gitignore
README.md
```

---

## ✨ Features

### Assignment 1 – Static Home Screen
- CampusStore branding and welcome header.
- Campus location and tagline.
- Search input area.
- Scrollable home screen.
- Responsive layouts using Flexbox and StyleSheet.

### Assignment 2 – Interactive Home
- Controlled search input using `useState`.
- Clear search functionality.
- Conditional search preview.
- Data-driven category grid.
- Reusable `CategoryCard` component.
- Category selection using Pressable and Alert.

### Assignment 3 – Category Navigation
- Expo Router navigation.
- Root Stack and bottom Tab navigation.
- Dynamic category routes using `[id].tsx`.
- Category lookup using `find()`.
- Invalid category handling.
- Navigation between Home and category screens.

### Assignment 4 – Product Browsing
- Typed product data using TypeScript.
- Multiple products across campus categories.
- Category-based product filtering using `filter()`.
- Reusable `ProductCard` component.
- Product images, names, quantities, and prices.
- Product-specific ADD alerts.

### Assignment 5 – Final Browsing Experience
- Two-column product grid using `FlatList`.
- Reusable product rendering through `renderItem`.
- Stable list keys using `keyExtractor`.
- Category title and product count.
- Empty category handling.
- Separate invalid category screen.
- Improved spacing and responsive layouts.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing |
| TypeScript | Type safety |
| Expo Router | Navigation and routing |
| StyleSheet | Component styling |
| React Hooks (`useState`) | Local UI state |
| FlatList | Efficient product listing |
| Flexbox | Responsive layouts |

---

## 📁 Project Structure

```text
campusstore-mobile/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   └── explore.tsx
│   │   │
│   │   └── category/
│   │       └── [id].tsx
│   │
│   ├── components/
│   │   ├── CategoryCard.tsx
│   │   └── ProductCard.tsx
│   │
│   └── data/
│       ├── categories.ts
│       └── products.ts
│
├── assets/
├── package.json
├── tsconfig.json
└── README.md
```

*The folder structure may evolve as the assignments progress.*

---

## 📊 Data Models

### Category

```typescript
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### Product

```typescript
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Products are connected to categories through `categoryId`, allowing the application to display only the products belonging to the selected category.

---

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Expo-compatible development environment
- Android phone with Expo Go OR Android Emulator

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/campusstore-mobile.git
```

### 2. Navigate to the project

```bash
cd campusstore-mobile
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx expo start
```

### 5. Preview the application

**Option 1 – Physical Android device**

- Install Expo Go.
- Connect your phone and laptop to the same Wi-Fi network.
- Scan the QR code displayed in the terminal.

**Option 2 – Android Emulator**

- Start an Android Emulator.
- Press `a` in the Expo terminal.

**Option 3 – Web preview (if web dependencies are configured)**

```bash
npx expo start --web
```

---

## 🧪 Testing Scenarios

| Test | Expected Result |
|---|---|
| Open application | Home screen loads |
| Enter search text | Search preview appears |
| Clear search | Search preview disappears |
| Tap a category | Correct category screen opens |
| Open invalid category ID | Category not found message |
| Browse a category | Only related products appear |
| Tap ADD | Product-specific placeholder alert |
| Open empty category | Empty catalog message |
| Navigate back | Returns to previous screen |
| Switch tabs | Tab navigation works |

---

## 📸 Screenshots

Add screenshots of your actual running application below.

| Home Screen | Category Grid |
|---|---|
| `![Home](screenshots/home.png)` | `![Categories](screenshots/categories.png)` |

| Category Details | Product Catalog |
|---|---|
| `![Category](screenshots/category.png)` | `![Products](screenshots/products.png)` |

---

## 📚 Learning Outcomes

Through this project, I practiced:

- Building mobile interfaces using React Native core components.
- Managing component state using `useState`.
- Creating reusable components with typed props.
- Working with arrays using `map()`, `find()`, and `filter()`.
- Implementing dynamic navigation using Expo Router.
- Rendering structured data using FlatList.
- Handling empty and invalid states.
- Organizing a TypeScript-based React Native project.

---

## ⚠️ Project Scope

CampusStore is a product-browsing demonstration project.

- Uses local mock data.
- Does not include a backend or database.
- Does not implement authentication or payments.
- ADD buttons display placeholder alerts only.
- No actual shopping cart or checkout functionality.

---