import type { ReactNode } from "react";

/*
 * Small schematic figures for /experiments. Each one illustrates a concept,
 * not a result: no measured numbers appear anywhere in them.
 * Drawn on a fixed viewBox; the wrapper scrolls horizontally on very narrow
 * screens rather than shrinking labels below legibility.
 */

const LABEL = "fill-muted-foreground font-mono text-[11px]";
const STRONG = "fill-foreground/85 font-mono text-[11px]";
const LINE = "stroke-muted-foreground/55";
const FAINT = "stroke-muted-foreground/25";

function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern
        id={id}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="5" className={LINE} strokeWidth="1" />
      </pattern>
    </defs>
  );
}

function ArrowRight({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g className={LINE} fill="none" strokeWidth="1">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <path d={`M${x2 - 5},${y - 3.5} L${x2},${y} L${x2 - 5},${y + 3.5}`} />
    </g>
  );
}

function Sub({ base, sub }: { base: string; sub: string }) {
  return (
    <>
      {base}
      <tspan dy="3" className="text-[8px]">
        {sub}
      </tspan>
    </>
  );
}

export function Figure({
  index,
  caption,
  equation,
  label,
  children,
}: {
  index: number;
  caption: ReactNode;
  equation: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-md border border-dashed bg-background/40">
        <div
          className="overflow-x-auto px-3 pt-4 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          role="img"
          aria-label={label}
          tabIndex={0}
        >
          {children}
        </div>
        <p
          aria-hidden="true"
          className="px-3 pb-2 font-mono text-[11px] text-muted-foreground/60 sm:hidden"
        >
          swipe to see the full figure →
        </p>
        <div className="flex items-center justify-between gap-3 border-t border-dashed px-3 py-2 font-mono text-xs">
          <span className="shrink-0 text-muted-foreground/70">eq.</span>
          <code className="overflow-x-auto text-right whitespace-nowrap text-foreground/80">
            {equation}
          </code>
        </div>
      </div>
      <figcaption className="mt-2.5 font-mono text-xs leading-relaxed text-muted-foreground">
        <span className="text-foreground/70">Fig. {index}</span>
        <span aria-hidden="true"> — </span>
        {caption}
      </figcaption>
    </figure>
  );
}

/* Fig. 1 — lifecycle of one LLM request ------------------------------- */

export function InferenceTimeline() {
  const tokens = Array.from({ length: 13 }, (_, i) => 170 + i * 28);
  const itlA = tokens[7] + 18;
  const itlB = tokens[8] + 18;

  return (
    <svg
      viewBox="0 0 560 180"
      className="block h-auto w-full min-w-[460px]"
      aria-hidden="true"
    >
      <Hatch id="fig-inference-hatch" />

      {/* phase labels */}
      <text x="24" y="34" className={STRONG}>prefill</text>
      <text x="24" y="48" className={LABEL}>compute-heavy</text>
      <text x="170" y="34" className={STRONG}>decode</text>
      <text x="170" y="48" className={LABEL}>memory-bound</text>

      {/* prefill: whole prompt, in parallel */}
      <rect
        x="24"
        y="62"
        width="136"
        height="24"
        fill="url(#fig-inference-hatch)"
        className={LINE}
        strokeWidth="1"
      />

      {/* decode: one token per step; the first one closes TTFT */}
      {tokens.map((x, i) => (
        <rect
          key={x}
          x={x}
          y="64"
          width="18"
          height="22"
          rx="1.5"
          strokeWidth="1"
          className={
            i === 0
              ? "fill-foreground/85 stroke-foreground/85"
              : "fill-none stroke-muted-foreground/60"
          }
        />
      ))}

      {/* ITL between two consecutive tokens */}
      <path
        d={`M${itlA},58 V54 H${itlB} V58`}
        fill="none"
        className="stroke-foreground/60"
        strokeWidth="1"
      />
      <text x={(itlA + itlB) / 2} y="48" textAnchor="middle" className={STRONG}>
        ITL
      </text>

      {/* KV cache grows with every generated token */}
      <polygon
        points={`170,108 ${tokens[12] + 18},108 ${tokens[12] + 18},93 170,105`}
        className="fill-foreground/8 stroke-muted-foreground/40"
        strokeWidth="1"
      />
      <text x={tokens[12] + 12} y="104.5" textAnchor="end" className={LABEL}>
        KV cache
      </text>

      {/* time axis */}
      <line x1="16" y1="118" x2="546" y2="118" className={LINE} strokeWidth="1" />
      <path d="M540,114.5 L546,118 L540,121.5" fill="none" className={LINE} strokeWidth="1" />
      <circle cx="24" cy="118" r="2.5" className="fill-foreground/80" />

      {/* brackets */}
      <path
        d={`M24,128 V134 H${tokens[0] + 18} V128`}
        fill="none"
        className="stroke-foreground/60"
        strokeWidth="1"
      />
      <text x={(24 + tokens[0] + 18) / 2} y="148" textAnchor="middle" className={STRONG}>
        TTFT
      </text>
      <path
        d={`M24,154 V160 H${tokens[12] + 18} V154`}
        fill="none"
        className={FAINT}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text x={(24 + tokens[12] + 18) / 2} y="174" textAnchor="middle" className={STRONG}>
        E2EL
      </text>
      <text x="546" y="148" textAnchor="end" className={LABEL}>
        time
      </text>
    </svg>
  );
}

