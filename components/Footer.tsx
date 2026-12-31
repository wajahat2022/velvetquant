import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1F1F1F] text-zinc-400 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#1F1F1F]">
          <div className="space-y-3">
            <Logo size={28} />
            <p className="text-xs text-zinc-400 leading-relaxed">
              Quantitative trading calculators, prop firm consistency checks,
              and custom algorithmic trading bots for binary and forex traders.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Tools
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/tools/prop-firm-consistency-calculator"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Prop Firm Consistency Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  All Trading Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/tools#roadmap"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Forex & Binary Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Trading & Quant Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  About VelvetQuant
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Custom Bot Development
                </Link>
              </li>
              <li>
                <a
                  href="https://www.fiverr.com/web_dev46138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Hire on Fiverr ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.freelancer.com/u/fullstack46138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Hire on Freelancer ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>
            © {new Date().getFullYear()} VelvetQuant (velvetquant.com). All
            rights reserved.
          </p>
          <p className="max-w-xl">
            Risk Disclaimer: Trading forex, binary options, and funded prop
            accounts carries substantial risk. Tools are for quantitative and
            educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
