import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import PageHero, { SectionHeader } from "../components/PageHero";
import {
  BRAND,
  GlyphTile,
  headingColor,
  Mosaic,
  type GlyphName,
} from "../components/PixelArt";
import { DOMAINS } from "../components/domains";

export const metadata: Metadata = {
  title: "Domains",
  description:
    "Explore the nine domains that run AWSSBG BITS — from events and technology to design, content, and outreach.",
};

const WHAT_WE_DO: {
  tag: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    tag: "Lead",
    title: "Own a part of the community",
    description:
      "Each domain lead sets the direction for their area, makes decisions, and keeps the community moving forward.",
    color: BRAND.sun,
    glyph: "target",
  },
  {
    tag: "Collaborate",
    title: "Work across all nine domains",
    description:
      "Events, tech, outreach, content, design, and video teams work together to turn ideas into workshops, projects, and stories.",
    color: BRAND.blue,
    glyph: "dots",
  },
  {
    tag: "Build",
    title: "Learn by shipping",
    description:
      "Members can explore any domain, shadow a lead, or pitch in on a project — gaining practical and leadership experience along the way.",
    color: BRAND.lime,
    glyph: "bolt",
  },
];

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export default function DomainsPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="Domains"
          title={
            <>
              Nine domains.
              <br />
              One builder community.
            </>
          }
          description="Every lead owns a piece of the community. Nine domains turn ideas into workshops, projects, stories, and a crew that ships together. Explore them all and find where you want to help."
          color={BRAND.blue}
          glyph="target"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/join" className="btn-dark">
              Join a domain
              <ArrowUpRight />
            </Link>
            <Link href="/team" className="btn-outline">
              Meet the team
              <ArrowUpRight />
            </Link>
          </div>
        </PageHero>

        <section id="what-we-do" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionHeader
              number="01"
              label="What We Do"
              title="How the domains work"
              description="The community is run by nine domain leads. Each one owns a part of the builder experience — explore how they fit together."
              color={BRAND.blue}
              glyph="bolt"
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {WHAT_WE_DO.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col border border-line bg-surface p-6 transition-colors hover:border-ink hover:bg-surface-2"
                >
                  <span className="label-tag self-start">{item.tag}</span>
                  <GlyphTile
                    color={item.color}
                    glyph={item.glyph}
                    className="mt-8 transition-transform duration-200 group-hover:-rotate-3"
                  />
                  <h3
                    style={{ color: headingColor(item.title) }}
                    className="mt-6 font-mono text-lg font-semibold leading-snug tracking-[-0.03em]"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="agenda" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeader
                number="02"
                label="Our Agenda"
                title="Nine domains, one crew"
                description="From vision and direction to events, technology, outreach, content, design, and video — here are the nine domains that keep AWSSBG BITS running."
                color={BRAND.orange}
                glyph="spark"
              />
              <Mosaic
                variant="compact"
                className="hidden w-28 shrink-0 sm:block lg:w-32"
              />
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
              {DOMAINS.map((domain) => {
                const featured = Boolean(domain.featured);

                return (
                  <article
                    key={domain.role}
                    className={`group relative flex flex-col border p-6 transition duration-200 hover:-translate-y-1 ${
                      featured
                        ? "border-white/25 bg-squid text-white"
                        : "border-line bg-surface text-ink hover:border-ink"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <GlyphTile
                        color={domain.color}
                        glyph={domain.glyph}
                        glyphColor={domain.glyphColor}
                        className="transition-transform duration-200 group-hover:-rotate-3"
                      />
                      <div className="text-right font-mono">
                        <span
                          className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
                            featured ? "text-white/50" : "text-muted"
                          }`}
                        >
                          Domain
                        </span>
                        <span className="text-3xl font-semibold leading-none tracking-[-0.05em]">
                          {domain.number}
                        </span>
                      </div>
                    </div>

                    <p
                      className={`mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        featured ? "text-sun" : "text-muted"
                      }`}
                    >
                      {domain.tag}
                    </p>
                    <h3
                      style={{ color: headingColor(domain.role) }}
                      className="mt-2 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] sm:text-2xl"
                    >
                      {domain.role}
                    </h3>
                    <p
                      className={`mt-3 flex-1 text-sm leading-6 ${
                        featured ? "text-white/70" : "text-muted"
                      }`}
                    >
                      {domain.description}
                    </p>

                    <div
                      className={`mt-6 flex items-center justify-between gap-3 border-t pt-4 font-mono text-[11px] uppercase tracking-[0.14em] ${
                        featured
                          ? "border-white/15 text-white/65"
                          : "border-line text-muted"
                      }`}
                    >
                      <span>Domain lead</span>
                      <span className="inline-flex items-center gap-2">
                        {domain.number} / 09
                        <span
                          className="h-2.5 w-2.5"
                          style={{ backgroundColor: domain.color }}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 text-sm text-muted">
              Want to lead or help in a domain?{" "}
              <Link href="/join" className="link-arrow">
                Start here
                <ArrowUpRight />
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
