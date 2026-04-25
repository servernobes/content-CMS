# CMS Design Guide for Content-Rich Sites

## Overview
This guide explains how to use Sanity CMS to build content-rich websites with advanced layouts, categories, and media management.

## Architecture

### 1. **Sanity Studio (Backend)**
- **Location**: `studio-newleaks/`
- **Purpose**: Content management interface
- **Access**: Deploy with `npm run deploy` to get `yourname.sanity.studio`

### 2. **Next.js Frontend**
- **Location**: `nextjs-newleaks/`
- **Purpose**: Public-facing website
- **Features**: Server-side rendering, image optimization, dynamic routes

---

## Schema Design Strategy

### Core Content Types

#### **Post Schema** (`postType.ts`)
```typescript
- title: string (required)
- slug: slug (auto-generated from title)
- excerpt: text (for preview cards)
- author: reference to Author
- image: image with hotspot
- categories: array of Category references
- tags: array of strings
- featured: boolean (for homepage highlights)
- publishedAt: datetime
- body: rich text with images
- views: number (read-only, for analytics)
```

#### **Category Schema** (`categoryType.ts`)
```typescript
- title: string
- slug: slug
- description: text
- color: string (hex color for badges)
```

#### **Author Schema** (`authorType.ts`)
```typescript
- name: string
- slug: slug
- image: image
- bio: text
```

---

## Frontend Layout Patterns

### 1. **Grid-Based Homepage**
```
┌─────────────────────────────────────┐
│         Header + Navigation         │
├─────────────────────────────────────┤
│      Category Pills (Horizontal)    │
├─────────────────────────────────────┤
│  Featured Section (3-column grid)   │
│  ┌────────┐ ┌────────┐ ┌────────┐  │
│  │ Post 1 │ │ Post 2 │ │ Post 3 │  │
│  └────────┘ └────────┘ └────────┘  │
├─────────────────────────────────────┤
│  Latest Posts (4-column grid)       │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│  │ 1 │ │ 2 │ │ 3 │ │ 4 │          │
│  └───┘ └───┘ └───┘ └───┘          │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│  │ 5 │ │ 6 │ │ 7 │ │ 8 │          │
│  └───┘ └───┘ └───┘ └───┘          │
└─────────────────────────────────────┘
```

**Implementation**: `src/app/page.tsx`
- Fetches featured posts (where `featured == true`)
- Fetches latest posts ordered by `publishedAt`
- Displays categories with post counts
- Uses responsive grid (2 cols mobile, 4 cols desktop)

### 2. **Category Pages**
```
┌─────────────────────────────────────┐
│  Category: Videos (24 posts)       │
├─────────────────────────────────────┤
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│  │ 1 │ │ 2 │ │ 3 │ │ 4 │          │
│  └───┘ └───┘ └───┘ └───┘          │
└─────────────────────────────────────┘
```

**Implementation**: `src/app/category/[slug]/page.tsx`
- Dynamic route based on category slug
- Filters posts by category reference
- Shows category description and color

### 3. **Individual Post Page**
```
┌─────────────────────────────────────┐
│  [Category Badges]                  │
│  Post Title                         │
│  Author • Date • Views              │
├─────────────────────────────────────┤
│  [Featured Image]                   │
├─────────────────────────────────────┤
│  Excerpt (larger text)              │
│  Body Content (rich text)           │
├─────────────────────────────────────┤
│  Related Posts (4-column grid)      │
└─────────────────────────────────────┘
```

**Implementation**: `src/app/[slug]/page.tsx`
- Fetches post with populated categories and author
- Displays related posts based on shared categories
- Uses PortableText for rich content rendering

---

## Key CMS Features

### 1. **Featured Content System**
- Add `featured: boolean` field to posts
- Query: `*[_type == "post" && featured == true]`
- Use for homepage hero sections

### 2. **Category System**
- Create categories as separate documents
- Reference them in posts using arrays
- Query posts by category: `*[_type == "post" && references($categoryId)]`
- Count posts per category: `count(*[_type == "post" && references(^._id)])`

