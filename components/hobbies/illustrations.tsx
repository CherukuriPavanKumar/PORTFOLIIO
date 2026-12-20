import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import s from "./hobbies.module.css";

/*
 * Original line illustrations for /hobbies. One shared language — 1.5px
 * strokes, currentColor at a few opacities, no fills beyond the page
 * background — with a different composition and motion for each hobby.
 * Every element that moves keys off classes in hobbies.module.css.
 */

const INK = "stroke-foreground/85";
const SOFT = "stroke-muted-foreground/45";
const FAINT = "stroke-muted-foreground/20";
const LABEL = "fill-muted-foreground font-mono text-[10px]";
/** Decorative captions that would shrink below legibility on phones. */
const NOTE = cn(LABEL, "max-sm:hidden");

const svgProps = {
  "aria-hidden": true,
  fill: "none",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "block h-full w-full",
};

/* ── 01 Boxing ─────────────────────────────────────────────────── */

function Glove({ cuffLabel }: { cuffLabel?: boolean }) {
  return (
    <g>
      <rect x="-34" y="-19" width="20" height="40" rx="4" className={cn("fill-background", INK)} />
      {cuffLabel && <line x1="-24" y1="-13" x2="-24" y2="15" className={SOFT} strokeDasharray="2 3" />}
      <path
        d="M-14,-23 C6,-31 32,-27 40,-8 C46,7 39,23 22,27 C8,30 -6,28 -14,24 Z"
        className={cn("fill-background", INK)}
      />
      <path d="M-5,7 C5,2 17,6 21,15" className={INK} />
      <path d="M19,-21 C28,-12 30,1 27,12" className={SOFT} />
    </g>
  );
}

export function BoxingIllustration() {
  return (
    <svg viewBox="0 0 500 300" {...svgProps}>
      {/* round indicator */}
      <g transform="translate(56 52)">
        <circle r="18" className={FAINT} />
        <circle
          r="18"
          transform="rotate(-90)"
          className={cn("stroke-foreground/70", s.roundRing)}
        />
        <text y="4" textAnchor="middle" className="fill-foreground/80 font-mono text-[11px]" stroke="none">
          R1
        </text>
      </g>
      <text x="84" y="56" className={NOTE} stroke="none">
        round
      </text>

      {/* ring: corner posts, ropes, canvas */}
      <line x1="22" y1="88" x2="22" y2="232" className={INK} strokeWidth="3" />
      <line x1="478" y1="88" x2="478" y2="232" className={INK} strokeWidth="3" />
      <g className={s.ropes}>
        {[112, 144, 176].map((y) => (
          <line key={y} x1="22" y1={y} x2="478" y2={y + 2} className={SOFT} />
        ))}
      </g>
      <line x1="10" y1="232" x2="490" y2="232" className={SOFT} />
      <line x1="0" y1="252" x2="500" y2="252" className={FAINT} strokeDasharray="2 6" />

      {/* focus pad */}
      <g transform="translate(392 146)">
        <g className={s.pad}>
          <ellipse rx="22" ry="32" className={cn("fill-background", INK)} />
          <circle r="9" className={SOFT} />
          <circle r="2" className="fill-foreground/70" stroke="none" />
          <path d="M18,-20 C34,-10 34,10 18,20" className={SOFT} />
        </g>
      </g>

      {/* punch path + impact */}
      <path d="M304,158 C326,152 346,148 366,146" className={cn("stroke-foreground/60", s.punchPath)} strokeDasharray="90" />
      <g className={s.impact}>
        <line x1="368" y1="108" x2="360" y2="98" className={INK} />
        <line x1="356" y1="124" x2="346" y2="118" className={INK} />
        <line x1="368" y1="184" x2="360" y2="194" className={INK} />
      </g>

      {/* rear glove (guard), then lead glove (jab) */}
      <g transform="translate(186 116) rotate(-10) scale(0.88)">
        <g className={s.bobLate}>
          <g className={s.guard}>
            <Glove />
          </g>
        </g>
      </g>
      <g transform="translate(262 158)">
        <g className={s.bob}>
          <g className={s.jab}>
            <Glove cuffLabel />
          </g>
        </g>
      </g>

      {/* footwork marks */}
      <g className={FAINT}>
        <path d="M190,264 l10,-4 M214,266 l10,-4" />
        <path d="M238,264 l10,-4 M262,266 l10,-4" strokeDasharray="1 3" />
      </g>
    </svg>
  );
}

