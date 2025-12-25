/*
  # SIETCO Website Database Schema
  
  1. New Tables
    - `site_settings` - Global site configuration (logo, contact info, social links, etc.)
      - `id` (uuid, primary key)
      - `key` (text, unique) - Setting identifier (e.g., 'company_name', 'phone')
      - `value_en` (text) - English value
      - `value_ar` (text) - Arabic value
      - `type` (text) - Type of setting (text, image, json)
      - `updated_at` (timestamptz)
      
    - `pages` - Editable page content (Home, About sections)
      - `id` (uuid, primary key)
      - `slug` (text, unique) - Page identifier (e.g., 'home', 'about')
      - `title_en` (text) - English page title
      - `title_ar` (text) - Arabic page title
      - `sections_json` (jsonb) - Page sections data
      - `seo_title_en` (text) - English SEO title
      - `seo_title_ar` (text) - Arabic SEO title
      - `seo_desc_en` (text) - English SEO description
      - `seo_desc_ar` (text) - Arabic SEO description
      - `updated_at` (timestamptz)
      
    - `product_categories` - Product categories
      - `id` (uuid, primary key)
      - `slug` (text, unique)
      - `name_en` (text) - English name
      - `name_ar` (text) - Arabic name
      - `description_en` (text) - English description
      - `description_ar` (text) - Arabic description
      - `cover_image` (text) - Image URL
      - `sort_order` (integer) - Display order
      - `is_published` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      
    - `products` - Products catalog
      - `id` (uuid, primary key)
      - `slug` (text, unique)
      - `category_id` (uuid, foreign key)
      - `title_en` (text) - English title
      - `title_ar` (text) - Arabic title
      - `short_en` (text) - English short description
      - `short_ar` (text) - Arabic short description
      - `content_en` (text) - English full description
      - `content_ar` (text) - Arabic full description
      - `features_json` (jsonb) - Key features (EN/AR)
      - `applications_json` (jsonb) - Applications/industries (EN/AR)
      - `tags` (text[]) - Array of tags
      - `images_json` (jsonb) - Array of image URLs
      - `datasheet_url` (text) - PDF datasheet URL
      - `is_published` (boolean)
      - `seo_title_en` (text)
      - `seo_title_ar` (text)
      - `seo_desc_en` (text)
      - `seo_desc_ar` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      
    - `posts` - Blog/News posts
      - `id` (uuid, primary key)
      - `slug` (text, unique)
      - `title_en` (text) - English title
      - `title_ar` (text) - Arabic title
      - `excerpt_en` (text) - English excerpt
      - `excerpt_ar` (text) - Arabic excerpt
      - `content_en` (text) - English content (HTML)
      - `content_ar` (text) - Arabic content (HTML)
      - `cover_image` (text) - Cover image URL
      - `category` (text) - Post category
      - `tags` (text[]) - Array of tags
      - `is_published` (boolean)
      - `published_at` (timestamptz) - Scheduled/actual publish date
      - `seo_title_en` (text)
      - `seo_title_ar` (text)
      - `seo_desc_en` (text)
      - `seo_desc_ar` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      
    - `leads` - Contact and quote requests
      - `id` (uuid, primary key)
      - `type` (text) - 'contact' or 'quote'
      - `name` (text)
      - `company` (text)
      - `email` (text)
      - `phone` (text)
      - `city` (text)
      - `category_id` (uuid, nullable) - For quote requests
      - `product_id` (uuid, nullable) - For quote requests
      - `quantity_scope` (text) - Quantity or project scope
      - `message` (text)
      - `attachment_url` (text) - Optional file attachment
      - `status` (text) - 'new', 'in_progress', 'closed'
      - `notes` (text) - Internal admin notes
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      
  2. Security
    - Enable RLS on all tables
    - Public read access for published content
    - Admin-only write access
*/

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value_en text DEFAULT '',
  value_ar text DEFAULT '',
  type text DEFAULT 'text',
  updated_at timestamptz DEFAULT now()
);

-- Create pages table
CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title_en text DEFAULT '',
  title_ar text DEFAULT '',
  sections_json jsonb DEFAULT '[]'::jsonb,
  seo_title_en text DEFAULT '',
  seo_title_ar text DEFAULT '',
  seo_desc_en text DEFAULT '',
  seo_desc_ar text DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

