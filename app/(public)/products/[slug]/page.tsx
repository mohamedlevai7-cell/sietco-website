'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/lib/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase/client';
import { ArrowLeft, Download, FileText } from 'lucide-react';

export default function ProductDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [slug]);

  async function loadProduct() {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*, product_categories(*)')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();

    if (data) {
      setProduct(data);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">{t('Loading...', 'جاري التحميل...')}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">
            {t('Product not found', 'المنتج غير موجود')}
          </h1>
          <Button asChild>
            <Link href="/products">{t('Back to Products', 'العودة إلى المنتجات')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  const features = product.features_json || [];
  const applications = product.applications_json || [];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4 rtl-flip" />
            {t('Back to Products', 'العودة إلى المنتجات')}
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="bg-muted rounded-lg aspect-square flex items-center justify-center mb-4">
              <FileText className="h-24 w-24 text-muted-foreground" />
            </div>
          </div>

          <div>
            <div className="mb-4">
              {product.product_categories && (
                <Badge variant="secondary" className="mb-2">
                  {language === 'ar' ? product.product_categories.name_ar : product.product_categories.name_en}
                </Badge>
              )}
              <h1 className="text-4xl font-bold mb-4">
                {language === 'ar' ? product.title_ar : product.title_en}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {language === 'ar' ? product.short_ar : product.short_en}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                <Link href={`/quote?product=${product.id}`}>
                  {t('Request a Quote', 'اطلب عرض سعر')}
                </Link>
              </Button>
              {product.datasheet_url && (
                <Button asChild size="lg" variant="outline">
                  <a href={product.datasheet_url} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    {t('Download Datasheet', 'تحميل ورقة البيانات')}
                  </a>
                </Button>
              )}
            </div>

            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag: string) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">
                  {t('Description', 'الوصف')}
                </h2>
                <div className="prose max-w-none">
                  <p className="whitespace-pre-line">
                    {language === 'ar' ? product.content_ar : product.content_en}
                  </p>
                </div>
              </CardContent>
            </Card>

            {features.length > 0 && (
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">
                    {t('Key Features', 'المميزات الرئيسية')}
                  </h2>
                  <ul className="space-y-2">
                    {features.map((feature: any, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-secondary mt-1">•</span>
                        <span>{language === 'ar' ? feature.ar : feature.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {applications.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">
                    {t('Applications & Industries', 'التطبيقات والصناعات')}
                  </h2>
                  <ul className="space-y-2">
                    {applications.map((app: any, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-secondary mt-1">•</span>
                        <span>{language === 'ar' ? app.ar : app.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">
                  {t('Interested in this product?', 'مهتم بهذا المنتج؟')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t(
                    'Contact us for pricing, specifications, and availability',
                    'اتصل بنا للحصول على الأسعار والمواصفات والتوفر'
                  )}
                </p>
                <Button asChild className="w-full mb-3 bg-secondary hover:bg-secondary/90">
                  <Link href={`/quote?product=${product.id}`}>
                    {t('Request a Quote', 'اطلب عرض سعر')}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/contact">
                    {t('Contact Us', 'تواصل معنا')}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
