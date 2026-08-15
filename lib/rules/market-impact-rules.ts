export type MarketSignal = {
  symbol: string;
  name: string;
  changePct: number;
  category: string;
};

export type BiasResult = {
  bias: "Risk-On" | "Neutral" | "Caution" | "High Caution";
  cautionLevel: number;
  reasons: string[];
};

export function calculateMarketBias(signals: MarketSignal[]): BiasResult {
  let cautionScore = 0;
  const reasons: string[] = [];

  const nasdaq = signals.find((signal) => signal.symbol === "NASDAQ");
  const crude = signals.find((signal) => signal.symbol === "BRENT");
  const usdInr = signals.find((signal) => signal.symbol === "USDINR");
  const nifty = signals.find((signal) => signal.symbol === "NIFTY50");

  if (nasdaq && nasdaq.changePct <= -1.5) {
    cautionScore += 3;
    reasons.push("Nasdaq is sharply lower, which can pressure Indian IT and high-growth stocks.");
  }

  if (crude && crude.changePct >= 2) {
    cautionScore += 2;
    reasons.push("Crude is higher, so oil-sensitive sectors need extra caution.");
  }

  if (usdInr && usdInr.changePct >= 0.25) {
    cautionScore += 1;
    reasons.push("USD/INR is firmer, which can help exporters but hurt import-cost sentiment.");
  }

  if (nifty && nifty.changePct <= -0.5) {
    cautionScore += 1;
    reasons.push("Nifty is already soft, so fresh swing entries need stronger confirmation.");
  }

  if (cautionScore >= 6) {
    return { bias: "High Caution", cautionLevel: cautionScore, reasons };
  }

  if (cautionScore >= 3) {
    return { bias: "Caution", cautionLevel: cautionScore, reasons };
  }

  if (cautionScore === 0) {
    return { bias: "Risk-On", cautionLevel: 1, reasons: ["No major negative global signal is active in the current snapshot."] };
  }

  return { bias: "Neutral", cautionLevel: cautionScore, reasons };
}
