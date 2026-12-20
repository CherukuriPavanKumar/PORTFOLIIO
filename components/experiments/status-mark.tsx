import { cn } from "@/lib/utils";
import { STATUS_META, type ExplorationStatus } from "@/lib/data/experiments";

/**
 * A small pie that fills as an interest moves from horizon (empty, dashed)
 * to building (solid). Purely visual; the label carries the meaning.
 */
export function StatusGlyph({
  status,
  className,
}: {
  status: ExplorationStatus;
  className?: string;
}) {
  const { level } = STATUS_META[status];

  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={cn("size-3 shrink-0 text-foreground/80", className)}
    >
      <circle
        cx="6"
        cy="6"
        r="4.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray={level === 0 ? "1.6 1.4" : undefined}
        className={level === 0 ? "opacity-60" : undefined}
      />
      {level === 1 && <path d="M6 6V1.25A4.75 4.75 0 0 1 10.75 6Z" fill="currentColor" />}
      {level === 2 && <path d="M6 1.25A4.75 4.75 0 0 1 6 10.75Z" fill="currentColor" />}
      {level === 3 && <circle cx="6" cy="6" r="4.75" fill="currentColor" />}
    </svg>
  );
}

export function StatusMark({
  status,
  className,
}: {
  status: ExplorationStatus;
  className?: string;
}) {
  const meta = STATUS_META[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground",
        className
      )}
      title={meta.description}
    >
      <StatusGlyph status={status} />
      <span>{meta.label}</span>
    </span>
  );
}
