'use server';

import { revalidatePath } from 'next/cache';
import { getSupabase } from '@/lib/supabase';
import { validateDeckName, validateCard } from '@/lib/validation';
import { getNextBox } from '@/lib/leitner';
import { Card, Deck } from '@/lib/types';

/** State returned to client forms so they can show errors. */
export interface FormState {
  ok: boolean;
  errors: string[];
}

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function createDeckAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = readText(formData, 'name');
  const validation = validateDeckName(name);
  if (!validation.valid) {
    return { ok: false, errors: [validation.error ?? 'Invalid deck name'] };
  }

  const { error } = await getSupabase().from('decks').insert({ name: name.trim() });
  if (error) {
    console.error('createDeck failed:', error.message);
    return { ok: false, errors: ['Could not save the deck. Please try again.'] };
  }

  revalidatePath('/');
  return { ok: true, errors: [] };
}

export async function createCardAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const deckId = readText(formData, 'deckId');
  const front = readText(formData, 'front');
  const back = readText(formData, 'back');

  if (!deckId) {
    return { ok: false, errors: ['Deck is missing'] };
  }

  const validation = validateCard(front, back);
  if (!validation.valid) {
    return { ok: false, errors: validation.errors };
  }

  const { error } = await getSupabase()
    .from('cards')
    .insert({ deck_id: deckId, front: front.trim(), back: back.trim(), box: 1 });
  if (error) {
    console.error('createCard failed:', error.message);
    return { ok: false, errors: ['Could not save the card. Please try again.'] };
  }

  revalidatePath(`/deck/${deckId}`);
  return { ok: true, errors: [] };
}

export async function getDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from('decks')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    throw new Error(`Could not load decks: ${error.message}`);
  }
  return data ?? [];
}

export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await getSupabase()
    .from('decks')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error('getDeck failed:', error.message);
    return null;
  }
  return data;
}

export async function getCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from('cards')
    .select('*')
    .eq('deck_id', deckId)
    .order('created_at', { ascending: true });
  if (error) {
    throw new Error(`Could not load cards: ${error.message}`);
  }
  return data ?? [];
}

export async function answerCard(
  cardId: string,
  isCorrect: boolean
): Promise<{ newBox?: number; error?: string }> {
  const supabase = getSupabase();
  const { data: card, error: fetchError } = await supabase
    .from('cards')
    .select('box, deck_id')
    .eq('id', cardId)
    .maybeSingle();
  if (fetchError || !card) {
    return { error: 'Card not found' };
  }

  const newBox = getNextBox(card.box, isCorrect);
  const { error: updateError } = await supabase
    .from('cards')
    .update({ box: newBox })
    .eq('id', cardId);
  if (updateError) {
    console.error('answerCard failed:', updateError.message);
    return { error: 'Could not save your answer' };
  }

  revalidatePath(`/deck/${card.deck_id}`);
  return { newBox };
}
