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
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFD400]">
          VelvetQuant Research
        </span>
        <h1 className="font-display text-3xl font-bold text-white mt-1">
          Trading, Prop Firm & Algorithmic Guides
        </h1>
        <p className="text-zinc-400 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
          Clear breakdowns of funded account rules, quantitative risk math, and
          automated execution systems.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-[#111111] border border-[#222222] hover:border-[#FFD400] rounded-2xl p-6 transition-colors block"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-2">
              <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/30">
                {post.category}
              </span>
              <span>{post.publishedAt}</span>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-white group-hover:text-[#FFD400] transition-colors">
              {post.title}
            </h2>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              {post.description}
            </p>
            <span className="inline-block mt-4 text-xs font-bold text-[#FFD400]">
              Read article →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
