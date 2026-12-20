import type { Metadata } from "next";
import Link from "next/link";
import { HatchSeparator, PageTopHatch } from "@/components/layout-primitives";
import { ArrowUpRightIcon } from "@/components/icons";
import {
  MilestonePhoto,
  photoExists,
} from "@/components/milestones/milestone-photo";
import {
  formatMilestoneDate,
  orderedMilestones,
  type Milestone,
} from "@/lib/data/milestones";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Milestones",
  description:
    "Moments, experiences and people that shaped the way I build, collaborate and approach engineering.",
};

const SANS = {
  fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
};

const isDev = process.env.NODE_ENV === "development";

const pad = (n: number) => String(n).padStart(2, "0");

/** Index · rule · category · date — the timeline marker that opens each entry. */
function Marker({ milestone, index }: { milestone: Milestone; index: string }) {
  const date = formatMilestoneDate(milestone);

  return (
    <div className="flex items-center gap-3 font-mono text-xs whitespace-nowrap text-muted-foreground">
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-full border border-foreground/60 transition-colors group-hover/milestone:bg-foreground motion-reduce:transition-none"
      />
      <span className="text-foreground/80">{index}</span>
      <span aria-hidden="true" className="h-px min-w-4 grow border-b border-dashed border-border" />
      <span>{milestone.category}</span>
      {date ? (
        <>
          <span aria-hidden="true" className="text-muted-foreground/40">
            ·
          </span>
          <time dateTime={milestone.date ?? undefined}>{date}</time>
        </>
      ) : (
        isDev && (
          <>
            <span aria-hidden="true" className="text-muted-foreground/40">
              ·
            </span>
            <span className="text-muted-foreground/50 uppercase">date to be added</span>
          </>
        )
      )}
    </div>
  );
}

