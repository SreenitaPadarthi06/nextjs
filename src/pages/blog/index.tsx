import { GetStaticProps } from "next";
import Link from "next/link";

import Layout from "@/components/Layout";
import PostCard from "@/components/PostCard";

import {
  getAllPosts,
  Post,
} from "@/lib/posts";

interface BlogProps {
  posts: Post[];
}

const POSTS_PER_PAGE = 10;

export default function Blog({
  posts,
}: BlogProps) {
  const displayedPosts = posts.slice(
    0,
    POSTS_PER_PAGE
  );

  const totalPages = Math.ceil(
    posts.length / POSTS_PER_PAGE
  );

  return (
    <Layout>
      <h1 className="text-5xl font-bold mb-10">
        Blog
      </h1>

      <div
        data-testid="post-list"
        className="grid md:grid-cols-2 gap-8"
      >
        {displayedPosts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div
          data-testid="pagination"
          className="flex gap-4 mt-10"
        >
          <Link
            href="/blog/page/2"
            data-testid="pagination-next"
            className="px-4 py-2 border rounded"
          >
            Next
          </Link>
        </div>
      )}
    </Layout>
  );
}

export const getStaticProps: GetStaticProps =
  async () => {
    const posts = getAllPosts();

    return {
      props: {
        posts,
      },
    };
  };