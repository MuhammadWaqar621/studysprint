import Link from 'next/link';
import { getDeck, getCards, createCard } from '@/app/actions';
import { Card } from '@/lib/types';
import { notFound } from 'next/navigation';

function AddCardForm({ deckId }: { deckId: string }) {
  async function handleSubmit(formData: FormData) {
    'use server';
    formData.set('deckId', deckId);
    const result = await createCard(formData);
    if (result.errors) {
      console.error(result.errors);
    }
  }

  return (
    <form action={handleSubmit} className="mb-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Add New Card</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="front" className="block text-sm font-medium text-gray-700 mb-1">
            Front (Question)
          </label>
          <textarea
            id="front"
            name="front"
            rows={2}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors resize-none"
            placeholder="Enter your question..."
            required
            maxLength={200}
          />
        </div>
        <div>
          <label htmlFor="back" className="block text-sm font-medium text-gray-700 mb-1">
            Back (Answer)
          </label>
          <textarea
            id="back"
            name="back"
            rows={2}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors resize-none"
            placeholder="Enter the answer..."
            required
            maxLength={200}
          />
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-indigo-600 transition-colors"
        >
          Add Card
        </button>
      </div>
    </form>
  );
}

function CardItem({ card }: { card: Card }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <p className="text-foreground font-medium">{card.front}</p>
        <span className="ml-2 px-2 py-1 text-xs font-semibold bg-indigo-100 text-accent rounded-full">
          Box {card.box}
        </span>
      </div>
      <p className="text-gray-500 text-sm mt-2">{card.back}</p>
    </div>
  );
}

export default async function DeckPage({ params }: { params: { id: string } }) {
  const deck = await getDeck(params.id);

  if (!deck) {
    notFound();
  }

  const cards = await getCards(params.id);

  return (
    <div>
      <nav className="mb-6">
        <Link href="/" className="text-accent hover:underline">
          &larr; Back to Decks
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">{deck.name}</h1>
        <p className="text-gray-600">{cards.length} cards</p>
      </header>

      {cards.length > 0 && (
        <Link
          href={`/deck/${params.id}/study`}
          className="inline-block mb-8 px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors text-lg"
        >
          Study Now
        </Link>
      )}

      <AddCardForm deckId={params.id} />

      <section>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Cards</h2>
        {cards.length === 0 ? (
          <p className="text-gray-500 py-4 text-center">
            No cards yet. Add your first card above!
          </p>
        ) : (
          <div className="space-y-3">
            {cards.map((card) => (
              <CardItem key={card.id} card={card} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