/* Fig. 2 — superposition in a toy model -------------------------------- */

const FEATURE_ANGLES = [-90, -18, 54, 126, 198];

export function SuperpositionSketch() {
  const cx = 100;
  const cy = 92;
  const polar = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as const;
  };

  const cells = [36, 58, 80, 102, 124];
  const active = new Set([1, 3]);
  const hidden = [69, 91];

  return (
    <svg
      viewBox="0 0 560 180"
      className="block h-auto w-full min-w-[460px]"
      aria-hidden="true"
    >
      {/* left: five feature directions sharing a 2-d space */}
      <line x1="28" y1={cy} x2="172" y2={cy} className={FAINT} strokeWidth="1" />
      <line x1={cx} y1="22" x2={cx} y2="162" className={FAINT} strokeWidth="1" />
      <circle
        cx={cx}
        cy={cy}
        r="60"
        fill="none"
        className={FAINT}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      {FEATURE_ANGLES.map((deg, i) => {
        const [x, y] = polar(deg, 60);
        const [lx, ly] = polar(deg, 74);
        return (
          <g key={deg}>
            <line x1={cx} y1={cy} x2={x} y2={y} className="stroke-foreground/70" strokeWidth="1.25" />
            <circle cx={x} cy={y} r="2.5" className="fill-foreground/85" />
            <text x={lx} y={ly + 4} textAnchor="middle" className={LABEL}>
              <Sub base="f" sub={String(i + 1)} />
            </text>
          </g>
        );
      })}
      <text x={cx} y="176" textAnchor="middle" className={LABEL}>
        5 features · 2 dims
      </text>

      <line x1="214" y1="20" x2="214" y2="164" className={FAINT} strokeWidth="1" strokeDasharray="2 4" />

      {/* right: the toy model x → h → x̂ */}
      {cells.flatMap((y) =>
        hidden.map((hy) => (
          <line key={`a${y}-${hy}`} x1="286" y1={y + 8} x2="370" y2={hy + 8} className={FAINT} strokeWidth="1" />
        ))
      )}
      {hidden.flatMap((hy) =>
        cells.map((y) => (
          <line key={`b${hy}-${y}`} x1="386" y1={hy + 8} x2="470" y2={y + 8} className={FAINT} strokeWidth="1" />
        ))
      )}

      {cells.map((y, i) => (
        <rect
          key={`x${y}`}
          x="270"
          y={y}
          width="16"
          height="16"
          rx="1.5"
          strokeWidth="1"
          className={
            active.has(i)
              ? "fill-foreground/85 stroke-foreground/85"
              : "fill-background stroke-muted-foreground/50"
          }
        />
      ))}
      {hidden.map((y) => (
        <rect
          key={`h${y}`}
          x="370"
          y={y}
          width="16"
          height="16"
          rx="1.5"
          strokeWidth="1"
          className="fill-foreground/35 stroke-foreground/70"
        />
      ))}
      {cells.map((y, i) => (
        <rect
          key={`r${y}`}
          x="470"
          y={y}
          width="16"
          height="16"
          rx="1.5"
          strokeWidth="1"
          className={
            active.has(i)
              ? "fill-foreground/75 stroke-foreground/75"
              : "fill-foreground/12 stroke-muted-foreground/50"
          }
        />
      ))}

      <text x="278" y="24" textAnchor="middle" className={STRONG}>x</text>
      <text x="378" y="24" textAnchor="middle" className={STRONG}>h = Wx</text>
      <text x="478" y="24" textAnchor="middle" className={STRONG}>x̂</text>
      <text x="278" y="160" textAnchor="middle" className={LABEL}>sparse</text>
      <text x="378" y="160" textAnchor="middle" className={LABEL}>bottleneck</text>
      <text x="478" y="160" textAnchor="middle" className={LABEL}>+ interference</text>
    </svg>
  );
}

