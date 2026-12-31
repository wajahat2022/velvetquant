import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#0B1426] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 bg-white px-3 py-1.5 rounded-lg">
              <Logo size={24} />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Quantitative tools, prop firm risk calculators, and custom
              algorithmic trading systems for binary and forex traders.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Trading Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/tools/prop-firm-consistency-calculator"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Prop Firm Consistency Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="hover:text-emerald-400 transition-colors"
                >
                  All Trading Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/tools#roadmap"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Forex & Binary Calculators
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company & Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/blog"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Quant & Trading Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-emerald-400 transition-colors"
                >
                  About VelvetQuant
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Custom Trading Bots
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} VelvetQuant (velvetquant.com). All
            rights reserved.
          </p>
          <p className="max-w-xl">
            Risk Disclaimer: Trading forex, binary options, and funded prop
            accounts involves substantial risk of loss. Tools and articles are
            for educational and quantitative analysis purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
