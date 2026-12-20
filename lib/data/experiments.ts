/**
 * Content for /experiments.
 *
 * Status is deliberately conservative: it describes what kind of work an
 * interest has received so far, not how well it is understood. Only mark
 * something "building" when there is code to point at.
 */

export type ExplorationStatus = "horizon" | "reading" | "studying" | "building";

export const STATUS_META: Record<
  ExplorationStatus,
  { label: string; description: string; level: 0 | 1 | 2 | 3 }
> = {
  horizon: {
    label: "Horizon",
    description: "A longer-term interest I intend to go deeper on",
    level: 0,
  },
  reading: {
    label: "Reading",
    description: "Papers, documentation and source code",
    level: 1,
  },
  studying: {
    label: "Studying",
    description: "Working through the theory and the mechanics",
    level: 2,
  },
  building: {
    label: "Building",
    description: "Ideas being tested in code",
    level: 3,
  },
};

export const STATUS_ORDER: ExplorationStatus[] = [
  "horizon",
  "reading",
  "studying",
  "building",
];

export interface RelatedLink {
  label: string;
  note: string;
  href: string;
}

export interface Exploration {
  id: string;
  code: string;
  title: string;
  field: string;
  status: ExplorationStatus;
  approach: string;
  question: string;
  summary: string;
  threads: { term: string; detail: string }[];
  adjacent: string[];
  figure: "inference" | "interpretability" | "world-models";
  related?: RelatedLink;
}

export const EXPLORATIONS: Exploration[] = [
  {
    id: "inference-engineering",
    code: "EXP-01",
    title: "Inference Engineering",
    field: "AI systems × hardware",
    status: "studying",
    approach: "Papers, docs, systems reading",
    question:
      "Where does the time actually go between a request arriving and its last token leaving?",
    summary:
      "Training gets the attention, but inference is where a model meets real hardware, real users and a real budget. Serving an LLM is a systems problem: a compute-heavy prefill pass over the prompt, followed by a decode loop that is usually limited by memory bandwidth rather than arithmetic, all while a KV cache grows with every generated token. I'm working through how that latency decomposes and how modern kernels reorganise computation around the memory hierarchy.",
    threads: [
      {
        term: "Prefill vs decode",
        detail:
          "why the two phases of one request stress a GPU in such different ways.",
      },
      {
        term: "Latency anatomy",
        detail:
          "TTFT, TPOT, ITL and E2EL — what each metric isolates, and what it hides.",
      },
      {
        term: "Throughput vs goodput",
        detail:
          "serving more tokens is not the same as serving more requests within a latency target.",
      },
      {
        term: "The KV cache",
        detail:
          "its memory footprint, and how layout and reuse decide what fits on a device.",
      },
      {
        term: "Attention kernels",
        detail:
          "FlashAttention, Flash-Decoding and FlashInfer as answers to memory traffic.",
      },
      {
        term: "Profiling",
        detail:
          "reading what the hardware is doing instead of guessing at it.",
      },
    ],
    adjacent: [
      "GPU memory hierarchy",
      "HBM bandwidth",
      "batching",
      "latency–throughput tradeoffs",
      "model serving",
    ],
    figure: "inference",
  },
  {
    id: "mechanistic-interpretability",
    code: "EXP-02",
    title: "Mechanistic Interpretability",
    field: "AI systems × linear algebra",
    status: "studying",
    approach: "From the foundations up",
    question:
      "What is a network actually computing — and can we find the parts that compute it?",
    summary:
      "Instead of judging a model only by its outputs, mechanistic interpretability tries to reverse-engineer it: finding the features its activations represent and the circuits its weights implement. It treats a neural network the way an engineer treats an unfamiliar binary — something that can be taken apart, traced and explained. I'm approaching it deliberately from the bottom: linear algebra first, then transformer internals, then the methods themselves.",
    threads: [
      {
        term: "Features",
        detail:
          "what directions in activation space represent, and how to recover them.",
      },
      {
        term: "Superposition",
        detail:
          "how a model can represent more features than it has dimensions.",
      },
      {
        term: "Circuits",
        detail:
          "how attention heads and MLP layers compose into something like an algorithm.",
      },
      {
        term: "Information flow",
        detail:
          "how the residual stream carries and routes information between layers.",
      },
      {
        term: "Causal interventions",
        detail:
          "patching and ablating activations to test which parts actually matter.",
      },
    ],
    adjacent: [
      "representation learning",
      "attention",
      "activation patterns",
      "sparse coding",
      "model evaluation",
    ],
    figure: "interpretability",
  },
  {
    id: "world-models",
    code: "EXP-03",
    title: "World Models",
    field: "AI systems × dynamics",
    status: "building",
    approach: "Implementation in progress",
    question:
      "Can a model learn how an environment behaves well enough to imagine what happens next?",
    summary:
      "A world model compresses observations into a latent representation and learns how that representation evolves — ideally in response to actions. Generative variants push this further, turning raw video into environments that can be stepped through. The questions I keep returning to: which representation makes prediction tractable, how temporal structure should be modelled, and how a notion of control can emerge from video that was never labelled with actions.",
    threads: [
      {
        term: "Representation",
        detail:
          "encoding or tokenising video into latents that are worth predicting.",
      },
      {
        term: "Latent dynamics",
        detail:
          "predicting the next latent state from history rather than the next pixels.",
      },
      {
        term: "Action conditioning",
        detail:
          "learning a usable action space when actions were never recorded.",
      },
      {
        term: "Generative environments",
        detail:
          "what it takes for a predictive model to become something interactive.",
      },
    ],
    adjacent: [
      "video representation learning",
      "temporal modelling",
      "generative models",
      "predictive models",
    ],
    figure: "world-models",
    related: {
      label: "GENIE",
      note: "where I'm working through these components in code",
      href: "https://github.com/CherukuriPavanKumar/GENIE",
    },
  },
];

