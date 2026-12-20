import type { Metadata } from "next";
import React from "react";
import { PageTopHatch } from "@/components/layout-primitives";
import { SpotlightCard } from "@/components/spotlight-card";
import { PROJECTS } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 496 512"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
    </svg>
  );
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto min-h-svh md:max-w-4xl">
      <PageTopHatch />

      <div className="px-4 py-3">
        <h1 className="font-pixel text-3xl font-semibold">Projects</h1>
      </div>

      <div className="p-4">
        <p className="font-mono text-sm text-muted-foreground">
          A selection of projects exploring AI agents, generative worlds,
          privacy, on-chain payments, and travel.
        </p>
      </div>

      <div className="pt-0">
        <div className="relative">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className="p-2"
              >
                <SpotlightCard>
                  {project.image && (
                    <img
                      alt={project.title}
                      width={600}
                      height={400}
                      decoding="async"
                      src={project.image}
                      className="h-52 w-full rounded-lg object-cover object-top"
                    />
                  )}

                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-base leading-snug font-semibold capitalize">
                      <span className="mr-2 font-mono text-sm text-muted-foreground/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {project.title}
                    </h2>
                  </div>

                  <p className="px-1 text-sm text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 px-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border bg-background px-1.5 py-0.5 text-xs text-muted-foreground shadow-xs transition-all hover:shadow-none"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-2 flex items-center border-t border-dashed border-border pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center text-sm text-nowrap text-muted-foreground transition-colors hover:text-foreground"
                          style={
                            project.githubUrl
                              ? { borderRight: "1px dashed var(--color-border)" }
                              : undefined
                          }
                        >
                          Live link
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          GitHub
                          <GitHubIcon className="size-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
