import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Navigation from '@/components/Navigation';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Gym Operating System',
  description: 'Your personal gym tracker and training operating system.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-zinc-950 select-none">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex justify-center bg-black`}>
        <div className="relative w-full max-w-md min-h-screen bg-zinc-950 border-x border-zinc-900 flex flex-col shadow-2xl pb-16">
          <main className="flex-1 w-full px-4 pt-6 overflow-y-auto">
            {children}
          </main>
          <Navigation />
        </div>
      </body>
    </html>
  );
}
