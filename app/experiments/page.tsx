import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { HatchSeparator, PageTopHatch } from "@/components/layout-primitives";
import { ArrowUpRightIcon } from "@/components/icons";
import {
  Figure,
  InferenceTimeline,
  SuperpositionSketch,
  WorldModelLoop,
} from "@/components/experiments/figures";
import { StatusGlyph, StatusMark } from "@/components/experiments/status-mark";
import {
  CROSS_CUTTING,
  DOMAINS,
  EXPLORATIONS,
  METHOD,
  STATUS_META,
  STATUS_ORDER,
  type Domain,
  type Exploration,
  type RelatedLink,
} from "@/lib/data/experiments";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experiments",
  description:
    "A working notebook of the systems, mathematics and research I'm trying to understand — inference engineering, mechanistic interpretability, world models and more.",
};

const FIGURES: Record<
  Exploration["figure"],
  { label: string; caption: string; equation: ReactNode; Art: () => ReactNode }
> = {
  inference: {
    Art: InferenceTimeline,
    label:
      "Timeline of one LLM request: a prefill block, then a row of decode tokens, with TTFT, inter-token latency and end-to-end latency marked, and a KV cache that grows as tokens are generated.",
    caption:
      "One request, end to end. Prefill processes the whole prompt in parallel and produces the first token; decode then emits one token per step, re-reading a KV cache that grows each time.",
    equation: (
      <>
        E2EL ≈ TTFT + TPOT · (N<sub>out</sub> − 1)
      </>
    ),
  },
  interpretability: {
    Art: SuperpositionSketch,
    label:
      "Left: five feature directions packed into a two-dimensional space. Right: a sparse five-dimensional input compressed through two hidden units and reconstructed with some interference.",
    caption:
      "Superposition in a toy setting. Five sparse features are squeezed through two dimensions; because they rarely co-occur, they can still be recovered — at the cost of some interference.",
    equation: (
      <>
        x̂ = ReLU(W<sup>⊤</sup>W x + b), W ∈ ℝ<sup>2×5</sup>
      </>
    ),
  },
  "world-models": {
    Art: WorldModelLoop,
    label:
      "Frames are encoded into a latent state, a dynamics model predicts the next latent state given an action, and a decoder renders the predicted frame. The prediction can be fed back in to roll out further.",
    caption:
      "A latent world model. Observations are encoded, the dynamics model steps the latent state forward under an action, and predictions are fed back in to imagine further ahead.",
    equation: (
      <>
        z<sub>t+1</sub> ~ p<sub>θ</sub>(z<sub>t+1</sub> | z<sub>≤t</sub>, a<sub>t</sub>)
      </>
    ),
  },
};

function SectionHeading({
  index,
  title,
  meta,
  id,
}: {
  index: string;
  title: string;
  meta?: string;
  id: string;
}) {
  return (
    <div className="flex items-baseline gap-3 px-4">
      <span className="shrink-0 font-mono text-xs text-muted-foreground/70">
        §{index}
      </span>
      <h2
        id={id}
        className="shrink-0 scroll-mt-24 text-xl font-medium tracking-tight text-foreground/85"
      >
        {title}
      </h2>
      <div className="grow -translate-y-1 border-b border-dashed border-border" />
      {meta && (
        <span className="shrink-0 font-mono text-xs text-muted-foreground max-sm:hidden">
          {meta}
        </span>
      )}
    </div>
  );
}

function ExternalLink({ link, prefix }: { link: RelatedLink; prefix: string }) {
  return (
    <p className="font-mono text-xs text-muted-foreground">
      <span className="text-muted-foreground/70">{prefix} </span>
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-baseline gap-1 border-b border-dashed border-foreground/40 text-foreground/85 transition-colors hover:border-foreground hover:text-foreground"
      >
        {link.label}
        <ArrowUpRightIcon className="size-2.5 self-center opacity-60 transition-opacity group-hover/link:opacity-100" />
      </a>
      <span> — {link.note}</span>
    </p>
  );
}

