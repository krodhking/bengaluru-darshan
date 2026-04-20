import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Bengaluru Darshan — Travel Guides for South India',
    template: '%s | Bengaluru Darshan',
  },
  description: 'Your ultimate guide to South India — detailed travel guides, temple tours, trek itineraries, food trails, and hidden gems from Bangalore and beyond.',
  keywords: ['Bangalore travel', 'South India tourism', 'Karnataka travel guide', 'Bangalore places to visit', 'weekend trips from Bangalore', 'temple tours South India'],
  authors: [{ name: 'Bengaluru Darshan' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Bengaluru Darshan',
    title: 'Bengaluru Darshan — Travel Guides for South India',
    description: 'Detailed travel guides, temple tours, trek itineraries, food trails, and hidden gems from Bangalore and beyond.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengaluru Darshan — Travel Guides for South India',
    description: 'Your ultimate guide to South India.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
