import Link from "next/link";
import { BRAND, GlyphTile, Mosaic, type GlyphName } from "./PixelArt";
import { CONTACT_CHANNELS } from "./contact";
import DomainList from "./DomainList";
import EventsShowcase from "./EventsShowcase";
import { EVENTS, MEETUP_URL, TOTAL_ATTENDEES } from "./events";
import MorphMosaic from "./MorphMosaic";
import TeamSphere from "./TeamSphere";

const LOOP_STEPS: {
  number: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    number: "01",
    title: "Learn together",
    description:
      "Hands-on labs, study jams, and honest show-and-tell sessions that make cloud concepts click.",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    number: "02",
    title: "Build useful things",
    description:
      "Small, working projects that solve real problems for students and campus communities.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    number: "03",
    title: "Share what works",
    description:
      "Demos, recaps, and playbooks so the next builder can start further ahead than we did.",
    color: BRAND.lime,
    glyph: "arrow",
  },
];

const FAQS = [
  {
    question: "Who can join AWSSBG BITS?",
    answer:
      "Any BIT Sindri student who is curious about cloud, AI, or building things. You do not need to be a computer science major or have prior AWS experience.",
  },
  {
    question: "Do I need coding or AWS experience to start?",
    answer:
      "No. Cloud Foundations and our guided labs start from zero. Bring curiosity and a laptop; we will help you with the rest.",
  },
  {
    question: "How do the nine domains work?",
    answer:
      "Each domain lead owns a part of the community — from events and tech to design and video. Members can explore any domain, shadow a lead, or pitch in on a project.",
  },
  {
    question: "How much time does it take?",
    answer:
      "Sessions are designed around the semester. Drop into what fits your schedule, or go deeper with a build sprint or cohort when you want to ship something.",
  },
  {
    question: "How do I get involved?",
    answer:
      "Create a free AWS Builder Center account, then come to a session and say hi. Our events and domain leads will help you find the right starting point.",
  },
] as const;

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

const HOSTED_EVENT_COUNT = EVENTS.filter((event) => event.attendees > 0).length;
const FLAGSHIP_EVENT_COUNT = EVENTS.length - HOSTED_EVENT_COUNT;

