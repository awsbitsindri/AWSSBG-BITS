import Image from "next/image";
import Link from "next/link";
import { BRAND, GlyphTile, Mosaic, type GlyphName } from "./PixelArt";
import { CONTACT_CHANNELS } from "./contact";
import { DOMAINS } from "./domains";
import { EVENTS, MEETUP_URL, TOTAL_ATTENDEES } from "./events";
import { TEAM_MEMBERS } from "./team";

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

export default function HomeSections() {
  return (
    <div className="relative bg-paper text-ink">
      {/* 01 — Who we are */}
      <section id="about" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="section-kicker">01 / Who we are</p>
              <div className="mt-5 flex items-start gap-4">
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

            <div className="relative overflow-hidden border border-line bg-white">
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
              <div className="flex items-center justify-between gap-4 border-t border-line bg-paper px-5 py-5 sm:px-6">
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
      <section id="events" className="scroll-mt-16 border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">02 / Events</p>
              <div className="mt-5 flex items-start gap-4">
                <GlyphTile color={BRAND.lime} glyph="check" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Four events.
                  <br />
                  Real momentum.
                </h2>
              </div>
            </div>
            <div className="flex max-w-md flex-col items-start gap-4">
              <p className="text-sm leading-6 text-muted sm:text-base">
                From our first AWS Introductory Session to the AWS Treasure
                Trail, these are the four events we have hosted so far — all
                listed on Meetup.
              </p>
              <a
                href={MEETUP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                View Meetup group
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-line py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            <span>
              <strong className="font-semibold text-ink">04</strong> events
              hosted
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

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {EVENTS.map((event) => (
              <article
                key={event.title}
                className="group flex flex-col border border-line bg-paper transition-colors hover:border-squid hover:bg-white"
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

                  <h3 className="mt-4 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-[#0578ff]">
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

      {/* 03 — Domains */}
      <section id="domain" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-kicker">03 / Domains</p>
              <div className="mt-5 flex items-start gap-4">
                <GlyphTile color={BRAND.blue} glyph="target" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Nine domains.
                  <br />
                  One builder community.
                </h2>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
                Every lead owns a piece of the community. Nine domains turn
                ideas into workshops, projects, stories, and a crew that ships
                together.
              </p>
            </div>
            <Mosaic
              variant="compact"
              className="hidden w-32 shrink-0 sm:block lg:w-36"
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
                      ? "border-squid bg-squid text-white"
                      : "border-line bg-white text-ink hover:border-squid"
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
                  <h3 className="mt-2 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] sm:text-2xl">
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
            <a href="#join-community" className="link-arrow">
              Start here
              <ArrowUpRight />
            </a>
          </p>
        </div>
      </section>

      {/* 04 — Team */}
      <section id="team" className="scroll-mt-16 border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">04 / Team</p>
              <div className="mt-5 flex items-start gap-4">
                <GlyphTile color={BRAND.pink} glyph="dots" />
                <h2 className="font-mono text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  The people
                  <br />
                  behind the pixels.
                </h2>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
                Nine domain leads, one crew. These are the builders who plan
                the events, run the labs, design the visuals, and keep the
                community moving.
              </p>
            </div>
            <Mosaic
              variant="compact"
              className="hidden w-28 shrink-0 sm:block lg:w-32"
            />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <article
                key={member.role}
                className="group flex flex-col border border-line bg-paper p-5 transition-colors hover:border-squid hover:bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <GlyphTile
                    color={member.color}
                    glyph={member.glyph}
                    className="transition-transform duration-200 group-hover:-rotate-3"
                  />
                  <div className="text-right font-mono">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Core team
                    </span>
                    <span className="text-3xl font-semibold leading-none tracking-[-0.05em]">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {member.role}
                </p>
                <h3 className="mt-1.5 font-mono text-xl font-semibold leading-tight tracking-[-0.035em]">
                  {member.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                  {member.responsibility}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    <span>AWSSBG BITS</span>
                    <span
                      className="h-2.5 w-10"
                      style={{ backgroundColor: member.color }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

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
      <section id="faq" className="scroll-mt-16 border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="section-kicker">05 / FAQ</p>
              <div className="mt-5 flex items-start gap-4">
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
                  className="group border border-line bg-paper transition-colors open:bg-white"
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
      <section id="contact" className="scroll-mt-16 border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">06 / Contact us</p>
              <div className="mt-5 flex items-start gap-4">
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
                    className="flex flex-col bg-paper p-6 sm:p-8"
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
                  className="group flex flex-col bg-paper p-6 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0578ff] sm:p-8"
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
        className="relative scroll-mt-16 overflow-hidden border-t border-line bg-squid text-white"
      >
        <Mosaic variant="banner" className="w-full" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sun">
              07 / Join the community
            </p>
            <h2 className="mt-5 max-w-2xl font-mono text-3xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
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
            <Mosaic variant="grid" className="w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
