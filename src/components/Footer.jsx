import Link from "next/link";
import { ArrowUpRight } from "@gravity-ui/icons";

const footerGroups = [
  {
    title: "Product",
    links: [
      { name: "Job discovery", href: "/jobs" },
      { name: "Worker AI", href: "/worker-ai" },
      { name: "Companies", href: "/companies" },
      { name: "Salary data", href: "/salary-data" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { name: "Help center", href: "/help" },
      { name: "Career library", href: "/career-library" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Brand Guideline", href: "/brand-guideline" },
      { name: "Newsroom", href: "/newsroom" },
    ],
  },
];

const socials = [
  { name: "Facebook", label: "f", href: "https://facebook.com" },
  { name: "Pinterest", label: "P", href: "https://pinterest.com" },
  { name: "LinkedIn", label: "in", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <span className="text-3xl font-bold tracking-tight">
                <span className="text-[#1673C9]">hire</span>
                <span className="text-[#E49B36]">l</span>
                <span className="text-[#1673C9]">oo</span>
                <span className="text-[#E49B36]">p</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Footer Navigation */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-medium text-[#7771D9]">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Social Media */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className={`flex h-8 w-8 items-center justify-center rounded-md text-lg font-bold transition-all duration-200 ${
                  social.name === "Pinterest"
                    ? "bg-[#39318D] text-white hover:bg-[#5147C4]"
                    : "bg-[#171717] text-gray-300 hover:bg-[#252525] hover:text-white"
                }`}
              >
                {social.label}
              </a>
            ))}
          </div>

          {/* Copyright and Legal */}
          <div className="flex flex-col gap-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:gap-6">
            <p>Copyright 2024 – Programming Hero</p>

            <div className="flex flex-wrap items-center gap-2">
              <Link href="/terms" className="transition hover:text-white">
                Terms & Policy
              </Link>

              <span>-</span>

              <Link href="/privacy" className="transition hover:text-white">
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
