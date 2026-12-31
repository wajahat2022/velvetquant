import Link from "next/link";
import type { Metadata } from "next";
import FreelanceTrustCards from "@/components/FreelanceTrustCards";
import PropFirmConsistencyCalculator from "@/components/PropFirmConsistencyCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import SeoContentCard from "@/components/SeoContentCard";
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
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-8">
      {/* Hero: Huge bold 3-line heading, one word in yellow pill, subtext, white CTA with FREE yellow badge */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-xs font-medium text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
          Binary, Forex & Prop Firm Quantitative Suite
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
          Quantify Every
          <br />
          Prop Firm{" "}
          <span className="inline-block bg-[#FFD400] text-[#050505] px-3.5 py-0.5 rounded-2xl">
            Edge
          </span>
          <br />
          Before You Trade.
        </h1>

        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Instant browser-based risk calculators for funded evaluations, binary
          expectancy, and automated trading bots—built for disciplined traders.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="#calculator"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white text-[#050505] font-display font-bold text-sm hover:bg-zinc-200 transition-colors shadow-lg"
          >
            <span>Launch Consistency Calculator</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-[#FFD400] text-[#050505]">
              FREE
            </span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center px-5 py-3 rounded-xl bg-[#111111] border border-[#262626] text-white font-display font-semibold text-sm hover:border-[#FFD400] transition-colors"
          >
            Commission Trading Bot →
          </Link>
        </div>
      </section>

      {/* Freelance Trust Section: Directly below Hero CTA, above tool */}
      <FreelanceTrustCards />

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-4 text-center">
          <div className="font-mono text-xl font-bold text-[#FFD400]">100%</div>
          <div className="text-xs text-zinc-400 mt-1">Free Browser Tools</div>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-4 text-center">
          <div className="font-mono text-xl font-bold text-white">20%–50%</div>
          <div className="text-xs text-zinc-400 mt-1">Prop Rule Presets</div>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-4 text-center">
          <div className="font-mono text-xl font-bold text-white">MT4 / MT5</div>
          <div className="text-xs text-zinc-400 mt-1">Custom Bot Ready</div>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-4 text-center">
          <div className="font-mono text-xl font-bold text-[#FFD400]">0ms</div>
          <div className="text-xs text-zinc-400 mt-1">Instant Calculation</div>
        </div>
      </div>

      {/* Big Dark Tool Card Center */}
      <PropFirmConsistencyCalculator />

      {/* Services / Solutions Dark Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Algorithmic & Manual Trading Solutions
          </h2>
          <Link
            href="/contact"
            className="text-xs font-bold text-[#FFD400] hover:underline"
          >
            Get Started →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 space-y-2.5">
            <span className="inline-block font-mono text-xs font-bold text-[#FFD400]">
              01 / BOTS
            </span>
            <h3 className="font-display font-bold text-white text-base">
              Custom Trading Bots
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Automated MT4/MT5 Expert Advisors and binary execution bots with
              hard daily profit caps and drawdown locks.
            </p>
          </div>

          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 space-y-2.5">
            <span className="inline-block font-mono text-xs font-bold text-[#FFD400]">
              02 / QUANT
            </span>
            <h3 className="font-display font-bold text-white text-base">
              Algorithmic Strategy Design
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Convert discretionary setups into backtested quantitative rules
              with verified expectancy and risk-of-ruin metrics.
            </p>
          </div>

          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 space-y-2.5">
            <span className="inline-block font-mono text-xs font-bold text-[#FFD400]">
              03 / TOOLS
            </span>
            <h3 className="font-display font-bold text-white text-base">
              Manual Trader Utilities
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Fast, zero-signup calculators for prop firm evaluations, lot
              sizing, and binary options break-even thresholds.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Latest Quant & Trading Guides
          </h2>
          <Link
            href="/blog"
            className="text-xs font-bold text-[#FFD400] hover:underline"
          >
            All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-[#111111] border border-[#222222] hover:border-[#FFD400] rounded-2xl p-5 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/30">
                  {post.category}
                </span>
                <h3 className="font-display font-bold text-white group-hover:text-[#FFD400] transition-colors mt-3 text-base leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#1F1F1F] flex items-center justify-between text-xs text-zinc-500">
                <span>{post.readingTime}</span>
                <span className="font-bold text-[#FFD400]">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Dark Cards */}
      <FaqAccordion />

      {/* Long SEO Content Card */}
      <SeoContentCard />
    </div>
  );
}
