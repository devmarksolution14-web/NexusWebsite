// Original isometric block field, drawn in code (no image assets).
// Heights come from a deterministic formula, so server and client render identically.

const COLS = 24;
const ROWS = 18;
const TW = 64; // tile width in px (iso)
const TH = 32; // tile height in px (iso)
const CH = 22; // height of one block level in px

function hash(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function project(x: number, y: number, z: number) {
  return [(x - y) * (TW / 2), (x + y) * (TH / 2) - z * CH] as const;
}

function poly(points: ReadonlyArray<readonly [number, number]>) {
  return points.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
}

// tone "mono": neutral grey blocks (default). tone "green": pale green blocks, no longer used.
export default function BlockField({ tone = "mono" }: { tone?: "green" | "mono" } = {}) {
  const mono = tone === "mono";
  type Column = { x: number; y: number; h: number };
  const columns: Column[] = [];

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const wave = Math.sin(x * 0.42) * 1.8 + Math.cos(y * 0.5 + x * 0.14) * 1.6;
      const h = Math.max(0, Math.round(wave + hash(x * 31 + y * 17) * 2.4 + 2));
      if (h > 0) columns.push({ x, y, h });
    }
  }

  // Painter's order: draw back-to-front by x + y.
  columns.sort((a, b) => a.x + a.y - (b.x + b.y));

  return (
    <svg
      aria-hidden
      viewBox="-640 -300 1400 1000"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <filter id="soft-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <g filter="url(#soft-blur)" strokeLinejoin="round" strokeWidth="0.6">
        {columns.map(({ x, y, h }) => {
          const top = 18 + h * 4.2;
          const topFace = [
            project(x, y, h),
            project(x + 1, y, h),
            project(x + 1, y + 1, h),
            project(x, y + 1, h),
          ];
          const leftFace = [
            project(x + 1, y, h),
            project(x + 1, y + 1, h),
            project(x + 1, y + 1, 0),
            project(x + 1, y, 0),
          ];
          const rightFace = [
            project(x, y + 1, h),
            project(x + 1, y + 1, h),
            project(x + 1, y + 1, 0),
            project(x, y + 1, 0),
          ];
          return (
            <g key={`${x}-${y}`} stroke={mono ? "#d4d4d4" : "#bfe5cf"}>
              <polygon
                points={poly(rightFace)}
                fill={mono ? `rgb(${196 - h * 2},${196 - h * 2},${196 - h * 2})` : `rgb(${196 - h * 2},${226 - h * 2},${212 - h * 2})`}
              />
              <polygon
                points={poly(leftFace)}
                fill={mono ? `rgb(${214 - h * 2},${214 - h * 2},${214 - h * 2})` : `rgb(${214 - h * 2},${236 - h * 2},${224 - h * 2})`}
              />
              <polygon
                points={poly(topFace)}
                fill={mono ? `rgb(${236 - top * 0.2},${236 - top * 0.2},${236 - top * 0.2})` : `rgb(${236 - top * 0.2},${246 - top * 0.1},${240 - top * 0.2})`}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
