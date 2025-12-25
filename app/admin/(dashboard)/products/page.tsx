'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { DataTable } from '@/components/admin/data-table';
import { ImageUpload } from '@/components/admin/image-upload';
import { FileUpload } from '@/components/admin/file-upload';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { slugify } from '@/lib/helpers/content';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title_en: '',
    title_ar: '',
    short_en: '',
    short_ar: '',
    content_en: '',
    content_ar: '',
    slug: '',
    category_id: '',
    cover_image: '',
    datasheet_url: '',
    meta_title_en: '',
    meta_title_ar: '',
    meta_description_en: '',
    meta_description_ar: '',
    is_published: false,
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [productsRes, categoriesRes] = await Promise.all([
      supabase.from('products').select('*, product_categories(*)').order('created_at', { ascending: false }),
      supabase.from('product_categories').select('*').eq('is_published', true).order('name_en'),
    ]);
    if (productsRes.data) setProducts(productsRes.data);
    if (categoriesRes.data) setCategories(categoriesRes.data);
  }

  function openDialog(product?: any) {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title_en: product.title_en || '',
        title_ar: product.title_ar || '',
        short_en: product.short_en || '',
        short_ar: product.short_ar || '',
        content_en: product.content_en || '',
        content_ar: product.content_ar || '',
        slug: product.slug || '',
        category_id: product.category_id || '',
        cover_image: product.cover_image || '',
        datasheet_url: product.datasheet_url || '',
        meta_title_en: product.meta_title_en || '',
        meta_title_ar: product.meta_title_ar || '',
        meta_description_en: product.meta_description_en || '',
        meta_description_ar: product.meta_description_ar || '',
        is_published: product.is_published || false,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        title_en: '',
        title_ar: '',
        short_en: '',
        short_ar: '',
        content_en: '',
        content_ar: '',
        slug: '',
        category_id: '',
        cover_image: '',
        datasheet_url: '',
        meta_title_en: '',
        meta_title_ar: '',
        meta_description_en: '',
        meta_description_ar: '',
        is_published: false,
      });
    }
    setDialogOpen(true);
  }

  async function handleSave() {
    if (!formData.title_en || !formData.title_ar) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const dataToSave = {
        ...formData,
        slug: formData.slug || slugify(formData.title_en),
      };

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(dataToSave)
          .eq('id', editingProduct.id);
        if (error) throw error;
        toast.success('Product updated successfully!');
      } else {
        const { error } = await supabase
          .from('products')
          .insert(dataToSave);
        if (error) throw error;
        toast.success('Product created successfully!');
      }

      setDialogOpen(false);
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      if (error) throw error;
      toast.success('Product deleted successfully!');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete product');
    }
  }

  const columns = [
    {
      header: 'Product',
      cell: (product: any) => (
        <div className="flex items-center gap-3">
          {product.cover_image && (
            <img src={product.cover_image} alt={product.title_en} className="w-12 h-12 object-cover rounded" />
          )}
          <div>
            <p className="font-medium">{product.title_en}</p>
            <p className="text-sm text-muted-foreground">{product.product_categories?.name_en}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (product: any) => (
        <Badge variant={product.is_published ? 'default' : 'secondary'}>
          {product.is_published ? 'Published' : 'Draft'}
        </Badge>
      ),
    },
    {
      header: 'Created',
      cell: (product: any) => (
        <span className="text-sm text-muted-foreground">
          {format(new Date(product.created_at), 'MMM dd, yyyy')}
        </span>
      ),
    },
    {
      header: 'Actions',
      cell: (product: any) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => openDialog(product)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleDelete(product.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
          {product.is_published && (
            <Button size="sm" variant="outline" asChild>
              <Link href={`/products/${product.slug}`} target="_blank">
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => openDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Cover Image</label>
                <ImageUpload
                  value={formData.cover_image}
                  onChange={(url) => setFormData({ ...formData, cover_image: url })}
                  folder="products"
                />
              </div>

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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(value) => setFormData({ ...formData, category_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name_en}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Slug</label>
                  <Input
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Short Description (English)</label>
                <Textarea
                  value={formData.short_en}
                  onChange={(e) => setFormData({ ...formData, short_en: e.target.value })}
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Short Description (Arabic)</label>
                <Textarea
                  value={formData.short_ar}
                  onChange={(e) => setFormData({ ...formData, short_ar: e.target.value })}
                  rows={2}
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Full Description (English)</label>
                <Textarea
                  value={formData.content_en}
                  onChange={(e) => setFormData({ ...formData, content_en: e.target.value })}
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Full Description (Arabic)</label>
                <Textarea
                  value={formData.content_ar}
                  onChange={(e) => setFormData({ ...formData, content_ar: e.target.value })}
                  rows={4}
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Product Datasheet (PDF)</label>
                <FileUpload
                  value={formData.datasheet_url}
                  onChange={(url) => setFormData({ ...formData, datasheet_url: url })}
                  folder="datasheets"
                  accept=".pdf"
                  label="Upload Datasheet"
                />
              </div>

              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold mb-4">SEO Settings</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Meta Title (English)</label>
                      <Input
                        value={formData.meta_title_en}
                        onChange={(e) => setFormData({ ...formData, meta_title_en: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Meta Title (Arabic)</label>
                      <Input
                        value={formData.meta_title_ar}
                        onChange={(e) => setFormData({ ...formData, meta_title_ar: e.target.value })}
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Meta Description (English)</label>
                      <Textarea
                        value={formData.meta_description_en}
                        onChange={(e) => setFormData({ ...formData, meta_description_en: e.target.value })}
                        rows={2}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Meta Description (Arabic)</label>
                      <Textarea
                        value={formData.meta_description_ar}
                        onChange={(e) => setFormData({ ...formData, meta_description_ar: e.target.value })}
                        rows={2}
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <label className="text-sm font-medium">Published</label>
                <Switch
                  checked={formData.is_published}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_published: checked })}
                />
              </div>

              <div className="flex justify-end gap-3 border-t pt-4">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={loading}>
                  {loading ? 'Saving...' : editingProduct ? 'Update' : 'Create'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable data={products} columns={columns} searchPlaceholder="Search products..." />
    </div>
  );
}
