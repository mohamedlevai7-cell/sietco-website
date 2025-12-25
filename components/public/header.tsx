'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/context/language-context';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { LanguageSwitcher } from './language-switcher';

export function Header() {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label_en: 'Home', label_ar: 'الرئيسية' },
    { href: '/products', label_en: 'Products', label_ar: 'المنتجات' },
    { href: '/about', label_en: 'About Us', label_ar: 'من نحن' },
    { href: '/blog', label_en: 'News', label_ar: 'الأخبار' },
    { href: '/contact', label_en: 'Contact', label_ar: 'اتصل بنا' },
  ];

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-2xl font-bold text-primary">SIETCO</div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {t(item.label_en, item.label_ar)}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            <Button asChild className="bg-secondary hover:bg-secondary/90">
              <Link href="/quote">{t('Request a Quote', 'اطلب عرض سعر')}</Link>
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(item.label_en, item.label_ar)}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4">
                <LanguageSwitcher />
                <Button asChild className="bg-secondary hover:bg-secondary/90">
                  <Link href="/quote">{t('Request a Quote', 'اطلب عرض سعر')}</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
