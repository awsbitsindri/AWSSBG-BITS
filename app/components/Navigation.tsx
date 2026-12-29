"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogoMark from "./LogoMark";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/#events" },
  { label: "Domains", href: "/#domain" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md motion-safe:animate-nav-enter">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <LogoMark className="h-9 w-9 transition-transform duration-200 group-hover:-rotate-3" />
          <span className="font-mono text-base font-bold tracking-[-0.05em] text-ink sm:text-lg">
            AWSSBG<span className="text-[#0578ff]">/</span>BITS
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/about" && pathname === "/about";

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm font-medium transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-4 focus-visible:ring-offset-paper ${
                      active
                        ? "text-ink underline decoration-[#ff6200] decoration-2 underline-offset-8"
                        : "text-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href="#join-community"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 bg-ink px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-squid transition-colors hover:bg-[#0578ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Join Community
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="square"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center border border-line bg-surface text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="square"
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
          className="border-t border-line bg-paper px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 items-center border-b border-line px-1 font-mono text-sm font-medium text-ink transition-colors hover:text-[#0578ff]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="https://www.meetup.com/aws-sbg-at-birsa-institute-of-technology-sindri/"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex h-11 w-full items-center justify-center bg-ink font-mono text-xs font-semibold uppercase tracking-[0.12em] text-squid transition-colors hover:bg-[#0578ff] hover:text-white"
          >
            Join Community
          </a>
        </div>
      )}
    </header>
  );
}
