const fs = require("fs");

const path = require("path");

const POSTS_DIRECTORY = path.join(
  process.cwd(),
  "posts"
);

const BASE_URL =
  "http://localhost:3000";

const postFiles = fs.readdirSync(
  POSTS_DIRECTORY
);

const postUrls = postFiles.map(
  (file) => {
    const slug = file.replace(".mdx", "");

    return `
      <url>
        <loc>${BASE_URL}/posts/${slug}</loc>
      </url>
    `;
  }
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>

<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <url>
    <loc>${BASE_URL}</loc>
  </url>

  <url>
    <loc>${BASE_URL}/blog</loc>
  </url>

  ${postUrls.join("")}

</urlset>
`;

fs.writeFileSync(
  path.join(
    process.cwd(),
    "public",
    "sitemap.xml"
  ),
  sitemap
);

console.log("sitemap.xml generated");