# CampusStore Mobile

A progressive Expo / React Native mobile application for browsing campus essentials (stationery, study snacks, study gear, bottles & mugs, dorm & room essentials, and tech accessories). Built across 5 progressive milestones (`assignment-1` through `assignment-5`) using Class 1 and Class 2 React Native and Expo Router fundamentals.

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) (src/app/(tabs)/_layout.tsx) [headerShown: false]
│   ├── Home (src/app/(tabs)/index.tsx)
│   │   ├── Controlled search bar + "Searching for: ..." preview
│   │   └── 2-column Category Grid (CategoryCard)
│   │       └── Tap category -> router.push({ pathname: '/category/[id]', params: { id } })
│   └── Explore (src/app/(tabs)/explore.tsx)
└── category/[id] (src/app/category/[id].tsx)
    ├── Invalid ID -> "Category not found" screen + Back to Home
    └── Valid ID -> 2-column FlatList of ProductCards
        ├── ListHeaderComponent -> Category hero banner & item count
        ├── ListEmptyComponent -> "No products in <Category> yet"
        └── ADD Pressable -> Product-specific "Cart Coming Soon" Alert
```

## Folder Tree

```text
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
  data/
    categories.ts
    products.ts
```

## TypeScript Models

### `Category` ([src/data/categories.ts](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/data/categories.ts))

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### `Product` ([src/data/products.ts](file:///c:/Users/nirbh/Downloads/React-Native-Mobile/src/data/products.ts))

```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

1. **Home Shell & Safe Area (A1)**: Launch app on phone/emulator; verify header (`CampusStore`, `"Ready for your next class"`, `North Quad` badge), search `TextInput`, semester banner, and `Shop by Category` section render cleanly within safe areas.
2. **Controlled Search & Clear (A2)**: Type `"notebook"` in search; verify `"Searching for: notebook"` preview and **Clear** button appear. Tap **Clear**; verify input resets and preview disappears. Categories remain unfiltered.
3. **Tab & Stack Navigation (A3)**: Switch between **Home** and **Explore** tabs. Tap any category on Home; verify `category/[id]` opens on the root `Stack` with the matching header title and Back navigation returns to Home.
4. **Product Filtering & ADD Alert (A4)**: Open each of the 6 categories; verify only products with matching `categoryId` appear (2 products per category, 12 total). Tap **ADD** on a product; verify the `Alert` displays that product's exact name and `₹` price.
5. **Two-Column FlatList & Distinct Empty/Invalid States (A5)**:
   - Verify products render in a 2-column `FlatList` grid with `ListHeaderComponent` showing category title and item count.
   - Navigate to an unknown route (e.g. `/category/999`); verify the `"Category not found"` view renders without crashing.
   - For a valid category with 0 matching products, `ListEmptyComponent` renders `"No products in <Category> yet"` (distinct from `"Category not found"`).

## Screenshots

Capture screenshots from your Android emulator, iOS simulator, or Expo Go device into `docs/screenshots/` for final submission:

- `docs/screenshots/01-home.png` — CampusStore Home with search preview and category grid
- `docs/screenshots/02-category-grid.png` — Two-column `FlatList` product catalog
- `docs/screenshots/03-add-alert.png` — Product-specific `ADD` placeholder alert
- `docs/screenshots/04-invalid-category.png` — `"Category not found"` fallback screen

## Getting Started

```bash
npm install
npx expo start
```

## Verification

```bash
npx eslint 'src/app/_layout.tsx' 'src/app/(tabs)/_layout.tsx' 'src/app/(tabs)/index.tsx' 'src/app/category/[id].tsx' 'src/components/CategoryCard.tsx' 'src/components/ProductCard.tsx' 'src/data/categories.ts' 'src/data/products.ts'
npx tsc --noEmit
npx expo export --platform web
```
