import Link from "next/link";

export default function Home() {
  return (
    <main className="h-screen flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold">LMS Platform</h1>
      <p className="mt-2 text-gray-500">
        Learn. Track. Grow.
      </p>

      <div className="mt-6 flex gap-4">
        <Link
          href="/login"
          className="px-6 py-2 bg-black text-white rounded"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="px-6 py-2 border rounded"
        >
          Sign Up
        </Link>
      </div>
    </main>
  );
}
