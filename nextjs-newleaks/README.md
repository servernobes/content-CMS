# NewLeaks - Content Management System

A modern, content-rich website built with **Sanity CMS** and **Next.js 14+**, featuring a dark theme, grid layouts, categories, and media management.

## 🚀 Features

- ✅ **Sanity CMS Integration** - Headless CMS for content management
- ✅ **Dark Theme Design** - Modern, sleek interface
- ✅ **Grid Layouts** - Responsive 2/3/4 column grids
- ✅ **Category System** - Organize content by categories
- ✅ **Featured Posts** - Highlight important content
- ✅ **Image Optimization** - Next.js Image component with Sanity CDN
- ✅ **Rich Text Editor** - PortableText for flexible content
- ✅ **Related Posts** - Smart content recommendations
- ✅ **View Counter** - Track post popularity
- ✅ **Author System** - Multi-author support
- ✅ **SEO Friendly** - Meta tags and semantic HTML

## 📁 Project Structure

```
├── studio-newleaks/          # Sanity Studio (CMS)
│   ├── schemaTypes/
│   │   ├── postType.ts       # Post schema
│   │   ├── categoryType.ts   # Category schema
│   │   └── authorType.ts     # Author schema
│   └── sanity.config.ts
│
└── nextjs-newleaks/          # Next.js Frontend
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx              # Homepage
    │   │   ├── [slug]/page.tsx       # Post detail
    │   │   └── category/[slug]/page.tsx  # Category page
    │   ├── components/
    │   │   ├── PostCard.tsx          # Reusable post card
    │   │   └── CategoryNav.tsx       # Category navigation
    │   └── sanity/
    │       └── client.ts             # Sanity client config
    └── next.config.ts
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+, React, TypeScript
- **CMS**: Sanity.io
- **Styling**: Tailwind CSS
- **Image Handling**: @sanity/image-url, next/image
- **Content**: PortableText (rich text)

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies for both projects**:
```bash
# Install Sanity Studio dependencies
cd studio-newleaks
npm install

# Install Next.js dependencies
cd ../nextjs-newleaks
npm install
```

2. **Run Sanity Studio locally**:
```bash
cd studio-newleaks
npm run dev
```
Access at: http://localhost:3333

3. **Run Next.js frontend**:
```bash
cd nextjs-newleaks
npm run dev
```
Access at: http://localhost:3000

## 📝 Content Management

### Creating Content

1. **Add Categories** (do this first):
   - Open Sanity Studio
   - Click "Category" → "Create"
   - Add title, description, and optional color

2. **Add Authors**:
   - Click "Author" → "Create"
   - Add name, bio, and profile image

3. **Create Posts**:
   - Click "Post" → "Create"
   - Fill in title, excerpt, and content
   - Upload featured image
   - Select categories
   - Check "Featured" for homepage display
   - Publish!

### Content Types

#### Post Fields
- **Title**: Post headline
- **Slug**: URL-friendly identifier (auto-generated)
- **Excerpt**: Short description for cards
- **Image**: Featured image with hotspot
- **Body**: Rich text content with embedded images
- **Categories**: Multiple category tags
- **Tags**: Freeform tags
- **Featured**: Boolean flag for homepage
- **Author**: Reference to author
- **Published At**: Publication date
- **Views**: View counter (read-only)

#### Category Fields
- **Title**: Category name
- **Slug**: URL identifier
- **Description**: Category description
- **Color**: Hex color for badges

#### Author Fields
- **Name**: Author name
- **Slug**: URL identifier
- **Bio**: Author biography
- **Image**: Profile picture

## 🎨 Design System

### Color Palette
```css
Background: bg-gray-950
Cards: bg-gray-900
Hover: bg-gray-800
Primary Text: text-white
Secondary Text: text-gray-400
Accent: text-pink-500
Borders: border-gray-800
```

### Layout Patterns

**Homepage**:
- Sticky header with navigation
- Horizontal category pills
- Featured section (3-column grid)
- Latest posts (4-column grid)
- Footer with links

**Category Pages**:
- Category header with description
- 4-column post grid
- Post count display

**Post Detail**:
- Category badges
- Hero image
- Author info and metadata
- Rich text content
- Related posts section

## 🔧 Configuration

### Sanity Configuration
Located in `studio-newleaks/sanity.config.ts`:
- Project ID: `jvaglqbo`
- Dataset: `production`

### Next.js Configuration
Located in `nextjs-newleaks/src/sanity/client.ts`:
```typescript
export const client = createClient({
  projectId: "jvaglqbo",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});
```

### Image Configuration
Located in `nextjs-newleaks/next.config.ts`:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'cdn.sanity.io',
    },
  ],
}
```

## 📊 GROQ Queries

### Fetch Featured Posts
```groq
*[_type == "post" && featured == true]
|order(publishedAt desc)[0...6]{
  _id, title, slug, excerpt, publishedAt, image,
  "categories": categories[]->title
}
```

### Fetch Posts by Category
```groq
*[
  _type == "post"
  && references(*[_type == "category" && slug.current == $slug]._id)
]|order(publishedAt desc)
```

### Fetch Related Posts
```groq
*[
  _type == "post" 
  && slug.current != $slug
  && count((categories[]._ref)[@ in $categories]) > 0
]|order(publishedAt desc)[0...4]
```

## 🚀 Deployment

### Deploy Sanity Studio
```bash
cd studio-newleaks
npm run deploy
```
Choose a hostname (e.g., `mynewleaks`)
Access at: `https://mynewleaks.sanity.studio`

### Deploy Next.js to Vercel

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set root directory to `nextjs-newleaks`
   - Deploy!

Or use Vercel CLI:
```bash
cd nextjs-newleaks
npm i -g vercel
vercel
```

## 📚 Documentation

- **[CMS_DESIGN_GUIDE.md](./CMS_DESIGN_GUIDE.md)** - Comprehensive design patterns and architecture
- **[QUICK_START.md](./QUICK_START.md)** - Quick reference for common tasks

## 🔐 Environment Variables

For production, create `.env.local`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=jvaglqbo
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_token_here
```

Get API token from: https://sanity.io/manage

## 🐛 Troubleshooting

### Images Not Loading
- Verify `cdn.sanity.io` is in `next.config.ts`
- Check projectId in client configuration
- Ensure images are uploaded in Studio

### No Posts Showing
- Create posts in Sanity Studio
- Verify posts have `slug.current` set
- Check browser console for errors

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## 📖 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Sanity CMS and Next.js
