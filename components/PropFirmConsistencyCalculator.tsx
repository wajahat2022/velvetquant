"use client";

import { useMemo, useState, FormEvent } from "react";

const CONSISTENCY_PRESETS = [20, 25, 30, 40, 50];

function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function PropFirmConsistencyCalculator() {
  const [totalProfitInput, setTotalProfitInput] = useState<string>("5000");
  const [biggestDayInput, setBiggestDayInput] = useState<string>("1200");
  const [consistencyInput, setConsistencyInput] = useState<string>("30");
  const [pulseKey, setPulseKey] = useState<number>(0);

  const result = useMemo(() => {
    const totalProfit = parseFloat(totalProfitInput);
    const biggestDay = parseFloat(biggestDayInput);
    const consistencyPct = parseFloat(consistencyInput);

    const isValid =
      Number.isFinite(totalProfit) &&
      totalProfit > 0 &&
      Number.isFinite(biggestDay) &&
      biggestDay >= 0 &&
      Number.isFinite(consistencyPct) &&
      consistencyPct > 0 &&
      consistencyPct <= 100;

    if (!isValid) {
      return {
        isValid: false as const,
        message:
          "Enter a Total Profit greater than 0, a non-negative Biggest Day Profit, and a Consistency % between 1 and 100.",
      };
    }

    const maxAllowedDay = totalProfit * (consistencyPct / 100);
    const actualSharePct = (biggestDay / totalProfit) * 100;
    const passed = biggestDay <= maxAllowedDay + 1e-9;
    const difference = Math.abs(maxAllowedDay - biggestDay);
    const requiredTotalProfit = biggestDay / (consistencyPct / 100);
    const additionalProfitNeeded = Math.max(0, requiredTotalProfit - totalProfit);

    return {
      isValid: true as const,
      totalProfit,
      biggestDay,
      consistencyPct,
      maxAllowedDay,
      actualSharePct,
      passed,
      difference,
      requiredTotalProfit,
      additionalProfitNeeded,
    };
  }, [totalProfitInput, biggestDayInput, consistencyInput]);

  const applyExample = (total: string, biggest: string, pct: string) => {
    setTotalProfitInput(total);
    setBiggestDayInput(biggest);
    setConsistencyInput(pct);
    setPulseKey((k) => k + 1);
  };

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    setPulseKey((k) => k + 1);
  };

  return (
    <div
      id="calculator"
      className="bg-[#111111] border border-[#222222] rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-[#222222] flex flex-wrap items-center justify-between gap-3 bg-[#0D0D0D]">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FFD400] text-[#050505]">
              LIVE TOOL
            </span>
            <span className="text-xs text-zinc-500 font-mono">
              PROP-FIRM-CONSISTENCY
            </span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
            Prop Firm Consistency Calculator
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => applyExample("5000", "1200", "30")}
            className="px-3 py-1.5 rounded-lg border border-[#262626] bg-[#161616] text-zinc-300 hover:border-[#FFD400] hover:text-white transition-colors"
          >
            Pass Example
          </button>
          <button
            type="button"
            onClick={() => applyExample("5000", "2100", "30")}
            className="px-3 py-1.5 rounded-lg border border-[#262626] bg-[#161616] text-zinc-300 hover:border-[#FFD400] hover:text-white transition-colors"
          >
            Fail Example
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <form onSubmit={handleCalculate} className="lg:col-span-6 space-y-5">
          <div>
            <label
              htmlFor="total-profit"
              className="block text-sm font-semibold text-white mb-1.5"
            >
              Total Profit ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-sm">
                $
              </span>
              <input
                id="total-profit"
                type="number"
                min="0"
                step="any"
                value={totalProfitInput}
                onChange={(e) => setTotalProfitInput(e.target.value)}
                placeholder="5000"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-[#262626] bg-[#0A0A0A] text-white font-mono text-base focus:outline-none focus:border-[#FFD400] transition-colors"
              />
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              Total realized profit across your evaluation or payout cycle.
            </p>
          </div>

          <div>
            <label
              htmlFor="biggest-day-profit"
              className="block text-sm font-semibold text-white mb-1.5"
            >
              Biggest Day Profit ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-sm">
                $
              </span>
              <input
                id="biggest-day-profit"
                type="number"
                min="0"
                step="any"
                value={biggestDayInput}
                onChange={(e) => setBiggestDayInput(e.target.value)}
                placeholder="1200"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-[#262626] bg-[#0A0A0A] text-white font-mono text-base focus:outline-none focus:border-[#FFD400] transition-colors"
              />
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              Highest single-day profit recorded in the period.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="consistency-pct"
                className="block text-sm font-semibold text-white"
              >
                Consistency %
              </label>
              <span className="text-xs text-zinc-500 font-mono">
                Max single-day rule
              </span>
            </div>
            <div className="relative">
              <input
                id="consistency-pct"
                type="number"
                min="1"
                max="100"
                step="any"
                value={consistencyInput}
                onChange={(e) => setConsistencyInput(e.target.value)}
                placeholder="30"
                className="w-full pl-4 pr-9 py-3 rounded-xl border border-[#262626] bg-[#0A0A0A] text-white font-mono text-base focus:outline-none focus:border-[#FFD400] transition-colors"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-sm">
                %
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-2.5">
              {CONSISTENCY_PRESETS.map((preset) => {
                const active = parseFloat(consistencyInput) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setConsistencyInput(String(preset))}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-colors ${
                      active
                        ? "bg-[#FFD400] text-[#050505] border-[#FFD400]"
                        : "bg-[#0A0A0A] text-zinc-400 border-[#262626] hover:border-[#FFD400] hover:text-white"
                    }`}
                  >
                    {preset}%
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 rounded-xl font-display font-bold text-sm bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors shadow-lg"
          >
            Calculate Consistency →
          </button>
        </form>

        {/* Output Panel */}
        <div
          key={pulseKey}
          className="lg:col-span-6 bg-[#0A0A0A] border border-[#222222] rounded-xl p-5 sm:p-6 flex flex-col justify-between"
        >
          {!result.isValid ? (
            <div className="h-full flex items-center justify-center text-center p-4">
              <p className="text-sm text-zinc-400">{result.message}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Pass / Fail Status */}
              <div
                className={`rounded-xl p-4 border flex items-center justify-between gap-4 ${
                  result.passed
                    ? "bg-emerald-500/10 border-emerald-500/40"
                    : "bg-rose-500/10 border-rose-500/40"
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Consistency Verdict
                  </span>
                  <div className="flex items-center gap-2.5 mt-0.5">
                    <span
                      className={`font-display text-2xl font-bold ${
                        result.passed ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {result.passed ? "PASS" : "FAIL"}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                        result.passed
                          ? "bg-emerald-500 text-[#050505]"
                          : "bg-rose-500 text-white"
                      }`}
                    >
                      {result.actualSharePct.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${
                    result.passed
                      ? "bg-emerald-500 text-[#050505]"
                      : "bg-rose-500 text-white"
                  }`}
                  aria-hidden="true"
                >
                  {result.passed ? "✓" : "!"}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#111111] border border-[#222222] rounded-xl p-4">
                  <div className="text-xs text-zinc-400">Max Allowed Day</div>
                  <div className="font-mono text-xl font-bold text-[#FFD400] mt-1">
                    {formatCurrency(result.maxAllowedDay)}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {result.consistencyPct}% of{" "}
                    {formatCurrency(result.totalProfit)}
                  </div>
                </div>

                <div className="bg-[#111111] border border-[#222222] rounded-xl p-4">
                  <div className="text-xs text-zinc-400">
                    {result.passed ? "Remaining Buffer" : "Over Limit By"}
                  </div>
                  <div
                    className={`font-mono text-xl font-bold mt-1 ${
                      result.passed ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {formatCurrency(result.difference)}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {result.passed
                      ? "Room under daily cap"
                      : "Exceeds max allowed day"}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1.5">
                  <span>
                    Biggest Day Share ({result.actualSharePct.toFixed(1)}%)
                  </span>
                  <span>Limit: {result.consistencyPct}%</span>
                </div>
                <div className="w-full h-2.5 bg-[#1A1A1A] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      result.passed ? "bg-[#FFD400]" : "bg-rose-500"
                    }`}
                    style={{
                      width: `${Math.min(100, Math.max(0, result.actualSharePct))}%`,
                    }}
                  />
                </div>
              </div>

              {/* Guidance */}
              <div className="bg-[#111111] border border-[#222222] rounded-xl p-4 text-xs text-zinc-300 leading-relaxed">
                {result.passed ? (
                  <p>
                    <strong className="text-emerald-400">Compliant:</strong> Your
                    biggest day ({formatCurrency(result.biggestDay)}) stays
                    within the{" "}
                    <strong className="text-white">
                      {formatCurrency(result.maxAllowedDay)}
                    </strong>{" "}
                    daily cap.
                  </p>
                ) : (
                  <p>
                    <strong className="text-rose-400">Recovery Target:</strong>{" "}
                    With a{" "}
                    <strong className="text-white">
                      {formatCurrency(result.biggestDay)}
                    </strong>{" "}
                    day at {result.consistencyPct}%, you need{" "}
                    <strong className="text-[#FFD400]">
                      {formatCurrency(result.requiredTotalProfit)}
                    </strong>{" "}
                    total profit (
                    <strong className="text-white">
                      +{formatCurrency(result.additionalProfitNeeded)} more
                    </strong>
                    ) to pass.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
