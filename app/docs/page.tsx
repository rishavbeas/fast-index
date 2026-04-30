import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import { Book, Code, Terminal, Zap, Shield, Globe } from "lucide-react";
import ApiConsole from "@/components/ApiConsole";

export const metadata: Metadata = {
  title: "Documentation | FastIndex Developer Portal",
  description: "Learn how to integrate the FastIndex API into your workflow and automate your SEO indexing.",
};

const sections = [
  {
    title: "Getting Started",
    icon: <Zap className="text-primary" size={20} />,
    items: ["Introduction", "Quick Start Guide", "Core Concepts"]
  },
  {
    title: "API Reference",
    icon: <Code className="text-accent" size={20} />,
    items: ["Authentication", "Endpoints", "Rate Limits", "Webhooks"]
  },
  {
    title: "Security",
    icon: <Shield className="text-success" size={20} />,
    items: ["Data Protection", "Proxy Security", "Privacy"]
  },
  {
    title: "Advanced",
    icon: <Globe className="text-primary" size={20} />,
    items: ["Bulk Import", "Custom Callbacks", "Priority Queues"]
  }
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 space-y-8 shrink-0">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
                  {section.icon}
                  {section.title}
                </h3>
                <ul className="space-y-2 border-l border-white/5 ml-2 pl-4 text-sm">
                  {section.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-white/60 hover:text-primary transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          {/* Content */}
          <div className="flex-1 max-w-3xl">
            <div className="mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter uppercase italic">
                Documentation
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Welcome to the FastIndex developer portal. Here you'll find everything you need to
                automate your indexing workflow and boost your SEO performance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:scale-110 transition-transform">
                  <Terminal size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">REST API</h3>
                <p className="text-white/40 text-sm">Integrate directly with our high-speed JSON endpoints.</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-4 group-hover:scale-110 transition-transform">
                  <Book size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">SDKs</h3>
                <p className="text-white/40 text-sm">Pre-built libraries for Node.js, Python, and Go.</p>
              </div>
            </div>

            <div className="space-y-12">
              <section id="introduction">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight italic">01 // Introduction</h2>
                <div className="prose prose-invert max-w-none text-white/70 space-y-4">
                  <p>
                    FastIndex is a high-performance indexing engine designed for SEO experts and bloggers who need their content indexed by search engines instantly.
                  </p>
                  <p>
                    Unlike traditional indexing methods that rely on natural crawl patterns, FastIndex utilizes direct search engine API pings and a distributed network of clean proxies to force a crawl sequence.
                  </p>
                </div>
              </section>

              <section id="authentication">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight italic">02 // Authentication</h2>
                <div className="prose prose-invert max-w-none text-white/70 space-y-4">
                  <p>
                    All API requests must be authenticated using a Bearer token. You can generate and manage your API keys in the <Link href="/dashboard" className="text-primary hover:underline font-mono">/dashboard</Link> section.
                  </p>
                  <pre className="p-4 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-primary">
                    Authorization: Bearer YOUR_API_KEY
                  </pre>
                </div>
              </section>

              <section id="endpoints">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight italic">03 // Endpoints</h2>
                <div className="space-y-6">
                  <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-2 py-1 rounded bg-success/20 text-success text-[10px] font-bold">POST</span>
                      <code className="text-sm font-mono text-white/80">/v1/index</code>
                    </div>
                    <p className="text-sm text-white/50 mb-4">Submit one or more URLs for immediate indexing processing.</p>
                    <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest mb-2">Parameters</div>
                    <ul className="text-xs text-white/40 space-y-1 font-mono">
                      <li>urls: Array&lt;string&gt; (Required)</li>
                      <li>priority: "high" | "normal" (Optional)</li>
                      <li>callback_url: string (Optional)</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-12">
                  <h3 className="text-lg font-bold mb-4 uppercase italic">Live_API_Sandbox</h3>
                  <p className="text-white/40 text-sm mb-6">Test the indexing payload format and observe simulated cluster responses.</p>
                  <ApiConsole />
                </div>
              </section>

              <section id="architecture">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight italic">04 // System Architecture</h2>
                <p className="text-white/70 mb-6">
                  Our system is built on a distributed cluster of high-performance nodes designed to minimize latency and maximize crawl success rates.
                </p>
                <div className="p-8 rounded-2xl bg-white/[0.01] border border-white/5 text-center">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "Edge Nodes", count: "124" },
                      { label: "Proxy Clusters", count: "14" },
                      { label: "API Bridges", count: "8" },
                      { label: "Storage Units", count: "32" }
                    ].map(stat => (
                      <div key={stat.label} className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-xl font-bold text-primary">{stat.count}</div>
                        <div className="text-[10px] text-white/40 uppercase font-mono">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="brand">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight italic">05 // Brand Assets</h2>
                <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center font-bold text-white">Z</div>
                    <div>
                      <h4 className="font-bold text-white">FastIndex Official Logo</h4>
                      <p className="text-xs text-white/40">SVG and PNG formats available.</p>
                    </div>
                  </div>
                  <button className="text-xs text-primary font-bold hover:underline">Download_Kit</button>
                </div>
              </section>

              <section className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 border-l-4 border-l-primary relative overflow-hidden">
                <div className="scanline pointer-events-none" />
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 italic">
                   <Zap size={18} className="text-primary" /> System Prerequisite
                </h3>
                <p className="text-sm text-white/60 font-mono italic">
                  Ensure you have an active API token from your dashboard before attempting to authenticate via CLI or SDK.
                  Rate limits apply based on your tier: Starter (10 req/min), Pro (100 req/min).
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
