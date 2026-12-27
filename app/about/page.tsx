import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import { BRAND, GlyphTile, Mosaic, type GlyphName } from "../components/PixelArt";
import { DOMAINS } from "../components/domains";
import { TEAM_MEMBERS } from "../components/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about AWSSBG BITS — our agenda, what we do, the nine domains and team members that run our community, and the associations that support our builders.",
};

const AGENDA: {
  number: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    number: "01",
    title: "Learn in public",
    description:
      "Break down cloud concepts together through hands-on labs, study jams, and honest show-and-tell sessions.",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    number: "02",
    title: "Build useful things",
    description:
      "Turn ideas into small, working projects that solve real problems for students and campus communities.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    number: "03",
    title: "Grow the next builder",
    description:
      "Make it easy for beginners to start, and give experienced members a place to mentor, lead, and give back.",
    color: BRAND.lime,
    glyph: "arrow",
  },
];

const WHAT_WE_DO: {
  code: string;
  tag: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    code: "CF",
    tag: "Cloud Foundations",
    title: "Start with the basics",
    description:
      "Hands-on AWS labs, architecture basics, and deployment workflows for first-time cloud builders.",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    code: "AI",
    tag: "Applied AI",
    title: "Experiment with AI",
    description:
      "Explore practical machine-learning and AI tools through small experiments and team prototypes.",
    color: BRAND.blue,
    glyph: "spark",
  },
  {
    code: "BW",
    tag: "Builder Weekends",
    title: "Ship in a sprint",
    description:
      "Focused sprints where members take an idea from rough sketch to a shipped, working demo.",
    color: BRAND.lime,
    glyph: "bolt",
  },
  {
    code: "CS",
    tag: "Community Sessions",
    title: "Share and solve",
    description:
      "Lightning talks, peer demos, and open problem-solving sessions that keep the builder loop moving.",
    color: BRAND.violet,
    glyph: "dots",
  },
];

