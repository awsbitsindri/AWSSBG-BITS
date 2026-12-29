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
  title: "FAQ",
  description:
    "Frequently asked questions about joining AWSSBG BITS, learning cloud skills, and getting involved.",
};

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

const WHAT_WE_DO: {
  tag: string;
  title: string;
  description: string;
  color: string;
  glyph: GlyphName;
}[] = [
  {
    tag: "Start",
    title: "No experience needed",
    description:
      "Whether you are opening the AWS console for the first time or already building side projects, guided labs and peer learning help you start where you are.",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    tag: "Learn",
    title: "Hands-on and practical",
    description:
      "Workshops, study jams, and honest show-and-tell sessions turn cloud concepts into skills you can apply to real projects.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    tag: "Grow",
    title: "Find your people",
    description:
      "Connect with like-minded learners, work on real-world cloud projects, explore AWS services, and develop technical and leadership skills.",
    color: BRAND.lime,
    glyph: "spark",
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

export default function FaqPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="FAQ"
          title={
            <>
              Questions,
              <br />
              answered.
            </>
          }
          description="New to cloud or new to the community? Here is the short version. Whether you are a beginner exploring cloud technologies or an experienced developer looking to expand your skills, there is a place for you here."
          color={BRAND.violet}
          glyph="spark"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/join" className="btn-dark">
              Join the community
              <ArrowUpRight />
            </Link>
            <Link href="/contact" className="btn-outline">
              Ask a question
              <ArrowUpRight />
            </Link>
          </div>
        </PageHero>

        <section id="what-we-do" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <SectionHeader
              number="01"
              label="What We Do"
              title="What to expect"
              description="AWSSBG BITS is a student-led community dedicated to Cloud Computing, AWS, Artificial Intelligence, DevOps, and emerging technologies."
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
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <SectionHeader
                number="02"
                label="Our Agenda"
                title="Your questions, answered"
                description="Still curious? Come say hi at the next session or reach out through our contact page."
                color={BRAND.violet}
                glyph="spark"
              />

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
      </main>

      <Footer />
    </div>
  );
}
