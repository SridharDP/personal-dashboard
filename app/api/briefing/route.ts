import { NextResponse } from "next/server";
import { getDailyBriefing } from "@/lib/services/intelligence/get-daily-briefing";

export async function GET() {
  return NextResponse.json(await getDailyBriefing());
}
