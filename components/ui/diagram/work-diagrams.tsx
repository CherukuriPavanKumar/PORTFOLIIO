"use client";

import {
  Cuboid,
  Cylinder,
  IsoStory,
  Line,
  mark,
  path,
  type IsoNode,
  type IsoScene,
  type ObjProps,
  type Pt,
} from "./iso";

const Stroke = ({
  p,
  a,
  b,
  tint,
}: Pick<ObjProps, "p" | "tint"> & { a: Pt; b: Pt }) => (
  <Line p={p} a={a} b={b} className={mark(tint)} />
);

const StakeholderRoles = ({ p, tint }: ObjProps) => (
  <g>
    {[-1.25, -0.42, 0.42, 1.25].map((x, i) => (
      <g key={x}>
        <Cuboid
          p={p}
          at={[x - 0.14, -0.16, 0.58 + (i % 2) * 0.12]}
          size={[0.28, 0.28, 0.24]}
          tint={tint}
        />
        <Cuboid
          p={p}
          at={[x - 0.22, -0.24, 0]}
          size={[0.44, 0.48, 0.52]}
          tint={tint}
        />
      </g>
    ))}
  </g>
);

const PublishingInterfaces = ({ p, tint }: ObjProps) => (
  <g>
    {[-1.15, 0, 1.15].map((x, i) => (
      <g key={x}>
        <Cuboid
          p={p}
          at={[x - 0.46, -0.54, 0]}
          size={[0.92, 1.08, i === 1 ? 0.82 : 0.62]}
          tint={tint}
        />
        <Line
          p={p}
          a={[x - 0.3, -0.54, i === 1 ? 0.82 : 0.62]}
          b={[x + 0.28, -0.54, i === 1 ? 0.82 : 0.62]}
          className={mark(tint)}
        />
      </g>
    ))}
  </g>
);

const OjsPlatform = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-1.45, -1.05, 0]} size={[2.9, 2.1, 0.24]} tint={tint} />
    <Cuboid p={p} at={[-1.2, -0.8, 0.24]} size={[2.4, 1.6, 0.92]} tint={tint} />
    <Cuboid p={p} at={[-0.9, -0.58, 1.16]} size={[1.8, 1.16, 0.3]} tint={tint} />
    <Stroke p={p} a={[-0.62, -0.58, 1.47]} b={[0.62, -0.58, 1.47]} tint={tint} />
    <Stroke p={p} a={[-0.62, -0.58, 1.22]} b={[0.2, -0.58, 1.22]} tint={tint} />
  </g>
);

const CustomModules = ({ p, tint }: ObjProps) => (
  <g>
    {[-0.85, 0, 0.85].flatMap((x) =>
      [-0.48, 0.48].map((y) => (
        <Cuboid
          key={`${x}-${y}`}
          p={p}
          at={[x - 0.31, y - 0.26, 0]}
          size={[0.62, 0.52, 0.64]}
          tint={tint}
        />
      )),
    )}
  </g>
);

const SubmissionBundle = ({ p, tint }: ObjProps) => (
  <g>
    {[0, 1, 2].map((i) => (
      <Cuboid
        key={i}
        p={p}
        at={[-0.72 + i * 0.1, -0.58 - i * 0.08, i * 0.22]}
        size={[1.28, 1.16, 0.12]}
        tint={tint}
      />
    ))}
    <Stroke p={p} a={[-0.42, -0.58, 0.56]} b={[0.42, -0.58, 0.56]} tint={tint} />
    <Stroke p={p} a={[-0.42, -0.58, 0.34]} b={[0.22, -0.58, 0.34]} tint={tint} />
  </g>
);

