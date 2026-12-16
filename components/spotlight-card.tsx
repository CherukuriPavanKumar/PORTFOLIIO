"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={cn(
        "group/card relative flex flex-col gap-1 overflow-hidden rounded-xl border border-dashed border-border bg-background/50 p-2 shadow-xs transition-all hover:bg-accent/50",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={
          hovering
            ? {
                background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, var(--color-foreground, #fff) 0%, transparent 70%)`,
                opacity: 0.04,
              }
            : { opacity: 0 }
        }
      />
      <div className="relative flex flex-1 flex-col gap-1">{children}</div>
    </div>
  );
}
