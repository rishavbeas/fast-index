"use client";

import { useState } from "react";
import { Terminal, Send, Check, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { submitLead } from "@/app/actions";

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      website_url: formData.get("website_url") as string,
    };

    try {
      const result = await submitLead(data);
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="lead-form" className="py-24 bg-black/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Ready to Dominate?</h2>
            <p className="text-white/50 italic font-mono">Claim your developer trial and see the power of instant indexing.</p>
          </div>

          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden border border-white/10 shadow-2xl"
          >
            {/* Terminal Header */}
            <div className="bg-white/10 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs font-mono text-white/30 flex items-center gap-2">
                <Terminal size={12} />
                fast-index --credits-claim
              </div>
              <div className="w-12" /> {/* Spacer */}
            </div>

            {/* Terminal Content */}
            <div className="bg-black/90 p-8 font-mono relative overflow-hidden">
              <div className="scanline pointer-events-none" />
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-start gap-3">
                    <span className="text-success">$</span>
                    <div className="flex-1">
                      <p className="text-white/40 mb-2"># Get 10 Free Indexing Credits</p>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs text-primary block uppercase tracking-widest">User Name</label>
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="seo_expert_01"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs text-primary block uppercase tracking-widest">Website URL</label>
                          <input
                            required
                            name="website_url"
                            type="url"
                            placeholder="https://mysite.com"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                      </div>

                      <div className="mt-6 space-y-2">
                        <label className="text-xs text-primary block uppercase tracking-widest">Email Address</label>
                        <input
                          required
                          name="email"
                          type="email"
                          placeholder="admin@mysite.com"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-4 text-xs text-red-500 font-mono flex items-center gap-2">
                      <span className="bg-red-500/20 px-1">ERROR:</span> {error}
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-4">
                    <span className="text-success">$</span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold flex items-center gap-2 transition-all hover:translate-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>Processing... <Loader2 className="animate-spin" size={18} /></>
                      ) : (
                        <>Execute Claim <Send size={18} /></>
                      )}
                    </button>
                    <span className="text-white/20 animate-pulse">_</span>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-8 text-center"
                >
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                    <Check className="text-success" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter italic">Access Granted</h3>
                  <p className="text-white/40 mb-8">Indexing sequence initiated. Check your inbox.</p>

                  <div
                    onClick={() => {
                      const key = document.getElementById("trial-key")?.innerText;
                      if (key) navigator.clipboard.writeText(key);
                    }}
                    className="max-w-xs mx-auto p-4 rounded-lg bg-white/5 border border-white/10 font-mono text-left relative overflow-hidden group cursor-pointer hover:border-primary/50 transition-all"
                  >
                    <div className="text-[10px] text-white/20 uppercase mb-2">Temporary Trial API Key (Click to Copy)</div>
                    <div id="trial-key" className="text-primary text-xs break-all selection:bg-primary selection:text-white">
                      fi_trial_{Math.random().toString(36).substring(2, 15)}_{Math.random().toString(36).substring(2, 10)}
                    </div>
                    <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-[10px] text-success font-bold uppercase">Copy</div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-xs text-white/20 hover:text-primary transition-colors flex items-center justify-center gap-2 mx-auto"
                  >
                    <Terminal size={12} /> --restart-session
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>

          <div className="mt-8 flex justify-center gap-8 text-white/20 text-xs font-mono grayscale opacity-50">
            <span>SECURE_SSL</span>
            <span>AES_256_BIT</span>
            <span>ISO_27001</span>
          </div>
        </div>
      </div>
    </section>
  );
}
