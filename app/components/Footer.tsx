import Link from "next/link";
import LogoMark from "./LogoMark";

const EXPLORE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/#events" },
  { label: "Domain", href: "/#domain" },
  { label: "FAQ", href: "/#faq" },
  { label: "Team", href: "/#team" },
] as const;

const COMMUNITY_LINKS = [
  { label: "Join Community", href: "/#join-community" },
  { label: "Builder Projects", href: "/#domain" },
  { label: "Campus Events", href: "/#events" },
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <LogoMark className="h-9 w-9 text-purple-500 transition-colors group-hover:text-purple-400" />
              <span className="font-sans text-base font-black uppercase tracking-[-0.02em] text-white sm:text-lg">
                AWSSBG <span className="text-purple-400">BITS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
              A student-led AWS builder community at BITS Pilani — learning cloud
              skills together, building real projects, and sharing what we learn.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300/80">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-purple-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300/80">
              Get Involved
            </h2>
            <ul className="mt-4 space-y-3">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-purple-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AWSSBG BITS. All rights reserved.</p>
          <p>Built by builders, for builders.</p>
        </div>
      </div>
    </footer>
  );
}
