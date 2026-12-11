# StudySprint - Reflection

## 1. Which /grill-me recommendation did you disagree with, and why?

I disagreed with adding edit and delete for cards and decks in the first version. It adds forms, confirmations and extra tests, while the core value (Leitner study) works without it, so I kept the MVP small enough to finish, test and deploy.

## 2. What did you cut from scope, and why?

I cut login/accounts, edit/delete, statistics, images and dark mode. Each one adds tables, UI or auth work, and a small app that is tested and live beats a big one that isn't.

## 3. Name one bug or mistake that a test or git diff caught (or would have caught).

An end-to-end check on the live URL showed "No cards to study" right after adding cards, because Next.js 14 cached the Supabase fetch and served an old empty list. Sending every Supabase request with `cache: 'no-store'` fixed it, and `lib/supabase.test.ts` now guards that.

## 4. What's the difference between your CLAUDE.md rules and a skill like tdd?

CLAUDE.md holds this project's rules that always apply (stack, validation limits, server-only secret key). A skill like tdd is a reusable workflow (red, green, refactor) that Claude loads when the task needs it, in any project.

## 5. Why must .env.local never be committed, and where do the keys live in production?

It holds the Supabase secret key, which gives full database access, and bots scan GitHub for leaked keys within minutes. In production the keys live in Vercel's Environment Variables, set in the project settings and never in the code.
