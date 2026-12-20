"use client";

/**
 * "I didn't set a cookie" — an educational browser-fingerprinting
 * demonstration for the homepage.
 *
 * Inspired by and adapted from "I didn't set a cookie" by Kuber Mehta
 * (https://github.com/Kuberwastaken/cookie), modified MIT license with an
 * attribution clause for public deployments; see ./NOTICE.md. The visible
 * credit at the bottom of this section satisfies that clause, so keep it.
 *
 * Nothing runs until the visitor presses Start. From then on there are no
 * prompts: the network lookup and the return-visit identifier happen
 * automatically.
 *
 * Layers:
 *   lib/cookie-demo/signals.ts   passive browser signal collector
 *   lib/cookie-demo/network.ts   edge context + third-party IP lookup
 *   lib/cookie-demo/infer.ts     inference engine and confidence model
 *   lib/cookie-demo/memory.ts    return-visit (evercookie) demonstration
 *   this file                    narrative renderer and typing engine
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Panel, PanelHeader, PanelTitle } from "@/components/layout-primitives";
import {
  closingLines,
  detectArch,
  detectBrowser,
  detectOS,
  exposedAct,
  machineAct,
  networkClaims,
  referrerClaim,
  usingAct,
  type Claim,
} from "@/lib/cookie-demo/infer";
import { enable, recall } from "@/lib/cookie-demo/memory";
import { fetchEdgeContext, lookupViaThirdParty, type NetworkContext } from "@/lib/cookie-demo/network";
import { collectBrowserSignals, type BrowserSignals } from "@/lib/cookie-demo/signals";
import { ClaimLine, plainLength } from "./claim-line";
import { MemoryPanel, type MemoryState } from "./memory-panel";
import { ActionButton, ActLabel } from "./ui";
import styles from "./experiment.module.css";

type Segment =
  | { key: string; kind: "line"; claim: Claim }
  | { key: string; kind: "act"; index: number; title: string }
  | { key: string; kind: "memory" };

const say = (key: string, text: string): Segment => ({ key, kind: "line", claim: { id: key, text } });

const OPENING: Segment[] = [
  say("open.1", "Hi."),
  say("open.2", "For years, websites have been told to *ask permission* before tracking you."),
  say("open.3", "So we decline cookie banners. We search for the *reject all* button. We feel a little safer."),
  say("open.4", "I have some bad news."),
  say("open.5", "Modern browsers don't really *need cookies* to recognise a machine."),
  say("open.6", "This section hasn't set one. It hasn't asked for a single permission. And yet."),
];

const lines = (claims: Claim[]): Segment[] => claims.map((c) => ({ key: c.id, kind: "line", claim: c }));

const NET_ORDER = ["net.isp", "net.location", "net.timezone", "net.connection"];

/** Edge headers win for location; the lookup fills in what the edge lacks. */
function combinedNetworkClaims(s: BrowserSignals, edge: NetworkContext | null, lookup: NetworkContext | null): Claim[] {
  let claims: Claim[];
  if (edge) {
    claims = networkClaims(edge, s);
    if (lookup && !edge.isp) claims.push(...networkClaims(lookup, s).filter((c) => c.id === "net.isp"));
  } else if (lookup) {
    claims = networkClaims(lookup, s);
  } else {
    claims = [
      {
        id: "net.none",
        text: "I couldn't place your network this time. The lookup was blocked or didn't answer, so I won't guess.",
        confidence: "unknown",
      },
      ...networkClaims({ source: "ipwho.is", via: [] }, s).filter((c) => c.id === "net.connection"),
    ];
  }
  return claims.sort((a, b) => NET_ORDER.indexOf(a.id) - NET_ORDER.indexOf(b.id));
}

function buildScript(
  s: BrowserSignals,
  edge: NetworkContext | null,
  lookup: NetworkContext | null,
): Segment[] {
  const os = detectOS(s);
  const arch = detectArch(s, os);
  const browser = detectBrowser(s);
  return [
    { key: "act1", kind: "act", index: 1, title: "your machine" },
    ...lines(machineAct(s, os, arch)),
    say("act1.bridge", "Anyway. Let me show you the rest of what I already know about you."),

    { key: "act2", kind: "act", index: 2, title: "where you are" },
    ...lines(combinedNetworkClaims(s, edge, lookup)),

    { key: "act3", kind: "act", index: 3, title: "what you're using" },
    ...lines(usingAct(s, os, arch, browser)),

    { key: "act4", kind: "act", index: 4, title: "what your browser exposes" },
    ...lines(exposedAct(s)),

    { key: "act5", kind: "act", index: 5, title: "your visits" },
    ...lines([referrerClaim(s)]),
    { key: "memory", kind: "memory" },

    ...lines(closingLines()),
  ];
}

// Typing speed and pauses (ms). Reduced motion or "skip" shows everything at once.
const TICK = 18;
const CHARS_PER_TICK = 2;
const PAUSE_LINE = 420;
const PAUSE_ACT = 520;
const PAUSE_BLOCK = 260;