export interface Domain {
  id: string;
  title: string;
  framing: string;
  topics: string[];
  status: ExplorationStatus;
  context?: RelatedLink;
}

export const DOMAINS: Domain[] = [
  {
    id: "ai-systems",
    title: "AI Systems & Models",
    framing:
      "How models are built, trained, served and understood — the architecture, and the machinery around it.",
    topics: [
      "LLMs",
      "inference systems",
      "mechanistic interpretability",
      "world models",
      "generative models",
      "representation learning",
      "agent architectures",
      "multi-agent systems",
      "evaluation & reliability",
    ],
    status: "building",
    context: {
      label: "Agent Vortex",
      note: "agent orchestration and tool use",
      href: "https://github.com/CherukuriPavanKumar/Agent-Vortex",
    },
  },
  {
    id: "systems",
    title: "Systems & Low-Level Engineering",
    framing:
      "The software–hardware boundary: what actually happens between a system call and a cache line.",
    topics: [
      "OS internals",
      "processes & threads",
      "concurrency & synchronization",
      "virtual memory & paging",
      "CPU scheduling",
      "Linux internals",
      "systems programming",
      "computer architecture",
      "performance engineering",
    ],
    status: "studying",
  },
  {
    id: "mathematics",
    title: "Mathematics & Algorithms",
    framing:
      "The ideas underneath the code — why an algorithm works, not just which pattern it matches.",
    topics: [
      "linear algebra",
      "probability & statistics",
      "optimization",
      "discrete mathematics",
      "graph theory",
      "algorithms & data structures",
      "numerical methods",
      "mathematics of ML",
    ],
    status: "studying",
  },
  {
    id: "physics",
    title: "Physics & Scientific Computing",
    framing:
      "Simulating physical systems, and the numerical methods that make a simulation worth trusting.",
    topics: [
      "computational physics",
      "numerical simulation",
      "mathematical modelling",
      "scientific computing",
    ],
    status: "horizon",
  },
  {
    id: "security",
    title: "Cybersecurity & Cryptography",
    framing:
      "Security as an engineering discipline: where a system's assumptions hold, and where they quietly fail.",
    topics: [
      "applied cryptography",
      "security engineering",
      "privacy-preserving systems",
      "browser security",
      "application security",
      "authentication & authorization",
      "secure architecture",
      "privacy in AI systems",
    ],
    status: "reading",
    context: {
      label: "Agent Kavach",
      note: "privacy safeguards for browser agents",
      href: "https://github.com/CherukuriPavanKumar/agent-privacy",
    },
  },
];

/** Cross-cutting: drawn between the AI and Systems rows it connects. */
export const CROSS_CUTTING: Domain = {
  id: "gpu-computing",
  title: "GPU Computing & Hardware Acceleration",
  framing:
    "Where model math meets silicon: how a computation maps onto threads, warps and memory — and why memory traffic, not arithmetic, is so often the limit.",
  topics: [
    "CUDA",
    "Triton",
    "GPU kernels",
    "parallel computing",
    "memory access patterns",
    "memory bandwidth",
    "kernel optimization",
    "GPU profiling",
  ],
  status: "reading",
};

export const METHOD = [
  {
    step: "Research",
    detail: "Read the paper, the docs and, where it exists, the source.",
  },
  {
    step: "Understand",
    detail: "Work through the math until the idea is derived, not memorised.",
  },
  {
    step: "Implement",
    detail: "Rebuild it small — from scratch where that's feasible.",
  },
  {
    step: "Experiment",
    detail: "Change one thing at a time. Measure, then look closely.",
  },
  {
    step: "Refine",
    detail: "Turn whatever broke into the next, sharper question.",
  },
];
