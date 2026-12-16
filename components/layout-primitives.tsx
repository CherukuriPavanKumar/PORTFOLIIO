import React, { useId } from "react";
import { cn } from "@/lib/utils";

export function Crosshair() {
  return (
    <div className="relative flex size-3 items-center justify-center">
      <div className="absolute h-px w-full bg-zinc-300 dark:bg-zinc-500" />
      <div className="absolute h-full w-px bg-zinc-300 dark:bg-zinc-500" />
    </div>
  );
}

export function DotPatternBanner() {
  return (
    <div className="border-x border-edge select-none screen-line-before screen-line-after before:-top-px after:-bottom-px">
      <div className="overflow-hidden p-3.5">
        <div className="h-full min-h-[56px] w-full bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center px-[5px] sm:min-h-[72px] [--pattern-foreground:color-mix(in_oklab,var(--color-zinc-400)_60%,transparent)] dark:[--pattern-foreground:color-mix(in_oklab,var(--color-zinc-600)_60%,transparent)]" />
      </div>
    </div>
  );
}

export function HatchSeparator() {
  return (
    <div className="relative flex h-5 w-full border-x border-edge before:absolute before:left-[-100vw] before:-z-1 before:h-5 before:w-[200vw] before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:color-mix(in_oklab,var(--color-edge)_55%,transparent)]" />
  );
}

export function PageTopHatch() {
  return (
    <div className="screen-line-after relative h-8 px-2 before:absolute before:left-[-100vw] before:-z-1 before:h-full before:w-[200vw] before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]" />
  );
}

export function Panel({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      data-slot="panel"
      className={cn("screen-line-before screen-line-after border-x border-edge", className)}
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
      className={cn("screen-line-after px-4 py-0.5", className)}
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

export function DjMarkSvg({ className }: { className?: string }) {
  const maskId = `app-icon-mask-${useId().replace(/:/g, "")}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 366 366"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <mask id={maskId}>
        <rect width="100%" height="100%" fill="black" />
        <path
          d="M0 0 C30.03 0 60.06 0 91 0 C91 7.92 91 15.84 91 24 C98.92 24 106.84 24 115 24 C115 30.6 115 37.2 115 44 C121.93 44 128.86 44 136 44 C136 74.03 136 104.06 136 135 C129.07 135 122.14 135 115 135 C115.01160156 136.57652344 115.02320313 138.15304688 115.03515625 139.77734375 C115.04453243 141.83072799 115.05363282 143.8841135 115.0625 145.9375 C115.07087891 146.97841797 115.07925781 148.01933594 115.08789062 149.09179688 C115.09111328 150.08115234 115.09433594 151.07050781 115.09765625 152.08984375 C115.10289307 153.00628662 115.10812988 153.92272949 115.11352539 154.86694336 C115 157 115 157 114 158 C112.29227642 158.08713831 110.58101351 158.10700007 108.87109375 158.09765625 C107.93966553 158.09515869 107.0082373 158.09266113 106.04858398 158.09008789 C104.85692627 158.08098389 103.66526855 158.07187988 102.4375 158.0625 C98.663125 158.041875 94.88875 158.02125 91 158 C91 165.59 91 173.18 91 181 C60.97 181 30.94 181 0 181 C0 121.27 0 61.54 0 0 Z"
          fill="white"
          transform="translate(48,91)"
        />
        <path
          d="M0 0 C15.18 0 30.36 0 46 0 C46 52.47 46 104.94 46 159 C38.74 159 31.48 159 24 159 C24 166.59 24 174.18 24 182 C0.9 182 -22.2 182 -46 182 C-46 174.41 -46 166.82 -46 159 C-53.26 159 -60.52 159 -68 159 C-68 144.15 -68 129.3 -68 114 C-60.08 114 -52.16 114 -44 114 C-44 121.26 -44 128.52 -44 136 C-29.48 136 -14.96 136 0 136 C0 91.12 0 46.24 0 0 Z"
          fill="white"
          transform="translate(275,90)"
        />
        <path
          d="M0 0 C15.18 0 30.36 0 46 0 C46 30.03 46 60.06 46 91 C30.82 91 15.64 91 0 91 C0 60.97 0 30.94 0 0 Z"
          fill="black"
          transform="translate(93,135)"
        />
      </mask>
      <g mask={`url(#${maskId})`}>
        <rect width="100%" height="100%" fill="currentColor" />
      </g>
    </svg>
  );
}
