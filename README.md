# StudySprint

A small flashcard app that uses the **Leitner system** to schedule review. Create a deck, add cards, and study the cards you know least first.

**Live app:** https://studysprint-mu.vercel.app

## Features

- Create decks and see them listed on the home page
- Add cards (front = question, back = answer) to a deck
- Study mode: flip a card, then answer **Got it** or **Missed it**
- Each card's Leitner box is saved, so the next session starts with the weakest cards
- Validation with clear error messages, and a layout that works on a phone

## Leitner rules

| Answer | New box |
|---|---|
| Got it | box + 1, capped at 5 |
| Missed it | back to box 1 |

New cards start in box 1. A study session shows cards from the lowest box to the highest, and oldest first within each box.

## Tech stack

- **Next.js 14** (App Router, Server Actions) with TypeScript
- **Supabase** (Postgres) for storage
- **Tailwind CSS** for styling
- **Vitest** for tests
- **Vercel** for hosting

## Run it locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. In Supabase, open **SQL Editor** and run [docs/supabase-schema.sql](docs/supabase-schema.sql).
3. Create `.env.local` in the project root:
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SECRET_KEY=your-secret-or-service-role-key
   ```
   `.env.local` is gitignored. The secret key is used only in server code and never reaches the browser.
4. Start the dev server and open http://localhost:3000:
   ```bash
   npm run dev
   ```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run all tests once |
| `npm run lint` | Run ESLint |
| `npm run build` | Make a production build |

## Tests

32 tests across four files:

- `lib/leitner.test.ts`: box moves, the box-5 cap, and study order
- `lib/validation.test.ts`: required fields, trimming, and length limits (deck name 80, card sides 200)
- `app/actions.test.ts`: server actions reject invalid input and save Leitner boxes (Supabase mocked)
- `lib/supabase.test.ts`: the client skips the Next.js fetch cache, and a missing env var gives a clear error

## Project structure

```
app/            pages (home, deck, study) and server actions
components/     forms and the study session UI
lib/            Leitner logic, validation, Supabase client, types
docs/           PRD, tickets, database schema, reflection
```

## Docs

- [PRD](docs/prd.md)
- [Tickets](docs/tickets/)
- [Database schema](docs/supabase-schema.sql)
- [Reflection](docs/reflection.md)

## Deployment

The app is deployed on Vercel. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in **Vercel → Project → Settings → Environment Variables**. They are not stored in the repo.

## Author

Developed by **Muhammad Waqar** ([GitHub](https://github.com/MuhammadWaqar621)).
