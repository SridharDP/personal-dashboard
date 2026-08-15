import { NextResponse } from "next/server";
import { getMarketIntelligence } from "@/lib/services/intelligence/get-market-intelligence";

export async function GET() {
  return NextResponse.json(await getMarketIntelligence());
}
