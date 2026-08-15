import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.newsItem.deleteMany();
  await prisma.jobScore.deleteMany();
  await prisma.jobListing.deleteMany();
  await prisma.jobPreference.deleteMany();
  await prisma.tradeSetup.deleteMany();
  await prisma.dailyMarketBias.deleteMany();
  await prisma.sectorImpact.deleteMany();
  await prisma.marketEvent.deleteMany();
  await prisma.ipoScore.deleteMany();
  await prisma.ipo.deleteMany();
  await prisma.marketPrice.deleteMany();
  await prisma.marketAsset.deleteMany();
  await prisma.fireProfile.deleteMany();
  await prisma.insurancePolicy.deleteMany();
  await prisma.bill.deleteMany();
  await prisma.holding.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      name: "Sridhar",
      email: "sridhar@example.com",
      holdings: {
        create: [
          {
            symbol: "NIFTYBEES",
            name: "Nippon India ETF Nifty 50 BeES",
            assetClass: "ETF",
            market: "India",
            quantity: 120,
            averageCost: 214,
            currentPrice: 251
          },
          {
            symbol: "ITBEES",
            name: "Nippon India ETF Nifty IT",
            assetClass: "ETF",
            market: "India",
            quantity: 80,
            averageCost: 32,
            currentPrice: 38
          },
          {
            symbol: "VOO",
            name: "Vanguard S&P 500 ETF",
            assetClass: "Global ETF",
            market: "US",
            quantity: 8,
            averageCost: 410,
            currentPrice: 472,
            currency: "USD"
          }
        ]
      },
      bills: {
        create: [
          {
            name: "Credit Card",
            category: "Debt",
            amount: 18500,
            dueDate: new Date("2026-08-22"),
            recurrence: "MONTHLY"
          },
          {
            name: "Broadband",
            category: "Utility",
            amount: 999,
            dueDate: new Date("2026-08-18"),
            recurrence: "MONTHLY"
          }
        ]
      },
      policies: {
        create: [
          {
            provider: "HDFC ERGO",
            policyType: "Health",
            premium: 22500,
            renewalDate: new Date("2026-10-05"),
            coverage: 1000000
          }
        ]
      },
      fireProfile: {
        create: {
          annualExpense: 900000,
          targetCorpus: 22500000,
          currentCorpus: 1180000,
          monthlyInvesting: 60000,
          safeWithdrawalRate: 4,
          expectedReturn: 10,
          inflation: 6
        }
      },
      jobPreferences: {
        create: [
          {
            role: "AI Full Stack Engineer",
            minPackageLpa: 24,
            locations: "Bengaluru, Hyderabad, Remote",
            skills: "Next.js, TypeScript, Python, LLM, Prisma, PostgreSQL"
          }
        ]
      },
      tradeSetups: {
        create: [
          {
            symbol: "INFY",
            name: "Infosys",
            setupType: "Pullback near support",
            entry: 1518,
            stopLoss: 1474,
            target: 1625,
            timeframe: "7-12 trading days",
            confidence: 62,
            status: "WATCH",
            thesis: "IT sector has a technical pullback setup, but global tech weakness lowers confidence."
          },
          {
            symbol: "INDIGO",
            name: "InterGlobe Aviation",
            setupType: "Crude sensitivity watch",
            entry: 4460,
            stopLoss: 4310,
            target: 4825,
            timeframe: "10-15 trading days",
            confidence: 68,
            status: "WATCH",
            thesis: "Lower crude risk could support airlines if market breadth stays stable."
          }
        ]
      }
    }
  });

  const assets = await Promise.all([
    prisma.marketAsset.create({
      data: {
        symbol: "NIFTY50",
        name: "Nifty 50",
        market: "India",
        category: "Index",
        prices: { create: { price: 24720, changePct: -0.42, asOf: new Date("2026-08-15T09:00:00+05:30") } }
      }
    }),
    prisma.marketAsset.create({
      data: {
        symbol: "NASDAQ",
        name: "Nasdaq Composite",
        market: "US",
        category: "Index",
        prices: { create: { price: 18420, changePct: -1.86, asOf: new Date("2026-08-14T16:00:00-04:00") } }
      }
    }),
    prisma.marketAsset.create({
      data: {
        symbol: "BRENT",
        name: "Brent Crude",
        market: "Global",
        category: "Commodity",
        prices: { create: { price: 82.4, changePct: 2.3, asOf: new Date("2026-08-15T03:00:00Z") } }
      }
    }),
    prisma.marketAsset.create({
      data: {
        symbol: "USDINR",
        name: "USD/INR",
        market: "Currency",
        category: "FX",
        prices: { create: { price: 84.21, changePct: 0.28, asOf: new Date("2026-08-15T09:00:00+05:30") } }
      }
    })
  ]);

  const ipo = await prisma.ipo.create({
    data: {
      name: "Aether Precision Components",
      exchange: "NSE/BSE",
      openDate: new Date("2026-08-20"),
      closeDate: new Date("2026-08-23"),
      priceBand: "410-432",
      lotSize: 34,
      issueSizeCr: 820,
      gmpPct: 18,
      subscriptionX: 3.6,
      revenueGrowthPct: 24,
      roePct: 19,
      debtToEquity: 0.28,
      nicheScore: 8,
      marketShareScore: 7
    }
  });

  await prisma.ipoScore.create({
    data: {
      ipoId: ipo.id,
      financialStrength: 78,
      businessQuality: 82,
      valuationComfort: 64,
      marketSentiment: 74,
      redFlagPenalty: 8,
      totalScore: 74,
      label: "Watch",
      reasoning: "Good growth, clean leverage, and niche manufacturing profile. Valuation needs peer comparison before apply."
    }
  });

  const event = await prisma.marketEvent.create({
    data: {
      type: "GLOBAL_RISK_OFF",
      headline: "US technology indices closed weak while crude moved higher",
      region: "Global",
      source: "Seeded market context",
      severity: 7,
      occurredAt: new Date("2026-08-15T06:30:00+05:30"),
      summary: "Weak US tech sentiment plus higher crude can reduce risk appetite for Indian equities at the open.",
      impacts: {
        create: [
          {
            sector: "IT",
            direction: "Negative",
            confidence: 76,
            reason: "Indian IT often reacts to weak US technology sentiment and lower global risk appetite."
          },
          {
            sector: "Airlines",
            direction: "Negative",
            confidence: 71,
            reason: "Higher crude can pressure aviation fuel costs."
          },
          {
            sector: "Exporters",
            direction: "Positive",
            confidence: 55,
            reason: "A firmer USD/INR can support INR revenue translation for exporters."
          }
        ]
      }
    }
  });

  await prisma.dailyMarketBias.create({
    data: {
      date: new Date("2026-08-15"),
      bias: "Caution",
      cautionLevel: 7,
      summary: "Global cues are weak after a Nasdaq selloff and crude strength. Avoid chasing early breakouts unless breadth improves.",
      actionNote: "Prefer watchlist mode for the first hour. Reduce position size on new swing entries."
    }
  });

  const job = await prisma.jobListing.create({
    data: {
      title: "AI Full Stack Engineer",
      company: "VectorStack Labs",
      location: "Bengaluru / Hybrid",
      packageLpa: 28,
      applyUrl: "https://example.com/jobs/ai-full-stack-engineer",
      source: "Seeded",
      requiredSkills: "Next.js, TypeScript, Python, LLM apps, PostgreSQL",
      postedAt: new Date("2026-08-12")
    }
  });

  await prisma.jobScore.create({
    data: {
      jobListingId: job.id,
      skillMatch: 82,
      salaryMatch: 100,
      locationMatch: 80,
      growthPotential: 78,
      totalScore: 85,
      prepFocus: "Revise system design for AI apps, Prisma data modeling, and production LLM evaluation patterns."
    }
  });

  await prisma.newsItem.createMany({
    data: [
      {
        title: "AI coding tools add stronger repository-level reasoning",
        category: "Tech",
        source: "Seeded briefing",
        url: "https://example.com/ai-coding",
        publishedAt: new Date("2026-08-15T08:00:00+05:30"),
        summary: "Useful for career prep: employers may expect developers to use AI tools while still understanding architecture deeply.",
        importance: 8
      },
      {
        title: "Crude rises on fresh supply uncertainty",
        category: "Markets",
        source: "Seeded briefing",
        url: "https://example.com/crude",
        publishedAt: new Date("2026-08-15T07:30:00+05:30"),
        summary: "Watch oil-sensitive Indian sectors such as airlines, paints, logistics, and OMCs.",
        importance: 7
      }
    ]
  });

  console.log(`Seeded dashboard data for ${user.name} with ${assets.length} market assets and event ${event.type}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
