# Ticket 2: Add Cards to a Deck

## Summary
Implement the ability to add flashcards to a deck, with front/back text and validation.

## Dependencies
- Ticket 1 (App skeleton and decks)

## Acceptance Criteria
- [ ] Clicking a deck navigates to deck detail page
- [ ] Deck detail page shows the deck name and list of cards
- [ ] "Add Card" form with front and back text inputs
- [ ] Adding a card with valid front and back (1-200 chars each) saves to database
- [ ] New cards start in box 1
- [ ] Adding a card with empty front shows "Front is required"
- [ ] Adding a card with empty back shows "Back is required"
- [ ] Adding a card with front > 200 chars shows "Front must be 200 characters or less"
- [ ] Adding a card with back > 200 chars shows "Back must be 200 characters or less"

## Technical Notes
- Use server actions for card creation
- Create `validateCard()` pure function for validation logic
- Cards display should show front text and box number

## Tests Required
- `validateCard` returns valid for valid front and back
- `validateCard` returns "Front is required" for empty front
- `validateCard` returns "Back is required" for empty back
- `validateCard` returns error for front > 200 characters
- `validateCard` returns error for back > 200 characters

## Deliverables
- `/app/deck/[id]/page.tsx` - Deck detail page
- Updated `/app/actions.ts` - Add card server action
- Updated `/lib/validation.ts` - Card validation function
- Updated `/lib/validation.test.ts` - Card validation tests