-- Create product_categories table
CREATE TABLE IF NOT EXISTS product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name_en text NOT NULL,
  name_ar text NOT NULL,
  description_en text DEFAULT '',
  description_ar text DEFAULT '',
  cover_image text DEFAULT '',
  sort_order integer DEFAULT 0,
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  category_id uuid REFERENCES product_categories(id) ON DELETE SET NULL,
  title_en text NOT NULL,
  title_ar text NOT NULL,
  short_en text DEFAULT '',
  short_ar text DEFAULT '',
  content_en text DEFAULT '',
  content_ar text DEFAULT '',
  features_json jsonb DEFAULT '[]'::jsonb,
  applications_json jsonb DEFAULT '[]'::jsonb,
  tags text[] DEFAULT ARRAY[]::text[],
  images_json jsonb DEFAULT '[]'::jsonb,
  datasheet_url text DEFAULT '',
  is_published boolean DEFAULT false,
  seo_title_en text DEFAULT '',
  seo_title_ar text DEFAULT '',
  seo_desc_en text DEFAULT '',
  seo_desc_ar text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title_en text NOT NULL,
  title_ar text NOT NULL,
  excerpt_en text DEFAULT '',
  excerpt_ar text DEFAULT '',
  content_en text DEFAULT '',
  content_ar text DEFAULT '',
  cover_image text DEFAULT '',
  category text DEFAULT '',
  tags text[] DEFAULT ARRAY[]::text[],
  is_published boolean DEFAULT false,
  published_at timestamptz DEFAULT now(),
  seo_title_en text DEFAULT '',
  seo_title_ar text DEFAULT '',
  seo_desc_en text DEFAULT '',
  seo_desc_ar text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('contact', 'quote')),
  name text NOT NULL,
  company text DEFAULT '',
  email text NOT NULL,
  phone text DEFAULT '',
  city text DEFAULT '',
  category_id uuid REFERENCES product_categories(id) ON DELETE SET NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity_scope text DEFAULT '',
  message text DEFAULT '',
  attachment_url text DEFAULT '',
  status text DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'closed')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "Public can read site settings"
  ON site_settings FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can read pages"
  ON pages FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can read published categories"
  ON product_categories FOR SELECT
  TO public
  USING (is_published = true);

CREATE POLICY "Public can read published products"
  ON products FOR SELECT
  TO public
  USING (is_published = true);

CREATE POLICY "Public can read published posts"
  ON posts FOR SELECT
  TO public
  USING (is_published = true AND published_at <= now());

-- Public can insert leads (contact/quote forms)
CREATE POLICY "Public can submit leads"
  ON leads FOR INSERT
  TO public
  WITH CHECK (true);

-- Admin policies (authenticated users can do everything)
CREATE POLICY "Authenticated users can manage site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage pages"
  ON pages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage categories"
  ON product_categories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage posts"
  ON posts FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(is_published);
CREATE INDEX IF NOT EXISTS idx_posts_published ON posts(is_published, published_at);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);

-- Insert default site settings
INSERT INTO site_settings (key, value_en, value_ar, type) VALUES
  ('company_name', 'SIETCO', 'سيتكو', 'text'),
  ('tagline_en', 'Engineering Excellence, Industrial Solutions', 'التميز الهندسي، الحلول الصناعية', 'text'),
  ('phone', '+966 XX XXX XXXX', '+966 XX XXX XXXX', 'text'),
  ('email', 'info@sietco.com', 'info@sietco.com', 'text'),
  ('address_en', 'Riyadh, Saudi Arabia', 'الرياض، المملكة العربية السعودية', 'text'),
  ('whatsapp', '+966XXXXXXXXX', '+966XXXXXXXXX', 'text'),
  ('logo_url', '', '', 'image'),
  ('favicon_url', '', '', 'image')
ON CONFLICT (key) DO NOTHING;

-- Insert default pages
INSERT INTO pages (slug, title_en, title_ar, sections_json) VALUES
  ('home', 'Home', 'الرئيسية', '[]'::jsonb),
  ('about', 'About Us', 'من نحن', '[]'::jsonb)
ON CONFLICT (slug) DO NOTHING;