"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Globe, Send, ExternalLink, Check, Loader2 } from "lucide-react";
import { submitNewsletter } from "@/app/actions";
import ProjectStats from "./ProjectStats";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await submitNewsletter(email);
    if (result.success) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <ProjectStats />
        <div className="grid md:grid-cols-5 gap-12 mb-12 mt-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight mb-4">
              <Zap className="text-primary fill-primary" size={24} />
              <span>Fast<span className="text-primary">Index</span></span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              The ultimate automated bulk indexing tool for SEO experts and bloggers. Boost your ranking instantly with our high-speed processing engine.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-white/20 hover:text-primary transition-colors"><Send size={20} /></Link>
              <Link href="#" className="text-white/20 hover:text-primary transition-colors"><Globe size={20} /></Link>
              <Link href="#" className="text-white/20 hover:text-primary transition-colors"><ExternalLink size={20} /></Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Product</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/changelog" className="hover:text-white transition-colors">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Resources</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Support Center</Link></li>
              <li><Link href="/live" className="hover:text-white transition-colors">Live Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Subscribe</h4>
            <p className="text-sm text-white/40 mb-4 leading-relaxed">
              Join 5,000+ SEO experts receiving weekly indexing tips.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="expert@seo.com"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/10 focus:outline-none focus:border-primary font-mono transition-colors"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest transition-all disabled:opacity-50"
              >
                {status === "loading" ? <Loader2 className="animate-spin" size={12} /> : status === "success" ? <Check size={12} /> : "Sync"}
              </button>
            </form>
            {status === "success" && <p className="text-[10px] text-success mt-2 font-mono">Transmission_Received [OK]</p>}
            {status === "error" && <p className="text-[10px] text-red-500 mt-2 font-mono">Transmission_Failed [RETRY]</p>}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:row items-center justify-between gap-4 text-xs text-white/20">
          <p>© 2026 FastIndex. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Built for SEO Experts</span>
            <span>Powered by Next.js 15</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
