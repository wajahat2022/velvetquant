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
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            About VelvetQuant
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1426] mt-1">
            Quantitative Tools & Custom Trading Automation
          </h1>
          <p className="text-slate-600 mt-3 text-base leading-relaxed">
            VelvetQuant is built for forex traders, binary options traders, and
            prop firm challengers who want objective math and reliable execution
            instead of guesswork.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h2 className="font-display font-bold text-[#0B1426] text-lg">
                Free Browser-Based Calculators
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                From prop firm consistency checks to position sizing and binary
                break-even math, our tools run instantly in your browser with
                zero signup friction.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h2 className="font-display font-bold text-[#0B1426] text-lg">
                Trading Bots & Strategy Engineering
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                We partner with serious traders to automate manual strategies,
                build MT4/MT5 Expert Advisors, and engineer prop-firm-compliant
                risk guardrails.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-3">
            <Link
              href="/tools/prop-firm-consistency-calculator"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0B1426] text-white hover:bg-[#111E38] transition-colors"
            >
              Try Consistency Calculator
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
            >
              Discuss a Custom Bot
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
