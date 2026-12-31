import Link from "next/link";

export default function SeoContentCard() {
  return (
    <section className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#222222] pb-4">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFD400]">
          Quantitative Trading Guide
        </span>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          Mastering Prop Firm Consistency, Binary Expectancy & Automated Execution
        </h2>
      </div>

      <div className="space-y-4 text-sm text-zinc-400 leading-relaxed">
        <p>
          Passing a proprietary trading evaluation or maintaining a funded forex
          account requires more than a high win rate. Modern prop firms enforce
          strict <strong className="text-white">consistency rules</strong>,
          daily drawdown limits, and lot-size constraints designed to filter out
          one-off gamblers. Using the VelvetQuant Prop Firm Consistency
          Calculator before and after every session gives you an exact numerical
          readout of your <strong className="text-white">Max Allowed Day</strong>{" "}
          profit so you never accidentally overshoot a payout threshold.
        </p>

        <h3 className="font-display text-lg font-bold text-white pt-2">
          Why Manual Traders & Bot Builders Track Daily Profit Share
        </h3>
        <p>
          When a single volatile session—such as CPI, NFP, or an FOMC rate
          decision—generates 45% of your total realized profit under a 30%
          consistency rule, your payout is paused until you grind out additional
          profitable days. By capping daily gains at or below your calculated
          threshold, both manual discretionary traders and automated trading bots
          protect payout eligibility while compounding steadily.
        </p>

        <h3 className="font-display text-lg font-bold text-white pt-2">
          From Calculators to Custom Algorithmic Trading Bots
        </h3>
        <p>
          VelvetQuant builds quantitative browser utilities alongside custom
          trading automation for forex and binary markets. Whether you need an
          MT4/MT5 Expert Advisor with built-in consistency locks, a binary
          execution script, or strategy backtesting, our engineering workflow
          turns manual rules into disciplined, repeatable code.
        </p>
      </div>

      <div className="pt-4 border-t border-[#222222] flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-zinc-400">
          Explore more guides on risk math and automated trading in our{" "}
          <Link href="/blog" className="text-[#FFD400] hover:underline font-semibold">
            VelvetQuant Blog
          </Link>
          .
        </div>
        <Link
          href="/contact"
          className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
        >
          Commission a Custom Bot →
        </Link>
      </div>
    </section>
  );
}
