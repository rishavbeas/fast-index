"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto p-12 rounded-3xl border border-primary/20 bg-black/60 backdrop-blur-xl text-center shadow-2xl"
        >
          <div className="inline-flex p-3 rounded-full bg-primary/20 text-primary mb-6">
            <Zap size={32} className="fill-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Stop Waiting. <span className="text-primary">Start Indexing.</span>
          </h2>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Join 15,000+ SEO professionals who trust FastIndex for their daily indexing needs.
            Get your first 10 URLs indexed for free.
          </p>
          <div className="flex flex-col sm:row items-center justify-center gap-4">
            <a
              href="#lead-form"
              className="px-10 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg transition-all hover:scale-105 glow-purple shadow-xl"
            >
              Claim 10 Free Credits
            </a>
            <p className="text-xs text-white/20 font-mono">No credit card required. Instant setup.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
