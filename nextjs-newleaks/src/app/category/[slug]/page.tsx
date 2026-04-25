import Link from "next/link";
import Image from "next/image";
import { type SanityDocument } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";

const CATEGORY_QUERY = `*[_type == "category" && slug.current == $slug][0]{
  _id,
  title,
  description,
  color
}`;

const CATEGORY_POSTS_QUERY = `*[
  _type == "post"
  && references(*[_type == "category" && slug.current == $slug]._id)
  && defined(slug.current)
]|order(publishedAt desc){
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  image,
  views
}`;

const options = { next: { revalidate: 30 } };

const { projectId, dataset } = client.config();
const urlFor = (source: any) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, posts] = await Promise.all([
    client.fetch<SanityDocument>(CATEGORY_QUERY, { slug }, options),
    client.fetch<SanityDocument[]>(CATEGORY_POSTS_QUERY, { slug }, options),
  ]);

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-2xl font-bold text-pink-500">
            NewLeaks
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="text-pink-400 hover:underline mb-4 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-4xl font-bold mb-2" style={category.color ? { color: category.color } : {}}>
            {category.title}
          </h1>
          {category.description && (
            <p className="text-gray-400">{category.description}</p>
          )}
          <p className="text-sm text-gray-500 mt-2">{posts.length} posts</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/${post.slug.current}`}
              className="group relative overflow-hidden rounded-lg bg-gray-900 hover:ring-2 hover:ring-pink-500 transition"
            >
              {post.image && (
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={urlFor(post.image)?.width(400).height(533).url() || ""}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                  {post.views > 0 && (
                    <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs">
                      👁 {post.views}
                    </div>
                  )}
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-semibold group-hover:text-pink-400 transition line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            No posts in this category yet.
          </div>
        )}
      </main>
    </div>
  );
}
