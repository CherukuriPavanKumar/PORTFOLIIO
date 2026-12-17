"use client";

import { useEffect, useState } from "react";
import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import GitHubGraph from "@/components/ui/github-graph";
import { FALLBACK_WAKATIME, USER } from "@/lib/data/profile";

interface WakaTimeStatus {
  isOnline: boolean;
  todayText: string | null;
  todaySeconds: number;
}

export function GitHubActivitySection() {
  const [wakatime, setWakatime] = useState<WakaTimeStatus | null>(null);

  useEffect(() => {
    let active = true;

    const loadWaka = async () => {
      try {
        const response = await fetch("/r/w4a2");
        if (response.ok) {
          const data: WakaTimeStatus = await response.json();
          if (active) setWakatime(data);
          return;
        }
      } catch {
        // Use the existing snapshot if the status endpoint is unavailable.
      }

      if (active) setWakatime(FALLBACK_WAKATIME);
    };

    void loadWaka();
    const interval = window.setInterval(() => void loadWaka(), 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const hasTodayCoding = (wakatime?.todaySeconds ?? 0) > 0;

  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>GitHub Activity</PanelTitle>
      </PanelHeader>
      {wakatime && (
        <div className="flex justify-end px-4 pt-3">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <svg
              role="img"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="h-3 w-3 text-foreground/70"
              aria-hidden="true"
            >
              <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
            </svg>
            <span>
              {hasTodayCoding ? (
                <>
                  Coded{" "}
                  <span className="font-semibold text-foreground">
                    {wakatime.todayText}
                  </span>{" "}
                  today
                </>
              ) : wakatime.isOnline ? (
                "Coding right now"
              ) : (
                "Didn't code today"
              )}
            </span>
          </span>
        </div>
      )}
      <div className="px-4 pb-4 pt-3">
        <GitHubGraph username={USER.username} />
      </div>
    </Panel>
  );
}
