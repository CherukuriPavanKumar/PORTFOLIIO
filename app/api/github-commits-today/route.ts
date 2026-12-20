import { NextResponse } from "next/server";
import { USER } from "@/lib/data/profile";

// Today's contribution count, read from the same source as the contribution
// calendar so the two always agree. It includes private contributions when
// they are enabled on the GitHub profile; the public Events API does not.
const CONTRIBUTIONS_URL = "https://github-contributions-api.jogruber.de/v4";

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

function isContribution(value: unknown): value is { date: string; count: number } {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { date?: unknown }).date === "string" &&
    typeof (value as { count?: unknown }).count === "number"
  );
}

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date");
  if (!date || !isValidDate(date)) {
    return NextResponse.json(
      { error: "A valid local date (YYYY-MM-DD) is required." },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      `${CONTRIBUTIONS_URL}/${encodeURIComponent(USER.username)}?y=last`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) throw new Error("Contributions request failed.");

    const result: unknown = await response.json();
    const contributions =
      typeof result === "object" && result !== null
        ? (result as { contributions?: unknown }).contributions
        : undefined;
    if (!Array.isArray(contributions)) throw new Error("Invalid response.");

    const today = contributions.find(
      (c): c is { date: string; count: number } => isContribution(c) && c.date === date,
    );
    const count = today && Number.isSafeInteger(today.count) && today.count >= 0 ? today.count : 0;

    return NextResponse.json({ commitCount: count });
  } catch {
    return NextResponse.json(
      { error: "Unable to load today's GitHub contributions." },
      { status: 502 },
    );
  }
}
