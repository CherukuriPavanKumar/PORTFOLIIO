import { NextResponse } from "next/server";
import { FALLBACK_WAKATIME } from "@/lib/data/profile";

export async function GET() {
  try {
    const res = await fetch("https://jdhruv.dev/r/w4a2", {
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch {
    // Fall back to captured reference state
  }
  return NextResponse.json(FALLBACK_WAKATIME);
}
