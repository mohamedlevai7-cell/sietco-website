import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/lib/context/language-context';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'SIETCO - Engineering Excellence, Industrial Solutions',
  description: 'Leading provider of industrial and engineering solutions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
