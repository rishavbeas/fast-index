"use client";

import { motion } from "framer-motion";
import { Globe, ShoppingCart, Layout, Database, FileCode, Layers } from "lucide-react";

const integrations = [
  { name: "WordPress", icon: <Layout className="text-[#21759b]" />, description: "Plugin for automated sitemap syncing." },
  { name: "Shopify", icon: <ShoppingCart className="text-[#95bf47]" />, description: "Instant product page indexing." },
  { name: "Webflow", icon: <Layers className="text-[#4353ff]" />, description: "Direct CMS bridge integration." },
  { name: "Next.js", icon: <Globe className="text-white" />, description: "Edge-runtime compatible SDK." },
  { name: "Strapi", icon: <Database className="text-[#4945ff]" />, description: "Headless CMS webhook support." },
  { name: "Sitemaps", icon: <FileCode className="text-primary" />, description: "Bulk XML & Gzipped processing." },
];

export default function Integrations() {
  return (
    <section className="py-24 bg-black/40 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter italic">
            Seamless <span className="text-primary">Integrations</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            FastIndex plays nice with your existing stack. Connect your favorite platforms in seconds.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: "rgba(139, 92, 246, 0.5)" }}
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] flex flex-col items-center text-center group cursor-default transition-all"
            >
              <div className="mb-4 p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-bold text-white text-sm mb-2">{item.name}</h3>
              <p className="text-[10px] text-white/40 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <p className="text-xs text-white/20 font-mono italic">Don't see your stack? Our REST API covers everything else.</p>
          <a href="/docs" className="text-primary text-xs font-bold hover:underline underline-offset-4">
            View API Reference →
          </a>
        </div>
      </div>
    </section>
  );
}
