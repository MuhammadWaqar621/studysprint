import Link from 'next/link';
import { getDecks, createDeck } from './actions';
import { Deck } from '@/lib/types';

function CreateDeckForm() {
  async function handleSubmit(formData: FormData) {
    'use server';
    const result = await createDeck(formData);
    if (result.error) {
      // Error handling is done client-side via form state
      console.error(result.error);
    }
  }

  return (
    <form action={handleSubmit} className="mb-8">
      <div className="flex gap-3">
        <input
          type="text"
          name="name"
          placeholder="New deck name..."
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors"
          required
          maxLength={80}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-indigo-600 transition-colors"
        >
          Create Deck
        </button>
      </div>
    </form>
  );
}

function DeckCard({ deck }: { deck: Deck }) {
  return (
    <Link href={`/deck/${deck.id}`}>
      <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-accent/30 transition-all cursor-pointer">
        <h3 className="text-lg font-semibold text-foreground">{deck.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
          Created {new Date(deck.created_at).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}

export default async function Home() {
  const decks = await getDecks();

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">StudySprint</h1>
        <p className="text-gray-600">Master your knowledge with spaced repetition</p>
      </header>

      <CreateDeckForm />

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-foreground">Your Decks</h2>
        {decks.length === 0 ? (
          <p className="text-gray-500 py-8 text-center">
            No decks yet. Create your first deck above!
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {decks.map((deck) => (
              <DeckCard key={deck.id} deck={deck} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
