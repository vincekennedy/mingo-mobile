# Mingo mobile

The iOS and Android version of [Mingo](https://github.com/vincekennedy/mingo-app), a custom bingo game, built with Expo and React Native on the same Supabase backend as the web app.

This repo is set up for AI coding agents to do much of the work inside clear guardrails. Start with [AGENTS.md](AGENTS.md) and the [`ai/`](ai) folder.

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase URL and anon key (same project as the web app).
3. `npx expo start`, then scan the QR code with Expo Go on your phone.

## Checks

| Command | What it runs |
|---------|--------------|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint (Expo config) |
| `npm test` | Jest + React Native Testing Library |
| `npm run check` | All three, the same as CI |

`npm install` points git at `.githooks/`: commits run typecheck, lint and related tests, and pushes run the full `npm run check`. GitHub Actions runs `npm run check` on every PR.

## How the agent setup works

| File | Purpose |
|------|---------|
| `AGENTS.md` | Read by Codex, Cursor, Claude and other agents first: what the app is, commands, testing tiers, git rules |
| `ai/project-context.md` | The app, the stack, and how it maps to the web app |
| `ai/guardrails.md` | Hard limits, like no secrets in the app and no new native modules without asking |
| `ai/coding-standards.md` | Conventions for components, routing, Supabase and tests |
| `ai/review-checklist.md` | What to check in every PR, including an agent's |
| `ai/experiments.md` | What was tried and why, so agents don't repeat dead ends |
| `ai/prompts/` | Reusable prompts for common jobs |
| `.githooks/` | Checks before every commit and push |
| `.cursor/hooks.json` | Stops a Cursor agent from skipping the hooks or force-pushing main |
| `.github/workflows/ci.yml` | Typecheck, lint and tests on every PR |
