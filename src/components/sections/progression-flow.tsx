import * as React from "react";

/*
 * Information architecture stage (RN-016) as an animated user-flow sitemap
 * for the Recova dashboard, drawn on the mockup's 2592 × 1674 grid with
 * nodes roughly over the regions they become.
 *
 * Shapes: terminal (pill: start / end), page (solid box), section (dashed
 * box: a part of a page), decision (lime diamond). Connectors are elbow
 * lines with arrowheads; "Yes" / "No" label decision branches; the dashed
 * loop shows a reminder returning the user to Messages.
 *
 * Motion (globals.css §6 "user flow", motion allowed only): nodes pop in
 * step by step, each connector draws itself towards the next node, then a
 * lime pulse runs along the connectors twice and stops (no endless motion,
 * WCAG 2.2.2). The parent sets data-flow-state="idle" to hold the sequence
 * until it is on screen; without it, or with reduced motion, the sitemap
 * is simply shown complete. Decorative: the stage list describes it.
 */

type Kind = "terminal" | "page" | "section" | "decision";
type Node = { x: number; y: number; w: number; h: number; kind: Kind; label: string; sub?: string; step: number };

const N = {
  login: { x: 165, y: 96, w: 230, h: 72, kind: "terminal", label: "Log in", step: 0 },
  dashboard: { x: 165, y: 262, w: 250, h: 100, kind: "page", label: "Dashboard", sub: "Home", step: 1 },
  customers: { x: 165, y: 432, w: 230, h: 84, kind: "page", label: "Customers", step: 2 },
  reviewsNav: { x: 165, y: 562, w: 230, h: 84, kind: "page", label: "Reviews", step: 2.4 },
  invoices: { x: 165, y: 692, w: 230, h: 84, kind: "page", label: "Invoices", step: 2.8 },
  messages: { x: 165, y: 840, w: 230, h: 100, kind: "page", label: "Messages", sub: "Broadcast · AI", step: 3.2 },
  settings: { x: 165, y: 1000, w: 230, h: 100, kind: "page", label: "Settings", sub: "Account · Alerts", step: 3.6 },
  kpis: { x: 1100, y: 270, w: 560, h: 116, kind: "section", label: "Overview KPIs", sub: "Collected · Overdue · Chased · Days to pay", step: 2 },
  overdue: { x: 630, y: 620, w: 420, h: 104, kind: "section", label: "Overdue breakdown", sub: "By reliability tier", step: 3 },
  trend: { x: 1390, y: 620, w: 420, h: 104, kind: "section", label: "Collection trend", sub: "Monthly, by metric", step: 3 },
  chased: { x: 900, y: 880, w: 500, h: 104, kind: "page", label: "Customers being chased", sub: "Sort · filter · next step", step: 4 },
  paid: { x: 900, y: 1050, w: 230, h: 150, kind: "decision", label: "Paid?", step: 5 },
  reminder: { x: 480, y: 1215, w: 320, h: 96, kind: "page", label: "Send reminder", sub: "SMS · email · call", step: 6 },
  markPaid: { x: 1320, y: 1215, w: 300, h: 80, kind: "terminal", label: "Mark as paid", step: 6 },
  reviews: { x: 2190, y: 330, w: 480, h: 116, kind: "section", label: "Review summary", sub: "Requests · ratings · response", step: 3 },
  feedback: { x: 2190, y: 620, w: 440, h: 104, kind: "page", label: "Feedback queue", sub: "One reply at a time", step: 4 },
  reply: { x: 2190, y: 860, w: 230, h: 150, kind: "decision", label: "Reply?", step: 5 },
  replyCova: { x: 1980, y: 1080, w: 320, h: 92, kind: "page", label: "Reply with Cova", sub: "AI-drafted reply", step: 6 },
  disregard: { x: 2410, y: 1080, w: 260, h: 80, kind: "terminal", label: "Disregard", step: 6 },
} satisfies Record<string, Node>;

type Id = keyof typeof N;
type Side = "t" | "b" | "l" | "r";
type Pt = readonly [number, number];

