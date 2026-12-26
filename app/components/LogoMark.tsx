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

export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      className={className}
      fill="currentColor"
    >
      {LOGO_ROWS.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "#" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
          ) : null,
        ),
      )}
    </svg>
  );
}
