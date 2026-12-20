/**
 * Content for /milestones.
 *
 * ── Photographs ───────────────────────────────────────────────────────────
 * Photos live in `public/milestone_imgs/` and are referenced below by
 * `image.src`. If a file is missing the page renders a hatched placeholder
 * of the same size, so nothing ever shows as broken.
 * Frames have fixed aspect ratios; `position` sets the focal point of the
 * crop (CSS object-position) and `fit: "contain"` shows the whole image
 * instead of cropping — use it for graphics with text near the edges.
 *
 * ── Dates ─────────────────────────────────────────────────────────────────
 * `date` is ISO (`YYYY-MM-DD` or `YYYY-MM`) with `datePrecision` saying how
 * much of it is known. Leave both `null` until confirmed — never estimate.
 * The page sorts chronologically only once every milestone has a date;
 * until then it keeps `sortOrder`, which is the order the records were
 * supplied in (not a claim about when they happened).
 */

export type MilestoneCategory =
  | "Career"
  | "Community"
  | "Recognition"
  | "Entrepreneurship"
  | "Hardware";

export type DatePrecision = "day" | "month" | "year";

/** How the entry is composed on the page. */
export type MilestoneLayout = "split-left" | "split-right" | "compact" | "feature";

export interface MilestoneImage {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Optional caption shown under the photo. */
  caption?: string;
  /** Focal point for the crop, e.g. "50% 30%". Defaults to centre. */
  position?: string;
  /** "contain" letterboxes instead of cropping. Defaults to "cover". */
  fit?: "cover" | "contain";
}

export interface Milestone {
  id: string;
  sortOrder: number;
  title: string;
  date: string | null;
  datePrecision: DatePrecision | null;
  category: MilestoneCategory;
  description: string;
  /** Optional short technical/detail line, shown in monospace. */
  details?: string[];
  image: MilestoneImage;
  /** Extra photographs; rendered as a strip only when the files exist. */
  gallery?: MilestoneImage[];
  relatedLink?: { label: string; href: string };
  layout: MilestoneLayout;
}

const dir = "/milestone_imgs";

