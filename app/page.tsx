import { AlertTriangle, BriefcaseBusiness, CalendarClock, Flame, Globe2, LineChart, Newspaper, ShieldCheck, WalletCards } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { SectionPanel } from "@/components/section-panel";
import { formatCompactInr, formatInr, formatPercent } from "@/lib/format";
import { getDailyBriefing } from "@/lib/services/intelligence/get-daily-briefing";
import { getMarketIntelligence } from "@/lib/services/intelligence/get-market-intelligence";
import { getIpoRadar } from "@/lib/services/ipo/get-ipo-radar";
import { getJobRadar } from "@/lib/services/jobs/get-job-radar";
import { getMarketSnapshot } from "@/lib/services/markets/get-market-snapshot";
import { getWealthSummary } from "@/lib/services/wealth/get-wealth-summary";

export default async function Home() {
  const [wealth, marketSnapshot, intelligence, ipos, jobs, briefing] = await Promise.all([
    getWealthSummary(),
    getMarketSnapshot(),
    getMarketIntelligence(),
    getIpoRadar(),
    getJobRadar(),
    getDailyBriefing()
  ]);

  if (!wealth) {
    return <main className="page-shell">No dashboard data found. Run the seed command first.</main>;
  }

  const fire = wealth.user.fireProfile;
  const nextBill = wealth.user.bills[0];
  const nextPolicy = wealth.user.policies[0];

  return (
    <main className="page-shell">
      <header className="app-header">
        <div>
          <span className="eyebrow">Personal Command Center</span>
          <h1>Today&apos;s decisions, not yesterday&apos;s noise.</h1>
        </div>
        <div className={`bias-pill bias-${intelligence.bias.toLowerCase().replace(" ", "-")}`}>
          <AlertTriangle size={18} />
          <span>{intelligence.bias}</span>
        </div>
      </header>

      <section className="metric-grid">
        <MetricCard
          label="Net Worth Tracked"
          value={formatCompactInr(wealth.totalCurrent)}
          detail={`${formatPercent(wealth.totalGainPct)} on tracked investments`}
          icon={<WalletCards size={18} />}
          tone={wealth.totalGain >= 0 ? "good" : "warn"}
        />
        <MetricCard
          label="FIRE Progress"
          value={`${wealth.fireProgress.toFixed(1)}%`}
          detail={fire ? `${formatCompactInr(fire.targetCorpus - fire.currentCorpus)} gap remaining` : "Add FIRE profile"}
          icon={<Flame size={18} />}
        />
        <MetricCard
          label="Next Bill"
          value={nextBill ? formatInr(nextBill.amount) : "Clear"}
          detail={nextBill ? `${nextBill.name} due ${nextBill.dueDate.toLocaleDateString("en-IN")}` : "No upcoming bills"}
          icon={<CalendarClock size={18} />}
          tone={nextBill ? "warn" : "good"}
        />
        <MetricCard
          label="Insurance Renewal"
          value={nextPolicy ? formatCompactInr(nextPolicy.coverage) : "None"}
          detail={nextPolicy ? `${nextPolicy.policyType} renews ${nextPolicy.renewalDate.toLocaleDateString("en-IN")}` : "No renewals tracked"}
          icon={<ShieldCheck size={18} />}
        />
      </section>

      <section className="main-grid">
        <SectionPanel title="Market Bias" eyebrow="Intelligence">
          <div className="bias-summary">
            <div>
              <strong>Caution level {intelligence.cautionLevel}/10</strong>
              <p>{intelligence.summary}</p>
              <p className="action-note">{intelligence.actionNote}</p>
            </div>
          </div>
          <div className="impact-list">
            {intelligence.events.flatMap((event) =>
              event.impacts.map((impact) => (
                <article key={impact.id} className="impact-row">
                  <span>{impact.sector}</span>
                  <strong className={impact.direction === "Positive" ? "positive" : "negative"}>{impact.direction}</strong>
                  <p>{impact.reason}</p>
                </article>
              ))
            )}
          </div>
        </SectionPanel>

        <SectionPanel title="Global + India Snapshot" eyebrow="Markets">
          <div className="market-list">
            {marketSnapshot.map((asset) => (
              <div key={asset.id} className="market-row">
                <div>
                  <strong>{asset.name}</strong>
                  <span>{asset.market} / {asset.category}</span>
                </div>
                <div>
                  <strong>{asset.price.toLocaleString("en-IN")}</strong>
                  <span className={asset.changePct >= 0 ? "positive" : "negative"}>{formatPercent(asset.changePct)}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>
      </section>

      <section className="main-grid">
        <SectionPanel title="IPO Radar" eyebrow="Opportunities">
          <div className="card-list">
            {ipos.map((ipo) => (
              <article key={ipo.id} className="opportunity-card">
                <div className="opportunity-top">
                  <div>
                    <strong>{ipo.name}</strong>
                    <span>{ipo.exchange} opens {ipo.openDate.toLocaleDateString("en-IN")}</span>
                  </div>
                  <span className="score-badge">{ipo.score?.totalScore ?? ipo.computedScore.totalScore}</span>
                </div>
                <p>{ipo.score?.reasoning}</p>
                <div className="mini-stats">
                  <span>GMP {formatPercent(ipo.gmpPct)}</span>
                  <span>Sub {ipo.subscriptionX}x</span>
                  <span>{ipo.score?.label ?? ipo.computedScore.label}</span>
                </div>
              </article>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel title="Swing Watchlist" eyebrow="Trades">
          <div className="card-list">
            {wealth.user.tradeSetups.map((trade) => (
              <article key={trade.id} className="opportunity-card">
                <div className="opportunity-top">
                  <div>
                    <strong>{trade.name}</strong>
                    <span>{trade.setupType}</span>
                  </div>
                  <span className="score-badge">{trade.confidence}</span>
                </div>
                <p>{trade.thesis}</p>
                <div className="mini-stats">
                  <span>Entry {trade.entry}</span>
                  <span>SL {trade.stopLoss}</span>
                  <span>Target {trade.target}</span>
                </div>
              </article>
            ))}
          </div>
        </SectionPanel>
      </section>

      <section className="main-grid">
        <SectionPanel title="Career Radar" eyebrow="Jobs">
          <div className="card-list">
            {jobs.map((job) => (
              <article key={job.id} className="opportunity-card">
                <div className="opportunity-top">
                  <div>
                    <strong>{job.title}</strong>
                    <span>{job.company} / {job.location}</span>
                  </div>
                  <span className="score-badge">{job.score?.totalScore ?? 0}</span>
                </div>
                <p>{job.score?.prepFocus}</p>
                <div className="mini-stats">
                  <span>{job.packageLpa ? `${job.packageLpa} LPA` : "Package unknown"}</span>
                  <span>{job.source}</span>
                </div>
              </article>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel title="What Matters" eyebrow="Daily Briefing">
          <div className="briefing-list">
            {briefing.map((item) => (
              <article key={item.id}>
                <div className="briefing-icon">
                  {item.category === "Tech" ? <Newspaper size={16} /> : <Globe2 size={16} />}
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionPanel>
      </section>

      <section className="learning-strip">
        <LineChart size={18} />
        <p>
          Design reasoning: this screen reads from SQL through domain services, then applies rules for interpretation. Live APIs will feed the same tables later, so the UI does not need to change when data sources change.
        </p>
        <BriefcaseBusiness size={18} />
      </section>
    </main>
  );
}
