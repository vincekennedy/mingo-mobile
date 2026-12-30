# Experiments

Log trials, tool evaluations and rejected approaches, so future sessions don't repeat dead ends.

| Date | Experiment | Result | Keep? | Notes |
|------|------------|--------|-------|-------|
| 2026-12 | React Native over Flutter or native-only for the mobile Mingo | Chosen | Yes | Reuses Mingo's React and TypeScript and its Supabase backend; RN was a skills gap worth closing |
| 2026-12 | Separate `mingo-mobile` repo instead of a monorepo with the web app | Chosen | Yes | Web app and its deploys stay untouched; agent setup is easy to show on its own |
| 2026-12 | Scaffold from `create-expo-app` default template (SDK 58), then reset to a blank app | Done | Yes | Kept Expo's own agent guidance in AGENTS.md |
| 2026-12 | Plain git hooks in `.githooks/` instead of Husky | Chosen | Yes | No extra dependency; `npm install` sets `core.hooksPath` |
| 2026-12 | Testing an env helper that reads `process.env.EXPO_PUBLIC_*` at runtime | Failed | No | Expo inlines those values when bundling, so tests can't change them; pass values in instead (`toSupabaseConfig`) |

## How to add an entry

1. One row per meaningful trial (a tool, an architecture choice, a failed fix).
2. Mark **Keep?** clearly so agents don't re-propose rejected paths.
3. Link the PR or file when useful.
