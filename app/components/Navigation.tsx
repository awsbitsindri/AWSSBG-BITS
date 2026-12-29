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

const AWS_ORANGE = "#ff9900";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 motion-safe:animate-nav-enter">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative mx-auto grid h-20 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo — left corner */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <LogoMark className="h-9 w-9 transition-transform duration-200 group-hover:-rotate-3" />
          <span className="font-mono text-[1.45rem] font-bold tracking-[-0.05em] text-ink sm:text-[1.635rem]">
            AWSSBG<span className="text-[#ff9900]">/</span>BITS
          </span>
        </Link>

        {/* Center nav links */}
        <ul className="hidden items-center justify-self-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/about" && pathname === "/about";

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  style={
                    active
                      ? {
                          color: AWS_ORANGE,
                          textShadow: "0 0 18px rgba(255, 153, 0, 0.45)",
                        }
                      : undefined
                  }
                  className={`relative text-[1.27rem] font-medium transition-all duration-200 hover:text-[#ff9900] hover:[text-shadow:0_0_18px_rgba(255,153,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] focus-visible:ring-offset-4 focus-visible:ring-offset-paper ${
                    active ? "" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Join Us — far right */}
        <div className="flex items-center gap-3 justify-self-end">
          <a
            href="#join-community"
            className="group inline-flex h-10 items-center justify-center gap-2 font-mono text-[1.09rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-[#ff9900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <span className="relative">
              Join Us
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#ff9900] transition-all duration-300 group-hover:w-full"
              />
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="square"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-[#ff9900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] lg:hidden"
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
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="pointer-events-auto mx-4 mt-1 bg-paper/90 px-2 pb-4 pt-2 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 items-center px-2 font-mono text-[1.27rem] font-medium text-ink transition-colors hover:text-[#ff9900]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="#join-community"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex h-11 w-full items-center justify-center font-mono text-[1.09rem] font-semibold uppercase tracking-[0.12em] text-[#ff9900] transition-colors hover:text-ink"
          >
            Join Us
          </a>
        </div>
      )}
    </header>
  );
}
