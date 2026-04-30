import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, User, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Indexing Insights | FastIndex Blog",
  description: "Stay updated with the latest SEO indexing strategies, case studies, and technical guides.",
};

const posts = [
  {
    title: "How to Force Index Backlinks in 2026",
    excerpt: "Learn the latest techniques to ensure your off-page SEO efforts are recognized by search engines instantly.",
    date: "April 28, 2026",
    author: "Technical SEO Team",
    slug: "force-index-backlinks-2026",
    category: "SEO Strategy"
  },
  {
    title: "The Impact of Fast Indexing on E-commerce Revenue",
    excerpt: "Why waiting weeks for your new products to appear in SERPs is costing you thousands in potential sales.",
    date: "April 15, 2026",
    author: "Marcus Thorne",
    slug: "impact-fast-indexing-ecommerce",
    category: "Case Study"
  },
  {
    title: "API vs. Sitemap: Which Indexing Method is Best?",
    excerpt: "A deep dive into the technical differences between active API pings and passive sitemap discovery.",
    date: "March 30, 2026",
    author: "Sarah Chen",
    slug: "api-vs-sitemap-indexing",
    category: "Technical"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter uppercase italic">
              Indexing <span className="text-primary">Insights</span>
            </h1>
            <p className="text-white/40 max-w-xl mx-auto uppercase font-mono text-xs tracking-widest">
              // Knowledge_Base // Search_Optimization_Protocols
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.slug} className="group flex flex-col p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-primary/30 transition-all">
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest mb-4">
                  {post.category}
                </div>
                <h2 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-white/40 text-sm mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] text-white/20 uppercase font-mono">
                    <Calendar size={12} /> {post.date}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="text-white group-hover:text-primary transition-colors">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
