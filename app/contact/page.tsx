import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import PageHero, { SectionHeader } from "../components/PageHero";
import {
  BRAND,
  GlyphTile,
  headingColor,
  type GlyphName,
} from "../components/PixelArt";
import { CONTACT_CHANNELS } from "../components/contact";
import { MEETUP_URL } from "../components/events";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AWSSBG BITS about events, collaborations, or joining the community.",
};

const WHAT_WE_DO: {
  tag: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    tag: "Events",
    title: "Questions about events?",
    description:
      "Ask about upcoming workshops, technical sessions, quizzes, or campus challenges. We reply fast and are happy to help you find the right session.",
    color: BRAND.orange,
    glyph: "check",
  },
  {
    tag: "Collaborate",
    title: "Partnerships and collaborations",
    description:
      "Reach out about joint workshops, demo days, mentoring, sponsorships, or community partnerships that help students learn and build.",
    color: BRAND.blue,
    glyph: "frame",
  },
  {
    tag: "Join",
    title: "Joining the crew",
    description:
      "Whether you are a beginner exploring cloud technologies or an experienced developer, we will help you find a domain or project to get involved in.",
    color: BRAND.lime,
    glyph: "arrow",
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

export default function ContactPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="Contact Us"
          title={
            <>
              Say hello.
              <br />
              We reply fast.
            </>
          }
          description="Questions about events, collaborations, or joining the crew? Our official channels will be listed here shortly. In the meantime, you can reach us on Meetup."
          color={BRAND.aqua}
          glyph="arrow"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={MEETUP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              View Meetup group
              <ArrowUpRight />
            </a>
            <Link href="/join" className="btn-dark">
              Join Community
              <ArrowUpRight />
            </Link>
          </div>
        </PageHero>

        <section id="what-we-do" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionHeader
              number="01"
              label="What We Do"
              title="How we can help"
              description="Reach out about any part of the community — from attending your first event to collaborating on real-world cloud projects."
              color={BRAND.aqua}
              glyph="arrow"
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
            <SectionHeader
              number="02"
              label="Our Agenda"
              title="Official channels"
              description="Our official channels will be listed here shortly. Until then, the fastest way to connect with the community is on Meetup."
              color={BRAND.orange}
              glyph="spark"
            />

            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
              {CONTACT_CHANNELS.map((channel) => {
                const content = (
                  <>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <GlyphTile
                          color={channel.color}
                          glyph={channel.glyph}
                          size="sm"
                          className="transition-transform duration-200 group-hover:-rotate-3"
                        />
                        <h3
                          style={{ color: headingColor(channel.label) }}
                          className="font-mono text-xl font-semibold tracking-[-0.035em]"
                        >
                          {channel.label}
                        </h3>
                      </div>
                      <span
                        className="h-2.5 w-10 shrink-0"
                        style={{ backgroundColor: channel.color }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-6 text-muted">
                      {channel.description}
                    </p>
                    <div className="mt-6 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className="block break-words text-muted">
                        {channel.value ?? "Details coming soon"}
                      </span>
                    </div>
                  </>
                );

                if (!channel.href) {
                  return (
                    <article
                      key={channel.label}
                      className="flex flex-col bg-surface p-6 sm:p-8"
                    >
                      {content}
                    </article>
                  );
                }

                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={
                      channel.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      channel.href.startsWith("mailto:")
                        ? undefined
                        : "noreferrer"
                    }
                    aria-label={`${channel.label}: ${channel.value ?? channel.label} (opens ${
                      channel.href.startsWith("mailto:")
                        ? "email client"
                        : "in a new tab"
                    })`}
                    className="group flex flex-col bg-surface p-6 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b052ff] sm:p-8"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <p className="mt-6 text-sm text-muted">
              In the meantime, you can reach us on{" "}
              <a
                href={MEETUP_URL}
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                Meetup
                <ArrowUpRight />
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
