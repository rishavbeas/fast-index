"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";
import { notFound } from "next/navigation";

const posts = {
  "force-index-backlinks-2026": {
    title: "How to Force Index Backlinks in 2026",
    date: "April 28, 2026",
    author: "Technical SEO Team",
    category: "SEO Strategy",
    readTime: "6 min read",
    content: `
      <p>In the rapidly evolving world of SEO, waiting for natural discovery is no longer a viable strategy. As search engines prioritize fresh, high-quality content, your off-page SEO efforts—specifically backlinks—must be indexed quickly to pass authority to your domain.</p>

      <h3>Why Backlinks Struggle to Index</h3>
      <p>Often, guest posts or second-tier backlinks are buried deep within a site's architecture. Without a direct signal to search engine bots, these pages can sit unindexed for months, providing zero benefit to your rankings. This is where active indexing comes into play.</p>

      <h3>The 2026 Protocol</h3>
      <p>The most effective method today involves a three-pronged approach:</p>
      <ul>
        <li><strong>API Submission:</strong> Directly notifying the search engine's indexing API about the new URL.</li>
        <li><strong>Social Signals:</strong> Generating immediate traffic to the URL via distributed social pings.</li>
        <li><strong>High-Reputation Proxies:</strong> Ensuring the crawl request comes from a clean, geographically relevant IP address.</li>
      </ul>

      <p>By automating these steps with FastIndex, we've seen a 94% increase in indexing speed for high-competition keywords.</p>
    `
  },
  "impact-fast-indexing-ecommerce": {
    title: "The Impact of Fast Indexing on E-commerce Revenue",
    date: "April 15, 2026",
    author: "Marcus Thorne",
    category: "Case Study",
    readTime: "4 min read",
    content: `
      <p>For E-commerce stores, every second your product isn't on the SERP is a second of lost revenue. In our recent case study with a mid-size electronics retailer, we analyzed the direct correlation between indexing speed and conversion rates.</p>

      <h3>The "Invisible Product" Problem</h3>
      <p>New arrivals often take 10-14 days to be indexed naturally. During this time, customers searching for the latest tech are directed to competitors who managed to get indexed faster. For a store launching 50 products a week, this gap represents a significant revenue leakage.</p>

      <h3>Results with FastIndex</h3>
      <p>By switching to the FastIndex API, the retailer managed to get 90% of new product pages indexed within 6 hours. This resulted in a 22% increase in organic revenue within the first month of implementation.</p>
    `
  },
  "api-vs-sitemap-indexing": {
    title: "API vs. Sitemap: Which Indexing Method is Best?",
    date: "March 30, 2026",
    author: "Sarah Chen",
    category: "Technical",
    readTime: "8 min read",
    content: `
      <p>Is the XML sitemap dead? Not quite, but it's no longer the fastest way to get indexed. In this deep dive, we compare passive sitemap discovery with active API-based indexing.</p>

      <h3>The Passive Nature of Sitemaps</h3>
      <p>Sitemaps are a "pull" mechanism. You update the file, and you wait for the search engine to "pull" it. Depending on your crawl budget, this could take hours or days. If your site has thousands of pages, the sitemap might not even be processed in full every time.</p>

      <h3>The Active Power of APIs</h3>
      <p>API indexing (like what FastIndex provides) is a "push" mechanism. You are explicitly telling the search engine: "This page is new, crawl it now." This bypasses the waiting room and puts your URL at the top of the processing queue.</p>
    `
  }
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts[params.slug as keyof typeof posts];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4 max-w-3xl">
        <Link href="/blog" className="text-primary text-xs mb-8 flex items-center gap-2 hover:underline font-mono">
          <ArrowLeft size={14} /> --return-to-archive
        </Link>

        <div className="mb-10">
          <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter leading-tight italic">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/40 font-mono uppercase tracking-widest">
            <div className="flex items-center gap-2"><User size={14} /> {post.author}</div>
            <div className="flex items-center gap-2"><Calendar size={14} /> {post.date}</div>
            <div className="flex items-center gap-2"><Clock size={14} /> {post.readTime}</div>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="h-px w-full bg-white/5 mb-12 relative">
          <div className="absolute top-0 left-0 h-full w-24 bg-primary" />
        </div>

        <article
          className="prose prose-invert prose-purple max-w-none text-white/70 leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
          <div className="text-xs text-white/20 uppercase font-mono italic">
            // End_of_Transmission
          </div>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: post.title,
                  url: window.location.href,
                });
              }
            }}
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest"
          >
            <Share2 size={16} /> Share_Insight
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
