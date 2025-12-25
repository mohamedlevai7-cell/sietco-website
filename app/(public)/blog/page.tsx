'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/context/language-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase/client';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default function BlogPage() {
  const { t, language } = useLanguage();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setLoading(true);
    const { data } = await supabase
      .from('posts')
      .select('*')
      .eq('is_published', true)
      .lte('published_at', new Date().toISOString())
      .order('published_at', { ascending: false });

    if (data) {
      setPosts(data);
    }
    setLoading(false);
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('News & Insights', 'الأخبار والرؤى')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t(
                'Stay updated with the latest news, updates, and insights from SIETCO',
                'ابق على اطلاع بأحدث الأخبار والتحديثات والرؤى من سيتكو'
              )}
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              {t('Loading...', 'جاري التحميل...')}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {t('No posts available', 'لا توجد منشورات متاحة')}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <Badge variant="secondary">{post.category || t('News', 'أخبار')}</Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{format(new Date(post.published_at), 'MMM dd, yyyy')}</span>
                        </div>
                      </div>
                      <CardTitle className="text-2xl">
                        {language === 'ar' ? post.title_ar : post.title_en}
                      </CardTitle>
                      <CardDescription className="text-base line-clamp-2">
                        {language === 'ar' ? post.excerpt_ar : post.excerpt_en}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
