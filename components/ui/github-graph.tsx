"use client";

import dynamic from "next/dynamic";
import { cloneElement, useEffect, useState } from "react";
import type { Activity, BlockElement } from "react-activity-calendar";
import { useTheme } from "@/components/theme-provider";
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

type Contribution = Activity & { level: 0 | 1 | 2 | 3 | 4 };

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

function isContribution(value: unknown): value is Contribution {
  if (typeof value !== "object" || value === null) return false;
  const contribution = value as Record<string, unknown>;

  return (
    typeof contribution.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(contribution.date) &&
    typeof contribution.count === "number" &&
    Number.isInteger(contribution.count) &&
    contribution.count >= 0 &&
    Number.isInteger(contribution.level) &&
    Number(contribution.level) >= 0 &&
    Number(contribution.level) <= 4
  );
}

function getMonthLabels(contributions: Contribution[]) {
  if (contributions.length === 0) return [];

  const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
  const lastDate = new Date(
    `${contributions[contributions.length - 1].date}T00:00:00Z`,
  );
  const firstWeek = new Date(firstDate);
  firstWeek.setUTCDate(firstWeek.getUTCDate() - firstWeek.getUTCDay());

  const weekCount =
    Math.floor(
      (lastDate.getTime() - firstWeek.getTime()) / (7 * 24 * 60 * 60 * 1000),
    ) + 1;
  const labels: Array<{ label: string; x: number }> = [];
  let lastMonth = -1;

  for (let weekIndex = 0; weekIndex < weekCount; weekIndex++) {
    const weekDate = new Date(firstWeek);
    weekDate.setUTCDate(weekDate.getUTCDate() + weekIndex * 7);
    const month =
      weekIndex === 0 && firstDate > weekDate
        ? firstDate.getUTCMonth()
        : weekDate.getUTCMonth();

    if (month !== lastMonth) {
      labels.push({ label: MONTHS[month], x: weekIndex * 13 });
      lastMonth = month;
    }
  }

  return labels;
}

function formatContributionDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

const CalendarSkeleton = () => (
  <div
    className="animate-pulse"
    style={{ width: 720 }}
    aria-label="Loading contributions"
  >
    <div className="mb-2 h-3 w-full rounded-sm bg-muted/60" />
    <div
      className="grid grid-flow-col gap-[3px]"
      style={{
        gridTemplateRows: "repeat(7, 10px)",
        gridAutoColumns: "10px",
      }}
    >
      {Array.from({ length: 53 * 7 }, (_, i) => (
        <span key={i} className="rounded-[2px] bg-muted" />
      ))}
    </div>
    <div className="mt-3 flex justify-between">
      <span className="h-3 w-40 rounded-sm bg-muted/60" />
      <span className="h-3 w-24 rounded-sm bg-muted/60" />
    </div>
  </div>
);

const ActivityCalendar = dynamic(
  () =>
    import("react-activity-calendar").then((mod) => ({
      default: mod.ActivityCalendar,
    })),
  { ssr: false, loading: CalendarSkeleton },
);

const DARK_COLORS = [
  "hsl(0, 0%, 18%)",
  "hsl(0, 0%, 31%)",
  "hsl(0, 0%, 52%)",
  "hsl(0, 0%, 70%)",
  "hsl(0, 0%, 77%)",
];

const LIGHT_COLORS = [
  "hsl(0, 0%, 92%)",
  "hsl(0, 0%, 77%)",
  "hsl(0, 0%, 52%)",
  "hsl(0, 0%, 31%)",
  "hsl(0, 0%, 18%)",
];

const GitHubGraph = ({
  username,
  profileSrc,
}: {
  username: string;
  profileSrc?: string;
}) => {
  const { theme } = useTheme();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [hovered, setHovered] = useState<Contribution | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadContributions = async () => {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last&client=react-github-calendar`,
          { signal: controller.signal, cache: "no-store" },
        );
        if (!response.ok) {
          throw new Error(`Contribution service returned ${response.status}.`);
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("contributions" in result) ||
          !Array.isArray(result.contributions) ||
          !result.contributions.every(isContribution) ||
          result.contributions.length === 0
        ) {
          throw new Error("Contribution service returned invalid data.");
        }

        setContributions(result.contributions);
        setError(null);
      } catch (loadError) {
        if (controller.signal.aborted) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load contributions.",
        );
      }
    };

    void loadContributions();
    return () => controller.abort();
  }, [username]);

  const totalCount = contributions.reduce(
    (total, contribution) => total + contribution.count,
    0,
  );
  const hoveredText = hovered
    ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${formatContributionDate(hovered.date)}`
    : `${totalCount} contributions in the last year`;
  const colors = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;
  const monthLabels = getMonthLabels(contributions);

  return (
    <TooltipProvider delay={0}>
      <div className="w-full overflow-x-auto">
        {profileSrc && (
          <div className="px-1 pb-2">
            <Tooltip>
              <TooltipTrigger
                render={(triggerProps) => (
                  <a
                    {...triggerProps}
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground border-b border-dashed border-foreground/60 transition-colors hover:text-foreground"
                  >
                    @{username}
                  </a>
                )}
              />
              <TooltipPopup
                side="top"
                className="overflow-hidden p-0 **:data-[slot=tooltip-viewport]:p-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profileSrc}
                  alt={`${username} on GitHub`}
                  decoding="async"
                  className="block w-[28rem] max-w-[80vw] shrink-0 object-cover"
                />
              </TooltipPopup>
            </Tooltip>
          </div>
        )}
        {error ? (
          <p role="status" className="px-1 py-3 text-sm text-muted-foreground">
            {error}
          </p>
        ) : contributions.length === 0 ? (
          <CalendarSkeleton />
        ) : (
          <div className="min-w-fit">
            <div
              aria-hidden="true"
              className="relative h-[18px] text-[10px]"
              style={{ marginLeft: 26 }}
            >
              {monthLabels.map(({ label, x }) => (
                <span
                  key={`${label}-${x}`}
                  className="absolute top-0"
                  style={{ left: x }}
                >
                  {label}
                </span>
              ))}
            </div>
            <ActivityCalendar
              data={contributions}
              theme={{ dark: DARK_COLORS, light: LIGHT_COLORS }}
              colorScheme={theme}
              blockSize={10}
              blockMargin={3}
              blockRadius={2}
              fontSize={10}
              weekStart={0}
              showWeekdayLabels={["mon", "wed", "fri"]}
              showMonthLabels={false}
              showTotalCount={false}
              showColorLegend={false}
              className="github-calendar-old-ui"
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontWeight: 400,
              }}
              renderBlock={(block: BlockElement, activity: Activity) =>
                cloneElement(block, {
                  onMouseEnter: () =>
                    setHovered(
                      isContribution(activity) ? activity : null,
                    ),
                  onMouseLeave: () => setHovered(null),
                })
              }
            />
            <div
              className="flex flex-wrap gap-x-4 gap-y-1 whitespace-nowrap pt-2 text-[10px]"
              style={{ marginLeft: 29 }}
            >
              <span>{hoveredText}</span>
              <span className="ml-auto flex items-center gap-[3px]">
                <span className="mr-1">Less</span>
                {colors.map((color, index) => (
                  <svg key={index} width="10" height="10" aria-hidden="true">
                    <rect
                      width="10"
                      height="10"
                      fill={color}
                      rx="2"
                      ry="2"
                    />
                  </svg>
                ))}
                <span className="ml-1">More</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
};

export default GitHubGraph;
