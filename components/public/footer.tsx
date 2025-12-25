'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/context/language-context';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: '/', label_en: 'Home', label_ar: 'الرئيسية' },
    { href: '/about', label_en: 'About Us', label_ar: 'من نحن' },
    { href: '/products', label_en: 'Products', label_ar: 'المنتجات' },
    { href: '/blog', label_en: 'News', label_ar: 'الأخبار' },
    { href: '/contact', label_en: 'Contact', label_ar: 'اتصل بنا' },
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">SIETCO</h3>
            <p className="text-gray-300 mb-4">
              {t(
                'Engineering Excellence, Industrial Solutions',
                'التميز الهندسي، الحلول الصناعية'
              )}
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-secondary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">
              {t('Quick Links', 'روابط سريعة')}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-secondary transition-colors"
                  >
                    {t(link.label_en, link.label_ar)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">
              {t('Product Categories', 'فئات المنتجات')}
            </h4>
            <ul className="space-y-2">
              <li className="text-gray-300">{t('Industrial Equipment', 'المعدات الصناعية')}</li>
              <li className="text-gray-300">{t('Safety Solutions', 'حلول السلامة')}</li>
              <li className="text-gray-300">{t('Engineering Services', 'الخدمات الهندسية')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">
              {t('Contact Info', 'معلومات الاتصال')}
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0" />
                <span>{t('Riyadh, Saudi Arabia', 'الرياض، المملكة العربية السعودية')}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+966 XX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 shrink-0" />
                <span>info@sietco.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-300">
          <p>
            &copy; {new Date().getFullYear()} SIETCO.{' '}
            {t('All rights reserved.', 'جميع الحقوق محفوظة.')}
          </p>
        </div>
      </div>
    </footer>
  );
}
