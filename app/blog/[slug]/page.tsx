import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `https://velvetquant.com/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | VelvetQuant`,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
      <nav className="text-xs text-zinc-500 mb-6 flex items-center gap-1.5">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-white">
          Blog
        </Link>
        <span>/</span>
        <span className="text-[#FFD400] font-medium truncate">
          {post.title}
        </span>
      </nav>

      <article className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-10">
        <header className="pb-6 mb-8 border-b border-[#222222]">
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-3">
            <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/30">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>{post.readingTime}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
            {post.title}
          </h1>
          <p className="text-zinc-400 mt-3 text-base leading-relaxed">
            {post.description}
          </p>
        </header>

        {/* Table of Contents */}
        <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl p-4 mb-8">
          <div className="text-xs font-bold uppercase tracking-wider text-[#FFD400] mb-2">
            In This Article
          </div>
          <ul className="space-y-1.5 text-sm">
            {post.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-zinc-300 hover:text-[#FFD400] transition-colors font-medium"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-white mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 bg-[#0A0A0A] border border-[#222222] rounded-xl p-4 text-sm text-zinc-300">
                  {section.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#FFD400] font-bold mt-0.5">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-white text-base">
              Ready to test your prop firm numbers?
            </h3>
            <p className="text-xs text-zinc-400">
              Try our free Prop Firm Consistency Calculator or request a custom
              trading bot.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/tools/prop-firm-consistency-calculator"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FFD400] text-[#050505] hover:bg-[#FFE033] transition-colors"
            >
              Open Calculator
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#262626] text-white hover:border-[#FFD400] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
