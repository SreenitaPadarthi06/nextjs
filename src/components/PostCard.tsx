import Link from "next/link";
import Image from "next/image";

interface PostCardProps {
  post: {
    slug: string;
    title: string;
    excerpt: string;
    coverImage: string;
    date: string;
  };
}

export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <article
      data-testid={`post-card-${post.slug}`}
      className="border border-gray-300 dark:border-gray-700 rounded-xl overflow-hidden"
    >
      <Image
        src={post.coverImage}
        alt={post.title}
        width={1200}
        height={600}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-bold mb-3">
          {post.title}
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {post.excerpt}
        </p>

        <Link
          href={`/posts/${post.slug}`}
          data-testid={`read-more-${post.slug}`}
          className="text-blue-600 font-semibold"
        >
          Read More
        </Link>
      </div>
    </article>
  );
}