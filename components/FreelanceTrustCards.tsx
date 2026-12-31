export default function FreelanceTrustCards() {
  return (
    <section
      aria-label="Verified Freelance Profiles"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {/* Card 1: Fiverr */}
      <div className="bg-[#111111] border border-[#222222] hover:border-[#FFD400]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#FFD400] text-[#050505]">
                Fiverr
              </span>
              <span className="font-display font-bold text-white text-sm">
                Wajahat Hussain
              </span>
              <span className="font-mono text-xs text-zinc-400">
                @web_dev46138
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#1A1A1A] border border-[#2A2A2A] text-[#FFD400]">
              From $30
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="inline-flex items-center gap-1 text-[#FFD400] font-bold"
              aria-label="4.6 out of 5 stars"
            >
              <span>★★★★★</span>
              <span className="text-white font-mono">4.6</span>
            </span>
            <span className="text-zinc-400">(124 reviews)</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-300 font-medium">164 orders</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0A0A0A] border border-[#262626] text-zinc-300">
              MT4/MT5 + Pine Script
            </span>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0A0A0A] border border-[#262626] text-zinc-300">
              164 Orders Completed
            </span>
          </div>
        </div>

        <a
          href="https://www.fiverr.com/web_dev46138"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold border border-[#FFD400] text-[#FFD400] hover:bg-[#FFD400] hover:text-[#050505] transition-colors"
        >
          Hire on Fiverr →
        </a>
      </div>

      {/* Card 2: Freelancer */}
      <div className="bg-[#111111] border border-[#222222] hover:border-[#FFD400]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#FFD400] text-[#050505]">
                Freelancer
              </span>
              <span className="font-display font-bold text-white text-sm">
                Velvet Falcon AI
              </span>
              <span className="font-mono text-xs text-zinc-400">
                @fullstack46138
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#1A1A1A] border border-[#2A2A2A] text-[#FFD400]">
              100% On-Time
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="inline-flex items-center gap-1 text-[#FFD400] font-bold"
              aria-label="4.9 out of 5 stars"
            >
              <span>★★★★★</span>
              <span className="text-white font-mono">4.9</span>
            </span>
            <span className="text-zinc-400">(80 reviews)</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-300 font-medium">100% on-time</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0A0A0A] border border-[#262626] text-zinc-300">
              Corporate
            </span>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0A0A0A] border border-[#262626] text-zinc-300">
              Preferred Freelancer
            </span>
          </div>
        </div>

        <a
          href="https://www.freelancer.com/u/fullstack46138"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold border border-[#FFD400] text-[#FFD400] hover:bg-[#FFD400] hover:text-[#050505] transition-colors"
        >
          Hire on Freelancer →
        </a>
      </div>
    </section>
  );
}