export default function HomeSections() {
  return (
    <div className="relative text-ink">
      {/* 01 — Who we are */}
      <section id="about" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.orange} glyph="spark" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Build on AWS.
                  <br />
                  Build at BITS.
                </h2>
              </div>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">
                AWSSBG BITS is a student-led AWS builder community at BIT
                Sindri. We bring curious students together to learn cloud
                skills, explore applied AI, and turn classroom ideas into
                working projects.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                No gatekeeping, no passive lectures — just a crew that learns in
                public and ships together.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn-dark">
                  More about us
                  <ArrowUpRight />
                </Link>
                <a href="#domain" className="btn-outline">
                  Explore the domains
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
                <span className="label-tag">The builder loop</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Repeat × always
                </span>
              </div>
              <ol className="px-5 py-2 sm:px-6">
                {LOOP_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-4 border-b border-line py-5 last:border-b-0"
                  >
                    <GlyphTile
                      color={step.color}
                      glyph={step.glyph}
                      size="sm"
                    />
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Step {step.number}
                      </p>
                      <h3 className="mt-1 font-mono text-lg font-semibold tracking-[-0.03em]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-2 px-5 py-5 sm:px-6">
                <div className="flex flex-wrap gap-2" aria-hidden="true">
                  {[
                    BRAND.orange,
                    BRAND.lime,
                    BRAND.blue,
                    BRAND.violet,
                    BRAND.pink,
                  ].map((color) => (
                    <span
                      key={color}
                      className="h-3 w-8"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <Mosaic variant="compact" className="w-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Events */}
      <section id="events" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.lime} glyph="check" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Our Events
                </h2>
              </div>
            </div>

          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-line py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            <span>
              <strong className="font-semibold text-ink">
                {String(HOSTED_EVENT_COUNT).padStart(2, "0")}
              </strong>{" "}
              events hosted
            </span>
            <span>
              <strong className="font-semibold text-ink">
                {String(FLAGSHIP_EVENT_COUNT).padStart(2, "0")}
              </strong>{" "}
              flagship event
            </span>
            <span>
              <strong className="font-semibold text-ink">
                {TOTAL_ATTENDEES}
              </strong>{" "}
              attendees
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 bg-[#ff4d8b]"
                aria-hidden="true"
              />
              Dhanbad, IN
            </span>
          </div>

          <EventsShowcase />
        </div>
      </section>

      {/* 03 — Domains */}
      <section id="domain" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.blue} glyph="target" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Our Domains
                </h2>
              </div>
            </div>
            <Mosaic
              variant="compact"
              className="hidden w-32 shrink-0 sm:block lg:w-36"
            />
          </div>

          <DomainList />

          <p className="mt-6 text-sm text-muted">
            Want to lead or help in a domain?{" "}
            <a href="#join-community" className="link-arrow">
              Start here
              <ArrowUpRight />
            </a>
          </p>
        </div>
      </section>

      {/* 04 — Team */}
      <section id="team" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.pink} glyph="dots" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Behind the Pixels
                </h2>
              </div>
              
            </div>
            <Mosaic
              variant="compact"
              className="hidden w-28 shrink-0 sm:block lg:w-32"
            />
          </div>

          <TeamSphere />

          <p className="mt-6 text-sm text-muted">
            Want to join the crew?{" "}
            <a href="#join-community" className="link-arrow">
              Get involved
              <ArrowUpRight />
            </a>
          </p>
        </div>
      </section>

      {/* 05 — FAQ */}
      <section id="faq" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.violet} glyph="spark" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Questions,
                  <br />
                  answered.
                </h2>
              </div>
              <p className="mt-6 max-w-md text-base leading-7 text-muted">
                New to cloud or new to the community? Here is the short version.
                Still curious? Come say hi at the next session.
              </p>
              <Mosaic variant="hero" className="mt-10 hidden w-40 lg:block" />
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group border border-line bg-surface transition-colors open:bg-surface-2"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-mono text-base font-semibold tracking-[-0.02em] marker:content-none sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        0{index + 1}
                      </span>
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink font-mono text-base leading-none"
                    >
                      <span className="transition-transform duration-200 group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-7 text-muted sm:px-6 sm:pl-[3.65rem]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-start gap-4">
                <GlyphTile color={BRAND.aqua} glyph="arrow" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Say hello.
                  <br />
                  We reply fast.
                </h2>
              </div>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
              Questions about events, collaborations, or joining the crew? Our
              official channels will be listed here shortly.
            </p>
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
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
                      <h3 className="font-mono text-xl font-semibold tracking-[-0.035em]">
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
                    channel.href.startsWith("mailto:") ? undefined : "noreferrer"
                  }
                  aria-label={`${channel.label}: ${channel.value ?? channel.label} (opens ${
                    channel.href.startsWith("mailto:")
                      ? "email client"
                      : "in a new tab"
                  })`}
                  className="group flex flex-col bg-surface p-6 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0578ff] sm:p-8"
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

      {/* 07 — Join */}
      <section
        id="join-community"
        className="relative scroll-mt-16 overflow-hidden border-t border-line bg-squid bg-blueprint-dark text-white"
      >
        <div
          data-mosaic-banner
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 w-full"
          style={{ aspectRatio: "12 / 1" }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <h2 className="max-w-2xl font-mono text-3xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              Ready to build
              <br />
              something{" "}
              <span className="text-[#6ee750]">real?</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65">
              Join our Meetup group to RSVP for upcoming events and meet fellow
              builders at BIT Sindri. Whether you want to learn cloud, ship a
              project, or lead a domain, there is a spot for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MEETUP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-light"
              >
                Join our Meetup group
                <ArrowUpRight />
              </a>
              <a
                href="https://builder.aws.com/"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-light"
              >
                AWS Builder Center
                <ArrowUpRight />
              </a>
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Free to join · Open to all BIT Sindri students
            </p>
          </div>

          <div className="w-56 max-w-full justify-self-start sm:w-72 lg:w-full lg:max-w-sm lg:justify-self-end">
            <div
              data-mosaic-grid
              aria-hidden="true"
              className="w-full"
              style={{ aspectRatio: "4 / 3" }}
            />
          </div>
        </div>
        <MorphMosaic />
      </section>
    </div>
  );
}
