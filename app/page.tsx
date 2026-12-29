"use client";

import Footer from "./components/Footer";
import HomeSections from "./components/HomeSections";
import Navigation from "./components/Navigation";
import { headingColor, Mosaic } from "./components/PixelArt";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="relative z-10">
        <section
          id="cloud-code-connect"
          className="relative flex min-h-screen w-full flex-col overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-16 z-0 p-4 sm:right-6 sm:top-24 lg:right-16 lg:top-28"
          >
            <Mosaic variant="hero" className="w-28 sm:w-40 lg:w-52" />
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-28 pt-24 text-center">
            <h1
              style={{ color: headingColor("cloud-code-connect") }}
              className="text-[clamp(2.5rem,7.6vw,7rem)] font-black leading-none tracking-[-0.07em] text-ink"
            >
              <span className="text-[#b052ff]">cloud</span>
              <span>.</span>
              <span className="text-[#f9f9f9]">code</span>
              <span>.</span>
              <span className="text-[#b052ff]">connect</span>
            </h1>
          </div>

          <div className="pointer-events-none relative z-20 w-full px-4 pb-7 sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6">
              <div>
                <span className="label-tag bg-[#ca9aff] text-squid">
                  AWS Student Builder Group
                </span>
              </div>
            </div>
          </div>
        </section>

        <HomeSections />
      </main>
      <Footer />
    </>
  );
}
