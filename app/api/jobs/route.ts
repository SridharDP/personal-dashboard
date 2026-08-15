import { NextResponse } from "next/server";
import { getJobRadar } from "@/lib/services/jobs/get-job-radar";

export async function GET() {
  return NextResponse.json(await getJobRadar());
}
