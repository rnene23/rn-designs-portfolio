"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/*
 * Live token readouts for the design-system showcase. Every value shown is
 * read in the browser from the loaded stylesheet or from computed styles,
 * so the showcase cannot drift from src/app/globals.css. Values refresh when
 * the theme class changes and when the viewport is resized.
 */

/** Re-render on theme change (class on <html>) and on resize. */
function useCssVersion() {
  const subscribe = React.useCallback((notify: () => void) => {
    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", notify);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", notify);
    };
  }, []);
  const version = React.useRef(0);
  const getSnapshot = React.useCallback(
    () => `${document.documentElement.className}|${window.innerWidth}|${version.current}`,
    [],
  );
  return React.useSyncExternalStore(subscribe, getSnapshot, () => "server");
}

/** Effect-driven readout: renders "…" on the server, the value after mount. */
function useReadout<T>(read: () => T, deps: React.DependencyList): T | undefined {
  const version = useCssVersion();
  const [value, setValue] = React.useState<T>();
  React.useEffect(() => {
    // Wait a frame so the theme transition has applied the new class.
    const id = requestAnimationFrame(() => setValue(read()));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, ...deps]);
  return value;
}

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Parse a computed colour (rgb/rgba or color(srgb …)) into 0–255 channels. */
function parseColor(value: string): [number, number, number, number] | null {
  const rgb = value.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const [r, g, b, a = "1"] = rgb[1].split(/[\s,/]+/).filter(Boolean);
    return [Number(r), Number(g), Number(b), Number(a)];
  }
  const srgb = value.match(/color\(srgb ([^)]+)\)/);
  if (srgb) {
    const [r, g, b, , a = "1"] = srgb[1].split(/\s+/);
    return [Number(r) * 255, Number(g) * 255, Number(b) * 255, Number(a)];
  }
  return null;
}

function toHex([r, g, b, a]: [number, number, number, number]) {
  const hex = [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");
  return a < 1 ? `#${hex.toUpperCase()} at ${Math.round(a * 100)}%` : `#${hex.toUpperCase()}`;
}

function luminance([r, g, b]: [number, number, number, number]) {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** Resolve a colour token to opaque sRGB channels via a probe element. */
function resolveColor(token: string, over?: [number, number, number, number]) {
  const probe = document.createElement("span");
  probe.style.color = `var(--${token})`;
  document.body.appendChild(probe);
  const parsed = parseColor(getComputedStyle(probe).color);
  probe.remove();
  if (!parsed) return null;
  if (parsed[3] >= 1 || !over) return parsed;
  const a = parsed[3];
  return [0, 1, 2].map((i) => parsed[i] * a + over[i] * (1 - a)).concat(1) as [
    number,
    number,
    number,
    number,
  ];
}

/** Find the declared value of a property in a utility rule, e.g. .text-h1. */
function declaredValue(selector: string, property: string): string {
  const visit = (rules: CSSRuleList): string => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
        const value = rule.style.getPropertyValue(property);
        if (value) return value.trim();
      }
      if ("cssRules" in rule && (rule as CSSGroupingRule).cssRules) {
        const found = visit((rule as CSSGroupingRule).cssRules);
        if (found) return found;
      }
    }
    return "";
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const found = visit(sheet.cssRules);
      if (found) return found;
    } catch {
      // Cross-origin sheet; not ours.
    }
  }
  return "";
}

const placeholder = "…";

/* ---------------------------------------------------------------------- */

type ColorSwatchProps = { token: string; use?: string };

/** Colour swatch: token name, resolved value in the current theme, use. */
export function ColorSwatch({ token, use }: ColorSwatchProps) {
  const value = useReadout(() => {
    const raw = cssVar(`--${token}`);
    const parsed = resolveColor(token);
    return { raw, hex: parsed ? toHex(parsed) : raw };
  }, [token]);

  return (
    <li className="flex min-w-0 items-start gap-3" data-token={token}>
      <span
        aria-hidden="true"
        className="size-12 shrink-0 rounded-md border border-border"
        style={{ background: `var(--${token})` }}
      />
      <span className="flex min-w-0 flex-col">
        <code className="text-caption font-semibold text-foreground">--{token}</code>
        <span className="text-caption text-muted-foreground" data-testid="swatch-value">
          {value?.hex ?? placeholder}
        </span>
        {use && <span className="text-caption text-muted-foreground">{use}</span>}
      </span>
    </li>
  );
}

type ContrastPair = {
  fg: string;
  bg: string;
  /** text: 4.5:1 (WCAG 1.4.3); ui: 3:1 (1.4.11); exempt: disabled. */
  kind: "text" | "large" | "ui" | "exempt";
};

const thresholds = { text: 4.5, large: 3, ui: 3, exempt: 0 } as const;

