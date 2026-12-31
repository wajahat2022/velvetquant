export interface TradingTool {
  slug: string;
  name: string;
  shortName: string;
  category: "Prop Firm & Risk" | "Forex Calculators" | "Binary & Expectancy" | "Algorithmic & Bots";
  description: string;
  href: string;
  status: "live" | "coming_soon";
  badge?: string;
}

export const TOOL_CATEGORIES: TradingTool["category"][] = [
  "Prop Firm & Risk",
  "Forex Calculators",
  "Binary & Expectancy",
  "Algorithmic & Bots",
];

export const TRADING_TOOLS: TradingTool[] = [
  {
    slug: "prop-firm-consistency-calculator",
    name: "Prop Firm Consistency Calculator",
    shortName: "Consistency Calculator",
    category: "Prop Firm & Risk",
    description:
      "Check if your best trading day complies with prop firm consistency rules (20%–50%), see your max allowed daily profit, and calculate the exact profit target needed to pass.",
    href: "/tools/prop-firm-consistency-calculator",
    status: "live",
    badge: "Live",
  },
  {
    slug: "forex-position-size-calculator",
    name: "Forex Position Size & Lot Calculator",
    shortName: "Position Size & Lots",
    category: "Forex Calculators",
    description:
      "Calculate exact standard, mini, and micro lot sizes based on account balance, risk percentage, and stop-loss in pips.",
    href: "/tools#roadmap",
    status: "coming_soon",
  },
  {
    slug: "risk-of-ruin-calculator",
    name: "Risk of Ruin & Drawdown Simulator",
    shortName: "Risk of Ruin",
    category: "Prop Firm & Risk",
    description:
      "Estimate the probability of hitting a daily or max prop firm drawdown limit given your win rate, payoff ratio, and risk per trade.",
    href: "/tools#roadmap",
    status: "coming_soon",
  },
  {
    slug: "binary-options-expectancy-calculator",
    name: "Binary Options Break-Even & Expectancy",
    shortName: "Binary Expectancy",
    category: "Binary & Expectancy",
    description:
      "Find your exact break-even win rate for any broker payout percentage (70%–92%) and model compounding or fixed-stake expectancy.",
    href: "/tools#roadmap",
    status: "coming_soon",
  },
  {
    slug: "pip-value-and-margin-calculator",
    name: "Pip Value & Margin Calculator",
    shortName: "Pip Value & Margin",
    category: "Forex Calculators",
    description:
      "Compute pip values across major, minor, and gold/crypto pairs alongside required margin for your account leverage.",
    href: "/tools#roadmap",
    status: "coming_soon",
  },
  {
    slug: "algo-strategy-backtest-metrics",
    name: "Algo Strategy Metrics & Sharpe Analyzer",
    shortName: "Algo Metrics",
    category: "Algorithmic & Bots",
    description:
      "Evaluate trading bot performance with profit factor, Sharpe ratio, max drawdown recovery, and expectancy per trade.",
    href: "/tools#roadmap",
    status: "coming_soon",
  },
];
