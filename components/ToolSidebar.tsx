"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOL_CATEGORIES, TRADING_TOOLS } from "@/lib/tools";

export default function ToolSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm lg:sticky lg:top-24">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B1426]">
            Trading Tools
          </span>
          <Link
            href="/tools"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all
          </Link>
        </div>

        <div className="space-y-5">
          {TOOL_CATEGORIES.map((category) => {
            const tools = TRADING_TOOLS.filter((t) => t.category === category);
            return (
              <div key={category}>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1.5">
                  {category}
                </h3>
                <ul className="space-y-1">
                  {tools.map((tool) => {
                    const isActive =
                      pathname === tool.href ||
                      (pathname === "/" &&
                        tool.slug === "prop-firm-consistency-calculator");
                    return (
                      <li key={tool.slug}>
                        <Link
                          href={tool.href}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                            isActive
                              ? "bg-[#0B1426] text-white"
                              : "text-slate-700 hover:bg-slate-100 hover:text-[#0B1426]"
                          }`}
                        >
                          <span className="truncate">{tool.shortName}</span>
                          {tool.status === "live" ? (
                            <span
                              className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                                isActive
                                  ? "bg-emerald-500 text-[#0B1426]"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              Live
                            </span>
                          ) : (
                            <span className="shrink-0 text-[10px] text-slate-400">
                              Soon
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-[#0B1426]">
              Need a custom trading bot?
            </p>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              We build MT4/MT5 EAs, binary automation, and prop-safe risk bots.
            </p>
            <Link
              href="/contact"
              className="mt-2.5 block text-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
            >
              Request Strategy →
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
