const LOGO_ROWS = [
  "..#.#.#..",
  ".#######.",
  "##.....##",
  ".#.....#.",
  "##.....##",
  ".#.....#.",
  "##.....##",
  ".#######.",
  "..#.#.#..",
] as const;

const LOGO_COLORS = [
  "#ff6200",
  "#ffd863",
  "#6ee750",
  "#44b9d6",
  "#0578ff",
  "#5c7fff",
  "#b052ff",
  "#ca9aff",
  "#ff4d8b",
] as const;

export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      className={className}
    >
      {LOGO_ROWS.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "#" ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill={LOGO_COLORS[x]}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}
