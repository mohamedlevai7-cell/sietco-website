'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/context/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Send, FileUp } from 'lucide-react';

export const dynamic = 'force-dynamic';

function QuoteContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const productId = searchParams.get('product');

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    category_id: '',
    product_id: productId || '',
    quantity_scope: '',
    message: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (formData.category_id) {
      const filtered = products.filter(p => p.category_id === formData.category_id);
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [formData.category_id, products]);

  async function loadData() {
    const [categoriesRes, productsRes] = await Promise.all([
      supabase.from('product_categories').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('products').select('*').eq('is_published', true).order('title_en'),
    ]);

    if (categoriesRes.data) setCategories(categoriesRes.data);
    if (productsRes.data) {
      setProducts(productsRes.data);
      setFilteredProducts(productsRes.data);

      if (productId) {
        const product = productsRes.data.find(p => p.id === productId);
        if (product) {
          setFormData(prev => ({
            ...prev,
            category_id: product.category_id || '',
            product_id: product.id,
          }));
        }
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('leads').insert({
        type: 'quote',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        city: formData.city,
        category_id: formData.category_id || null,
        product_id: formData.product_id || null,
        quantity_scope: formData.quantity_scope,
        message: formData.message,
        status: 'new',
      });

      if (error) throw error;

      toast.success(t('Quote request sent successfully!', 'تم إرسال طلب عرض الأسعار بنجاح!'));
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        city: '',
        category_id: '',
        product_id: '',
        quantity_scope: '',
        message: '',
      });
    } catch (error) {
      toast.error(t('Failed to send quote request', 'فشل إرسال طلب عرض الأسعار'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('Request a Quote', 'اطلب عرض سعر')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t(
                'Fill out the form below and our team will get back to you with a customized quote',
                'املأ النموذج أدناه وسيعود إليك فريقنا بعرض أسعار مخصص'
              )}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t('Quote Request Form', 'نموذج طلب عرض الأسعار')}</CardTitle>
              <CardDescription>
                {t('Please provide as much detail as possible', 'يرجى تقديم أكبر قدر ممكن من التفاصيل')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('Name', 'الاسم')} *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={t('Your full name', 'اسمك الكامل')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('Email', 'البريد الإلكتروني')} *
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={t('your@email.com', 'your@email.com')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('Phone', 'الهاتف')} *
                    </label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+966 XX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('City', 'المدينة')}
                    </label>
                    <Input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder={t('Your city', 'مدينتك')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('Company', 'الشركة')} *
                  </label>
                  <Input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    placeholder={t('Your company name', 'اسم شركتك')}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('Product Category', 'فئة المنتج')}
                    </label>
                    <Select
                      value={formData.category_id}
                      onValueChange={(value) => setFormData({ ...formData, category_id: value, product_id: '' })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('Select category', 'اختر الفئة')} />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {language === 'ar' ? category.name_ar : category.name_en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('Product', 'المنتج')}
                    </label>
                    <Select
                      value={formData.product_id}
                      onValueChange={(value) => setFormData({ ...formData, product_id: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('Select product', 'اختر المنتج')} />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredProducts.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {language === 'ar' ? product.title_ar : product.title_en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('Quantity / Project Scope', 'الكمية / نطاق المشروع')}
                  </label>
                  <Input
                    name="quantity_scope"
                    value={formData.quantity_scope}
                    onChange={handleChange}
                    placeholder={t('e.g., 100 units, Large scale project', 'مثال: 100 وحدة، مشروع واسع النطاق')}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('Additional Details', 'تفاصيل إضافية')} *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder={t(
                      'Please provide any additional information about your requirements...',
                      'يرجى تقديم أي معلومات إضافية حول متطلباتك...'
                    )}
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    {t(
                      'Our team will review your request and respond within 24-48 business hours with a detailed quote.',
                      'سيقوم فريقنا بمراجعة طلبك والرد في غضون 24-48 ساعة عمل بعرض أسعار مفصل.'
                    )}
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full bg-secondary hover:bg-secondary/90"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {loading ? t('Sending...', 'جاري الإرسال...') : t('Submit Quote Request', 'إرسال طلب عرض الأسعار')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-12"><div className="text-center">Loading...</div></div>}>
      <QuoteContent />
    </Suspense>
  );
}
