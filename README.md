# SIETCO - Bilingual Corporate Website

A complete bilingual (English/Arabic) corporate website with an Admin Dashboard for managing all content.

## Features

### Public Website
- **Bilingual Support**: Full English and Arabic support with RTL layout for Arabic
- **Home Page**: Dynamic sections with categories, products, and latest news
- **Products**: Category-based product catalog with detailed product pages
- **About Us**: Company information, mission, vision, and values
- **Blog/News**: Articles and news posts
- **Contact**: Contact form for inquiries
- **Request Quote**: Comprehensive quote request form
- **WhatsApp Integration**: Floating WhatsApp button with pre-filled message

### Admin Dashboard
- **Dashboard Overview**: Statistics and recent leads
- **Site Settings**: Manage company information, contact details, and social links
- **Product Categories**: Create and manage product categories (bilingual)
- **Products**: Full CRUD operations for products (bilingual)
- **Blog/News**: Create and manage blog posts (bilingual)
- **Leads Management**: View and manage contact form submissions and quote requests
- **Secure Authentication**: Email/password authentication for admin access

## Tech Stack

- **Framework**: Next.js 13 (App Router) with TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **UI Components**: shadcn/ui + Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Inter (English) + Noto Sans Arabic (Arabic)

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

These should already be configured in your `.env` file from Supabase setup.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

The database schema has already been created via Supabase migrations. The following tables are available:

- `site_settings` - Global site configuration
- `pages` - Editable page content
- `product_categories` - Product categories
- `products` - Product catalog
- `posts` - Blog/News posts
- `leads` - Contact and quote requests

### 3. Create First Admin User

To create an admin user, you have two options:

#### Option A: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Click "Add user" and create a new user with email/password
4. This user can now log in at `/admin/login`

#### Option B: Using the Sign Up API (Temporary)
You can temporarily create a sign-up endpoint or use the Supabase client directly to create a user:

```javascript
// One-time setup script (run in browser console on any page)
import { supabase } from '@/lib/supabase/client';

await supabase.auth.signUp({
  email: 'admin@sietco.com',
  password: 'your-secure-password'
});
```

**Important**: After creating the first admin user, ensure public sign-up is disabled in Supabase Dashboard under Authentication > Providers > Email > "Enable Email Sign-up" (turn off).

### 4. Run Development Server

```bash
npm run dev
```

Visit:
- Public website: `http://localhost:3000`
- Admin dashboard: `http://localhost:3000/admin/login`

### 5. Build for Production

```bash
npm run build
```

## Admin Dashboard Access

**URL**: `/admin/login`

Default login page allows email/password authentication. After creating your admin user, you can:

1. Manage site settings (company info, contact details)
2. Create and organize product categories
3. Add products with full bilingual content
4. Publish blog posts and news
5. View and manage customer inquiries and quote requests

## Content Management

### Adding Products
1. Go to Admin > Categories and create product categories
2. Go to Admin > Products and create products
3. Assign products to categories
4. Toggle "Published" to make products visible on the public site

### Managing Blog Posts
1. Go to Admin > Blog/News
2. Create posts with bilingual content
3. Set publish date for scheduling
4. Toggle "Published" to make posts live

### Viewing Leads
1. Go to Admin > Leads
2. View all contact form submissions and quote requests
3. Update status (New, In Progress, Closed)
4. Add internal notes for follow-up

## Customization

### Brand Colors
The brand uses Deep Navy + Teal color scheme. To customize colors, edit:
- `/app/globals.css` - CSS custom properties
- Tailwind config uses these colors automatically

### Fonts
- English: Inter (Google Fonts)
- Arabic: Noto Sans Arabic (Google Fonts)

To change fonts, update the imports in `/app/globals.css`

### Site Settings
All global settings (company name, contact info, social links) can be edited from Admin Dashboard > Site Settings

## Database Schema

### site_settings
- Global configuration (company name, contact info, social links)
- Supports bilingual values (EN/AR)

### product_categories
- Product categories with bilingual names and descriptions
- Sort order for display
- Published status

### products
- Full product information (bilingual)
- Category assignment
- Features and applications (JSON)
- Images gallery (JSON)
- Datasheet upload support
- SEO fields

### posts
- Blog posts and news articles (bilingual)
- Scheduled publishing
- Categories and tags
- SEO fields

### leads
- Contact form submissions
- Quote requests with product references
- Status tracking (new, in_progress, closed)
- Internal notes

## Security

- Row Level Security (RLS) enabled on all tables
- Public users can only read published content
- Admin users (authenticated) have full access
- Contact/Quote forms are public for submissions
- All admin routes protected by authentication

## Support

For issues or questions, please refer to the documentation or contact the development team.
