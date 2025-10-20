import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { ToastProvider, ToastViewport } from '@/components/ui/toaster';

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
  title: 'Unit Converters - Unnormal Calculator',
  description: 'Free online unit conversion tool supporting length, weight, volume, and more',
};

export default function ConvertersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${inter.variable} ${plusJakarta.variable} font-sans flex flex-col min-h-screen`}>
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
      <ToastProvider>
        <ToastViewport />
      </ToastProvider>
    </div>
  );
}
