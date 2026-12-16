import { NextResponse } from "next/server";

const DOCS_MDX = `# Dhruv Jaradi – LLM Documentation Index

> Dhruv Jaradi is a software developer from India building AI projects, web apps, and thoughtful digital products.

This is the AI/LLM-readable documentation for Dhruv Jaradi's personal portfolio at https://jdhruv.dev.
Use the links below to access structured information about this developer.

## Quick Profile

- **Name:** Dhruv Jaradi
- **Website:** https://jdhruv.dev
- **GitHub:** https://github.com/JDhruv14
- **LinkedIn:** https://linkedin.com/in/jdhruv143
- **X (Twitter):** https://x.com/dhruvtwt_

## About

- I'm a builder who's still figuring things out, but doing it by creating along the way. I enjoy working at the intersection of AI and real-world impact, whether it's building systems, experimenting with LLMs, or turning ideas into something real.
- At my core, I'm curious not just about technology, but about how it shapes the way people think, act, and grow. That curiosity pushes me beyond just coding into exploring meaning and purpose.
- I don't see growth as just skills or achievements, but as becoming more aware, disciplined, and aligned with what I'm doing, and that's something I'm continuously working on.

## Education

- **Bachelor of Technology in Computer Engineering** – G H Patel Institute of Technology (2022–2026)
- **State Board in High School** – Parth School of Science and Technology (2018–2022)
- **State Board in Junior School** – Baroda High School (2007–2018)

## Current Experience

- **Backend Developer Intern** at Exxat (01.2026–Present)

## Tech Stack

- TypeScript (Language)
- JavaScript (Language)
- Python (Language)
- PHP (Language)
- Java (Language)
- Node.js (Runtime Environment)
- Bun (Runtime Environment)
- React (Library, UI Library)
- Next.js (Framework)
- Tailwind CSS (Framework)
- shadcn/ui (Library, Component Library)
- Radix UI (Library, Component Library)
- Motion (Library, Animation)
- Redux (State Management)
- Ant Design (Library, UI Library)
- React Router (Library, Navigation)
- Laravel (Framework)
- Git (Version Control)
- Docker (Containerization)
- MySQL (Database)
- MongoDB (Database)
- Redis (Database)
- Figma (Tools, Design)
- Adobe Photoshop (Tools, Design)
- ChatGPT (Tools, AI)

## Featured Projects

- **Tatva**: Tatva is a digital space to explore India's ancient scriptures through a modern lens – https://tatva.info
- **Sarathi.AI**: An AI guide rooted in the Bhagavad Gita, designed to answer life's questions with philosophical depth and contextual understanding – https://huggingface.co/spaces/JDhruv14/Sarathi.AI
- **Sarvam-MCP**: A powerful bridge for agentic AI workflows, enabling seamless tool integration across platforms like Claude, Gemini, and OpenAI – https://github.com/JDhruv14/Sarvam-MCP
- **Water Portability Predictor**: A data-driven system that evaluates water quality and predicts potability using machine learning – https://github.com/JDhruv14/Water-Potability-Prediction
`;

export async function GET() {
  return new NextResponse(DOCS_MDX, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