### 3. **Image Optimization**
```typescript
// Sanity Image URL Builder
urlFor(image)
  ?.width(600)
  .height(400)
  .fit('crop')
  .url()
```

### 4. **Rich Text (PortableText)**
```typescript
// In schema
body: array of [block, image]

// In frontend
<PortableText value={post.body} />
```

---

## GROQ Query Patterns

### Fetch Posts with Categories
```groq
*[_type == "post"]{
  _id,
  title,
  slug,
  categories[]->{title, slug, color}
}
```

### Fetch Category with Post Count
```groq
*[_type == "category"]{
  _id,
  title,
  slug,
  "postCount": count(*[_type == "post" && references(^._id)])
}
```

### Fetch Related Posts
```groq
*[
  _type == "post" 
  && slug.current != $currentSlug
  && count((categories[]._ref)[@ in $categoryIds]) > 0
]|order(publishedAt desc)[0...4]
```

---

## Design Patterns

### 1. **Dark Theme**
```css
bg-gray-950 (background)
bg-gray-900 (cards)
bg-gray-800 (hover states)
text-white (primary text)
text-gray-400 (secondary text)
text-pink-500 (accent/brand)
```

### 2. **Card Hover Effects**
```css
hover:ring-2 hover:ring-pink-500
hover:scale-105 (images)
transition duration-300
```

### 3. **Responsive Grids**
```css
grid-cols-2 md:grid-cols-3 lg:grid-cols-4
```

### 4. **Image Aspect Ratios**
- Featured cards: `aspect-video` (16:9)
- Grid cards: `aspect-[3/4]` (portrait)
- Post detail: `aspect-video` (16:9)

---

## Component Structure

### Reusable Components

#### **PostCard** (`src/components/PostCard.tsx`)
- Displays post thumbnail, title, date
- Supports featured and grid layouts
- Shows view count badge
- Hover effects and transitions

#### **CategoryNav** (`src/components/CategoryNav.tsx`)
- Horizontal scrollable category pills
- Shows post count per category
- Links to category pages

---

## Best Practices

### 1. **Content Strategy**
- Use `excerpt` field for SEO and previews
- Mark important posts as `featured`
- Organize content with categories and tags
- Add alt text to all images

### 2. **Performance**
- Use Next.js Image component for optimization
- Set revalidation time: `{ next: { revalidate: 30 } }`
- Optimize Sanity image URLs with width/height
- Limit query results: `[0...12]`

### 3. **SEO**
- Use semantic HTML (article, section, header)
- Add meta descriptions from excerpts
- Use proper heading hierarchy (h1, h2, h3)
- Implement Open Graph images

### 4. **User Experience**
- Sticky header for navigation
- Breadcrumbs on detail pages
- Related content suggestions
- Loading states and error handling

---

## Deployment

### Sanity Studio
```bash
cd studio-newleaks
npm run deploy
# Choose hostname: yourname.sanity.studio
```

### Next.js Frontend
```bash
cd nextjs-newleaks
npm run build
# Deploy to Vercel, Netlify, or your hosting
```

---

## Advanced Features to Add

### 1. **Search Functionality**
- Add search input in header
- Use Sanity's full-text search
- Filter by categories and tags

### 2. **Pagination**
- Implement infinite scroll or page numbers
- Use GROQ slice syntax: `[0...12]`, `[12...24]`

### 3. **View Counter**
- Track views in Sanity
- Update on page load with API route
- Display popular posts

### 4. **Comments System**
- Integrate Disqus or custom solution
- Store comments in Sanity

### 5. **User Authentication**
- Add login/signup
- User profiles and favorites
- Content restrictions

---

## Troubleshooting

### Images Not Loading
- Check projectId and dataset in client.ts
- Verify image field name matches query
- Ensure images are uploaded in Studio

### Categories Not Showing
- Create category documents in Studio
- Add category references to posts
- Check GROQ query syntax

### Build Errors
- Run `npm install` in both directories
- Check TypeScript errors with `npm run build`
- Verify all imports are correct

---

## Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
