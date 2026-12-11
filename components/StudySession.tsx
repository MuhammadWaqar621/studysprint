'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/lib/types';
import { answerCard } from '@/app/actions';

interface Props {
  deckId: string;
  cards: Card[]; // already sorted by sortCardsByBox on the server
}

export function StudySession({ deckId, cards }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gotCount, setGotCount] = useState(0);

  if (cards.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="mb-8 text-lg text-ink-soft">No cards to study. Add some cards first.</p>
        <Link href={`/deck/${deckId}`} className="rounded-xl bg-accent px-6 py-3 font-semibold text-white">
          Back to deck
        </Link>
      </div>
    );
  }

  if (index >= cards.length) {
    return (
      <div className="py-16 text-center">
        <h2 className="mb-3 text-3xl font-bold">Session complete</h2>
        <p className="mb-8 text-ink-soft">
          You got {gotCount} of {cards.length} cards right.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/deck/${deckId}`} className="rounded-xl border-2 border-line bg-white px-6 py-3 font-semibold">
            Back to deck
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark"
          >
            Study again
          </button>
        </div>
      </div>
    );
  }

  const card = cards[index];

  async function handleAnswer(isCorrect: boolean) {
    setSaving(true);
    setError(null);
    const result = await answerCard(card.id, isCorrect);
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (isCorrect) setGotCount((n) => n + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  return (
    <div>
      <p className="mb-4 text-center text-sm text-ink-soft">
        Card {index + 1} of {cards.length} · Box {card.box}
      </p>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Show question' : 'Show answer'}
        className="card-flip mx-auto mb-8 block h-72 w-full max-w-xl"
      >
        <div className={`card-flip-inner relative h-full w-full ${flipped ? 'flipped' : ''}`}>
          <div className="card-front absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-line bg-white p-8 shadow-lg">
            <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-soft">Question</span>
            <p className="text-center text-2xl font-medium">{card.front}</p>
          </div>
          <div className="card-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-accent/30 bg-accent-soft p-8 shadow-lg">
            <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">Answer</span>
            <p className="text-center text-2xl font-medium">{card.back}</p>
          </div>
        </div>
      </button>

      {error && <p role="alert" className="mb-4 text-center text-red-600">{error}</p>}

      <div className="mx-auto flex max-w-xl gap-3">
        {!flipped ? (
          <button
            onClick={() => setFlipped(true)}
            className="w-full rounded-xl bg-accent px-6 py-4 text-lg font-semibold text-white hover:bg-accent-dark"
          >
            Show answer
          </button>
        ) : (
          <>
            <button
              onClick={() => handleAnswer(false)}
              disabled={saving}
              className="w-full rounded-xl bg-rose-500 px-6 py-4 text-lg font-semibold text-white hover:bg-rose-600 disabled:opacity-60"
            >
              Missed it
            </button>
            <button
              onClick={() => handleAnswer(true)}
              disabled={saving}
              className="w-full rounded-xl bg-emerald-600 px-6 py-4 text-lg font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              Got it
            </button>
          </>
        )}
      </div>
    </div>
  );
}
