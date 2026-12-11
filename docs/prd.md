# StudySprint - Product Requirements Document

## Problem & Users

Students and self-learners need an effective way to memorize facts, vocabulary, and concepts. Traditional study methods like re-reading notes are passive and inefficient. StudySprint solves this by implementing the Leitner spaced repetition system, which scientifically optimizes review intervals based on how well you know each card. Cards you struggle with appear more often; cards you know well fade into the background.

**Target Users:** Students, language learners, and anyone preparing for exams or certifications who want efficient memorization.

## User Stories

1. **As a student**, I can create a new deck so that I can organize my flashcards by subject.
2. **As a student**, I can add cards to a deck (with a question on the front and answer on the back) so that I can build my study material.
3. **As a student**, I can see a list of all my decks so that I can choose which one to study.
4. **As a student**, I can study a deck and see cards one at a time so that I can test my knowledge.
5. **As a student**, I can flip a card to reveal the answer so that I can check if I was right.
6. **As a student**, I can mark my answer as correct or wrong so that the system can track my progress.
7. **As a student**, I can see cards I struggle with more frequently (Leitner boxes) so that I learn them faster.

## Acceptance Criteria

### Deck Management
- [ ] Creating a deck with a valid name (1-80 chars) saves it to the database and shows it in the deck list
- [ ] Creating a deck with an empty name shows "Deck name is required"
- [ ] Creating a deck with a name over 80 characters shows "Deck name must be 80 characters or less"
- [ ] The deck list shows all decks with their names

### Card Management
- [ ] Adding a card with valid front (1-200 chars) and back (1-200 chars) saves it to the deck
- [ ] Adding a card with an empty front shows "Front is required"
- [ ] Adding a card with an empty back shows "Back is required"
- [ ] Adding a card with front over 200 characters shows "Front must be 200 characters or less"
- [ ] Adding a card with back over 200 characters shows "Back must be 200 characters or less"
- [ ] New cards start in box 1

### Study Mode
- [ ] Starting study mode shows the first card (front side)
- [ ] Clicking "Show Answer" flips the card to reveal the back
- [ ] Cards in lower boxes are shown before cards in higher boxes
- [ ] Clicking "Got it" (correct) moves the card up one box (max box 5)
- [ ] Clicking "Missed it" (wrong) moves the card back to box 1
- [ ] A card in box 5 answered correctly stays in box 5
- [ ] When all cards are reviewed, study mode shows "Session complete"
- [ ] Empty deck shows "No cards to study. Add some cards first."

## Out of Scope

The following features are explicitly NOT included in this MVP:

- User accounts, login, or authentication
- Sharing decks between users
- Editing or deleting decks after creation
- Editing or deleting cards after creation
- Images, audio, or rich text in cards
- Import/export functionality
- Statistics pages, charts, or progress tracking
- Streaks, reminders, or notifications
- Dark mode or theme customization
- Mobile app (web only, but responsive)
- Any AI or paid external APIs

## Data Model

### Tables

#### `decks`
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY, default gen_random_uuid() |
| name | text | NOT NULL, CHECK (char_length between 1 and 80) |
| created_at | timestamptz | default now() |

#### `cards`
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY, default gen_random_uuid() |
| deck_id | uuid | NOT NULL, REFERENCES decks(id) ON DELETE CASCADE |
| front | text | NOT NULL, CHECK (char_length between 1 and 200) |
| back | text | NOT NULL, CHECK (char_length between 1 and 200) |
| box | int | NOT NULL, default 1, CHECK (box between 1 and 5) |
| created_at | timestamptz | default now() |

### Row Level Security
Both tables have RLS enabled with no policies, meaning only server-side code using the secret key can access them.

## Leitner Box Rules

The Leitner system uses 5 boxes to track card mastery:

1. **Box Assignment:**
   - All new cards start in **Box 1**
   - Boxes range from 1 (least known) to 5 (most known)

2. **Correct Answer:**
   - Card moves up one box: `newBox = Math.min(currentBox + 1, 5)`
   - A card in Box 5 stays in Box 5

3. **Wrong Answer:**
   - Card moves back to Box 1: `newBox = 1`
   - Regardless of which box it was in

4. **Study Order:**
   - Cards are shown in order of box number (ascending)
   - Box 1 cards shown first, then Box 2, etc.
   - Within the same box, order by creation date (oldest first)

5. **Session Behavior:**
   - Each study session reviews all cards in the deck once
   - After answering, the card's box is updated immediately
   - Session ends when all cards have been reviewed once

## Test Seams

Pure functions that all tests go through:

### `getNextBox(currentBox: number, isCorrect: boolean): number`
- Returns the new box number based on current box and answer correctness
- Pure function, no database access

### `validateCard(front: string, back: string): { valid: boolean; errors: string[] }`
- Validates card front and back text
- Returns validation result with error messages

### `validateDeckName(name: string): { valid: boolean; error?: string }`
- Validates deck name
- Returns validation result with error message

### `sortCardsByBox(cards: Card[]): Card[]`
- Sorts cards by box number ascending, then by created_at ascending
- Pure function for determining study order

## Technical Stack

- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Testing:** Vitest + React Testing Library
- **Deployment:** Vercel
- **Package Manager:** npm
