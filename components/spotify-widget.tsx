"use client";

import React, { useEffect, useRef, useState } from "react";
import { FALLBACK_SPOTIFY } from "@/lib/data/profile";
import { playClickSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface SpotifyTrack {
  album?: string;
  albumImageUrl?: string;
  artist?: string;
  isPlaying?: boolean;
  playedAt?: string;
  songUrl?: string;
  title?: string;
}

function MarqueeText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const check = () => {
      window.requestAnimationFrame(() => {
        if (!containerRef.current) return;
        setOverflows(
          containerRef.current.scrollWidth >
            containerRef.current.clientWidth + 2
        );
      });
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      {overflows ? (
        <span
          className="inline-block whitespace-nowrap"
          style={{ animation: "marquee 9s linear infinite" }}
        >
          {text}
          <span className="ml-16">{text}</span>
        </span>
      ) : (
        <span className="block truncate">{text}</span>
      )}
    </div>
  );
}

function EqBars() {
  return (
    <div className="flex h-2.5 w-2.5 items-end gap-0.5" aria-hidden="true">
      <div className="h-full w-px animate-eq1 bg-green-500" />
      <div className="h-full w-px animate-eq2 bg-green-500" />
      <div className="h-full w-px animate-eq3 bg-green-500" />
    </div>
  );
}

function VinylDisc({
  albumImageUrl,
  isPlaying,
}: {
  albumImageUrl?: string;
  isPlaying?: boolean;
}) {
  const discRef = useRef<HTMLDivElement>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const imgSrc =
    albumImageUrl && failedUrl !== albumImageUrl
      ? albumImageUrl
      : "/images/spotify-circe.jpg";

  useEffect(() => {
    const el = discRef.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (isPlaying) {
      el.animate(
        [{ transform: "rotate(0turn)" }, { transform: "rotate(1turn)" }],
        { duration: 4000, iterations: Infinity, easing: "linear" }
      );
    } else {
      el.style.transform = "rotate(0turn)";
    }
  }, [isPlaying]);

  return (
    <div
      ref={discRef}
      className="relative h-16 w-16 shrink-0"
      aria-hidden="true"
    >
      {isPlaying && (
        <div className="absolute inset-0 animate-spotify-pulse rounded-full" />
      )}
      <div className="absolute inset-0 rounded-full bg-linear-to-br from-neutral-700 via-neutral-900 to-black shadow-xl" />
      <div className="absolute inset-[5px] overflow-hidden rounded-full">
        <img
          alt="Album art"
          loading="lazy"
          decoding="async"
          src={imgSrc}
          onError={() => {
            if (albumImageUrl && failedUrl !== albumImageUrl) {
              setFailedUrl(albumImageUrl);
            }
          }}
          className="object-cover absolute inset-0 h-full w-full"
        />
      </div>
      <div
        className="absolute inset-0 rounded-full opacity-30 mix-blend-screen"
        style={{
          background:
            "conic-gradient(transparent 0%, rgba(255, 255, 255, 0.1) 10%, transparent 20%, rgba(255, 255, 255, 0.05) 30%, transparent 40%, rgba(255, 255, 255, 0.12) 50%, transparent 60%, rgba(255, 255, 255, 0.08) 70%, transparent 80%, rgba(255, 255, 255, 0.05) 90%, transparent 100%)",
        }}
      />
      <div className="absolute inset-0 rounded-full ring-1 ring-black/50" />
      <div className="absolute inset-0 rounded-full bg-linear-to-tl from-transparent via-white/5 to-transparent" />
    </div>
  );
}

function SpotifySkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="h-2 w-20 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-3.5 w-40 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-2 w-28 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
      </div>
    </div>
  );
}

export function SpotifyWidget() {
  const [data, setData] = useState<SpotifyTrack | null>(null);
  const [lastKnown, setLastKnown] = useState<SpotifyTrack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchSpotify = async () => {
      try {
        const res = await fetch("/r/s9e3");
        if (res.ok) {
          const json: SpotifyTrack = await res.json();
          if (active) {
            setData(json);
            if (json.title) setLastKnown(json);
            setLoading(false);
          }
          return;
        }
      } catch {
        // Fallback below
      }
      if (active) {
        setData(FALLBACK_SPOTIFY);
        setLastKnown(FALLBACK_SPOTIFY);
        setLoading(false);
      }
    };

    const initTimer = window.setTimeout(() => void fetchSpotify(), 150);
    const poll = window.setInterval(() => void fetchSpotify(), 15000);
    return () => {
      active = false;
      window.clearTimeout(initTimer);
      window.clearInterval(poll);
    };
  }, []);

  if (loading) {
    return <SpotifySkeleton />;
  }

  const track = data?.title
    ? data
    : lastKnown
      ? { ...lastKnown, isPlaying: false }
      : data;

  const syncedTime = track?.playedAt
    ? new Date(track.playedAt).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const handleLinkClick = () => {
    playClickSound(0.35);
  };

  return (
    <div className="w-full">
      <div className="group flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm transition-all duration-300 hover:bg-neutral-50 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:bg-neutral-800">
        <VinylDisc
          albumImageUrl={track?.albumImageUrl}
          isPlaying={track?.isPlaying}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-1 leading-tight">
          <div className="flex items-center gap-1.5 text-xs leading-none text-muted-foreground transition-colors group-hover:text-foreground/80">
            {track?.isPlaying ? (
              <EqBars />
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
            )}
            <span className="font-mono">
              {track?.isPlaying
                ? "Now playing"
                : track?.title
                  ? "Last played"
                  : "Not listening"}
            </span>
          </div>

          {track?.songUrl && track.title ? (
            <a
              href={track.songUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link"
              onClick={handleLinkClick}
            >
              <MarqueeText
                text={track.title}
                className="text-[15px] leading-snug font-semibold group-hover/link:text-green-600 group-hover/link:underline dark:group-hover/link:text-green-400"
              />
            </a>
          ) : (
            <span className="truncate text-[15px] leading-snug font-semibold text-muted-foreground">
              Nothing playing
            </span>
          )}

          {track?.artist && (
            <MarqueeText
              text={track.artist}
              className="text-xs leading-none font-medium text-muted-foreground/80"
            />
          )}
        </div>

        {track?.songUrl && (
          <a
            href={track.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open in Spotify"
            onClick={handleLinkClick}
            className={cn(
              "shrink-0 transition-all duration-300 hover:scale-110",
              track.isPlaying
                ? "text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.3)]"
                : "text-neutral-400 hover:text-green-500 dark:text-neutral-500 dark:hover:text-green-400"
            )}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
          </a>
        )}
      </div>

      {!track?.isPlaying && syncedTime && (
        <div className="mt-1.5 pl-1 font-mono text-[10px] tracking-tight text-muted-foreground/50 uppercase">
          Synced {syncedTime}
        </div>
      )}
    </div>
  );
}