const anchor = (id: Id, side: Side): Pt => {
  const n: Node = N[id];
  if (side === "t") return [n.x, n.y - n.h / 2];
  if (side === "b") return [n.x, n.y + n.h / 2];
  if (side === "l") return [n.x - n.w / 2, n.y];
  return [n.x + n.w / 2, n.y];
};

/* Elbow route between two anchors. */
function route(from: Id, fs: Side, to: Id, ts: Side): Pt[] {
  const s = anchor(from, fs);
  const e = anchor(to, ts);
  const vertical = (x: Side) => x === "t" || x === "b";
  if (vertical(fs) && vertical(ts)) {
    if (s[0] === e[0]) return [s, e];
    const my = (s[1] + e[1]) / 2;
    return [s, [s[0], my], [e[0], my], e];
  }
  if (!vertical(fs) && !vertical(ts)) {
    if (s[1] === e[1]) return [s, e];
    const mx = (s[0] + e[0]) / 2;
    return [s, [mx, s[1]], [mx, e[1]], e];
  }
  return vertical(fs) ? [s, [s[0], e[1]], e] : [s, [e[0], s[1]], e];
}

type Edge = { points: Pt[]; step: number; dashed?: boolean; label?: { text: string; at: Pt } };

const E: Edge[] = [
  { points: route("login", "b", "dashboard", "t"), step: 1 },
  { points: route("dashboard", "b", "customers", "t"), step: 2 },
  { points: route("customers", "b", "reviewsNav", "t"), step: 2.4 },
  { points: route("reviewsNav", "b", "invoices", "t"), step: 2.8 },
  { points: route("invoices", "b", "messages", "t"), step: 3.2 },
  { points: route("messages", "b", "settings", "t"), step: 3.6 },
  { points: route("dashboard", "r", "kpis", "l"), step: 2 },
  { points: route("kpis", "b", "overdue", "t"), step: 3 },
  { points: route("kpis", "b", "trend", "t"), step: 3 },
  { points: route("kpis", "r", "reviews", "l"), step: 3 },
  { points: route("overdue", "b", "chased", "t"), step: 4 },
  { points: route("trend", "b", "chased", "t"), step: 4 },
  { points: route("chased", "b", "paid", "t"), step: 5 },
  { points: route("paid", "l", "reminder", "t"), step: 6, label: { text: "No", at: [640, 1030] } },
  { points: route("paid", "r", "markPaid", "t"), step: 6, label: { text: "Yes", at: [1130, 1030] } },
  // Loop: the reminder returns the user to Messages for the follow-up.
  { points: [anchor("reminder", "l"), [24, 1215], [24, 840], anchor("messages", "l")], step: 7, dashed: true },
  { points: route("reviews", "b", "feedback", "t"), step: 4 },
  { points: route("feedback", "b", "reply", "t"), step: 5 },
  { points: route("reply", "l", "replyCova", "t"), step: 6, label: { text: "Yes", at: [2030, 842] } },
  { points: route("reply", "r", "disregard", "t"), step: 6, label: { text: "No", at: [2357, 842] } },
];

const toD = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

function arrowHead(pts: Pt[]) {
  const [ex, ey] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const a = Math.atan2(ey - py, ex - px);
  const len = 20;
  const spread = 0.5;
  const p1: Pt = [ex - len * Math.cos(a - spread), ey - len * Math.sin(a - spread)];
  const p2: Pt = [ex - len * Math.cos(a + spread), ey - len * Math.sin(a + spread)];
  return `M${p1[0]} ${p1[1]} L${ex} ${ey} L${p2[0]} ${p2[1]} Z`;
}

const stepStyle = (step: number) => ({ "--step": step }) as React.CSSProperties;

