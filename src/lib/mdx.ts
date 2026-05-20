import { serialize } from "next-mdx-remote/serialize";

import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

export async function parseMDX(
  content: string
) {
  return serialize(content, {
    mdxOptions: {
      rehypePlugins: [
        rehypeHighlight,
        rehypeSlug,
        rehypeAutolinkHeadings,
      ],
    },
  });
}