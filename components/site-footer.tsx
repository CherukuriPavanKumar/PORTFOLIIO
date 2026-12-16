import React from "react";
import { Crosshair, DotPatternBanner } from "@/components/layout-primitives";
import { PixelCat } from "@/components/pixel-cat";

export function SiteFooter() {
  return (
    <footer className="max-w-screen overflow-x-hidden px-2">
      <div className="screen-line-before screen-line-after relative mx-auto border-x border-edge pt-0.5 md:max-w-3xl">
        <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2">
          <Crosshair />
        </div>
        <div className="absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2">
          <Crosshair />
        </div>

        <div className="flex items-center justify-between px-4 py-1.5">
          <div className="mt-2 flex flex-col gap-0.5 leading-none">
            <span className="font-mono text-[12px] text-muted-foreground">
              © 2026 JDhruv14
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

      <div className="mx-auto md:max-w-3xl">
        <DotPatternBanner />
      </div>

      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="h-[2px]" />
      </div>
    </footer>
  );
}
