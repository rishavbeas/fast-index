"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, Play } from "lucide-react";

export default function CliTool() {
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsOpen] = useState(false);

  const command = "npm install -g fastindex-cli && fastindex login --key fi_live_84291";

  const copyCommand = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              v4.2.0 Stable Build
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tighter uppercase italic">
              Terminal <span className="text-primary">First</span> Workflow
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Don't like web interfaces? Neither do we. Control your entire indexing strategy
              from your favorite terminal. Support for mass-submission and cluster selection.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Global command-line interface",
                "CI/CD pipeline integration",
                "Streaming progress reports",
                "Automated failover retry logic"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-white/80 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 text-white font-bold transition-all flex items-center gap-3 group"
            >
              <Play size={18} className="text-primary group-hover:scale-125 transition-transform" />
              Watch CLI Demo
            </button>
          </div>

          <div className="flex-1 w-full max-w-2xl">
            <div className="rounded-2xl border border-white/10 bg-black shadow-2xl overflow-hidden relative group">
              <div className="scanline pointer-events-none" />

              {/* Terminal Header */}
              <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] font-mono text-white/30 font-bold uppercase tracking-widest">
                  zsh — 80x24
                </div>
                <button
                  onClick={copyCommand}
                  className="text-white/30 hover:text-white transition-colors"
                >
                  {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Terminal Body */}
              <div className="p-8 font-mono text-xs md:text-sm leading-relaxed min-h-[320px]">
                <div className="flex gap-3 mb-2">
                  <span className="text-success">$</span>
                  <span className="text-white/90">{command}</span>
                </div>
                <div className="text-white/40 mb-4 animate-pulse">Initializing cluster handshake...</div>

                <div className="space-y-1">
                  <div className="text-white/60">[SYSTEM] Node: US-EAST-01-ALPHA connected.</div>
                  <div className="text-white/60">[SYSTEM] Auth: Token fi_live_*** verified.</div>
                  <div className="text-success font-bold mt-4">FastIndex Engine v4.2.0 Online</div>
                  <div className="text-white/40 italic mt-2">&gt; fastindex submit --file sitemap.xml --priority high</div>
                  <div className="text-white/60 mt-2">
                    <div className="flex justify-between items-center w-full max-w-xs mb-1">
                      <span>Processing Batch_01</span>
                      <span>[84%]</span>
                    </div>
                    <div className="w-full max-w-xs h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "84%" }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 text-[10px] text-white/20 uppercase tracking-widest">
                  Process_PID: 84291 // Status: Accelerated
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