const DecisionCube = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.72, -0.62, 0]} size={[1.44, 1.24, 0.9]} tint={tint} />
    <path
      d={path(p, [
        [-0.38, 0.02, 0.92],
        [-0.08, 0.32, 0.92],
        [0.42, -0.34, 0.92],
      ])}
      className={`fill-none stroke-[1.5] ${mark(tint)}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

const RevisionPages = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.78, -0.62, 0]} size={[1.42, 1.24, 0.12]} tint={tint} />
    <Cuboid p={p} at={[-0.54, -0.5, 0.28]} size={[1.3, 1.1, 0.12]} tint={tint} />
    <Stroke p={p} a={[-0.35, -0.5, 0.42]} b={[0.4, -0.5, 0.42]} tint={tint} />
    <Stroke p={p} a={[-0.35, -0.5, 0.62]} b={[0.2, -0.5, 0.62]} tint={tint} />
  </g>
);

const ProductionStack = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.8, -0.64, 0]} size={[1.6, 1.28, 0.16]} tint={tint} />
    <Cuboid p={p} at={[-0.62, -0.48, 0.3]} size={[1.24, 0.96, 0.6]} tint={tint} />
    <Stroke p={p} a={[-0.38, -0.48, 0.92]} b={[0.38, -0.48, 0.92]} tint={tint} />
  </g>
);

const PublishingStorage = ({ p, tint }: ObjProps) => (
  <g>
    <Cylinder p={p} r={0.62} h={0.86} bands={[0.42]} tint={tint} />
    <Cuboid p={p} at={[0.4, -0.5, 0]} size={[0.82, 0.95, 0.7]} tint={tint} />
    <Stroke p={p} a={[0.52, -0.5, 0.72]} b={[1.08, -0.5, 0.72]} tint={tint} />
  </g>
);

const IntegrationPorts = ({ p, tint }: ObjProps) => (
  <g>
    {[-1, -0.5, 0, 0.5, 1].map((x) => (
      <g key={x}>
        <Cuboid
          p={p}
          at={[x - 0.18, -0.28, 0]}
          size={[0.36, 0.56, 0.58]}
          tint={tint}
        />
        <Stroke p={p} a={[x - 0.1, -0.28, 0.6]} b={[x + 0.1, -0.28, 0.6]} tint={tint} />
      </g>
    ))}
  </g>
);

type VeridicaNode =
  | "roles"
  | "interfaces"
  | "ojs"
  | "custom"
  | "submission"
  | "decision"
  | "revision"
  | "production"
  | "storage"
  | "integrations";
type VeridicaEdge =
  | "roles-interfaces"
  | "interfaces-ojs"
  | "ojs-custom"
  | "ojs-submission"
  | "submission-decision"
  | "decision-revision"
  | "decision-production"
  | "ojs-storage"
  | "ojs-integrations";

const VERIDICA_NODES: Record<VeridicaNode, IsoNode> = {
  roles: {
    x: 76,
    y: 70,
    title: "People",
    subLines: ["Authors · editors", "Reviewers · readers"],
    Obj: StakeholderRoles,
  },
  interfaces: {
    x: 238,
    y: 70,
    title: "Interfaces",
    subLines: ["Journal site · submission portal", "Editorial dashboard"],
    Obj: PublishingInterfaces,
  },
  ojs: {
    x: 360,
    y: 170,
    size: 5.2,
    title: "Open Journal Systems",
    sub: "central publishing platform",
    Obj: OjsPlatform,
  },
  custom: {
    x: 525,
    y: 170,
    size: 3.6,
    title: "Veridica layer",
    sub: "6 custom modules",
    Obj: CustomModules,
  },
  submission: {
    x: 72,
    y: 316,
    size: 2.5,
    title: "Submission",
    sub: "peer review",
    Obj: SubmissionBundle,
  },
  decision: {
    x: 213,
    y: 316,
    size: 2.5,
    title: "Decision",
    sub: "editorial outcome",
    Obj: DecisionCube,
  },
  revision: {
    x: 354,
    y: 316,
    size: 2.5,
    title: "Revision",
    sub: "author revisions",
    Obj: RevisionPages,
  },
  production: {
    x: 495,
    y: 316,
    size: 2.5,
    title: "Production",
    sub: "copyedit · publish",
    Obj: ProductionStack,
  },
  storage: {
    x: 183,
    y: 438,
    size: 3,
    title: "Persistence",
    sub: "database · file storage",
    Obj: PublishingStorage,
  },
  integrations: {
    x: 454,
    y: 438,
    size: 3,
    title: "Integrations",
    sub: "5 unnamed connectors",
    Obj: IntegrationPorts,
  },
};

const VERIDICA_EDGES: Record<
  VeridicaEdge,
  {
    d: string;
    arrow?: [number, number, number];
    arrowStart?: [number, number, number];
    label?: { text: string; x: number; y: number };
  }
> = {
  "roles-interfaces": {
    d: "M76 70 C 126 48, 188 48, 238 70",
    arrow: [224, 65, 20],
  },
  "interfaces-ojs": {
    d: "M238 70 C 285 92, 320 132, 360 170",
    arrow: [350, 160, 45],
    arrowStart: [248, 76, 25],
    label: { text: "submit / publish", x: 301, y: 104 },
  },
  "ojs-custom": {
    d: "M360 170 C 412 144, 470 144, 525 170",
    arrow: [510, 165, 25],
    arrowStart: [375, 164, 155],
  },
  "ojs-submission": {
    d: "M360 170 C 294 206, 147 242, 72 316",
    arrow: [84, 304, 135],
  },
  "submission-decision": {
    d: "M72 316 C 115 286, 169 286, 213 316",
    arrow: [198, 310, 20],
  },
  "decision-revision": {
    d: "M213 316 C 255 286, 311 286, 354 316",
    arrow: [339, 310, 20],
    arrowStart: [228, 310, 160],
    label: { text: "revise / resubmit", x: 284, y: 284 },
  },
  "decision-production": {
    d: "M213 316 C 270 376, 436 376, 495 316",
    arrow: [484, 329, -45],
  },
  "ojs-storage": {
    d: "M360 170 C 330 254, 245 356, 183 438",
    arrow: [194, 423, 130],
  },
  "ojs-integrations": {
    d: "M360 170 C 395 260, 432 350, 454 438",
    arrow: [450, 422, 75],
  },
};

const VERIDICA_SCENES: IsoScene<VeridicaNode, VeridicaEdge>[] = [
  {
    label: "Overview",
    caption:
      "Authors, editors, reviewers, and readers use the journal site, submission portal, and editorial dashboard around OJS and Veridica's six-module customization layer.",
    nodes: {
      roles: "ok",
      interfaces: "ok",
      ojs: "ok",
      custom: "ok",
      submission: "ok",
      decision: "ok",
      revision: "ok",
      production: "ok",
      storage: "ok",
      integrations: "dim",
    },
    edges: {
      "roles-interfaces": "ok",
      "interfaces-ojs": "ok",
      "ojs-custom": "ok",
      "ojs-submission": "ok",
      "submission-decision": "ok",
      "decision-revision": "dotted",
      "decision-production": "ok",
      "ojs-storage": "ok",
      "ojs-integrations": "dotted",
    },
    pills: {
      ojs: { text: "OJS core", tone: "ok" },
      custom: { text: "6 modules", tone: "ok" },
    },
  },
  {
    label: "Peer review",
    caption:
      "Submissions enter OJS and move through peer review and editorial assignment; no journal-specific reviewer rules are implied here.",
    nodes: { roles: "ok", interfaces: "ok", ojs: "ok", submission: "ok", decision: "dim" },
    edges: {
      "roles-interfaces": "ok",
      "interfaces-ojs": "ok",
      "ojs-submission": "ok",
      "submission-decision": "ok",
    },
    pills: {
      submission: { text: "submission + review", tone: "ok" },
    },
  },
  {
    label: "Revision",
    caption:
      "Editorial decisions can start a revision cycle: reviewer feedback returns to the author, then the revised submission re-enters editorial review.",
    nodes: { ojs: "ok", submission: "dim", decision: "ok", revision: "ok" },
    edges: {
      "ojs-submission": "ok",
      "submission-decision": "ok",
      "decision-revision": "ok",
    },
    pills: {
      decision: { text: "editorial decision", tone: "ok" },
      revision: { text: "revise / resubmit", tone: "muted" },
    },
  },
  {
    label: "Production",
    caption:
      "Approved work proceeds through copyediting and production before publication on the journal website; OJS also stores submission records and files.",
    nodes: { interfaces: "ok", ojs: "ok", decision: "ok", production: "ok", storage: "ok" },
    edges: {
      "interfaces-ojs": "ok",
      "decision-production": "ok",
      "ojs-storage": "ok",
    },
    pills: {
      production: { text: "copyedit → publish", tone: "ok" },
      storage: { text: "records + files", tone: "muted" },
    },
  },
  {
    label: "Integrations",
    caption:
      "The supplied experience details report five integrations. Provider names are omitted because available project materials do not confirm which OJS-supported connectors were enabled.",
    nodes: { ojs: "ok", custom: "ok", integrations: "ok" },
    edges: { "ojs-custom": "ok", "ojs-integrations": "dotted" },
    pills: {
      integrations: { text: "5 integration points", tone: "muted" },
    },
  },
];

export function VeridicaPublishingArchitecture() {
  return (
    <IsoStory
      tone="text-cyan-500"
      h={510}
      label="Isometric view of the Veridica OJS publishing platform, stakeholder roles, interfaces, customization modules, editorial workflow, storage, and unnamed integration points"
      nodes={VERIDICA_NODES}
      order={[
        "roles",
        "interfaces",
        "ojs",
        "custom",
        "submission",
        "decision",
        "revision",
        "production",
        "storage",
        "integrations",
      ]}
      edges={VERIDICA_EDGES}
      scenes={VERIDICA_SCENES}
    />
  );
}

const CaptureRig = ({ p, tint }: ObjProps) => {
  const [cx, cy] = p(0.58, -0.35, 0.94);
  return (
    <g>
      <Cuboid p={p} at={[-0.85, -0.62, 0]} size={[1.25, 1.12, 0.72]} tint={tint} />
      <Cuboid p={p} at={[-0.62, -0.73, 0.72]} size={[0.56, 0.52, 0.3]} tint={tint} />
      <circle cx={cx} cy={cy} r={5} className={`fill-none stroke-[1.2] ${mark(tint)}`} />
      <Cuboid p={p} at={[0.45, 0.15, 0.08]} size={[0.7, 0.58, 0.12]} tint={tint} />
    </g>
  );
};

const FramePreparation = ({ p, tint }: ObjProps) => (
  <g>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <Cuboid
          p={p}
          at={[-0.72 + i * 0.16, -0.58 + i * 0.12, i * 0.2]}
          size={[1.08, 0.94, 0.1]}
          tint={i === 2 ? tint : "idle"}
        />
        <Line
          p={p}
          a={[-0.48 + i * 0.16, -0.58 + i * 0.12, i * 0.2 + 0.11]}
          b={[0.2 + i * 0.16, -0.58 + i * 0.12, i * 0.2 + 0.11]}
          className={mark(tint)}
        />
      </g>
    ))}
    <Cuboid p={p} at={[0.24, -0.35, 0.52]} size={[0.3, 0.3, 0.1]} tint={tint} dashed />
  </g>
);

const SfMMapper = ({ p, tint }: ObjProps) => {
  const cameras: Pt[] = [
    [-0.8, -0.58, 0.28],
    [0.58, -0.58, 0.28],
    [-0.72, 0.46, 0.28],
    [0.62, 0.42, 0.28],
  ];
  const points: Pt[] = [
    [-0.44, -0.18, 0.72],
    [-0.12, -0.3, 0.96],
    [0.22, -0.16, 0.66],
    [-0.3, 0.24, 0.88],
    [0.16, 0.32, 0.74],
  ];

  return (
    <g>
      <Cuboid p={p} at={[-0.92, -0.72, 0]} size={[1.84, 1.44, 0.12]} tint={tint} />
      {cameras.map(([x, y, z], i) => (
        <g key={i}>
          <Cuboid p={p} at={[x, y, z]} size={[0.2, 0.2, 0.18]} tint={tint} />
          <Line p={p} a={[x + 0.1, y + 0.1, z + 0.18]} b={points[i]} className={mark(tint)} />
        </g>
      ))}
      {points.map((point, i) => {
        const [cx, cy] = p(...point);
        return <circle key={i} cx={cx} cy={cy} r={2.2} className={mark(tint)} />;
      })}
    </g>
  );
};

const SfMInitialization = ({ p, tint }: ObjProps) => {
  const points: Pt[] = [
    [-0.82, -0.48, 0.28], [-0.54, -0.12, 0.52], [-0.2, -0.62, 0.36],
    [0.16, -0.32, 0.74], [0.52, -0.54, 0.42], [-0.62, 0.42, 0.54],
    [-0.24, 0.62, 0.32], [0.22, 0.22, 0.62], [0.62, 0.52, 0.48],
  ];

  return (
    <g>
      <Cuboid p={p} at={[-1, -0.76, 0]} size={[2, 1.52, 0.12]} tint={tint} />
      {points.map((point, i) => {
        const [cx, cy] = p(...point);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 2.8 : 1.8}
            className={mark(tint)}
            opacity={0.45 + (i % 3) * 0.18}
          />
        );
      })}
    </g>
  );
};

const TrainingRig = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.9, -0.68, 0]} size={[1.8, 1.36, 0.25]} tint={tint} />
    {[-0.45, 0, 0.45].map((x, i) => (
      <g key={x}>
        <Cuboid
          p={p}
          at={[x - 0.17, -0.32, 0.25]}
          size={[0.34, 0.64, 0.36 + (i % 2) * 0.18]}
          tint={tint}
        />
      </g>
    ))}
    <Line p={p} a={[-0.6, -0.68, 0.28]} b={[0.6, -0.68, 0.28]} className={mark(tint)} />
  </g>
);

const EvaluationBoard = ({ p, tint }: ObjProps) => (
  <g>
    {[-0.76, 0.16].map((x) => (
      <g key={x}>
        <Cuboid p={p} at={[x, -0.62, 0]} size={[0.62, 1.08, 0.12]} tint={tint} />
        <Line p={p} a={[x + 0.12, -0.52, 0.14]} b={[x + 0.5, -0.52, 0.14]} className={mark(tint)} />
        <Line p={p} a={[x + 0.12, -0.2, 0.14]} b={[x + 0.5, -0.2, 0.14]} className={mark(tint)} />
      </g>
    ))}
    {[-0.44, -0.18, 0.08].map((x, i) => (
      <Cuboid
        key={x}
        p={p}
        at={[x, 0.18, 0]}
        size={[0.16, 0.16, 0.34 + i * 0.16]}
        tint={tint}
      />
    ))}
  </g>
);

const CleanupVolume = ({ p, tint }: ObjProps) => {
  const bounds: [Pt, Pt][] = [
    [[-0.7, -0.5, 0.2], [0.7, -0.5, 0.2]],
    [[-0.7, 0.5, 0.2], [0.7, 0.5, 0.2]],
    [[-0.7, -0.5, 0.2], [-0.7, 0.5, 0.2]],
    [[0.7, -0.5, 0.2], [0.7, 0.5, 0.2]],
    [[-0.7, -0.5, 1], [0.7, -0.5, 1]],
    [[-0.7, 0.5, 1], [0.7, 0.5, 1]],
    [[-0.7, -0.5, 1], [-0.7, 0.5, 1]],
    [[0.7, -0.5, 1], [0.7, 0.5, 1]],
    [[-0.7, -0.5, 0.2], [-0.7, -0.5, 1]],
    [[0.7, -0.5, 0.2], [0.7, -0.5, 1]],
    [[-0.7, 0.5, 0.2], [-0.7, 0.5, 1]],
    [[0.7, 0.5, 0.2], [0.7, 0.5, 1]],
  ];
  const points: Pt[] = [
    [-0.48, -0.22, 0.46], [-0.2, -0.18, 0.76], [0.18, -0.2, 0.56],
    [0.42, 0.12, 0.82], [-0.32, 0.2, 0.72], [0.12, 0.3, 0.44],
    [-1.02, 0.3, 0.58], [0.96, -0.62, 0.92],
  ];

  return (
    <g>
      <Cuboid p={p} at={[-1.1, -0.78, 0]} size={[2.2, 1.56, 0.12]} tint="idle" />
      {bounds.map(([a, b], i) => (
        <Line key={i} p={p} a={a} b={b} className={mark(tint)} />
      ))}
      {points.map((point, i) => {
        const [cx, cy] = p(...point);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i > 5 ? 2.2 : 2.6}
            className={i > 5 ? "fill-muted-foreground/35" : mark(tint)}
          />
        );
      })}
    </g>
  );
};

const ExportViewer = ({ p, tint }: ObjProps) => {
  const [labelX, labelY] = p(-0.88, -0.22, 0.66);
  const dots: Pt[] = [
    [-0.02, -0.18, 1.02], [0.22, -0.4, 1.1], [0.46, -0.2, 1.04],
    [0.08, 0.12, 1.12], [0.4, 0.16, 1.06],
  ];
  return (
    <g>
      <Cuboid p={p} at={[-1.38, -0.54, 0]} size={[0.62, 1.08, 0.9]} tint={tint} />
      <text x={labelX} y={labelY} textAnchor="middle" className="fill-foreground/70 text-[6px]">
        PLY
      </text>
      <Cuboid p={p} at={[-0.02, -0.62, 0]} size={[1.12, 1.24, 1.18]} tint={tint} />
      <Line p={p} a={[0.12, -0.62, 0.88]} b={[0.94, -0.62, 0.88]} className={mark(tint)} />
      {dots.map((dot, i) => {
        const [cx, cy] = p(...dot);
        return <circle key={i} cx={cx} cy={cy} r={2} className={mark(tint)} />;
      })}
    </g>
  );
};

type SplatNode =
  | "capture"
  | "frames"
  | "sfm"
  | "initialize"
  | "train"
  | "evaluate"
  | "cleanup"
  | "export";
type SplatEdge =
  | "capture-frames"
  | "frames-sfm"
  | "sfm-initialize"
  | "initialize-train"
  | "train-evaluate"
  | "evaluate-cleanup"
  | "cleanup-export";

const SPLAT_NODES: Record<SplatNode, IsoNode> = {
  capture: { x: 72, y: 86, title: "01 Capture", sub: "150-400 images", Obj: CaptureRig },
  frames: { x: 224, y: 86, title: "02 Prep frames", sub: "sharpness + masks", Obj: FramePreparation },
  sfm: { x: 376, y: 86, title: "03 COLMAP SfM", sub: "poses + sparse cloud", Obj: SfMMapper },
  initialize: { x: 528, y: 86, title: "04 Initialize", sub: "sparse points", Obj: SfMInitialization },
  train: { x: 528, y: 290, title: "05 Train", sub: "gsplat / splatfacto", Obj: TrainingRig },
  evaluate: { x: 376, y: 290, title: "06 Evaluate", sub: "held-out views", Obj: EvaluationBoard },
  cleanup: { x: 224, y: 290, title: "07 Cleanup", sub: "prune + crop", Obj: CleanupVolume },
  export: { x: 72, y: 290, title: "08 Export + web", sub: "PLY to viewer", Obj: ExportViewer },
};

const SPLAT_ORDER: SplatNode[] = [
  "capture",
  "frames",
  "sfm",
  "initialize",
  "train",
  "evaluate",
  "cleanup",
  "export",
];
const SPLAT_EDGE_ORDER: SplatEdge[] = [
  "capture-frames",
  "frames-sfm",
  "sfm-initialize",
  "initialize-train",
  "train-evaluate",
  "evaluate-cleanup",
  "cleanup-export",
];

const SPLAT_EDGES: Record<SplatEdge, { d: string; arrow?: [number, number, number] }> = {
  "capture-frames": {
    d: "M72 86 C 120 58, 176 58, 224 86",
    arrow: [210, 81, 20],
  },
  "frames-sfm": {
    d: "M224 86 C 272 58, 328 58, 376 86",
    arrow: [362, 81, 20],
  },
  "sfm-initialize": {
    d: "M376 86 C 424 58, 480 58, 528 86",
    arrow: [514, 81, 20],
  },
  "initialize-train": {
    d: "M528 86 C 582 126, 582 250, 528 290",
    arrow: [542, 278, 155],
  },
  "train-evaluate": {
    d: "M528 290 C 480 318, 424 318, 376 290",
    arrow: [390, 295, 160],
  },
  "evaluate-cleanup": {
    d: "M376 290 C 328 318, 272 318, 224 290",
    arrow: [238, 295, 160],
  },
  "cleanup-export": {
    d: "M224 290 C 176 318, 120 318, 72 290",
    arrow: [86, 295, 160],
  },
};

const SPLAT_STAGE_DETAILS: Pick<IsoScene<SplatNode, SplatEdge>, "label" | "caption" | "pills">[] = [
  {
    label: "Capture",
    caption:
      "Lock focus, exposure, ISO, and white balance; capture a fast-shutter orbit at 2-3 heights with 70-80% overlap and real translation, or record steady video.",
    pills: { capture: { text: "150-400 sharp images", tone: "muted" } },
  },
  {
    label: "Frame prep",
    caption:
      "For video, extract 5-6 fps; keep the sharpest frame per 3-frame window, remove duplicates, blur, and flicker, then mask moving objects with SAM2.",
    pills: { frames: { text: "sharpness + SAM2 masks", tone: "ok" } },
  },
  {
    label: "SfM",
    caption:
      "COLMAP matching and mapping produce camera poses and a sparse cloud. Check at least 95% registered images, under 1 px reprojection error, and one connected model before training.",
    pills: { sfm: { text: "validate poses first", tone: "ok" } },
  },
  {
    label: "Initialize",
    caption:
      "Start from sparse SfM points; optionally add MVS or depth-lifted points for textureless regions, then check scene scale and extent.",
    pills: { initialize: { text: "sparse cloud", tone: "ok" } },
  },
  {
    label: "Train",
    caption:
      "Use gsplat or Nerfstudio Splatfacto. Hold out every 8th image, run a 1/4-resolution smoke test, then train at 1/2 or full resolution while monitoring PSNR and Gaussian count.",
    pills: { train: { text: "7k test / ~30k full", tone: "ok" } },
  },
  {
    label: "Evaluate",
    caption:
      "Measure PSNR, SSIM, and LPIPS on held-out views; compare train and held-out quality and inspect novel-view fly-throughs. Recheck SfM first when quality is poor.",
    pills: { evaluate: { text: "held-out metrics", tone: "ok" } },
  },
  {
    label: "Cleanup",
    caption:
      "Prune low-opacity Gaussians, remove statistical outliers, crop to the subject bounds, and hand-clear remaining floaters in SuperSplat.",
    pills: { cleanup: { text: "0.01-0.05 opacity", tone: "ok" } },
  },
  {
    label: "Export + web",
    caption:
      "Export PLY, compress to SPZ, SOG, or compressed PLY, then recheck quality. Load a web viewer; use about 1M Gaussians or LODs for constrained devices.",
    pills: { export: { text: "PLY -> SPZ / SOG", tone: "ok" } },
  },
];

const SPLAT_SCENES: IsoScene<SplatNode, SplatEdge>[] = SPLAT_STAGE_DETAILS.map(
  (stage, stageIndex) => {
    const nodes: Partial<Record<SplatNode, "ok" | "dim">> = {};
    const edges: Partial<Record<SplatEdge, "ok">> = {};

    SPLAT_ORDER.forEach((node, index) => {
      nodes[node] = index <= stageIndex ? "ok" : "dim";
    });
    SPLAT_EDGE_ORDER.forEach((edge, index) => {
      if (index < stageIndex) edges[edge] = "ok";
    });

    return { ...stage, nodes, edges };
  },
);

export function GaussianSplatPipeline() {
  return (
    <IsoStory
      tone="text-sky-500"
      h={390}
      label="Eight-stage Gaussian Splatting process: property capture, frame preparation, COLMAP structure from motion, initialization, training, evaluation, cleanup, and compressed web delivery"
      stageDurationMs={1000}
      nodes={SPLAT_NODES}
      order={SPLAT_ORDER}
      edges={SPLAT_EDGES}
      scenes={SPLAT_SCENES}
    />
  );
}

const WebClient = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.78, -0.55, 0]} size={[1.56, 1.1, 0.9]} tint={tint} />
    <Line p={p} a={[-0.78, -0.55, 0.72]} b={[0.78, -0.55, 0.72]} className={mark(tint)} />
  </g>
);

const MobileClient = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.48, -0.72, 0]} size={[0.96, 1.44, 0.28]} tint={tint} />
    <Line p={p} a={[-0.28, -0.72, 0.29]} b={[0.28, -0.72, 0.29]} className={mark(tint)} />
  </g>
);

const ApiGateway = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.82, -0.64, 0]} size={[1.64, 1.28, 1.04]} tint={tint} />
    <Line p={p} a={[-0.52, -0.64, 0.74]} b={[0.52, -0.64, 0.74]} className={mark(tint)} />
    <Line p={p} a={[-0.52, -0.64, 0.42]} b={[0.28, -0.64, 0.42]} className={mark(tint)} />
  </g>
);

const DjangoAuthority = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.92, -0.68, 0]} size={[1.84, 1.36, 1.18]} tint={tint} />
    {[0.38, 0.7, 1.02].map((z) => (
      <Line key={z} p={p} a={[-0.56, -0.68, z]} b={[0.56, -0.68, z]} className={mark(tint)} />
    ))}
  </g>
);

const RedisState = ({ p, tint }: ObjProps) => (
  <g>
    {[0, 1, 2].map((i) => (
      <Cuboid
        key={i}
        p={p}
        at={[-0.78 + i * 0.12, -0.54 + i * 0.1, i * 0.32]}
        size={[1.32, 1.08, 0.24]}
        tint={tint}
      />
    ))}
  </g>
);

const RealtimeState = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.92, -0.68, 0]} size={[1.84, 1.36, 0.16]} tint={tint} />
    {[-0.45, 0.45].flatMap((x) =>
      [-0.32, 0.32].map((y) => (
        <Cuboid
          key={`${x}-${y}`}
          p={p}
          at={[x - 0.14, y - 0.14, 0.18]}
          size={[0.28, 0.28, 0.46]}
          tint={tint}
        />
      )),
    )}
  </g>
);

const PaymentService = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.9, -0.58, 0]} size={[1.8, 1.16, 0.5]} tint={tint} />
    <Line p={p} a={[-0.64, -0.58, 0.52]} b={[0.64, -0.58, 0.52]} className={mark(tint)} />
    <Line p={p} a={[-0.64, -0.58, 0.26]} b={[-0.06, -0.58, 0.26]} className={mark(tint)} />
  </g>
);

const PrivateAdmin = ({ p, tint }: ObjProps) => (
  <g>
    <Cuboid p={p} at={[-0.78, -0.56, 0]} size={[1.56, 1.12, 0.72]} tint={tint} />
    <Line p={p} a={[-0.5, -0.56, 0.58]} b={[0.5, -0.56, 0.58]} className={mark(tint)} />
    <path
      d={path(p, [
        [-0.18, 0.2, 0.78],
        [-0.18, -0.02, 0.78],
        [0.18, -0.02, 0.78],
        [0.18, 0.2, 0.78],
      ])}
      className={`fill-none stroke-[1.1] ${mark(tint)}`}
    />
  </g>
);

const CylinderNode = ({ p, tint }: ObjProps) => (
  <Cylinder p={p} r={0.82} h={1.12} bands={[0.38, 0.76]} tint={tint} />
);

type XentroNode =
  | "web"
  | "mobile"
  | "gateway"
  | "django"
  | "admin"
  | "razorpay"
  | "postgres"
  | "redis"
  | "firebase";
type XentroEdge =
  | "web-gateway"
  | "mobile-gateway"
  | "gateway-django"
  | "django-postgres"
  | "gateway-redis"
  | "django-redis"
  | "django-firebase"
  | "django-razorpay"
  | "admin-django";

const XENTRO_NODES: Record<XentroNode, IsoNode> = {
  web: { x: 62, y: 76, title: "Web client", sub: "Next.js", Obj: WebClient },
  mobile: { x: 62, y: 184, title: "Mobile client", sub: "framework neutral", Obj: MobileClient },
  gateway: { x: 215, y: 130, size: 3.5, title: "Go / Gin", sub: "only public API", Obj: ApiGateway },
  django: { x: 374, y: 130, size: 3.8, title: "Django", sub: "business authority", Obj: DjangoAuthority },
  admin: { x: 530, y: 58, title: "Admin", sub: "private · Django-managed", Obj: PrivateAdmin },
  razorpay: { x: 530, y: 202, title: "Razorpay", sub: "payments + webhooks", Obj: PaymentService },
  postgres: { x: 486, y: 346, title: "PostgreSQL", sub: "single source of truth", Obj: CylinderNode },
  redis: { x: 320, y: 346, title: "Redis", sub: "cache · sessions · limits", Obj: RedisState },
  firebase: { x: 154, y: 346, title: "Firebase RTDB", sub: "UX realtime state", Obj: RealtimeState },
};

const XENTRO_EDGES: Record<
  XentroEdge,
  {
    d: string;
    arrow?: [number, number, number];
    arrowStart?: [number, number, number];
    label?: { text: string; x: number; y: number };
  }
> = {
  "web-gateway": {
    d: "M62 76 C 116 72, 165 102, 215 130",
    arrow: [202, 123, 30],
  },
  "mobile-gateway": {
    d: "M62 184 C 116 190, 166 157, 215 130",
    arrow: [202, 137, -30],
  },
  "gateway-django": {
    d: "M215 130 C 265 104, 324 104, 374 130",
    arrow: [360, 124, 20],
    arrowStart: [229, 124, 160],
    label: { text: "gRPC", x: 294, y: 103 },
  },
  "django-postgres": {
    d: "M374 130 C 426 180, 465 258, 486 346",
    arrow: [482, 331, 78],
  },
  "gateway-redis": {
    d: "M215 130 C 236 210, 282 287, 320 346",
    arrow: [311, 332, 55],
    label: { text: "rate limits", x: 262, y: 256 },
  },
  "django-redis": {
    d: "M374 130 C 365 210, 341 285, 320 346",
    arrow: [323, 331, 105],
    label: { text: "cache / sessions", x: 359, y: 256 },
  },
  "django-firebase": {
    d: "M374 130 C 312 210, 220 286, 154 346",
    arrow: [166, 333, 135],
    arrowStart: [364, 143, 225],
    label: { text: "realtime", x: 262, y: 266 },
  },
  "django-razorpay": {
    d: "M374 130 C 427 128, 480 168, 530 202",
    arrow: [517, 194, 35],
    arrowStart: [389, 130, 180],
    label: { text: "payments / webhooks", x: 462, y: 148 },
  },
  "admin-django": {
    d: "M530 58 C 478 58, 420 92, 374 130",
    arrow: [386, 120, 140],
    label: { text: "private path", x: 462, y: 80 },
  },
};

const XENTRO_SCENES: IsoScene<XentroNode, XentroEdge>[] = [
  {
    label: "Public API",
    caption:
      "Next.js and the framework-neutral mobile client send requests only through Go/Gin, the platform's sole public API.",
    nodes: { web: "ok", mobile: "ok", gateway: "ok", django: "dim", admin: "dim", razorpay: "dim", postgres: "dim", redis: "dim", firebase: "dim" },
    edges: { "web-gateway": "ok", "mobile-gateway": "ok" },
    pills: { gateway: { text: "public boundary", tone: "ok" } },
  },
  {
    label: "gRPC",
    caption:
      "Go/Gin communicates with Django over gRPC. Django owns validation, authorization, and business rules; clients do not own business logic.",
    nodes: { web: "dim", mobile: "dim", gateway: "ok", django: "ok", admin: "dim", razorpay: "dim", postgres: "dim", redis: "dim", firebase: "dim" },
    edges: { "web-gateway": "ok", "mobile-gateway": "ok", "gateway-django": "ok" },
    pills: { django: { text: "business authority", tone: "ok" } },
  },
  {
    label: "Write path",
    caption:
      "Critical writes follow Client → Go → Django → PostgreSQL, keeping PostgreSQL as the single source of truth.",
    nodes: { web: "ok", mobile: "ok", gateway: "ok", django: "ok", postgres: "ok", admin: "dim", razorpay: "dim", redis: "dim", firebase: "dim" },
    edges: { "web-gateway": "ok", "mobile-gateway": "ok", "gateway-django": "ok", "django-postgres": "ok" },
    pills: { postgres: { text: "system of record", tone: "ok" } },
  },
  {
    label: "State",
    caption:
      "Redis supports caching, sessions, rate limits, and ephemeral state. Firebase Realtime Database carries UX-related realtime state.",
    nodes: { gateway: "ok", django: "ok", redis: "ok", firebase: "ok", web: "dim", mobile: "dim", admin: "dim", razorpay: "dim", postgres: "dim" },
    edges: { "gateway-redis": "dotted", "django-redis": "dotted", "django-firebase": "dotted" },
    pills: {
      redis: { text: "supporting state", tone: "muted" },
      firebase: { text: "UX realtime", tone: "muted" },
    },
  },
  {
    label: "Payments",
    caption:
      "Django owns the payment workflow with Razorpay requests and webhooks; administration remains private and Django-managed.",
    nodes: { django: "ok", razorpay: "ok", admin: "ok", web: "dim", mobile: "dim", gateway: "dim", postgres: "dim", redis: "dim", firebase: "dim" },
    edges: { "django-razorpay": "ok", "admin-django": "dotted" },
    pills: {
      razorpay: { text: "payment integration", tone: "ok" },
      admin: { text: "internal only", tone: "muted" },
    },
  },
];

export function XentroPlatformArchitecture() {
  return (
    <IsoStory
      tone="text-violet-500"
      h={455}
      label="Xentro service architecture: Next.js and mobile clients through the sole Go/Gin public API to Django over gRPC, with PostgreSQL, Redis, Firebase Realtime Database, Razorpay, and private Django administration"
      stageDurationMs={3200}
      nodes={XENTRO_NODES}
      order={[
        "web",
        "mobile",
        "gateway",
        "django",
        "admin",
        "razorpay",
        "firebase",
        "redis",
        "postgres",
      ]}
      edges={XENTRO_EDGES}
      scenes={XENTRO_SCENES}
    />
  );
}
