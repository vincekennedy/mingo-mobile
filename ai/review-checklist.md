# Review checklist

Use before opening a PR, and when reviewing an agent's PR.

## Product and UX

- [ ] The happy path works on the screens touched
- [ ] Error paths show a clear message; no silent failures
- [ ] Works in light and dark mode, and inside safe areas
- [ ] Guest flows still work without an account

## Mobile

- [ ] No new native module, or it was agreed and the PR says whether Expo Go still runs it
- [ ] No hand edits to `ios/` or `android/`
- [ ] Tappable elements have `testID`s

## Supabase and secrets

- [ ] Only `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` used; no `service_role`
- [ ] No keys, tokens or `.env.local` in the diff
- [ ] Any schema or RLS need is raised for mingo-app, not changed here

## Code and tests

- [ ] Diff limited to the request; no unrelated refactors
- [ ] Matches `ai/coding-standards.md`
- [ ] New components and screens have RNTL tests
- [ ] `npm run check` passes locally and CI is green
- [ ] No leftover debug logging or dead code

## Git

- [ ] Branch from `main`, PR into `main`
- [ ] Commit messages explain why
- [ ] PR description says what changed and how it was tested
