import Link from "next/link";
import Image from "next/image";
import { type SanityDocument } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";

const { projectId, dataset } = client.config();
const urlFor = (source: any) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null;

interface PostCardProps {
  post: SanityDocument;
  featured?: boolean;
}

export function PostCard({ post, featured = false }: PostCardProps) {
  const imageUrl = post.image
    ? urlFor(post.image)
        ?.width(featured ? 600 : 400)
        .height(featured ? 400 : 533)
        .url()
    : null;

  return (
    <Link
      href={`/${post.slug.current}`}
      className="group relative overflow-hidden rounded-lg bg-gray-900 hover:ring-2 hover:ring-pink-500 transition"
    >
      {imageUrl && (
        <div className={`${featured ? 'aspect-video' : 'aspect-[3/4]'} relative overflow-hidden`}>
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
          {post.views > 0 && (
            <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
              👁 {post.views}
            </div>
          )}
        </div>
      )}
      <div className={featured ? 'p-4' : 'absolute bottom-0 left-0 right-0 p-3'}>
        {featured && post.categories && Array.isArray(post.categories) && post.categories.length > 0 && (
          <div className="flex gap-2 mb-2">
            {post.categories.slice(0, 2).map((cat: string, idx: number) => (
              <span
                key={idx}
                className="text-xs px-2 py-1 rounded bg-pink-500/20 text-pink-400"
              >
                {cat}
              </span>
            ))}
          </div>
        )}
        <h3 className={`font-semibold group-hover:text-pink-400 transition line-clamp-2 text-white ${featured ? 'text-lg mb-2' : 'text-sm'}`}>
          {post.title}
        </h3>
        {featured && post.excerpt && (
          <p className="text-sm text-gray-400 line-clamp-2 mb-2">{post.excerpt}</p>
        )}
        <p className={`text-gray-400 ${featured ? 'text-xs' : 'text-xs mt-1'}`}>
          {new Date(post.publishedAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}
