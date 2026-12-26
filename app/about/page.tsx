import type { Metadata } from "next";
import LogoMark from "../components/LogoMark";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";

export const metadata: Metadata = {
  title: "About — AWSSBG BITS",
  description:
    "Learn about AWSSBG BITS — our agenda, what we do, and the associations that support our builder community.",
};

const AGENDA = [
  {
    title: "Learn in public",
    description:
      "Break down cloud concepts together through hands-on labs, study jams, and honest show-and-tell sessions.",
  },
  {
    title: "Build useful things",
    description:
      "Turn ideas into small, working projects that solve real problems for students and campus communities.",
  },
  {
    title: "Grow the next builder",
    description:
      "Make it easy for beginners to start, and give experienced members a place to mentor, lead, and give back.",
  },
] as const;

const WHAT_WE_DO = [
  {
    tag: "CF",
    title: "Cloud Foundations",
    description:
      "Hands-on AWS labs, architecture basics, and deployment workflows for first-time cloud builders.",
  },
  {
    tag: "AI",
    title: "Applied AI",
    description:
      "Explore practical machine-learning and AI tools through small experiments and team prototypes.",
  },
  {
    tag: "BW",
    title: "Builder Weekends",
    description:
      "Focused sprints where members take an idea from rough sketch to a shipped, working demo.",
  },
  {
    tag: "CS",
    title: "Community Sessions",
    description:
      "Lightning talks, peer demos, and open problem-solving sessions that keep the builder loop moving.",
  },
] as const;

const ASSOCIATIONS = [
  {
    initials: "AWS",
    type: "Ecosystem",
    name: "AWS Builder Community",
    description:
      "Connected to AWS learning resources, student programs, and a global community of builders.",
  },
  {
    initials: "BITS",
    type: "Campus",
    name: "BITS Pilani",
    description:
      "Rooted in a campus culture that encourages experimentation, engineering, and student-led tech communities.",
  },
  {
    initials: "ALM",
    type: "Network",
    name: "Alumni & Mentors",
    description:
      "Guidance from seniors, alumni, and industry practitioners who have shipped real-world systems.",
  },
  {
    initials: "CLB",
    type: "Collaboration",
    name: "Campus Clubs",
    description:
      "Joint workshops, demo days, and hackathon teams alongside other technical clubs on campus.",
  },
] as const;

function SectionIntro({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-purple-300/80">
        <span>{number}</span>
        <span className="h-px w-8 bg-purple-400/50" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 text-2xl font-black uppercase tracking-[-0.02em] text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black font-sans text-white [background-image:linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] [background-size:60px_60px]">
      <Navigation />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[140px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
          <section>
            <p className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
              <LogoMark className="h-3.5 w-3.5 text-purple-400" />
              About AWSSBG
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl">
              About <span className="text-purple-400">AWSSBG</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
              AWSSBG BITS is a student-led AWS builder community at BITS Pilani.
              We bring curious students together to learn cloud skills, explore
              applied AI, and turn classroom ideas into working projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.16em] text-white/50">
              <span className="rounded-full border border-white/10 px-3 py-1.5">
                Learn together
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5">
                Build in the open
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5">
                Share what works
              </span>
            </div>
          </section>

          <section id="our-agenda" className="mt-24 scroll-mt-28">
            <SectionIntro
              number="01"
              label="Our Agenda"
              title="Why we exist"
              description="We want every member to leave with more than notes — a sharper cloud instinct, a few shipped projects, and people to build with."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {AGENDA.map((item, index) => (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-purple-400/40 hover:bg-purple-500/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-purple-300/80">
                      0{index + 1}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.9)]" />
                  </div>
                  <h3 className="mt-8 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section id="what-we-do" className="mt-24 scroll-mt-28">
            <SectionIntro
              number="02"
              label="What We Do"
              title="Built around doing"
              description="Our calendar mixes structured learning with open build time, so members can pick up new skills and put them to work right away."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHAT_WE_DO.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-purple-400/40 hover:bg-purple-500/[0.04]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/10 text-sm font-bold text-purple-300">
                    {item.tag}
                  </div>
                  <h3 className="mt-6 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section id="associations" className="mt-24 scroll-mt-28">
            <SectionIntro
              number="03"
              label="Our Associations"
              title="Connected to the ecosystem"
              description="We learn in the open and work alongside the communities, mentors, and campus groups that help ideas turn into real experience."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ASSOCIATIONS.map((association) => (
                <article
                  key={association.name}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-purple-400/40 hover:bg-purple-500/[0.04]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-[11px] font-bold uppercase tracking-wider text-purple-300">
                    {association.initials}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300/70">
                      {association.type}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-white">
                      {association.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {association.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
