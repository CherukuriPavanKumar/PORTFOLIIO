export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "agent-vortex",
    title: "Agent Vortex",
    description:
      "A personal AI operating system that turns natural-language requests into planned, risk-assessed actions. It coordinates tools across WhatsApp, Gmail, Google Calendar and browser automation, with persistent memory and human approval for sensitive operations.",
    image: "/projects/agent-vortex.png",
    tags: ["Python", "LangGraph", "LiteLLM", "MCP", "PostgreSQL"],
    liveUrl: "https://agent-vortex-sigma.vercel.app/",
    githubUrl: "https://github.com/CherukuriPavanKumar/Agent-Vortex",
  },
  {
    id: "genie",
    title: "GENIE",
    description:
      "An experimental implementation of a generative world model, exploring how AI can learn from video and predict what happens next. Inspired by DeepMind's Genie, the project investigates the building blocks of interactive, generative environments.",
    image: "/projects/genie.png",
    tags: ["Python", "PyTorch", "Deep Learning", "World Models"],
    githubUrl: "https://github.com/CherukuriPavanKumar/GENIE",
  },
  {
    id: "swiftchain",
    title: "SwiftChain",
    description:
      "A blockchain-based cryptocurrency payment platform built on Ethereum. SwiftChain connects users' wallets with smart-contract-powered payment flows, bringing on-chain transactions and currency conversion into a single application.",
    image: "/projects/swiftchain.png",
    tags: ["Next.js", "TypeScript", "Solidity", "Ethereum", "wagmi", "viem"],
    liveUrl: "https://swift-chain-puce.vercel.app/",
    githubUrl: "https://github.com/CherukuriPavanKumar/SwiftChain",
  },
  {
    id: "agent-kavach",
    title: "Agent Kavach",
    description:
      "Built a Chrome extension and MCP server that let AI agents complete browser tasks without receiving saved passwords. In a benchmark I wrote, 8 secrets reached the agent, against 30 with Playwright MCP, and the agent was sent 67% less text. Tested automatically on Linux, Windows and macOS.",
    image: "/projects/agent-kavach.png",
    tags: ["AI Agents", "Privacy", "Browser Automation", "Chrome Extension"],
    liveUrl: "https://agent-kavach.vercel.app/",
    githubUrl: "https://github.com/CherukuriPavanKumar/Agent-Kavach",
  },
  {
    id: "agent-astra",
    title: "Agent Astra",
    description:
      "A multi-agent AI platform that stress-tests startup ideas through five specialist agents, followed by validation, report synthesis, and a Bull/Bear/Realist debate. It streams the analysis live to an interactive dashboard, producing a GO/NO-GO assessment, competitor map, and go-to-market strategy.",
    image: "/projects/agent-astra.png",
    tags: ["Python", "FastAPI", "Next.js", "Multi-Agent Systems", "LLMs", "SSE"],
    liveUrl: "https://agent-astra-beige.vercel.app/",
    githubUrl: "https://github.com/CherukuriPavanKumar/AgentAstra",
  },
  {
    id: "tripspark",
    title: "TripSpark",
    description:
      "A travel booking platform inspired by Airbnb, designed to make discovering stays and booking accommodations straightforward. It brings property listings, travel discovery, and booking workflows together in one application.",
    image: "/projects/tripspark.png",
    tags: ["MERN Stack"],
    liveUrl: "https://tripspark.onrender.com/listings",
    githubUrl: "https://github.com/CherukuriPavanKumar/TripSpark",
  },
];
