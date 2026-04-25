import { PortableText, type SanityDocument } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { client } from "@/sanity/client";
import Link from "next/link";
import Image from "next/image";

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  image,
  body,
  views,
  categories[]->{title, slug, color},
  author->{name, image}
}`;

const RELATED_POSTS_QUERY = `*[
  _type == "post" 
  && slug.current != $slug 
  && count((categories[]._ref)[@ in $categories]) > 0
]|order(publishedAt desc)[0...4]{
  _id,
  title,
  slug,
  image,
  publishedAt
}`;

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null;

const options = { next: { revalidate: 30 } };

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await client.fetch<SanityDocument>(POST_QUERY, { slug }, options);
  
  const relatedPosts = await client.fetch<SanityDocument[]>(
    RELATED_POSTS_QUERY,
    { 
      slug,
      categories: post.categories?.map((cat: any) => cat._id) || []
    },
    options
  );

  const postImageUrl = post.image
    ? urlFor(post.image)?.width(1200).height(675).url()
    : null;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-2xl font-bold text-pink-500">
            NewLeaks
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/" className="text-pink-400 hover:underline mb-6 inline-block">
          ← Back to posts
        </Link>

        <article>
          {/* Categories */}
          {post.categories && post.categories.length > 0 && (
            <div className="flex gap-2 mb-4">
              {post.categories.map((cat: any) => (
                <Link
                  key={cat._id}
                  href={`/category/${cat.slug.current}`}
                  className="text-sm px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 hover:bg-pink-500/30 transition"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
            {post.author && (
              <div className="flex items-center gap-2">
                {post.author.image && (
                  <Image
                    src={urlFor(post.author.image)?.width(40).height(40).url() || ""}
                    alt={post.author.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                )}
                <span>{post.author.name}</span>
              </div>
            )}
            <span>•</span>
            <time>{new Date(post.publishedAt).toLocaleDateString()}</time>
            {post.views > 0 && (
              <>
                <span>•</span>
                <span>👁 {post.views} views</span>
              </>
            )}
          </div>

          {/* Featured Image */}
          {postImageUrl && (
            <div className="mb-8 rounded-xl overflow-hidden">
              <Image
                src={postImageUrl}
                alt={post.title}
                width={1200}
                height={675}
                className="w-full h-auto"
                priority
              />
            </div>
          )}

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {/* Body Content */}
          <div className="prose prose-invert prose-pink max-w-none">
            {Array.isArray(post.body) && <PortableText value={post.body} />}
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-8 border-t border-gray-800">
            <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost._id}
                  href={`/${relatedPost.slug.current}`}
                  className="group relative overflow-hidden rounded-lg bg-gray-900 hover:ring-2 hover:ring-pink-500 transition"
                >
                  {relatedPost.image && (
                    <div className="aspect-[3/4] relative overflow-hidden">
                      <Image
                        src={urlFor(relatedPost.image)?.width(300).height(400).url() || ""}
                        alt={relatedPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-sm font-semibold group-hover:text-pink-400 transition line-clamp-2">
                      {relatedPost.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}