/* Fig. 3 — a latent world model --------------------------------------- */

export function WorldModelLoop() {
  return (
    <svg
      viewBox="0 0 580 180"
      className="block h-auto w-full min-w-[480px]"
      aria-hidden="true"
    >
      <Hatch id="fig-world-hatch" />

      {/* observed frames */}
      {[
        [28, 44],
        [24, 48],
        [20, 52],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="46"
          height="34"
          rx="1.5"
          strokeWidth="1"
          className={i === 2 ? "fill-background stroke-foreground/70" : "fill-background stroke-muted-foreground/45"}
        />
      ))}
      <text x="44" y="108" textAnchor="middle" className={LABEL}>
        <Sub base="x" sub="≤t" />
      </text>

      <ArrowRight x1={76} x2={98} y={70} />

      {/* encoder */}
      <polygon points="100,50 128,60 128,80 100,90" fill="none" className={LINE} strokeWidth="1" />
      <text x="114" y="108" textAnchor="middle" className={LABEL}>enc</text>

      <ArrowRight x1={132} x2={152} y={70} />

      <rect x="154" y="58" width="42" height="24" rx="1.5" fill="none" className="stroke-foreground/70" strokeWidth="1" />
      <text x="175" y="73" textAnchor="middle" className={STRONG}>
        <Sub base="z" sub="t" />
      </text>

      <ArrowRight x1={196} x2={226} y={70} />

      {/* dynamics */}
      <rect x="228" y="46" width="112" height="48" fill="url(#fig-world-hatch)" className={LINE} strokeWidth="1" />
      <rect x="250" y="62" width="68" height="16" className="fill-background" />
      <text x="284" y="74" textAnchor="middle" className={STRONG}>dynamics</text>
      <text x="284" y="110" textAnchor="middle" className={LABEL}>latent transition</text>

      {/* action, possibly inferred rather than given */}
      <rect x="262" y="134" width="44" height="22" rx="1.5" fill="none" className="stroke-foreground/70" strokeWidth="1" />
      <text x="284" y="149" textAnchor="middle" className={STRONG}>
        <Sub base="a" sub="t" />
      </text>
      <line x1="284" y1="134" x2="284" y2="116" className={LINE} strokeWidth="1" />
      <path d="M280.5,121 L284,115.5 L287.5,121" fill="none" className={LINE} strokeWidth="1" />
      <text x="314" y="149" className={LABEL}>action · given or inferred</text>

      <ArrowRight x1={340} x2={372} y={70} />

      <rect x="374" y="58" width="50" height="24" rx="1.5" className="fill-foreground/85" />
      <text x="399" y="73" textAnchor="middle" className="fill-background font-mono text-[11px]">
        <Sub base="z" sub="t+1" />
      </text>

      {/* autoregressive rollout */}
      <path
        d="M399,56 C399,18 300,16 292,42"
        fill="none"
        className={LINE}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path d="M288.5,36.5 L292,43 L296.5,38" fill="none" className={LINE} strokeWidth="1" />
      <text x="346" y="20" textAnchor="middle" className={LABEL}>rollout</text>

      <ArrowRight x1={426} x2={448} y={70} />

      {/* decoder */}
      <polygon points="450,60 478,50 478,90 450,80" fill="none" className={LINE} strokeWidth="1" />
      <text x="464" y="108" textAnchor="middle" className={LABEL}>dec</text>

      <ArrowRight x1={482} x2={502} y={70} />

      <rect
        x="504"
        y="52"
        width="46"
        height="34"
        rx="1.5"
        fill="none"
        className="stroke-foreground/70"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <text x="527" y="108" textAnchor="middle" className={LABEL}>
        <Sub base="x̂" sub="t+1" />
      </text>
    </svg>
  );
}
