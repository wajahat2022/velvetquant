import Link from "next/link";
import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog & Quantitative Trading Guides",
  description:
    "Readable, practical guides on prop firm consistency rules, algorithmic trading bots, forex risk management, and binary options expectancy.",
  alternates: {
    canonical: "https://velvetquant.com/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            VelvetQuant Research
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1426] mt-1">
            Trading, Prop Firm & Algorithmic Guides
          </h1>
          <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
            Clear, no-fluff breakdowns of funded account rules, quantitative
            risk math, and automated execution systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-6 shadow-sm transition-all block"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
                <span className="px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">
                  {post.category}
                </span>
                <span>{post.publishedAt}</span>
                <span>•</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1426] group-hover:text-emerald-700 transition-colors">
                {post.title}
              </h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                {post.description}
              </p>
              <span className="inline-block mt-4 text-sm font-semibold text-emerald-700">
                Read article →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