/* ── 02 Guitar ─────────────────────────────────────────────────── */

const STRING_Y = [143.5, 146.1, 148.7, 151.3, 153.9, 156.5];
const FRETS = [216, 230, 243, 255, 266, 276, 285, 293, 300, 307, 313];

function Note({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <g className={s.note} style={{ "--delay": delay } as CSSProperties}>
      <ellipse cx={x} cy={y} rx="4.2" ry="3" transform={`rotate(-20 ${x} ${y})`} className="fill-foreground/80" stroke="none" />
      <line x1={x + 3.6} y1={y - 1} x2={x + 3.6} y2={y - 18} className={INK} />
      <path d={`M${x + 3.6},${y - 18} C${x + 9},${y - 15} ${x + 10},${y - 11} ${x + 8},${y - 8}`} className={INK} />
    </g>
  );
}

export function GuitarIllustration() {

  return (
    <svg viewBox="0 0 360 300" {...svgProps}>
      <g transform="translate(-6 -22) rotate(-14 190 150)">
        {/* body */}
        <path
          d="M40,150 C40,95 95,85 120,108 C135,96 162,95 186,110 C206,123 206,177 186,190 C162,205 135,204 120,192 C95,215 40,205 40,150 Z"
          className={cn("fill-background", INK)}
        />
        <path
          d="M47,150 C47,103 94,94 118,115"
          className={FAINT}
        />
        {/* sound hole + rosette */}
        <circle cx="150" cy="150" r="17" className={INK} />
        <circle cx="150" cy="150" r="22" className={cn(SOFT, s.rosette)} strokeDasharray="2 3" />
        {/* bridge + saddle */}
        <rect x="68" y="134" width="12" height="32" rx="3" className={INK} />
        <line x1="76" y1="138" x2="76" y2="162" className={SOFT} />
        {/* neck, frets, headstock */}
        <rect x="200" y="141" width="122" height="18" rx="2" className={cn("fill-background", INK)} />
        {FRETS.map((x) => (
          <line key={x} x1={x} y1="141.5" x2={x} y2="158.5" className={FAINT} />
        ))}
        {[236.5, 260.5, 280.5].map((x) => (
          <circle key={x} cx={x} cy="150" r="1.3" className="fill-muted-foreground/50" stroke="none" />
        ))}
        <path d="M322,140 L352,134 C356,134 358,137 358,140 L358,160 C358,163 356,166 352,166 L322,160 Z" className={INK} />
        {[328, 340, 352].flatMap((x) => [
          <circle key={`t${x}`} cx={x} cy="131" r="2.5" className={SOFT} />,
          <circle key={`b${x}`} cx={x} cy="169" r="2.5" className={SOFT} />,
        ])}
        {/* strings */}
        {STRING_Y.map((y, i) => (
          <line
            key={y}
            x1="76"
            y1={y}
            x2="324"
            y2={y}
            strokeWidth={1.1 - i * 0.1}
            className={cn("stroke-foreground/70", s.string)}
            style={{ "--d": `${58 + i * 9}ms` } as CSSProperties}
          />
        ))}
        <line x1="76" y1={STRING_Y[1]} x2="324" y2={STRING_Y[1]} strokeWidth="2" className={cn("stroke-foreground", s.pluck)} />
      </g>

      {/* notes drifting up from the sound hole */}
      <Note x={140} y={92} delay="0.1s" />
      <Note x={168} y={80} delay="0.45s" />
      <Note x={118} y={78} delay="0.8s" />

      {/* waveform: the low E string */}
      <g clipPath="url(#guitar-wave-clip)">
        <g className={s.waveAmp}>
          <path d={rippleD(252, 7, 40, 30, 320)} className={cn(SOFT, s.waveScroll)} />
        </g>
      </g>
      <defs>
        <clipPath id="guitar-wave-clip">
          <rect x="30" y="234" width="240" height="38" />
        </clipPath>
      </defs>
      <text x="278" y="256" className={NOTE} stroke="none">
        E2 · 82.4 Hz
      </text>
    </svg>
  );
}

