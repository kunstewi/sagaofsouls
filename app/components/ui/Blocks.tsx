import { useId } from "react";

const activeRowsByColumn = [
  [2, 4, 6], [0, 8], [1, 3, 5], [], [0, 5, 8], [2, 4],
  [], [2, 6, 9], [0, 4], [5], [3, 6], [1, 5], [7], [2, 4], [5], [1, 6],
];

export default function Blocks() {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
    >
      <svg
        className="absolute left-1/2 h-full w-[max(100%,160cqh)] -translate-x-1/2 text-border"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <pattern id={patternId} width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0 100V0H100" fill="none" stroke="currentColor" strokeWidth="2" />
          </pattern>
        </defs>
        <g fill="currentColor" opacity="0.24">
          {activeRowsByColumn.map((rows, column) =>
            rows.map(row => (
              <rect key={`${column}-${row}`} x={column * 100} y={row * 100} width="100" height="100" />
            ))
          )}
        </g>
        <rect width="1600" height="1000" fill={`url(#${patternId})`} opacity="0.45" />
      </svg>
    </div>
  );
}
