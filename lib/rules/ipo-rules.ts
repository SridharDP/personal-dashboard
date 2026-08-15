import type { Ipo } from "@prisma/client";

export function scoreIpo(ipo: Ipo) {
  const financialStrength = Math.min(100, Math.round(ipo.revenueGrowthPct * 1.8 + ipo.roePct * 1.6 - ipo.debtToEquity * 20));
  const businessQuality = Math.min(100, Math.round(ipo.nicheScore * 6 + ipo.marketShareScore * 5));
  const valuationComfort = ipo.gmpPct > 35 ? 55 : ipo.gmpPct > 15 ? 68 : 74;
  const marketSentiment = Math.min(100, Math.round(ipo.gmpPct * 2 + ipo.subscriptionX * 8));
  const redFlagPenalty = ipo.debtToEquity > 1 ? 18 : ipo.debtToEquity > 0.5 ? 10 : 5;
  const totalScore = Math.round(
    financialStrength * 0.3 +
      businessQuality * 0.25 +
      valuationComfort * 0.2 +
      marketSentiment * 0.15 -
      redFlagPenalty
  );

  const label = totalScore >= 78 ? "Apply candidate" : totalScore >= 65 ? "Watch" : totalScore >= 50 ? "Listing only" : "Avoid";

  return {
    financialStrength,
    businessQuality,
    valuationComfort,
    marketSentiment,
    redFlagPenalty,
    totalScore,
    label
  };
}
