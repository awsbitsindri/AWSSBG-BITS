import PhraseCarousel from "./PhraseCarousel";
import { headingColor } from "./PixelArt";

const LOOP_STEPS = [
  {
    title: "Learn together",
    description:
      "Hands-on labs, study jams, and honest show-and-tell sessions that make cloud concepts click.",
  },
  {
    title: "Build useful things",
    description:
      "Small, working projects that solve real problems for students and campus communities.",
  },
  {
    title: "Share what works",
    description:
      "Demos, recaps, and playbooks so the next builder can start further ahead than we did.",
  },
] as const;

export default function BuilderLoopCarousel() {
  return (
    <div className="relative">
      <div className="mb-2 flex items-end justify-between gap-4 border-b border-line pb-5">
        <h2 className="flex flex-col leading-none">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-[#ca9aff]">
            The Builder
          </span>
          <span
            style={{ color: headingColor("builder-loop-title") }}
            className="mt-1.5 text-[clamp(2.6rem,6vw,4rem)] font-black uppercase leading-[0.78] tracking-[-0.06em]"
          >
            Loop
          </span>
        </h2>
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 bg-[#ff6200]" />
          <span className="h-2.5 w-2.5 bg-[#6ee750]" />
          <span className="h-2.5 w-2.5 bg-[#0578ff]" />
          <span className="h-2.5 w-2.5 bg-[#b052ff]" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="square"
            className="loop-recycle ml-1 h-7 w-7 text-muted"
          >
            <path d="M20 12a8 8 0 1 1-2.34-5.66" />
            <path d="M20 4v4.5h-4.5" />
          </svg>
        </div>
      </div>

      <PhraseCarousel items={LOOP_STEPS} ariaLabel="The Builder Loop" />
    </div>
  );
}
