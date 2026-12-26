"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

const navItems = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Company", href: "/company" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0B0F]/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
            J
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Hire Loop
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-white transition hover:text-gray-400"
            >
              {item.name}
            </Link>
          ))}

          {/* Vertical Divider */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Sign In */}
          <Link
            href="/login"
            className="text-sm font-semibold text-gray-400 transition hover:text-blue-600"
          >
            Sign In
          </Link>

          {/* Get Started */}
          <Button
            as={Link}
            href="/register"
            color="primary"
            className="rounded-lg px-5 font-semibold"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 md:hidden"
        >
          {isOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}

            <div className="border-t border-gray-200" />

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-gray-700"
            >
              Sign In
            </Link>

            <Button
              as={Link}
              href="/register"
              color="primary"
              className="w-full rounded-lg font-semibold"
              onPress={() => setIsOpen(false)}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
