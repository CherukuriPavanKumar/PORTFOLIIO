import { NextResponse } from "next/server";
import { USER } from "@/lib/data/profile";

let visitorCount = USER.initialVisitorCount;

export async function GET() {
  return NextResponse.json({ count: visitorCount });
}

export async function POST() {
  visitorCount += 1;
  return NextResponse.json({ count: visitorCount });
}
