import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and trading risk disclaimer for VelvetQuant (velvetquant.com).",
  alternates: {
    canonical: "https://velvetquant.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-10 space-y-6">
        <header className="border-b border-[#222222] pb-4">
          <h1 className="font-display text-3xl font-bold text-white">
            Terms of Service
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Effective Date: January 1, 2027 • VelvetQuant (velvetquant.com)
          </p>
        </header>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            1. Educational & Analytical Purpose
          </h2>
          <p>
            All calculators, articles, and quantitative tools on VelvetQuant are
            provided for informational and educational purposes only. Nothing on
            this site constitutes financial, investment, or trading advice.
          </p>
        </section>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            2. Trading Risk Disclaimer
          </h2>
          <p>
            Trading foreign exchange (forex), binary options, and proprietary
            funded accounts carries a high level of risk and may not be suitable
            for all individuals. Past performance of any algorithmic or manual
            strategy does not guarantee future results.
          </p>
        </section>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            3. Accuracy of Calculations
          </h2>
          <p>
            While we strive for mathematical accuracy, individual prop firms and
            brokers may apply specific rounding, commission, or equity-based
            rules. Always verify final payout eligibility with your firm&apos;s
            official terms.
          </p>
        </section>
      </div>
    </div>
  );
}
