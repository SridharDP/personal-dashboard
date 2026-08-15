import { prisma } from "@/lib/db";

export async function getMarketSnapshot() {
  const assets = await prisma.marketAsset.findMany({
    include: {
      prices: {
        orderBy: { asOf: "desc" },
        take: 1
      }
    },
    orderBy: [{ market: "asc" }, { name: "asc" }]
  });

  return assets.map((asset) => ({
    id: asset.id,
    symbol: asset.symbol,
    name: asset.name,
    market: asset.market,
    category: asset.category,
    price: asset.prices[0]?.price ?? 0,
    changePct: asset.prices[0]?.changePct ?? 0,
    asOf: asset.prices[0]?.asOf
  }));
}
