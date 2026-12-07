# CampusStore

**A Campus Essentials Browsing App built with React Native, Expo, TypeScript, and Supabase**

CampusStore is a mobile application that helps students browse everyday campus essentials such as stationery, snacks, study materials, water bottles, study gear, and room accessories.

The project is developed progressively through **10 assignments in one continuous repository**. It begins with a static home screen, adds interactive category browsing and navigation, and then migrates the catalogue from local arrays to a secure, read-only Supabase backend.

> **Project Type:** React Native Mobile Application  
> **Framework:** React Native + Expo  
> **Language:** TypeScript  
> **Navigation:** Expo Router  
> **Backend:** Supabase Data API  
> **Database:** PostgreSQL  
> **Repository:** `campusstore-mobile`

---

## Table of Contents

- [Features](#-features)
- [Assignment Roadmap](#-assignment-roadmap)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Supabase Setup](#-supabase-setup)
- [Environment Variables](#-environment-variables)
- [Database Design](#-database-design)
- [Application Architecture](#-application-architecture)
- [How the App Works](#-how-the-app-works)
- [Security](#-security)
- [Testing Scenarios](#-testing-scenarios)
- [Learning Outcomes](#-learning-outcomes)
- [Project Scope](#-project-scope)

---

## ✨ Features

### Mobile application

- CampusStore branding, welcome header, and campus location.
- Search input with clear functionality and a conditional search preview.
- Data-driven category grid with reusable `CategoryCard`.
- Stack and tab navigation using Expo Router.
- Dynamic category detail route using `[id].tsx`.
- Reusable `ProductCard` with product image, name, quantity, and price.
- Category-specific product listings.
- Two-column product catalogue using `FlatList`.
- Loading, request-error, empty-catalogue, and invalid-category states.
- Live category and product data fetched from Supabase.
- Product-specific ADD placeholder alert.

### Backend and database

- PostgreSQL relational schema with primary and foreign keys.
- Seed data for campus categories and products.
- SQL filtering, sorting, joins, grouping, and update exercises.
- Supabase Data API configured for read-only catalogue access.
- Row Level Security (RLS) and SQL grants.
- Postman verification of public reads and denied write requests.

---

## 🧭 Assignment Roadmap

The project has two progressive phases. Each assignment extends the same `campusstore-mobile` repository and retains the features built earlier.

| Assignment | Milestone | Main concepts |
|---|---|---|
| A1 | Static Home Screen | Expo, View, Text, SafeAreaView, StyleSheet, Flexbox, ScrollView |
| A2 | Interactive Home | `useState`, controlled TextInput, conditional rendering, Pressable, typed arrays, props, callbacks, `map()` |
| A3 | Category Navigation | Expo Router Stack and tabs, dynamic `[id]` route, route parameters, `find()`, fallback UI |
| A4 | Product Data and Cards | Product type, category relationship, `filter()`, reusable ProductCard |
| A5 | Local Product Catalogue | `FlatList`, `renderItem`, `keyExtractor`, two-column grid, empty and invalid states |
| A6 | Relational Database Schema | Supabase, PostgreSQL tables, identity columns, primary/foreign keys, constraints, RLS |
| A7 | Seed Data and SQL Exercises | `INSERT`, `SELECT`, `WHERE`, `ILIKE`, `ORDER BY`, `JOIN`, `COUNT`, `GROUP BY`, `UPDATE` |
| A8 | Data API Security and Postman | Data API exposure, SQL grants, RLS policies, publishable key, GET and denied-write tests |
| A9 | Live Categories | Supabase JS SDK, environment variables, `useEffect`, asynchronous fetch, loading/error/empty states |
| A10 | Live Product Catalogue | Dynamic route fetching, `eq` filtering, `maybeSingle`, `Promise.all`, ID normalization, final `FlatList` |

**Assessment:** A1–A5 = 100 marks. A6–A10 = 100 marks. Each assignment is worth 20 marks.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing |
| TypeScript | Type safety and typed component props |
| Expo Router | Stack, tabs, and dynamic route navigation |
| StyleSheet | Component styling |
| Flexbox | Responsive layouts |
| React Hooks (`useState`, `useEffect`) | UI state and data fetching |
| ScrollView | Scrollable home content |
| FlatList | Product catalogue rendering |
| Supabase | Hosted backend and Data API |
| PostgreSQL | Relational database |
| Postman | API request and permission testing |
| Git and GitHub | Version control and milestone submissions |

---

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Android Studio with an Android Emulator, or a physical Android device
- Expo Go or an appropriate Expo development build
- A Supabase account and project for Assignments 9–10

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

The Supabase SDK is required for the live-data milestones. If it is not already listed in `package.json`, install it:

```bash
npm install @supabase/supabase-js
```

### 4. Configure Supabase

Follow the [Supabase Setup](#-supabase-setup) and [Environment Variables](#-environment-variables) sections before running the completed live catalogue.

### 5. Start the Expo development server

```bash
npx expo start
```

### 6. Preview the application

**Android Emulator**
- Start an Android Virtual Device from Android Studio.
- Press `a` in the Expo terminal.

**Physical Android device**
- Install Expo Go if the project configuration supports it.
- Connect the phone and laptop to the same network.
- Scan the QR code shown by Expo.

**Web preview (if web dependencies are configured)**

```bash
npx expo start --web
```

---

## ☁️ Supabase Setup

The completed application uses a Supabase project owned by the developer. Do not use or modify an instructor's project or production data.

1. Create a Supabase project.
2. Open the project's **SQL Editor**.
3. Run `database/schema.sql` to create the catalogue tables.
4. Run `database/seed.sql` to insert the campus categories and products.
5. Run the relevant exercises in `database/queries.sql`.
6. Configure read-only permissions and policies using `database/permissions.sql`.
7. Confirm that the Data API exposes the required `public` tables.
8. Verify the API requests in Postman.
9. Add the project URL and publishable key to your local `.env` file.

Check the SQL scripts before executing them. Avoid running duplicate table-creation statements or duplicating seed records.

---

## 🔑 Environment Variables

Create a `.env` file in the project root using `.env.example` as a template:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key
```

The `.env.example` file should contain blank placeholders:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

Ensure `.env` is listed in `.gitignore`.

**Security rules:**

- Use the Supabase publishable key in the Expo application.
- Never put the database password or secret/service-role key in client-side code.
- Never commit `.env`, private credentials, access tokens, or privileged keys.
- A publishable key does not itself make a table safe; database grants and RLS policies must enforce the intended access.

Restart the Expo development server after changing environment variables.

---

## 🗄️ Database Design

The catalogue uses two related PostgreSQL tables: `public.category` and `public.products`.

### `public.category`

| Column | Description |
|---|---|
| `id` | Generated numeric identity primary key (`bigint`) |
| `name` | Required unique category name |
| `image` | Required category image URL |
| `created_at` | Timestamp with `now()` default |

### `public.products`

| Column | Description |
|---|---|
| `id` | Generated numeric identity primary key |
| `name` | Required product name |
| `image` | Product image URL |
| `quantity` | Pack-size or quantity description |
| `price` | Non-negative `numeric(10, 2)` value |
| `stock` | Integer, default `0`, non-negative (included in the current schema) |
| `is_available` | Boolean, default `true` (included in the current schema) |
| `created_at` | Timestamp with `now()` default |
| `category_id` | Required foreign key referencing `category.id` |

### One-to-many relationship

One category can contain multiple products. Each product belongs to an existing category through `products.category_id`.

```text
category
--------
id (PK)
name
image
created_at
   |
   | one-to-many
   v
products
--------
id (PK)
name
image
quantity
price
stock
is_available
created_at
category_id (FK)
```

The foreign key uses `ON DELETE RESTRICT`, preventing a category from being deleted while products still reference it. The price and stock constraints reject negative values.

### Database scripts

```text
database/
├── schema.sql       # Tables, constraints, and RLS enablement
├── seed.sql         # Campus categories and product records
├── queries.sql      # SQL practice and verification queries
└── permissions.sql  # Read-only grants and RLS policies
```

### Assignment 7 seed data

The current seed script contains:

- **6 campus categories:** Stationery & Notes, Study Snacks, Study Gear, Bottles & Mugs, Dorm & Room, and Tech & Cables.
- **16 distinct products** with numeric prices, pack-size descriptions, and HTTPS image URLs.
- Odd-count categories to test the two-column product grid.
- Products priced below ₹100 for filtering and sorting exercises.
- Category IDs resolved by category name rather than assuming sequential IDs.
- `ON CONFLICT (name) DO NOTHING` for safer repeatable category seeding.

The SQL exercises cover listing records, category filtering, case-insensitive partial matching with `ILIKE`, price filtering and sorting, `INNER JOIN`, `LEFT JOIN` with `GROUP BY`, and a targeted image URL update.

---

## 🔐 Security

CampusStore is designed as a **public, read-only catalogue**.

Three separate security layers are configured:

1. **Data API exposure:** Controls which schemas and tables are reachable through the Supabase HTTP API.
2. **SQL privileges:** The `anon` and `authenticated` roles receive `SELECT` access but not `INSERT`, `UPDATE`, or `DELETE` access to the catalogue tables.
3. **Row Level Security:** RLS policies determine which rows a permitted role can read. The category policy allows public category reads; the product policy exposes rows where `is_available = true`.

### Client key safety

- The publishable key can be used in the Expo client and Postman `apikey` header when the database permissions and RLS policies are correctly configured.
- The database password and secret/service-role key must remain private. They must never be included in the app bundle or committed to GitHub.

### Postman verification

Use your own project URL and publishable key. Do not paste real credentials into screenshots or documentation.

| Test | Expected result |
|---|---|
| GET all categories | `200 OK` with category rows |
| GET available products | `200 OK` with available products |
| GET products for a category | Only products matching the requested category ID |
| GET products below ₹100, sorted by price | Matching products in ascending price order |
| PATCH a product using the guest key | Write denied (`401`/`403` or permission error) |
| GET product after denied PATCH | Original database value remains unchanged |
| Temporarily mark a product unavailable | Product is omitted from public product reads; restore it after testing |

Example request patterns:

```http
GET <YOUR_PROJECT_URL>/rest/v1/category?select=id,name,image&order=id.asc
GET <YOUR_PROJECT_URL>/rest/v1/products?select=id,name,category_id,quantity,price,is_available&order=id.asc
GET <YOUR_PROJECT_URL>/rest/v1/products?category_id=eq.<CATEGORY_ID>&select=id,name,price,quantity
GET <YOUR_PROJECT_URL>/rest/v1/products?price=lt.100&order=price.asc&select=id,name,price
```

Add the header:

```http
apikey: <YOUR_PUBLISHABLE_KEY>
```

A successful SQL Editor query alone does not prove that public API access is configured correctly. Verify the actual API and denied-write behaviour.

---

## 🧱 Application Architecture

The following is the representative structure for the completed project. Adjust it if the actual repository contains additional files.

```text
campusstore-mobile/
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── queries.sql
│   └── permissions.sql
├── utils/
│   └── supabase.ts
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   └── explore.tsx
│   │   └── category/
│   │       └── [id].tsx
│   ├── components/
│   │   ├── CategoryCard.tsx
│   │   └── ProductCard.tsx
│   └── types/
│       ├── category.ts
│       └── product.ts
├── assets/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

### TypeScript models

The category model uses a string ID in the app, even though the database ID is numeric. Fetched IDs are normalized using `String(row.id)` before being used in route parameters.

```typescript
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

The final product model uses the database column name `category_id`:

```typescript
export type Product = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Normalize numeric product IDs to strings and prices to numbers when mapping database rows into the app's TypeScript model.

---

## 🔄 How the App Works

1. **Home screen:** Fetches category records from Supabase and displays them using reusable category cards. The search input shows a preview; it is not a backend product-search feature.
2. **Category navigation:** Selecting a category opens the dynamic `/category/[id]` route through Expo Router.
3. **Category lookup:** The category screen fetches the selected category using its route ID. `maybeSingle()` is used for the category record.
4. **Product lookup:** Products are fetched from Supabase with a category ID filter (`eq`). Category and product requests can run together using `Promise.all()`.
5. **Product grid:** The matching products are displayed in a two-column `FlatList`, with a category title, product count, and empty-state component.
6. **ADD action:** Pressing ADD displays a product-specific placeholder alert. It does not add a product to a cart or write to the database.

### Assignment 9 checkpoint

Assignment 9 migrates the Home screen categories to Supabase. At that intermediate checkpoint, the category detail screen may still use local product data aligned with the seeded category IDs.

### Assignment 10 final migration

Assignment 10 completes the migration:

- Category details and products both come from Supabase.
- The product query is filtered by `category_id`.
- Requests run again when the route ID changes.
- Old category/product data is cleared or reset while a new route is loading.
- Async results are guarded against stale responses after route changes or cleanup.
- Local catalogue data files and runtime imports/fallbacks are removed.
- A newly inserted or edited database product appears when its category is reopened, without changing app source code.

### Distinct UI states

The category screen should not treat every unsuccessful result as the same condition:

- **Loading:** The category and products are being requested.
- **Request error:** The backend request failed.
- **Category not found:** No category exists for the requested route ID.
- **Empty catalogue:** The category exists, but has no products.

For an odd number of products, keep the final row aligned using a layout-only empty cell. Do not insert a fake product into the database or product data.

---

## 🧪 Testing Scenarios

### Mobile application

| Test | Expected result |
|---|---|
| Open application | Home screen loads without crashing |
| Load Home categories | Categories are fetched from Supabase |
| Enter search text | Search preview appears |
| Clear search | Search preview disappears |
| Tap a category | Correct dynamic category screen opens |
| Change category route | Correct category and products are fetched again |
| Browse a category | Only products belonging to that category appear |
| Edit a product in Supabase | Updated data appears after reopening the category |
| Open an empty category | Empty catalogue message appears |
| Open an invalid category ID | Category not found message appears |
| Simulate a request failure | Error state appears, distinct from empty state |
| Tap ADD | Product-specific placeholder alert appears |
| Navigate back | Returns to the previous screen |
| Switch tabs | Tab navigation continues to work |
| Check odd product count | Last row remains aligned without a fake product |

### Database and API

- [ ] Both tables exist with the intended columns and constraints.
- [ ] Generated primary keys work.
- [ ] Negative price and invalid category references are rejected.
- [ ] Seed data has the required categories and products.
- [ ] SQL filters, sorting, joins, grouping, and targeted update work.
- [ ] RLS is enabled on both tables.
- [ ] Public roles can read intended catalogue rows but cannot write.
- [ ] Postman GET requests return expected JSON.
- [ ] Guest write attempt is denied and the record remains unchanged.
- [ ] No private credentials are committed.

### Final project checks

- [ ] Home categories are loaded from Supabase.
- [ ] Category details and products are loaded from Supabase.
- [ ] Local catalogue arrays and runtime fallbacks have been removed.
- [ ] Numeric database IDs are normalized for app routes and keys.
- [ ] Loading, error, empty, and not-found states are distinct.
- [ ] `FlatList` uses stable keys and a two-column layout.
- [ ] The odd-count layout cell is not counted as a product.
- [ ] TypeScript check and Expo demo succeed.

---

## 📚 Learning Outcomes

Through this project, I practiced:

- Building mobile interfaces using React Native core components.
- Styling responsive layouts using StyleSheet and Flexbox.
- Managing UI state using `useState`.
- Fetching asynchronous data using `useEffect`.
- Creating reusable components with typed props and callbacks.
- Working with arrays using `map()`, `find()`, and `filter()`.
- Implementing dynamic navigation using Expo Router.
- Rendering structured data using `FlatList`.
- Handling loading, error, empty, and invalid states.
- Designing relational PostgreSQL tables and constraints.
- Writing SQL queries using filtering, sorting, joins, and aggregation.
- Connecting a React Native app to Supabase.
- Configuring read-only API access using SQL grants and RLS.
- Testing API behaviour with Postman.
- Maintaining a project through Git commits and milestone tags.

---

## ⚠️ Project Scope

CampusStore is a **read-only product-browsing application**, not a complete e-commerce application.

The project intentionally does not include:

- Authentication or user accounts.
- Shopping cart state or quantity management.
- Checkout, payments, or order placement.
- Persistent local storage.
- Redux or Context API.
- Realtime subscriptions or storage uploads.
- A custom Express backend.
- A real backend product-search interface.
- Advanced UI libraries or animation systems.

The ADD button displays a product-specific placeholder alert only. It does not create a cart item or update the database.

---

**CampusStore — Browse campus essentials in one place.**
