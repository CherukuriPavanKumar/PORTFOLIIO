import { NextResponse } from "next/server";
import { USER } from "@/lib/data/profile";
import { PROJECTS } from "@/lib/data/projects";
import userData from "@/config/userData";

// Built from the same data the site renders, so it cannot drift from the pages.
function buildDocs() {
  const experience = userData.experience
    .map((e) => `- **${e.role}** at ${e.company} (${e.startDate}–${e.endDate})`)
    .join("\n");

  const projects = PROJECTS.map((p) => {
    const url = p.liveUrl ?? p.githubUrl;
    return `- **${p.title}**: ${p.description}${url ? ` – ${url}` : ""}`;
  }).join("\n");

  return `# Pavan Kumar – LLM Documentation Index

> Pavan Kumar is a software engineer building AI systems, LLM-powered products and full-stack web platforms.

This is the AI/LLM-readable documentation for the personal portfolio of Cherukuri Pavan Kumar.
Use the links below to access structured information about this developer.

## Quick Profile

- **Name:** Cherukuri Pavan Kumar
- **GitHub:** ${USER.github}
- **LinkedIn:** ${USER.linkedin}
- **X (Twitter):** ${USER.twitter}
- **Email:** ${USER.email}

## About

- I'm a Software Engineer at WebbHeads, where we're building the AI Operating System for Real-Estate Companies. I care deeply about how things work under the hood and how small details come together to make great products.
- Previously, I worked at Xentro as Tech and Development Head and ran Flashin Studio, an independent agency.
- Beyond day-to-day development, I'm deeply curious about AI systems, LLMs, inference engineering, and the ideas shaping what's next. I like learning by building, experimenting, and following my curiosity wherever it leads.

## Experience

${experience}

## Featured Projects

${projects}
`;
}

export async function GET() {
  return new NextResponse(buildDocs(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
