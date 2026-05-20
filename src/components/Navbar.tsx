import Link from "next/link";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-300 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold"
        >
          Next SEO Blog
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/">Home</Link>

          <Link href="/blog">
            Blog
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}