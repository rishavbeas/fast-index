"use client";

import { motion } from "framer-motion";

const logos = [
  "SEO_MAX", "INDEX_PRO", "SEARCH_LY", "RANK_FORCE", "FAST_CRAWL", "SERP_VIBE"
];

export default function TrustBar() {
  return (
    <section className="py-12 bg-white/[0.02] border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-xs font-mono uppercase tracking-[0.3em] text-white/20 mb-8"> Trusted by Top SEO Teams </p>
      </div>
      <div className="flex gap-12 animate-infinite-scroll opacity-40">
        <div className="flex shrink-0 items-center justify-around gap-12 w-full animate-marquee whitespace-nowrap">
          {logos.map((logo) => (
            <span key={logo} className="text-xl font-black italic tracking-tighter text-white/30 hover:text-primary transition-colors cursor-default">
              {logo}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center justify-around gap-12 w-full animate-marquee whitespace-nowrap">
          {logos.map((logo) => (
            <span key={logo} className="text-xl font-black italic tracking-tighter text-white/30 hover:text-primary transition-colors cursor-default">
              {logo}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
