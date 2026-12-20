"use client";

import { BACKEND_NAMES, type MemoryReport } from "@/lib/cookie-demo/memory";
import { list, type Claim } from "@/lib/cookie-demo/infer";
import { ClaimLine } from "./claim-line";
import { Note } from "./ui";

export type MemoryState =
  | { status: "checking" }
  | { status: "enabled"; report: MemoryReport }
  | { status: "returning"; report: MemoryReport };

const HOW_STORAGE = {
  source: "localStorage, sessionStorage, IndexedDB, Cache Storage, window.name",
  reasoning:
    "When you pressed start, this section wrote one random identifier, plus a visit counter, to five separate storage mechanisms. When some are cleared, the identifier is recovered from any copy that survived and the others are rewritten. That's the \"evercookie\" pattern. The identifier is random bytes: it contains nothing about you and never leaves this browser.",
  limits:
    "sessionStorage and window.name only last for the current tab, so they're expected to be empty after you close it. Storage can also be blocked, partitioned or cleared automatically by your browser.",
};

function storageClaims(state: Extract<MemoryState, { status: "enabled" | "returning" }>): Claim[] {
  const r = state.report;
  const out: Claim[] = [];
  const observed = `had a copy: ${r.hadCopy.join(", ") || "none"}; missing: ${r.missing.join(", ") || "none"}; holding a copy now: ${r.stored.join(", ") || "none"}`;

  if (state.status === "enabled") {
    out.push({
      id: "mem.enabled",
      text: r.stored.length
        ? `As far as I can tell, this is your first visit. So I just left a random identifier in *${r.stored.length} of ${BACKEND_NAMES.length}* places in this browser: ${list(r.stored)}. None of them is a cookie.`
        : "I tried, but this browser refused to keep the identifier anywhere. It's blocking storage, so it can't be recognised this way.",
      confidence: "certain",
      how: { ...HOW_STORAGE, observed },
    });
    if (r.stored.length) {
      out.push({
        id: "mem.next",
        text: "Come back later (reload, open a new tab, clear your cookies) and this section will know it has seen this browser before.",
      });
    }
  } else {
    out.push({
      id: "mem.count",
      text: `You really like this website, don't you? This is visit number *${r.count}* from this browser.`,
      confidence: "certain",
      how: { ...HOW_STORAGE, observed: `${observed}; visit counter: ${r.count}` },
    });
    if (r.missing.length) {
      out.push({
        id: "mem.missing",
        text: `*${r.missing.length} of ${BACKEND_NAMES.length}* storage locations had no matching identifier when you returned: ${list(r.missing)}.`,
      });
      if (r.restored.length) {
        out.push({
          id: "mem.restored",
          text: `I restored ${r.restored.length === r.missing.length ? "them" : list(r.restored)} from the ${r.hadCopy.length === 1 ? "one that" : "ones that"} still had it.`,
        });
      }
    } else {
      out.push({ id: "mem.intact", text: `All ${BACKEND_NAMES.length} copies were exactly where I left them.` });
    }
    if (r.unavailable.length) {
      out.push({
        id: "mem.unavailable",
        text: `${list(r.unavailable)} ${r.unavailable.length === 1 ? "isn't" : "aren't"} available here, so ${r.unavailable.length === 1 ? "that one stays" : "those stay"} empty.`,
      });
    }
  }
  return out;
}

export function MemoryPanel({ state }: { state: MemoryState }) {
  if (state.status === "checking") return <Note>Checking whether this browser has been here before…</Note>;


  return (
    <div className="cookie-reveal space-y-3">
      {storageClaims(state).map((c) => (
        <ClaimLine key={c.id} claim={c} />
      ))}
    </div>
  );
}
