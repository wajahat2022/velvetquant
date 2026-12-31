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
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD400]">
            VelvetQuant Tool Suite
          </span>
          <h1 className="font-display text-3xl font-bold text-white mt-1">
            Binary, Forex & Prop Firm Trading Tools
          </h1>
          <p className="text-zinc-400 mt-2 text-sm sm:text-base leading-relaxed">
            Built for speed, precision, and real-world risk management—zero
            signup required.
          </p>
        </div>
        <Link
          href="/tools/prop-firm-consistency-calculator"
          className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
        >
          Open Consistency Calculator →
        </Link>
      </div>

      <div id="roadmap" className="space-y-8">
        {TOOL_CATEGORIES.map((category) => {
          const tools = TRADING_TOOLS.filter((t) => t.category === category);
          return (
            <section key={category}>
              <h2 className="font-display text-lg font-bold text-white mb-3">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.map((tool) => {
                  const isLive = tool.status === "live";
                  return (
                    <div
                      key={tool.slug}
                      className={`bg-[#111111] border rounded-2xl p-5 flex flex-col justify-between ${
                        isLive ? "border-[#FFD400]/70" : "border-[#222222]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-medium text-zinc-500">
                            {tool.category}
                          </span>
                          {isLive ? (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FFD400] text-[#050505]">
                              LIVE
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#1A1A1A] text-zinc-400 border border-[#262626]">
                              SOON
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-bold text-white text-base">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#1F1F1F]">
                        {isLive ? (
                          <Link
                            href={tool.href}
                            className="inline-flex items-center text-xs font-bold text-[#FFD400] hover:underline"
                          >
                            Launch Tool →
                          </Link>
                        ) : (
                          <span className="text-xs font-medium text-zinc-500">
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
  );
}
