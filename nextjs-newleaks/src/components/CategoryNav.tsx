import Link from "next/link";
import { type SanityDocument } from "next-sanity";

interface CategoryNavProps {
  categories: SanityDocument[];
}

export function CategoryNav({ categories }: CategoryNavProps) {
  if (categories.length === 0) return null;

  return (
    <div className="mb-8 overflow-x-auto">
      <div className="flex gap-3 pb-2">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/category/${category.slug.current}`}
            className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 transition whitespace-nowrap text-sm text-white"
          >
            {category.title} ({category.postCount})
          </Link>
        ))}
      </div>
    </div>
  );
}
