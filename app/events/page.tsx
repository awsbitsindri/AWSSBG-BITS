import type { Metadata } from "next";
import Image from "next/image";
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
import { EVENTS, MEETUP_URL, TOTAL_ATTENDEES } from "../components/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, technical sessions, quizzes, and campus challenges hosted by AWSSBG BITS.",
};

const WHAT_WE_DO: {
  tag: string;
  code: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    tag: "Workshops",
    code: "WS",
    title: "Hands-on learning",
    description:
      "Guided AWS labs and introductory sessions where members open the console, build something small, and learn by doing.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    tag: "Quizzes",
    code: "QZ",
    title: "Test your cloud instincts",
    description:
      "Friendly competitions that turn cloud concepts, AWS services, and architecture basics into a fast-paced team game.",
    color: BRAND.violet,
    glyph: "spark",
  },
  {
    tag: "Campus Challenges",
    code: "CC",
    title: "Solve together in person",
    description:
      "On-campus trails and build challenges that bring builders together to collaborate, problem-solve, and ship.",
    color: BRAND.orange,
    glyph: "target",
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

export default function EventsPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="Events"
          title={
            <>
              Four events.
              <br />
              Real momentum.
            </>
          }
          description="From our first AWS Introductory Session to the AWS Treasure Trail, these are the events we have hosted so far — all listed on Meetup. We learn, build, and grow through hands-on workshops, technical sessions, projects, hackathons, and peer-to-peer learning."
          color={BRAND.lime}
          glyph="check"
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
              Join the community
              <ArrowUpRight />
            </Link>
          </div>
        </PageHero>

        <section id="what-we-do" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionHeader
              number="01"
              label="What We Do"
              title="Learning that gets you building"
              description="Our events mix structured learning with open build time, so members can pick up new skills and put them to work right away."
              color={BRAND.blue}
              glyph="bolt"
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {WHAT_WE_DO.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col border border-line bg-surface p-6 transition-colors hover:border-ink hover:bg-surface-2"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="label-tag">{item.tag}</span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {item.code}
                    </span>
                  </div>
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
              title="Events hosted so far"
              description="Every session is an opportunity to meet fellow builders, explore AWS services, and turn curiosity into practical experience."
              color={BRAND.orange}
              glyph="target"
            />

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-line py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              <span>
                <strong className="font-semibold text-ink">
                  {String(EVENTS.length).padStart(2, "0")}
                </strong>{" "}
                events hosted
              </span>
              <span>
                <strong className="font-semibold text-ink">
                  {TOTAL_ATTENDEES}
                </strong>{" "}
                attendees
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-[#ca9aff]" aria-hidden="true" />
                Dhanbad, IN
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {EVENTS.map((event) => (
                <article
                  key={event.title}
                  className="group flex flex-col border border-line bg-surface transition-colors hover:border-ink hover:bg-surface-2"
                >
                  <div className="relative aspect-video overflow-hidden border-b border-line bg-line">
                    <Image
                      src={event.image}
                      alt={`${event.title} event poster`}
                      fill
                      sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="label-tag absolute left-3 top-3">
                      {event.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start gap-3">
                      <GlyphTile
                        color={event.color}
                        glyph={event.glyph}
                        size="sm"
                        className="transition-transform duration-200 group-hover:-rotate-3"
                      />
                      <div className="min-w-0">
                        <time
                          dateTime={event.dateTime}
                          className="block font-mono text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-ink"
                        >
                          {event.date}
                        </time>
                        <p className="font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-muted">
                          {event.time} · {event.mode}
                        </p>
                      </div>
                    </div>

                    <h3
                      style={{ color: headingColor(event.title) }}
                      className="mt-4 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-[#b052ff]"
                    >
                      {event.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-2 text-sm leading-6 text-muted">
                      <span
                        className="h-2 w-2 shrink-0"
                        style={{ backgroundColor: event.color }}
                        aria-hidden="true"
                      />
                      {event.location}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          {event.attendees} attendees
                        </span>
                        <a
                          href={event.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${event.title} on Meetup (opens in a new tab)`}
                          className="link-arrow"
                        >
                          Meetup
                          <ArrowUpRight />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-squid text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sun">
                Join the community
              </p>
              <h2
                style={{ color: headingColor("ready-to-build") }}
                className="mt-2 font-mono text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
              >
                Ready to build something real?
              </h2>
            </div>
            <Link href="/join" className="btn-light shrink-0">
              Join Community
              <ArrowUpRight />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
