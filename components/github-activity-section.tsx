"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import { useTheme } from "@/components/theme-provider";
import {
  type ContributionDay,
  GITHUB_2026_FALLBACK,
  GITHUB_2026_TOTAL,
} from "@/lib/data/github-contributions";
import { FALLBACK_WAKATIME } from "@/lib/data/profile";

interface WakaTimeStatus {
  isOnline: boolean;
  todayText: string | null;
  todaySeconds: number;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LIGHT_COLORS = [
  "hsl(0, 0%, 92%)",
  "hsl(0, 0%, 77%)",
  "hsl(0, 0%, 52%)",
  "hsl(0, 0%, 31%)",
  "hsl(0, 0%, 18%)",
];

const DARK_COLORS = [
  "hsl(0, 0%, 18%)",
  "hsl(0, 0%, 31%)",
  "hsl(0, 0%, 52%)",
  "hsl(0, 0%, 70%)",
  "hsl(0, 0%, 77%)",
];

function buildWeeks(contributions: ContributionDay[]) {
  const weeks: Array<Array<ContributionDay | null>> = [];
  if (contributions.length === 0) return { weeks, monthLabels: [] as Array<{ label: string; x: number }> };

  let currentWeek: Array<ContributionDay | null> = Array(7).fill(null);
  const monthLabels: Array<{ label: string; x: number }> = [];
  let lastMonth = -1;

  for (const day of contributions) {
    const dt = new Date(`${day.date}T00:00:00Z`);
    const dow = dt.getUTCDay(); // 0=Sun..6=Sat
    const month = dt.getUTCMonth();

    if (dow === 0 && currentWeek.some((c) => c !== null)) {
      weeks.push(currentWeek);
      currentWeek = Array(7).fill(null);
    }

    currentWeek[dow] = day;

    if (month !== lastMonth) {
      const weekIdx = weeks.length;
      monthLabels.push({ label: MONTHS[month], x: weekIdx * 13 });
      lastMonth = month;
    }
  }

  if (currentWeek.some((c) => c !== null)) {
    weeks.push(currentWeek);
  }

  return { weeks, monthLabels };
}

export function GitHubActivitySection({
  initialContributions = GITHUB_2026_FALLBACK,
}: {
  initialContributions?: ContributionDay[];
}) {
  const { theme } = useTheme();
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [wakatime, setWakatime] = useState<WakaTimeStatus | null>(null);

  useEffect(() => {
    let active = true;
    const loadWaka = async () => {
      try {
        const res = await fetch("/r/w4a2");
        if (res.ok) {
          const data = await res.json();
          if (active) setWakatime(data);
          return;
        }
      } catch {
        // fallback below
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

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(initialContributions),
    [initialContributions]
  );

  const totalCount = useMemo(
    () =>
      initialContributions.reduce((sum, d) => sum + d.count, 0) ||
      GITHUB_2026_TOTAL,
    [initialContributions]
  );

  const palette = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;
  const strokeStyle =
    theme === "dark" ? "rgba(255, 255, 255, 0.04)" : "rgba(0, 0, 0, 0.08)";

  const footerText = hovered
    ? (() => {
        const d = new Date(`${hovered.date}T00:00:00Z`);
        return `${hovered.count} contribution${hovered.count !== 1 ? "s" : ""} on ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
      })()
    : `${totalCount} activities in 2026`;

  const hasTodayCoding = (wakatime?.todaySeconds ?? 0) > 0;

  return (
    <div>
      <Panel>
        <PanelHeader>
          <PanelTitle>GitHub Activity</PanelTitle>
        </PanelHeader>
        <div
          className="github-calendar w-full overflow-x-auto py-2"
          style={{ fontFamily: "var(--font-mono), monospace", fontWeight: 400 }}
        >
          <div className="flex min-w-fit flex-col items-center gap-4 px-6 py-2">
            <div className="flex w-full items-center justify-end">
              {wakatime && (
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
              )}
            </div>

            <article
              className="react-activity-calendar"
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontWeight: 400,
                width: "max-content",
                maxWidth: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "10px",
              }}
            >
              <div
                className="react-activity-calendar__scroll-container"
                style={{
                  maxWidth: "100%",
                  overflow: "auto hidden",
                  paddingTop: "1px",
                }}
              >
                <svg
                  width="686"
                  height="106"
                  viewBox="0 0 686 106"
                  className="react-activity-calendar__calendar"
                  style={{
                    display: "block",
                    overflow: "visible",
                    marginLeft: "29px",
                  }}
                >
                  <g className="react-activity-calendar__legend-weekday">
                    <text
                      x="-8"
                      y="36"
                      dominantBaseline="central"
                      textAnchor="end"
                      fill="currentColor"
                    >
                      Mon
                    </text>
                    <text
                      x="-8"
                      y="62"
                      dominantBaseline="central"
                      textAnchor="end"
                      fill="currentColor"
                    >
                      Wed
                    </text>
                    <text
                      x="-8"
                      y="88"
                      dominantBaseline="central"
                      textAnchor="end"
                      fill="currentColor"
                    >
                      Fri
                    </text>
                  </g>

                  <g className="react-activity-calendar__legend-month">
                    {monthLabels.map((m) => (
                      <text
                        key={`${m.label}-${m.x}`}
                        x={m.x}
                        y="0"
                        dominantBaseline="hanging"
                        fill="currentColor"
                      >
                        {m.label}
                      </text>
                    ))}
                  </g>

                  {weeks.map((week, weekIdx) => (
                    <g key={weekIdx} transform={`translate(${weekIdx * 13}, 0)`}>
                      {week.map((day, dow) => {
                        if (!day) return null;
                        return (
                          <rect
                            key={day.date}
                            x="0"
                            y={18 + dow * 13}
                            width="10"
                            height="10"
                            rx="2.5"
                            ry="2.5"
                            fill={palette[day.level]}
                            data-date={day.date}
                            data-level={day.level}
                            style={{ stroke: strokeStyle }}
                            onMouseEnter={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                          >
                            <title>{`${day.count} contribution${day.count !== 1 ? "s" : ""} on ${day.date}`}</title>
                          </rect>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              </div>

              <div
                className="react-activity-calendar__footer"
                style={{
                  marginLeft: "29px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 16px",
                  whiteSpace: "nowrap",
                }}
              >
                <div className="react-activity-calendar__count">
                  {footerText}
                </div>
                <div
                  className="react-activity-calendar__legend-colors"
                  style={{
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: "3px",
                  }}
                >
                  <span style={{ marginRight: "0.4em" }}>Less</span>
                  {palette.map((color, idx) => (
                    <svg key={idx} width="10" height="10">
                      <rect
                        width="10"
                        height="10"
                        fill={color}
                        rx="2.5"
                        ry="2.5"
                        style={{ stroke: strokeStyle }}
                      />
                    </svg>
                  ))}
                  <span style={{ marginLeft: "0.4em" }}>More</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Panel>
    </div>
  );
}
