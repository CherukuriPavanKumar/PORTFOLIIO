import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HatchSeparator, PageTopHatch } from "@/components/layout-primitives";
import {
  BadmintonIllustration,
  BoxingIllustration,
  GamingIllustration,
  GuitarIllustration,
  SwimmingIllustration,
} from "@/components/hobbies/illustrations";
import { Stage } from "@/components/hobbies/stage";
import styles from "@/components/hobbies/hobbies.module.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Hobbies",
  description:
    "Boxing, guitar, swimming, badminton and PS5 sessions with friends — what I get up to outside the stack.",
};

const SANS = {
  fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
};

interface Hobby {
  id: string;
  title: string;
  /** The one-word quality its motion is built around. */
  theme: string;
  description: string;
  traits: string[];
  stage: { label: string; duration: number; counter?: string; aspect: string };
  Art: () => ReactNode;
}

const HOBBIES: Record<string, Hobby> = {
  boxing: {
    id: "boxing",
    title: "Boxing",
    theme: "movement",
    description:
      "What keeps me coming back is the discipline — timing, footwork, coordination, and learning to stay composed when everything speeds up.",
    traits: ["timing", "footwork", "composure"],
    stage: { label: "Play the boxing animation: a jab to the focus pad", duration: 900, counter: "jab", aspect: "aspect-[5/3]" },
    Art: BoxingIllustration,
  },
  guitar: {
    id: "guitar",
    title: "Guitar",
    theme: "rhythm",
    description:
      "A Yamaha F370, a handful of chords and time to get lost in them. A different kind of practice from anything I build on a screen.",
    traits: ["acoustic", "chords", "strumming"],
    stage: { label: "Play the guitar animation: strum the strings", duration: 1700, aspect: "aspect-[6/5]" },
    Art: GuitarIllustration,
  },
  swimming: {
    id: "swimming",
    title: "Swimming",
    theme: "flow",
    description:
      "A way to slow everything down. Find a rhythm, breathe on time, and let the rest of the noise go quiet for a while.",
    traits: ["rhythm", "breath", "lengths"],
    stage: { label: "Play the swimming animation: swim a length", duration: 3500, counter: "length", aspect: "aspect-[2/1] sm:aspect-[16/5]" },
    Art: SwimmingIllustration,
  },
  badminton: {
    id: "badminton",
    title: "Badminton",
    theme: "trajectory",
    description:
      "Fast rallies, quick reactions and the small satisfaction of getting the timing exactly right. An easy way to switch off and keep moving.",
    traits: ["reflexes", "rallies", "court sense"],
    stage: { label: "Play the badminton animation: hit the shuttle across the net", duration: 1300, counter: "rally", aspect: "aspect-[6/5]" },
    Art: BadmintonIllustration,
  },
  gaming: {
    id: "gaming",
    title: "Gaming",
    theme: "co-op",
    description:
      "Some of the best downtime is a PS5 session with friends — a bit of friendly competition, a lot of laughing, and always one more match.",
    traits: ["couch co-op", "friendly rivalry", "one more match"],
    stage: { label: "Play the gaming animation: start a two-player session", duration: 1400, aspect: "aspect-[5/3]" },
    Art: GamingIllustration,
  },
};

const ORDER = ["boxing", "guitar", "swimming", "badminton", "gaming"] as const;
const pad = (n: number) => String(n).padStart(2, "0");

function HobbyText({ hobby, index }: { hobby: Hobby; index: number }) {
  return (
    <div className="min-w-0">
      <p className="font-mono text-xs text-muted-foreground/70">
        {pad(index)} <span aria-hidden="true">—</span> {hobby.theme}
      </p>
      <h2
        id={`${hobby.id}-title`}
        className="mt-1.5 text-2xl font-medium tracking-tight text-foreground"
        style={SANS}
      >
        {hobby.title}
      </h2>
      <p className="mt-2.5 max-w-[30rem] text-sm leading-relaxed text-muted-foreground">
        {hobby.description}
      </p>
      <p className="mt-3 font-mono text-xs text-muted-foreground/70">
        {hobby.traits.map((t, i) => (
          <span key={t}>
            {i > 0 && (
              <span aria-hidden="true" className="text-muted-foreground/40">
                {" / "}
              </span>
            )}
            <span className="whitespace-nowrap">{t}</span>
            {i < hobby.traits.length - 1 && <span className="sr-only">,</span>}
          </span>
        ))}
      </p>
    </div>
  );
}

