import Link from "next/link";
import BuilderLoopCarousel from "./BuilderLoopCarousel";
import { headingColor } from "./PixelArt";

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
    <div className="relative text-ink">
      {/* 01 — Who we are */}
      <section id="about" className="scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <h2
                style={{ color: headingColor("build-on-aws-build-at-bits") }}
                className="flex items-stretch gap-[0.22em] text-[clamp(3.2rem,11.5vw,9rem)] font-black uppercase leading-[0.8] tracking-[-0.06em] text-ink"
              >
                <span>BUILD</span>
                <span className="flex flex-col justify-between py-[0.02em] text-[0.37em] font-semibold leading-none tracking-[-0.02em]">
                  <span>ON AWS</span>
                  <span>AT BITS</span>
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">
                AWS Student Builder Group (SBG) at Birsa Institute of Technology
                Sindri - Dhanbad is a student-led community dedicated to Cloud
                Computing, Amazon Web Services (AWS), Artificial Intelligence,
                DevOps, and emerging technologies.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                We help students learn, build, and grow through hands-on
                workshops, technical sessions, projects, hackathons, and
                peer-to-peer learning.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn-dark">
                  Read More
                  <ArrowUpRight />
                </Link>
                <Link href="/domains" className="btn-outline">
                  Explore the domains
                  <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>

            <BuilderLoopCarousel />
          </div>
        </div>
      </section>
    </div>
  );
}
