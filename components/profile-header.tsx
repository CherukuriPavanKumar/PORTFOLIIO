"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Crosshair } from "@/components/layout-primitives";
import { FALLBACK_WAKATIME, USER } from "@/lib/data/profile";
import { playClickSound } from "@/lib/sound";

interface WakaTimeStatus {
  isOnline: boolean;
  todayText: string | null;
  todaySeconds: number;
}

export function ProfileHeader({
  initialVisitorCount = USER.initialVisitorCount,
}: {
  initialVisitorCount?: number;
}) {
  const [altPfp, setAltPfp] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [pfpTooltip, setPfpTooltip] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(
    initialVisitorCount
  );
  const [wakatime, setWakatime] = useState<WakaTimeStatus | null>(null);
  const timersRef = useRef<number[]>([]);
  const lockingRef = useRef(false);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const res = await fetch("/r/c8f1", {
          method: "POST",
          credentials: "same-origin",
        });
        if (res.ok) {
          const data = await res.json();
          if (typeof data.count === "number") {
            setVisitorCount(data.count);
          }
        }
      } catch {
        // Keep initial count
      }
    };

    const timer = window.setTimeout(() => void fetchVisitors(), 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    const loadWaka = async () => {
      try {
        const res = await fetch("/r/w4a2");
        if (res.ok) {
          const data = await res.json();
          if (active) setWakatime(data);
          return;
        }
      } catch {
        // fallback below
      }
      if (active) setWakatime(FALLBACK_WAKATIME);
    };

    void loadWaka();
    const interval = window.setInterval(() => void loadWaka(), 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const toggleAvatar = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    playClickSound(0.5);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAltPfp((prev) => !prev);
      return;
    }
    if (lockingRef.current) return;
    lockingRef.current = true;
    setGlitching(true);
    const t1 = window.setTimeout(() => {
      setAltPfp((prev) => !prev);
    }, 200);
    const t2 = window.setTimeout(() => {
      setGlitching(false);
      lockingRef.current = false;
      timersRef.current = [];
    }, 520);
    timersRef.current = [t1, t2];
  }, []);

  useEffect(() => {
    const onEvent = () => toggleAvatar();
    window.addEventListener("portfolio:toggle-avatar", onEvent);
    return () => {
      for (const t of timersRef.current) window.clearTimeout(t);
      timersRef.current = [];
      lockingRef.current = false;
      window.removeEventListener("portfolio:toggle-avatar", onEvent);
    };
  }, [toggleAvatar]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setTaglineIdx((prev) =>
        prev === USER.taglines.length - 1 ? 0 : prev + 1
      );
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  const currentSrc = altPfp ? "/pfp2.png" : "/pfp1.png";
  const currentTagline = USER.taglines[taglineIdx];
  const isOnline = !!wakatime?.isOnline;

  return (
    <div className="screen-line-after flex border-x border-edge">
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
        <Crosshair />
      </div>
      <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
        <Crosshair />
      </div>

      <div className="w-[33%] shrink-0 p-2.5 sm:w-auto sm:shrink-0 sm:px-5 sm:py-3.5">
        <div className="aspect-square h-auto w-full rounded-[12px] border border-border p-[4px] transition duration-300 hover:brightness-90 sm:size-32">
          <div
            data-glitching={glitching ? "true" : "false"}
            className="avatar-glitch relative aspect-square h-auto w-full overflow-hidden rounded-[8px]"
          >
            <div className="avatar-glitch__trigger h-full w-full">
              <div
                className="relative aspect-square h-auto w-full cursor-pointer"
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-expanded={previewOpen}
                onClick={() => setPreviewOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPreviewOpen(true);
                  }
                }}
              >
                <img
                  alt={`${USER.displayName}'s avatar`}
                  src={currentSrc}
                  className="select-none rounded-[8px] object-cover absolute inset-0 h-full w-full"
                />
              </div>
            </div>
            <span
              aria-hidden="true"
              className="avatar-glitch__scanlines pointer-events-none absolute inset-0 rounded-[8px]"
            />
            <span
              aria-hidden="true"
              className="avatar-glitch__rgb pointer-events-none absolute inset-0 rounded-[8px]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1 py-2.5 pr-3 pl-1 sm:py-3.5 sm:pr-5 sm:pl-2">
        <div className="mb-1 flex items-center justify-between">
          <div
            className="relative"
            onMouseEnter={() => setPfpTooltip(true)}
            onMouseLeave={() => setPfpTooltip(false)}
          >
            <button
              type="button"
              onClick={toggleAvatar}
              aria-label="Toggle pfp"
              style={{
                transformOrigin: "center",
                transform: altPfp ? "scaleX(-1)" : "scaleX(1)",
                transition: "transform 120ms ease-in-out",
              }}
              className="inline-flex size-5 shrink-0 items-center justify-center rounded-md text-zinc-500 outline-none hover:bg-accent hover:text-accent-foreground active:scale-75 dark:text-zinc-400 dark:hover:bg-accent/50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                <path d="M12 3l0 18" />
                <path d="M12 9l4.65 -4.65" />
                <path d="M12 14.3l7.37 -7.37" />
                <path d="M12 19.6l8.85 -8.85" />
              </svg>
            </button>
            {pfpTooltip && (
              <div
                role="tooltip"
                className="pointer-events-none absolute top-full left-0 z-40 mt-2 flex items-center gap-3 rounded-lg bg-foreground py-1 pr-2 pl-3 text-xs font-medium whitespace-nowrap text-background shadow-md max-sm:hidden [@media(hover:none)]:hidden"
              >
                <span>Toggle Avatar</span>
                <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-background/15 px-1 font-sans text-[12px] text-background">
                  P
                </kbd>
              </div>
            )}
          </div>

          <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3.5"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
              <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
            </svg>
            <span className="tabular-nums">
              {visitorCount !== null ? visitorCount.toLocaleString("en-US") : "—"}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2 pb-1">
          <h1 className="font-pixel text-xl leading-none font-black sm:text-3xl">
            {USER.displayName}
          </h1>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="size-4.5 text-info select-none"
            aria-label="Verified"
          >
            <path
              fill="currentColor"
              d="M24 12a4.454 4.454 0 0 0-2.564-3.91 4.437 4.437 0 0 0-.948-4.578 4.436 4.436 0 0 0-4.577-.948A4.44 4.44 0 0 0 12 0a4.423 4.423 0 0 0-3.9 2.564 4.434 4.434 0 0 0-2.43-.178 4.425 4.425 0 0 0-2.158 1.126 4.42 4.42 0 0 0-1.12 2.156 4.42 4.42 0 0 0 .183 2.421A4.456 4.456 0 0 0 0 12a4.465 4.465 0 0 0 2.576 3.91 4.433 4.433 0 0 0 .936 4.577 4.459 4.459 0 0 0 4.577.95A4.454 4.454 0 0 0 12 24a4.439 4.439 0 0 0 3.91-2.563 4.26 4.26 0 0 0 5.526-5.526A4.453 4.453 0 0 0 24 12Zm-13.709 4.917-4.38-4.378 1.652-1.663 2.646 2.646L15.83 7.4l1.72 1.591-7.258 7.926Z"
            />
          </svg>
        </div>

        <p className="font-mono text-sm leading-snug text-balance text-muted-foreground">
          <span className="inline-flex min-h-5 min-w-[18ch] overflow-hidden font-normal text-muted-foreground">
            <span
              key={currentTagline}
              className="whitespace-pre-wrap inline-block"
              aria-label={currentTagline}
            >
              <span className="sr-only">{currentTagline}</span>
              {Array.from(currentTagline).map((char, idx) => (
                <span
                  key={`${currentTagline}-${idx}`}
                  aria-hidden="true"
                  className="animate-blur-in-up inline-block whitespace-pre"
                  style={{ animationDelay: `${idx * 22}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        </p>

        <span
          className="flex min-h-4 items-center gap-1.5 font-mono text-xs text-muted-foreground"
          aria-live="polite"
        >
          {isOnline ? (
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
            </span>
          ) : (
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
          )}
          <span>
            {wakatime
              ? isOnline
                ? "Coding · Cooking something"
                : "Idle · Currently sleeping"
              : "Checking activity..."}
          </span>
        </span>
      </div>

      {previewOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image Preview"
            className="fixed top-1/2 left-1/2 z-50 w-[min(90vw,380px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-card shadow-popover ring ring-border"
          >
            <h2 className="sr-only">Image Preview</h2>
            <p className="sr-only">
              Full-screen image preview with shared layout animation
            </p>
            <div className="relative aspect-square w-full bg-white">
              <img
                src={currentSrc}
                alt={`${USER.displayName}'s avatar`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close dialog"
                className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
