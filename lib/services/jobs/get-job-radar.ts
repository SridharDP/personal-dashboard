import { prisma } from "@/lib/db";

export async function getJobRadar() {
  return prisma.jobListing.findMany({
    include: { score: true },
    orderBy: { postedAt: "desc" },
    take: 5
  });
}
