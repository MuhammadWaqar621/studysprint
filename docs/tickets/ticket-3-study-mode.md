# Ticket 3: Study Mode with Leitner Boxes

## Summary
Implement study mode that shows cards one at a time, allows flipping to see the answer, and updates the card's box based on correct/wrong answers using the Leitner system.

## Dependencies
- Ticket 1 (App skeleton and decks)
- Ticket 2 (Add cards)

## Acceptance Criteria
- [ ] "Study" button on deck detail page starts study mode
- [ ] Study mode shows first card's front side
- [ ] "Show Answer" button reveals the back of the card
- [ ] After showing answer, "Got it" and "Missed it" buttons appear
- [ ] Cards in lower boxes are shown before cards in higher boxes
- [ ] "Got it" moves card up one box (max box 5)
- [ ] "Missed it" moves card back to box 1
- [ ] Card in box 5 answered correctly stays in box 5
- [ ] After all cards reviewed, shows "Session complete"
- [ ] Empty deck shows "No cards to study. Add some cards first."

## Technical Notes
- Create `getNextBox()` pure function for Leitner logic
- Create `sortCardsByBox()` pure function for study order
- Use server action to update card box in database
- Study session state can be managed client-side

## Tests Required
- `getNextBox(2, true)` returns 3 (correct answer moves up)
- `getNextBox(5, true)` returns 5 (max box stays at 5)
- `getNextBox(4, false)` returns 1 (wrong answer goes to box 1)
- `getNextBox(1, false)` returns 1 (box 1 wrong stays at 1)
- `sortCardsByBox` returns cards sorted by box ascending

## Deliverables
- `/app/deck/[id]/study/page.tsx` - Study mode page
- `/lib/leitner.ts` - Leitner box logic functions
- `/lib/leitner.test.ts` - Leitner logic tests
- Updated `/app/actions.ts` - Update card box action
