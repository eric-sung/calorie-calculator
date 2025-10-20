import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Configure Inter for body text
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

// Configure Plus Jakarta Sans for headings
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Unnormal Calculator - Calculate Your Daily Needs',
  description: 'A collection of useful calculators for your daily needs. Track and calculate various metrics with our easy-to-use tools.',
  viewport: 'width=device-width, initial-scale=1',
  keywords: 'calculator, tools, nutrition, health, fitness, measurements',
  authors: [{ name: 'Unnormal Calculator Team' }],
  themeColor: '#3b82f6',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://unnormalcalculator.com',
    siteName: 'Unnormal Calculator',
    title: 'Unnormal Calculator - Calculate Your Daily Needs',
    description: 'A collection of useful calculators for your daily needs.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full`}>
      <body className="font-sans flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