function Shape({ node }: { node: Node }) {
  const { x, y, w, h, kind, label, sub } = node;
  const left = x - w / 2;
  const top = y - h / 2;
  const titleY = sub ? y - 4 : y + 11;
  const text = {
    terminal: "fill-inverse-foreground",
    page: "fill-foreground",
    section: "fill-foreground",
    decision: "fill-primary-foreground",
  }[kind];
  return (
    <g className="flow-node" style={stepStyle(node.step)}>
      {kind === "decision" ? (
        <polygon points={`${x},${top} ${x + w / 2},${y} ${x},${top + h} ${left},${y}`} className="fill-primary" />
      ) : (
        <rect
          x={left}
          y={top}
          width={w}
          height={h}
          rx={kind === "terminal" ? h / 2 : 22}
          strokeWidth={kind === "terminal" ? 0 : 3}
          className={
            kind === "terminal"
              ? "fill-inverse"
              : kind === "page"
                ? "fill-background stroke-foreground"
                : "fill-muted stroke-muted-foreground [stroke-dasharray:12_9]"
          }
        />
      )}
      <text x={x} y={titleY} textAnchor="middle" className={`${text} font-sans text-[30px] font-semibold`}>
        {label}
      </text>
      {sub && (
        <text x={x} y={y + 32} textAnchor="middle" className="fill-muted-foreground font-sans text-[22px]">
          {sub}
        </text>
      )}
    </g>
  );
}

export function UserFlowSitemap() {
  const uid = React.useId().replace(/:/g, "");
  return (
    <>
      <defs>
        <pattern id={`dots-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" className="fill-border" />
        </pattern>
      </defs>
      <rect width="2592" height="1674" className="fill-surface" />
      <rect width="2592" height="1674" fill={`url(#dots-${uid})`} />

      {/* Legend */}
      <g className="flow-node" style={stepStyle(0)}>
        <rect x="1620" y="44" width="920" height="64" rx="32" strokeWidth={2} className="fill-background stroke-border" />
        <rect x="1650" y="62" width="56" height="28" rx="14" className="fill-inverse" />
        <text x="1718" y="85" className="fill-muted-foreground font-sans text-[22px]">Start / end</text>
        <rect x="1870" y="62" width="44" height="28" rx="6" strokeWidth={3} className="fill-background stroke-foreground" />
        <text x="1926" y="85" className="fill-muted-foreground font-sans text-[22px]">Page</text>
        <rect x="2010" y="62" width="44" height="28" rx="6" strokeWidth={3} className="fill-muted stroke-muted-foreground [stroke-dasharray:8_6]" />
        <text x="2066" y="85" className="fill-muted-foreground font-sans text-[22px]">Section</text>
        <polygon points="2200,58 2220,76 2200,94 2180,76" className="fill-primary" />
        <text x="2232" y="85" className="fill-muted-foreground font-sans text-[22px]">Decision</text>
        <path d="M2360 76 H2420" strokeWidth={3} className="stroke-muted-foreground [stroke-dasharray:8_6]" />
        <text x="2432" y="85" className="fill-muted-foreground font-sans text-[22px]">Loop</text>
      </g>

      {/* Connectors: drawn line, arrowhead, travelling pulse. */}
      {E.map((edge, i) => {
        const d = toD(edge.points);
        return (
          <g key={i} style={stepStyle(edge.step)}>
            <path
              d={d}
              pathLength={1}
              strokeWidth={4}
              className={edge.dashed ? "flow-edge-dashed fill-none stroke-muted-foreground" : "flow-edge fill-none stroke-muted-foreground"}
              strokeLinejoin="round"
            />
            <path d={arrowHead(edge.points)} className="flow-arrow flow-arrow-head fill-muted-foreground" />
            <path d={d} pathLength={1} strokeWidth={8} strokeLinecap="round" className="flow-pulse fill-none stroke-accent-text" />
            {edge.label && (
              <text
                x={edge.label.at[0]}
                y={edge.label.at[1]}
                textAnchor="middle"
                className="flow-arrow fill-accent-text font-sans text-[26px] font-bold"
              >
                {edge.label.text}
              </text>
            )}
          </g>
        );
      })}

      {(Object.values(N) as Node[]).map((node) => (
        <Shape key={node.label} node={node} />
      ))}
    </>
  );
}
