import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ActionButton({
  variant = "solid",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-8 cursor-pointer items-center rounded-lg px-3 font-mono text-xs transition-colors disabled:cursor-wait disabled:opacity-60",
        variant === "solid"
          ? "border border-border bg-foreground text-background hover:bg-foreground/85"
          : "border border-dashed border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="cookie-reveal font-mono text-xs leading-relaxed text-muted-foreground">{children}</p>;
}

export function ActLabel({ index, title }: { index: number; title: string }) {
  return (
    <div className="cookie-reveal flex items-center gap-3 pt-5 pb-1 font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
      <span>
        act {String(index).padStart(2, "0")} — {title}
      </span>
      <span aria-hidden="true" className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  );
}
