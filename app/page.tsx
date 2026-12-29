import Footer from "./components/Footer";
import HomeSections from "./components/HomeSections";
import Navigation from "./components/Navigation";
import ScrollBrand from "./components/ScrollBrand";
import { BRAND, Mosaic } from "./components/PixelArt";

const TAGLINE = [
  { label: "CLOUD", accent: "#ff9900" },
  { label: "CODE", accent: BRAND.blue },
  { label: "CONNECT", accent: BRAND.pink },
] as const;

export default function Home() {
  return (
    <>
      <Navigation />
      <ScrollBrand />
      <main className="relative z-10">
        <section
          id="top"
          className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-16 z-0 p-4 sm:right-6 sm:top-24 lg:right-16 lg:top-28"
          >
            <Mosaic variant="hero" className="w-28 sm:w-40 lg:w-52" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-28 left-0 z-0 hidden xl:block"
          >
            <div className="grid grid-cols-3">
              {[
                BRAND.violet,
                BRAND.sun,
                BRAND.blue,
                BRAND.pink,
                BRAND.lime,
                BRAND.orange,
              ].map((color, index) => (
                <span
                  key={`${color}-${index}`}
                  className="h-5 w-5"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <h1 className="relative z-10 flex flex-wrap items-center justify-center gap-x-[0.22em] gap-y-2 py-24 text-center font-mono text-[clamp(2.25rem,7.4vw,6.5rem)] font-black uppercase leading-none tracking-[-0.07em] text-ink">
            {TAGLINE.map((word, index) => (
              <span
                key={word.label}
                className="motion-safe:animate-nav-enter"
                style={{
                  textShadow: `0.045em 0.045em 0 ${word.accent}`,
                  animationDelay: `${index * 140}ms`,
                }}
              >
                {word.label}
              </span>
            ))}
          </h1>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-7 sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6">
              <div>
                <span className="label-tag">AWS Student Builder Group</span>
                <p className="mt-3 max-w-sm font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-muted">
                  BIT Sindri · Learn cloud. Build useful things. Grow builders.
                </p>
              </div>
              <a
                href="#about"
                className="pointer-events-auto hidden items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-[#ff9900] sm:inline-flex"
              >
                Scroll to explore
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <HomeSections />
      </main>
      <Footer />
    </>
  );
}
