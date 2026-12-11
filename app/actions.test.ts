import { describe, it, expect, vi, beforeEach } from 'vitest';

// --- Fake Supabase: records every call so tests can assert on them ---
const insert = vi.fn();
const update = vi.fn();
let storedCard: { box: number; deck_id: string } | null = null;

function fakeTable() {
  const chain = {
    insert: (row: unknown) => {
      insert(row);
      return Promise.resolve({ error: null });
    },
    update: (row: unknown) => {
      update(row);
      return { eq: () => Promise.resolve({ error: null }) };
    },
    select: () => chain,
    eq: () => chain,
    order: () => Promise.resolve({ data: [], error: null }),
    maybeSingle: () => Promise.resolve({ data: storedCard, error: null }),
  };
  return chain;
}

vi.mock('@/lib/supabase', () => ({
  getSupabase: () => ({ from: () => fakeTable() }),
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { createCardAction, createDeckAction, answerCard } from './actions';

const empty = { ok: false, errors: [] };

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  Object.entries(fields).forEach(([k, v]) => data.set(k, v));
  return data;
}

beforeEach(() => {
  insert.mockClear();
  update.mockClear();
  storedCard = null;
});

describe('createCardAction (server validation)', () => {
  it('rejects an empty front with "Front is required" and does not save', async () => {
    const result = await createCardAction(empty, form({ deckId: 'd1', front: '', back: 'Paris' }));
    expect(result.ok).toBe(false);
    expect(result.errors).toContain('Front is required');
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects a 201-character back and does not save', async () => {
    const result = await createCardAction(
      empty,
      form({ deckId: 'd1', front: 'Capital of France?', back: 'x'.repeat(201) })
    );
    expect(result.errors).toContain('Back must be 200 characters or less');
    expect(insert).not.toHaveBeenCalled();
  });

  it('saves a valid card trimmed and in box 1', async () => {
    const result = await createCardAction(
      empty,
      form({ deckId: 'd1', front: '  Capital of France?  ', back: ' Paris ' })
    );
    expect(result).toEqual({ ok: true, errors: [] });
    expect(insert).toHaveBeenCalledWith({
      deck_id: 'd1',
      front: 'Capital of France?',
      back: 'Paris',
      box: 1,
    });
  });
});

describe('createDeckAction (server validation)', () => {
  it('rejects a blank deck name and does not save', async () => {
    const result = await createDeckAction(empty, form({ name: '   ' }));
    expect(result.errors).toEqual(['Deck name is required']);
    expect(insert).not.toHaveBeenCalled();
  });
});

describe('answerCard (Leitner update in the database)', () => {
  it('a card in box 4 answered wrong is saved in box 1', async () => {
    storedCard = { box: 4, deck_id: 'd1' };
    const result = await answerCard('c1', false);
    expect(result.newBox).toBe(1);
    expect(update).toHaveBeenCalledWith({ box: 1 });
  });

  it('a card in box 5 answered correctly stays in box 5', async () => {
    storedCard = { box: 5, deck_id: 'd1' };
    const result = await answerCard('c1', true);
    expect(result.newBox).toBe(5);
    expect(update).toHaveBeenCalledWith({ box: 5 });
  });

  it('returns an error for a card that does not exist', async () => {
    storedCard = null;
    const result = await answerCard('missing', true);
    expect(result.error).toBe('Card not found');
    expect(update).not.toHaveBeenCalled();
  });
});
