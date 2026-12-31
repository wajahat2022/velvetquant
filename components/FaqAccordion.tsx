"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is a prop firm consistency rule?",
    a: "A consistency rule limits how much any single trading day can contribute to your total profit—typically 20% to 40%. It ensures funded payouts come from repeatable execution rather than one lucky news spike.",
  },
  {
    q: "How is Max Allowed Day calculated?",
    a: "Max Allowed Day = Total Profit × (Consistency % / 100). If your total profit is $5,000 and the rule is 30%, your biggest single trading day must not exceed $1,500.",
  },
  {
    q: "What happens if my biggest day exceeds the consistency %?",
    a: "Most firms do not breach your account; instead, you must keep trading until your total profit grows enough that your biggest day falls below the percentage threshold.",
  },
  {
    q: "Can VelvetQuant automate daily profit caps in a trading bot?",
    a: "Yes. We build custom MT4/MT5 Expert Advisors and binary/forex execution bots with hard daily profit locks and drawdown guards tailored to prop firm rules.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
          Frequently Asked Questions
        </h2>
        <span className="text-xs font-mono text-[#FFD400]">FAQ</span>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`bg-[#111111] border rounded-2xl transition-colors ${
                isOpen ? "border-[#FFD400]/60" : "border-[#222222]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                aria-expanded={isOpen}
              >
                <span className="font-display font-semibold text-sm sm:text-base text-white">
                  {item.q}
                </span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center font-mono text-sm font-bold transition-colors ${
                    isOpen
                      ? "bg-[#FFD400] text-[#050505]"
                      : "bg-[#1A1A1A] text-zinc-400"
                  }`}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-[#1C1C1C] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
