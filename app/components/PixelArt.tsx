import type { CSSProperties } from "react";

export const BRAND = {
  ink: "#f9f9f9",
  squid: "#080808",
  paper: "#080808",
  orange: "#ff6200",
  lime: "#6ee750",
  blue: "#0578ff",
  violet: "#b052ff",
  pink: "#ff4d8b",
  sun: "#ffd863",
  aqua: "#44b9d6",
  coral: "#ff997a",
} as const;

export const HOVER_PALETTE = [
  BRAND.orange,
  BRAND.lime,
  BRAND.blue,
  BRAND.violet,
  BRAND.pink,
  BRAND.sun,
  BRAND.aqua,
  BRAND.coral,
  "#ca9aff",
  "#5c7fff",
] as const;

export function headingColor(seed: string) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) | 0;
  }
  return HOVER_PALETTE[Math.abs(hash) % HOVER_PALETTE.length];
}

export type GlyphName =
  | "check"
  | "spark"
  | "dots"
  | "bars"
  | "play"
  | "target"
  | "bolt"
  | "arrow"
  | "wave"
  | "pen"
  | "frame"
  | "plus";

const GLYPHS: Record<GlyphName, readonly string[]> = {
  check: [
    "......",
    "....##",
    "...###",
    "##.##.",
    ".####.",
    "..##..",
  ],
  spark: [
    "..##..",
    "..##..",
    "######",
    "######",
    "..##..",
    "..##..",
  ],
  dots: [
    "##..##",
    "##..##",
    "......",
    "......",
    "##..##",
    "##..##",
  ],
  bars: [
    "####..",
    "####..",
    "..####",
    "..####",
    "....##",
    "....##",
  ],
  play: [
    "##....",
    "####..",
    "######",
    "######",
    "####..",
    "##....",
  ],
  target: [
    ".####.",
    "#....#",
    "#.##.#",
    "#.##.#",
    "#....#",
    ".####.",
  ],
  bolt: [
    "...###",
    "..###.",
    ".###..",
    "..###.",
    ".###..",
    "###...",
  ],
  arrow: [
    "..##..",
    "..###.",
    "######",
    "######",
    "..###.",
    "..##..",
  ],
  wave: [
    "###...",
    ".####.",
    "..####",
    "...###",
    "....##",
    "......",
  ],
  pen: [
    "....##",
    "...###",
    "..###.",
    ".###..",
    "###...",
    "##....",
  ],
  frame: [
    "######",
    "#....#",
    "#.##.#",
    "#....#",
    "######",
    "......",
  ],
  plus: [
    "#.##.#",
    "..##..",
    "######",
    "######",
    "..##..",
    "#.##.#",
  ],
};

