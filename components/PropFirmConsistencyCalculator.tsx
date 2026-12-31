"use client";

import { useMemo, useState } from "react";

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
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Tool Header Bar */}
      <div className="bg-[#0B1426] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Live Tool
            </span>
            <span className="text-xs text-slate-400 font-mono">
              PROP-FIRM-RISK-01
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
            className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 transition-colors"
          >
            Pass Example
          </button>
          <button
            type="button"
            onClick={() => applyExample("5000", "2100", "30")}
            className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 transition-colors"
          >
            Fail Example
          </button>
        </div>
      </div>

      {/* Main Calculator Body */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs Column */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label
              htmlFor="total-profit"
              className="block text-sm font-semibold text-[#0B1426] mb-1.5"
            >
              Total Profit ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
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
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-[#0B1426] font-mono text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Total realized profit across the evaluation or payout period.
            </p>
          </div>

          <div>
            <label
              htmlFor="biggest-day-profit"
              className="block text-sm font-semibold text-[#0B1426] mb-1.5"
            >
              Biggest Day Profit ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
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
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-[#0B1426] font-mono text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Profit from your single highest-earning trading day.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="consistency-pct"
                className="block text-sm font-semibold text-[#0B1426]"
              >
                Consistency Rule (%)
              </label>
              <span className="text-xs text-slate-500 font-mono">
                Max single-day share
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
                className="w-full pl-4 pr-9 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-[#0B1426] font-mono text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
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
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                      active
                        ? "bg-[#0B1426] text-white border-[#0B1426]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-500 hover:text-emerald-700"
                    }`}
                  >
                    {preset}%
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
          {!result.isValid ? (
            <div className="h-full flex items-center justify-center text-center p-4">
              <p className="text-sm text-slate-600">{result.message}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Pass / Fail Banner */}
              <div
                className={`rounded-xl p-4 border flex items-center justify-between gap-4 ${
                  result.passed
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Consistency Status
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className={`font-display text-2xl font-bold ${
                        result.passed ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      {result.passed ? "PASS" : "FAIL"}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        result.passed
                          ? "bg-emerald-600 text-white"
                          : "bg-rose-600 text-white"
                      }`}
                    >
                      {result.actualSharePct.toFixed(2)}% of total
                    </span>
                  </div>
                </div>

                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${
                    result.passed
                      ? "bg-emerald-600 text-white"
                      : "bg-rose-600 text-white"
                  }`}
                  aria-hidden="true"
                >
                  {result.passed ? "✓" : "!"}
                </div>
              </div>

              {/* Key Output Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-medium text-slate-500">
                    Max Allowed Day
                  </div>
                  <div className="font-mono text-xl font-bold text-[#0B1426] mt-1">
                    {formatCurrency(result.maxAllowedDay)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {result.consistencyPct}% of{" "}
                    {formatCurrency(result.totalProfit)}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-medium text-slate-500">
                    {result.passed ? "Remaining Buffer" : "Over Limit By"}
                  </div>
                  <div
                    className={`font-mono text-xl font-bold mt-1 ${
                      result.passed ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {formatCurrency(result.difference)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {result.passed
                      ? "Room under daily cap"
                      : "Exceeds max allowed day"}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
                  <span>
                    Biggest Day Share ({result.actualSharePct.toFixed(1)}%)
                  </span>
                  <span>Limit: {result.consistencyPct}%</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      result.passed ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{
                      width: `${Math.min(100, Math.max(0, result.actualSharePct))}%`,
                    }}
                  />
                </div>
              </div>

              {/* Actionable Recovery / Guidance */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 text-xs text-slate-600 leading-relaxed">
                {result.passed ? (
                  <p>
                    <strong className="text-[#0B1426]">Compliant:</strong> Your
                    biggest day ({formatCurrency(result.biggestDay)}) is within
                    the{" "}
                    <strong className="text-[#0B1426]">
                      {formatCurrency(result.maxAllowedDay)}
                    </strong>{" "}
                    daily cap. Keep daily gains balanced to maintain payout
                    eligibility.
                  </p>
                ) : (
                  <p>
                    <strong className="text-rose-700">Action Needed:</strong>{" "}
                    With a{" "}
                    <strong className="text-[#0B1426]">
                      {formatCurrency(result.biggestDay)}
                    </strong>{" "}
                    day under a {result.consistencyPct}% rule, you need{" "}
                    <strong className="text-[#0B1426]">
                      {formatCurrency(result.requiredTotalProfit)}
                    </strong>{" "}
                    in total profit (
                    <strong className="text-emerald-700">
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