const ASSOCIATIONS: {
  initials: string;
  type: string;
  name: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    initials: "AWS",
    type: "Ecosystem",
    name: "AWS Builder Community",
    description:
      "Connected to AWS learning resources, student programs, and a global community of builders.",
    color: BRAND.blue,
    glyph: "frame",
  },
  {
    initials: "BITS",
    type: "Campus",
    name: "BIT Sindri",
    description:
      "Rooted in a campus culture that encourages experimentation, engineering, and student-led tech communities.",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    initials: "ALM",
    type: "Network",
    name: "Alumni & Mentors",
    description:
      "Guidance from seniors, alumni, and industry practitioners who have shipped real-world systems.",
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    initials: "CLB",
    type: "Collaboration",
    name: "Campus Clubs",
    description:
      "Joint workshops, demo days, and hackathon teams alongside other technical clubs on campus.",
    color: BRAND.lime,
    glyph: "dots",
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

function SectionIntro({
  number,
  label,
  title,
  description,
  glyph,
  color,
}: {
  number: string;
  label: string;
  title: string;
  description: string;
  glyph: GlyphName;
  color: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-kicker">
        {number} / {label}
      </p>
      <div className="mt-5 flex items-start gap-4">
        <GlyphTile color={color} glyph={glyph} />
        <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl">
          {title}
        </h2>
      </div>
      <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <Navigation />

      <main className="relative overflow-hidden">
        {/* Hero */}
        <section className="border-b border-line bg-blueprint">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-32">
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-xs text-muted"
            >
              <Link
                href="/"
                className="underline decoration-muted/50 underline-offset-4 transition-colors hover:text-ink"
              >
                AWSSBG BITS
              </Link>
              <span className="mx-2 text-muted/60" aria-hidden="true">
                /
              </span>
              <span className="text-ink">About</span>
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <span className="label-tag">About AWSSBG</span>
                <h1 className="mt-5 font-mono text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  About
                  <br />
                  <span className="text-[#0578ff]">AWSSBG</span> BITS
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                  AWSSBG BITS is a student-led AWS builder community at BIT
                  Sindri. We bring curious students together to learn cloud
                  skills, explore applied AI, and turn classroom ideas into
                  working projects.
                </p>
                <div className="mt-8 flex flex-wrap gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {[
                    { label: "Learn together", color: BRAND.orange },
                    { label: "Build in the open", color: BRAND.blue },
                    { label: "Share what works", color: BRAND.lime },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2"
                    >
                      <span
                        className="h-2.5 w-2.5"
                        style={{ backgroundColor: chip.color }}
                        aria-hidden="true"
                      />
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="justify-self-start lg:justify-self-end">
                <Mosaic variant="hero" className="w-44 sm:w-56 lg:w-64" />
              </div>
            </div>
          </div>
        </section>

        {/* 01 — Our Agenda */}
        <section
          id="our-agenda"
          className="scroll-mt-16 border-b border-line bg-paper"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionIntro
              number="01"
              label="Our Agenda"
              title="Why we exist"
              description="We want every member to leave with more than notes — a sharper cloud instinct, a few shipped projects, and people to build with."
              glyph="target"
              color={BRAND.orange}
            />
            <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
              {AGENDA.map((item) => (
                <article
                  key={item.title}
                  className="group bg-paper p-6 transition-colors hover:bg-white sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <GlyphTile
                      color={item.color}
                      glyph={item.glyph}
                      className="transition-transform duration-200 group-hover:-rotate-3"
                    />
                    <span className="font-mono text-3xl font-semibold leading-none tracking-[-0.05em] text-muted/70">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-8 font-mono text-xl font-semibold tracking-[-0.035em]">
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

        {/* 02 — What We Do */}
        <section
          id="what-we-do"
          className="scroll-mt-16 border-b border-line bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionIntro
              number="02"
              label="What We Do"
              title="Built around doing"
              description="Our calendar mixes structured learning with open build time, so members can pick up new skills and put them to work right away."
              glyph="bolt"
              color={BRAND.blue}
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHAT_WE_DO.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col border border-line bg-paper p-6 transition-colors hover:border-squid hover:bg-white"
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
                  <h3 className="mt-6 font-mono text-lg font-semibold leading-snug tracking-[-0.03em]">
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

        {/* 03 — Associations */}
        <section
          id="associations"
          className="scroll-mt-16 border-b border-line bg-paper"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionIntro
              number="03"
              label="Our Associations"
              title="Connected to the ecosystem"
              description="We learn in the open and work alongside the communities, mentors, and campus groups that help ideas turn into real experience."
              glyph="dots"
              color={BRAND.lime}
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ASSOCIATIONS.map((association) => (
                <article
                  key={association.name}
                  className="group flex gap-5 border border-line bg-white p-6 transition-colors hover:border-squid sm:p-7"
                >
                  <GlyphTile
                    color={association.color}
                    glyph={association.glyph}
                    className="transition-transform duration-200 group-hover:-rotate-3"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {association.type}
                      </p>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted/70">
                        {association.initials}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-mono text-lg font-semibold tracking-[-0.03em]">
                      {association.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted">
                      {association.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Domains */}
        <section
          id="domains"
          className="scroll-mt-16 border-b border-line bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionIntro
                number="04"
                label="Domains"
                title="Nine domains, one crew"
                description="The community is run by nine domain leads. Each one owns a part of the builder experience — explore them all and find where you want to help."
                glyph="spark"
                color={BRAND.pink}
              />
              <Mosaic
                variant="compact"
                className="hidden w-28 shrink-0 sm:block lg:w-32"
              />
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINS.map((domain) => (
                <Link
                  key={domain.role}
                  href="/#domain"
                  className="group flex items-center justify-between gap-4 border border-line bg-paper px-4 py-4 transition-colors hover:border-squid hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[11px] font-bold text-squid"
                      style={{ backgroundColor: domain.color }}
                      aria-hidden="true"
                    >
                      {domain.number}
                    </span>
                    <span className="truncate font-mono text-sm font-semibold tracking-[-0.02em]">
                      {domain.role}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-colors group-hover:text-ink" />
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/#domain" className="link-arrow">
                Meet the domains
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </section>

        {/* 05 — Team */}
        <section
          id="team"
          className="scroll-mt-16 border-b border-line bg-paper"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionIntro
                number="05"
                label="Team"
                title="Meet the crew"
                description="The nine domain leads who keep AWSSBG BITS running — from planning events and running labs to designing the visuals and telling our story."
                glyph="dots"
                color={BRAND.pink}
              />
              <Mosaic
                variant="compact"
                className="hidden w-28 shrink-0 sm:block lg:w-32"
              />
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM_MEMBERS.map((member, index) => (
                <article
                  key={member.role}
                  className="flex items-start gap-3 border border-line bg-white px-4 py-4"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[11px] font-bold text-squid"
                    style={{ backgroundColor: member.color }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-sm font-semibold tracking-[-0.02em]">
                      {member.name}
                    </span>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {member.role}
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-muted">
                      {member.responsibility}
                    </span>
                  </span>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/#team" className="link-arrow">
                Meet the team
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </section>

        {/* Join strip */}
        <section className="bg-squid text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sun">
                Join the community
              </p>
              <h2 className="mt-2 font-mono text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                Ready to build something real?
              </h2>
            </div>
            <a
              href="https://www.meetup.com/aws-sbg-at-birsa-institute-of-technology-sindri/"
              target="_blank"
              rel="noreferrer"
              className="btn-light shrink-0"
            >
              Join our Meetup group
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
