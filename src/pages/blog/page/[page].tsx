import {
  GetStaticPaths,
  GetStaticProps,
} from "next";

import Link from "next/link";

import Layout from "@/components/Layout";
import PostCard from "@/components/PostCard";

import {
  getAllPosts,
  Post,
} from "@/lib/posts";

interface PageProps {
  posts: Post[];
  currentPage: number;
  totalPages: number;
}

const POSTS_PER_PAGE = 10;

export default function BlogPage({
  posts,
  currentPage,
  totalPages,
}: PageProps) {
  return (
    <Layout>
      <h1 className="text-5xl font-bold mb-10">
        Blog Page {currentPage}
      </h1>

      <div
        data-testid="post-list"
        className="grid md:grid-cols-2 gap-8"
      >
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
          />
        ))}
      </div>

      <div
        data-testid="pagination"
        className="flex gap-4 mt-10"
      >
        {currentPage > 1 && (
          <Link
            href={
              currentPage === 2
                ? "/blog"
                : `/blog/page/${
                    currentPage - 1
                  }`
            }
            data-testid="pagination-prev"
            className="px-4 py-2 border rounded"
          >
            Previous
          </Link>
        )}

        {currentPage < totalPages && (
          <Link
            href={`/blog/page/${
              currentPage + 1
            }`}
            data-testid="pagination-next"
            className="px-4 py-2 border rounded"
          >
            Next
          </Link>
        )}
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths =
  async () => {
    const posts = getAllPosts();

    const totalPages = Math.ceil(
      posts.length / POSTS_PER_PAGE
    );

    const paths = [];

    for (
      let i = 2;
      i <= totalPages;
      i++
    ) {
      paths.push({
        params: {
          page: i.toString(),
        },
      });
    }

    return {
      paths,
      fallback: false,
    };
  };

export const getStaticProps: GetStaticProps =
  async ({ params }) => {
    const currentPage = Number(
      params?.page
    );

    const posts = getAllPosts();

    const totalPages = Math.ceil(
      posts.length / POSTS_PER_PAGE
    );

    const start =
      (currentPage - 1) * POSTS_PER_PAGE;

    const end = start + POSTS_PER_PAGE;

    const paginatedPosts = posts.slice(
      start,
      end
    );

    return {
      props: {
        posts: paginatedPosts,
        currentPage,
        totalPages,
      },
    };
  };