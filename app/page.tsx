import Link from 'next/link';
import { getDecks } from './actions';
import { CreateDeckForm } from '@/components/CreateDeckForm';

// Always read fresh data: the deck list changes whenever a deck is added.
export const dynamic = 'force-dynamic';

export default async function Home() {
  const decks = await getDecks();

  return (
    <div>
      <header className="mb-10">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">StudySprint</h1>
        <p className="text-ink-soft">Flashcards with Leitner boxes. Miss a card and it comes back sooner.</p>
      </header>

      <CreateDeckForm />

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Your decks</h2>
        {decks.length === 0 ? (
          <p className="py-8 text-center text-ink-soft">No decks yet. Create your first deck above.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/deck/${deck.id}`}
                  className="block rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:border-accent/40 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold">{deck.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    Created {new Date(deck.created_at).toLocaleDateString()}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
