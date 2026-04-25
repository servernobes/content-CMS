import Link from "next/link";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";
import { PostCard } from "@/components/PostCard";
import { CategoryNav } from "@/components/CategoryNav";

const FEATURED_POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
  && featured == true
]|order(publishedAt desc)[0...6]{
  _id, 
  title, 
  slug, 
  excerpt,
  publishedAt,
  image,
  "categories": categories[]->title,
  views
}`;

const LATEST_POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc)[0...12]{
  _id, 
  title, 
  slug, 
  excerpt,
  publishedAt,
  image,
  "categories": categories[]->title,
  views
}`;

const CATEGORIES_QUERY = `*[_type == "category"]|order(title asc){
  _id,
  title,
  slug,
  "postCount": count(*[_type == "post" && references(^._id)])
}`;

const options = { next: { revalidate: 30 } };

export default async function IndexPage() {
  const [featuredPosts, latestPosts, categories] = await Promise.all([
    client.fetch<SanityDocument[]>(FEATURED_POSTS_QUERY, {}, options),
    client.fetch<SanityDocument[]>(LATEST_POSTS_QUERY, {}, options),
    client.fetch<SanityDocument[]>(CATEGORIES_QUERY, {}, options),
  ]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-pink-500">
              NewLeaks
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="hover:text-pink-400 transition">Latest</Link>
              <Link href="/categories" className="hover:text-pink-400 transition">Categories</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Category Navigation */}
        <CategoryNav categories={categories} />

        {/* Featured Section */}
        {featuredPosts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <span className="text-pink-500">⭐</span> Featured
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post) => (
                <PostCard key={post._id} post={post} featured />
              ))}
            </div>
          </section>
        )}

        {/* Latest Posts Section */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Latest Posts</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {latestPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16 py-8 bg-gray-900/50">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          <div className="flex justify-center gap-6 mb-4">
            <Link href="/dmca" className="hover:text-pink-400 transition">DMCA</Link>
            <Link href="/privacy" className="hover:text-pink-400 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-pink-400 transition">Terms</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} NewLeaks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
