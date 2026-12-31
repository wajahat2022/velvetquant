import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About VelvetQuant",
  description:
    "VelvetQuant builds quantitative trading tools, prop firm risk calculators, and custom algorithmic trading bots for binary and forex traders.",
  alternates: {
    canonical: "https://velvetquant.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10">
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-10 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD400]">
            About VelvetQuant
          </span>
          <h1 className="font-display text-3xl font-bold text-white mt-1">
            Quantitative Tools & Custom Trading Automation
          </h1>
          <p className="text-zinc-400 mt-3 text-base leading-relaxed">
            VelvetQuant is built for forex traders, binary options traders, and
            prop firm challengers who want objective math and reliable execution
            instead of guesswork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl p-5">
            <h2 className="font-display font-bold text-white text-lg">
              Free Browser-Based Calculators
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              From prop firm consistency checks to position sizing and binary
              break-even math, our tools run instantly in your browser with zero
              signup friction.
            </p>
          </div>

          <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl p-5">
            <h2 className="font-display font-bold text-white text-lg">
              Trading Bots & Strategy Engineering
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              We partner with serious traders to automate manual strategies,
              build MT4/MT5 Expert Advisors, and engineer prop-firm-compliant risk
              guardrails.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#222222] flex flex-wrap gap-3">
          <Link
            href="/tools/prop-firm-consistency-calculator"
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
          >
            Try Consistency Calculator
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-[#262626] text-white hover:border-[#FFD400] transition-colors"
          >
            Discuss a Custom Bot
          </Link>
        </div>
      </div>
    </div>
  );
}
