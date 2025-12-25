'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, ExternalLink, Calendar } from 'lucide-react';
import { slugify } from '@/lib/helpers/content';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default function PostsPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [formData, setFormData] = useState({
    title_en: '',
    title_ar: '',
    excerpt_en: '',
    excerpt_ar: '',
    content_en: '',
    content_ar: '',
    slug: '',
    category: '',
    is_published: false,
    published_at: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setPosts(data);
  }

  function openDialog(post?: any) {
    if (post) {
      setEditingPost(post);
      setFormData({
        ...post,
        published_at: post.published_at ? new Date(post.published_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      });
    } else {
      setEditingPost(null);
      setFormData({
        title_en: '',
        title_ar: '',
        excerpt_en: '',
        excerpt_ar: '',
        content_en: '',
        content_ar: '',
        slug: '',
        category: '',
        is_published: false,
        published_at: new Date().toISOString().split('T')[0],
      });
    }
    setDialogOpen(true);
  }

  async function handleSave() {
    try {
      const dataToSave = {
        ...formData,
        slug: formData.slug || slugify(formData.title_en),
        published_at: new Date(formData.published_at).toISOString(),
      };

      if (editingPost) {
        const { error } = await supabase
          .from('posts')
          .update(dataToSave)
          .eq('id', editingPost.id);
        if (error) throw error;
        toast.success('Post updated successfully!');
      } else {
        const { error } = await supabase
          .from('posts')
          .insert(dataToSave);
        if (error) throw error;
        toast.success('Post created successfully!');
      }

      setDialogOpen(false);
      loadPosts();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save post');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);
      if (error) throw error;
      toast.success('Post deleted successfully!');
      loadPosts();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete post');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Blog / News</h1>
          <p className="text-muted-foreground">Manage your blog posts and news articles</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => openDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPost ? 'Edit Post' : 'Add Post'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title (English) *</label>
                  <Input
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Title (Arabic) *</label>
                  <Input
                    value={formData.title_ar}
                    onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                    required
                    dir="rtl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., News, Updates, Announcements"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Excerpt (English)</label>
                <Textarea
                  value={formData.excerpt_en}
                  onChange={(e) => setFormData({ ...formData, excerpt_en: e.target.value })}
                  rows={2}
                  placeholder="Short summary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Excerpt (Arabic)</label>
                <Textarea
                  value={formData.excerpt_ar}
                  onChange={(e) => setFormData({ ...formData, excerpt_ar: e.target.value })}
                  rows={2}
                  dir="rtl"
                  placeholder="ملخص قصير"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Content (English)</label>
                <Textarea
                  value={formData.content_en}
                  onChange={(e) => setFormData({ ...formData, content_en: e.target.value })}
                  rows={6}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Content (Arabic)</label>
                <Textarea
                  value={formData.content_ar}
                  onChange={(e) => setFormData({ ...formData, content_ar: e.target.value })}
                  rows={6}
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Publish Date</label>
                <Input
                  type="date"
                  value={formData.published_at}
                  onChange={(e) => setFormData({ ...formData, published_at: e.target.value })}
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Published</label>
                <Switch
                  checked={formData.is_published}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_published: checked })}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  {editingPost ? 'Update' : 'Create'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{post.title_en}</h3>
                    <Badge variant={post.is_published ? 'default' : 'secondary'}>
                      {post.is_published ? 'Published' : 'Draft'}
                    </Badge>
                    {post.category && (
                      <Badge variant="outline">{post.category}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {post.excerpt_en}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{format(new Date(post.published_at), 'MMM dd, yyyy')}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openDialog(post)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(post.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  {post.is_published && (
                    <Button
                      size="sm"
                      variant="outline"
                      asChild
                    >
                      <Link href={`/blog/${post.slug}`} target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
