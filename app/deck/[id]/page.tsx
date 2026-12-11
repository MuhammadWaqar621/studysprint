import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDeck, getCards } from '@/app/actions';
import { AddCardForm } from '@/components/AddCardForm';
import { Card } from '@/lib/types';

export const dynamic = 'force-dynamic';

function CardItem({ card }: { card: Card }) {
  return (
    <li className="rounded-xl border border-line bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium">{card.front}</p>
        <span className="shrink-0 rounded-full bg-accent-soft px-2 py-1 text-xs font-semibold text-accent">
          Box {card.box}
        </span>
      </div>
      <p className="mt-2 text-sm text-ink-soft">{card.back}</p>
    </li>
  );
}

export default async function DeckPage({ params }: { params: { id: string } }) {
  const deck = await getDeck(params.id);
  if (!deck) notFound();

  const cards = await getCards(params.id);

  return (
    <div>
      <nav className="mb-6">
        <Link href="/" className="text-accent hover:underline">
          ← All decks
        </Link>
      </nav>

      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{deck.name}</h1>
          <p className="text-ink-soft">
            {cards.length} {cards.length === 1 ? 'card' : 'cards'}
          </p>
        </div>
        {cards.length > 0 && (
          <Link
            href={`/deck/${deck.id}/study`}
            className="rounded-xl bg-emerald-600 px-8 py-3 text-center text-lg font-semibold text-white hover:bg-emerald-700"
          >
            Study now
          </Link>
        )}
      </header>

      <AddCardForm deckId={deck.id} />

      <section>
        <h2 className="mb-4 text-xl font-semibold">Cards</h2>
        {cards.length === 0 ? (
          <p className="py-4 text-center text-ink-soft">No cards yet. Add your first card above.</p>
        ) : (
          <ul className="space-y-3">
            {cards.map((card) => (
              <CardItem key={card.id} card={card} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
