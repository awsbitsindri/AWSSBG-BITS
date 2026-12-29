import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import PageHero, { SectionHeader } from "../components/PageHero";
import { BRAND, Mosaic } from "../components/PixelArt";
import TeamCard from "../components/TeamCard";
import { TEAM_MEMBERS } from "../components/team";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the nine domain leads behind AWSSBG BITS — the builders who plan events, run labs, design visuals, and keep the community moving.",
};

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

export default function TeamPage() {
  return (
    <div className="min-h-screen font-sans text-ink">
      <Navigation />

      <main className="relative z-10 overflow-hidden">
        <PageHero
          label="Team"
          title={
            <>
              The people
              <br />
              behind the pixels.
            </>
          }
          description="Nine domain leads, one crew. These are the builders who plan the events, run the labs, design the visuals, and keep the community moving. Through AWS Student Builder Group, members connect with like-minded learners, work on real-world cloud projects, and develop technical and leadership skills."
          color={BRAND.pink}
          glyph="dots"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/join" className="btn-dark">
              Get involved
              <ArrowUpRight />
            </Link>
            <Link href="/domains" className="btn-outline">
              Explore the domains
              <ArrowUpRight />
            </Link>
          </div>
        </PageHero>

        <section id="agenda" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeader
                number="01"
                label="Our Team"
                title="Meet the crew"
                description="The nine domain leads who keep AWSSBG BITS running — from planning events and running labs to designing the visuals and telling our story."
                color={BRAND.pink}
                glyph="dots"
              />
              <Mosaic
                variant="compact"
                className="hidden w-28 shrink-0 sm:block lg:w-32"
              />
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM_MEMBERS.map((member, index) => (
                <TeamCard key={member.name} member={member} index={index} />
              ))}
            </div>

            <p className="mt-6 text-sm text-muted">
              Want to join the crew?{" "}
              <Link href="/join" className="link-arrow">
                Get involved
                <ArrowUpRight />
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