function Copy({
  milestone,
  large = false,
  className,
}: {
  milestone: Milestone;
  /** Feature entries: larger title, and title / body side by side from md. */
  large?: boolean;
  className?: string;
}) {
  const link = milestone.relatedLink;

  return (
    <div
      className={cn(
        "min-w-0",
        large && "grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
        className
      )}
    >
      <h2
        id={`${milestone.id}-title`}
        className={cn(
          "font-medium tracking-tight text-foreground",
          large ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
        )}
        style={SANS}
      >
        {milestone.title}
      </h2>
      <div>
        <p
          className={cn(
            "max-w-[34rem] text-sm leading-relaxed text-muted-foreground",
            !large && "mt-3"
          )}
        >
          {milestone.description}
        </p>
        {milestone.details && (
          <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground/80">
            {milestone.details.map((d, i) => (
              <span key={d}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-muted-foreground/40">
                    {" / "}
                  </span>
                )}
                <span className="whitespace-nowrap">{d}</span>
                {i < milestone.details!.length - 1 && <span className="sr-only">,</span>}
              </span>
            ))}
          </p>
        )}
        {link && (
          <p className="mt-4 font-mono text-xs">
            <Link
              href={link.href}
              className="group/link inline-flex items-center gap-1 border-b border-dashed border-foreground/40 text-foreground/85 transition-colors hover:border-foreground hover:text-foreground"
            >
              {link.label}
              <ArrowUpRightIcon className="size-2.5 opacity-60 transition-opacity group-hover/link:opacity-100" />
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function Gallery({ milestone }: { milestone: Milestone }) {
  const shots = (milestone.gallery ?? []).filter((g) => photoExists(g.src));
  if (shots.length === 0) return null;

  return (
    <div className="mt-2 grid grid-cols-3 gap-2">
      {shots.slice(0, 3).map((shot, i) => (
        <MilestonePhoto
          key={shot.src}
          image={shot}
          index={`${i + 2}`}
          sizes="(min-width: 768px) 280px, 33vw"
          className="aspect-[4/3]"
        />
      ))}
    </div>
  );
}

function Entry({ milestone, position }: { milestone: Milestone; position: number }) {
  const index = pad(position);
  const { layout } = milestone;
  const photo = (sizes: string, aspect: string) => (
    <div className="min-w-0">
      <MilestonePhoto
        image={milestone.image}
        index={index}
        label={milestone.category}
        sizes={sizes}
        priority={position === 1}
        className={aspect}
      />
      {milestone.image.caption && (
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          {milestone.image.caption}
        </p>
      )}
      <Gallery milestone={milestone} />
    </div>
  );

  return (
    <li>
      <article
        id={milestone.id}
        aria-labelledby={`${milestone.id}-title`}
        className="group/milestone scroll-mt-20 px-4 py-8 sm:py-12"
      >
        <Marker milestone={milestone} index={index} />

        {layout === "feature" && (
          <div className="mt-5">
            {photo("(min-width: 896px) 864px, 100vw", "aspect-[4/3] sm:aspect-[16/9]")}
            <Copy milestone={milestone} large className="mt-6" />
          </div>
        )}

        {(layout === "split-left" || layout === "split-right") && (
          <div className="mt-5 grid gap-6 md:grid-cols-12 md:gap-10">
            <div
              className={cn(
                "md:col-span-7",
                layout === "split-right" && "md:order-2"
              )}
            >
              {photo("(min-width: 896px) 500px, (min-width: 768px) 58vw, 100vw", "aspect-[4/3]")}
            </div>
            <Copy
              milestone={milestone}
              className={cn("md:col-span-5 md:self-end", layout === "split-right" && "md:order-1")}
            />
          </div>
        )}

        {layout === "compact" && (
          <div className="mt-5 grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:gap-8 md:pr-[8%]">
            {photo("(min-width: 640px) 340px, 100vw", "aspect-[3/2]")}
            <Copy milestone={milestone} />
          </div>
        )}
      </article>
    </li>
  );
}

export default function MilestonesPage() {
  const milestones = orderedMilestones();
  const count = pad(milestones.length);

  return (
    <div className="mx-auto min-h-svh md:max-w-4xl">
      <PageTopHatch />

      <header className="px-4 pt-3 pb-10">
        <p className="font-mono text-xs text-muted-foreground/70">
          {count} moments · one continuous journey
        </p>
        <h1 className="mt-2 font-pixel text-3xl font-semibold">Milestones</h1>
        <p
          className="mt-6 max-w-[36rem] text-xl leading-snug text-foreground/85 sm:text-2xl"
          style={SANS}
        >
          A collection of moments, experiences and people that shaped the way
          I build, collaborate and approach engineering.
        </p>

        {/* contact sheet: every moment at a glance, each a jump link */}
        <nav aria-label="Milestones index" className="mt-10">
          <ol className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {milestones.map((m, i) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  title={m.title}
                  className="group/thumb block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <MilestonePhoto
                    image={m.image}
                    index={pad(i + 1)}
                    sizes="120px"
                    className="aspect-[4/3] transition-opacity group-hover/thumb:opacity-80 motion-reduce:transition-none [&_span]:hidden"
                  />
                  <span className="mt-1.5 flex items-baseline gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors group-hover/thumb:text-foreground">
                    {pad(i + 1)}
                    <span className="truncate max-sm:sr-only">{m.category}</span>
                    <span className="sr-only">— {m.title}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <HatchSeparator />

      <ol className="pt-2">
        {milestones.map((m, i) => (
          <Entry key={m.id} milestone={m} position={i + 1} />
        ))}
      </ol>

      <HatchSeparator />

      <section aria-label="Closing note" className="px-4 pt-12 pb-16">
        <div className="max-w-[34rem] border-l border-dashed border-foreground/30 pl-5">
          <p className="text-lg leading-snug text-foreground/75 italic" style={SANS}>
            Some moments only become milestones when you look back. These are
            a few I wanted to keep.
          </p>
        </div>
      </section>
    </div>
  );
}