/** Contrast table computed live from the current theme's tokens. */
export function ContrastTable({ pairs }: { pairs: readonly ContrastPair[] }) {
  const rows = useReadout(
    () =>
      pairs.map((pair) => {
        const bg = resolveColor(pair.bg, resolveColor("background") ?? undefined);
        const fg = bg ? resolveColor(pair.fg, bg) : null;
        if (!fg || !bg) return { ...pair, ratio: 0 };
        const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
        return { ...pair, ratio: (hi + 0.05) / (lo + 0.05) };
      }),
    [pairs],
  );

  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Contrast results">
      <table className="w-full min-w-[32rem] text-left text-caption" data-testid="contrast-table">
        <thead className="text-muted-foreground">
          <tr className="border-b border-border">
            <th scope="col" className="py-2 pr-4 font-semibold">Sample</th>
            <th scope="col" className="py-2 pr-4 font-semibold">Foreground</th>
            <th scope="col" className="py-2 pr-4 font-semibold">Background</th>
            <th scope="col" className="py-2 pr-4 font-semibold">Ratio</th>
            <th scope="col" className="py-2 font-semibold">Target</th>
          </tr>
        </thead>
        <tbody>
          {(rows ?? pairs.map((pair) => ({ ...pair, ratio: undefined }))).map((row) => {
            const target = thresholds[row.kind];
            const pass = row.ratio === undefined ? undefined : row.ratio >= target;
            return (
              <tr
                key={`${row.fg}-${row.bg}`}
                className="border-b border-border"
                data-pass={pass === undefined ? undefined : String(pass)}
                data-kind={row.kind}
              >
                <td className="py-2 pr-4">
                  <span
                    className="inline-flex rounded-sm px-2 py-1 font-semibold"
                    style={{ color: `var(--${row.fg})`, background: `var(--${row.bg})` }}
                  >
                    Aa
                  </span>
                </td>
                <td className="py-2 pr-4"><code>{row.fg}</code></td>
                <td className="py-2 pr-4"><code>{row.bg}</code></td>
                <td className="py-2 pr-4 tabular-nums" data-testid="ratio">
                  {row.ratio === undefined ? placeholder : `${row.ratio.toFixed(2)}:1`}
                </td>
                <td className="py-2">
                  {row.kind === "exempt"
                    ? "Exempt (disabled)"
                    : `${target}:1 ${row.kind === "ui" ? "UI" : row.kind === "large" ? "large text" : "text"}`}
                  {pass !== undefined && row.kind !== "exempt" && (
                    <span className={cn("ml-2 font-semibold", pass ? "text-success" : "text-destructive")}>
                      {pass ? "Pass" : "Fail"}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

type TypeSpecimenProps = {
  /** Utility class to demonstrate, e.g. "text-h1". */
  utility: string;
  label: string;
  /** Font family class. */
  family?: "font-display" | "font-heading" | "font-sans";
  children: React.ReactNode;
};

/** Type specimen: the declared token plus the computed size at this width. */
export function TypeSpecimen({ utility, label, family = "font-sans", children }: TypeSpecimenProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const info = useReadout(() => {
    const el = ref.current;
    if (!el) return undefined;
    const cs = getComputedStyle(el);
    return {
      declared: declaredValue(`.${utility}`, "font-size"),
      computed: `${Math.round(parseFloat(cs.fontSize) * 10) / 10}px / ${Math.round(parseFloat(cs.lineHeight) * 10) / 10}px · weight ${cs.fontWeight} · tracking ${cs.letterSpacing}`,
      family: cs.fontFamily.split(",")[0].replaceAll('"', ""),
    };
  }, [utility]);

  return (
    <div className="flex flex-col gap-2 border-b border-border pb-6" data-specimen={utility}>
      <p className="text-caption text-muted-foreground">
        <code className="font-semibold text-foreground">{utility}</code> · {label}
        {info && (
          <>
            {" · "}
            {info.family}
            <br />
            Token: <code>{info.declared || "—"}</code>
            <br />
            Now: <span data-testid="computed-type">{info.computed}</span>
          </>
        )}
      </p>
      <p ref={ref} className={cn(utility, family, "text-foreground")}>
        {children}
      </p>
    </div>
  );
}

/** Shows a CSS custom property's value, e.g. --page-padding. */
export function CssVarValue({ name }: { name: string }) {
  const value = useReadout(() => cssVar(name), [name]);
  return (
    <code className="text-caption text-muted-foreground" data-var={name}>
      {value || placeholder}
    </code>
  );
}

/** Declared value of a utility rule, e.g. the radius behind .rounded-md. */
export function UtilityValue({ selector, property }: { selector: string; property: string }) {
  const value = useReadout(() => declaredValue(selector, property), [selector, property]);
  return <code className="text-caption text-muted-foreground">{value || placeholder}</code>;
}

/** Live layout readout for the current breakpoint. */
export function LayoutReadout() {
  const value = useReadout(
    () => ({
      width: window.innerWidth,
      columns: cssVar("--grid-columns"),
      padding: cssVar("--page-padding"),
      gutter: cssVar("--gutter"),
      section: cssVar("--section-space"),
    }),
    [],
  );
  return (
    <p className="text-caption text-muted-foreground" data-testid="layout-readout" aria-live="polite">
      {value
        ? `Viewport ${value.width}px · ${value.columns} columns · page padding ${value.padding} · gutter ${value.gutter} · section ${value.section}`
        : placeholder}
    </p>
  );
}