function ExplorationEntry({
  entry,
  index,
}: {
  entry: Exploration;
  index: number;
}) {
  const figure = FIGURES[entry.figure];
  const Art = figure.Art;
  const status = STATUS_META[entry.status];

  return (
    <article
      id={entry.id}
      aria-labelledby={`${entry.id}-title`}
      className="group/entry scroll-mt-20 border-b border-dashed px-4 py-10 last:border-b-0 md:grid md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-10"
    >
      {/* metadata rail: a column on desktop, a wrapped row on mobile */}
      <dl className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs md:sticky md:top-24 md:mb-0 md:flex-col md:items-start md:gap-4 md:self-start">
        <div>
          <dt className="sr-only">Entry</dt>
          <dd className="text-muted-foreground/70 transition-colors group-hover/entry:text-foreground motion-reduce:transition-none">
            {entry.code}
          </dd>
        </div>
        <div className="md:space-y-1">
          <dt className="text-muted-foreground/60 max-md:sr-only">Status</dt>
          <dd>
            <StatusMark status={entry.status} />
            <span className="sr-only">: {status.description}</span>
          </dd>
        </div>
        <div className="md:space-y-1">
          <dt className="text-muted-foreground/60 max-md:sr-only">Field</dt>
          <dd className="text-muted-foreground">{entry.field}</dd>
        </div>
        <div className="max-md:hidden md:space-y-1">
          <dt className="text-muted-foreground/60">Approach</dt>
          <dd className="text-muted-foreground">{entry.approach}</dd>
        </div>
      </dl>

      <div className="min-w-0">
        <h3
          id={`${entry.id}-title`}
          className="text-2xl font-medium tracking-tight text-foreground"
        >
          {entry.title}
        </h3>
        <p
          className="mt-3 max-w-[36rem] text-lg leading-snug text-foreground/75 italic"
          style={{
            fontFamily:
              "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
          }}
        >
          {entry.question}
        </p>
        <p className="mt-5 max-w-[42rem] text-sm leading-relaxed text-muted-foreground">
          {entry.summary}
        </p>

        <div className="mt-7">
          <h4 className="font-mono text-xs text-muted-foreground/70">
            Threads I&apos;m pulling on
          </h4>
          <ol className="mt-3 border-t border-dashed">
            {entry.threads.map((thread, i) => (
              <li
                key={thread.term}
                className="grid grid-cols-[2.25rem_minmax(0,1fr)] border-b border-dashed py-2 text-sm"
              >
                <span className="font-mono text-xs leading-5 text-muted-foreground/60">
                  q.{i + 1}
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  <span className="text-foreground/85">{thread.term}</span>
                  <span aria-hidden="true"> — </span>
                  <span className="sr-only">: </span>
                  {thread.detail}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <Figure
          index={index + 1}
          label={figure.label}
          caption={figure.caption}
          equation={figure.equation}
        >
          <Art />
        </Figure>

        <div className="mt-6 space-y-2">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            <span className="text-muted-foreground/70">Adjacent: </span>
            {entry.adjacent.join(" · ")}
          </p>
          {entry.related && (
            <ExternalLink link={entry.related} prefix="In code:" />
          )}
        </div>
      </div>
    </article>
  );
}

function DomainRow({
  domain,
  index,
  crossCutting = false,
}: {
  domain: Domain;
  index: string;
  crossCutting?: boolean;
}) {
  return (
    <li
      id={domain.id}
      className={cn(
        "group/domain relative grid scroll-mt-24 grid-cols-[2.75rem_minmax(0,1fr)] gap-y-2 px-4 py-6 transition-colors hover:bg-accent/30 motion-reduce:transition-none sm:grid-cols-[3.5rem_minmax(0,1fr)_7rem]",
        crossCutting ? "border-y border-dashed" : "border-b border-dashed last:border-b-0"
      )}
    >
      {crossCutting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] opacity-60 [--pattern-foreground:color-mix(in_oklab,var(--color-edge)_45%,transparent)]"
        />
      )}

      <span className="relative font-mono text-xs leading-6 text-muted-foreground/70 transition-colors group-hover/domain:text-foreground motion-reduce:transition-none">
        {index}
      </span>

      <div className="relative min-w-0">
        {crossCutting && (
          <p className="mb-1.5 font-mono text-xs text-muted-foreground">
            <span aria-hidden="true">↕ </span>Cross-cutting — connects{" "}
            <a href="#ai-systems" className="text-foreground/80 underline decoration-dashed underline-offset-4 hover:text-foreground">
              AI Systems
            </a>{" "}
            and{" "}
            <a href="#systems" className="text-foreground/80 underline decoration-dashed underline-offset-4 hover:text-foreground">
              Systems
            </a>
          </p>
        )}
        <h3
          className={cn(
            "font-medium tracking-tight text-foreground",
            crossCutting ? "text-lg" : "text-base"
          )}
        >
          {domain.title}
        </h3>
        <p className="mt-1.5 max-w-[38rem] text-sm leading-relaxed text-muted-foreground">
          {domain.framing}
        </p>
        <p className="mt-3 max-w-[40rem] font-mono text-xs leading-relaxed text-muted-foreground/80">
          {domain.topics.map((topic, i) => (
            <span key={topic}>
              {i > 0 && (
                <span aria-hidden="true" className="text-muted-foreground/40">
                  {" / "}
                </span>
              )}
              <span className="whitespace-nowrap">{topic}</span>
              {i < domain.topics.length - 1 && <span className="sr-only">,</span>}
            </span>
          ))}
        </p>
        {domain.context && (
          <div className="mt-3">
            <ExternalLink link={domain.context} prefix="Context:" />
          </div>
        )}
      </div>

      <div className="relative col-start-2 sm:col-start-3 sm:row-start-1 sm:justify-self-end">
        <StatusMark status={domain.status} className="sm:leading-6" />
      </div>
    </li>
  );
}

export default function ExperimentsPage() {
  const [aiSystems, ...otherDomains] = DOMAINS;

  return (
    <div className="mx-auto min-h-svh md:max-w-4xl">
      <PageTopHatch />

      {/* ── Introduction ─────────────────────────────────────────── */}
      <header className="px-4 pt-3 pb-10">
        <p className="font-mono text-xs text-muted-foreground/70">
          Lab notebook · open
        </p>
        <h1 className="mt-2 font-pixel text-3xl font-semibold">Experiments</h1>

        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-12">
          <div>
            <p
              className="max-w-[34rem] text-xl leading-snug text-foreground/85 sm:text-2xl"
              style={{
                fontFamily:
                  "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
              }}
            >
              Beyond building products, I want to understand the systems
              underneath them.
            </p>
            <p className="mt-4 max-w-[38rem] text-sm leading-relaxed text-muted-foreground">
              How models learn and represent things, how software meets the
              hardware it runs on, and how complex systems behave. This is an
              evolving record of questions I&apos;m exploring, papers I&apos;m
              unpacking and ideas I&apos;m testing by building — marked honestly
              by how far each one has gone.
            </p>
          </div>

          <nav aria-label="Active explorations" className="font-mono text-xs">
            <p className="text-muted-foreground/70">Currently on the bench</p>
            <ol className="mt-3 border-t border-dashed">
              {EXPLORATIONS.map((entry) => (
                <li key={entry.id} className="border-b border-dashed">
                  <a
                    href={`#${entry.id}`}
                    className="group/toc flex items-center gap-2.5 py-2 text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
                  >
                    <StatusGlyph status={entry.status} className="text-muted-foreground group-hover/toc:text-foreground" />
                    <span className="truncate">{entry.title}</span>
                    <span className="ml-auto text-muted-foreground/50">
                      {entry.code.slice(-2)}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* status key */}
        <div className="mt-10 rounded-md border border-dashed px-3 py-3">
          <p className="font-mono text-xs text-muted-foreground/70">
            Key — how far an interest has gone
          </p>
          <dl className="mt-2.5 grid grid-cols-1 gap-x-8 gap-y-2 font-mono text-xs sm:grid-cols-2">
            {STATUS_ORDER.map((status) => (
              <div key={status} className="flex items-start gap-2">
                <dt className="flex shrink-0 items-center gap-1.5 text-foreground/85">
                  <StatusGlyph status={status} />
                  {STATUS_META[status].label}
                </dt>
                <dd className="text-muted-foreground">
                  <span className="sr-only">: </span>
                  {STATUS_META[status].description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <HatchSeparator />

      {/* ── Active explorations ──────────────────────────────────── */}
      <section aria-labelledby="active" className="pt-10">
        <SectionHeading
          index="01"
          id="active"
          title="Active explorations"
          meta={`${String(EXPLORATIONS.length).padStart(2, "0")} entries`}
        />
        <div>
          {EXPLORATIONS.map((entry, i) => (
            <ExplorationEntry key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      </section>

      <HatchSeparator />

      {/* ── Research domains ─────────────────────────────────────── */}
      <section aria-labelledby="domains" className="pt-10 pb-4">
        <SectionHeading
          index="02"
          id="domains"
          title="Field map"
          meta="5 domains · 1 bridge"
        />
        <p className="mt-4 max-w-[40rem] px-4 text-sm leading-relaxed text-muted-foreground">
          The wider territory these explorations sit in. Breadth, but not at
          random: most of it comes back to how computation actually happens —
          on paper, in a model, and on the machine.
        </p>
        <ol className="mt-6 border-t border-dashed">
          <DomainRow domain={aiSystems} index="D.1" />
          <DomainRow domain={CROSS_CUTTING} index="D.×" crossCutting />
          {otherDomains.map((domain, i) => (
            <DomainRow key={domain.id} domain={domain} index={`D.${i + 2}`} />
          ))}
        </ol>
      </section>

      <HatchSeparator />

      {/* ── Method ───────────────────────────────────────────────── */}
      <section aria-labelledby="method" className="pt-10 pb-10">
        <SectionHeading index="03" id="method" title="How I explore" />
        <p className="mt-4 max-w-[40rem] px-4 text-sm leading-relaxed text-muted-foreground">
          Reading is where it starts, not where it ends. An idea counts as
          understood when I can rebuild it and predict how it will behave.
        </p>

        <ol className="mx-4 mt-8 grid border-y border-dashed md:grid-cols-5">
          {METHOD.map(({ step, detail }, i) => (
            <li
              key={step}
              className="group/step relative grid grid-cols-[2.25rem_minmax(0,1fr)] border-b border-dashed py-4 last:border-b-0 md:block md:border-b-0 md:border-l md:px-4 md:py-5 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-mono text-xs leading-6 text-muted-foreground/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="text-base font-medium tracking-tight text-foreground transition-colors md:mt-2">
                  {step}
                  {i < METHOD.length - 1 && (
                    <span aria-hidden="true" className="ml-2 font-mono text-xs text-muted-foreground/50 md:hidden">
                      ↓
                    </span>
                  )}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {detail}
                </p>
              </div>
              {i < METHOD.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-[3.6rem] -right-[0.55rem] z-10 hidden bg-background py-0.5 font-mono text-xs leading-none text-muted-foreground/60 md:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mx-4 mt-3 text-right font-mono text-xs text-muted-foreground/70">
          <span aria-hidden="true">↺ </span>refine feeds the next round of research
        </p>
      </section>

      <HatchSeparator />

      {/* ── Closing note ─────────────────────────────────────────── */}
      <section aria-label="Closing note" className="px-4 pt-12 pb-16">
        <div className="max-w-[36rem] border-l border-dashed border-foreground/30 pl-5">
          <p
            className="text-lg leading-snug text-foreground/75 italic"
            style={{
              fontFamily:
                "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Not everything here starts with a clear objective. Sometimes it&apos;s
            just a paper, an unfamiliar idea, or a question worth spending a few
            days understanding. The entries change as the questions do.
          </p>
        </div>
        <p className="mt-8 font-mono text-xs text-muted-foreground">
          <span className="text-muted-foreground/70">Where some of it ends up: </span>
          <Link
            href="/projects"
            className="border-b border-dashed border-foreground/40 whitespace-nowrap text-foreground/85 transition-colors hover:border-foreground hover:text-foreground"
          >
            Projects
          </Link>
          <span aria-hidden="true" className="px-2 text-muted-foreground/40">
            /
          </span>
          <Link
            href="/work"
            className="border-b border-dashed border-foreground/40 whitespace-nowrap text-foreground/85 transition-colors hover:border-foreground hover:text-foreground"
          >
            Proof of Work
          </Link>
        </p>
      </section>
    </div>
  );
}
