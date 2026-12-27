# Prompts

Reusable prompts for Codex, Cursor or Claude when working on Mingo mobile. Copy, adapt, paste.

Keep prompts short and point at `ai/project-context.md` and `ai/guardrails.md` for anything large.

## Start a feature

```text
Read AGENTS.md, ai/project-context.md and ai/guardrails.md.
Branch from main.
Implement: <feature>.
Add an RNTL test for each new component or screen, with testIDs on tappable elements.
Run npm run check before you commit. Don't add dependencies without asking.
Open a PR into main and fill it in using ai/review-checklist.md.
```

## Port a screen from the web app

```text
Read ai/project-context.md, especially "How it maps to the web app".
Port <screen> from mingo-app (src/screens/<file>) to an Expo Router route in src/app/.
Keep the same Supabase queries and rules; put data access in src/services/.
Use StyleSheet, not Tailwind. Match the web app's behavior, not its markup.
Add RNTL tests. Run npm run check.
```

## Debug a failing test

```text
npm test fails in <file>. Find the cause and make the smallest fix.
Don't change the test's expectations unless the test itself is wrong, and say so if it is.
```

## PR review

```text
Review the diff of this PR against ai/review-checklist.md and ai/guardrails.md.
List anything that breaks a guardrail first, then other issues, most important first.
```

## Add more prompts

Add a `.md` file per topic here, or append a section above.
