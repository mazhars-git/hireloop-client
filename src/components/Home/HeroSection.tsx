"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
];

function SearchIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7.5" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18M10 12v2h4v-2" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

const stars = [
  { top: "15%", left: "12%" },
  { top: "25%", left: "22%" },
  { top: "72%", left: "13%" },
  { top: "82%", left: "25%" },
  { top: "68%", left: "32%" },
  { top: "88%", left: "44%" },
  { top: "78%", left: "58%" },
  { top: "68%", left: "70%" },
  { top: "82%", left: "83%" },
  { top: "72%", left: "91%" },
  { top: "50%", left: "95%" },
  { top: "90%", left: "66%" },
];

export default function Home() {
  const router = useRouter();

  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (jobTitle.trim()) {
      params.set("query", jobTitle.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    router.push(`/jobs?${params.toString()}`);
  };

  const handleTrending = (position: string) => {
    setJobTitle(position);
  };

  return (
    <main className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#080808] text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Top gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#242424_0%,#101010_40%,#080808_75%)]" />

        {/* Purple bottom glow */}
        <div className="absolute -bottom-72 left-1/2 h-[450px] w-[850px] -translate-x-1/2 rounded-full bg-[#4d27ff]/20 blur-[120px]" />

        {/* Small purple center glow */}
        <div className="absolute bottom-0 left-1/2 h-32 w-[400px] -translate-x-1/2 rounded-full bg-[#6d42ff]/15 blur-[80px]" />

        {/* Stars */}
        {stars.map((star, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-[#8d73ff]/60 shadow-[0_0_10px_2px_rgba(124,92,255,0.35)]"
            style={{
              top: star.top,
              left: star.left,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        {/* Announcement Badge */}
        <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 shadow-[0_5px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition hover:border-white/25">
          <BriefcaseIcon />

          <span className="font-mono text-sm font-bold tracking-wide text-white">
            50,000+
          </span>

          <span className="font-mono text-xs tracking-wider text-gray-400 sm:text-sm">
            NEW JOBS THIS MONTH
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-[48px]">
          Find Your Dream Job Today
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mt-10 flex w-full max-w-[630px] flex-col gap-3 rounded-2xl border border-white/15 bg-[#111111]/90 p-2 shadow-[0_10px_50px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:flex-row sm:items-center sm:gap-0 sm:rounded-xl"
        >
          {/* Job Search */}
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 sm:py-2">
            <span className="shrink-0 text-gray-300">
              <SearchIcon />
            </span>

            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Job title, skill or company"
              aria-label="Job title, skill or company"
              className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>

          {/* Divider */}
          <div className="hidden h-7 w-px bg-white/20 sm:block" />

          {/* Location Search */}
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 sm:py-2">
            <span className="shrink-0 text-gray-300">
              <LocationIcon />
            </span>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location or Remote"
              aria-label="Location or Remote"
              className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>

          {/* Search Button */}
          <Button
            type="submit"
            isIconOnly
            aria-label="Search jobs"
            variant="primary"
            className="h-11 w-full shrink-0 rounded-xl bg-[#6047F5] text-white transition hover:bg-[#735EFF] sm:h-10 sm:w-10"
          >
            <SearchIcon />
            <span className="sm:hidden">Search Jobs</span>
          </Button>
        </form>

        {/* Trending Positions */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <span className="mr-1 text-sm text-gray-400">Trending Position</span>

          {trendingPositions.map((position) => (
            <button
              key={position}
              type="button"
              onClick={() => handleTrending(position)}
              className={`rounded-full border border-white/10 bg-white/[0.08] px-3.5 py-1.5 text-xs text-gray-300 transition duration-200 hover:border-[#705aff]/60 hover:bg-[#6047F5]/20 hover:text-white ${
                jobTitle === position
                  ? "border-[#705aff]/60 bg-[#6047F5]/20 text-white"
                  : ""
              }`}
            >
              {position}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
