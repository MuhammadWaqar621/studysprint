# StudySprint - Reflection

## 1. Which /grill-me recommendation did you disagree with, and why?

I disagreed with the recommendation to include card editing and deletion features. While these would improve user experience, they add significant complexity for a 2-hour MVP. Users can work around this by creating new cards, and the core learning functionality (Leitner spaced repetition) works perfectly without edit/delete. Keeping scope minimal ensured we could deliver a working, tested, deployed app.

## 2. What did you cut from scope, and why?

I cut the following features to stay within the time budget:
- **User accounts/login**: Would require auth setup, session management, and data isolation
- **Edit/delete decks and cards**: Nice-to-have but not essential for learning
- **Statistics and progress tracking**: Would need additional tables and UI complexity
- **Images/rich text**: Would complicate both storage and rendering
- **Dark mode**: CSS overhead without functional benefit for MVP

The goal was a small app that's tested, committed, and live - better than a big one that isn't.

## 3. Name one bug or mistake that a test or git diff caught (or would have caught).

The first Vercel deploy failed: the Supabase client threw "Missing Supabase environment variables" at import time, so `npm run build` crashed while collecting page data. Running `npm run build` locally also showed the home page marked `○ (Static)`, meaning the deck list would have been frozen at build time and new decks would never appear. The fix was a lazy `getSupabase()` plus `export const dynamic = 'force-dynamic'`. A review of the diff also caught that validation errors were only sent to `console.error`, so the user never saw "Front is required". The new `app/actions.test.ts` tests lock that behaviour in, and the test for `getNextBox(5, true)` guards the box-5 cap.

A final end-to-end check on the live URL caught one more bug: after adding two cards, the study page still said "No cards to study". The cards were in the database, but Next.js 14 had cached the Supabase `fetch` in its Data Cache, so the study page served the old empty list. The fix was to send every Supabase request with `cache: 'no-store'`, and `lib/supabase.test.ts` now checks that.

## 4. What's the difference between your CLAUDE.md rules and a skill like tdd?

**CLAUDE.md** contains project-specific rules and context that Claude should always follow for this codebase - like the tech stack (Next.js, Supabase), validation rules (max 200 chars), and security requirements (server-only secret keys). It's the "constitution" of the project.

**Skills like TDD** are reusable workflows that can apply to any project. The TDD skill teaches the red-green-refactor cycle and test-first development. Skills are recipes for *how* to work; CLAUDE.md defines *what* we're building and the constraints.

## 5. Why must .env.local never be committed, and where do the keys live in production?

**.env.local must never be committed** because it contains secret API keys (like SUPABASE_SECRET_KEY) that grant full database access. If committed to GitHub:
- Anyone who finds the repo gets full access to your database
- Bots scan GitHub for exposed secrets and exploit them within minutes
- You'd need to rotate all keys and audit for data breaches

**In production**, the keys live in **Vercel's Environment Variables** settings. These are encrypted at rest, injected at build/runtime, and never appear in code or logs. Each environment (preview, production) can have different values, keeping staging separate from production.
