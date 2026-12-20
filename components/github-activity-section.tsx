"use client";

import { useEffect, useState } from "react";
import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import { GithubIcon } from "@/components/icons";
import GitHubGraph from "@/components/ui/github-graph";
import { USER } from "@/lib/data/profile";

export function GitHubActivitySection() {
  const [commitCount, setCommitCount] = useState<number | null>(null);
  const [commitCountFailed, setCommitCountFailed] = useState(false);

  useEffect(() => {
    let active = true;

    const loadTodayCommits = async () => {
      const now = new Date();
      const date = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
      const params = new URLSearchParams({
        date,
        timezoneOffset: String(now.getTimezoneOffset()),
      });

      try {
        const response = await fetch(
          `/api/github-commits-today?${params.toString()}`,
        );
        if (!response.ok) throw new Error("Commit count request failed.");

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("commitCount" in result) ||
          typeof result.commitCount !== "number" ||
          !Number.isSafeInteger(result.commitCount) ||
          result.commitCount < 0
        ) {
          throw new Error("Commit count response was invalid.");
        }

        if (active) {
          setCommitCount(result.commitCount);
          setCommitCountFailed(false);
        }
      } catch {
        if (active) {
          setCommitCount(null);
          setCommitCountFailed(true);
        }
      }
    };

    void loadTodayCommits();
    const interval = window.setInterval(() => void loadTodayCommits(), 300000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const commitStatus = commitCountFailed
    ? "Couldn't load today's contributions"
    : commitCount === null
      ? "Loading today's contributions…"
      : commitCount === 0
        ? "No contributions yet today"
        : `${commitCount} contribution${commitCount === 1 ? "" : "s"} today`;

  return (
    <Panel>
      <PanelHeader className="pt-6 pb-2">
        <PanelTitle>GitHub Activity</PanelTitle>
      </PanelHeader>
      <div className="flex justify-end px-4 pt-3">
        <span
          aria-live="polite"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <GithubIcon className="h-3 w-3 text-foreground/70" aria-hidden="true" />
          {commitStatus}
        </span>
      </div>
      <div className="px-4 pb-4 pt-3">
        <GitHubGraph username={USER.username} />
      </div>
    </Panel>
  );
}
