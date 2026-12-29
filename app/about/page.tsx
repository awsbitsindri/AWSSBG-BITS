import type { Metadata } from "next";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import PageHero from "../components/PageHero";
import {
  BRAND,
  GlyphTile,
  headingColor,
  type GlyphName,
} from "../components/PixelArt";
import PhraseCarousel from "../components/PhraseCarousel";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about AWSSBG BITS — our agenda, what we do, and the associations that support our builders.",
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
  {
    code: "EV",
    tag: "Plan",
    title: "Events and learning tracks",
    description:
      "The team plans workshops, technical sessions, hackathons, and cohorts from the first idea to the final check-in.",
    color: BRAND.orange,
    glyph: "check",
  },
  {
    code: "LB",
    tag: "Build",
    title: "Labs, projects, and demos",
    description:
      "Technical leads design hands-on AWS labs, review project architecture, and keep our builder stack practical and current.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    code: "ST",
    tag: "Share",
    title: "Stories, design, and community",
    description:
      "From campaigns and playbooks to visuals and aftermovies, the crew makes sure what we learn reaches the whole community.",
    color: BRAND.pink,
    glyph: "spark",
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
  number?: string;
  label?: string;
  title: string;
  description: string;
  glyph: GlyphName;
  color: string;
}) {
  const hasKicker = Boolean(number && label);

  return (
    <div className="max-w-3xl">
      {hasKicker && (
        <p className="section-kicker">
          {number} / {label}
        </p>
      )}
      <div
        className={`${hasKicker ? "mt-5 " : ""}flex items-center gap-4`}
      >
        <GlyphTile color={color} glyph={glyph} />
        <h2
          style={{ color: headingColor(`${number ?? ""}-${label ?? ""}-${title}`) }}
          className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl"
        >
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
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        {/* Hero */}
        <PageHero
          label="About"
          title={
            <>
              About
              <br />
              <span className="text-[#b052ff]">AWSSBG</span> BITS
            </>
          }
          description="A student-led cloud, AI, and builder community at BIT Sindri, Dhanbad. We learn in public, ship real projects, and help each other grow."
          color={BRAND.violet}
          glyph="target"
        >
          <div className="mt-8 grid max-w-2xl gap-px border border-line bg-line sm:grid-cols-2">
            {[
              { label: "Campus", value: "BIT Sindri, Dhanbad" },
              { label: "Focus", value: "Cloud, AWS, AI, DevOps" },
              { label: "Built by", value: "Students, for students" },
              { label: "Rhythm", value: "Learn, build, share" },
            ].map((fact) => (
              <div key={fact.label} className="bg-surface px-4 py-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {fact.label}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold tracking-[-0.02em]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-xl border-t border-line pt-4 text-sm leading-6 text-muted/80">
            By registering for events, you certify that you have read and agree
            to the AWS Event Terms and Conditions.
          </p>
        </PageHero>

        {/* Our Agenda + What We Do */}
        <section
          id="our-agenda"
          className="scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-8">
              <div>
                <SectionIntro
                  title="Why we exist"
                  description="We want every member to leave with more than notes — a sharper cloud instinct, a few shipped projects, and people to build with."
                  glyph="target"
                  color={BRAND.orange}
                />
                <div className="mt-6">
                  <PhraseCarousel
                    items={AGENDA}
                    intervalMs={4200}
                    ariaLabel="Why we exist"
                  />
                </div>
              </div>

              <div id="what-we-do" className="scroll-mt-16">
                <SectionIntro
                  title="Built around doing"
                  description="Our calendar mixes structured learning with open build time, so members can pick up new skills and put them to work right away."
                  glyph="bolt"
                  color={BRAND.blue}
                />
                <div className="mt-6">
                  <PhraseCarousel
                    items={WHAT_WE_DO}
                    intervalMs={5200}
                    ariaLabel="Built around doing"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — Associations */}
        <section
          id="associations"
          className="scroll-mt-16"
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
                  className="group flex gap-5 border border-line bg-surface p-6 transition-colors hover:border-ink sm:p-7"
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
                    <h3
                      style={{ color: headingColor(association.name) }}
                      className="mt-1.5 font-mono text-lg font-semibold tracking-[-0.03em]"
                    >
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

        {/* Join strip */}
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