/* ── 03 Swimming ───────────────────────────────────────────────── */

function rippleD(y: number, amp: number, period = 60, from = -60, to = 700) {
  let d = `M${from},${y}`;
  for (let x = from; x < to; x += period) {
    d += ` q${period / 4},${-amp} ${period / 2},0 t${period / 2},0`;
  }
  return d;
}

export function SwimmingIllustration() {
  return (
    <svg viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <clipPath id="pool-clip">
          <rect x="12" y="12" width="616" height="176" rx="4" />
        </clipPath>
      </defs>

      <rect x="12" y="12" width="616" height="176" rx="4" className={INK} />

      <g clipPath="url(#pool-clip)">
        {/* floor lane markings with T-ends */}
        {[34, 78, 122, 166].map((y) => (
          <g key={y} className="stroke-foreground/10" strokeWidth="4">
            <line x1="70" y1={y} x2="570" y2={y} />
            <line x1="70" y1={y - 8} x2="70" y2={y + 8} />
            <line x1="570" y1={y - 8} x2="570" y2={y + 8} />
          </g>
        ))}

        {/* water surface */}
        <path d={rippleD(48, 3)} className={cn("stroke-foreground/15", s.drift)} />
        <path d={rippleD(104, 2.5, 80)} className={cn("stroke-foreground/12", s.driftSlow)} />
        <path d={rippleD(150, 3)} className={cn("stroke-foreground/15", s.drift)} />

        {/* lane ropes: beads */}
        {[56, 100, 144].map((y) => (
          <line key={y} x1="12" y1={y} x2="628" y2={y} className="stroke-muted-foreground/50" strokeWidth="3.2" strokeDasharray="0.1 7" />
        ))}

        {/* backstroke flags */}
        {[96, 544].map((x) => (
          <g key={x}>
            <line x1={x} y1="12" x2={x} y2="188" className={FAINT} strokeDasharray="2 4" />
            {[24, 44, 64, 84, 104, 124, 144, 164].map((y) => (
              <path key={y} d={`M${x - 3},${y} L${x + 3},${y} L${x},${y + 6} Z`} className="fill-muted-foreground/30" stroke="none" />
            ))}
          </g>
        ))}

        {/* ripples from the push-off */}
        {[0, 0.35, 0.7].map((d) => (
          <circle
            key={d}
            cx="58"
            cy="78"
            r="14"
            className={cn("stroke-foreground/50", s.ring)}
            style={{ "--delay": `${d}s` } as CSSProperties}
          />
        ))}

        {/* swimmer, lane 2, seen from above */}
        <g transform="translate(58 78)">
          <g className={s.swimmer}>
            <path d="M-8,-5 L-30,-11 M-8,5 L-30,11" className="stroke-foreground/35" />
            <path d="M-16,-3 L-44,-8 M-16,3 L-44,8" className="stroke-foreground/20" strokeDasharray="2 3" />
            <ellipse cx="-4" cy="0" rx="9" ry="4.5" className={cn("fill-background", INK)} />
            <line x1="2" y1="-2" x2="14" y2="-8" className={cn(INK, s.arm)} />
            <line x1="2" y1="2" x2="14" y2="8" className={cn(INK, s.armLate)} />
            <circle cx="9" cy="0" r="4" className="fill-foreground/85" stroke="none" />
          </g>
        </g>
      </g>

      {[1, 2, 3, 4].map((n, i) => (
        <text key={n} x="618" y={38 + i * 44} textAnchor="end" className={LABEL} stroke="none">
          {n}
        </text>
      ))}
      <text x="24" y="28" className={NOTE} stroke="none">
        25 m
      </text>
    </svg>
  );
}

/* ── 04 Badminton ──────────────────────────────────────────────── */

const RALLY = "M75,140 C130,30 230,30 285,140";
const RALLY_BACK = "M285,140 C230,30 130,30 75,140";

