import { NextResponse } from "next/server";
import { USER } from "@/lib/data/profile";

type GitHubEvent = {
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    size?: number;
    before?: string;
    head?: string;
  } | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isGitHubEvent(value: unknown): value is GitHubEvent {
  if (!isRecord(value)) return false;

  const payload = value.payload;
  const repo = value.repo;
  return (
    typeof value.type === "string" &&
    typeof value.created_at === "string" &&
    isRecord(repo) &&
    typeof repo.name === "string" &&
    (payload === null ||
      (isRecord(payload) &&
        (payload.size === undefined || typeof payload.size === "number") &&
        (payload.before === undefined || typeof payload.before === "string") &&
        (payload.head === undefined || typeof payload.head === "string")))
  );
}

async function getPushCommitCount(event: GitHubEvent) {
  const { before, head, size } = event.payload ?? {};
  if (typeof size === "number" && Number.isSafeInteger(size) && size >= 0) {
    return size;
  }
  if (!before || !head || before === "0000000000000000000000000000000000000000") {
    throw new Error("Push event does not include a comparable commit range.");
  }
  if (before === head) return 0;

  const [owner, repository] = event.repo.name.split("/");
  if (!owner || !repository) {
    throw new Error("Push event did not include a valid repository name.");
  }

  const response = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/compare/${encodeURIComponent(before)}...${encodeURIComponent(head)}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) {
    throw new Error("GitHub could not compare the push commit range.");
  }

  const result: unknown = await response.json();
  if (
    !isRecord(result) ||
    typeof result.total_commits !== "number" ||
    !Number.isSafeInteger(result.total_commits) ||
    result.total_commits < 0
  ) {
    throw new Error("GitHub returned an invalid commit comparison.");
  }

  return result.total_commits;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

function getLocalDate(createdAt: string, timezoneOffset: number) {
  const timestamp = Date.parse(createdAt);
  if (Number.isNaN(timestamp)) return null;
  return new Date(timestamp - timezoneOffset * 60_000)
    .toISOString()
    .slice(0, 10);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const date = url.searchParams.get("date");
  const timezoneOffsetParam = url.searchParams.get("timezoneOffset");
  const timezoneOffset = Number(timezoneOffsetParam);

  if (
    !date ||
    !isValidDate(date) ||
    timezoneOffsetParam === null ||
    !Number.isInteger(timezoneOffset) ||
    Math.abs(timezoneOffset) > 840
  ) {
    return NextResponse.json(
      { error: "A valid local date and timezone offset are required." },
      { status: 400 },
    );
  }

  try {
    let commitCount = 0;

    for (let page = 1; page <= 3; page += 1) {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(USER.username)}/events?per_page=100&page=${page}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          next: { revalidate: 300 },
          signal: AbortSignal.timeout(5000),
        },
      );

      if (!response.ok) {
        return NextResponse.json(
          { error: "GitHub's recent events are unavailable." },
          { status: 502 },
        );
      }

      const result: unknown = await response.json();
      if (!Array.isArray(result) || !result.every(isGitHubEvent)) {
        return NextResponse.json(
          { error: "GitHub returned invalid recent events." },
          { status: 502 },
        );
      }

      let foundOlderEvent = false;
      for (const event of result) {
        const eventDate = getLocalDate(event.created_at, timezoneOffset);
        if (!eventDate) {
          return NextResponse.json(
            { error: "GitHub returned an invalid event date." },
            { status: 502 },
          );
        }

        if (eventDate < date) {
          foundOlderEvent = true;
          continue;
        }

        if (eventDate === date && event.type === "PushEvent") {
          commitCount += await getPushCommitCount(event);
        }
      }

      if (foundOlderEvent || result.length < 100) break;
    }

    return NextResponse.json({ commitCount });
  } catch {
    return NextResponse.json(
      { error: "Unable to load recent public GitHub commits." },
      { status: 502 },
    );
  }
}
