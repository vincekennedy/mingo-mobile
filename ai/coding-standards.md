# Coding standards

Prefer matching existing code over introducing new patterns.

## General

- Change only what the task needs; no drive-by refactors.
- Keep it simple; no speculative abstractions.
- TypeScript strict. No `any` without a comment saying why.
- Use the `@/` import alias for anything under `src/`.
- File names in kebab-case (`welcome-card.tsx`); components in PascalCase.

## React Native

- Function components and hooks only.
- Styles with `StyleSheet.create` at the bottom of the file.
- Give every element a user taps or reads in a test a `testID`, so RNTL and Maestro can find it.
- Lists of game items or players use `FlatList`, not `map` inside a `ScrollView`.
- Respect safe areas and both light and dark mode on new screens.
- User-facing errors are short, plain messages on screen; log details with `console.error`.

## Routing

- Every file in `src/app/` is a route; `_layout.tsx` files define navigators.
- Import `Link`, `router` and `useLocalSearchParams` from `expo-router`.
- Join links should keep working as deep links (`mingomobile://join/<code>`), matching the web app's `/join/:code`.

## Supabase

- All data access goes through `src/services/*` and one shared client in `src/lib/`.
- Read env values with a literal `process.env.EXPO_PUBLIC_...` (Expo inlines them when bundling).
- Treat RLS as part of the product; if a query needs a new policy, raise it for mingo-app.

## Tests

- Each new component or screen gets an RNTL test in a `__tests__` folder next to it.
- Test what a user sees and does (text, taps), not implementation details.
- Keep pure logic (board generation, win detection) in `src/lib/` with plain Jest tests.

## Git

- Branch from `main`; PR into `main`.
- Commit messages explain **why**.
- Commit only when asked.
