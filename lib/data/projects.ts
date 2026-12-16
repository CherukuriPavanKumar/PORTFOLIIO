export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "tatva",
    title: "Tatva",
    date: "01.2026",
    description:
      "Tatva is a digital space to explore India's ancient scriptures through a modern lens. It's built for seekers who want to read, reflect, and understand timeless wisdom without barriers.",
    image: "/projects/tatva.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Supabase"],
    liveUrl: "https://tatva.info",
    githubUrl: "https://github.com/JDhruv14/tatva",
  },
  {
    id: "sarathi-ai",
    title: "Sarathi.AI",
    date: "10.2025",
    description:
      "An AI guide rooted in the Bhagavad Gita, designed to answer life's questions with philosophical depth and contextual understanding. Fine-tuned on a custom dataset, it blends modern LLM capabilities with timeless spiritual insight.",
    image: "/projects/sarathi.ai.png",
    tags: ["Python", "Unsloth.AI", "Gradio"],
    liveUrl: "https://huggingface.co/spaces/JDhruv14/Sarathi.AI",
    githubUrl: "https://huggingface.co/JDhruv14/Qwen2.5-3B-Gita-FT",
  },
  {
    id: "sarvam-mcp",
    title: "Sarvam-MCP",
    date: "06.2025",
    description:
      "A powerful bridge for agentic AI workflows, enabling seamless tool integration across platforms like Claude, Gemini, and OpenAI. Built to simplify how AI systems interact, extend, and collaborate in real-world applications.",
    image: "/projects/sarvam_mcp.png",
    tags: ["Python", "FastMCP", "Docker"],
    githubUrl: "https://github.com/JDhruv14/Sarvam-MCP",
  },
  {
    id: "water-portability-predictor",
    title: "Water Portability Predictor",
    date: "03.2025",
    description:
      "A data-driven system that evaluates water quality and predicts potability using machine learning. It turns raw chemical data into actionable insights, showcasing the power of ML in solving real-world problems.",
    image: "/projects/water.png",
    tags: ["Python", "Pandas", "Scikit-learn", "Numpy", "Streamlit"],
    githubUrl: "https://github.com/JDhruv14/Water-Potability-Prediction",
  },
];
