'use client';

import { useLanguage } from '@/lib/context/language-context';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    const phone = '+966XXXXXXXXX';
    const message = t(
      'Hello, I would like to inquire about your products and services.',
      'مرحبًا، أود الاستفسار عن منتجاتكم وخدماتكم.'
    );
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 z-50"
      aria-label={t('Chat on WhatsApp', 'الدردشة عبر واتساب')}
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
