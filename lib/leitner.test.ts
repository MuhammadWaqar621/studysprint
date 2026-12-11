import { describe, it, expect } from 'vitest';
import { getNextBox, sortCardsByBox } from './leitner';
import { Card } from './types';

describe('getNextBox', () => {
  it('moves card from box 2 to box 3 on correct answer', () => {
    expect(getNextBox(2, true)).toBe(3);
  });

  it('keeps card in box 5 on correct answer (max box)', () => {
    expect(getNextBox(5, true)).toBe(5);
  });

  it('moves card from box 4 to box 1 on wrong answer', () => {
    expect(getNextBox(4, false)).toBe(1);
  });

  it('keeps card in box 1 on wrong answer', () => {
    expect(getNextBox(1, false)).toBe(1);
  });

  it('moves card from box 1 to box 2 on correct answer', () => {
    expect(getNextBox(1, true)).toBe(2);
  });

  it('moves card from box 3 to box 1 on wrong answer', () => {
    expect(getNextBox(3, false)).toBe(1);
  });

  it('moves card from box 4 to box 5 on correct answer', () => {
    expect(getNextBox(4, true)).toBe(5);
  });
});

describe('sortCardsByBox', () => {
  it('sorts cards by box number ascending', () => {
    const cards: Card[] = [
      { id: '1', deck_id: 'd1', front: 'Q1', back: 'A1', box: 3, created_at: '2024-01-01T00:00:00Z' },
      { id: '2', deck_id: 'd1', front: 'Q2', back: 'A2', box: 1, created_at: '2024-01-01T00:00:00Z' },
      { id: '3', deck_id: 'd1', front: 'Q3', back: 'A3', box: 2, created_at: '2024-01-01T00:00:00Z' },
    ];

    const sorted = sortCardsByBox(cards);

    expect(sorted[0].box).toBe(1);
    expect(sorted[1].box).toBe(2);
    expect(sorted[2].box).toBe(3);
  });

  it('given cards in boxes 3, 1, 2, the next card is the box-1 card', () => {
    const cards: Card[] = [
      { id: '1', deck_id: 'd1', front: 'Q1', back: 'A1', box: 3, created_at: '2024-01-01T00:00:00Z' },
      { id: '2', deck_id: 'd1', front: 'Q2', back: 'A2', box: 1, created_at: '2024-01-01T00:00:00Z' },
      { id: '3', deck_id: 'd1', front: 'Q3', back: 'A3', box: 2, created_at: '2024-01-01T00:00:00Z' },
    ];

    const sorted = sortCardsByBox(cards);

    expect(sorted[0].id).toBe('2'); // The box-1 card
  });

  it('sorts by creation date within same box', () => {
    const cards: Card[] = [
      { id: '1', deck_id: 'd1', front: 'Q1', back: 'A1', box: 1, created_at: '2024-01-03T00:00:00Z' },
      { id: '2', deck_id: 'd1', front: 'Q2', back: 'A2', box: 1, created_at: '2024-01-01T00:00:00Z' },
      { id: '3', deck_id: 'd1', front: 'Q3', back: 'A3', box: 1, created_at: '2024-01-02T00:00:00Z' },
    ];

    const sorted = sortCardsByBox(cards);

    expect(sorted[0].id).toBe('2'); // Oldest first
    expect(sorted[1].id).toBe('3');
    expect(sorted[2].id).toBe('1');
  });

  it('does not mutate the original array', () => {
    const cards: Card[] = [
      { id: '1', deck_id: 'd1', front: 'Q1', back: 'A1', box: 3, created_at: '2024-01-01T00:00:00Z' },
      { id: '2', deck_id: 'd1', front: 'Q2', back: 'A2', box: 1, created_at: '2024-01-01T00:00:00Z' },
    ];

    const sorted = sortCardsByBox(cards);

    expect(cards[0].box).toBe(3); // Original unchanged
    expect(sorted).not.toBe(cards); // Different array reference
  });
});
