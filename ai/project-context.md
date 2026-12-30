# Mingo mobile: project context

Living brief for people and AI agents. Update it when an architecture or product decision changes.

## What it is

Mingo is a custom bingo game. A host builds a game from their own item list (text and optional images), shares a short join code, and every player gets their own randomized board. Players mark squares and claim a win; the host confirms or rejects the claim.

The web app ([mingo-app](https://github.com/vincekennedy/mingo-app)) is the reference. This repo brings the same game to iOS and Android with React Native, on the **same Supabase project**, so web and mobile players can be in one game.

It is also a learning project: AI coding agents do much of the work inside the guardrails in this folder, and the setup itself is part of what's being shown.

## Stack

| Layer | Choice |
|-------|--------|
| App | Expo SDK 58, React Native 0.88, React 19, TypeScript (strict) |
| Navigation | Expo Router, file-based routes in `src/app/` |
| Backend | Supabase (Auth, Postgres with row level security, Storage, Realtime), shared with the web app |
| AI items | The web app's `/api/generate-items` route on Vercel (Gemini), called over HTTPS |
| Unit and component tests | Jest (`jest-expo` preset) + React Native Testing Library |
| End-to-end tests | Maestro (milestone 2) |
| Lint | ESLint with `eslint-config-expo` |
| CI | GitHub Actions: typecheck, lint, Jest on every PR |

## Layout

```
src/app/          routes only (screens and _layout files)
src/components/   shared UI
src/lib/          non-UI code (Supabase config, helpers)
**/__tests__/     Jest tests next to the code they test
ai/               agent context, standards, guardrails, checklist, prompts
.githooks/        pre-commit and pre-push checks
```

Keep non-route code out of `src/app/`.

## How it maps to the web app

| Web (mingo-app) | Mobile (this repo) |
|-----------------|--------------------|
| `screen` state machine in `App.tsx` | Expo Router routes in `src/app/` |
| `src/services/*` wrapping Supabase | Same idea in `src/services/*` (milestone 2), same tables and RLS |
| `VITE_SUPABASE_*` env vars | `EXPO_PUBLIC_SUPABASE_*` env vars |
| Browser session storage | Session kept on the device by the Supabase client (milestone 2) |
| Playwright | Jest + RNTL for components, Maestro for flows |
| Tailwind classes | `StyleSheet.create` |

The data model (`users`, `games`, `game_participants`, `board_states`, `win_claims`), win modes and join-code rules are documented in mingo-app's `ai/project-context.md` and `FULL_SCHEMA_RESTORE.sql`. Schema changes are made **in mingo-app**, never here, because both apps share the database.

## Status

- **Milestone 1 (this scaffold):** agent-ready repo. Placeholder home screen, Supabase config helper, tests, hooks, CI.
- **Milestone 2 (next):** core game. Guest join by code, a random board, marking squares, claiming a win, and a host screen to confirm or reject claims, with RNTL tests per screen and one Maestro flow for join, mark and claim.
