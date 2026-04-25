# Quick Start Guide

## What You Have Now

### ✅ Sanity Studio (CMS Backend)
- **Location**: `studio-newleaks/`
- **Run locally**: `npm run dev` (port 3333)
- **Deploy**: `npm run deploy` → Get `yourname.sanity.studio`

### ✅ Next.js Frontend
- **Location**: `nextjs-newleaks/`
- **Run locally**: `npm run dev` (port 3000)
- **URL**: http://localhost:3000

---

## Content Types Available

### 📝 Posts
- Title, slug, excerpt
- Featured image with hotspot
- Rich text body with embedded images
- Categories, tags, author
- Featured flag (for homepage)
- View counter
- Publish date

### 🏷️ Categories
- Title, slug, description
- Custom color for badges
- Auto-counts posts

### 👤 Authors
- Name, slug, bio
- Profile image

---

## How to Add Content

### 1. Create Categories First
1. Open Sanity Studio (localhost:3333 or yourname.sanity.studio)
2. Click "Category" in sidebar
3. Add categories like: "Videos", "Photos", "News", etc.
4. Optional: Add hex color (#FF1493 for pink)

### 2. Create an Author
1. Click "Author" in sidebar
2. Add your name and bio
3. Upload profile image

### 3. Create Posts
1. Click "Post" in sidebar
2. Fill in title (slug auto-generates)
3. Add excerpt for preview cards
4. Upload featured image
5. Select categories
6. Check "Featured" to show on homepage
7. Write content in body field
8. Publish!

---

## Page Structure

### Homepage (`/`)
- Category navigation bar
- Featured posts section (3-column grid)
- Latest posts grid (4-column)
- Footer with links

### Category Page (`/category/[slug]`)
- Shows all posts in that category
- Grid layout with thumbnails
- Category description

### Post Detail (`/[slug]`)
- Full post with featured image
- Category badges
- Author info and date
- Rich text content
- Related posts section

---

## Customization Tips

### Change Brand Color
Replace `pink-500` with your color in:
- `src/app/page.tsx` (header logo)
- `src/components/PostCard.tsx` (hover rings)
- `src/app/[slug]/page.tsx` (category badges)

### Adjust Grid Columns
In `src/app/page.tsx`:
```tsx
// Current: 2 mobile, 3 tablet, 4 desktop
grid-cols-2 md:grid-cols-3 lg:grid-cols-4

// Change to: 1 mobile, 2 tablet, 3 desktop
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

### Add More Fields to Posts
1. Edit `studio-newleaks/schemaTypes/postType.ts`
2. Add new field:
```typescript
defineField({
  name: 'videoUrl',
  type: 'url',
  title: 'Video URL',
}),
```
3. Update frontend queries to fetch it
4. Display in post template

---

## Common Tasks

### Mark Posts as Featured
1. Open post in Studio
2. Check the "Featured" checkbox
3. Save
4. Post appears in Featured section on homepage

### Change Post Order
Posts are ordered by `publishedAt` date (newest first).
To change, edit the GROQ query:
```groq
// Oldest first
]|order(publishedAt asc)

// Most views first
]|order(views desc)
```

### Add View Counter
The schema has a `views` field. To implement:
1. Create API route: `src/app/api/views/[slug]/route.ts`
2. Increment view count on page load
3. Use Sanity client with write token

---

## Deployment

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
1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

Or use Vercel CLI:
```bash
npm i -g vercel
vercel
```

---

## Environment Variables

### For Production
Create `.env.local` in `nextjs-newleaks/`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=jvaglqbo
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_token_here
```

Get token from: https://sanity.io/manage

---

## Troubleshooting

### No Posts Showing
- Check if posts are published in Studio
- Verify `slug.current` is set
- Check browser console for errors

### Images Not Loading
- Ensure images are uploaded in Studio
- Check projectId in `src/sanity/client.ts`
- Verify image field name matches query

### Categories Not Working
- Create category documents first
- Add category references to posts
- Check category slug format

---

## Next Steps

1. ✅ Deploy Sanity Studio
2. ✅ Add 3-5 categories
3. ✅ Create sample posts
4. ✅ Mark 2-3 posts as featured
5. ✅ Test all pages locally
6. ✅ Deploy Next.js to Vercel
7. ✅ Add custom domain

---

## Support

- Sanity Docs: https://www.sanity.io/docs
- Next.js Docs: https://nextjs.org/docs
- GROQ Cheatsheet: https://www.sanity.io/docs/query-cheat-sheet
