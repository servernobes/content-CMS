# Content CMS - Full Stack Project

A modern content management system built with **Sanity CMS** and **Next.js**, featuring a dark theme, grid layouts, categories, and advanced media management.

## 📁 Project Structure

This repository contains two main projects:

```
content-CMS/
├── studio-newleaks/          # Sanity Studio (CMS Backend)
│   ├── schemaTypes/          # Content schemas
│   └── sanity.config.ts      # Sanity configuration
│
└── nextjs-newleaks/          # Next.js Frontend
    ├── src/
    │   ├── app/              # Next.js app router pages
    │   ├── components/       # Reusable React components
    │   └── sanity/           # Sanity client configuration
    └── next.config.ts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Sanity account (free at [sanity.io](https://sanity.io))

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/servernobes/content-CMS.git
cd content-CMS
```

2. **Install Sanity Studio dependencies**:
```bash
cd studio-newleaks
npm install
npm run dev
```
Access at: http://localhost:3333

3. **Install Next.js dependencies** (in a new terminal):
```bash
cd nextjs-newleaks
npm install
npm run dev
```
Access at: http://localhost:3000

## 🎯 Features

### Sanity Studio (Backend)
- ✅ **Post Management** - Rich text editor with image embeds
- ✅ **Category System** - Organize content by categories
- ✅ **Author Management** - Multi-author support
- ✅ **Featured Posts** - Highlight important content
- ✅ **Media Library** - Image optimization with hotspot
- ✅ **Custom Schemas** - Flexible content modeling

### Next.js Frontend
- ✅ **Dark Theme Design** - Modern, sleek interface
- ✅ **Responsive Grid Layouts** - 2/3/4 column grids
- ✅ **Category Filtering** - Browse posts by category
- ✅ **Featured Section** - Homepage highlights
- ✅ **Related Posts** - Smart content recommendations
- ✅ **Image Optimization** - Next.js Image + Sanity CDN
- ✅ **SEO Friendly** - Meta tags and semantic HTML
- ✅ **View Counter** - Track post popularity

## 📚 Documentation

Each project has detailed documentation:

- **[Studio README](./studio-newleaks/README.md)** - Sanity Studio setup
- **[Frontend README](./nextjs-newleaks/README.md)** - Next.js frontend guide
- **[CMS Design Guide](./nextjs-newleaks/CMS_DESIGN_GUIDE.md)** - Architecture and patterns
- **[Quick Start Guide](./nextjs-newleaks/QUICK_START.md)** - Common tasks reference

## 🎨 Tech Stack

- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **CMS**: Sanity.io
- **Image Handling**: @sanity/image-url, next/image
- **Content**: PortableText (rich text)
- **Deployment**: Vercel (frontend), Sanity Cloud (CMS)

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

## 🚀 Deployment

### Deploy Sanity Studio
```bash
cd studio-newleaks
npm run deploy
```
Choose a hostname (e.g., `mynewleaks`)
Access at: `https://mynewleaks.sanity.studio`

### Deploy Next.js to Vercel
```bash
cd nextjs-newleaks
npm run build
```

Then:
1. Push to GitHub (already done!)
2. Import to [Vercel](https://vercel.com)
3. Set root directory to `nextjs-newleaks`
4. Deploy!

Or use Vercel CLI:
```bash
cd nextjs-newleaks
npm i -g vercel
vercel
```

## 📖 Content Management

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

## 🎨 Design System

### Color Palette
- Background: `bg-gray-950`
- Cards: `bg-gray-900`
- Hover: `bg-gray-800`
- Primary Text: `text-white`
- Secondary Text: `text-gray-400`
- Accent: `text-pink-500`
- Borders: `border-gray-800`

### Layout Patterns
- **Homepage**: Category nav, featured posts (3-col), latest posts (4-col)
- **Category Pages**: Filtered post grid (4-col)
- **Post Detail**: Hero image, rich content, related posts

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

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

Built with ❤️ using Sanity CMS and Next.js
