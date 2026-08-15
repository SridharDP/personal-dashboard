import { NextResponse } from "next/server";
import { getMarketSnapshot } from "@/lib/services/markets/get-market-snapshot";

export async function GET() {
  return NextResponse.json(await getMarketSnapshot());
}
