'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase/client';
import { ArrowRight, CheckCircle, TrendingUp, Users, Award } from 'lucide-react';

export default function HomePage() {
  const { t, language } = useLanguage();
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [categoriesRes, productsRes, postsRes] = await Promise.all([
      supabase.from('product_categories').select('*').eq('is_published', true).order('sort_order').limit(6),
      supabase.from('products').select('*, product_categories(*)').eq('is_published', true).limit(6),
      supabase.from('posts').select('*').eq('is_published', true).lte('published_at', new Date().toISOString()).order('published_at', { ascending: false }).limit(3),
    ]);

    if (categoriesRes.data) setCategories(categoriesRes.data);
    if (productsRes.data) setProducts(productsRes.data);
    if (postsRes.data) setPosts(postsRes.data);
  }

  const whyItems = [
    {
      icon: Award,
      title_en: 'Quality Assurance',
      title_ar: 'ضمان الجودة',
      desc_en: 'Certified products meeting international standards',
      desc_ar: 'منتجات معتمدة تلبي المعايير الدولية',
    },
    {
      icon: Users,
      title_en: 'Expert Team',
      title_ar: 'فريق خبراء',
      desc_en: 'Experienced professionals dedicated to your success',
      desc_ar: 'محترفون ذوو خبرة مكرسون لنجاحك',
    },
    {
      icon: TrendingUp,
      title_en: 'Proven Track Record',
      title_ar: 'سجل حافل',
      desc_en: 'Years of excellence in industrial solutions',
      desc_ar: 'سنوات من التميز في الحلول الصناعية',
    },
  ];

  return (
    <div>
      <section className="gradient-hero text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t(
                'Engineering Excellence, Industrial Solutions',
                'التميز الهندسي، الحلول الصناعية'
              )}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              {t(
                'Your trusted partner for innovative industrial equipment and engineering services',
                'شريكك الموثوق للمعدات الصناعية المبتكرة والخدمات الهندسية'
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                <Link href="/quote">
                  {t('Request a Quote', 'اطلب عرض سعر')}
                  <ArrowRight className="ml-2 h-5 w-5 rtl-flip" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                <Link href="/contact">{t('Contact Us', 'تواصل معنا')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('Product Categories', 'فئات المنتجات')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('Explore our comprehensive range of industrial solutions', 'استكشف مجموعتنا الشاملة من الحلول الصناعية')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle>{language === 'ar' ? category.name_ar : category.name_en}</CardTitle>
                    <CardDescription>
                      {language === 'ar' ? category.description_ar : category.description_en}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/products">
                {t('View All Products', 'عرض جميع المنتجات')}
                <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('Why Choose SIETCO', 'لماذا تختار سيتكو')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {t(item.title_en, item.title_ar)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(item.desc_en, item.desc_ar)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('Featured Products', 'المنتجات المميزة')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="line-clamp-2">
                      {language === 'ar' ? product.title_ar : product.title_en}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {language === 'ar' ? product.short_ar : product.short_en}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/products">
                {t('View All Products', 'عرض جميع المنتجات')}
                <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('Latest News', 'آخر الأخبار')}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        {language === 'ar' ? post.title_ar : post.title_en}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {language === 'ar' ? post.excerpt_ar : post.excerpt_en}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="gradient-accent text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('Ready to Get Started?', 'هل أنت مستعد للبدء؟')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t(
              'Contact us today for a customized solution tailored to your needs',
              'اتصل بنا اليوم للحصول على حل مخصص يناسب احتياجاتك'
            )}
          </p>
          <Button asChild size="lg" className="bg-white text-secondary hover:bg-gray-100">
            <Link href="/quote">{t('Request a Quote', 'اطلب عرض سعر')}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
