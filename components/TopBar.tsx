"use client";

import Link from "next/link";
import Logo from "./Logo";

export default function TopBar({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#050505]/90 backdrop-blur-md border-b border-[#1F1F1F] px-4 sm:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="lg:hidden p-2 rounded-lg border border-[#262626] bg-[#111111] text-zinc-200 hover:border-[#FFD400] transition-colors"
          aria-label="Open navigation menu"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <div className="lg:hidden">
          <Logo size={26} />
        </div>
        <div className="hidden lg:flex items-center gap-2 text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
          <span className="font-mono">velvetquant.com</span>
          <span className="text-zinc-600">•</span>
          <span>Binary & Forex Quant Suite</span>
        </div>
      </div>

      {/* Top Right Buttons */}
      <div className="flex items-center gap-2.5">
        <Link
          href="/tools/prop-firm-consistency-calculator"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#262626] bg-[#111111] text-zinc-200 hover:border-[#FFD400] hover:text-white transition-colors"
        >
          Consistency Calc
        </Link>
        <Link
          href="/blog"
          className="hidden md:inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#262626] bg-[#111111] text-zinc-200 hover:border-[#FFD400] hover:text-white transition-colors"
        >
          Blog
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
        >
          Build Trading Bot
        </Link>
      </div>
    </header>
  );
}