export const MILESTONES: Milestone[] = [
  {
    id: "joined-xentro",
    sortOrder: 1,
    title: "Joined Xentro",
    date: "2025-08-20",
    datePrecision: "day",
    category: "Career",
    description:
      "Joined Xentro as Tech and Development Head. The responsibility no longer stopped at the feature in front of me — it extended to the technical direction of a whole networking and entrepreneurship platform.",
    image: {
      src: `${dir}/xentro_join.jpeg`,
      alt: "My Xentro ID badge, Tech & Development Head, held up over a laptop keyboard",
      // portrait photo in a 4:3 frame — keep the badge header, crop below the ID line
      position: "50% 32%",
    },
    relatedLink: {
      label: "What I built at Xentro",
      href: "/work#tech-and-development-head-at-xentro",
    },
    layout: "split-left",
  },
  {
    id: "joined-webbheads",
    sortOrder: 2,
    title: "Joined WebbHeads",
    date: "2025-10",
    datePrecision: "month",
    category: "Career",
    description:
      "Joined WebbHeads as a Full Stack Developer Intern. Production systems, client applications and AI-powered products — my first sustained stretch in an environment where software is shipped, maintained and depended on.",
    image: {
      src: `${dir}/webbheads.avif`,
      alt: "Group photo with the WebbHeads team in the office",
      position: "50% 45%",
    },
    relatedLink: {
      label: "What I built at WebbHeads",
      href: "/work#full-stack-developer-at-webbheads",
    },
    layout: "split-right",
  },
  {
    id: "first-workshop",
    sortOrder: 3,
    title: "My first web development workshop",
    date: "2025-11",
    datePrecision: "month",
    category: "Community",
    description:
      "Conducted my first web development workshop. Explaining something clearly is a different skill from building it — this was the move from learning and building on my own to helping other people understand and build.",
    image: {
      src: `${dir}/first_workshop.jpeg`,
      alt: "Presenting “My First Webpage” on the projector to a room of students during the workshop",
      position: "50% 55%",
    },
    layout: "compact",
  },
  {
    id: "github-club-hackathon",
    sortOrder: 4,
    title: "Organised a hackathon with the GitHub Club",
    date: "2025-12",
    datePrecision: "month",
    category: "Community",
    description:
      "Organised and ran a hackathon at my college through the GitHub Club. Less about writing code myself, more about creating the room — and the reason — for other developers to build together.",
    image: {
      src: `${dir}/gh_hackathon.jpeg`,
      alt: "Speaking at the GITAM podium during the GitHub Club hackathon",
      position: "50% 20%",
    },
    layout: "split-right",
  },
  {
    id: "gdsc-national-hackathon",
    sortOrder: 5,
    title: "Organised a nationwide hackathon with GDSC",
    date: "2026-01",
    datePrecision: "month",
    category: "Community",
    description:
      "Organised a nationwide hackathon through the Google Developer Student Clubs community. Reach well beyond a single campus meant a different scale of coordination, and a different weight of responsibility.",
    image: {
      src: `${dir}/gdsc_haackathon.jpeg`,
      alt: "Group photo of the GDSC organising team in matching event T-shirts",
    },
    layout: "split-left",
  },
  {
    id: "won-ideasprint",
    sortOrder: 6,
    title: "Won IdeaSprint",
    date: "2026-03",
    datePrecision: "month",
    category: "Recognition",
    description:
      "Won the IdeaSprint Hackathon at GITAM University. An idea put up against others — and one that held its ground.",
    image: {
      src: `${dir}/ideasprint.jpeg`,
      alt: "Shaking hands on stage while receiving the IdeaSprint certificate at GITAM University",
      // 16:9 fits the desktop frame exactly; on mobile (4:3) keep the handshake in view
      position: "60% 50%",
    },
    layout: "feature",
  },
  {
    id: "first-freelance-client",
    sortOrder: 7,
    title: "My first freelance client",
    date: "2026-05",
    datePrecision: "month",
    category: "Entrepreneurship",
    description:
      "Secured my first freelance client. Personal projects forgive a lot; someone else's requirements don't. Understanding what a client actually needed and delivering software that worked was a different kind of responsibility.",
    image: {
      src: `${dir}/first_client.jpeg`,
      alt: "Client #1: the Moto Customs website — website refactor and Instagram automation",
      // a graphic with text at its edges: show all of it rather than crop
      fit: "contain",
    },
    layout: "compact",
  },
  {
    id: "agent-vortex-handheld",
    sortOrder: 8,
    title: "Built the Agent Vortex handheld",
    date: "2026-12",
    datePrecision: "month",
    category: "Hardware",
    description:
      "Took Agent Vortex off the screen and into the hand. The display and hardware integration came together on perfboard, and the assembled circuit was confirmed working — a working prototype, and my first complete hardware bring-up.",
    details: [
      "ESP32-S3",
      "2.4″ TFT · ILI9341",
      "touch + physical input",
      "perfboard assembly",
    ],
    image: {
      src: `${dir}/agent_vortex_handheld.jpeg`,
      alt: "The Agent Vortex handheld: an ESP32-S3 on perfboard with a 2.4-inch TFT showing “Connected to Agent Vortex”, three buttons below",
      // portrait photo in a wide frame — the board sits in the middle band
      position: "50% 50%",
    },
    // Optional extra shots — add files with these names and they appear as a strip.
    gallery: [
      {
        src: `${dir}/agent_vortex_handheld_2.jpeg`,
        alt: "Agent Vortex handheld hardware, second view",
      },
      {
        src: `${dir}/agent_vortex_handheld_3.jpeg`,
        alt: "Agent Vortex handheld hardware, third view",
      },
    ],
    relatedLink: { label: "Agent Vortex in Projects", href: "/projects" },
    layout: "feature",
  },
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "20 Aug 2025", "Oct 2025", "2026" — or null when the date isn't known. */
export function formatMilestoneDate(m: Pick<Milestone, "date" | "datePrecision">) {
  if (!m.date || !m.datePrecision) return null;
  const [y, mo, d] = m.date.split("-");
  if (m.datePrecision === "year") return y;
  const month = MONTHS[Number(mo) - 1];
  if (m.datePrecision === "month") return `${month} ${y}`;
  return `${Number(d)} ${month} ${y}`;
}

/**
 * Chronological once every entry is dated; otherwise the supplied order,
 * so a partial set of dates can never shuffle entries into a false sequence.
 */
export function orderedMilestones(list: Milestone[] = MILESTONES) {
  const allDated = list.every((m) => m.date);
  return [...list].sort((a, b) =>
    allDated
      ? a.date!.localeCompare(b.date!) || a.sortOrder - b.sortOrder
      : a.sortOrder - b.sortOrder
  );
}
