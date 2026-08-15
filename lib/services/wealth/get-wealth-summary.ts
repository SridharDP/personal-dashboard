import { prisma } from "@/lib/db";

const USD_TO_INR = 84;

export async function getWealthSummary() {
  const user = await prisma.user.findFirst({
    include: {
      holdings: true,
      bills: { orderBy: { dueDate: "asc" }, take: 4 },
      policies: { orderBy: { renewalDate: "asc" }, take: 3 },
      fireProfile: true,
      tradeSetups: { orderBy: { confidence: "desc" }, take: 4 }
    }
  });

  if (!user) return null;

  const holdings = user.holdings.map((holding) => {
    const fx = holding.currency === "USD" ? USD_TO_INR : 1;
    const invested = holding.quantity * holding.averageCost * fx;
    const current = holding.quantity * holding.currentPrice * fx;
    return {
      ...holding,
      invested,
      current,
      gain: current - invested,
      gainPct: ((current - invested) / invested) * 100
    };
  });

  const totalInvested = holdings.reduce((sum, holding) => sum + holding.invested, 0);
  const totalCurrent = holdings.reduce((sum, holding) => sum + holding.current, 0);
  const fire = user.fireProfile;
  const fireProgress = fire ? (fire.currentCorpus / fire.targetCorpus) * 100 : 0;

  return {
    user,
    holdings,
    totalInvested,
    totalCurrent,
    totalGain: totalCurrent - totalInvested,
    totalGainPct: ((totalCurrent - totalInvested) / totalInvested) * 100,
    fireProgress
  };
}
