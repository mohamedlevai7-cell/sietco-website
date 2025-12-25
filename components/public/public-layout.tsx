'use client';

import { Header } from './header';
import { Footer } from './footer';
import { WhatsAppButton } from './whatsapp-button';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
