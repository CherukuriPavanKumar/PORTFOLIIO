"use client";

import React, { useState } from "react";
import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import { EXPERIENCES, type ExperienceItem } from "@/lib/data/profile";

function ChevronsIcon({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300"
    >
      <path d={open ? "M7 20L12 15L17 20" : "M7 15L12 20L17 15"} />
      <path d={open ? "M7 4L12 9L17 4" : "M7 9L12 4L17 9"} />
    </svg>
  );
}

function ExperienceRow({ item }: { item: ExperienceItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="screen-line-after space-y-4 py-4">
      <div className="flex items-center gap-3">
        <div className="flex size-6 shrink-0 items-center justify-center select-none">
          <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        </div>
        <h3 className="text-lg leading-snug font-medium">
          <a
            className="underline-offset-4 hover:underline"
            href={item.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.company}
          </a>
        </h3>
      </div>

      <div className="relative space-y-4 before:absolute before:left-3 before:h-full before:w-px before:bg-border">
        <div
          data-state={open ? "open" : "closed"}
          data-slot="collapsible"
          className="relative last:before:absolute last:before:h-full last:before:w-4 last:before:bg-background"
        >
          <button
            type="button"
            aria-expanded={open}
            data-state={open ? "open" : "closed"}
            data-slot="collapsible-trigger"
            onClick={() => setOpen((prev) => !prev)}
            className="block w-full text-left relative before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-7 before:-z-1 before:rounded-lg before:transition-[background-color] before:ease-out hover:before:bg-accent-muted"
          >
            <div className="relative z-1 mb-1 flex items-center gap-3">
              <div
                className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground border border-muted-foreground/15 ring-1 ring-edge ring-offset-1 ring-offset-background"
                aria-hidden="true"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-code-xml size-4"
                  aria-hidden="true"
                >
                  <path d="m18 16 4-4-4-4" />
                  <path d="m6 8-4 4 4 4" />
                  <path d="m14.5 4-5 16" />
                </svg>
              </div>

              <h4 className="flex-1 font-medium text-balance">{item.role}</h4>

              <div
                className="shrink-0 text-muted-foreground [&_svg]:size-4"
                aria-hidden="true"
              >
                <ChevronsIcon open={open} />
              </div>
            </div>

            <div className="flex items-center gap-2 pl-9 text-sm text-muted-foreground">
              <dl>
                <dt className="sr-only">Employment Type</dt>
                <dd>{item.employmentType}</dd>
              </dl>
              <div
                data-orientation="vertical"
                role="none"
                data-slot="separator"
                className="shrink-0 bg-border w-px h-4"
              />
              <dl>
                <dt className="sr-only">Employment Period</dt>
                <dd className="flex items-center gap-0.5">
                  <span>{item.periodStart}</span>
                  <span className="font-mono">—</span>
                  <span>{item.periodEnd}</span>
                </dd>
              </dl>
            </div>
          </button>

          {open && (
            <div
              data-state="open"
              data-slot="collapsible-content"
              className="overflow-hidden duration-300 animate-collapsible-fade-down"
            >
              <div
                data-slot="prose"
                className="font-mono text-foreground pt-2 pl-9"
              >
                <p>{item.description}</p>
              </div>
            </div>
          )}

          <ul className="flex flex-wrap gap-1.5 pt-3 pl-9">
            {item.skills.map((skill) => (
              <li key={skill} className="flex">
                <span
                  data-slot="tag"
                  className="inline-flex items-center rounded-lg border bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground dark:bg-zinc-900"
                >
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <div>
      <Panel id="experience">
        <PanelHeader>
          <PanelTitle>Experience</PanelTitle>
        </PanelHeader>
        <div className="pr-2 pl-4">
          {EXPERIENCES.map((item) => (
            <ExperienceRow key={item.id} item={item} />
          ))}
        </div>
      </Panel>
    </div>
  );
}
