"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./hobbies.module.css";

/**
 * The interactive frame around each illustration. It is the page's only
 * client code: it flips `data-playing` for one short sequence on hover
 * (mouse), tap/click, or keyboard focus/Enter, and counts plays so stages
 * like badminton can alternate sides. The illustration itself stays a
 * server-rendered SVG passed in as children.
 */
export function Stage({
  label,
  duration,
  counter,
  className,
  children,
}: {
  /** Accessible name, e.g. "Play the boxing animation". */
  label: string;
  /** Length of the play sequence in ms. */
  duration: number;
  /** Optional running count shown in the corner, e.g. "rally". */
  counter?: string;
  className?: string;
  children: ReactNode;
}) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const play = () => {
    setPlays((n) => n + 1);
    setPlaying(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(false), duration);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      aria-label={label}
      onClick={play}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !playing) play();
      }}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible") && !playing) play();
      }}
      data-playing={playing}
      data-side={plays % 2}
      className={cn(
        styles.stage,
        "relative block w-full cursor-pointer overflow-hidden rounded-md border border-dashed bg-background/40 text-foreground transition-colors outline-none hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none",
        className
      )}
    >
      {/* re-keyed per play so every trigger restarts its sequence cleanly */}
      <span key={plays} className="block h-full w-full">
        {children}
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-3 font-mono text-[11px] text-muted-foreground/60"
      >
        <span className="[@media(hover:hover)]:hidden">tap to play</span>
        <span className="hidden [@media(hover:hover)]:inline">hover to play</span>
      </span>

      {counter && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-2 font-mono text-[11px] text-muted-foreground/60 tabular-nums"
        >
          {counter} {String(plays).padStart(2, "0")}
        </span>
      )}
    </button>
  );
}
