import { Card } from './types';

/**
 * Calculates the next box for a card based on whether the answer was correct.
 * Leitner system rules:
 * - Correct answer: move up one box (max 5)
 * - Wrong answer: go back to box 1
 *
 * @param currentBox - The current box number (1-5)
 * @param isCorrect - Whether the answer was correct
 * @returns The new box number (1-5)
 */
export function getNextBox(currentBox: number, isCorrect: boolean): number {
  if (isCorrect) {
    return Math.min(currentBox + 1, 5);
  }
  return 1;
}

/**
 * Sorts cards by box number (ascending) for study order.
 * Cards in lower boxes are shown first (they need more practice).
 * Within the same box, cards are sorted by creation date (oldest first).
 *
 * @param cards - Array of cards to sort
 * @returns New sorted array of cards
 */
export function sortCardsByBox(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => {
    // First sort by box (ascending - lower boxes first)
    if (a.box !== b.box) {
      return a.box - b.box;
    }
    // Then by creation date (oldest first)
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });
}
