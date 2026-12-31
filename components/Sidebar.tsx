"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

interface NavItem {
  label: string;
  href: string;
  badge?: string;
  matchExact?: boolean;
  external?: boolean;
}

const SIDEBAR_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Tools",
    items: [
      { label: "Home Workspace", href: "/", matchExact: true },
      {
        label: "Consistency Calculator",
        href: "/tools/prop-firm-consistency-calculator",
        badge: "FREE",
      },
      { label: "All Trading Tools", href: "/tools", matchExact: true },
    ],
  },
  {
    title: "Blog",
    items: [
      { label: "All Articles", href: "/blog", matchExact: true },
      {
        label: "Prop Consistency Rules",
        href: "/blog/prop-firm-consistency-rule-explained",
      },
      {
        label: "Trading Bots vs Manual",
        href: "/blog/algorithmic-trading-bots-vs-manual-trading",
      },
      {
        label: "Binary & Forex Sizing",
        href: "/blog/position-sizing-and-expectancy-for-binary-and-forex",
      },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Custom Trading Bots", href: "/contact" },
      {
        label: "Hire on Fiverr",
        href: "https://www.fiverr.com/web_dev46138",
        external: true,
      },
      {
        label: "Hire on Freelancer",
        href: "https://www.freelancer.com/u/fullstack46138",
        external: true,
      },
      { label: "About VelvetQuant", href: "/about" },
    ],
  },
];

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const isItemActive = (item: NavItem) => {
    if (item.matchExact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#0A0A0A] border-r border-[#1F1F1F] w-64">
      {/* Logo Top */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#1F1F1F] shrink-0">
        <Logo size={28} />
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#1A1A1A]"
          aria-label="Close sidebar"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Grouped Menu */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
        {SIDEBAR_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="px-2.5 mb-2 text-[11px] font-bold uppercase tracking-widest text-zinc-500">
              {group.title}
            </div>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active = !item.external && isItemActive(item);
                const classes = `flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "border border-[#FFD400] bg-[#FFD400]/10 text-[#FFD400]"
                    : "border border-transparent text-zinc-400 hover:text-white hover:bg-[#141414]"
                }`;
                return (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className={classes}
                      >
                        <span className="truncate">{item.label}</span>
                        <span className="text-[10px] text-[#FFD400]">↗</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={classes}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FFD400] text-[#050505]">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Promo Box */}
      <div className="p-3.5 border-t border-[#1F1F1F]">
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-3.5">
          <div className="text-xs font-bold text-white">
            Algo & Bot Engineering
          </div>
          <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
            Automate your forex or binary strategy with prop-safe risk locks.
          </p>
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-3 block text-center px-3 py-2 rounded-lg text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
          >
            Request Custom Bot
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-40 w-64">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="relative z-10 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}
