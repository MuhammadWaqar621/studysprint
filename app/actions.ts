'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';
import { validateDeckName, validateCard } from '@/lib/validation';
import { getNextBox } from '@/lib/leitner';

export async function createDeck(formData: FormData) {
  const name = formData.get('name') as string;

  const validation = validateDeckName(name);
  if (!validation.valid) {
    return { error: validation.error };
  }

  const { data, error } = await supabase
    .from('decks')
    .insert({ name: name.trim() })
    .select()
    .single();

  if (error) {
    return { error: 'Failed to create deck' };
  }

  revalidatePath('/');
  return { deck: data };
}

export async function getDecks() {
  const { data, error } = await supabase
    .from('decks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching decks:', error);
    return [];
  }

  return data;
}

export async function getDeck(id: string) {
  const { data, error } = await supabase
    .from('decks')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function getCards(deckId: string) {
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('deck_id', deckId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching cards:', error);
    return [];
  }

  return data;
}

export async function createCard(formData: FormData) {
  const deckId = formData.get('deckId') as string;
  const front = formData.get('front') as string;
  const back = formData.get('back') as string;

  const validation = validateCard(front, back);
  if (!validation.valid) {
    return { errors: validation.errors };
  }

  const { data, error } = await supabase
    .from('cards')
    .insert({
      deck_id: deckId,
      front: front.trim(),
      back: back.trim(),
      box: 1
    })
    .select()
    .single();

  if (error) {
    return { errors: ['Failed to create card'] };
  }

  revalidatePath(`/deck/${deckId}`);
  return { card: data };
}

export async function updateCardBox(cardId: string, isCorrect: boolean) {
  // First get the current box
  const { data: card, error: fetchError } = await supabase
    .from('cards')
    .select('box, deck_id')
    .eq('id', cardId)
    .single();

  if (fetchError || !card) {
    return { error: 'Card not found' };
  }

  const newBox = getNextBox(card.box, isCorrect);

  const { error: updateError } = await supabase
    .from('cards')
    .update({ box: newBox })
    .eq('id', cardId);

  if (updateError) {
    return { error: 'Failed to update card' };
  }

  revalidatePath(`/deck/${card.deck_id}/study`);
  return { newBox };
}
