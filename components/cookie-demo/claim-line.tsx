"use client";

import { useId, useState } from "react";
import type { Claim, Confidence } from "@/lib/cookie-demo/infer";
import { cn } from "@/lib/utils";

type Token = { text: string; em: boolean };

export function tokenize(text: string): Token[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*") && part.length > 2
        ? { text: part.slice(1, -1), em: true }
        : { text: part, em: false },
    );
}

export const plainLength = (text: string) => tokenize(text).reduce((n, t) => n + t.text.length, 0);
export const plainText = (text: string) => tokenize(text).map((t) => t.text).join("");

/** Renders *emphasis*, optionally cut off after `chars` characters (typing). */
export function RichText({ text, chars }: { text: string; chars?: number }) {
  let budget = chars ?? Infinity;
  const nodes = [];
  for (const [i, t] of tokenize(text).entries()) {
    if (budget <= 0) break;
    const shown = t.text.slice(0, budget);
    budget -= t.text.length;
    nodes.push(
      t.em ? (
        <em key={i} className="text-foreground italic">
          {shown}
        </em>
      ) : (
        <span key={i}>{shown}</span>
      ),
    );
  }
  return <>{nodes}</>;
}

const CONFIDENCE_LABEL: Record<Confidence, string> = {
  certain: "certain — read directly from an API",
  likely: "likely — inferred from corroborating signals",
  approximate: "approximate — derived from imprecise data",
  unknown: "unknown — not enough information",
};

const CONFIDENCE_MARK: Record<Confidence, string> = {
  certain: "●",
  likely: "◐",
  approximate: "◌",
  unknown: "○",
};

export function ConfidenceTag({ value }: { value: Confidence }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground" title={CONFIDENCE_LABEL[value]}>
      <span aria-hidden="true">{CONFIDENCE_MARK[value]}</span>
      {value}
    </span>
  );
}

export function ClaimLine({
  claim,
  chars,
  className,
}: {
  claim: Claim;
  /** Characters revealed so far; undefined = fully shown. */
  chars?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const done = chars === undefined || chars >= plainLength(claim.text);

  return (
    <div className={cn("cookie-line", className)}>
      <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
        {/* Screen readers get the whole sentence once; the typed copy is visual only. */}
        <span className="sr-only">{plainText(claim.text)}</span>
        <span aria-hidden="true">
          <RichText text={claim.text} chars={chars} />
          {!done && <span className="cookie-caret" />}
        </span>
        {done && claim.how && (
          <>
            {" "}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={drawerId}
              onClick={() => setOpen((v) => !v)}
              className="cursor-pointer align-baseline font-mono text-xs text-muted-foreground underline decoration-dashed underline-offset-4 transition-colors hover:text-foreground"
            >
              {open ? "hide" : "how?"}
            </button>
            {claim.confidence && (
              <span className="ml-2 align-baseline">
                <ConfidenceTag value={claim.confidence} />
              </span>
            )}
          </>
        )}
      </p>

      {done && claim.how && open && (
        <div
          id={drawerId}
          className="cookie-reveal mt-2 mb-1 rounded-md border border-dashed border-border px-3 py-2.5 font-mono text-xs leading-relaxed"
        >
          <dl className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[7.5rem_1fr]">
            <dt className="text-muted-foreground/70">source</dt>
            <dd className="break-words text-foreground/90">{claim.how.source}</dd>
            <dt className="text-muted-foreground/70">observed</dt>
            <dd className="break-words text-foreground/90">
              <code>{claim.how.observed}</code>
            </dd>
            <dt className="text-muted-foreground/70">inference</dt>
            <dd className="text-muted-foreground">{claim.how.reasoning}</dd>
            {claim.confidence && (
              <>
                <dt className="text-muted-foreground/70">confidence</dt>
                <dd>
                  <ConfidenceTag value={claim.confidence} />
                </dd>
              </>
            )}
            <dt className="text-muted-foreground/70">limits</dt>
            <dd className="text-muted-foreground">{claim.how.limits}</dd>
          </dl>
        </div>
      )}
    </div>
  );
}
