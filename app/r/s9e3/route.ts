import { NextResponse } from "next/server";
import { FALLBACK_SPOTIFY } from "@/lib/data/profile";

export async function GET() {
  try {
    const res = await fetch("https://jdhruv.dev/r/s9e3", {
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.title) {
        return NextResponse.json(data);
      }
    }
  } catch {
    // Fall back to captured reference state
  }
  return NextResponse.json(FALLBACK_SPOTIFY);
}