function HobbyStage({ hobby }: { hobby: Hobby }) {
  const { Art, stage } = hobby;
  return (
    <Stage label={stage.label} duration={stage.duration} counter={stage.counter} className={stage.aspect}>
      <Art />
    </Stage>
  );
}

/**
 * One hobby. `textFirst` puts the words above the illustration on desktop;
 * on mobile every entry reads illustration → text.
 */
function HobbyPanel({
  hobby,
  index,
  textFirst = false,
  className,
}: {
  hobby: Hobby;
  index: number;
  textFirst?: boolean;
  className?: string;
}) {
  return (
    <article
      id={hobby.id}
      aria-labelledby={`${hobby.id}-title`}
      className={cn(
        "flex scroll-mt-20 flex-col gap-5",
        textFirst && "md:flex-col-reverse md:justify-end",
        className
      )}
    >
      <HobbyStage hobby={hobby} />
      <HobbyText hobby={hobby} index={index} />
    </article>
  );
}

export default function HobbiesPage() {
  const h = HOBBIES;

  return (
    <div className="mx-auto min-h-svh md:max-w-4xl">
      <PageTopHatch />

      <header className="px-4 pt-3 pb-10">
        <p className="font-mono text-xs text-muted-foreground/70">
          Hobbies · off the clock
        </p>
        <h1 className="mt-2 font-pixel text-3xl font-semibold">
          Outside the Stack.
          <span
            aria-hidden="true"
            className={cn(
              "ml-1 inline-block h-[0.9em] w-[0.45em] translate-y-[0.1em] bg-foreground/70",
              styles.caret
            )}
          />
        </h1>
        <p
          className="mt-6 max-w-[34rem] text-xl leading-snug text-foreground/85 sm:text-2xl"
          style={SANS}
        >
          Not everything happens behind a screen.
        </p>
        <p className="mt-3 max-w-[36rem] text-sm leading-relaxed text-muted-foreground">
          Outside systems, code and experiments, there are a few things I enjoy
          practising, playing and getting lost in. Each one below moves the way
          it feels — hover, tap or tab into it.
        </p>

        <nav aria-label="Hobbies" className="mt-6">
          <ol className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs">
            {ORDER.map((key, i) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="text-muted-foreground/50">{pad(i + 1)}</span>{" "}
                  {h[key].title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <HatchSeparator />

      <div className="grid gap-x-8 gap-y-14 px-4 py-12 md:grid-cols-12 md:gap-y-16">
        <HobbyPanel hobby={h.boxing} index={1} className="md:col-span-7" />
        <HobbyPanel hobby={h.guitar} index={2} textFirst className="md:col-span-5" />

        {/* swimming runs the full width: lanes want length */}
        <article
          id="swimming"
          aria-labelledby="swimming-title"
          className="grid scroll-mt-20 gap-5 md:col-span-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:items-end md:gap-8"
        >
          <div className="md:order-2">
            <HobbyStage hobby={h.swimming} />
          </div>
          <div className="md:order-1 md:pb-1">
            <HobbyText hobby={h.swimming} index={3} />
          </div>
        </article>

        <HobbyPanel hobby={h.badminton} index={4} textFirst className="md:col-span-5" />
        <HobbyPanel hobby={h.gaming} index={5} className="md:col-span-7" />
      </div>

      <HatchSeparator />

      <section aria-labelledby="closing" className="px-4 pt-12 pb-16">
        <div className="max-w-[34rem] border-l border-dashed border-foreground/30 pl-5">
          <h2
            id="closing"
            className="text-lg font-medium tracking-tight text-foreground/85"
            style={SANS}
          >
            Different ways to spend an afternoon.
          </h2>
          <p
            className="mt-2 text-lg leading-snug text-foreground/65 italic"
            style={SANS}
          >
            Some things make more sense away from a desk.
          </p>
        </div>
      </section>
    </div>
  );
}
