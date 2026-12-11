# Ticket 1: App Skeleton + Create and List Decks

## Summary
Set up the Next.js application with Tailwind CSS and Supabase integration. Implement the ability to create a deck and see a list of all decks.

## Dependencies
None (this is the first ticket)

## Acceptance Criteria
- [ ] Next.js 14+ app with App Router and TypeScript is initialized
- [ ] Tailwind CSS is configured
- [ ] Supabase client is set up with server-side access only
- [ ] Home page shows a list of all decks
- [ ] "Create Deck" form with name input
- [ ] Creating a deck with valid name (1-80 chars) saves to database
- [ ] Creating a deck with empty name shows "Deck name is required"
- [ ] Creating a deck with name > 80 chars shows "Deck name must be 80 characters or less"
- [ ] Vitest is configured and runs

## Technical Notes
- Use server actions for database operations
- Supabase secret key must only be used in server-side code
- Create `validateDeckName()` pure function for validation logic

## Tests Required
- `validateDeckName` returns valid for "My Deck"
- `validateDeckName` returns error for empty string
- `validateDeckName` returns error for 81+ character string

## Deliverables
- `/app/page.tsx` - Home page with deck list
- `/app/actions.ts` - Server actions for deck operations
- `/lib/supabase.ts` - Supabase client configuration
- `/lib/validation.ts` - Validation functions
- `/lib/validation.test.ts` - Tests for validation
