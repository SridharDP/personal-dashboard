import { NextResponse } from "next/server";
import { getIpoRadar } from "@/lib/services/ipo/get-ipo-radar";

export async function GET() {
  return NextResponse.json(await getIpoRadar());
}
