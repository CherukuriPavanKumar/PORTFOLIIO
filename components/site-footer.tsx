"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { DotPatternBanner } from "@/components/layout-primitives";
import { PixelCat } from "@/components/pixel-cat";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const pathname = usePathname();
  const contentWidth = pathname === "/" ? "md:max-w-3xl" : "md:max-w-4xl";

  return (
    <footer className="max-w-screen overflow-x-hidden px-2">
      <div
        data-footer-width
        className={cn(
          "relative mx-auto border-t border-edge/60 pt-0.5",
          contentWidth
        )}
      >
        <div className="flex items-center justify-between px-4 py-1.5">
          <div className="mt-2 flex flex-col gap-0.5 leading-none">
            <span className="font-mono text-[12px] text-muted-foreground">
              © 2026 Pavan Kumar
            </span>
            <span className="font-mono text-[12px] text-muted-foreground">
              Built with love, LLMs and Coffee
            </span>
          </div>
          <div className="relative size-20 shrink-0 self-end">
            <PixelCat size={80} />
          </div>
        </div>
      </div>

      <div data-footer-width className={cn("mx-auto", contentWidth)}>
        <DotPatternBanner />
      </div>

      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="h-[2px]" />
      </div>
    </footer>
  );
}
