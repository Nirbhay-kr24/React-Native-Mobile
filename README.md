# CampusStore Mobile

A progressive Expo / React Native mobile application for browsing campus essentials (stationery, snacks, study gear, bottles, and room essentials).

## Current Milestone: Assignment 2 — Interactive Home + Data-Driven Categories

**Git tag:** `assignment-2`

### Implemented in Assignment 2
- **Controlled Search** in [src/app/index.tsx](file:///src/app/index.tsx): `useState` binds `searchQuery` to `TextInput`, renders a conditional **Clear** `Pressable` when nonempty, and displays a `"Searching for: ..."` preview when `searchQuery.trim()` is nonempty (without filtering categories yet).
- **Typed Category Data** in [src/data/categories.ts](file:///src/data/categories.ts): Exports `Category` (`{ id: string; name: string; image: string }`) and 6 campus categories (`CATEGORIES`).
- **Reusable Category Card** in [src/components/CategoryCard.tsx](file:///src/components/CategoryCard.tsx): Accepts `category: Category` and `onPress: (category: Category) => void`, renders an accessible `Pressable`, `Image` (with offline fallback), and category name.
- **Responsive Category Grid**: Renders `CATEGORIES.map` with stable `category.id` keys in a 2-column `flexWrap` grid; tapping a card triggers an `Alert` with the selected category name.

### Previous Milestone: Assignment 1 (`assignment-1`)
- Static CampusStore Home screen with `SafeAreaView`, horizontal Flexbox header (`CampusStore`, tagline, `North Quad` campus badge), search `TextInput`, semester banner, and `Shop by Category` section.

## Getting Started

```bash
npm install
npx expo start
```

## Verification

```bash
npx eslint src/app/index.tsx src/components/CategoryCard.tsx src/data/categories.ts
npx tsc --noEmit
```
