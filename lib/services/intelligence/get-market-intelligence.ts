import { prisma } from "@/lib/db";
import { calculateMarketBias } from "@/lib/rules/market-impact-rules";
import { getMarketSnapshot } from "@/lib/services/markets/get-market-snapshot";

export async function getMarketIntelligence() {
  const [snapshot, seededBias, events] = await Promise.all([
    getMarketSnapshot(),
    prisma.dailyMarketBias.findFirst({ orderBy: { date: "desc" } }),
    prisma.marketEvent.findMany({
      include: { impacts: true },
      orderBy: { occurredAt: "desc" },
      take: 3
    })
  ]);

  const calculated = calculateMarketBias(snapshot);

  return {
    bias: seededBias?.bias ?? calculated.bias,
    cautionLevel: seededBias?.cautionLevel ?? calculated.cautionLevel,
    summary: seededBias?.summary ?? calculated.reasons.join(" "),
    actionNote: seededBias?.actionNote ?? "Use market context as a filter before taking fresh swing entries.",
    reasons: calculated.reasons,
    events
  };
}
