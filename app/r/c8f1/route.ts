import { NextResponse, type NextRequest } from "next/server";
import {
  getVisitors,
  incrementVisitors,
  isCounterConfigured,
} from "@/lib/visitor-counter";

// Unique-visitor counter: each browser increments the count once, then gets a
// cookie so refreshes and repeat visits only read the current value.
const VISITED_COOKIE = "pk_visited";
const ONE_YEAR = 60 * 60 * 24 * 365;
const BOT_UA =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python|axios|node-fetch/i;

export async function POST(request: NextRequest) {
  if (!isCounterConfigured()) {
    return NextResponse.json({ count: null }, { status: 503 });
  }

  const alreadyCounted = request.cookies.has(VISITED_COOKIE);
  const isBot = BOT_UA.test(request.headers.get("user-agent") ?? "");

  try {
    if (alreadyCounted || isBot) {
      return NextResponse.json({ count: await getVisitors() });
    }

    const res = NextResponse.json({ count: await incrementVisitors() });
    res.cookies.set(VISITED_COOKIE, "1", {
      maxAge: ONE_YEAR,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ count: null }, { status: 502 });
  }
}
