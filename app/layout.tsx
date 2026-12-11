import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudySprint - Flashcard App",
  description: "A flashcard app with Leitner spaced repetition system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
