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

export const metadata: Metadata = {
  title: "Join Community",
  description:
    "Join the AWSSBG BITS builder community as a student, sponsor, or speaker.",
};

const CONTACT_EMAIL = "hello@awssbg.in";

const TRACKS: {
  id: string;
  number: string;
  tag: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  cta: string;
  subject: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    id: "students",
    number: "01",
    tag: "ST",
    label: "For Students",
    title: "Learn, build, and ship with peers",
    description:
      "Whether you are opening the AWS console for the first time or already shipping side projects, there is a spot for you in the builder loop.",
    points: [
      "Hands-on cloud labs, workshops, and study jams",
      "Team up for builder weekends and hackathons",
      "Mentorship from seniors, alumni, and practitioners",
      "Show-and-tell sessions to share what you shipped",
    ],
    cta: "Join as a student",
    subject: "Joining AWSSBG BITS as a student",
    color: BRAND.violet,
    glyph: "bolt",
  },
  {
    id: "sponsors",
    number: "02",
    tag: "SP",
    label: "For Sponsors",
    title: "Back the next wave of builders",
    description:
      "Partner with a student-led community that turns curiosity into working cloud and AI projects. Help us keep learning open and accessible on campus.",
    points: [
      "Support workshops, builder weekends, and demo days",
      "Mentor students on real-world cloud and AI problems",
      "Share tools, credits, or swag with active builders",
      "Meet emerging talent from BIT Sindri",
    ],
    cta: "Become a sponsor",
    subject: "Sponsoring AWSSBG BITS",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    id: "speakers",
    number: "03",
    tag: "TK",
    label: "For Speakers",
    title: "Share what you have learned",
    description:
      "Have a cloud story, a build breakdown, or a hard-won lesson? Bring it to the community in a lightning talk, deep-dive session, or workshop.",
    points: [
      "Lightning talks and full-length technical sessions",
      "Hands-on workshops for beginner or advanced builders",
      "Fireside chats and career conversations",
      "Flexible in-person or remote formats",
    ],
    cta: "Propose a talk",
    subject: "Speaking at AWSSBG BITS",
    color: BRAND.blue,
    glyph: "play",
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

export default function JoinPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="Join Community"
          title={
            <>
              Build with
              <br />
              us.
            </>
          }
          description="There is more than one way into the AWSSBG BITS community. Pick the path that fits you — as a student builder, a sponsor powering the work, or a speaker sharing what you know."
          color={BRAND.violet}
          glyph="arrow"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            {TRACKS.map((track, index) => (
              <a
                key={track.id}
                href={`#${track.id}`}
                className={index === 0 ? "btn-dark" : "btn-outline"}
              >
                {track.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </PageHero>

        <section id="ways-to-join" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionHeader
              number="01"
              label="Ways To Join"
              title="Find your place in the crew"
              description="Every path into AWSSBG BITS starts with a simple hello. Explore the three tracks below and reach out about the one that fits you."
              color={BRAND.violet}
              glyph="arrow"
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
              {TRACKS.map((track) => (
                <section
                  key={track.id}
                  id={track.id}
                  className="group flex scroll-mt-24 flex-col border border-line bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-ink"
                >
                  <div className="flex items-start justify-between gap-4">
                    <GlyphTile
                      color={track.color}
                      glyph={track.glyph}
                      className="transition-transform duration-200 group-hover:-rotate-3"
                    />
                    <div className="text-right font-mono">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Track
                      </span>
                      <span className="text-3xl font-semibold leading-none tracking-[-0.05em]">
                        {track.number}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="label-tag">{track.tag}</span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {track.label}
                    </span>
                  </div>
                  <h3
                    style={{ color: headingColor(track.title) }}
                    className="mt-4 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] sm:text-2xl"
                  >
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {track.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-line pt-5">
                    {track.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 font-mono text-xs leading-6 text-ink/85"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: track.color }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    <span>{track.number} / 03</span>
                    <Link
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(track.subject)}`}
                      className="link-arrow"
                    >
                      {track.cta}
                      <ArrowUpRight />
                    </Link>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section id="say-hello" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
            <div className="bg-squid text-white">
              <div className="flex flex-col items-start justify-between gap-6 px-6 py-10 sm:px-8 md:flex-row md:items-center">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sun">
                    02 / Say hello
                  </p>
                  <h2
                    style={{ color: headingColor("not-sure-where-you-fit") }}
                    className="mt-2 font-mono text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
                  >
                    Not sure where you fit?
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                    Reach out anyway. If you are curious about cloud and want to
                    build with people who care, we will help you find your
                    place.
                  </p>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="btn-light shrink-0"
                >
                  Say hello
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