function Racket({ friend = false }: { friend?: boolean }) {
  const stroke = friend ? "stroke-foreground/55" : INK;
  return (
    <g>
      <ellipse cx="0" cy="-44" rx="17" ry="22" className={cn("fill-background", stroke)} />
      <g className={FAINT} strokeWidth="0.8">
        {[-10, -5, 0, 5, 10].map((x) => (
          <line key={`v${x}`} x1={x} y1="-64" x2={x} y2="-24" />
        ))}
        {[-56, -50, -44, -38, -32].map((y) => (
          <line key={`h${y}`} x1="-15" y1={y} x2="15" y2={y} />
        ))}
      </g>
      <line x1="0" y1="-22" x2="0" y2="12" className={stroke} />
      <rect x="-3.5" y="12" width="7" height="24" rx="2" className={cn("fill-background", stroke)} />
    </g>
  );
}

export function BadmintonIllustration() {
  return (
    <svg viewBox="0 0 360 300" {...svgProps}>
      {/* rally arc */}
      <path d={RALLY} className={FAINT} strokeDasharray="3 5" />
      <path d={RALLY} className={cn("stroke-foreground/60", s.trailOut)} />
      <path d={RALLY_BACK} className={cn("stroke-foreground/60", s.trailBack)} />
      <text x="180" y="40" textAnchor="middle" className={NOTE} stroke="none">
        clear
      </text>

      {/* net */}
      <line x1="180" y1="168" x2="180" y2="252" className={INK} strokeWidth="2" />
      <rect x="168" y="176" width="24" height="40" className={SOFT} />
      <g className={FAINT} strokeWidth="0.8">
        {[174, 180, 186].map((x) => (
          <line key={x} x1={x} y1="176" x2={x} y2="216" />
        ))}
        {[184, 192, 200, 208].map((y) => (
          <line key={y} x1="168" y1={y} x2="192" y2={y} />
        ))}
      </g>
      <line x1="166" y1="176" x2="194" y2="176" className={INK} strokeWidth="2.5" />

      {/* floor + court markers */}
      <line x1="12" y1="252" x2="348" y2="252" className={SOFT} />
      {[30, 112, 248, 330].map((x) => (
        <line key={x} x1={x} y1="252" x2={x} y2="262" className={FAINT} />
      ))}
      <text x="18" y="244" className={LABEL} stroke="none">
        P1
      </text>
      <text x="342" y="244" textAnchor="end" className={LABEL} stroke="none">
        P2
      </text>

      {/* rackets: mine, and a friend's */}
      <g transform="translate(66 196) rotate(-28)">
        <g className={s.racketL}>
          <Racket />
        </g>
      </g>
      <g transform="translate(294 196) rotate(28)">
        <g className={s.racketR}>
          <Racket friend />
        </g>
      </g>

      {/* shuttlecock, cork first along the arc */}
      <g className={s.shuttle}>
        <path d="M2,-3 L-12,-8 L-12,8 L2,3 Z" className={cn("fill-background", INK)} />
        <path d="M-12,-3 L1,-1 M-12,3 L1,1" className={SOFT} strokeWidth="0.8" />
        <circle cx="5" cy="0" r="4" className="fill-foreground/90" stroke="none" />
      </g>
    </svg>
  );
}

/* ── 05 Gaming ─────────────────────────────────────────────────── */

const PAD_BODY =
  "M-48,-34 L48,-34 C62,-34 70,-30 74,-20 C80,-4 86,18 86,32 C86,44 78,50 70,50 C62,50 57,44 52,36 L44,24 C40,18 34,16 28,16 L-28,16 C-34,16 -40,18 -44,24 L-52,36 C-57,44 -62,50 -70,50 C-78,50 -86,44 -86,32 C-86,18 -80,-4 -74,-20 C-70,-30 -62,-34 -48,-34 Z";

