'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/lib/context/language-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase/client';
import { ArrowLeft, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function BlogDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [slug]);

  async function loadPost() {
    setLoading(true);
    const { data } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .lte('published_at', new Date().toISOString())
      .maybeSingle();

    if (data) {
      setPost(data);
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

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">
            {t('Post not found', 'المنشور غير موجود')}
          </h1>
          <Button asChild>
            <Link href="/blog">{t('Back to Blog', 'العودة إلى المدونة')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4 rtl-flip" />
              {t('Back to Blog', 'العودة إلى المدونة')}
            </Link>
          </Button>

          <article>
            <header className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <Badge variant="secondary">{post.category || t('News', 'أخبار')}</Badge>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{format(new Date(post.published_at), 'MMMM dd, yyyy')}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {language === 'ar' ? post.title_ar : post.title_en}
              </h1>
              <p className="text-xl text-muted-foreground">
                {language === 'ar' ? post.excerpt_ar : post.excerpt_en}
              </p>
            </header>

            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{
                __html: language === 'ar' ? post.content_ar : post.content_en
              }} />
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
