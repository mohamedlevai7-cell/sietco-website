'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/context/language-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase/client';
import { Search } from 'lucide-react';

export const dynamic = 'force-dynamic';

function ProductsContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('category');

  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (categorySlug) {
      setSelectedCategory(categorySlug);
    }
  }, [categorySlug]);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, searchTerm, products, language]);

  async function loadData() {
    const [categoriesRes, productsRes] = await Promise.all([
      supabase.from('product_categories').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('products').select('*, product_categories(*)').eq('is_published', true).order('created_at', { ascending: false }),
    ]);

    if (categoriesRes.data) setCategories(categoriesRes.data);
    if (productsRes.data) {
      setProducts(productsRes.data);
      setFilteredProducts(productsRes.data);
    }
  }

  function filterProducts() {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.product_categories?.slug === selectedCategory);
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(p => {
        const title = language === 'ar' ? p.title_ar : p.title_en;
        const short = language === 'ar' ? p.short_ar : p.short_en;
        return title.toLowerCase().includes(search) || short.toLowerCase().includes(search);
      });
    }

    setFilteredProducts(filtered);
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            {t('Our Products', 'منتجاتنا')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('Browse our comprehensive range of industrial products and solutions', 'تصفح مجموعتنا الشاملة من المنتجات والحلول الصناعية')}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-lg border p-4 sticky top-24">
              <h3 className="font-semibold mb-4">
                {t('Categories', 'الفئات')}
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    selectedCategory === 'all' ? 'bg-primary text-white' : 'hover:bg-muted'
                  }`}
                >
                  {t('All Products', 'جميع المنتجات')}
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`w-full text-left px-3 py-2 rounded transition-colors ${
                      selectedCategory === category.slug ? 'bg-primary text-white' : 'hover:bg-muted'
                    }`}
                  >
                    {language === 'ar' ? category.name_ar : category.name_en}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="font-semibold mb-4">
                  {t('Search', 'البحث')}
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('Search products...', 'البحث عن المنتجات...')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {t('No products found', 'لم يتم العثور على منتجات')}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/products/${product.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle className="line-clamp-2">
                          {language === 'ar' ? product.title_ar : product.title_en}
                        </CardTitle>
                        <CardDescription className="text-sm text-secondary">
                          {product.product_categories && (language === 'ar' ? product.product_categories.name_ar : product.product_categories.name_en)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {language === 'ar' ? product.short_ar : product.short_en}
                        </p>
                        <Button variant="link" className="mt-4 p-0">
                          {t('View Details', 'عرض التفاصيل')}
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-12"><div className="text-center">Loading...</div></div>}>
      <ProductsContent />
    </Suspense>
  );
}