function Controller({ player, active }: { player: 1 | 2; active?: boolean }) {
  const ink = player === 1 ? INK : "stroke-foreground/55";
  return (
    <g>
      {/* triggers */}
      <path d="M-74,-26 C-70,-42 -50,-44 -42,-34" className={ink} />
      <path d="M74,-26 C70,-42 50,-44 42,-34" className={ink} />
      <path d={PAD_BODY} className={cn("fill-background", ink)} />
      {/* touchpad + player indicator */}
      <rect x="-26" y="-31" width="52" height="25" rx="4" className={SOFT} />
      {Array.from({ length: player }, (_, i) => (
        <circle
          key={i}
          cx={(i - (player - 1) / 2) * 7}
          cy="-1"
          r="1.6"
          className={cn("fill-foreground", player === 1 ? s.indicator : s.indicatorLate)}
          stroke="none"
        />
      ))}
      {/* d-pad */}
      <path
        d="M-56,-20 h8 v6 h6 v8 h-6 v6 h-8 v-6 h-6 v-8 h6 Z"
        className={SOFT}
      />
      {/* face buttons — plain, unbranded */}
      {[
        [52, -21],
        [61, -12],
        [52, -3],
        [43, -12],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" className={SOFT} />
          {active && (i === 1 || i === 2) && (
            <circle
              cx={x}
              cy={y}
              r="4"
              className={cn("fill-foreground", s.press)}
              stroke="none"
              style={{ "--delay": i === 1 ? "0.2s" : "0.65s" } as CSSProperties}
            />
          )}
        </g>
      ))}
      {/* sticks */}
      <circle cx="-24" cy="6" r="9" className={SOFT} />
      <circle cx="24" cy="6" r="9" className={SOFT} />
      <g className={player === 1 ? s.stickA : s.stickB}>
        <circle cx="-24" cy="6" r="5" className={cn("fill-background", ink)} />
      </g>
      <g className={player === 1 ? s.stickB : s.stickA}>
        <circle cx="24" cy="6" r="5" className={cn("fill-background", ink)} />
      </g>
    </g>
  );
}

export function GamingIllustration() {
  return (
    <svg viewBox="0 0 500 300" {...svgProps}>
      {/* display, split-screen */}
      <rect x="140" y="16" width="220" height="124" rx="6" className={cn("fill-background", INK)} />
      <line x1="250" y1="22" x2="250" y2="134" className={SOFT} strokeDasharray="3 4" />
      <rect x="146" y="22" width="208" height="112" rx="3" className={cn("fill-foreground/5", s.screenFlash)} stroke="none" />
      <path d="M238,140 L244,150 M262,140 L256,150 M228,150 H272" className={SOFT} />
      <text x="152" y="34" className={LABEL} stroke="none">P1</text>
      <text x="348" y="34" textAnchor="end" className={LABEL} stroke="none">P2</text>

      {/* each half: a ledge, a gap, two little characters */}
      <g className={SOFT}>
        <path d="M150,118 H196 M210,118 H244" />
        <path d="M256,118 H292 M306,118 H350" />
        <path d="M206,96 H228" />
        <path d="M312,92 H334" />
      </g>
      <g className={s.hop} style={{ "--delay": "0.1s" } as CSSProperties}>
        <rect x="170" y="104" width="12" height="14" rx="2" className={cn("fill-foreground/85", "stroke-foreground/85")} />
      </g>
      <g className={s.hop} style={{ "--delay": "0.4s" } as CSSProperties}>
        <rect x="274" y="104" width="12" height="14" rx="2" className={cn("fill-background", INK)} />
      </g>

      {/* wireless links */}
      <path d="M150,168 C150,152 196,150 226,144" className={cn(SOFT, s.link)} />
      <path d="M350,168 C350,152 304,150 274,144" className={cn(SOFT, s.link)} />

      <g transform="translate(150 212) scale(0.95)">
        <Controller player={1} active />
      </g>
      <g transform="translate(350 212) scale(0.95)">
        <Controller player={2} />
      </g>

      <g className="max-sm:hidden">
        <circle cx="376" cy="27" r="2.5" className={cn("fill-foreground", s.indicator)} stroke="none" />
        <text x="384" y="30" className={LABEL} stroke="none">
          2 players
        </text>
        <text x="384" y="44" className={LABEL} stroke="none">
          same couch
        </text>
      </g>
    </svg>
  );
}
