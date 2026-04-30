"use client";

import { motion } from "framer-motion";

const publications = [
  "TECH_CRUNCH", "THE_VERGE", "WIRED", "FORBES_SEO", "SEARCH_ENGINE_JOURNAL", "HACKER_NEWS"
];

export default function FeaturedIn() {
  return (
    <section className="py-10 border-b border-white/5 bg-black/40 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] italic shrink-0">
            // AS_SEEN_IN:
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-30 grayscale contrast-200">
            {publications.map((pub, i) => (
              <motion.span
                key={pub}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-xs font-black tracking-tighter text-white hover:text-primary transition-colors cursor-default"
              >
                {pub}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
