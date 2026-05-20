import Link from "next/link";

export default function Custom404() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold mb-6">
        404
      </h1>

      <p
        data-testid="not-found-message"
        className="text-xl mb-8"
      >
        The page you are looking for
        could not be found.
      </p>

      <Link
        href="/"
        className="px-6 py-3 border rounded-lg"
      >
        Go Home
      </Link>
    </main>
  );
}