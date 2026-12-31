import type { Metadata } from "next";
import Link from "next/link";
import PropFirmConsistencyCalculator from "@/components/PropFirmConsistencyCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import SeoContentCard from "@/components/SeoContentCard";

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
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div>
        <nav className="text-xs text-zinc-500 mb-3 flex items-center gap-1.5">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-white">
            Tools
          </Link>
          <span>/</span>
          <span className="text-[#FFD400] font-medium">
            Prop Firm Consistency Calculator
          </span>
        </nav>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Prop Firm Consistency Calculator
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
          Verify whether your biggest trading day complies with your prop firm&apos;s
          consistency rule and calculate your exact max allowed daily profit.
        </p>
      </div>

      <PropFirmConsistencyCalculator />

      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          Consistency Rule Formula
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Prop firms apply consistency rules (commonly 20%, 25%, 30%, or 40%)
          to ensure profits come from steady execution rather than one oversized
          trade.
        </p>
        <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl p-4 font-mono text-xs sm:text-sm text-[#FFD400] space-y-1.5">
          <div>Max Allowed Day = Total Profit × (Consistency % / 100)</div>
          <div>Biggest Day Share = (Biggest Day Profit / Total Profit) × 100</div>
          <div>Status = PASS if Biggest Day Profit ≤ Max Allowed Day</div>
        </div>
      </div>

      <FaqAccordion />
      <SeoContentCard />
    </div>
  );
}
