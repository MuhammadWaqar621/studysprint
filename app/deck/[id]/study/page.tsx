'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/lib/types';
import { sortCardsByBox } from '@/lib/leitner';
import { updateCardBox, getCards, getDeck } from '@/app/actions';

interface StudyState {
  cards: Card[];
  currentIndex: number;
  showingAnswer: boolean;
  isComplete: boolean;
}

export default function StudyPage({ params }: { params: { id: string } }) {
  const [deckName, setDeckName] = useState<string>('');
  const [state, setState] = useState<StudyState>({
    cards: [],
    currentIndex: 0,
    showingAnswer: false,
    isComplete: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [deck, cards] = await Promise.all([
        getDeck(params.id),
        getCards(params.id),
      ]);

      if (deck) {
        setDeckName(deck.name);
      }

      const sortedCards = sortCardsByBox(cards);
      setState({
        cards: sortedCards,
        currentIndex: 0,
        showingAnswer: false,
        isComplete: sortedCards.length === 0,
      });
      setLoading(false);
    }

    loadData();
  }, [params.id]);

  const currentCard = state.cards[state.currentIndex];

  const handleShowAnswer = () => {
    setState((prev) => ({ ...prev, showingAnswer: true }));
  };

  const handleAnswer = async (isCorrect: boolean) => {
    if (!currentCard) return;

    // Update the card box in the database
    await updateCardBox(currentCard.id, isCorrect);

    // Move to next card or complete
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.cards.length) {
      setState((prev) => ({ ...prev, isComplete: true }));
    } else {
      setState((prev) => ({
        ...prev,
        currentIndex: nextIndex,
        showingAnswer: false,
      }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (state.cards.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-foreground mb-4">No cards to study</h1>
        <p className="text-gray-600 mb-8">Add some cards first.</p>
        <Link
          href={`/deck/${params.id}`}
          className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-indigo-600 transition-colors"
        >
          Back to Deck
        </Link>
      </div>
    );
  }

  if (state.isComplete) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold text-foreground mb-4">Session complete!</h1>
        <p className="text-gray-600 mb-8">
          Great job! You reviewed all {state.cards.length} cards.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href={`/deck/${params.id}`}
            className="px-6 py-3 bg-gray-200 text-foreground font-semibold rounded-xl hover:bg-gray-300 transition-colors"
          >
            Back to Deck
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-green-600 transition-colors"
          >
            Study Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="mb-6">
        <Link href={`/deck/${params.id}`} className="text-accent hover:underline">
          &larr; Back to {deckName}
        </Link>
      </nav>

      <div className="text-center mb-4">
        <p className="text-sm text-gray-500">
          Card {state.currentIndex + 1} of {state.cards.length} &bull; Box {currentCard.box}
        </p>
      </div>

      {/* Flashcard */}
      <div className="max-w-lg mx-auto mb-8">
        <div className="card-flip h-64">
          <div
            className={`card-flip-inner relative w-full h-full ${
              state.showingAnswer ? 'flipped' : ''
            }`}
          >
            {/* Front */}
            <div className="card-front absolute inset-0 flex items-center justify-center p-8 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
              <p className="text-xl text-center text-foreground font-medium">
                {currentCard.front}
              </p>
            </div>
            {/* Back */}
            <div className="card-back absolute inset-0 flex items-center justify-center p-8 bg-indigo-50 rounded-2xl shadow-lg border-2 border-accent/20">
              <p className="text-xl text-center text-foreground font-medium">
                {currentCard.back}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        {!state.showingAnswer ? (
          <button
            onClick={handleShowAnswer}
            className="px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-indigo-600 transition-colors text-lg"
          >
            Show Answer
          </button>
        ) : (
          <>
            <button
              onClick={() => handleAnswer(false)}
              className="px-8 py-4 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors text-lg"
            >
              Missed it
            </button>
            <button
              onClick={() => handleAnswer(true)}
              className="px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors text-lg"
            >
              Got it
            </button>
          </>
        )}
      </div>
    </div>
  );
}
