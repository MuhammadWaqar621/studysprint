import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StudySprint',
  description: 'Flashcards with Leitner boxes',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-ink antialiased">
        <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">{children}</main>
      </body>
    </html>
  );
}
