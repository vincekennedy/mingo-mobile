# Guardrails

Hard limits for AI-assisted work on this repo.

## Always

- Confirm the stack: **Expo + React Native + Expo Router + Supabase**. Not bare React Native, not Next.js, not the web app's Vite setup.
- Check Expo docs for the SDK in `package.json` before using an Expo or React Native API (see AGENTS.md). APIs change every SDK.
- Run the testing tier that matches what you're about to do (AGENTS.md) before committing or pushing.
- Keep changes on a branch with a PR into `main`.

## Never

- Commit `.env.local`, keys or tokens, or paste them into code, docs, PRs or logs.
- Put the Supabase `service_role` key, or any secret, in the app. Everything `EXPO_PUBLIC_*` ships inside the app bundle.
- Add a new native module, or any dependency, without asking first. Say why it's needed and whether it still runs in Expo Go.
- Create or edit `ios/` or `android/` by hand. They're generated; configure native behavior in `app.json` and config plugins.
- Change the database schema or RLS from this repo. Schema lives in mingo-app, which the web app also depends on.
- Skip hooks (`--no-verify`), weaken a test to make it pass, or delete a failing test.
- Force-push `main`, amend pushed commits, or merge your own PR.
- Rewrite the app into a new architecture without an explicit request.

## Auth and privacy

- Guest join uses Supabase anonymous sign-in, as on the web. Keep guest flows working without an account.
- Password-reset screens must not reveal whether an email is registered.
- Don't log tokens or session objects.

## Scope

- One concern per change. Ask before large moves (a new state library, a UI kit, switching backends).
- If a pasted snippet is from another framework's quickstart (Next.js, bare React Native CLI), stop and check it fits Expo first.
