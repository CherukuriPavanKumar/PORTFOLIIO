"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { playCatChirp } from "@/lib/sound";

type CatState = "sleeping" | "waking" | "alert" | "blinking" | "pawing";

const PIXEL_CAT_CSS = `
.pixel-cat-root{cursor:pointer;user-select:none;position:relative;overflow:hidden;flex-shrink:0;contain:layout paint}
.pixel-cat-img-wrap{position:relative;width:100%;height:100%}
.pixel-cat-root img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:bottom center;transition:opacity .25s ease-out}
.pixel-cat-root img.pixel-cat-alert-img,.pixel-cat-root img.pixel-cat-blink-img{transition:none}
.pixel-cat-root img.pixel-cat-paw-img{transition:none}
.pixel-cat-root img.pixel-cat-paw-img{transform-origin:bottom center}
.pixel-cat-root.pixel-cat-pawing img.pixel-cat-paw-img{animation:pixel-cat-claw .35s ease-out}
@keyframes pixel-cat-claw{0%{transform:scale(1)}25%{transform:scale(1.06)}50%{transform:scale(1.1)}75%{transform:scale(1.04)}100%{transform:scale(1)}}
.pixel-cat-zz{position:absolute;top:26%;left:45%;right:auto;pointer-events:none;transform-origin:center bottom;transition:opacity .2s ease-out}
.pixel-cat-zz.pixel-cat-zz-fade{opacity:0}
.pixel-cat-z1,.pixel-cat-z2,.pixel-cat-z3{position:absolute;font-weight:bold;left:0;bottom:0}
@keyframes pixel-cat-float-z1{0%{opacity:0;transform:translateY(0) scale(.7)}25%{opacity:.7}100%{opacity:0;transform:translateY(-6px) scale(1)}}
@keyframes pixel-cat-float-z2{0%{opacity:0;transform:translateY(0) scale(.7)}25%{opacity:.6}100%{opacity:0;transform:translateY(-8px) scale(1)}}
@keyframes pixel-cat-float-z3{0%{opacity:0;transform:translateY(0) scale(.7)}25%{opacity:.5}100%{opacity:0;transform:translateY(-10px) scale(1)}}
.pixel-cat-z1{animation:pixel-cat-float-z1 2.2s ease-in-out infinite}
.pixel-cat-z2{animation:pixel-cat-float-z2 2.2s ease-in-out .4s infinite}
.pixel-cat-z3{animation:pixel-cat-float-z3 2.2s ease-in-out .8s infinite}
`;

export function PixelCat({
  size = 80,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const [catState, setCatState] = useState<CatState>("sleeping");
  const [hovered, setHovered] = useState(false);
  const [pawLocked, setPawLocked] = useState(false);
  const hoveredRef = useRef(hovered);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    if (hovered && !pawLocked) {
      if (catState === "alert") {
        const t = window.setTimeout(
          () => setCatState("blinking"),
          1500 + 2500 * Math.random()
        );
        return () => window.clearTimeout(t);
      }
      if (catState === "blinking") {
        const t = window.setTimeout(
          () => setCatState("alert"),
          220 + 100 * Math.random()
        );
        return () => window.clearTimeout(t);
      }
    }
    if (catState === "waking") {
      const t = window.setTimeout(() => setCatState("alert"), 220);
      return () => window.clearTimeout(t);
    }
  }, [hovered, pawLocked, catState]);

  const handlePaw = useCallback(() => {
    if (pawLocked) return;
    setPawLocked(true);
    setCatState("pawing");
    playCatChirp();
    window.setTimeout(() => {
      setPawLocked(false);
      setCatState(hoveredRef.current ? "alert" : "sleeping");
    }, 350);
  }, [pawLocked]);

  const isWaking = catState === "waking";
  const showSleep = catState === "sleeping" || isWaking;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PIXEL_CAT_CSS }} />
      <div
        className={`pixel-cat-root ${catState === "pawing" ? "pixel-cat-pawing" : ""} ${className}`.trim()}
        style={{ width: size, height: size }}
        onClick={handlePaw}
        onMouseEnter={() => {
          setHovered(true);
          if (catState === "sleeping") {
            setCatState("waking");
          } else if (catState !== "pawing") {
            setCatState("alert");
          }
        }}
        onMouseLeave={() => {
          setHovered(false);
          if (!pawLocked) {
            setCatState("sleeping");
          }
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handlePaw();
          }
        }}
        aria-label="Pixel art cat"
      >
        {showSleep && (
          <div className={`pixel-cat-zz ${isWaking ? "pixel-cat-zz-fade" : ""}`}>
            <span
              className="pixel-cat-z1"
              style={{ fontSize: 0.09 * size, color: "currentColor", opacity: 0.7 }}
            >
              z
            </span>
            <span
              className="pixel-cat-z2"
              style={{
                fontSize: 0.095 * size,
                left: 0.04 * size,
                bottom: 0.01 * size,
                color: "currentColor",
                opacity: 0.6,
              }}
            >
              z
            </span>
            <span
              className="pixel-cat-z3"
              style={{
                fontSize: 0.1 * size,
                left: 0.08 * size,
                bottom: 0.02 * size,
                color: "currentColor",
                opacity: 0.5,
              }}
            >
              z
            </span>
          </div>
        )}
        <div className="pixel-cat-img-wrap">
          <img
            src="/images/cat/sleep.png"
            alt=""
            className="pixel-cat-sleep-img"
            style={{
              imageRendering: "pixelated",
              opacity: catState === "sleeping" ? 1 : 0,
              pointerEvents: "none",
            }}
          />
          <img
            src="/images/cat/alert.png"
            alt=""
            className="pixel-cat-alert-img"
            style={{
              imageRendering: "pixelated",
              opacity: catState === "waking" || catState === "alert" ? 1 : 0,
              pointerEvents: "none",
            }}
          />
          <img
            src="/images/cat/blink.png"
            alt=""
            className="pixel-cat-blink-img"
            style={{
              imageRendering: "pixelated",
              opacity: catState === "blinking" ? 1 : 0,
              pointerEvents: "none",
            }}
          />
          <img
            src="/images/cat/paw.png"
            alt=""
            className="pixel-cat-paw-img"
            style={{
              imageRendering: "pixelated",
              opacity: catState === "pawing" ? 1 : 0,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </>
  );
}
