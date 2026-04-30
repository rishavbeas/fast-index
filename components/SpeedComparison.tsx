"use client";

import { motion } from "framer-motion";
import { Clock, Zap, TrendingUp, AlertTriangle } from "lucide-react";

export default function SpeedComparison() {
  return (
    <section className="py-24 bg-black overflow-hidden relative">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Speed is <span className="text-primary italic">Everything</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Traditional indexing can take weeks. We force the crawl in hours.
            Don't let your content sit in the dark.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Natural Indexing Bar */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-white/60 font-mono text-sm uppercase tracking-widest">
                <Clock size={16} /> Natural Indexing
              </div>
              <div className="text-white/40 text-xs font-mono italic">7-14 DAYS (EST.)</div>
            </div>
            <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 4, ease: "linear" }}
                className="h-full bg-white/10"
              />
            </div>
            <p className="text-[10px] text-white/20 italic font-mono flex items-center gap-2">
              <AlertTriangle size={10} className="text-yellow-500/50" />
              Content visibility delayed. Potential revenue loss detected.
            </p>
          </div>

          {/* FastIndex Bar */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-primary font-bold font-mono text-sm uppercase tracking-widest">
                <Zap size={16} className="fill-primary" /> FastIndex Accelerated
              </div>
              <div className="text-primary text-xs font-mono font-bold tracking-tighter">
                &lt; 24 HOURS (GUARANTEED)
              </div>
            </div>
            <div className="h-6 w-full bg-primary/10 rounded-full overflow-hidden border border-primary/20 shadow-[0_0_20px_rgba(139,92,246,0.1)]">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-primary relative"
              >
                {/* Animated light streak */}
                <motion.div
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 w-20 h-full bg-white/30 skew-x-12 blur-sm"
                />
              </motion.div>
            </div>
            <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest">
              <p className="text-success flex items-center gap-2 font-bold">
                <TrendingUp size={10} /> Sequence Accelerated x14.0
              </p>
              <p className="text-white/20">System Load: Stable</p>
            </div>
          </div>
        </div>

        {/* Call to action text */}
        <div className="mt-16 text-center">
            <p className="text-white/50 text-sm max-w-lg mx-auto">
                Our distributed indexing clusters ping Google's API v3 infrastructure
                with <span className="text-white font-bold">rotating 10Gbps proxies</span> to ensure
                your URLs are queued for immediate crawling.
            </p>
        </div>
      </div>
    </section>
  );
}
