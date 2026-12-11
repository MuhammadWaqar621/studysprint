import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCards, getDeck } from '@/app/actions';
import { sortCardsByBox } from '@/lib/leitner';
import { StudySession } from '@/components/StudySession';

export const dynamic = 'force-dynamic';

export default async function StudyPage({ params }: { params: { id: string } }) {
  const deck = await getDeck(params.id);
  if (!deck) notFound();

  // Lower boxes first: the cards you know least come up first.
  const cards = sortCardsByBox(await getCards(params.id));

  return (
    <div>
      <nav className="mb-6">
        <Link href={`/deck/${deck.id}`} className="text-accent hover:underline">
          ← {deck.name}
        </Link>
      </nav>
      <h1 className="mb-6 text-center text-3xl font-bold">Study: {deck.name}</h1>
      <StudySession deckId={deck.id} cards={cards} />
    </div>
  );
}
