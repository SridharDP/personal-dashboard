import { NextResponse } from "next/server";
import { getWealthSummary } from "@/lib/services/wealth/get-wealth-summary";

export async function GET() {
  return NextResponse.json(await getWealthSummary());
}