export function Glyph({
  name,
  className,
}: {
  name: GlyphName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      fill="currentColor"
      className={className}
    >
      {GLYPHS[name].flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "#" ? (
            <rect
              key={`${x}-${y}`}
              x={8 + x * 8}
              y={8 + y * 8}
              width="8"
              height="8"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

const TILE_SIZES = {
  sm: "h-10 w-10",
  md: "h-14 w-14 sm:h-16 sm:w-16",
  lg: "h-16 w-16 sm:h-20 sm:w-20",
} as const;

export function GlyphTile({
  color = BRAND.orange,
  glyph = "spark",
  glyphColor = BRAND.squid,
  size = "md",
  className = "",
  style,
}: {
  color?: string;
  glyph?: GlyphName;
  glyphColor?: string;
  size?: keyof typeof TILE_SIZES;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center ${TILE_SIZES[size]} ${className}`}
      style={{ backgroundColor: color, color: glyphColor, ...style }}
    >
      <Glyph name={glyph} className="h-[68%] w-[68%]" />
    </span>
  );
}

type MosaicTile = {
  r: number;
  c: number;
  color: string;
  glyph: GlyphName;
  glyphColor?: string;
};

type MosaicConfig = {
  cols: number;
  rows: number;
  tiles: MosaicTile[];
};

const MOSAICS: Record<"hero" | "compact" | "grid" | "banner", MosaicConfig> = {
  hero: {
    cols: 4,
    rows: 5,
    tiles: [
      { r: 0, c: 1, color: BRAND.blue, glyph: "target" },
      { r: 0, c: 2, color: BRAND.lime, glyph: "dots" },
      { r: 1, c: 0, color: BRAND.violet, glyph: "spark" },
      { r: 1, c: 2, color: BRAND.orange, glyph: "wave" },
      { r: 2, c: 1, color: BRAND.pink, glyph: "play" },
      { r: 2, c: 3, color: BRAND.lime, glyph: "check" },
      { r: 3, c: 2, color: BRAND.aqua, glyph: "bars" },
      { r: 4, c: 1, color: BRAND.sun, glyph: "plus" },
    ],
  },
  compact: {
    cols: 3,
    rows: 3,
    tiles: [
      { r: 0, c: 1, color: BRAND.orange, glyph: "check" },
      { r: 1, c: 0, color: BRAND.blue, glyph: "spark" },
      { r: 1, c: 1, color: BRAND.lime, glyph: "dots" },
      { r: 2, c: 2, color: BRAND.violet, glyph: "play" },
    ],
  },
  grid: {
    cols: 4,
    rows: 3,
    tiles: [
      { r: 0, c: 0, color: BRAND.orange, glyph: "target" },
      { r: 0, c: 1, color: BRAND.lime, glyph: "dots" },
      { r: 0, c: 2, color: BRAND.blue, glyph: "spark" },
      { r: 0, c: 3, color: BRAND.violet, glyph: "bars" },
      { r: 1, c: 0, color: BRAND.pink, glyph: "play" },
      { r: 1, c: 1, color: BRAND.sun, glyph: "check" },
      { r: 1, c: 2, color: BRAND.aqua, glyph: "wave" },
      { r: 1, c: 3, color: BRAND.coral, glyph: "frame" },
      { r: 2, c: 0, color: BRAND.blue, glyph: "target" },
      { r: 2, c: 1, color: BRAND.violet, glyph: "pen" },
      { r: 2, c: 2, color: BRAND.orange, glyph: "wave" },
      { r: 2, c: 3, color: BRAND.lime, glyph: "plus" },
    ],
  },
  banner: {
    cols: 12,
    rows: 1,
    tiles: [
      { r: 0, c: 0, color: BRAND.blue, glyph: "target" },
      { r: 0, c: 1, color: BRAND.lime, glyph: "dots" },
      { r: 0, c: 2, color: BRAND.orange, glyph: "wave" },
      { r: 0, c: 3, color: BRAND.violet, glyph: "spark" },
      { r: 0, c: 4, color: BRAND.pink, glyph: "play" },
      { r: 0, c: 5, color: BRAND.aqua, glyph: "bars" },
      { r: 0, c: 6, color: BRAND.sun, glyph: "plus" },
      { r: 0, c: 7, color: BRAND.coral, glyph: "check" },
      { r: 0, c: 8, color: BRAND.lime, glyph: "bolt" },
      { r: 0, c: 9, color: BRAND.blue, glyph: "frame" },
      { r: 0, c: 10, color: BRAND.violet, glyph: "pen" },
      { r: 0, c: 11, color: BRAND.orange, glyph: "arrow" },
    ],
  },
};

export function Mosaic({
  variant = "hero",
  className = "",
  tileGlyphColor = BRAND.squid,
}: {
  variant?: keyof typeof MOSAICS;
  className?: string;
  tileGlyphColor?: string;
}) {
  const { cols, rows, tiles } = MOSAICS[variant];

  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 ${className}`}
      style={{ aspectRatio: `${cols} / ${rows}` }}
    >
      {tiles.map((tile) => (
        <span
          key={`${tile.r}-${tile.c}`}
          className="absolute flex items-center justify-center"
          style={{
            left: `${(tile.c / cols) * 100}%`,
            top: `${(tile.r / rows) * 100}%`,
            width: `${100 / cols}%`,
            height: `${100 / rows}%`,
            backgroundColor: tile.color,
            color: tile.glyphColor ?? tileGlyphColor,
          }}
        >
          <Glyph name={tile.glyph} className="h-[68%] w-[68%]" />
        </span>
      ))}
    </div>
  );
}
