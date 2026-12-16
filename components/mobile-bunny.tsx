"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Mood = "idle" | "surprised" | "happy" | "squeeze";

const SIZES = { small: 32, medium: 52, large: 80 };

export function MobileBunny({
  size = "small",
  color = "currentColor",
  className,
  interactive = true,
  onClick,
}: {
  size?: "small" | "medium" | "large";
  color?: string;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}) {
  const [entered, setEntered] = useState(false);
  const [perking, setPerking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const perkTimer = useRef<number | undefined>(undefined);
  const moodTimer = useRef<number | undefined>(undefined);
  const px = SIZES[size];

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const schedule = () => {
      perkTimer.current = window.setTimeout(() => {
        setPerking(true);
        window.setTimeout(() => setPerking(false), 900);
        schedule();
      }, 6000 + 8000 * Math.random());
    };
    schedule();
    return () => window.clearTimeout(perkTimer.current);
  }, []);

  useEffect(() => () => window.clearTimeout(moodTimer.current), []);

  const handleClick = useCallback(() => {
    onClick?.();
    if (!interactive) return;
    const moods: Mood[] = ["surprised", "happy", "squeeze"];
    const pool = mood === "idle" ? moods : moods.filter((m) => m !== mood);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? "happy";
    setMood(next);
    window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood("idle"), 800);
  }, [interactive, onClick, mood]);

  const leftEarCls = entered
    ? `cb-ear-l-idle${perking || mood !== "idle" ? " cb-ear-perk" : ""}`
    : "cb-ear-l-enter";
  const rightEarCls = entered
    ? `cb-ear-r-idle${perking || mood !== "idle" ? " cb-ear-perk" : ""}`
    : "cb-ear-r-enter";
  const eyeRadius = px < 40 ? 1.4 : 1.6;

  let leftEye: React.ReactNode;
  let rightEye: React.ReactNode;
  let nose: React.ReactNode;

  if (mood === "surprised") {
    leftEye = (
      <circle
        cx="11"
        cy="24"
        r={eyeRadius + 0.4}
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        className="cb-pop"
      />
    );
    rightEye = (
      <circle
        cx="21"
        cy="24"
        r={eyeRadius + 0.4}
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        className="cb-pop"
      />
    );
    nose = <circle cx="16" cy="28" r="0.8" fill={color} className="cb-pop" />;
  } else if (mood === "happy") {
    leftEye = (
      <path
        d="M9.5 24.5 L11 23 L12.5 24.5"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        className="cb-pop"
      />
    );
    rightEye = (
      <path
        d="M19.5 24.5 L21 23 L22.5 24.5"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        className="cb-pop"
      />
    );
    nose = <circle cx="16" cy="27.5" r="0.6" fill={color} />;
  } else if (mood === "squeeze") {
    leftEye = (
      <g className="cb-pop">
        <line
          x1="9.5"
          y1="23"
          x2="12.5"
          y2="25"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="9.5"
          y1="25"
          x2="12.5"
          y2="23"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    );
    rightEye = (
      <g className="cb-pop">
        <line
          x1="19.5"
          y1="23"
          x2="22.5"
          y2="25"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="19.5"
          y1="25"
          x2="22.5"
          y2="23"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    );
    nose = (
      <line
        x1="15"
        y1="27.5"
        x2="17"
        y2="27.5"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        className="cb-pop"
      />
    );
  } else {
    const eyeCls = entered ? "cb-eye-idle" : "cb-eye-enter";
    leftEye = <circle className={eyeCls} cx="11" cy="24" r={eyeRadius} fill={color} />;
    rightEye = <circle className={eyeCls} cx="21" cy="24" r={eyeRadius} fill={color} />;
    nose = <circle cx="16" cy="27.5" r="0.5" fill={color} />;
  }

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center select-none",
        interactive && "cursor-pointer transition-transform active:scale-95",
        className
      )}
      onClick={handleClick}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <style>{`
          @keyframes cbEnterEar {
            0% { opacity:0; transform:translateY(4px) scale(0.7); }
            100% { opacity:1; transform:translateY(0) scale(1); }
          }
          @keyframes cbEnterEye {
            0% { opacity:0; transform:scale(0); }
            100% { opacity:1; transform:scale(1); }
          }
          @keyframes cbLeftEar {
            0%,10% { transform:rotate(0deg); }
            13% { transform:rotate(-10deg); }
            18%,40% { transform:rotate(0deg); }
            44% { transform:rotate(-14deg); }
            50%,100% { transform:rotate(0deg); }
          }
          @keyframes cbRightEar {
            0%,10% { transform:rotate(0deg); }
            13% { transform:rotate(8deg); }
            18%,40% { transform:rotate(0deg); }
            44% { transform:rotate(12deg); }
            50%,70% { transform:rotate(0deg); }
            74% { transform:rotate(9deg); }
            80%,100% { transform:rotate(0deg); }
          }
          @keyframes cbEyeMove {
            0%,10% { transform:translate(0,0); }
            14%,22% { transform:translate(1px,0); }
            26%,28% { transform:translate(0,0) scaleY(0.1); }
            32%,44% { transform:translate(-0.8px,-0.5px); }
            50%,52% { transform:translate(0,0) scaleY(0.1); }
            56%,70% { transform:translate(0,0); }
            74%,84% { transform:translate(0.6px,0.4px); }
            90%,100% { transform:translate(0,0); }
          }
          @keyframes cbPerkL {
            0% { transform:rotate(0) translateY(0); }
            15% { transform:rotate(-20deg) translateY(-2px); }
            100% { transform:rotate(0) translateY(0); }
          }
          @keyframes cbPerkR {
            0% { transform:rotate(0) translateY(0); }
            15% { transform:rotate(20deg) translateY(-2px); }
            100% { transform:rotate(0) translateY(0); }
          }
          @keyframes cbPop {
            0% { transform:scale(0.5); opacity:0; }
            50% { transform:scale(1.2); opacity:1; }
            100% { transform:scale(1); opacity:1; }
          }
          .cb-ear-l-enter { opacity:0; animation: cbEnterEar 0.3s ease-out 0.05s forwards, cbLeftEar 5s ease-in-out 0.35s infinite; transform-origin: bottom center; transform-box: fill-box; }
          .cb-ear-r-enter { opacity:0; animation: cbEnterEar 0.3s ease-out 0.1s forwards, cbRightEar 5s ease-in-out 0.4s infinite; transform-origin: bottom center; transform-box: fill-box; }
          .cb-ear-l-idle { animation: cbLeftEar 5s ease-in-out infinite; transform-origin: bottom center; transform-box: fill-box; }
          .cb-ear-r-idle { animation: cbRightEar 5s ease-in-out infinite; transform-origin: bottom center; transform-box: fill-box; }
          .cb-ear-l-idle.cb-ear-perk { animation: cbPerkL 0.6s ease-out, cbLeftEar 5s ease-in-out 0.6s infinite; }
          .cb-ear-r-idle.cb-ear-perk { animation: cbPerkR 0.6s ease-out, cbRightEar 5s ease-in-out 0.6s infinite; }
          .cb-eye-enter { opacity:0; animation: cbEnterEye 0.3s ease-out 0.3s forwards, cbEyeMove 5s ease-in-out 0.6s infinite; transform-origin: center; transform-box: fill-box; }
          .cb-eye-idle { animation: cbEyeMove 5s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
          .cb-pop { animation: cbPop 0.3s ease-out forwards; transform-origin: center; transform-box: fill-box; }
        `}</style>
        <path
          className={leftEarCls}
          d="M7 14 C7 14, 7 5, 10 3 C12 1.5, 13 5, 13 14"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className={rightEarCls}
          d="M19 14 C19 14, 19 5, 22 3 C24 1.5, 25 5, 25 14"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M6 18 C4 20, 4 26, 8 29"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M26 18 C28 20, 28 26, 24 29"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        {leftEye}
        {rightEye}
        {nose}
      </svg>
    </div>
  );
}
