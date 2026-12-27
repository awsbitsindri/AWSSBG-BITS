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
  "#6ee750",
  "#0578ff",
  "#b052ff",
  "#ff4d8b",
  "#ff6200",
  "#6ee750",
  "#0578ff",
  "#b052ff",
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
