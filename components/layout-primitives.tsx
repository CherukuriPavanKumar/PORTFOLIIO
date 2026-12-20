import React from "react";
import { cn } from "@/lib/utils";

export function DotPatternBanner() {
  return (
    <div className="select-none">
      <div className="overflow-hidden p-3.5">
        <div className="h-full min-h-[56px] w-full bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center px-[5px] sm:min-h-[72px] [--pattern-foreground:color-mix(in_oklab,var(--color-zinc-400)_60%,transparent)] dark:[--pattern-foreground:color-mix(in_oklab,var(--color-zinc-600)_60%,transparent)]" />
      </div>
    </div>
  );
}

export function HatchSeparator() {
  return (
    <div
      aria-hidden="true"
      className="h-5 w-full bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:color-mix(in_oklab,var(--color-edge)_45%,transparent)]"
    />
  );
}

export function PageTopHatch() {
  return (
    <div
      aria-hidden="true"
      className="my-2 h-5 w-full bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:color-mix(in_oklab,var(--color-edge)_45%,transparent)]"
    />
  );
}

export function Panel({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      data-slot="panel"
      className={cn(className)}
      {...props}
    />
  );
}

export function PanelHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      data-slot="panel-header"
      className={cn("px-4 py-0.5", className)}
      {...props}
    />
  );
}

export function PanelTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      data-slot="panel-title"
      className={cn("font-pixel text-3xl font-semibold", className)}
      {...props}
    />
  );
}

export function PanelBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="panel-body"
      className={cn("px-4 py-3.5", className)}
      {...props}
    />
  );
}

/** The PK monogram, drawn in currentColor so it follows the theme. */
export function PkMarkSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="26 26 650 354"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path fillRule="evenodd" d="M 268 26 L 26 26 L 26 380 L 124 380 L 124 260 L 126 258 L 268 258 L 269 218 L 271 216 L 320 216 L 320 70 L 270 70 Z M 124 111 L 126 109 L 217 109 L 219 117 L 218 177 L 126 178 L 124 176 Z" />
      <path fillRule="evenodd" d="M 358 26 L 358 380 L 457 380 L 457 261 L 460 258 L 478 259 L 479 296 L 523 297 L 524 339 L 571 340 L 572 380 L 676 379 L 676 297 L 621 297 L 619 295 L 619 237 L 570 237 L 568 235 L 568 169 L 619 168 L 619 113 L 621 111 L 676 110 L 676 26 L 572 26 L 571 69 L 524 71 L 524 113 L 522 115 L 479 115 L 479 157 L 476 160 L 460 160 L 457 158 L 457 26 Z" />
    </svg>
  );
}
