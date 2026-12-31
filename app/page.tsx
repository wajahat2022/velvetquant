import Link from "next/link";
import type { Metadata } from "next";
import ToolSidebar from "@/components/ToolSidebar";
import PropFirmConsistencyCalculator from "@/components/PropFirmConsistencyCalculator";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "VelvetQuant | Free Trading Calculators, Prop Firm Tools & Bots",
  description:
    "Clean quantitative tools for forex, binary options, and prop firm traders. Use our Prop Firm Consistency Calculator, explore trading guides, or commission custom trading bots.",
  alternates: {
    canonical: "https://velvetquant.com",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Compact Top Banner */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Quantitative Tools for Binary & Forex Traders
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1426] tracking-tight">
              Precision Risk Tools & Algorithmic Trading Systems
            </h1>
            <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
              Calculate prop firm consistency limits, size positions accurately,
              and automate disciplined execution with VelvetQuant.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/tools"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 bg-white text-[#0B1426] hover:bg-slate-50 transition-colors"
            >
              Browse All Tools
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm"
            >
              Build a Trading Bot
            </Link>
          </div>
        </div>
      </section>

      {/* ChessRamp-Style Workspace: Left Category Sidebar + Big Central Tool Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <ToolSidebar />

          <div className="flex-1 min-w-0 space-y-8">
            <PropFirmConsistencyCalculator />

            {/* Clean Service / Solution Cards */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-bold text-[#0B1426]">
                  Trading Solutions & Automation
                </h2>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  How we work →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-[#0B1426] text-emerald-400 flex items-center justify-center font-mono text-sm font-bold mb-3">
                    01
                  </div>
                  <h3 className="font-display font-bold text-[#0B1426] text-base">
                    Custom Trading Bots
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Automated MT4/MT5 Expert Advisors and binary execution bots
                    with built-in daily drawdown and consistency locks.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-[#0B1426] text-emerald-400 flex items-center justify-center font-mono text-sm font-bold mb-3">
                    02
                  </div>
                  <h3 className="font-display font-bold text-[#0B1426] text-base">
                    Algorithmic Strategy Design
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Turn manual rules into backtested quantitative systems with
                    clean risk-of-ruin and expectancy validation.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-[#0B1426] text-emerald-400 flex items-center justify-center font-mono text-sm font-bold mb-3">
                    03
                  </div>
                  <h3 className="font-display font-bold text-[#0B1426] text-base">
                    Manual Trader Risk Tools
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Fast, browser-based calculators for funded evaluations,
                    position sizing, and binary payout break-even math.
                  </p>
                </div>
              </div>
            </div>

            {/* Latest Blog Articles */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-bold text-[#0B1426]">
                  Latest from the VelvetQuant Blog
                </h2>
                <Link
                  href="/blog"
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  All articles →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BLOG_POSTS.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <h3 className="font-display font-bold text-[#0B1426] group-hover:text-emerald-700 transition-colors mt-3 text-base leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {post.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>{post.readingTime}</span>
                      <span className="font-semibold text-[#0B1426] group-hover:text-emerald-700">
                        Read →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
