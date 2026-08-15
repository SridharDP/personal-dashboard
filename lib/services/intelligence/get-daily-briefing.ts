import { prisma } from "@/lib/db";

export async function getDailyBriefing() {
  return prisma.newsItem.findMany({
    orderBy: [{ importance: "desc" }, { publishedAt: "desc" }],
    take: 5
  });
}
