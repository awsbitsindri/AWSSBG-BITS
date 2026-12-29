"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Domains", href: "/domains" },
  { label: "Team", href: "/team" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

const JOIN_HREF = "/join";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4 font-sans motion-safe:animate-nav-enter">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full max-w-[860px] items-center justify-between gap-5 rounded-full border py-2 pl-[18px] pr-3 backdrop-blur-[20px] transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled
              ? "border-[#ff9900]/20 bg-[#0f1b26]/85 shadow-[0_8px_40px_rgba(0,0,0,0.55)] backdrop-blur-[28px]"
              : "border-white/12 bg-[#232f3e]/45 shadow-[0_8px_32px_rgba(0,0,0,0.37)]"
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="AWSSBG BITS Home"
            className="group flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900]"
          >
            <LogoMark className="h-7 w-7 rounded-[4px] transition-transform duration-200 group-hover:scale-[1.06]" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center justify-center rounded-full px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] ${
                    active
                      ? "font-semibold text-[#ff9900]"
                      : "font-medium text-white/70 hover:text-[#ff9900]"
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#ff9900]/35 bg-[#ff9900]/10 shadow-[inset_0_1px_1px_rgba(255,153,0,0.2),0_4px_16px_rgba(0,0,0,0.25)] backdrop-blur-[16px]"
                    />
                  )}
                  <span className="relative z-10 tracking-[0.01em]">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center lg:flex">
            <Link
              href={JOIN_HREF}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#ff9900] px-5 py-2 text-sm font-semibold text-[#0f1b26] transition-[transform,box-shadow,filter] duration-150 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,153,0,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Join Us
            </Link>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((open) => !open)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9900] lg:hidden"
          >
            <span className="relative flex h-3.5 w-5 flex-col justify-between">
              <span
                className={`block h-0.5 w-full origin-center rounded-[2px] bg-white transition-all duration-[250ms] ${
                  menuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full origin-center rounded-[2px] bg-white transition-all duration-[250ms] ${
                  menuOpen ? "scale-0 opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full origin-center rounded-[2px] bg-white transition-all duration-[250ms] ${
                  menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed left-4 right-4 top-20 z-40 flex flex-col gap-5 rounded-3xl border border-[#ff9900]/20 bg-[#0f1b26]/90 p-6 px-5 font-sans shadow-[0_16px_48px_rgba(0,0,0,0.6)] backdrop-blur-[28px] lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center rounded-xl px-3.5 py-2.5 text-base transition-colors duration-200 ${
                    active
                      ? "border border-[#ff9900]/35 bg-[#ff9900]/10 font-semibold text-[#ff9900] backdrop-blur-[12px]"
                      : "border-b border-white/5 font-medium text-white/80 hover:bg-[#ff9900]/10 hover:text-[#ff9900]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <Link
            href={JOIN_HREF}
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-full bg-[#ff9900] px-5 py-3 text-center text-[15px] font-semibold text-[#0f1b26] transition-[transform,box-shadow] duration-150 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,153,0,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Join Us
          </Link>
        </div>
      )}
    </>
  );
}
