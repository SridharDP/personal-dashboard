import { prisma } from "@/lib/db";
import { scoreIpo } from "@/lib/rules/ipo-rules";

export async function getIpoRadar() {
  const ipos = await prisma.ipo.findMany({
    include: { score: true },
    orderBy: { openDate: "asc" }
  });

  return ipos.map((ipo) => ({
    ...ipo,
    computedScore: scoreIpo(ipo)
  }));
}
