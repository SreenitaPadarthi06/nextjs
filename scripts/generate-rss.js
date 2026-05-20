const fs = require("fs");

const path = require("path");

const matter = require("gray-matter");

const RSS = require("rss");

const POSTS_DIRECTORY = path.join(
  process.cwd(),
  "posts"
);

const BASE_URL =
  "http://localhost:3000";

const feed = new RSS({
  title: "Next SEO Blog",

  description:
    "SEO optimized Next.js blog",

  site_url: BASE_URL,

  feed_url: `${BASE_URL}/rss.xml`,
});

const files = fs.readdirSync(
  POSTS_DIRECTORY
);

files.forEach((file) => {
  const slug = file.replace(".mdx", "");

  const fullPath = path.join(
    POSTS_DIRECTORY,
    file
  );

  const fileContent = fs.readFileSync(
    fullPath,
    "utf8"
  );

  const { data } = matter(fileContent);

  feed.item({
    title: data.title,

    description: data.excerpt,

    url: `${BASE_URL}/posts/${slug}`,

    date: data.date,
  });
});

fs.writeFileSync(
  path.join(
    process.cwd(),
    "public",
    "rss.xml"
  ),
  feed.xml({ indent: true })
);

console.log("rss.xml generated");