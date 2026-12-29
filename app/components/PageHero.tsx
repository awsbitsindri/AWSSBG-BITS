import Link from "next/link";
import type { ReactNode } from "react";
import {
  BRAND,
  GlyphTile,
  headingColor,
  Mosaic,
  type GlyphName,
} from "./PixelArt";

export default function PageHero({
  label,
  title,
  description,
  color,
  glyph,
  children,
}: {
  label: string;
  title: ReactNode;
  description: ReactNode;
  color: string;
  glyph: GlyphName;
  children?: ReactNode;
}) {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-32">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
          <Link
            href="/"
            className="underline decoration-muted/50 underline-offset-4 transition-colors hover:text-ink"
          >
            AWSSBG BITS
          </Link>
          <span className="mx-2 text-muted/60" aria-hidden="true">
            /
          </span>
          <span className="text-ink">{label}</span>
        </nav>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="label-tag">{label}</span>
            <div className="mt-5 flex items-start gap-4">
              <GlyphTile color={color} glyph={glyph} />
              <h1
                style={{ color: headingColor(label) }}
                className="font-mono text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
              >
                {title}
              </h1>
            </div>
            <div className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {description}
            </div>
            {children}
          </div>

          <div className="justify-self-start lg:justify-self-end">
            <Mosaic variant="hero" className="w-44 sm:w-56 lg:w-64" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  number,
  label,
  title,
  description,
  color = BRAND.orange,
  glyph = "target",
}: {
  number: string;
  label: string;
  title: ReactNode;
  description: ReactNode;
  color?: string;
  glyph?: GlyphName;
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-kicker">
        {number} / {label}
      </p>
      <div className="mt-5 flex items-start gap-4">
        <GlyphTile color={color} glyph={glyph} />
        <h2
          style={{ color: headingColor(`${number}-${label}`) }}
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
