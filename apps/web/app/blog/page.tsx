import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicPageShell } from "@/components/layout/public-page-shell";

const posts = [
  { href: "/blog/clean-passport-scan", title: "Understanding risk before investing", body: "Learn the difference between volatility, permanent loss, and the risks that come with different assets.", meta: "Risk basics" },
  { href: "/blog/processing-tiers", title: "Stocks, bonds, and funds explained", body: "A plain-language introduction to common investment types and how they behave.", meta: "Asset classes" },
  { href: "/blog/after-you-submit", title: "Building a long-term investment mindset", body: "Why goals, diversification, patience, and regular reviews matter more than short-term predictions.", meta: "Long-term thinking" },
];

export default function BlogPage() {
  return (
    <PublicPageShell
      eyebrow="Resources"
      title="Guides for clearer investment decisions."
      description="Practical guides to investing fundamentals, market context, and thoughtful financial decision-making."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.href} href={post.href} className="group rounded-2xl border border-border/80 bg-card/80 p-5 shadow-card backdrop-blur transition-all hover:-translate-y-1 hover:border-coral/40 hover:shadow-elegant">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">{post.meta}</p>
            <h2 className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-coral">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.body}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral">Read guide <ArrowRight className="h-4 w-4" /></span>
          </Link>
        ))}
      </div>
      <Link href="/blog" className="mt-8 inline-flex items-center gap-2 rounded-full bg-hero px-5 py-3 text-sm font-semibold text-white shadow-card">
        Explore learning resources <ArrowRight className="h-4 w-4" />
      </Link>
    </PublicPageShell>
  );
}
