import Link from "next/link";
import type { Metadata } from "next";
import { TOOL_CATEGORIES, TRADING_TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Trading Tools Directory",
  description:
    "Explore VelvetQuant's binary, forex, and prop firm risk calculators. Start with our live Prop Firm Consistency Calculator.",
  alternates: {
    canonical: "https://velvetquant.com/tools",
  },
};

export default function ToolsIndexPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              VelvetQuant Tool Suite
            </span>
            <h1 className="font-display text-3xl font-bold text-[#0B1426] mt-1">
              Binary, Forex & Prop Firm Trading Tools
            </h1>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              Every calculator is built for speed, accuracy, and real-world risk
              management—no signup required.
            </p>
          </div>
          <Link
            href="/tools/prop-firm-consistency-calculator"
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0B1426] hover:bg-[#111E38] text-white transition-colors"
          >
            Launch Consistency Calculator →
          </Link>
        </div>

        <div id="roadmap" className="space-y-8">
          {TOOL_CATEGORIES.map((category) => {
            const tools = TRADING_TOOLS.filter((t) => t.category === category);
            return (
              <section key={category}>
                <h2 className="font-display text-lg font-bold text-[#0B1426] mb-3">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tools.map((tool) => {
                    const isLive = tool.status === "live";
                    return (
                      <div
                        key={tool.slug}
                        className={`bg-white border rounded-2xl p-5 shadow-sm flex flex-col justify-between ${
                          isLive
                            ? "border-emerald-300 ring-1 ring-emerald-500/20"
                            : "border-slate-200"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium text-slate-500">
                              {tool.category}
                            </span>
                            {isLive ? (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                                Live
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <h3 className="font-display font-bold text-[#0B1426] text-base">
                            {tool.name}
                          </h3>
                          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                            {tool.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100">
                          {isLive ? (
                            <Link
                              href={tool.href}
                              className="inline-flex items-center text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                            >
                              Open Tool →
                            </Link>
                          ) : (
                            <span className="text-xs font-medium text-slate-400">
                              In development
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
