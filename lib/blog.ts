export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "prop-firm-consistency-rule-explained",
    title: "Prop Firm Consistency Rules Explained: Formula, Examples & How to Pass",
    description:
      "Learn how funded trading firms calculate the consistency score, why a single oversized winning day can delay your payout, and how to manage daily profit caps.",
    category: "Prop Firm & Risk",
    publishedAt: "2026-12-18",
    readingTime: "5 min read",
    author: "VelvetQuant Research",
    sections: [
      {
        id: "what-is-consistency-rule",
        heading: "What Is the Prop Firm Consistency Rule?",
        paragraphs: [
          "Most proprietary trading firms enforce a consistency rule during evaluations or funded payout cycles. The rule ensures that your profits come from repeatable execution rather than one lucky high-leverage news spike or gamble.",
          "In practice, the firm sets a maximum percentage (commonly 20%, 25%, 30%, or 40%) that any single trading day is allowed to contribute toward your total realized profit.",
        ],
      },
      {
        id: "the-exact-formula",
        heading: "The Exact Consistency Formula",
        paragraphs: [
          "The math behind almost every prop firm consistency check is straightforward:",
        ],
        bullets: [
          "Biggest Day Share (%) = (Biggest Day Profit / Total Profit) × 100",
          "Max Allowed Day Profit ($) = Total Profit × (Consistency Rule % / 100)",
          "If Biggest Day Profit <= Max Allowed Day Profit, you PASS.",
          "If Biggest Day Profit > Max Allowed Day Profit, you FAIL until you generate enough additional profit on other days.",
        ],
      },
      {
        id: "how-to-recover-if-over-limit",
        heading: "How to Recover If One Day Was Too Big",
        paragraphs: [
          "Failing a consistency check does not usually breach your account—it simply raises the total profit you need before requesting a payout. For example, if your biggest day made $2,400 under a 30% consistency rule, your required total profit becomes $2,400 / 0.30 = $8,000.",
          "Using our Prop Firm Consistency Calculator before every session lets you set a hard daily profit cap so your automated bot or manual trading plan never overshoots the threshold.",
        ],
      },
    ],
  },
  {
    slug: "algorithmic-trading-bots-vs-manual-trading",
    title: "Algorithmic Trading Bots vs. Manual Execution in Forex & Binary Markets",
    description:
      "When should you automate your trading strategy with a custom bot, and when does discretionary manual execution still have an edge?",
    category: "Algorithmic Trading",
    publishedAt: "2026-12-12",
    readingTime: "6 min read",
    author: "VelvetQuant Engineering",
    sections: [
      {
        id: "why-execution-consistency-matters",
        heading: "Why Execution Consistency Separates Profitable Systems",
        paragraphs: [
          "Most forex and binary strategies fail not because the underlying signal is broken, but because human execution drifts under stress. Skipping valid setups after a loss or doubling lot sizes after a win destroys statistical expectancy.",
          "An algorithmic trading bot executes the exact entry, stop-loss, take-profit, and daily risk cap rules every single session without hesitation.",
        ],
      },
      {
        id: "where-bots-excel",
        heading: "Where Trading Bots Excel",
        paragraphs: [
          "Automated systems shine whenever rules are objective and quantifiable:",
        ],
        bullets: [
          "24/5 session monitoring across London, New York, and Asian liquidity windows.",
          "Strict adherence to prop firm daily drawdown and consistency profit caps.",
          "Sub-second order routing and zero emotional revenge trading.",
          "Full historical backtesting before risking live or funded capital.",
        ],
      },
      {
        id: "hybrid-approach",
        heading: "The Hybrid Quant Workflow",
        paragraphs: [
          "Many desk-style traders combine both worlds: manual macro bias or session selection paired with automated risk management and execution scripts. At VelvetQuant, we build custom trading bots, MT4/MT5 Expert Advisors, and execution tools tailored to both manual and fully automated traders.",
        ],
      },
    ],
  },
  {
    slug: "position-sizing-and-expectancy-for-binary-and-forex",
    title: "Expectancy & Position Sizing for Binary Options and Forex Traders",
    description:
      "Understand break-even win rates, payoff ratios, and why fixed fractional risk keeps your account alive during inevitable losing streaks.",
    category: "Risk Management",
    publishedAt: "2026-12-05",
    readingTime: "5 min read",
    author: "VelvetQuant Research",
    sections: [
      {
        id: "binary-breakeven-math",
        heading: "The Real Break-Even Math in Binary Options",
        paragraphs: [
          "Unlike spot forex where you can target 1:2 or 1:3 risk-to-reward, binary options have an asymmetric payout—typically 75% to 90% on winning trades and 100% loss of stake on losing trades.",
          "At an 80% payout, your break-even win rate is 1 / (1 + 0.80) = 55.56%. Anything below that loses money over time, regardless of martingale or recovery schemes.",
        ],
      },
      {
        id: "forex-expectancy",
        heading: "Expectancy in Spot Forex",
        paragraphs: [
          "In spot forex, expectancy combines win rate with average reward-to-risk:",
        ],
        bullets: [
          "Expectancy = (Win Rate × Average Win) − (Loss Rate × Average Loss)",
          "A 40% win rate with a 1:2.5 risk-to-reward ratio yields positive expectancy.",
          "Keep risk per trade between 0.5% and 1.5% to survive 8–10 consecutive losses.",
        ],
      },
      {
        id: "automating-risk-limits",
        heading: "Enforcing Risk Limits Automatically",
        paragraphs: [
          "Whether you trade binary expiries or forex pairs, your edge only compounds if you protect your downside. Combining quantitative calculators with automated daily loss locks ensures one bad afternoon never erases weeks of disciplined gains.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
