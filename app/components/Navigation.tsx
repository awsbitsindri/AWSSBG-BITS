"use client";

import Link from "next/link";
import { useState } from "react";
import LogoMark from "./LogoMark";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/#events" },
  { label: "Domain", href: "/#domain" },
  { label: "FAQ", href: "/#faq" },
  { label: "Team", href: "/#team" },
] as const;

const JOIN_HREF = "/#join-community";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black/70 backdrop-blur-md motion-safe:animate-nav-enter">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <LogoMark className="h-9 w-9 text-purple-500 transition-colors group-hover:text-purple-400" />
          <span className="font-sans text-base font-black uppercase tracking-[-0.02em] text-white sm:text-lg">
            AWSSBG <span className="text-purple-400">BITS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-purple-300 focus-visible:text-purple-300 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={JOIN_HREF}
            className="inline-flex h-9 items-center justify-center rounded-full bg-purple-500 px-4 text-sm font-semibold text-white shadow-[0_0_22px_rgba(168,85,247,0.35)] transition-colors hover:bg-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Join Community
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:border-purple-400/50 hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.08] bg-black/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 items-center rounded-lg px-2 text-base font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-purple-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={JOIN_HREF}
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-purple-500 text-sm font-semibold text-white shadow-[0_0_22px_rgba(168,85,247,0.35)] transition-colors hover:bg-purple-400"
          >
            Join Community
          </Link>
        </div>
      )}
    </header>
  );
}
