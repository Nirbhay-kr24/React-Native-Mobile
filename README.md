# CampusStore Mobile

A progressive Expo / React Native mobile application for browsing campus essentials (stationery, snacks, study gear, bottles, and room essentials).

## Current Milestone: Assignment 1 — Foundation (CampusStore Home)

**Git tag:** `assignment-1`

### Implemented in Assignment 1
- **CampusStore Home Screen** ([src/app/index.tsx](file:///src/app/index.tsx)) built with core React Native primitives (`View`, `Text`, `ScrollView`, `TextInput`, `StyleSheet`) and `SafeAreaView` (`react-native-safe-area-context`).
- **Header**: Displays app name (`CampusStore`), tagline (`Ready for your next class`), and campus location badge (`North Quad`) in a horizontal Flexbox row (`flexDirection: 'row'`).
- **Search Area**: Uncontrolled `TextInput` with an informative placeholder for campus essentials.
- **Scrollable Content**: `ScrollView` with a semester essentials highlight banner and a **Shop by Category** section with introductory text.
- **Styling**: Organized via `StyleSheet.create` with consistent padding, contrast, typography, and safe-area handling.

## Getting Started

```bash
npm install
npx expo start
```

- Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

## Verification

```bash
npx eslint src/app/index.tsx
npx tsc --noEmit
```
