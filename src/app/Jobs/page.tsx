"use client";

import { useSearchParams } from "next/navigation";

export default function JobsPage() {
  const searchParams = useSearchParams();

  const query = searchParams.get("query");
  const location = searchParams.get("location");

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Explore Jobs</h1>

        <p className="mt-3 text-gray-400">
          {query ? `Searching for: ${query}` : "Discover your next opportunity"}
          {location ? ` in ${location}` : ""}
        </p>
      </div>
    </main>
  );
}
