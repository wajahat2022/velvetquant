import type { Metadata } from "next";
import Link from "next/link";
import ToolSidebar from "@/components/ToolSidebar";
import PropFirmConsistencyCalculator from "@/components/PropFirmConsistencyCalculator";

export const metadata: Metadata = {
  title: "Prop Firm Consistency Calculator",
  description:
    "Free Prop Firm Consistency Calculator. Enter your total profit, biggest day profit, and consistency rule % to check Pass/Fail status and your max allowed daily profit.",
  alternates: {
    canonical: "https://velvetquant.com/tools/prop-firm-consistency-calculator",
  },
};

export default function PropFirmConsistencyCalculatorPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <nav className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#0B1426]">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-[#0B1426]">
              Tools
            </Link>
            <span>/</span>
            <span className="text-[#0B1426] font-medium">
              Prop Firm Consistency Calculator
            </span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1426]">
            Prop Firm Consistency Calculator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Verify whether your best trading day complies with your prop firm&apos;s
            consistency rule and see your exact max allowed daily profit.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <ToolSidebar />

          <div className="flex-1 min-w-0 space-y-6">
            <PropFirmConsistencyCalculator />

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-bold text-[#0B1426]">
                How the Consistency Rule Is Calculated
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Prop firms use consistency rules (commonly 20%, 25%, 30%, or
                40%) to confirm your profit was built steadily across multiple
                sessions rather than a single oversized trade.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs sm:text-sm text-[#0B1426] space-y-1.5">
                <div>Max Allowed Day = Total Profit × (Consistency % / 100)</div>
                <div>Biggest Day Share = (Biggest Day Profit / Total Profit) × 100</div>
                <div>Status = PASS if Biggest Day Profit ≤ Max Allowed Day</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Want to enforce daily profit caps automatically inside MT4/MT5
                or your trading bot?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  Talk to VelvetQuant about custom risk-management bots →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
