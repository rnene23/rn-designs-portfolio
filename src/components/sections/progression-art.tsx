import { UserFlowSitemap } from "@/components/sections/progression-flow";
import type { ProgressionStageId } from "@/types/progression";
import { cn } from "@/lib/utils";

/*
 * Design progression stage art (RN-016) for the Recova dashboard concept.
 *
 * The high-fidelity stage is the owner's mockup (an image, 2592 × 1674).
 * The information-architecture stage is an animated user-flow sitemap
 * (progression-flow.tsx) and the low-fidelity stage a greyscale wireframe
 * drawn here; both use the SAME 2592 × 1674 grid, the wireframe block for
 * block over the mockup, so dragging a divider shows the screen evolving:
 * user flow → wireframe → finished UI. Both SVGs and the image use top-anchored "cover"
 * scaling (xMidYMin slice / object-top), so they stay aligned at any
 * viewport size. Colours come from theme tokens (light and dark mode).
 * Decorative: the stage list carries the names and descriptions.
 */

export const STAGE_WIDTH = 2592;
export const STAGE_HEIGHT = 1674;

type Box = readonly [x: number, y: number, w: number, h: number];

/* Regions measured from the mockup, in its pixels. */
const R = {
  logo: [60, 46, 230, 54],
  nav: [30, 143, 270, 240],
  comms: [30, 455, 270, 245],
  settings: [30, 750, 270, 170],
  account: [30, 1498, 270, 130],
  greeting: [365, 38, 520, 72],
  utilities: [1920, 36, 600, 72],
  kpis: [
    [366, 180, 337, 179],
    [740, 180, 337, 179],
    [1114, 180, 337, 179],
    [1488, 180, 337, 179],
  ],
  donutCard: [366, 397, 531, 637],
  chartCard: [933, 397, 893, 637],
  reviews: [1863, 180, 659, 473],
  feedback: [1863, 691, 659, 343],
  table: [366, 1073, 2156, 601],
} as const;

const rect = ([x, y, width, height]: Box, rx = 22) => ({ x, y, width, height, rx });

/* Bar chart geometry shared by the wireframe. */
const bars = [590, 671, 632, 632, 549, 590, 514, 590, 782].map((top, i) => ({
  x: [1057, 1121, 1185, 1250, 1315, 1381, 1448, 1509, 1572][i] - 9,
  top,
}));

function LowFidelity() {
  const box = "fill-muted stroke-border";
  const fill = "fill-border";
  const line = (x: number, y: number, w: number, h = 18) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} className={fill} />
  );
  return (
    <>
      <rect width={STAGE_WIDTH} height={STAGE_HEIGHT} className="fill-background" />
      {/* Sidebar */}
      <rect x="60" y="46" width="54" height="54" rx="12" className={fill} />
      {line(130, 62, 150, 24)}
      {[174, 241, 309, 376, 537, 604, 672, 831, 898].map((y, i) => (
        <g key={y}>
          <rect x="47" y={y - 14} width="28" height="28" rx="6" className={fill} />
          {line(92, y - 9, [110, 120, 100, 100, 110, 120, 90, 100, 150][i])}
        </g>
      ))}
      {line(47, 465, 140, 14)}
      {line(47, 757, 100, 14)}
      <rect x="30" y="143" width="270" height="62" rx="12" strokeWidth={3} className="fill-none stroke-border" />
      <rect {...rect(R.account, 14)} strokeWidth={3} className={box} />
      {/* Header */}
      {line(365, 44, 300, 38)}
      {line(365, 98, 260, 14)}
      <rect x="1920" y="41" width="389" height="61" rx="14" strokeWidth={3} className={box} />
      {[2358, 2436].map((cx) => (
        <rect key={cx} x={cx - 29} y="41" width="58" height="61" rx="14" strokeWidth={3} className={box} />
      ))}
      <circle cx="2520" cy="72" r="38" className={fill} />
      {/* Main panel */}
      <rect x="332" y="143" width="2225" height="1531" rx="40" strokeWidth={3} className="fill-none stroke-border" />
      {R.kpis.map((k) => (
        <g key={k[0]}>
          <rect {...rect(k)} strokeWidth={3} className={box} />
          {line(k[0] + 24, k[1] + 30, 170)}
          {line(k[0] + 24, k[1] + 72, 140, 42)}
          {line(k[0] + 24, k[1] + 135, 200, 14)}
        </g>
      ))}
      <rect {...rect(R.donutCard)} strokeWidth={3} className={box} />
      {line(396, 435, 220, 22)}
      <circle cx="633" cy="691" r="150" strokeWidth={50} className="fill-none stroke-border" />
      {line(573, 680, 120, 30)}
      {[897, 946, 996].map((y) => (
        <g key={y}>
          {line(396, y - 9, 150)}
          {line(820, y - 9, 50)}
        </g>
      ))}
      <rect {...rect(R.chartCard)} strokeWidth={3} className={box} />
      {line(963, 435, 280, 22)}
      {[515, 591, 667, 743, 819, 895].map((y) => (
        <rect key={y} x="1038" y={y} width="761" height="2" className={fill} />
      ))}
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={b.top} width="18" height={902 - b.top} rx="4" className="fill-muted-foreground/50" />
      ))}
      <rect {...rect(R.reviews)} strokeWidth={3} className={box} />
      {line(1893, 210, 260, 22)}
      {[0, 1, 2].map((c) =>
        [0, 1].map((r) => (
          <g key={`${c}-${r}`}>
            {line(1923 + c * 220, 310 + r * 190, 80, 40)}
            {line(1903 + c * 220, 370 + r * 190, 150, 14)}
          </g>
        )),
      )}
      <rect {...rect(R.feedback)} strokeWidth={3} className={box} />
      {line(1893, 728, 360, 22)}
      {line(1893, 784, 600, 10)}
      {line(1893, 822, 590)}
      {line(1893, 852, 420)}
      <rect x="1894" y="946" width="147" height="59" rx="12" strokeWidth={3} className="fill-none stroke-border" />
      <rect x="2068" y="946" width="424" height="59" rx="12" className={fill} />
      <rect {...rect(R.table)} strokeWidth={3} className={box} />
      {line(396, 1120, 300, 24)}
      <rect x="1881" y="1105" width="611" height="54" rx="12" strokeWidth={3} className="fill-none stroke-border" />
      <rect x="396" y="1187" width="2096" height="50" rx="10" className={fill} />
      {[1275, 1347, 1419, 1490, 1562].map((y) => (
        <g key={y}>
          {[408, 618, 953, 1209, 1389, 1598, 1988].map((x, i) =>
            line(x, y - 9, [160, 180, 150, 90, 100, 260, 300][i]),
          )}
          <rect x="396" y={y + 35} width="2096" height="2" className={fill} />
        </g>
      ))}
    </>
  );
}

const art: Record<Exclude<ProgressionStageId, "high-fidelity">, () => React.JSX.Element> = {
  "information-architecture": UserFlowSitemap,
  "low-fidelity": LowFidelity,
};

/** Drawn stage art; the high-fidelity stage is an image, not drawn. */
export function ProgressionArt({
  stage,
  className,
}: {
  stage: Exclude<ProgressionStageId, "high-fidelity">;
  className?: string;
}) {
  const Art = art[stage];
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
      preserveAspectRatio="xMidYMin slice"
      className={cn("absolute inset-0 size-full", className)}
    >
      <Art />
    </svg>
  );
}