export function CookieExperience() {
  const [phase, setPhase] = useState<"idle" | "running">("idle");
  const [segments, setSegments] = useState<Segment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [pos, setPos] = useState({ seg: 0, chars: 0 });
  const [instant, setInstant] = useState(false);
  const [memory, setMemory] = useState<MemoryState>({ status: "checking" });
  const started = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);

  const begin = useCallback(async (skip: boolean) => {
    if (started.current) return;
    started.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setInstant(skip || reduced);
    setPhase("running");
    setSegments(OPENING);

    const [signals, edge, report] = await Promise.all([
      collectBrowserSignals(),
      fetchEdgeContext(),
      // A browser seen before: recover and restore its identifier; otherwise create one.
      (async (): Promise<MemoryState> => {
        const returningReport = await recall();
        if (returningReport) return { status: "returning", report: returningReport };
        return { status: "enabled", report: await enable() };
      })(),
    ]);
    // Only ask the third party for what the hosting edge didn't provide.
    const lookup = !edge || !edge.isp ? await lookupViaThirdParty() : null;
    setMemory(report);
    setSegments((prev) => [...prev, ...buildScript(signals, edge, lookup)]);
    setLoaded(true);
  }, []);

  // Typing engine.
  useEffect(() => {
    if (phase !== "running" || instant) return;
    const seg = segments[pos.seg];
    if (!seg) return; // waiting for data
    let t: number;
    if (seg.kind === "line") {
      const len = plainLength(seg.claim.text);
      t = pos.chars < len
        ? window.setTimeout(() => setPos((p) => ({ ...p, chars: p.chars + CHARS_PER_TICK })), TICK)
        : window.setTimeout(() => setPos((p) => ({ seg: p.seg + 1, chars: 0 })), PAUSE_LINE);
    } else {
      t = window.setTimeout(() => setPos((p) => ({ seg: p.seg + 1, chars: 0 })), seg.kind === "act" ? PAUSE_ACT : PAUSE_BLOCK);
    }
    return () => window.clearTimeout(t);
  }, [phase, instant, pos, segments]);

  // Keep the newest line in view inside the box while typing, unless the
  // visitor has scrolled up to read something.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || instant || !stickToBottom.current) return;
    box.scrollTop = box.scrollHeight;
  }, [pos, instant]);

  // Skipping (or reduced motion) reveals everything without touching the typing state.
  const revealed = instant ? segments.length : pos.seg;
  const finished = loaded && revealed >= segments.length;
  const currentAct = [...segments.slice(0, revealed + 1)].reverse().find((s) => s.kind === "act") as
    | Extract<Segment, { kind: "act" }>
    | undefined;
  const visible = segments.slice(0, Math.min(revealed + 1, segments.length));

  const status = phase === "idle"
    ? "ready"
    : !loaded
      ? "reading your browser…"
      : finished
        ? "done"
        : currentAct
          ? `act ${String(currentAct.index).padStart(2, "0")} of 05`
          : "listening…";

  return (
    <Panel id="know-you" className={styles.root} aria-labelledby="know-you-title">
      <PanelHeader className="pt-6 pb-2">
        <PanelTitle id="know-you-title">What I know about you?</PanelTitle>
      </PanelHeader>

      <div className="px-4 pt-3 pb-5">
        <div className="overflow-hidden rounded-xl border border-dashed border-border bg-muted/20 dark:bg-white/[0.015]">
          {/* Box header */}
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-dashed border-border px-3.5 py-1.5 font-mono text-[11px] text-muted-foreground">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${phase === "running" && !finished ? "bg-foreground/70" : "bg-muted-foreground/40"}`}
              />
              <span aria-live="polite">{status}</span>
            </span>
            <span className="flex gap-2">
              {phase === "running" && !finished && !instant && (
                <ActionButton variant="ghost" className="h-7" onClick={() => setInstant(true)}>
                  Skip ahead
                </ActionButton>
              )}
            </span>
          </div>

          {/* Box body */}
          <div
            ref={boxRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
            }}
            className="relative h-[26rem] overflow-y-auto overscroll-contain px-4 py-4 sm:h-[30rem] sm:px-5"
            style={{ fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif" }}
          >
            {phase === "idle" ? (
              <div className="flex h-full flex-col justify-center gap-4">
                <p className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
                  experiment · browser fingerprinting
                </p>
                <p className="text-lg leading-snug text-foreground sm:text-xl">
                  What can a website know about you before you tell it anything?
                </p>
                <p className="max-w-xl font-mono text-sm leading-relaxed text-muted-foreground">
                  Press start and this box will tell you, using only what your browser and network already hand to
                  every site you visit.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <ActionButton onClick={() => void begin(false)}>Start</ActionButton>
                  <ActionButton variant="ghost" onClick={() => void begin(true)}>
                    Show everything at once
                  </ActionButton>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {visible.map((seg, i) => {
                  const typing = !instant && i === pos.seg && seg.kind === "line";
                  switch (seg.kind) {
                    case "act":
                      return <ActLabel key={seg.key} index={seg.index} title={seg.title} />;
                    case "line":
                      return <ClaimLine key={seg.key} claim={seg.claim} chars={typing ? pos.chars : undefined} />;
                    case "memory":
                      return <MemoryPanel key={seg.key} state={memory} />;
                  }
                })}
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-muted-foreground/70">
          Inspired by{" "}
          <a
            href="https://github.com/Kuberwastaken/cookie"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-dashed underline-offset-4 hover:text-foreground"
          >
            I didn&apos;t set a cookie
          </a>{" "}
          by Kuber Mehta.
        </p>
      </div>
    </Panel>
  );
}
