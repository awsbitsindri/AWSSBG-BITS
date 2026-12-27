import Link from "next/link";
import { MEETUP_URL } from "./events";
import LogoMark from "./LogoMark";

const EXPLORE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/#events" },
  { label: "Domains", href: "/#domain" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const COMMUNITY_LINKS = [
  { label: "Join Community", href: "/#join-community" },
  { label: "Meetup Group", href: MEETUP_URL, external: true },
  { label: "AWS Builder Center", href: "https://builder.aws.com/", external: true },
] as const;

const SWATCHES = ["#ff6200", "#6ee750", "#0578ff", "#b052ff", "#ff4d8b"];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <LogoMark className="h-9 w-9 transition-transform duration-200 group-hover:-rotate-3" />
              <span className="font-mono text-base font-bold tracking-[-0.05em] text-ink sm:text-lg">
                AWSSBG<span className="text-[#0578ff]">/</span>BITS
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              A student-led AWS builder community at BIT Sindri — learning cloud
              skills together, building real projects, and sharing what we learn.
            </p>
            <div className="mt-5 flex gap-1" aria-hidden="true">
              {SWATCHES.map((color) => (
                <span
                  key={color}
                  className="h-2.5 w-7"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-kicker">Explore</h2>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-ink hover:underline hover:decoration-2 hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-kicker">Get Involved</h2>
            <ul className="mt-4 space-y-3">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.label}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink hover:underline hover:decoration-2 hover:underline-offset-4"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink hover:underline hover:decoration-2 hover:underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AWSSBG BITS. All rights reserved.</p>
          <p>Built by builders, for builders.</p>
        </div>
      </div>
    </footer>
  );
}
