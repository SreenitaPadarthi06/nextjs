import {
  GetStaticPaths,
  GetStaticProps,
} from "next";

import { NextSeo } from "next-seo";

import Image from "next/image";

import readingTime from "reading-time";

import {
  MDXRemote,
  MDXRemoteSerializeResult,
} from "next-mdx-remote";

import Layout from "@/components/Layout";

import { MDXComponents } from "@/components/MDXComponents";

import {
  getAllSlugs,
  getPostBySlug,
} from "@/lib/posts";

import { parseMDX } from "@/lib/mdx";

interface PostPageProps {
  source: MDXRemoteSerializeResult;

  frontmatter: {
    title: string;
    date: string;
    author: string;
    excerpt: string;
    coverImage: string;
  };

  reading: string;
}

export default function PostPage({
  source,
  frontmatter,
  reading,
}: PostPageProps) {
  return (
    <>
      <NextSeo
        title={frontmatter.title}
        description={frontmatter.excerpt}
        openGraph={{
          title: frontmatter.title,
          description:
            frontmatter.excerpt,

          images: [
            {
              url: `http://localhost:3000${frontmatter.coverImage}`,
            },
          ],
        }}
        twitter={{
          cardType:
            "summary_large_image",
        }}
      />

      <Layout>
        <article
          data-testid="blog-post"
          className="max-w-4xl mx-auto"
        >
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.title}
            width={1200}
            height={700}
            className="rounded-xl mb-8"
            data-testid="optimized-image"
          />

          <h1
            data-testid="post-title"
            className="text-5xl font-bold mb-4"
          >
            {frontmatter.title}
          </h1>

          <div
            data-testid="reading-time"
            className="text-gray-500 mb-10"
          >
            {reading}
          </div>

          <div
            data-testid="post-content"
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <MDXRemote
              {...source}
              components={MDXComponents}
            />
          </div>
        </article>
      </Layout>
    </>
  );
}

export const getStaticPaths: GetStaticPaths =
  async () => {
    const paths = getAllSlugs();

    return {
      paths,
      fallback: false,
    };
  };

export const getStaticProps: GetStaticProps =
  async ({ params }) => {
    const slug = params?.slug as string;

    const post = getPostBySlug(slug);

    if (!post) {
      return {
        notFound: true,
      };
    }

    const mdxSource = await parseMDX(
      post.content
    );

    const stats = readingTime(
      post.content
    );

    return {
      props: {
        source: mdxSource,

        frontmatter: {
          title: post.title,
          date: post.date,
          author: post.author,
          excerpt: post.excerpt,
          coverImage: post.coverImage,
        },

        reading: stats.text,
      },
    };
  };